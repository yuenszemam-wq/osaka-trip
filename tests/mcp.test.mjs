// Claude 連接器自測：npm test
import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { d1 } from "../scripts/d1shim.mjs";
import worker from "../src/worker.js";

const sqlite = new DatabaseSync(":memory:");
const env = { DB: d1(sqlite), ASSETS: { fetch: async () => new Response("page") } };
const req = (path, method = "GET", body, headers = {}) => worker.fetch(new Request("https://t.example" + path, { method, headers: { "content-type": "application/json", ...headers }, body: body && JSON.stringify(body) }), env, {});
const { url } = await (await req("/api/mcp/key", "POST")).json();
const path = new URL(url).pathname;
const rpc = async (method, params) => (await req(path, "POST", { jsonrpc: "2.0", id: 1, method, params })).json();
async function call(name, args) {
  const r = (await rpc("tools/call", { name, arguments: args })).result;
  if (r.isError) throw new Error(r.content[0].text);
  return JSON.parse(r.content[0].text);
}
const mk = async (days = 2) => (await call("create_trip", { title: "東京", start_date: "2027-01-23", days, currency: "JPY" })).trip_id;
const line = (d) => d.items.map((x) => `${x.start ?? "-"} ${x.title}`);

test("協定：initialize、tools/list、通知、未知方法", async () => {
  const i = (await rpc("initialize", { protocolVersion: "2025-06-18" })).result;
  assert.equal(i.protocolVersion, "2025-06-18");
  assert.ok((await rpc("tools/list")).result.tools.every((t) => t.inputSchema.type === "object" && t.annotations));
  assert.equal((await req(path, "POST", { jsonrpc: "2.0", method: "notifications/initialized" })).status, 202);
  assert.equal((await rpc("nope")).error.code, -32601);
  assert.equal((await req(path)).status, 405);
});

test("密鑰：錯誤或停用後 404；啟用裝置認證後仍可用，但不能在未認證裝置產生密鑰", async () => {
  assert.equal((await req("/mcp/mk_" + "0".repeat(48), "POST", {})).status, 404);
  assert.equal((await req("/mcp/", "POST", {})).status, 404);
  assert.ok(!sqlite.prepare("SELECT value FROM settings WHERE key='mcp'").get().value.includes(path.split("/")[2]));
  const s = await req("/api/auth/setup", "POST", { pass: "secret123", name: "t" });
  assert.equal(s.status, 200);
  assert.equal((await req("/api/mcp/key", "POST")).status, 401);
  assert.equal((await req("/api/trips")).status, 401);
  assert.ok((await call("list_trips", {})).trips.length);
});

test("新增旅程：日期正確，跨年亦然", async () => {
  const r = await call("create_trip", { title: "跨年", start_date: "2026-12-30", days: 4, currency: "JPY" });
  assert.deepEqual(r.days.filter((d) => d.kind === "day").map((d) => d.date), ["2026-12-30", "2026-12-31", "2027-01-01", "2027-01-02"]);
  await call("update_trip", { trip_id: r.trip_id, add_days: 1 });
  const t = await call("get_trip", { trip_id: r.trip_id });
  assert.equal(t.days.find((d) => d.label === "DAY 5").date, "2027-01-03");
  assert.equal(t.days.at(-1).id, "ideas");
});

test("加入整天行程；重疊時推後，固定時間不動並提示", async () => {
  const trip_id = await mk();
  let r = await call("add_items", { trip_id, day: "2027-01-23", items: [
    { title: "淺草寺", start: "09:00", duration_min: 90, maps: [{ name: "浅草寺", address: "東京都台東区浅草2-3-1" }], cost: { plan: 0 } },
    { title: "淺草 → 上野", type: "transport", duration_min: 20 },
    { title: "午餐", type: "food", duration_min: 60, children: [{ title: "排隊" }], alternatives: [{ title: "拉麵" }] },
    { title: "晚餐訂位", type: "food", start: "18:00", locked: true },
  ] });
  assert.deepEqual(line(r.day), ["09:00 淺草寺", "10:30 淺草 → 上野", "10:50 午餐", "18:00 晚餐訂位"]);
  r = await call("add_items", { trip_id, day: "2027-01-23", items: [{ title: "仲見世", start: "10:30", duration_min: 30 }] });
  assert.deepEqual(line(r.day), ["09:00 淺草寺", "10:30 淺草 → 上野", "10:30 仲見世", "11:00 午餐", "18:00 晚餐訂位"]);
  assert.match(r.day.warnings[0], /仲見世.*重疊 20 分鐘/);
  r = await call("add_items", { trip_id, day: "2027-01-23", items: [{ title: "逛街", start: "17:30", duration_min: 60 }] });
  assert.match(r.day.warnings.at(-1), /晚餐訂位.*重疊 30 分鐘/);
  const d = await call("get_trip", { trip_id, day: "2027-01-23" });
  const s = d.items.find((x) => x.title === "淺草寺");
  assert.equal(s.maps[0].address, "東京都台東区浅草2-3-1");
  assert.match(s.maps[0].url, /^https:\/\/www\.google\.com\/maps\/search/);
  assert.equal(d.items.find((x) => x.title === "午餐").alternatives.length, 2);
});

