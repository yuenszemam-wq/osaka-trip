// 行程資料的修改邏輯（伺服器端，供 Claude 連接器使用）
// 規則和 public/app.js 一致：主行程推後其他行程、固定時間（locked）不動、子行程不影響時間、分叉路線同名行程共用內容。
// 改動 app.js 的時間或分叉規則時，這裡要一併更新。
import { HttpError } from "./db.js";

const bad = (msg) => new HttpError(400, msg);
const clone = (o) => JSON.parse(JSON.stringify(o));
export const uid = () => crypto.randomUUID().replace(/-/g, "").slice(0, 12);
const pad = (n) => String(n).padStart(2, "0");

export const TYPES = ["place", "food", "shop", "stay", "transport", "flight", "info"];
export const PAYS = ["cash", "ic", "card", "other"];
export const CURRENCIES = ["JPY", "HKD", "TWD", "KRW", "CNY", "USD", "EUR", "GBP", "THB", "SGD", "MYR", "AUD", "CAD", "VND"];
const WEEK = ["日", "一", "二", "三", "四", "五", "六"];
const MONTHS = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];
const MAP_RE = /google\.[^/]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps|maps\.apple\.com/;

// ---------- 基本 ----------
export const V = (it) => it.variants[Math.min(it.active || 0, it.variants.length - 1)];
const isInfo = (it) => V(it).type === "info";
const endOf = (it) => (it.start == null ? null : it.start + (V(it).dur || 0));
const isBranch = (n) => !!(n && n.branch);
const activeRoute = (b) => b.routes.find((r) => r.id === b.active) || b.routes[0];
const has = (o, k) => o[k] !== undefined;

export function clock(min) {
  if (min == null) return null;
  return `${pad(Math.floor(min / 60))}:${pad(min % 60)}`; // 翌日凌晨顯示為 24:30、25:00…
}
function parseClock(v) {
  const m = /^(\d{1,2}):([0-5]\d)$/.exec(String(v).trim());
  if (!m || +m[1] > 29) throw bad(`時間格式不正確：${v}（要用 HH:MM；翌日凌晨用 24:00–29:59）`);
  return +m[1] * 60 + +m[2];
}
const isDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(Date.parse(s + "T00:00:00Z")) && new Date(s + "T00:00:00Z").toISOString().startsWith(s);
export const addDays = (iso, n) => new Date(Date.parse(iso + "T00:00:00Z") + n * 864e5).toISOString().slice(0, 10);

// 旅程中每一日的日期（與 app.js 的 dayDate 相同）：[[dayId, "YYYY-MM-DD" | null], …]
export function dayDates(doc) {
  const days = doc.days.filter((x) => x.kind === "day");
  const y = +((/(20\d\d)/.exec((doc.meta && doc.meta.dates) || "") || [])[1] || new Date().getFullYear());
  const first = /^(\d{1,2})/.exec((days[0] && days[0].sub) || "");
  return days.map((d) => {
    if (d.date) return [d.id, d.date];
    const m = /^(\d{1,2})[.\/-](\d{1,2})$/.exec((d.sub || "").trim());
    if (!m) return [d.id, null];
    const yy = first && +m[1] < +first[1] ? y + 1 : y;
    return [d.id, `${yy}-${pad(m[1])}-${pad(m[2])}`];
  });
}