test("修改：只改傳入欄位；push／shift；改時間後重新排位", async () => {
  const trip_id = await mk(), day = "2027-01-24";
  const { ids } = await call("add_items", { trip_id, day, items: [{ title: "A", start: "09:00", details: "保留" }, { title: "B", start: "11:00" }, { title: "C", start: "13:00" }] });
  let r = await call("update_item", { trip_id, id: ids[0], duration_min: 90 });
  assert.deepEqual(line(r.day), ["09:00 A", "11:00 B", "13:00 C"]);
  r = await call("update_item", { trip_id, id: ids[0], duration_min: 150 });
  assert.deepEqual(line(r.day), ["09:00 A", "11:30 B", "13:30 C"]);
  r = await call("update_item", { trip_id, id: ids[0], duration_min: 120, time_mode: "shift" });
  assert.deepEqual(line(r.day), ["09:00 A", "11:00 B", "13:00 C"]);
  r = await call("update_item", { trip_id, id: ids[2], start: "08:00" });
  assert.deepEqual(line(r.day), ["08:00 C", "09:00 A", "11:00 B"]);
  assert.equal((await call("get_trip", { trip_id, day })).items[1].details, "保留");
});

test("移到備選、加回、刪除、購物", async () => {
  const trip_id = await mk(), day = "2027-01-23";
  const { ids } = await call("add_items", { trip_id, day, items: [{ title: "A", start: "09:00", children: [{ title: "子" }] }, { title: "B" }] });
  let r = await call("move_item", { trip_id, id: ids[0], to_day: "ideas", pull_earlier: true });
  assert.deepEqual(r.day.items.map((x) => x.title), ["A", "子"]);
  assert.deepEqual(line(r.from_day), ["09:00 B"]);
  r = await call("move_item", { trip_id, id: ids[0], to_day: "2027-01-24", start: "14:00" });
  assert.deepEqual(line(r.day), ["14:00 A"]);
  await call("delete_item", { trip_id, id: ids[0] });
  const s = await call("save_shopping_item", { trip_id, name: "手信", qty: 2, budget: 1000 });
  await call("save_shopping_item", { trip_id, id: s.id, done: true });
  let t = await call("get_trip", { trip_id });
  assert.deepEqual([t.shopping[0].qty, t.shopping[0].done, t.shopping[0].budget], [2, true, 1000]);
  await call("delete_item", { trip_id, id: s.id });
  t = await call("get_trip", { trip_id });
  assert.equal(t.shopping.length, 0);
});

test("住宿頁、錯誤輸入不會儲存、每次修改都有版本紀錄", async () => {
  const trip_id = await mk();
  const r = await call("add_items", { trip_id, day: "stay", items: [{ title: "酒店", type: "stay", stay_from: "2027-01-23", stay_to: "2027-01-25" }] });
  assert.equal(r.day.items[0].stay_from, undefined); // 概覽不顯示
  assert.equal((await call("get_trip", { trip_id, day: "stay" })).items[0].stay_to, "2027-01-25");
  const ver = () => sqlite.prepare("SELECT version FROM trips WHERE id=?").get(trip_id).version;
  const v = ver();
  await assert.rejects(call("add_items", { trip_id, day: "2027-01-23", items: [{ title: "好" }, { title: "壞", links: [{ url: "javascript:alert(1)" }] }] }), /網址格式/);
  await assert.rejects(call("add_items", { trip_id, day: "2027-02-23", items: [{ title: "x" }] }), /找不到這一天/);
  await assert.rejects(call("add_items", { trip_id, day: "2027-01-23", items: [{ title: "x", start: "9am" }] }), /時間格式/);
  await assert.rejects(call("update_item", { trip_id, id: "zzz", title: "x" }), /找不到行程/);
  assert.equal(ver(), v);
  assert.equal(sqlite.prepare("SELECT count(*) n FROM trip_revisions WHERE trip_id=?").get(trip_id).n, v - 1);
});

test("分叉路線：修改時同名行程同步內容", async () => {
  const trip_id = await mk();
  const v = (title) => [{ id: title + Math.random(), title, type: "place", dur: 30, details: "", links: [], photos: [] }];
  const it = (id, title, start) => ({ id, start, locked: false, done: false, active: 0, children: [], variants: v(title) });
  const row = sqlite.prepare("SELECT doc FROM trips WHERE id=?").get(trip_id), doc = JSON.parse(row.doc);
  doc.days[1].items = [it("a", "A", 540), { id: "br", branch: true, active: "r1", routes: [{ id: "r1", name: "一", items: [it("x1", "X", 600)] }, { id: "r2", name: "二", items: [it("x2", "X", 660)] }] }, it("z", "Z", 700)];
  sqlite.prepare("UPDATE trips SET doc=? WHERE id=?").run(JSON.stringify(doc), trip_id);
  const r = await call("update_item", { trip_id, id: "x1", summary: "新" });
  const routes = r.day.items[1].routes;
  assert.equal(routes[1].items[0].summary, "新");
  assert.equal(routes[1].items[0].start, "11:00");
  const r2 = await call("add_items", { trip_id, day: "2027-01-23", after_id: "x1", items: [{ title: "Y", duration_min: 90 }] });
  assert.equal(r2.day.items[1].routes[0].items[1].title, "Y");
  assert.equal(r2.day.items[2].start, "12:00");
});