function seq(d) {
  const out = [];
  d.items.forEach((n, i) => {
    if (isBranch(n)) activeRoute(n).items.forEach((it, k) => out.push({ item: it, arr: activeRoute(n).items, idx: k, branch: n }));
    else out.push({ item: n, arr: d.items, idx: i, branch: null });
  });
  return out;
}
function locate(d, id) {
  const scan = (arr) => {
    for (let i = 0; i < arr.length; i++) {
      const it = arr[i];
      if (isBranch(it)) { for (const r of it.routes) { const f = scan(r.items); if (f) return f; } continue; }
      if (it.id === id) return { day: d, item: it, index: i, arr, parent: null };
      const ci = (it.children || []).findIndex((c) => c.id === id);
      if (ci >= 0) return { day: d, item: it.children[ci], index: ci, arr: it.children, parent: it };
    }
    return null;
  };
  return scan(d.items);
}
function findItem(doc, id) {
  for (const d of doc.days) { const f = locate(d, id); if (f) return f; }
  throw new HttpError(404, `找不到行程 ${id}，請先用 get_trip 查 id`);
}
function ideasDay(doc, create) {
  let d = doc.days.find((x) => x.id === "ideas") || doc.days.find((x) => x.kind === "info" && /備選/.test((x.label || "") + (x.title || "")));
  if (!d && create) { d = { id: "ideas", kind: "info", label: "備選地點", sub: "IDEAS", title: "備選地點", subtitle: "未排進行程的地點，可以先放這裡", items: [] }; doc.days.push(d); }
  return d;
}
// day 可以是分頁 id、日期（YYYY-MM-DD）、"ideas"（備選地點）或 "stay"（住宿）
export function findDay(doc, key) {
  key = String(key || "");
  if (key === "ideas") return ideasDay(doc, true);
  let d = doc.days.find((x) => x.id === key);
  if (!d && key === "stay") d = doc.days.find((x) => x.kind === "info" && /住宿/.test(x.label || ""));
  if (!d && isDate(key)) { const hit = dayDates(doc).find((x) => x[1] === key); if (hit) d = doc.days.find((x) => x.id === hit[0]); }
  if (!d) throw new HttpError(404, `找不到這一天：${key}（可用分頁 id、YYYY-MM-DD、ideas 或 stay）`);
  return d;
}

// ---------- 時間 ----------
function shiftItem(it, delta) {
  if (it.start != null) it.start += delta;
  for (const c of it.children || []) if (c.start != null && !c.locked) c.start += delta;
}
function rippleFrom(d, pos, delta) {
  if (!delta) return 0;
  const list = seq(d);
  let n = 0;
  for (let j = pos + 1; j < list.length; j++) {
    const it = list[j].item;
    if (it.start == null) continue;
    if (it.locked) break;
    shiftItem(it, delta);
    n++;
  }
  return n;
}
const posOf = (d, it) => seq(d).findIndex((x) => x.item === it);
// 和下一項重疊時，把之後的行程推後
function pushOverlap(d, it) {
  const p = posOf(d, it);
  if (p < 0 || it.start == null) return 0;
  const next = seq(d).slice(p + 1).map((x) => x.item).find((x) => x.start != null);
  const delta = next ? endOf(it) - next.start : 0;
  return delta > 0 ? rippleFrom(d, p, delta) : 0;
}
function warnings(d) {
  const out = [];
  let prev = null;
  for (const { item: it } of seq(d)) {
    if (it.start == null) continue;
    if (prev && it.start < endOf(prev)) out.push(`「${V(it).title}」（${clock(it.start)}）與上一項「${V(prev).title}」（至 ${clock(endOf(prev))}）重疊 ${endOf(prev) - it.start} 分鐘`);
    if (it.start >= 1800) out.push(`「${V(it).title}」被推到翌日 06:00 之後，這天的行程太滿`);
    prev = it;
  }
  return out;
}
const nodeStart = (n) => (isBranch(n) ? (activeRoute(n).items.find((x) => x.start != null) || {}).start ?? null : n.start);
// 按開始時間找插入位置（沒有時間的項目跟著前一項）
function slotFor(arr, start) {
  const i = arr.findIndex((n) => { const s = nodeStart(n); return s != null && s > start; });
  return i < 0 ? arr.length : i;
}
// 放進某一天：有 after 就放在它之後，否則按時間放；沒有時間就接在前一項之後
function place(d, it, after) {
  let arr = d.items, at;
  if (after === "start") at = 0;
  else if (after) {
    const f = locate(d, after);
    if (!f) throw bad(`after_id ${after} 不在這一天`);
    if (f.parent) { const pf = locate(d, f.parent.id); arr = pf.arr; at = pf.index + 1; } else { arr = f.arr; at = f.index + 1; }
  } else at = it.start != null && !isInfo(it) ? slotFor(arr, it.start) : arr.length;
  arr.splice(at, 0, it);
  if (d.kind !== "day" || isInfo(it)) { it.start = null; it.locked = false; return; }
  if (it.start == null) {
    const list = seq(d).map((x) => x.item), p = list.indexOf(it);
    const prev = list.slice(0, Math.max(p, 0)).reverse().find((x) => x.start != null);
    const next = list.slice(p + 1).find((x) => x.start != null);
    it.start = prev ? endOf(prev) : next ? next.start : 540;
  }
}

// ---------- 分叉路線：同名行程共用內容 ----------
const twinContent = (it) => JSON.stringify([it.active || 0, it.variants.map(({ id, dur, ...r }) => r)]);
function eachBranch(doc, fn) { for (const d of doc.days) for (const n of d.items) if (isBranch(n)) fn(n); }
export function twinKeys(doc) {
  const m = new Map();
  eachBranch(doc, (b) => { for (const r of b.routes) for (const it of r.items) m.set(it.id, twinContent(it)); });
  return m;
}
export function syncTwins(doc, before) {
  eachBranch(doc, (b) => {
    const groups = new Map();
    for (const r of b.routes) for (const it of r.items) {
      const t = (V(it).title || "").trim();
      if (!t || isInfo(it)) continue;
      if (!groups.has(t)) groups.set(t, []);
      groups.get(t).push([r, it]);
    }
    for (const g of groups.values()) {
      if (new Set(g.map(([r]) => r)).size < 2) continue;
      const src = g.find(([, it]) => before.get(it.id) !== twinContent(it));
      if (!src) continue;
      const s = src[1];
      for (const [r, it] of g) {
        if (it === s || r === src[0]) continue;
        it.variants = s.variants.map((v, k) => ({ ...clone(v), id: (it.variants[k] && it.variants[k].id) || uid(), dur: it.variants[k] ? it.variants[k].dur : v.dur }));
        it.active = s.active || 0;
      }
    }
  });
}

// ---------- 由輸入建立／修改項目 ----------
const text = (v, max) => String(v ?? "").replace(/\s+$/, "").slice(0, max);
function httpUrl(u) {
  u = String(u || "").trim();
  if (!u) return "";
  if (!/^https?:\/\/\S+$/i.test(u)) throw bad(`網址格式不正確：${u}（需要 https:// 開頭）`);
  return u;
}
const isMap = (l) => (l.kind ? l.kind === "map" : MAP_RE.test(l.url || ""));
function mapLinks(list, old = []) {
  return list.map((m) => {
    const label = text(m.name, 200).trim(), addr = text(m.address, 300).trim(), given = httpUrl(m.url);
    if (!label && !addr && !given) throw bad("地圖需要 name、address 或 url 其中一項");
    const url = given || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(label || addr);
    const o = { kind: "map", label: label || addr || "地圖", url };
    if (addr) o.addr = addr;
    const same = old.find((l) => l.geo && l.label === o.label && (l.addr || "") === addr); // 保留已定位的座標
    if (same) o.geo = same.geo;
    return o;
  });
}
const webLinks = (list) => list.map((l) => {
  const url = httpUrl(l.url);
  if (!url) throw bad("連結需要 url");
  return { kind: "web", label: text(l.label, 200).trim() || url.replace(/^https?:\/\/(www\.)?/, "").split("/")[0], url };
});
function amount(v) {
  if (v === null) return null;
  const n = Number(v);
  if (!Number.isFinite(n) || n < 0) throw bad(`金額不正確：${v}`);
  return Math.round(n * 100) / 100;
}
function applyCost(target, c, cur) {
  const old = target.cost || {};
  const o = { plan: null, actual: null, cur, pay: "cash", ...old };
  if (has(c, "plan")) o.plan = amount(c.plan);
  if (has(c, "actual")) o.actual = amount(c.actual);
  if (has(c, "currency")) { if (!CURRENCIES.includes(c.currency)) throw bad(`不支援的貨幣：${c.currency}`); o.cur = c.currency; }
  if (has(c, "pay")) { if (!PAYS.includes(c.pay)) throw bad(`付款方式不正確：${c.pay}`); o.pay = c.pay; }
  if (o.actual !== old.actual || o.cur !== old.cur) { delete o.hkd; delete o.stmt; } // 已確認的港幣金額不再適用
  if (o.plan == null && o.actual == null && !(o.photos || []).length) delete target.cost; else target.cost = o;
}
// 內容欄位（只改有傳入的）
function applyVariant(v, a, cur) {
  if (has(a, "title")) { v.title = text(a.title, 200).trim(); }
  if (!v.title) throw bad("行程需要 title");
  if (has(a, "type")) { if (!TYPES.includes(a.type)) throw bad(`類型不正確：${a.type}`); v.type = a.type; }
  if (has(a, "duration_min")) {
    const n = Number(a.duration_min);
    if (!Number.isInteger(n) || n < 0 || n > 1440) throw bad(`duration_min 不正確：${a.duration_min}`);
    v.dur = n;
  }
  if (has(a, "summary")) v.summary = text(a.summary, 300).trim();
  if (has(a, "details")) v.details = text(a.details, 8000);
  if (has(a, "maps") || has(a, "links")) {
    const old = v.links || [], maps = old.filter(isMap), web = old.filter((l) => !isMap(l));
    v.links = [...(has(a, "maps") ? mapLinks(a.maps || [], maps) : maps), ...(has(a, "links") ? webLinks(a.links || []) : web)];
  }
  for (const [k, f] of [["stay_from", "stayFrom"], ["stay_to", "stayTo"]]) if (has(a, k)) {
    if (!a[k]) { delete v[f]; continue; }
    if (!isDate(a[k])) throw bad(`${k} 要用 YYYY-MM-DD`);
    v[f] = a[k];
  }
  if (v.stayFrom && v.stayTo && v.stayTo < v.stayFrom) throw bad("退房日期不可以早過入住日期");
  if (a.cost) applyCost(v, a.cost, cur);
  if (v.type === "info") v.dur = 0;
  return v;
}
const newVariant = (a, cur) => applyVariant({ id: uid(), title: "", type: "place", dur: a.type === "transport" ? 30 : 60, details: "", links: [], photos: [] }, a, cur);
function newItem(a, cur, child) {
  const it = { id: uid(), start: has(a, "start") && a.start ? parseClock(a.start) : null, locked: !!a.locked, done: false, active: 0, children: [],
    variants: [newVariant(a, cur), ...(a.alternatives || []).map((x) => newVariant({ type: a.type, duration_min: a.duration_min, ...x }, cur))] };
  if (a.area) it.area = text(a.area, 40).trim();
  if (child) { delete it.children; if (!has(a, "duration_min")) V(it).dur = 0; } else it.children = (a.children || []).map((c) => newItem(c, cur, true));
  if (isInfo(it)) { it.start = null; it.locked = false; }
  if (it.locked && it.start == null) throw bad(`固定時間的行程需要 start：${V(it).title}`);
  return it;
}
const curOf = (doc) => (doc.meta && doc.meta.currency) || "JPY";

// ---------- 修改動作 ----------
export function addItems(doc, a) {
  if (!Array.isArray(a.items) || !a.items.length) throw bad("items 不可以是空的");
  const d = findDay(doc, a.day), cur = curOf(doc), ids = [];
  if (a.parent_id) {
    const f = locate(d, a.parent_id);
    if (!f || f.parent) throw bad("parent_id 要是這一天的主行程");
    for (const x of a.items) { const it = newItem(x, cur, true); (f.item.children = f.item.children || []).push(it); ids.push(it.id); }
    return { day: d, ids };
  }
  let after = a.after_id, moved = 0;
  for (const x of a.items) {
    const it = newItem(x, cur);
    if (d.kind !== "day" && it.children.length) throw bad("子行程只可以放在行程日");
    place(d, it, after);
    if (after) after = it.id;
    if (d.kind === "day" && a.push_later !== false) moved += pushOverlap(d, it);
    ids.push(it.id);
  }
  return { day: d, ids, moved };
}

export function updateItem(doc, a) {
  const f = findItem(doc, a.id), it = f.item, d = f.day, cur = curOf(doc);
  const oldStart = it.start, oldEnd = endOf(it);
  for (const x of a.add_alternatives || []) it.variants.push(newVariant({ type: V(it).type, duration_min: V(it).dur || undefined, ...x }, cur));
  if (has(a, "use_alternative")) {
    if (!Number.isInteger(a.use_alternative) || !it.variants[a.use_alternative]) throw bad(`沒有第 ${a.use_alternative} 個方案（由 0 開始）`);
    it.active = a.use_alternative;
  }
  applyVariant(V(it), a, cur);
  if (has(a, "area")) { const s = text(a.area, 40).trim(); if (s) it.area = s; else delete it.area; }
  if (has(a, "done")) it.done = !!a.done;
  if (has(a, "start")) {
    if (a.start) it.start = parseClock(a.start);
    else if (f.parent) it.start = null;
    else if (d.kind === "day" && !isInfo(it)) throw bad("主行程需要開始時間");
  }
  if (has(a, "locked")) it.locked = !!a.locked;
  if (isInfo(it) || d.kind !== "day") { it.start = null; it.locked = false; }
  if (f.parent || d.kind !== "day") return { day: d };
  if (it.start == null && !isInfo(it)) { f.arr.splice(f.index, 1); const prev = f.arr[f.index - 1]; place(d, it, prev && !isBranch(prev) ? prev.id : undefined); return { day: d }; }
  if (it.start == null) return { day: d };
  if (oldStart != null && it.start !== oldStart) for (const c of it.children || []) if (c.start != null && !c.locked) c.start += it.start - oldStart;
  const mode = a.time_mode || "push";
  let moved = 0;
  if (mode === "shift" && oldEnd != null) moved = rippleFrom(d, posOf(d, it), endOf(it) - oldEnd);
  // 改了開始時間後和前後次序不符：只移動這一項，其他次序不變
  if (it.start !== oldStart) {
    const i = f.arr.indexOf(it);
    const before = f.arr.slice(0, i).map(nodeStart).filter((s) => s != null), later = f.arr.slice(i + 1).map(nodeStart).filter((s) => s != null);
    if (before.some((s) => s > it.start) || later.some((s) => s < it.start)) { f.arr.splice(i, 1); f.arr.splice(slotFor(f.arr, it.start), 0, it); }
  }
  if (mode === "push") moved = pushOverlap(d, it);
  return { day: d, moved };
}

function takeOut(f, pull) {
  const d = f.day, it = f.item, p = f.parent || d.kind !== "day" ? -1 : posOf(d, it);
  const dur = it.start != null ? V(it).dur || 0 : 0;
  f.arr.splice(f.index, 1);
  return pull && dur && p >= 0 ? rippleFrom(d, p - 1, -dur) : 0;
}

export function moveItem(doc, a) {
  const f = findItem(doc, a.id), it = f.item, from = f.day, to = findDay(doc, a.to_day);
  if (a.after_id === a.id) throw bad("after_id 不可以是同一項");
  const oldStart = it.start;
  takeOut(f, a.pull_earlier);
  if (to.kind !== "day") {
    const kids = it.children || [], ideas = to === ideasDay(doc);
    it.children = []; it.done = false; it.locked = false; it.start = null;
    if (ideas && from.kind === "day") { it.from = `${from.label}${oldStart != null ? " " + clock(oldStart) : ""}`; it.fromDay = from.id; it.fromStart = oldStart; }
    place(to, it, a.after_id);
    // 備注頁沒有子行程：分拆成獨立項目
    for (const c of kids) to.items.push({ ...c, children: [], locked: false, done: false, start: null, ...(ideas && from.kind === "day" ? { from: `${from.label}・${V(it).title}`, fromDay: from.id, fromStart: c.start ?? oldStart } : {}) });
    return { day: to, from };
  }
  it.children = it.children || [];
  if (a.start) it.start = parseClock(a.start);
  else if (!it.locked) it.start = null; // 固定時間的行程保留原本時間
  if (from !== to) it.done = false;
  if (!isInfo(it) && !V(it).dur) V(it).dur = 60;
  place(to, it, a.after_id);
  if (oldStart != null && it.start != null) for (const c of it.children) if (c.start != null) c.start += it.start - oldStart;
  delete it.from; delete it.fromDay; delete it.fromStart;
  const moved = a.push_later !== false ? pushOverlap(to, it) : 0;
  return { day: to, from, moved };
}

export function deleteItem(doc, a) {
  const s = (doc.shopping || []).findIndex((x) => x.id === a.id);
  if (s >= 0) return { title: doc.shopping.splice(s, 1)[0].name };
  const f = findItem(doc, a.id);
  const title = V(f.item).title, moved = takeOut(f, a.pull_earlier);
  return { day: f.day, title, moved };
}

export function saveShopping(doc, a) {
  const L = (doc.shopping = doc.shopping || []);
  let x = a.id ? L.find((e) => e.id === a.id) : null;
  if (a.id && !x) throw new HttpError(404, "找不到這個購物項目");
  if (!x) { x = { id: "s-" + uid(), name: "", qty: 1, where: "", forWho: "", note: "", plan: null, actual: null, cur: curOf(doc), done: false }; L.push(x); }
  if (has(a, "name")) x.name = text(a.name, 200).trim();
  if (!x.name) throw bad("購物項目需要 name");
  if (has(a, "qty")) { if (!Number.isInteger(a.qty) || a.qty < 1) throw bad("qty 要是 1 或以上的整數"); x.qty = a.qty; }
  for (const [k, t] of [["where", "where"], ["for_who", "forWho"], ["note", "note"]]) if (has(a, k)) x[t] = text(a[k], 300).trim();
  if (has(a, "currency")) { if (!CURRENCIES.includes(a.currency)) throw bad(`不支援的貨幣：${a.currency}`); if (x.cur !== a.currency) { delete x.hkd; delete x.stmt; } x.cur = a.currency; }
  if (has(a, "budget")) x.plan = amount(a.budget);
  if (has(a, "done")) x.done = !!a.done;
  return { id: x.id, name: x.name };
}

// ---------- 旅程和日子 ----------
const utc = (iso) => new Date(iso + "T00:00:00Z");
const subOf = (iso) => iso.slice(5).replace("-", ".");
const titleOf = (iso) => { const x = utc(iso); return `${x.getUTCMonth() + 1}月${x.getUTCDate()}日・星期${WEEK[x.getUTCDay()]}`; };
function datesText(from, to) {
  const a = utc(from), b = utc(to), M = (x) => MONTHS[x.getUTCMonth()], y = (x) => x.getUTCFullYear();
  if (from === to) return `${a.getUTCDate()} ${M(a)} ${y(a)}`;
  if (from.slice(0, 7) === to.slice(0, 7)) return `${a.getUTCDate()}—${b.getUTCDate()} ${M(a)} ${y(a)}`;
  // 跨年要寫出兩個年份（App 用第一個年份推算每天的日期）
  return `${a.getUTCDate()} ${M(a).slice(0, 3)}${y(a) !== y(b) ? " " + y(a) : ""} — ${b.getUTCDate()} ${M(b).slice(0, 3)} ${y(b)}`;
}
export function newTrip(a) {
  const title = text(a.title, 100).trim(), n = a.days;
  if (!title) throw bad("旅程需要 title");
  if (!isDate(a.start_date || "")) throw bad("start_date 要用 YYYY-MM-DD");
  if (!Number.isInteger(n) || n < 1 || n > 30) throw bad("days 要是 1–30");
  if (!CURRENCIES.includes(a.currency)) throw bad(`不支援的貨幣：${a.currency}`);
  const dates = Array.from({ length: n }, (_, i) => addDays(a.start_date, i));
  return {
    title,
    meta: { title, name: text(a.name, 60).trim() || title, subtitle: text(a.subtitle, 100).trim(), dates: datesText(dates[0], dates[n - 1]), currency: a.currency, rate: null, rateDate: null },
    migrations: ["d1-plan-b", "plans-to-branch", "trip-meta"],
    expenses: [],
    days: [
      { id: "stay", kind: "info", label: "住宿", sub: "STAY", title: "住宿資料", subtitle: "", items: [] },
      ...dates.map((iso, i) => ({ id: `d${i + 1}-${uid().slice(0, 4)}`, kind: "day", label: "DAY " + (i + 1), sub: subOf(iso), title: titleOf(iso), subtitle: "", items: [] })),
      { id: "ideas", kind: "info", label: "備選地點", sub: "IDEAS", title: "備選地點", subtitle: "未排進行程的地點，可以先放這裡", items: [] },
    ],
  };
}
export function updateTrip(doc, a) {
  const m = (doc.meta = doc.meta || {});
  if (has(a, "title")) { const t = text(a.title, 100).trim(); if (!t) throw bad("旅程名稱不可以是空的"); m.title = doc.title = t; }
  if (has(a, "name")) m.name = text(a.name, 60).trim();
  if (has(a, "subtitle")) m.subtitle = text(a.subtitle, 100).trim();
  if (a.add_days) {
    if (!Number.isInteger(a.add_days) || a.add_days < 1) throw bad("add_days 要是 1 或以上的整數");
    const list = dayDates(doc);
    if (list.length + a.add_days > 60) throw bad("旅程太長");
    let last = list.length ? list[list.length - 1][1] : null;
    if (!last) throw bad("最後一天沒有日期，請先在 App 填寫");
    const first = list[0][1];
    for (let i = 0; i < a.add_days; i++) {
      last = addDays(last, 1);
      let at = 0; doc.days.forEach((x, k) => { if (x.kind === "day") at = k + 1; });
      doc.days.splice(at, 0, { id: "d-" + uid(), kind: "day", label: "DAY " + (list.length + i + 1), sub: subOf(last), title: titleOf(last), subtitle: "", items: [] });
    }
    if (first) m.dates = datesText(first, last);
  }
}
export function updateDay(doc, a) {
  const d = findDay(doc, a.day);
  if (has(a, "title")) d.title = text(a.title, 100).trim();
  if (has(a, "subtitle")) d.subtitle = text(a.subtitle, 200).trim();
  return { day: d };
}

// ---------- 輸出 ----------
function costView(c) { return c && (c.plan != null || c.actual != null) ? { plan: c.plan ?? undefined, actual: c.actual ?? undefined, currency: c.cur, pay: c.pay } : undefined; }
function variantView(v) {
  const maps = (v.links || []).filter(isMap), web = (v.links || []).filter((l) => !isMap(l));
  return { summary: v.summary || undefined, details: v.details || undefined,
    maps: maps.length ? maps.map((l) => ({ name: l.label, address: l.addr, url: l.url })) : undefined,
    links: web.length ? web.map((l) => ({ label: l.label, url: l.url })) : undefined,
    stay_from: v.stayFrom, stay_to: v.stayTo, cost: costView(v.cost), photos: (v.photos || []).length || undefined };
}
export function itemView(it, full) {
  const v = V(it);
  return { id: it.id, start: clock(it.start) ?? undefined, end: v.dur && it.start != null ? clock(endOf(it)) : undefined, duration_min: v.dur || undefined,
    title: v.title, type: v.type, area: it.area, locked: it.locked || undefined, done: it.done || undefined,
    ...(full ? variantView(v) : { summary: v.summary || undefined, cost: costView(v.cost) }),
    alternatives: it.variants.length > 1 ? it.variants.map((x, i) => ({ index: i, active: x === v || undefined, title: x.title, duration_min: x.dur, ...(full && x !== v ? variantView(x) : {}) })) : undefined,
    children: (it.children || []).length ? it.children.map((c) => itemView(c, full)) : undefined };
}
export function dayView(doc, d, full) {
  const date = (dayDates(doc).find((x) => x[0] === d.id) || [])[1] || undefined, warn = d.kind === "day" ? warnings(d) : [];
  return { id: d.id, kind: d.kind, label: d.label, date, title: d.title, subtitle: d.subtitle || undefined,
    items: d.items.map((n) => (isBranch(n) ? { branch_id: n.id, routes: n.routes.map((r) => ({ name: r.name, active: r === activeRoute(n) || undefined, items: r.items.map((x) => itemView(x, full)) })) } : itemView(n, full))),
    warnings: warn.length ? warn : undefined };
}
export function tripView(doc) {
  const m = doc.meta || {};
  return { title: m.title || doc.title, name: m.name, subtitle: m.subtitle, dates: m.dates, currency: m.currency, budget: m.budget,
    companions: (m.companions || []).map((c) => c.name), days: doc.days.map((d) => dayView(doc, d, false)),
    shopping: (doc.shopping || []).map((x) => ({ id: x.id, name: x.name, qty: x.qty, where: x.where || undefined, for_who: x.forWho || undefined, note: x.note || undefined, budget: x.plan ?? undefined, currency: x.cur, done: x.done || undefined })) };
}
