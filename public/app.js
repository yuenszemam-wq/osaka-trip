/* 旅行手帳 — 前端（不需編譯） */
(() => {
"use strict";

// ---------- 類別、圖示、貨幣 ----------
const CATS = {
  place: ["活動", "sparkles", "activity"],
  food: ["餐飲", "utensils", "food"],
  shop: ["購物", "bag", "shop"],
  stay: ["住宿", "bed", "stay"],
  transport: ["交通", "train", "transport"],
  flight: ["航班", "plane", "flight"],
  info: ["資訊", "info", "info"],
};
const TYPES = Object.fromEntries(Object.entries(CATS).map(([k, c]) => [k, c[0]]));
const catOf = (t) => CATS[t] || CATS.place;
const catVar = (t) => `var(--c-${catOf(t)[2]})`;
const isInfo = (it) => V(it).type === "info";

const ICONS = {
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 12 10 5 10-5M2 17l10 5 10-5"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
  map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  train: '<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M9 21l1.5-4M15 21l-1.5-4M8.5 14h.01M15.5 14h.01"/>',
  plane: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
  utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/>',
  bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0"/>',
  bed: '<path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9"/>',
  sparkles: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 3v4M17 5h4"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  up: '<path d="m18 15-6-6-6 6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  branch: '<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="7" r="2.5"/><path d="M6 8.5v7M18 9.5c0 4.5-6 3.5-10.5 7"/>',
  nav: '<path d="m3 11 19-9-9 19-2-8z"/>',
  ext: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  grip: '<circle cx="9" cy="6" r="1.4"/><circle cx="15" cy="6" r="1.4"/><circle cx="9" cy="12" r="1.4"/><circle cx="15" cy="12" r="1.4"/><circle cx="9" cy="18" r="1.4"/><circle cx="15" cy="18" r="1.4"/>',
  cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.6 12.4a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.6L21 7H6"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
  monitor: '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
  unlock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
  pin: '<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/>',
  wand: '<path d="m14.5 4.5 5 5L8 21l-5-5z"/><path d="m12 7 5 5"/><path d="M19 2v3M20.5 3.5h-3M5 3v3M6.5 4.5h-3"/>',
  book: '<path d="M4 19.5V5a2 2 0 0 1 2-2h13v16H6.5A2.5 2.5 0 0 0 4 21.5 2.5 2.5 0 0 0 6.5 24H19"/><path d="M8 7h7M8 11h5"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  wallet: '<path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v3M21 12v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5"/><path d="M17 12h4v4h-4a2 2 0 0 1 0-4z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  auto: '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  pencil: '<path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/>',
  camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>',
  archive: '<rect x="2" y="3" width="20" height="5" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>',
  back: '<path d="M9 14 4 9l5-5"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/>',
  history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l4 2"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
  refresh: '<path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"/><path d="M21 3v5h-5"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.8 1.2V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3.1 14H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 3.1V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 20.9 10H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  note: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
  bulb: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2z"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  swap: '<path d="M16 3l4 4-4 4M20 7H4M8 21l-4-4 4-4M4 17h16"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  suitcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
};
const icon = (n) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ""}</svg>`;

// 貨幣：港幣合計；當地貨幣以匯率換算
const CUR = { JPY: "¥", HKD: "HK$", TWD: "NT$", KRW: "₩", CNY: "人民幣¥", USD: "US$", EUR: "€", GBP: "£", THB: "฿", SGD: "S$", MYR: "RM", AUD: "A$", CAD: "C$", VND: "₫" };
const CUR_NAME = { JPY: "日圓", HKD: "港幣", TWD: "新台幣", KRW: "韓圜", CNY: "人民幣", USD: "美元", EUR: "歐元", GBP: "英鎊", THB: "泰銖", SGD: "新加坡元", MYR: "馬幣", AUD: "澳元", CAD: "加元", VND: "越南盾" };
const NO_DEC = new Set(["JPY", "KRW", "VND", "TWD"]);
function money(n, cur) {
  if (n == null || isNaN(n)) return "";
  const dec = cur === "HKD" ? (Math.abs(n) >= 100 ? 0 : 1) : NO_DEC.has(cur) ? 0 : 2;
  const s = Math.abs(n).toLocaleString("en-US", { maximumFractionDigits: dec, minimumFractionDigits: 0 });
  return (n < 0 ? "−" : "") + (CUR[cur] || cur + " ") + s;
}
const localCur = () => (S.doc && S.doc.meta && S.doc.meta.currency) || "JPY";
// 付款方式
const PAY = { cash: ["現金", "💴"], ic: ["IC卡", "🚃"], card: ["信用卡", "💳"], other: ["其他", "•"] };
const payLabel = (p) => PAY[p] ? `${PAY[p][1]} ${PAY[p][0]}` : "";
// 現金（及用現金增值的 IC 卡）可以用手動固定的現金匯率
const cashRate = () => { const w = S.doc && S.doc.wallet; return w && w.cashRate > 0 ? w.cashRate : null; };
// IC 卡匯率：按增值時實際付的港幣計算（加權平均）；未填的話用現金匯率
const icRate = () => {
  const L = ((S.doc && S.doc.wallet) || {}).log || [];
  const ex = L.filter((x) => x.kind === "ic" && x.hkd > 0 && x.amount > 0);
  return ex.length ? ex.reduce((a, x) => a + x.hkd, 0) / ex.reduce((a, x) => a + x.amount, 0) : null;
};
function toHKD(n, cur, pay) {
  if (n == null || n === "" || isNaN(n)) return null;
  if (cur === "HKD") return +n;
  const m = S.doc.meta || {};
  if (cur !== (m.currency || "JPY")) return null;
  if (pay === "ic" && icRate()) return +n * icRate();
  if ((pay === "cash" || pay === "ic") && cashRate()) return +n * cashRate();
  return m.rate ? +n * m.rate : null;
}
const numOrNull = (v) => { const s = String(v ?? "").replace(/[,，\s]/g, ""); if (s === "") return null; const n = Number(s); return isFinite(n) ? n : null; };

const S = {
  tripId: null, trips: [], doc: null, version: 0, dayId: null, q: "",
  saving: false, pending: false, timer: null, conflict: null, offline: false,
  undo: [], open: new Set(), expanded: new Set(), closed: new Set(), altOpen: new Set(),
  photoMode: null, ideaFilter: "all", mapFilter: "all", mapSel: 0, mapDay: null, markers: [], view: "list", map: null, manage: false, theme: "auto",
};
const MONEY = "__money";
const DIARY = "__diary";
const SHOP = "__shop";
const WISH = "__wish";
const isSpecial = (id) => id === MONEY || id === DIARY || id === SHOP || id === WISH;

// ---------- helpers ----------
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
const clone = (o) => JSON.parse(JSON.stringify(o));
const safeUrl = (u) => /^https?:\/\//i.test(String(u || "").trim()) ? String(u).trim() : null;
const ls = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} },
  del(k) { try { localStorage.removeItem(k); } catch {} },
};
// 每個旅程各自的本機快取
const K = (name) => `trip.${S.tripId}.${name}`;
const API = (p = "") => `/api/trips/${encodeURIComponent(S.tripId)}${p}`;

function fmt(min) {
  if (min == null || isNaN(min)) return "";
  const next = min >= 1440;
  const m = ((min % 1440) + 1440) % 1440;
  return (next ? "翌日" : "") + String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
}
function hhmm(min) { // for <input type=time>
  if (min == null) return "";
  const m = ((min % 1440) + 1440) % 1440;
  return String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
}
function parseHHMM(v) {
  const m = /^(\d{1,2}):(\d{2})$/.exec(v || "");
  return m ? +m[1] * 60 + +m[2] : null;
}
const V = (it) => it.variants[Math.min(it.active || 0, it.variants.length - 1)];
const endOf = (it) => it.start == null ? null : it.start + (V(it).dur || 0);
const day = () => S.doc.days.find((d) => d.id === S.dayId) || S.doc.days[0];
// 一天的行程結構：d.items 是共用行程；其中可以有「分叉」節點
//   { id, branch: true, active: routeId, routes: [{ id, name, items: [...] }] }
// 分叉之前、之後的行程所有路線共用；只有分叉內的行程會隨路線切換。
const isBranch = (n) => !!(n && n.branch);
const activeRoute = (b) => b.routes.find((r) => r.id === b.active) || b.routes[0];
// 按顯示次序列出目前路線的所有主行程：{ item, arr, idx, branch }
function seq(d) {
  const out = [];
  d.items.forEach((n, i) => {
    if (isBranch(n)) activeRoute(n).items.forEach((it, k) => out.push({ item: it, arr: activeRoute(n).items, idx: k, branch: n }));
    else out.push({ item: n, arr: d.items, idx: i, branch: null });
  });
  return out;
}
// 在一天裡找出行程（包括未使用的路線和子行程）
function locate(d, id) {
  const scan = (arr, branch, route) => {
    for (let i = 0; i < arr.length; i++) {
      const it = arr[i];
      if (isBranch(it)) {
        for (const r of it.routes) { const f = scan(r.items, it, r); if (f) return f; }
        continue;
      }
      if (it.id === id) return { day: d, item: it, index: i, arr, parent: null, branch, route };
      const ci = (it.children || []).findIndex((c) => c.id === id);
      if (ci >= 0) return { day: d, item: it.children[ci], index: ci, arr: it.children, parent: it, branch, route };
    }
    return null;
  };
  return scan(d.items, null, null);
}
function findItem(id) {
  for (const d of S.doc.days) { const f = locate(d, id); if (f) return f; }
  return null;
}
const findItemIn = locate;
// 插入位置在顯示次序中的前一項（-1 = 最前面）
function insertPos(d, route, at) {
  const list = seq(d);
  let p = -1;
  if (route) {
    const { branch, route: r } = findRoute(d, route);
    if (at >= 0) return list.findIndex((x) => x.item === r.items[at]);
    const bi = d.items.indexOf(branch);
    list.forEach((x, k) => { if (x.arr === d.items && x.idx < bi) p = k; });
    return p;
  }
  if (at < 0) return -1;
  list.forEach((x, k) => { const top = x.branch ? d.items.indexOf(x.branch) : x.idx; if (top <= at) p = k; });
  return p;
}
function findBranch(d, id) { return d.items.find((n) => isBranch(n) && n.id === id); }
function findRoute(d, rid) {
  for (const n of d.items) if (isBranch(n)) { const r = n.routes.find((x) => x.id === rid); if (r) return { branch: n, route: r }; }
  return null;
}
function newItem(start, type = "place") {
  return { id: uid(), start, locked: false, done: false, active: 0, children: [],
    variants: [{ id: uid(), title: "", type, dur: 60, details: "", links: [], photos: [] }] };
}

// ---------- 時間自動調整 ----------
function shiftItem(it, delta) {
  if (it.start != null) it.start += delta;
  for (const c of it.children || []) if (c.start != null && !c.locked) c.start += delta;
}
// 把顯示次序第 pos 項之後的主行程全部移動 delta 分鐘，遇到「固定時間」的行程就停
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
function ripple(d, it, delta) { return rippleFrom(d, posOf(d, it), delta); }
function conflicts(d) {
  const out = {};
  let prevEnd = null, prevTitle = "";
  for (const { item: it } of seq(d)) {
    if (it.start == null) continue;
    if (prevEnd != null && it.start < prevEnd) out[it.id] = `與上一項「${prevTitle}」重疊 ${prevEnd - it.start} 分鐘`;
    prevEnd = endOf(it); prevTitle = V(it).title;
  }
  return out;
}
// ---------- 分叉路線 ----------
function copyItems(items) {
  return clone(items).map((it) => ({
    ...it, id: uid(), done: false,
    children: (it.children || []).map((c) => ({ ...c, id: uid(), done: false, variants: c.variants.map((v) => ({ ...v, id: uid() })) })),
    variants: it.variants.map((v) => ({ ...v, id: uid() })),
  }));
}
const planLetter = (i) => String.fromCharCode(65 + i);
// 連結分兩類：地圖（kind: "map"）和一般連結；舊資料按網址判斷
const MAP_RE = /google\.[^/]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps|maps\.apple\.com/;
const isMapLink = (l) => l.kind ? l.kind === "map" : MAP_RE.test(l.url || "");
function normUrl(u) {
  u = String(u || "").trim(); if (!u) return "";
  if (!/^[a-z]+:\/\//i.test(u) && /^[\w.-]+\.[a-z]{2,}/i.test(u)) u = "https://" + u;
  return safeUrl(u) || null;
}
function routeEnd(r) {
  let e = null;
  for (const it of r.items) { const x = endOf(it); if (x != null && (e == null || x > e)) e = x; }
  return e;
}
// 切換路線：之後的共用行程按兩條路線的結束時間差移動
function switchRoute(d, b, rid) {
  const oldR = activeRoute(b), newR = b.routes.find((r) => r.id === rid);
  if (!newR || oldR === newR) return 0;
  const oe = routeEnd(oldR), ne = routeEnd(newR);
  b.active = rid;
  if (oe == null || ne == null || oe === ne) return { n: 0, delta: 0 };
  const list = seq(d);
  const bi = d.items.indexOf(b);
  const firstAfter = list.findIndex((x) => x.arr === d.items && x.idx > bi);
  if (firstAfter < 0) return { n: 0, delta: 0 };
  return { n: rippleFrom(d, firstAfter - 1, ne - oe), delta: ne - oe };
}

const durText = (m) => m >= 60 ? `${Math.floor(m / 60)} 小時${m % 60 ? ` ${m % 60} 分` : ""}` : `${m} 分鐘`;

// ---------- 修改與儲存 ----------
function commit(mut, msg) {
  S.undo.push(JSON.stringify(S.doc));
  if (S.undo.length > 40) S.undo.shift();
  const before = twinKeys(S.doc);
  // 修改前已經不一致（之前選了「保持次序」）的行程，不再重複詢問
  const prevMoved = {};
  for (const d of S.doc.days) if (d.kind === "day") prevMoved[d.id] = pendingMoves(d);
  const res = mut(S.doc);
  syncTwins(S.doc, before);
  // 時間改變後次序和時間不一致：先問清楚，不會自動打亂次序
  const reorder = [];
  for (const d of S.doc.days) if (d.kind === "day") {
    const a = seq(d).map((e) => e.item), sigA = orderSig(d), snap = JSON.stringify(d.items);
    sortDayByTime(d);
    if (orderSig(d) === sigA) continue;
    if (res && res.sort) continue; // 使用者自己按了「按時間排列」
    const b = seq(d).map((e) => e.item.id), mv = movedItems(a.map((x) => x.id), b), pm = prevMoved[d.id] || new Set();
    d.items = JSON.parse(snap);
    if (mv.every((id) => pm.has(id)) && pm.size) continue;
    reorder.push({ id: d.id, label: d.label + (d.sub ? " · " + d.sub : ""), moved: movedItems(a.map((x) => x.id), b).map((id) => { const x = a.find((y) => y.id === id); return { title: V(x).title, start: x.start }; }) });
  }
  queueWishSync();
  persistLocal(true);
  render();
  scheduleSave();
  if (msg || (res && res.msg)) toast(msg || res.msg, true);
  if (reorder.length) openReorderConfirm(reorder);
}
function pendingMoves(d) {
  const t = { ...d, items: JSON.parse(JSON.stringify(d.items)) }, a = seq(t).map((e) => e.item.id), sig = orderSig(t);
  sortDayByTime(t);
  return orderSig(t) === sig ? new Set() : new Set(movedItems(a, seq(t).map((e) => e.item.id)).concat(["*"]));
}
function orderSig(d) { return dayItemsDeep(d).map((x) => x.id).join(",") + "|" + seq(d).map((e) => e.item.id).join(","); }
// 次序改變了的行程（保留最長的不變次序，其餘就是被移動的）
function movedItems(a, b) {
  const pos = new Map(b.map((id, i) => [id, i])), seqB = a.map((id) => pos.get(id) ?? -1);
  const n = seqB.length, len = Array(n).fill(1), prev = Array(n).fill(-1);
  for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) if (seqB[j] < seqB[i] && len[j] + 1 > len[i]) { len[i] = len[j] + 1; prev[i] = j; }
  let k = len.indexOf(Math.max(0, ...len)); const keep = new Set();
  while (k >= 0) { keep.add(a[k]); k = prev[k]; }
  return a.filter((id) => !keep.has(id));
}
function openReorderConfirm(list) {
  const sheet = $("#sheet"); sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>${icon("history")} 次序和時間不一致</h2><button class="btn ghost" data-act="close">✕</button></div>
    <p>剛才的修改令以下行程的時間和顯示次序不一致。要按開始時間重新排列嗎？</p>
    ${list.map((d) => `<div class="reord"><b>${esc(d.label)}</b>${d.moved.length ? d.moved.map((m) => `<div>${m.start != null ? `<span>${fmt(m.start)}</span>` : ""}${esc(m.title || "（未命名）")}</div>`).join("") : `<div>子行程次序</div>`}</div>`).join("")}
    <p class="hint">選「保持次序」的話，行程維持現在的位置，有衝突的時間會顯示提示，之後可以再手動調整。</p>
    <div class="sheet-foot"><span class="grow"></span><button class="btn" data-act="close">保持次序</button><button class="btn primary" data-act="reorder-go">按時間排列</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
}
// 行程次序跟時間：鎖定的行程不會移動，其他行程推後後可能排在它後面，所以按開始時間重新排列
// （沒有時間的項目和資訊卡跟著前一項）
function sortList(arr) {
  if (!arr || arr.length < 2) return false;
  let changed = false;
  const out = [];
  let seg = [];
  const flush = () => {
    const groups = [];
    for (const it of seg) {
      if (it.start != null && !isInfo(it)) groups.push([it]);
      else if (groups.length) groups[groups.length - 1].push(it);
      else groups.push([it]);
    }
    const sorted = groups.slice().sort((a, b) => (a[0].start ?? -1) - (b[0].start ?? -1));
    if (sorted.some((g, k) => g !== groups[k])) changed = true;
    for (const g of sorted) out.push(...g);
    seg = [];
  };
  for (const it of arr) { if (isBranch(it)) { flush(); out.push(it); } else seg.push(it); }
  flush();
  if (changed) arr.splice(0, arr.length, ...out);
  return changed;
}
// 「翌日」只用於凌晨 0:00–5:59；翌日 06:00 或之後的時間一定是被錯誤推移的，改回當日
const NEXTDAY_END = 360;
function fixNextDay(d) {
  for (const x of dayItemsDeep(d)) if (x.start != null && x.start >= 1440 + NEXTDAY_END) x.start -= 1440;
}
function sortDayByTime(d) {
  sortList(d.items);
  for (const n of d.items) {
    if (isBranch(n)) for (const r of n.routes) sortList(r.items);
    for (const it of isBranch(n) ? n.routes.flatMap((r) => r.items) : [n]) {
      const kids = it.children || [];
      if (kids.length > 1 && kids.some((c, k) => k && c.start != null && kids[k - 1].start != null && c.start < kids[k - 1].start))
        kids.sort((a, b) => (a.start ?? 1e9) - (b.start ?? 1e9));
    }
  }
}
// ---------- 分叉路線：同名的行程共用內容（只有時間不同） ----------
const twinTitle = (it) => (V(it).title || "").trim();
function twinContent(it) {
  return JSON.stringify([it.active || 0, it.variants.map(({ id, dur, ...r }) => r)]);
}
function twinKeys(doc) {
  const m = new Map();
  for (const d of doc.days) for (const n of d.items) if (isBranch(n)) for (const r of n.routes) for (const it of r.items) m.set(it.id, twinContent(it));
  return m;
}
function syncTwins(doc, before) {
  let n = 0;
  for (const d of doc.days) for (const b of d.items) {
    if (!isBranch(b) || b.routes.length < 2) continue;
    const groups = new Map();
    for (const r of b.routes) for (const it of r.items) {
      const t = twinTitle(it); if (!t || isInfo(it)) continue;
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
        n++;
      }
    }
  }
  return n;
}
// 編輯時：其他路線中同名的行程
function twinsOf(id) {
  const out = [];
  for (const d of S.doc.days) for (const b of d.items) {
    if (!isBranch(b)) continue;
    const mine = b.routes.find((r) => r.items.some((x) => x.id === id)); if (!mine) continue;
    const t = twinTitle(mine.items.find((x) => x.id === id));
    for (const r of b.routes) if (r !== mine) for (const x of r.items) if (twinTitle(x) === t) out.push([r, x]);
  }
  return out;
}
// 不需要「復原」的背景修改（例如定位結果、匯率）
function quietSave() { persistLocal(true); scheduleSave(); }
function undo() {
  const prev = S.undo.pop();
  if (!prev) return;
  S.doc = JSON.parse(prev);
  persistLocal(true);
  render();
  scheduleSave();
  toast("已復原");
}
function persistLocal(pending) {
  if (S.share || S.static) return;
  ls.set(K("doc"), JSON.stringify(S.doc));
  ls.set(K("version"), String(S.version));
  if (pending) { S.pending = true; ls.set(K("pending"), "1"); }
}
function scheduleSave() {
  if (S.share || S.static) return;
  clearTimeout(S.timer);
  S.timer = setTimeout(save, 900);
  syncUI();
}
async function save(force = false) {
  if (S.share || S.static) return;
  if (S.saving || (!S.pending && !force) || !S.tripId) return;
  S.saving = true; syncUI();
  const tripAtStart = S.tripId;
  try {
    const r = await fetch(API(), {
      method: "PUT", headers: { "content-type": "application/json" },
      body: JSON.stringify({ version: S.version, doc: S.doc, force }),
    });
    const data = await r.json().catch(() => ({}));
    if (tripAtStart !== S.tripId) return;
    if (r.status === 409) { S.conflict = data; S.offline = false; }
    else if (!r.ok) throw new Error(data.error || r.status);
    else {
      S.version = data.version; S.pending = false; S.conflict = null; S.offline = false;
      S.savedAt = data.updatedAt;
      ls.del(K("pending")); persistLocal(false);
    }
    S.saveError = null;
  } catch (e) {
    S.offline = !navigator.onLine || e instanceof TypeError;
    S.lastError = e.message;
    if (!S.offline) { S.saveError = e.message; toast("雲端儲存失敗：" + e.message + "（會自動重試）"); }
  } finally {
    S.saving = false;
    syncUI();
    if (S.conflict) render();
  }
}
// 找出要開啟的旅程：網址 #t=… → 上次開啟 → 伺服器預設
async function pickTrip() {
  const fromHash = (location.hash.match(/t=([\w-]+)/) || [])[1];
  if (fromHash) return fromHash;
  const last = ls.get("trip.current");
  if (last) return last;
  try {
    const r = await fetch("/api/trips", { cache: "no-store" });
    const j = await r.json();
    S.trips = j.trips || [];
    return j.default || (S.trips[0] && S.trips[0].id) || "osaka";
  } catch { return "osaka"; }
}
async function loadTrips() {
  if (S.static) return;
  try {
    const r = await fetch("/api/trips", { cache: "no-store" });
    if (!r.ok) return;
    S.trips = (await r.json()).trips || [];
    ls.set("trip.list", JSON.stringify(S.trips));
  } catch { try { S.trips = JSON.parse(ls.get("trip.list") || "[]"); } catch {} }
}
async function load() {
  const id = S.tripId;
  // 舊版只有一個旅程：沿用舊的本機快取
  if (id === "osaka" && !ls.get(K("doc")) && ls.get("trip.doc")) {
    ls.set(K("doc"), ls.get("trip.doc")); ls.set(K("version"), ls.get("trip.version") || "0");
    if (ls.get("trip.pending")) ls.set(K("pending"), "1");
    ls.del("trip.doc"); ls.del("trip.pending");
  }
  const cached = ls.get(K("doc"));
  S.doc = null;
  if (cached) {
    try { S.doc = JSON.parse(cached); S.version = +ls.get(K("version")) || 0; S.pending = ls.get(K("pending")) === "1"; } catch {}
  }
  S.dayId = ls.get(K("day")) || ls.get("trip.day");
  if (S.doc) render();
  try {
    const r = await fetch(API(), { cache: "no-store" });
    if (r.status === 401) { needAuth(); return; }
    const data = await r.json();
    if (id !== S.tripId) return;
    if (r.status === 404) {
      ls.del("trip.current"); ls.del(K("doc"));
      S.tripId = null; S.tripId = await pickTrip(); if (S.tripId === id) S.tripId = "osaka";
      return load();
    }
    if (!r.ok) throw new Error(data.error || r.status);
    if (S.pending && S.doc) {
      if (data.version === S.version) await save(); // 離線時的修改，補上傳
      else S.conflict = data;
    } else {
      S.doc = data.doc; S.version = data.version; S.savedAt = data.updatedAt;
      persistLocal(false);
      // 舊資料：次序和時間不一致的，按時間重新排列
      const was = JSON.stringify(S.doc.days);
      for (const d of S.doc.days) if (d.kind === "day") fixNextDay(d);
      if (JSON.stringify(S.doc.days) !== was) { persistLocal(true); scheduleSave(); }
    }
    S.offline = false;
  } catch (e) {
    S.offline = true; S.lastError = e.message;
    if (!S.doc) { $("#main").innerHTML = `<div class="banner">無法載入行程：${esc(e.message)}<div class="row"><button class="btn" onclick="location.reload()">重新載入</button></div></div>`; syncUI(); return; }
  }
  ls.set("trip.current", S.tripId);
  render(); syncUI();
  autoRate();
  loadWeather();
  queueWishSync();
}
// ---------- 天氣（Open-Meteo，免費、不用 API key） ----------
const WX = [[[0], "☀️", "晴"], [[1], "🌤️", "大致晴朗"], [[2], "⛅", "部分多雲"], [[3], "☁️", "陰天"], [[45, 48], "🌫️", "有霧"],
  [[51, 53, 55, 56, 57], "🌦️", "毛毛雨"], [[61, 63, 66], "🌧️", "有雨"], [[65, 67], "🌧️", "大雨"], [[71, 73, 75, 77], "🌨️", "下雪"],
  [[80, 81], "🌦️", "驟雨"], [[82], "⛈️", "大驟雨"], [[85, 86], "🌨️", "陣雪"], [[95, 96, 99], "⛈️", "雷暴"]];
const wxOf = (code) => WX.find(([c]) => c.includes(code)) || [[], "🌡️", ""];
// 每一天的日期：用分頁上的「10.23」加上旅程年份
function dayDate(d) {
  if (d.date) return d.date;
  const m = /^(\d{1,2})[.\/-](\d{1,2})$/.exec((d.sub || "").trim()); if (!m) return null;
  const y = +((/(20\d\d)/.exec(S.doc.meta.dates || "") || [])[1] || new Date().getFullYear());
  const days = S.doc.days.filter((x) => x.kind === "day");
  const first = /^(\d{1,2})/.exec(days[0] && days[0].sub || "");
  const yy = first && +m[1] < +first[1] ? y + 1 : y; // 跨年
  return `${yy}-${String(m[1]).padStart(2, "0")}-${String(m[2]).padStart(2, "0")}`;
}
// 每一天的位置：當天已定位地點的中間點；沒有的話用整個旅程的地點
function dayCoord(d, fallback) {
  const pts = [];
  for (const { item } of seq(d)) for (const x of [item, ...(item.children || [])]) { const g = coordOfItem(x); if (g && !V(x).type?.match(/flight/)) pts.push(g); }
  if (!pts.length) return fallback;
  const mid = (k) => pts.map((p) => p[k]).sort((a, b) => a - b)[pts.length >> 1];
  return [mid(0), mid(1)];
}
let wxBusy = false;
async function loadWeather(force) {
  if (wxBusy || !S.doc) return;
  const key = K("wx");
  try { const c = JSON.parse(ls.get(key) || "null"); if (c && c.data) { const had = !!S.wx; S.wx = c.data; if (!had) render(); if (!force && Date.now() - c.t < 3 * 3600e3) return; } } catch {}
  const days = S.doc.days.filter((x) => x.kind === "day");
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const inRange = (iso) => { const t = new Date(iso + "T00:00:00"); const diff = (t - today) / 864e5; return diff >= -60 && diff <= 15; };
  // 全旅程的中間點（當天沒有地點時用）；都沒有就用旅程名稱搜尋城市
  const all = days.map((d) => dayCoord(d, null)).filter(Boolean);
  let base = all.length ? [all.map((p) => p[0]).sort((a, b) => a - b)[all.length >> 1], all.map((p) => p[1]).sort((a, b) => a - b)[all.length >> 1]] : null;
  wxBusy = true;
  try {
    if (!base) {
      const q = (S.doc.meta.name || S.doc.meta.title || "").replace(/[.。]|之旅|旅行|手帳/g, "").trim();
      if (q) { const r = await fetch("https://geocoding-api.open-meteo.com/v1/search?count=1&language=zh&name=" + encodeURIComponent(q)); const j = await r.json(); if (j.results && j.results[0]) base = [j.results[0].latitude, j.results[0].longitude]; }
    }
    if (!base) return;
    const out = { ...(S.wx || {}) };
    // 按位置分組，一個位置一次請求
    const groups = new Map();
    for (const d of days) {
      const iso = dayDate(d); if (!iso || !inRange(iso)) continue;
      const c = dayCoord(d, base); const k = c.map((x) => x.toFixed(1)).join(",");
      if (!groups.has(k)) groups.set(k, { c, list: [] });
      groups.get(k).list.push([d, iso]);
    }
    for (const { c, list } of groups.values()) {
      const isos = list.map(([, iso]) => iso).sort();
      const u = `https://api.open-meteo.com/v1/forecast?latitude=${c[0].toFixed(3)}&longitude=${c[1].toFixed(3)}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&start_date=${isos[0]}&end_date=${isos[isos.length - 1]}`;
      const r = await fetch(u); if (!r.ok) continue;
      const j = await r.json(); const dl = j.daily || {};
      for (const [d, iso] of list) {
        const i = (dl.time || []).indexOf(iso); if (i < 0) continue;
        out[d.id] = { iso, code: dl.weather_code[i], max: dl.temperature_2m_max[i], min: dl.temperature_2m_min[i], pop: dl.precipitation_probability_max ? dl.precipitation_probability_max[i] : null };
      }
    }
    S.wx = out;
    ls.set(key, JSON.stringify({ t: Date.now(), data: out }));
    if (!$("#sheet") || $("#sheet").hidden) { if (S.dayId === DIARY) renderChrome(); else render(); }
  } catch (e) { /* 沒有網絡時保留舊資料 */ } finally { wxBusy = false; }
}
const WD_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const wdOf = (d) => { const iso = dayDate(d); if (!iso || !/^\d{1,2}[.\/-]\d{1,2}$/.test((d.sub || "").trim())) return ""; return " " + WD_EN[new Date(iso + "T00:00:00").getDay()]; };
const wxFor = (d) => { const w = S.wx && S.wx[d.id]; return w && w.iso === dayDate(d) && w.max != null ? w : null; };
function wxChip(d) { const w = wxFor(d); return w ? `<span class="wx">${wxOf(w.code)[1]} ${Math.round(w.max)}°<i>/${Math.round(w.min)}°</i></span>` : ""; }
function wxLine(d) {
  const w = wxFor(d); if (!w) return "";
  const [, e, t] = wxOf(w.code);
  return `<div class="wxline"><span class="wx-ico">${e}</span><b>${t}</b><span>${Math.round(w.min)}° – ${Math.round(w.max)}°C</span>${w.pop != null ? `<span>☂ 降雨 ${w.pop}%</span>` : ""}</div>`;
}
// 這部裝置未認證（或已被移除）：重新載入就會顯示認證頁
function needAuth() {
  if (S.share || S.static) return;
  try { if (sessionStorage.getItem("authReload")) return; sessionStorage.setItem("authReload", "1"); } catch {}
  location.reload();
}
try { sessionStorage.removeItem("authReload"); } catch {}
async function switchTrip(id) {
  if (id === S.tripId) return;
  if (S.static) { const d = window.OFFLINE.docs[id]; if (!d) return; closeSheet(); S.tripId = id; S.doc = JSON.parse(JSON.stringify(d)); S.undo = []; S.manage = false; S.dayId = isSpecial(S.dayId) ? S.dayId : null; render(); window.scrollTo(0, 0); return; }
  if (S.pending) await save();
  closeSheet();
  S.tripId = id; S.doc = null; S.wx = null; S.version = 0; S.undo = []; S.conflict = null; S.pending = false; S.q = ""; S.manage = false;
  S.open.clear(); S.expanded.clear();
  ls.set("trip.current", id);
  history.replaceState(null, "", "#t=" + id);
  $("#main").innerHTML = `<p class="loading">載入中…</p>`;
  window.scrollTo(0, 0);
  await load();
}
async function refresh() {
  if (S.share || S.static) return;
  if (S.pending || S.saving || document.hidden || !S.tripId) return;
  try {
    const r = await fetch(API(), { cache: "no-store" });
    if (r.status === 401) { needAuth(); return; }
    if (!r.ok) return;
    const data = await r.json();
    if (data.version !== S.version && !S.pending && !$("#sheet:not([hidden])")) {
      S.doc = data.doc; S.version = data.version; S.savedAt = data.updatedAt;
      persistLocal(false); render();
    }
    S.offline = false; syncUI();
    loadWeather();
  } catch { S.offline = true; syncUI(); }
}

function syncUI() {
  const dot = $("#syncDot"), t = $("#syncText");
  let cls = "ok", text = "已同步";
  if (S.saving) { cls = "busy"; text = "儲存中…"; }
  else if (S.conflict) { cls = "err"; text = "版本衝突"; }
  else if (S.pending && S.offline) { cls = "err"; text = "離線・未上傳"; }
  else if (S.pending && S.saveError) { cls = "err"; text = "儲存失敗・按此重試"; }
  else if (S.pending) { cls = "busy"; text = "等待儲存…"; }
  else if (S.offline) { cls = "err"; text = "離線・已存版本"; }
  else if (S.savedAt) text = "已同步 " + new Date(S.savedAt).toLocaleTimeString("zh-HK", { hour: "2-digit", minute: "2-digit", hour12: false });
  if (dot) dot.className = cls;
  if (t) t.textContent = text;
  const u = $("#undoBtn"); if (u) u.disabled = !S.undo.length;
}

let toastTimer;
// 明確的操作回饋（例如已複製、讀取失敗），短暫顯示，不帶復原
function notice(msg) {
  const el = $("#toast"); if (!el) return;
  el.innerHTML = `<span>${esc(msg)}</span>`; el.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => (el.hidden = true), 2400);
}
function toast(msg, withUndo = false) {
  return; // 已取消所有彈出通知（復原在標題旁的按鈕）
  const el = $("#toast");
  el.innerHTML = `<span>${esc(msg)}</span>` + (withUndo ? `<button data-act="undo">復原</button>` : "");
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (el.hidden = true), withUndo ? 6000 : 2600);
}

// ---------- 匯率 ----------
async function fetchRate(cur) {
  const tries = [
    async () => { const r = await fetch(`https://api.frankfurter.app/latest?from=${cur}&to=HKD`); const j = await r.json(); return j.rates && j.rates.HKD; },
    async () => { const r = await fetch(`https://open.er-api.com/v6/latest/${cur}`); const j = await r.json(); return j.rates && j.rates.HKD; },
  ];
  for (const t of tries) { try { const v = await t(); if (v) return +v; } catch {} }
  throw new Error("暫時取得不到匯率");
}
async function updateRate(manualClick) {
  const m = S.doc.meta = S.doc.meta || {};
  const cur = m.currency || "JPY";
  if (cur === "HKD") { m.rate = 1; m.rateDate = Date.now(); quietSave(); render(); return; }
  try {
    const rate = await fetchRate(cur);
    m.rate = rate; m.rateDate = Date.now(); m.rateManual = false;
    quietSave(); render();
    if (manualClick) toast(`匯率已更新：1 ${cur} = ${rate.toFixed(4)} HKD`);
  } catch (e) { if (manualClick) toast(e.message + "，可以在旅程設定手動輸入"); }
}
function autoRate() {
  const m = (S.doc && S.doc.meta) || {};
  if (!navigator.onLine || m.rateManual) return;
  if (!m.rate || !m.rateDate || Date.now() - m.rateDate > 12 * 3600e3) updateRate(false);
}

// ---------- 圖片 ----------
async function compress(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
    let maxW = 1300, maxH = 3400, q = 0.82, blob;
    for (let attempt = 0; attempt < 4; attempt++) {
      const s = Math.min(1, maxW / img.naturalWidth, maxH / img.naturalHeight);
      const c = document.createElement("canvas");
      c.width = Math.round(img.naturalWidth * s); c.height = Math.round(img.naturalHeight * s);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      blob = await new Promise((r) => c.toBlob(r, "image/jpeg", q));
      if (blob.size < 1_200_000) break;
      maxW = Math.round(maxW * 0.8); maxH = Math.round(maxH * 0.8); q -= 0.08;
    }
    return blob;
  } finally { URL.revokeObjectURL(url); }
}
async function uploadFiles(files, onProgress) {
  const ids = [];
  for (const f of files) {
    onProgress && onProgress(ids.length, files.length);
    const blob = await compress(f);
    const r = await fetch("/api/photos", { method: "POST", headers: { "content-type": "image/jpeg" }, body: blob });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(data.error || "上傳失敗");
    ids.push(data.id);
  }
  return ids;
}
const photoUrl = (id) => S.static ? ((window.OFFLINE.photos || {})[id] || "") : (S.share ? `/api/share/${S.share}/photos/` : "/api/photos/") + encodeURIComponent(id);

// ---------- 畫面 ----------
const isIdeas = (d) => d && (d.id === "ideas" || (d.kind === "info" && /備選/.test((d.label || "") + (d.title || ""))));
const noteIcon = (d) => d.id === "stay" || /住宿/.test(d.label) ? "bed" : isIdeas(d) ? "bulb" : "note";

// 固定欄左邊的頁面標題（功能頁面用）
function ptitle(t, sub, act) {
  return `<div class="ptitle" ${act ? `data-act="${act}" role="button"` : ""}><b>${esc(t)}${act ? ` <span class="pedit">${icon("pencil")}</span>` : ""}</b>${sub ? `<small>${esc(sub)}</small>` : ""}</div>`;
}
// 備注頁的類型分頁（放在固定欄）
function typeTabsHTML(d) {
  const counts = {};
  for (const n of d.items) { const ty = V(n).type || "place"; counts[ty] = (counts[ty] || 0) + 1; }
  const types = Object.keys(CATS).filter((k) => counts[k]);
  if (types.length < 2) return "";
  const f = S.ideaFilter !== "all" && counts[S.ideaFilter] ? S.ideaFilter : "all";
  return `<div class="type-tabs intop">${[["all", "全部", d.items.length], ...types.map((k) => [k, CATS[k][0], counts[k]])].map(([k, label, c]) =>
    `<button class="ttab" style="--c:${k === "all" ? "var(--purple)" : catVar(k)}" data-act="idea-filter" data-id="${k}" aria-pressed="${k === f}">${k === "all" ? "" : icon(catOf(k)[1])}${label}<small>${c}</small></button>`).join("")}</div>`;
}
// 備選地點：地區快捷按鈕（按下跳到該地區）
function areaChipsHTML(d) {
  if (!isIdeas(d)) return "";
  const f = S.ideaFilter;
  const items = d.items.filter((it) => !f || f === "all" || (V(it).type || "place") === f);
  const cnt = new Map(); for (const it of items) { const a = areaOf(it); cnt.set(a, (cnt.get(a) || 0) + 1); }
  if (cnt.size < 2) return "";
  const keys = [...cnt.keys()].sort((a, b) => (a === "其他") - (b === "其他") || cnt.get(b) - cnt.get(a));
  return `<div class="areachips">${keys.map((k) => `<button data-act="area-jump" data-id="${esc(k)}">${icon("nav")}${esc(k)}<small>${cnt.get(k)}</small></button>`).join("")}</div>`;
}
// ---------- 同步到 K&S（情侶程式）：旅程回憶 → K&S 回憶頁。由瀏覽器直接推送，網址同密鑰只存喺呢部裝置 ----------
const KS_KEY = "osaka-ks-cfg";
const ksCfg = () => { try { const c = JSON.parse(localStorage.getItem(KS_KEY) || "{}"); return c.url && c.key ? { url: String(c.url).replace(/\/+$/, ""), key: c.key, who: c.who === "kenny" ? "kenny" : "sally", auto: !!c.auto } : null; } catch { return null; } };
const lsGet = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || "") ?? d; } catch { return d; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
let ksState = ""; // 顯示喺「K&S」掣嘅狀態：✓ 已同步、⟳ 同步中、! 失敗（會自動補推）
function ksStat(st) { ksState = st; const b = document.querySelector('[data-act="ks-open"]'); if (b) b.innerHTML = "K&amp;S" + (st ? " " + st : ""); }
async function ksPost(body) {
  const c = ksCfg(); if (!c) throw new Error("未設定 K&S 網址同密鑰");
  const r = await fetch(c.url + "/api/ingest", { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + c.key }, body: JSON.stringify({ who: c.who, ...body }) });
  const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.message || "錯誤 " + r.status); return j;
}
async function ksPhoto(photoId, date, caption) {
  const c = ksCfg(); let blob = await (await fetch(photoUrl(photoId))).blob();
  if (!["image/jpeg", "image/png", "image/webp"].includes(blob.type) || blob.size > 1500000) {
    const bm = await createImageBitmap(blob); const r = Math.min(1, 1280 / Math.max(bm.width, bm.height));
    const cv = document.createElement("canvas"); cv.width = Math.max(1, Math.round(bm.width * r)); cv.height = Math.max(1, Math.round(bm.height * r));
    cv.getContext("2d").drawImage(bm, 0, 0, cv.width, cv.height);
    blob = await new Promise((res, rej) => cv.toBlob((b) => (b ? res(b) : rej(new Error("相片轉換失敗"))), "image/jpeg", 0.8));
  }
  const q = new URLSearchParams({ ref: photoId, date, caption: (caption || "").slice(0, 40), who: c.who });
  const r = await fetch(c.url + "/api/ingest?" + q, { method: "POST", headers: { "Content-Type": blob.type, Authorization: "Bearer " + c.key }, body: blob });
  const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.message || "錯誤 " + r.status); return j;
}
// 一天要同步嘅內容
function ksDayData(d) {
  const lines = [], did = [], photos = [];
  if ((d.journal || "").trim()) lines.push(d.journal.trim());
  for (const { item } of seq(d)) for (const x of [item, ...(item.children || [])]) {
    if (isInfo(x)) continue;
    const t = (V(x).title || "").trim();
    if (x.done && t) did.push(t);
  }
  for (const m of dayMemories(d)) {
    if (m.kind === "item") {
      const t = (V(m.x).title || "").trim(), mm = memoOf(m.x), txt = (mm.note || mm.caption || "").trim();
      if (txt) lines.push((t ? t + "：" : "") + txt);
      m.photos.forEach((p) => photos.push([p, t]));
    } else m.photos.forEach((p) => photos.push([p, (m.e.title || "消費").toString()]));
  }
  return { lines, did: did.slice(0, 12), photos };
}
const ksHash = (str) => { let h = 5381; for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0; return String(h >>> 0); };
const ksSig = (d) => { const x = ksDayData(d); return ksHash(JSON.stringify([x.lines, x.did, x.photos.map((p) => p[0])])); };
const KS_SIG = "osaka-ks-sig", KS_PH = "osaka-ks-photos";
// 同步一天：日記文字、完成咗嘅行程、相片。force＝連已同步過嘅相都重推（手動同步用）
async function ksSyncDay(d, onPhoto, force) {
  const date = dayDate(d); if (!date) return { photos: 0, skipped: true };
  const sig = ksSig(d), x = ksDayData(d);
  if (x.lines.length || x.did.length) await ksPost({ op: "memory", date, place: (S.doc.meta || {}).title || "", text: x.lines.join("\n"), did: x.did });
  const done = new Set(lsGet(KS_PH, [])); let n = 0;
  for (const [p, cap] of x.photos) {
    if (!force && done.has(p)) continue;
    await ksPhoto(p, date, cap); done.add(p); lsSet(KS_PH, [...done].slice(-4000)); n++; if (onPhoto) onPhoto(n);
  }
  const sigs = lsGet(KS_SIG, {}); sigs[S.tripId + ":" + d.id] = sig; lsSet(KS_SIG, sigs);
  return { photos: n };
}
// ---- 自動同步：每 3 秒檢查一次，某一日內容有變而且停手 5 秒，就只同步嗰一日；失敗會留低，之後自動補推 ----
let ksBusy = false, ksFailed = false; const ksPend = {};
async function ksTick() {
  const c = ksCfg(); if (!c || !c.auto || ksBusy || S.share || !S.doc || !S.doc.days || document.hidden || !navigator.onLine) return;
  const sigs = lsGet(KS_SIG, {}), now = Date.now(); const due = [];
  for (const d of diaryDays()) {
    if (!dayDate(d)) continue;
    const key = S.tripId + ":" + d.id, sig = ksSig(d);
    if (sigs[key] === sig) { delete ksPend[key]; continue; }
    // 冇內容嘅日子（未寫過嘢）唔使推
    const x = ksDayData(d); if (!x.lines.length && !x.did.length && !x.photos.length) continue;
    if (!ksPend[key] || ksPend[key].sig !== sig) ksPend[key] = { sig, since: now };
    else if (now - ksPend[key].since >= 5000) due.push(d);
  }
  if (!due.length) return;
  ksBusy = true; ksStat("⟳");
  try { for (const d of due) await ksSyncDay(d); ksFailed = false; ksStat("✓"); }
  catch (e) { ksFailed = true; ksStat("!"); console.warn("K&S 同步失敗，稍後自動重試：", e.message); }
  ksBusy = false;
}
setInterval(ksTick, 3000); window.addEventListener("online", ksTick);

function openKs() {
  const c = ksCfg() || {}; const sheet = $("#sheet"); sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>${icon("upload")} 同步到 K&amp;S</h2><button class="btn ghost" data-act="close">✕</button></div>
    <p class="hint" style="margin:-6px 0 12px">將呢個旅程嘅日記、行程感受同相片，同步去情侶程式 K&amp;S 嘅回憶頁。重覆按只會更新，唔會重覆。網址同密鑰喺 K&amp;S「我們 → 設定 → 連接其他程式」，只儲存喺呢部裝置。</p>
    <form id="ksForm" onsubmit="return false">
      <div class="field"><span>K&amp;S 網址</span><input name="url" inputmode="url" autocomplete="off" placeholder="https://ks-couple.xxx.workers.dev" value="${esc(c.url || "")}"></div>
      <div class="field"><span>同步密鑰</span><input name="key" autocomplete="off" value="${esc(c.key || "")}"></div>
      <div class="field"><span>呢個旅程寫日記嘅人</span><select name="who"><option value="sally" ${c.who !== "kenny" ? "selected" : ""}>Sally</option><option value="kenny" ${c.who === "kenny" ? "selected" : ""}>Kenny</option></select></div>
      <div class="field"><label class="checkline"><input type="checkbox" name="auto" ${c.auto ? "checked" : ""}><span>自動同步（寫完日記、感受或加相後，停手約 5 秒自動同步嗰一日；失敗會自動補推）</span></label></div>
    </form><p class="hint" id="ksMsg"></p>
    <div class="sheet-foot"><span class="grow"></span><button class="btn" data-act="close">關閉</button><button class="btn" data-act="ks-save">只儲存設定</button><button class="btn primary" data-act="ks-sync">${icon("upload")}儲存並同步整個旅程</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
}
async function ksRun() {
  const f = $("#ksForm"), msg = $("#ksMsg"), btn = document.querySelector('[data-act="ks-sync"]');
  localStorage.setItem(KS_KEY, JSON.stringify({ url: f.url.value.trim(), key: f.key.value.trim(), who: f.who.value, auto: f.auto.checked }));
  if (!ksCfg()) { msg.textContent = "請填寫網址同密鑰"; return; }
  btn.disabled = true; let days = 0, photos = 0, skipped = 0;
  try {
    for (const d of diaryDays()) { msg.textContent = `同步緊 ${d.label || d.sub || ""}… 已同步 ${days} 日、${photos} 張相`; const r = await ksSyncDay(d, () => {}, true); if (r.skipped) skipped++; else { photos += r.photos; days++; } }
    msg.textContent = `完成 ♡ 已同步 ${days} 日、${photos} 張相到 K&S 回憶` + (skipped ? `（${skipped} 日冇日期，已略過）` : "");
  } catch (e) { msg.textContent = "同步失敗：" + e.message + "（已同步 " + days + " 日、" + photos + " 張相，可以再按一次繼續）"; }
  btn.disabled = false;
}
function diaryChrome() {
  const m = S.doc.meta || {}, ro = !!S.share;
  document.body.classList.add("diarymode");
  $("#brand").innerHTML = `<div style="min-width:0;flex:1"><div class="kicker">${ro ? "Shared journal" : "Travel memories"}</div><h1 class="dbrand">旅行回憶錄</h1></div>
    <div class="status"><div class="status-btns">${ro ? "" : `<button class="iconbtn sm" data-act="ks-open" aria-label="同步到 K&S" style="font-weight:700;font-size:12px;width:auto;padding:0 10px">K&amp;S${ksState ? " " + ksState : ""}</button><button class="iconbtn sm" data-act="share-open" aria-label="分享日記">${icon("upload")}</button><button class="iconbtn sm" data-act="diary-back" aria-label="返回行程">${icon("back")}</button>`}</div></div>`;
  const menuBtn = ro ? "" : `<button class="ntab menu" data-act="menu" aria-label="菜單">${icon("menu")}</button>`;
  const trips = S.trips.length ? S.trips : [{ id: S.tripId, title: m.title }];
  $("#tabs").innerHTML = `${trips.length > 1 ? `<div class="dtrips">${trips.map((t) => `<button class="${t.id === S.tripId ? "on" : ""}" data-act="diary-trip" data-id="${esc(t.id)}">${icon("suitcase")}${esc(t.title || "旅程")}</button>`).join("")}</div>` : ""}
    <div class="toprow3 dtool">${menuBtn}<div class="switch"><button data-act="diary-mode" data-id="book" aria-pressed="${S.diaryMode !== "album"}">${icon("book")} 手帳</button><button data-act="diary-mode" data-id="album" aria-pressed="${S.diaryMode === "album"}">${icon("image")} 相簿</button></div>
    ${ro ? "" : `<button class="manage" data-act="journal-edit" aria-label="寫下今天">${icon("pencil")}寫下</button>`}</div>`;
  document.title = `${m.title || "旅程"} · 旅行回憶錄`;
}
function renderChrome() {
  if (S.dayId === DIARY) { diaryChrome(); return; }
  document.body.classList.remove("diarymode");
  const m = S.doc.meta || {};
  $("#brand").innerHTML = `<div style="min-width:0;flex:1"><div class="kicker">${esc(m.dates || "")}</div>
    <h1>${esc(m.name || m.title || "Trip.")}<small>${esc(m.subtitle || m.title || "")}</small></h1></div>
    <div class="status">
      <button class="sync" data-act="sync" id="syncBtn" aria-label="同步狀態"><i id="syncDot"></i><span id="syncText"></span></button>
      <div class="status-btns">
        <button class="iconbtn sm" data-act="refresh" id="refreshBtn" aria-label="刷新：讀取最新內容">${icon("refresh")}</button>
        <button class="iconbtn sm" data-act="undo-btn" id="undoBtn" aria-label="復原" disabled>${icon("undo")}</button>
      </div></div>`;
  const notes = S.doc.days.filter((x) => x.kind !== "day");
  const days = S.doc.days.filter((x) => x.kind === "day");
  $("#tabs").innerHTML = `<div class="toprow1"><button class="ntab menu" data-act="menu" aria-label="菜單">${icon("menu")}</button><div class="rowtabs" role="tablist" aria-label="備注">
      ${notes.map((x) => `<button class="ntab" data-act="tab" data-id="${esc(x.id)}" aria-pressed="${x.id === S.dayId}">${icon(noteIcon(x))}${esc(x.label)}</button>`).join("")}
      <button class="ntab" data-act="tab" data-id="${MONEY}" aria-pressed="${S.dayId === MONEY}">${icon("wallet")}支出</button>
      <button class="ntab" data-act="tab" data-id="${SHOP}" aria-pressed="${S.dayId === SHOP}">${icon("cart")}購物清單</button>
      ${S.dayId === DIARY ? `<button class="ntab" data-act="tab" data-id="${DIARY}" aria-pressed="true">${icon("book")}日記</button>` : ""}
      <button class="addtab" data-act="add-day" data-kind="info" aria-label="新增備注頁">＋</button>
    </div></div>
    <div class="rowtabs" role="tablist" aria-label="旅遊日">
      ${days.map((x) => `<button class="dtab" data-act="tab" data-id="${esc(x.id)}" aria-pressed="${x.id === S.dayId}">${esc(x.label)}<small>${esc(x.sub || "")}${wdOf(x)}</small>${wxChip(x)}</button>`).join("")}
      <button class="addtab day" data-act="add-day" data-kind="day" aria-label="新增一天">＋</button>
    </div>
    ${!isSpecial(S.dayId) && day() ? (day().kind === "day" ? `<div class="toprow3">
      <div class="switch"><button data-act="view" data-id="list" aria-pressed="${S.view !== "map"}">${icon("list")} 行程</button><button data-act="view" data-id="map" aria-pressed="${S.view === "map"}">${icon("map")} 是日路線</button></div>
      <button class="manage" data-act="manage" aria-pressed="${S.manage}">${icon(S.manage ? "check" : "sliders")}${S.manage ? "完成" : "整理"}</button>
      <button class="manage add" data-act="add" aria-label="新增">${icon("plus")}新增</button></div>`
      : `<div class="toprow3">${ptitle(day().title || day().label, day().subtitle, S.manage ? "edit-day" : "")}
      <button class="manage" data-act="manage" aria-pressed="${S.manage}">${icon(S.manage ? "check" : "sliders")}${S.manage ? "完成" : "整理"}</button>
      <button class="manage add" data-act="add" aria-label="新增">${icon("plus")}新增</button></div>${typeTabsHTML(day())}${areaChipsHTML(day())}`)
    : S.dayId === MONEY ? (S.billPick ? `<div class="toprow3">${ptitle("合併成一張單", `已選 ${S.billPick.size} 項`)}<button class="manage" data-act="bill-pick-off">取消</button><button class="manage add" data-act="bill-make" ${S.billPick.size ? "" : "disabled"}>${icon("check")}合併</button></div>`
      : `<div class="toprow3">${ptitle("旅行支出表", "以港幣合計")}<button class="manage" data-act="bill-pick-on" aria-label="合併成一張單">${icon("layers")}合併</button><button class="manage" data-act="rc-open" aria-label="匯入收據或月結單">${icon("camera")}匯入</button><button class="manage add" data-act="add">${icon("plus")}新增</button></div>`)
    : S.dayId === SHOP ? (() => { const L = S.doc.shopping || [], nd = L.filter((x) => x.done).length;
      return `<div class="toprow3">${ptitle("購物清單", `${L.length - nd} 件未買`)}<button class="manage add" data-act="add">${icon("plus")}新增</button></div>
      <div class="toprow4"><div class="switch">${[["todo", "未買", L.length - nd], ["done", "已買", nd], ["all", "全部", L.length]].map(([k, t, n]) => `<button data-act="shop-filter" data-id="${k}" aria-pressed="${(S.shopFilter || "todo") === k}">${t}<small class="cnt">${n}</small></button>`).join("")}</div></div>`; })()
    : S.dayId === WISH ? (() => { const W = (S.wish && S.wish.doc.items) || []; const cs = [...new Set(W.map((x) => x.country || "未分類"))];
      return `<div class="toprow3">${ptitle("旅行願望清單", `${W.length} 個地點`)}<button class="manage" data-act="wish-back">${icon("back")}返回</button><button class="manage add" data-act="wish-new">${icon("plus")}新增</button></div>
      ${cs.length > 1 ? `<div class="type-tabs intop">${[["all", "全部"], ...cs.map((c) => [c, c])].map(([k, t]) => `<button class="ttab" data-act="wish-filter" data-id="${esc(k)}" aria-pressed="${(S.wishFilter || "all") === k}">${k === "all" ? icon("globe") : ""}${esc(t)}<small>${k === "all" ? W.length : W.filter((x) => (x.country || "未分類") === k).length}</small></button>`).join("")}</div>` : ""}`; })()
    : S.dayId === DIARY ? `<div class="toprow3">${ptitle("旅程日記", m.title || "")}<div class="switch compact"><button data-act="diary-mode" data-id="day" aria-pressed="${S.diaryMode !== "all"}">${icon("book")} 手帳</button><button data-act="diary-mode" data-id="all" aria-pressed="${S.diaryMode === "all"}">${icon("list")} 全部</button></div><button class="manage" data-act="journal-edit" aria-label="寫下今天">${icon("pencil")}寫下</button></div>` : ""}`;
  const on = $("#tabs [aria-pressed=true]"); if (on) on.scrollIntoView({ block: "nearest", inline: "nearest" });
  document.title = `${m.title || "旅行手帳"}${S.dayId === MONEY ? " · 支出" : S.dayId === WISH ? " · 願望清單" : S.dayId === DIARY ? " · 日記" : S.dayId === SHOP ? " · 購物清單" : day() ? " · " + day().label : ""}`;
}

function render() {
  if (!S.doc) return;
  if (!isSpecial(S.dayId) && !S.doc.days.some((d) => d.id === S.dayId)) S.dayId = (S.doc.days.find((d) => d.kind === "day") || S.doc.days[0]).id;
  if (!S.share) ls.set(K("day"), S.dayId);
  renderChrome();
  let html = "";
  if (S.conflict) html += `<div class="banner"><b>行程已在其他裝置更新。</b><br>這部手機也有未上傳的修改，請選擇保留哪一個版本。
    <div class="row"><button class="btn" data-act="take-server">載入最新版本</button><button class="btn" data-act="force-save">用我的版本覆蓋</button></div></div>`;
  if (S.dayId === MONEY) { finishRender(html + moneyHTML()); return; }
  if (S.dayId === SHOP) { finishRender(html + shopHTML()); return; }
  if (S.dayId === WISH) { finishRender(html + wishHTML()); return; }
  if (S.dayId === DIARY) {
    // 正在寫日記時重畫（例如同步），保留輸入位置
    const ae = document.activeElement, key = ae && ae.dataset ? (ae.dataset.journal ? `[data-journal="${ae.dataset.journal}"]` : ae.dataset.memo && ae.classList.contains("de-note") ? `textarea[data-memo="${ae.dataset.memo}"]` : "") : "";
    const sel = key ? [ae.selectionStart, ae.selectionEnd] : null;
    finishRender(html + diaryHTML()); autosizeAll();
    if (key) { const n = $(key); if (n) { n.focus({ preventScroll: true }); n.setSelectionRange(sel[0], sel[1]); } }
    return;
  }

  const d = day();
  const q = S.q.trim().toLowerCase();
  if (d.kind === "day") html += `<div class="dayhead"><div style="min-width:0"><h2>${esc(d.title || d.label)}</h2>${d.subtitle ? `<div class="sub">${esc(d.subtitle)}</div>` : ""}${d.kind === "day" ? wxLine(d) : ""}</div>
    <div class="headtools">${S.manage ? `<button class="manage" data-act="edit-day">${icon("pencil")}${d.kind === "day" ? "這天" : "分頁"}</button>` : ""}
</div></div>`;

  if (d.kind === "day") {
    if (S.view === "map") { html += routeViewHTML(d); finishRender(html); document.documentElement.style.setProperty("--toph", ($("#tabs").offsetHeight || 300) + "px"); drawRouteMap(d); return; }
    const all = seq(d).flatMap(({ item: it }) => [it, ...(it.children || [])]).filter((x) => !isInfo(x));
    const done = all.filter((x) => x.done).length;
    html += `<div class="utilities"><label class="search">${icon("search")}<input type="search" placeholder="搜尋地點、交通…" value="${esc(S.q)}" data-act="search" aria-label="搜尋行程"></label>
      ${all.length ? `<div class="progress-label">${done} / ${all.length} 已完成<div class="track"><div class="fill" style="width:${(done / all.length) * 100}%"></div></div></div>` : ""}</div>`;
    html += timelineHTML(d, q);
  } else {
    html += `<div class="utilities"><label class="search">${icon("search")}<input type="search" placeholder="搜尋…" value="${esc(S.q)}" data-act="search" aria-label="搜尋"></label></div>`;
    html += listPageHTML(d, q);
  }
  finishRender(html);
}
function finishRender(html) {
  // 拖放後：一按把時間接上前一個行程
  if (S.lastMoved && S.manage && day() && day().kind === "day" && !isSpecial(S.dayId)) {
    const f = locate(day(), S.lastMoved);
    if (f && !f.parent && !f.item.locked && f.item.start != null) html += `<div class="snapbar"><span>已移動「${esc(V(f.item).title)}」（${fmt(f.item.start)}）</span><button class="btn small primary" data-act="snap" data-id="${esc(f.item.id)}">${icon("up")}時間接上前一個行程</button><button class="btn small ghost" data-act="snap-dismiss" aria-label="關閉">✕</button></div>`;
  } else if (S.lastMoved && !S.manage) S.lastMoved = null;
  if (S.map) { try { S.map.remove(); } catch {} S.map = null; }
  const main = $("#main");
  const focused = document.activeElement && document.activeElement.dataset.act === "search";
  main.innerHTML = html;
  if (focused) { const s = $("[data-act=search]"); if (s) { s.focus(); s.setSelectionRange(s.value.length, s.value.length); } }
  syncUI();
}

// ---- 行程日：按時段分組 ----
const PERIODS = ["早上", "下午", "晚上"];
function periodOf(min) {
  if (min == null) return null;
  if (min >= 1440) return 2;
  return min < 12 * 60 ? 0 : min < 18 * 60 ? 1 : 2;
}
function nodeStart(n) {
  if (isBranch(n)) { const f = activeRoute(n).items.find((x) => x.start != null); return f ? f.start : null; }
  return n.start;
}
function timelineHTML(d, q) {
  const cf = conflicts(d);
  const hit = (it) => !q || [it, ...(it.children || [])].some((x) => x.variants.some((v) => (v.title + "\n" + (v.summary || "") + "\n" + v.details).toLowerCase().includes(q)));
  // 編號：地點（不含交通、資訊）按次序
  const nums = {}; let n = 0;
  for (const { item } of seq(d)) if (!isInfo(item) && V(item).type !== "transport") nums[item.id] = ++n;
  if (q) {
    const items = seq(d).filter(({ item }) => hit(item));
    if (!items.length) return `<div class="timeline"><div class="empty">找不到「${esc(S.q)}」</div></div>`;
    return `<div class="timeline">${items.map(({ item, idx, branch }) => itemHTML(item, d, cf[item.id], { at: idx, route: branch ? activeRoute(branch).id : "", shared: !branch, num: nums[item.id] })).join("")}</div>`;
  }
  if (!d.items.length) return `<div class="timeline"><div class="empty">還沒有行程<br><button class="btn primary" data-act="add-main" data-at="-1" style="margin-top:10px">${icon("plus")} 新增第一個行程</button></div></div>`;
  const groups = [[], [], []];
  let last = 0;
  d.items.forEach((node, i) => { const p = periodOf(nodeStart(node)); if (p != null) last = Math.max(last, p); groups[last].push([node, i]); });
  // 時間線上的支出（其他支出中有日期和時間的）
  const xs = (S.doc.expenses || []).filter((e) => e.dayId === d.id && e.time != null).sort((a, b) => a.time - b.time);
  let xi = 0;
  const flush = (upto) => {
    let h = "";
    while (xi < xs.length && (upto == null || xs[xi].time < upto)) {
      const e = xs[xi++];
      if (!e.receipt) { h += expenseRowHTML(e); continue; }
      // 同一張收據分開記的商品：時間線上合成一行
      const g = [e]; while (xi < xs.length && xs[xi].receipt === e.receipt) g.push(xs[xi++]);
      h += g.length > 1 ? receiptRowHTML(g) : expenseRowHTML(e);
    }
    return h;
  };
  let html = `<div class="timeline">${S.manage ? insertRow(-1, "在最前面加入", "") : ""}`;
  groups.forEach((g, gi) => {
    if (!g.length) return;
    const key = d.id + ":" + gi;
    const timed = g.flatMap(([node]) => isBranch(node) ? activeRoute(node).items : [node]).filter((x) => x.start != null);
    const count = g.reduce((a, [node]) => a + (isBranch(node) ? activeRoute(node).items.length : 1), 0);
    const range = timed.length ? `${fmt(timed[0].start)}–${fmt(Math.max(...timed.map((x) => endOf(x))))}` : "";
    html += `<details class="period" data-key="${esc(key)}" ${S.closed.has(key) ? "" : "open"}><summary>${PERIODS[gi]}<span class="range">${range}</span><span class="count">${count}</span></summary>`;
    for (const [node, i] of g) {
      const ns = nodeStart(node); if (ns != null) html += flush(ns);
      if (isBranch(node)) html += branchHTML(d, node, i, cf, nums);
      else html += itemHTML(node, d, cf[node.id], { at: i, route: "", shared: true, num: nums[node.id] });
    }
    if (gi === groups.length - 1 || !groups.slice(gi + 1).some((x) => x.length)) html += flush(null);
    html += `</details>`;
  });
  return html + flush(null) + `</div>`;
}
function receiptRowHTML(g) {
  const e = g[0], cur = e.cur || localCur(), sum = g.reduce((a, x) => a + (x.actual ?? x.plan ?? 0), 0);
  const store = (e.note || "").split(" · ")[0];
  return `<button class="xrow" data-act="rc-group" data-id="${esc(e.receipt)}"><span class="xt">${fmt(e.time)}</span><span class="xi">${icon("wallet")}</span>
    <span class="xb"><b>${esc(store || "收據購物")} · ${g.length} 件</b><small>${esc(g.map((x) => x.title).join("、"))}</small></span>
    <span class="xa">${money(sum, cur)}${cur !== "HKD" && toHKD(sum, cur, e.pay) != null ? `<small>≈${money(toHKD(sum, cur, e.pay), "HKD")}</small>` : ""}</span></button>`;
}
function openReceiptGroup(rid) {
  const g = (S.doc.expenses || []).filter((x) => x.receipt === rid); if (!g.length) return;
  const cur = g[0].cur || localCur(), ph = g.flatMap((x) => x.photos || []);
  const sheet = $("#sheet"); sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>${icon("wallet")} 收據（${g.length} 件）</h2><button class="btn ghost" data-act="close">✕</button></div>
    ${ph.length ? `<img class="rcimg" src="${esc(photoUrl(ph[0]))}" alt="收據" data-act="rc-zoom">` : ""}
    <div class="rclist">${g.map((x) => `<button class="sline rcl" data-act="expense-edit" data-id="${esc(x.id)}"><span>${esc(x.title)}${whoTag(x) ? `<small>${esc(whoTag(x))}</small>` : ""}</span><b>${money(x.actual ?? x.plan, cur)}</b></button>`).join("")}</div>
    <p class="hint">按商品可以修改。</p>
    <div class="sheet-foot"><span class="grow"></span><button class="btn" data-act="close">關閉</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
}
function expenseRowHTML(e) {
  const amt = e.actual != null ? e.actual : e.plan, cur = e.cur || localCur(), tag = whoTag(e);
  return `<button class="xrow" data-act="expense-edit" data-id="${esc(e.id)}"><span class="xt">${fmt(e.time)}</span><span class="xi">${icon("wallet")}</span>
    <span class="xb"><b>${esc(e.title || "支出")}</b><small>${[catOf(e.type)[0], tag, e.pay && PAY[e.pay] ? payLabel(e.pay) : "", e.actual == null && e.plan != null ? "預計" : ""].filter(Boolean).map(esc).join(" · ")}</small></span>
    ${amt != null ? `<span class="xa">${money(amt, cur)}${cur !== "HKD" && toHKD(amt, cur, e.pay) != null ? `<small>≈${money(toHKD(amt, cur, e.pay), "HKD")}</small>` : ""}</span>` : ""}</button>`;
}

// ---- 備注頁（住宿、備選、自訂） ----
function listPageHTML(d, q) {
  const hit = (it) => !q || it.variants.some((v) => (v.title + "\n" + (v.summary || "") + "\n" + v.details).toLowerCase().includes(q));
  const counts = {};
  for (const n of d.items) { const ty = V(n).type || "place"; counts[ty] = (counts[ty] || 0) + 1; }
  const types = Object.keys(CATS).filter((k) => counts[k]);
  let f = S.ideaFilter;
  if (f !== "all" && !counts[f]) f = "all";
  let html = "";
  const shown = d.items.map((it, idx) => ({ it, idx })).filter(({ it }) => hit(it) && (f === "all" || (V(it).type || "place") === f));
  html += `<div class="listpage">`;
  if (isIdeas(d)) html += `<div class="ideabar"><button data-act="imp-open">${icon("image")}由圖片匯入</button>${d.items.some((x) => !isInfo(x)) ? `<button data-act="sched-open">${icon("wand")}自動排程</button>` : ""}<button data-act="wish-go">${icon("heart")}願望清單</button></div>
    ${d.items.some((x) => !isInfo(x)) ? `<p class="hint ideahint">${icon("heart")} 這裡的地點會自動放進「旅行願望清單」，排進行程後才會從清單移除。</p>` : ""}`;
  if (isIdeas(d) && shown.length > 1) {
    // 按地區分組
    const groups = new Map();
    for (const x of shown) { const a = areaOf(x.it); if (!groups.has(a)) groups.set(a, []); groups.get(a).push(x); }
    const keys = [...groups.keys()].sort((a, b) => (a === "其他") - (b === "其他") || groups.get(b).length - groups.get(a).length);
    for (const k of keys) {
      const g = groups.get(k), key = "area:" + k, closed = S.closed.has(key);
      html += `<details class="period area" data-key="${esc(key)}" ${closed ? "" : "open"}><summary>${icon("nav")} ${esc(k)}<span class="count">${g.length}</span></summary>`;
      html += g.map(({ it, idx }) => itemHTML(it, d, null, { at: idx, route: "", shared: false })).join("") + `</details>`;
    }
  } else html += shown.map(({ it, idx }) => itemHTML(it, d, null, { at: idx, route: "", shared: false })).join("");
  if (!shown.length) html += `<div class="empty">${q ? `找不到「${esc(S.q)}」` : d.items.length ? "這個類型還沒有項目" : isIdeas(d) ? "還沒有項目。<br>在行程「整理」中按「備選」就會放到這裡。" : "還沒有內容。"}</div>`;
  if (S.manage || !d.items.length) {
    const defType = f !== "all" && f !== "info" ? f : "place";
    html += `<div class="insert" style="margin-top:10px"><button data-act="add-main" data-type="${defType}" data-at="${d.items.length - 1}">＋ 新增${f !== "all" && f !== "info" ? CATS[f][0] : "項目"}</button><button class="info" data-act="add-main" data-type="info" data-at="${d.items.length - 1}">ⓘ 資訊</button></div>`;
  }
  return html + `</div>`;
}

// ---------- 地區分類 ----------
// 常見地區（按次序比對；寫在前面的優先）
const AREAS = [
  ["梅田", /梅田|大阪駅|大阪站|大阪車站|茶屋町|曽根崎|曾根崎|堂山|中崎町|KITTE大阪|グランフロント|ルクア|阪急百貨|阪神百貨/], ["心齋橋", /心齋橋|心斎橋|しんさいばし|アメリカ村|美國村|南船場|北堀江|南堀江|堀江/], ["道頓堀", /道頓堀|宗右衛門町|千日前|法善寺/],
  ["難波", /難波|なんば|ナンバ|namba|元町|湊町/i], ["日本橋", /日本橋|オタロード|恵美須東/], ["新世界・新今宮", /新世界|通天閣|新今宮|恵美須|惠美須|動物園前|西成|あいりん/], ["天王寺", /天王寺|阿倍野|あべの|ハルカス/],
  ["大阪城", /大阪城|森之宮|森ノ宮|大阪城公園/], ["中之島", /中之島|北浜|淀屋橋|肥後橋/], ["天滿", /天満|天滿|扇町|天神橋/], ["本町", /本町|船場|堺筋本町/], ["京橋", /京橋/],
  ["環球影城", /USJ|ユニバーサル|環球影城|此花区|桜島/i], ["枚方", /枚方/], ["堺", /堺市|堺/], ["臨空城・關西機場", /りんくう|臨空|泉佐野|関西空港|關西機場|関西国際空港|泉州空港/],
  ["新宿", /新宿/], ["澀谷", /渋谷|澀谷|渋谷/], ["池袋", /池袋/], ["銀座", /銀座/], ["淺草", /浅草|淺草/], ["上野", /上野/], ["秋葉原", /秋葉原|秋葉/], ["原宿・表參道", /原宿|表参道|表參道/], ["六本木", /六本木/], ["台場", /台場|お台場/], ["東京站", /丸の内|丸之內|東京駅|東京站|八重洲/],
  ["祇園", /祇園|四条河原町|河原町/], ["嵐山", /嵐山/], ["京都站", /京都駅|京都站/],
];
function addrOf(it) {
  const v = V(it), l = (v.links || []).find(isMapLink);
  const m = /(?:地址|住所)[:：]\s*(.+)/.exec(v.details || "");
  return (l && l.addr) || (m && m[1]) || (l && l.label) || "";
}
function detectArea(it) {
  const v = V(it), addr = addrOf(it);
  for (const text of [addr, v.title + " " + (v.summary || ""), v.details || ""]) {
    if (!text) continue;
    let best = null, at = 1e9;
    for (const [name, re] of AREAS) { const m = re.exec(text); if (m && m.index < at) { at = m.index; best = name; } }
    if (best) return best;
  }
  // 由地址取町名（例如「浪速区難波中3丁目」→ 難波）
  const m = /[市区區]([^\d０-９\s市区區都府県]{2,5}?)(?:[一二三四五六七八九十0-9０-９]|丁目)/.exec(addr);
  if (m) return m[1].length > 2 ? m[1].replace(/[中東西南北]$/, "") : m[1];
  return "";
}
const areaOf = (it) => (it.area || "").trim() || detectArea(it) || "其他";

// ---------- 到達／離開（用目前時間調整行程） ----------
const todayISO = () => { const t = new Date(); return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`; };
function nowFor(it) { const t = new Date(); let m = t.getHours() * 60 + t.getMinutes(); if (it.start != null && it.start >= 1200 && m < 360) m += 1440; return m; }
function arriveHTML(it, d) {
  // 只在今天的行程顯示（未完成、有時間的行程）
  if (S.manage || it.done || it.start == null || isInfo(it) || dayDate(d) !== todayISO()) return "";
  return `<div class="arrive">${it.arrivedAt != null ? `<button class="arr-at" data-act="arrive-ask" data-id="${esc(it.id)}">${icon("pin")} ${fmt(it.arrivedAt)} 到達</button>` : `<button data-act="arrive" data-id="${esc(it.id)}">${icon("pin")}到達</button>`}
    <button data-act="leave" data-id="${esc(it.id)}">${icon("check")}離開</button></div>`;
}
// 是不是「現在要做」的行程：之前所有有時間的主行程都已完成
function isCurrent(d, it) {
  const list = seq(d).map((e) => e.item).filter((x) => x.start != null && !isInfo(x));
  const p = list.indexOf(it);
  return p >= 0 && list.slice(0, p).every((x) => x.done);
}
// 記下這一天所有行程的開始時間，取消「到達」時用來還原
function dayItemsDeep(d) {
  const out = [];
  const add = (arr) => { for (const x of arr || []) { if (x.branch) { for (const r of x.routes || []) add(r.items); } else { out.push(x); add(x.children); } } };
  add(d.items); return out;
}
function openArriveUndo(id) {
  const f = findItem(id); if (!f) return;
  const sheet = $("#sheet"); sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>${icon("pin")} 取消到達</h2><button class="btn ghost" data-act="close">✕</button></div>
    <p>要取消「${esc(V(f.item).title || "（未命名）")}」在 ${fmt(f.item.arrivedAt)} 的到達紀錄嗎？這一天的行程時間會還原成按「到達」之前的樣子。</p>
    <div class="sheet-foot"><span class="grow"></span><button class="btn" data-act="close">不用</button><button class="btn danger" data-act="arrive-undo" data-id="${esc(id)}">取消到達</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
}
function doArriveUndo(id) {
  commit(() => {
    const f = findItem(id); if (!f) return;
    const it = f.item, snap = it.arriveSnap || {};
    for (const x of dayItemsDeep(f.day)) if (x.id in snap) x.start = snap[x.id];
    delete it.arrivedAt; delete it.arriveSnap;
  });
}
function doArrive(id) {
  commit(() => {
    const f = findItem(id); if (!f) return;
    const it = f.item, now = nowFor(it), delta = now - it.start;
    it.arriveSnap = Object.fromEntries(dayItemsDeep(f.day).filter((x) => x.start != null).map((x) => [x.id, x.start]));
    it.arrivedAt = now;
    if (!delta) return;
    if (f.parent) { it.start = now; return; } // 子行程：只改自己
    const d = f.day, p = posOf(d, it), cur = isCurrent(d, it);
    shiftItem(it, delta); // 保持長度，開始和結束一起移動
    // 按次序進行時，之後的行程跟著提前或延後；不按次序（跳去做後面的行程）時只改這一項，避免打亂其他時間
    if (cur) rippleFrom(d, p, delta);
    else { const next = seq(d).map((e) => e.item).slice(p + 1).find((x) => x.start != null && !isInfo(x) && !x.done); if (next && endOf(it) > next.start && delta > 0) rippleFrom(d, p, endOf(it) - next.start); }
  });
}
function doLeave(id) {
  commit(() => {
    const f = findItem(id); if (!f) return;
    const it = f.item, v = V(it), now = nowFor(it);
    const oldEnd = endOf(it);
    if (it.start != null && now >= it.start) v.dur = now - it.start; else { it.start = now; v.dur = 0; }
    it.done = true; it.leftAt = now; delete it.arriveSnap;
    if (!f.parent && oldEnd != null && isCurrent(f.day, it)) { const delta = endOf(it) - oldEnd; if (delta) rippleFrom(f.day, posOf(f.day, it), delta); }
  });
}

// ---- 卡片 ----
function timeLabelLocked(it) {
  const t = timeLabel(it);
  return t ? `${t}${it.locked ? ` <small class="lk">🔒</small>` : ""}` : "";
}
// 簡介：沒有填寫時用詳情第一行（去掉「地址：」等標籤）
// ---------- 住宿 ----------
const isoAdd = (iso, n) => { const t = new Date(iso + "T00:00:00"); t.setDate(t.getDate() + n); return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`; };
const shortDate = (iso) => { const t = new Date(iso + "T00:00:00"); return `${t.getMonth() + 1}.${String(t.getDate()).padStart(2, "0")}（${WEEK[t.getDay()]}）`; };
const nights = (a, b) => Math.round((new Date(b + "T00:00:00") - new Date(a + "T00:00:00")) / 864e5);
function stayPeriodHTML(v) {
  if (!v.stayFrom) return "";
  const n = v.stayTo ? nights(v.stayFrom, v.stayTo) : 0;
  return `<div class="stayperiod">${icon("bed")}<span>${shortDate(v.stayFrom)}${v.stayTo ? ` – ${shortDate(v.stayTo)}` : ""}</span>${n > 0 ? `<b>${n} 晚</b>` : ""}</div>`;
}
// 這個旅程在住宿頁設定的住宿（類型為住宿的項目）
function tripStays(exceptId) {
  const out = [];
  for (const d of S.doc.days) if (d.kind !== "day") for (const it of d.items) for (const x of [it, ...(it.children || [])]) if (x.id !== exceptId && V(x).type === "stay" && V(x).title) out.push(x);
  return out;
}
// 某一天應該住哪裡：住宿期間包括這天的優先
function stayForDate(iso, exceptId) {
  const list = tripStays(exceptId);
  return (iso && list.find((x) => { const v = V(x); return v.stayFrom && v.stayFrom <= iso && (!v.stayTo || iso < v.stayTo || iso === v.stayFrom); })) || list[0] || null;
}
// 把住宿資料套用到編輯中的行程（只填空白的欄位；force = 全部取代）
function applyStay(v, src, force) {
  const s = V(src);
  if (force || !v.title) v.title = s.title;
  if (force || !v.summary) v.summary = s.summary || "";
  if (force || !v.details) v.details = s.details || "";
  if (force || !(v.links || []).length) v.links = clone(s.links || []);
  if (force || !v.stayFrom) { v.stayFrom = s.stayFrom; v.stayTo = s.stayTo; }
  v.stayRef = src.id;
}
function summaryOf(v) {
  if (v.summary) return v.summary;
  const line = (v.details || "").split("\n").map((x) => x.trim()).find(Boolean) || "";
  const t = line.replace(/^(地址|地點|交通|搭乘|安排)[：:]\s*/, "");
  return t.length > 42 ? t.slice(0, 40) + "…" : t;
}
// 地圖連結：一直顯示在卡片上（不摺疊）
function mapLinksHTML(v) {
  const maps = (v.links || []).filter((l) => isMapLink(l) && safeUrl(l.url));
  if (!maps.length && !linksHTML(v)) return "";
  const web = linksHTML(v);
  // 地圖連結：固定的地圖圖示；其他網站排成一行，太長會自動縮短
  return `<div class="quick maps">${maps.map((l) => `<a class="maplogo" href="${esc(safeUrl(l.url))}" target="_blank" rel="noopener" aria-label="地圖：${esc(l.label || "")}" title="${esc(l.label || "地圖")}">${icon("pin")}</a>`).join("")}${web}</div>`;
}
function linksHTML(v) {
  const all = (v.links || []).filter((l) => !isMapLink(l));
  return all.map((l) => {
    const u = safeUrl(l.url); if (!u) return "";
    return `<a href="${esc(u)}" target="_blank" rel="noopener">${icon(isMapLink(l) ? "nav" : "ext")}<span>${esc(l.label || u)}</span></a>`;
  }).join("");
}
// ---------- 旅行願望清單（所有旅程共用，存在伺服器 /api/wishlist） ----------
// 項目和行程項目同一格式，另加 country（國家）、city（城市）、area（地區）
const COUNTRY_BY_CUR = { JPY: "日本", CNY: "中國", TWD: "台灣", KRW: "韓國", THB: "泰國", HKD: "香港", SGD: "新加坡", MYR: "馬來西亞", USD: "美國", EUR: "歐洲", GBP: "英國", AUD: "澳洲", CAD: "加拿大", VND: "越南" };
const CITY_NAMES = { 大阪: /大阪|osaka/i, 東京: /東京|tokyo/i, 京都: /京都|kyoto/i, 奈良: /奈良/, 神戶: /神戸|神戶|kobe/i, 北海道: /北海道|札幌|小樽|函館/, 福岡: /福岡|博多/, 沖繩: /沖縄|沖繩|那覇/, 名古屋: /名古屋/, 橫濱: /横浜|橫濱/,
  上海: /上海/, 深圳: /深圳/, 北京: /北京/, 廣州: /广州|廣州/, 成都: /成都/, 台北: /台北|臺北/, 首爾: /首爾|서울|seoul/i, 曼谷: /曼谷|bangkok/i };
function guessPlace(it, doc) {
  const text = [addrOf(it), V(it).title, V(it).details, doc && doc.meta && (doc.meta.title + " " + doc.meta.name)].join(" ");
  let city = Object.keys(CITY_NAMES).find((k) => CITY_NAMES[k].test(addrOf(it))) || Object.keys(CITY_NAMES).find((k) => CITY_NAMES[k].test(text)) || "";
  if (!city) { const m = /([^\s\d]{2,3})[都府県市]/.exec(addrOf(it)); if (m) city = m[1]; }
  const country = (doc && doc.meta && COUNTRY_BY_CUR[doc.meta.currency]) || "";
  return { country, city };
}
async function wishLoad(force) {
  if (S.wish && !force) return S.wish;
  try { const c = JSON.parse(ls.get("wish.cache") || "null"); if (c && !S.wish) S.wish = c; } catch {}
  try {
    const r = await fetch("/api/wishlist", { cache: "no-store" });
    if (r.ok) { S.wish = await r.json(); ls.set("wish.cache", JSON.stringify(S.wish)); }
  } catch {}
  if (!S.wish) S.wish = { version: 0, doc: { items: [] } };
  return S.wish;
}
// 修改願望清單：版本衝突時重新讀取最新版本，再做一次同樣的修改
async function wishCommit(fn) {
  await wishLoad();
  for (let tries = 0; tries < 3; tries++) {
    const doc = clone(S.wish.doc);
    fn(doc);
    try {
      const r = await fetch("/api/wishlist", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ version: S.wish.version, doc }) });
      const j = await r.json();
      if (r.status === 409) { S.wish = { version: j.version, doc: j.doc || { items: [] } }; continue; }
      if (!r.ok) throw new Error(j.error || r.status);
      S.wish = { version: j.version, doc }; ls.set("wish.cache", JSON.stringify(S.wish));
      if (S.dayId === WISH) render();
      return true;
    } catch (e) { alertInline("未能儲存願望清單：" + e.message + "（需要網絡）"); return false; }
  }
  return false;
}
function alertInline(t) { const m = $("#wishMsg"); if (m) { m.hidden = false; m.textContent = t; } }
function wishHTML() {
  if (!S.wish) { wishLoad().then(() => S.dayId === WISH && render()); return `<div class="wish"><p class="hint">載入中…</p></div>`; }
  const W = S.wish.doc.items || [], f = S.wishFilter || "all";
  const shown = W.filter((x) => f === "all" || (x.country || "未分類") === f);
  let html = `<div class="wish"><p class="hint" id="wishMsg" hidden></p>`;
  if (!W.length) return html + `<div class="empty">願望清單是空的。<br>在旅程的「備選地點」按「移到旅行願望清單」，<br>或按右上角「新增」加入想去的地點。</div></div>`;
  const byC = new Map();
  for (const x of shown) { const c = x.country || "未分類", ci = x.city || "其他城市"; if (!byC.has(c)) byC.set(c, new Map()); const m = byC.get(c); if (!m.has(ci)) m.set(ci, []); m.get(ci).push(x); }
  for (const [c, cities] of byC) {
    html += `<section class="wcountry"><h2>${icon("globe")} ${esc(c)}<small>${[...cities.values()].reduce((a, l) => a + l.length, 0)}</small></h2>`;
    for (const [ci, list] of cities) {
      const key = "wish:" + c + ":" + ci;
      html += `<details class="period wcity" data-key="${esc(key)}" ${S.closed.has(key) ? "" : "open"}><summary>${esc(ci)}<span class="count">${list.length}</span></summary>`;
      for (const x of list) {
        const v = V(x), cat = catOf(v.type || "place"), l = (v.links || []).find(isMapLink);
        html += `<div class="wcard" style="--c:${catVar(v.type || "place")}">
          ${(v.photos || []).length ? `<img src="${esc(photoUrl(v.photos[0]))}" loading="lazy" alt="">` : `<span class="cnum">${icon(cat[1])}</span>`}
          <button class="wbody" data-act="wish-edit" data-id="${esc(x.id)}"><b>${esc(v.title || "（未命名）")}</b><small>${esc(cat[0])}${x.area ? " · " + esc(x.area) : ""}${x.from ? " · 來自 " + esc(x.from) : ""}</small>${summaryOf(v) ? `<small>${esc(summaryOf(v))}</small>` : ""}</button>
          <div class="wacts">${l && safeUrl(l.url) ? `<a class="btn small" href="${esc(safeUrl(l.url))}" target="_blank" rel="noopener" aria-label="地圖">${icon("nav")}</a>` : ""}<button class="btn small" data-act="wish-to-trip" data-id="${esc(x.id)}">${icon("plus")}加入旅程</button></div></div>`;
      }
      html += `</details>`;
    }
    html += `</section>`;
  }
  return html + `</div>`;
}
// 備選地點自動同步到願望清單：每個備選地點對應一項（link: { trip, id }）
// 排進行程（移出備選地點、但仍在這個旅程）時，才從願望清單移除
let wishSyncTimer = null;
function queueWishSync() { clearTimeout(wishSyncTimer); wishSyncTimer = setTimeout(syncWish, 1500); }
const wishContent = (it) => JSON.stringify([it.variants, it.active || 0, it.area || ""]);
function wishSyncOps(doc, trip) {
  // 傳回：要對願望清單做的修改（用在 wishCommit，衝突時可以重做）
  const ideas = ideasDayOf(doc, false);
  const ideaItems = ideas ? ideas.items.filter((x) => !isInfo(x)) : [];
  const inTrip = new Set();
  for (const d of doc.days) if (!isIdeas(d)) for (const n of d.items) for (const it of isBranch(n) ? n.routes.flatMap((r) => r.items) : [n]) { inTrip.add(it.id); for (const c of it.children || []) inTrip.add(c.id); }
  const tripTitle = (doc.meta && doc.meta.title) || "";
  return (w) => {
    w.items = w.items || [];
    let changed = false;
    for (const it of ideaItems) {
      let e = w.items.find((x) => x.link && x.link.trip === trip && x.link.id === it.id);
      if (!e) {
        const g = guessPlace(it, doc), a = areaOf(it);
        e = { ...clone(it), id: uid(), link: { trip, id: it.id }, country: g.country, city: g.city, from: tripTitle, done: false, start: null };
        if (a !== "其他") e.area = a; delete e.fromDay; delete e.fromStart;
        w.items.push(e); changed = true;
      } else if (wishContent(e) !== wishContent(it)) { e.variants = clone(it.variants); e.active = it.active || 0; if (it.area) e.area = it.area; changed = true; }
    }
    const ideaIds = new Set(ideaItems.map((x) => x.id));
    const before = w.items.length;
    w.items = w.items.filter((x) => !(x.link && x.link.trip === trip && !ideaIds.has(x.link.id) && inTrip.has(x.link.id)));
    if (w.items.length !== before) changed = true;
    return changed;
  };
}
async function syncWish() {
  if (!S.doc || !S.tripId || !navigator.onLine) return;
  await wishLoad();
  const op = wishSyncOps(S.doc, S.tripId);
  const test = clone(S.wish.doc);
  if (!op(test)) return; // 沒有需要更新
  await wishCommit((w) => { op(w); });
}
function openWishEditor(id) {
  const x = id ? (S.wish.doc.items || []).find((e) => e.id === id) : null;
  const v = x ? V(x) : { title: "", type: "place", details: "", links: [] };
  const l = (v.links || []).find(isMapLink) || {};
  const g = x ? { country: x.country, city: x.city } : { country: COUNTRY_BY_CUR[localCur()] || "", city: "" };
  const all = (S.wish && S.wish.doc.items) || [];
  const sheet = $("#sheet"); sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>${icon("heart")} ${id ? "編輯願望地點" : "新增願望地點"}</h2><button class="btn ghost" data-act="close">✕</button></div>
    <form id="wishForm" onsubmit="return false">
      <label class="field"><span>地點名稱</span><input type="text" name="title" value="${esc(v.title)}" placeholder="例如：teamLab Planets"></label>
      <div class="grid2"><label class="field"><span>國家／地區</span><input type="text" name="country" list="wcList" value="${esc(g.country || "")}" placeholder="日本"></label>
      <label class="field"><span>城市</span><input type="text" name="city" list="wciList" value="${esc(g.city || "")}" placeholder="東京"></label></div>
      <datalist id="wcList">${[...new Set(["日本", "中國", "台灣", "韓國", "泰國", ...all.map((e) => e.country).filter(Boolean)])].map((c) => `<option value="${esc(c)}">`).join("")}</datalist>
      <datalist id="wciList">${[...new Set(all.map((e) => e.city).filter(Boolean))].map((c) => `<option value="${esc(c)}">`).join("")}</datalist>
      <div class="grid2"><label class="field"><span>類型</span><select name="type">${Object.entries(TYPES).filter(([k]) => !["info", "transport", "flight"].includes(k)).map(([k, t]) => `<option value="${k}" ${k === (v.type || "place") ? "selected" : ""}>${t}</option>`).join("")}</select></label>
      <label class="field"><span>地區（可留空）</span><input type="text" name="area" value="${esc((x && x.area) || "")}" placeholder="例如：澀谷"></label></div>
      <label class="field"><span>地址或地圖網址（可留空）</span><input type="text" name="addr" value="${esc(l.addr || l.url || "")}" placeholder="地址，或貼上 Google 地圖連結"></label>
      <label class="field"><span>備註</span><textarea name="details" rows="3">${esc(v.details || "")}</textarea></label>
    </form>
    <div class="sheet-foot">${id ? `<button class="btn danger" data-act="wish-del" data-id="${esc(id)}">刪除</button><button class="btn" data-act="wish-to-trip" data-id="${esc(id)}">${icon("plus")}加入旅程</button>` : ""}<span class="grow"></span><button class="btn" data-act="close">取消</button><button class="btn primary" data-act="wish-save" data-id="${esc(id)}">儲存</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
}
// 由備選地點揀選地點移到願望清單
function openWishMove() {
  const ideas = ideasDayOf(S.doc, false); if (!ideas) return;
  const items = ideas.items.filter((x) => !isInfo(x));
  const sheet = $("#sheet"); sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>${icon("heart")} 移到旅行願望清單</h2><button class="btn ghost" data-act="close">✕</button></div>
    <p class="hint">揀選這次去不到的地點，會從「備選地點」移到所有旅程共用的願望清單，並按國家和城市分類（可以之後修改）。</p>
    <form id="wishMoveForm" onsubmit="return false"><div class="pos-list">${items.map((it) => { const g = guessPlace(it, S.doc);
      return `<label class="checkline"><input type="checkbox" name="pick" value="${esc(it.id)}" checked><span>${esc(V(it).title)}<small>${esc([g.country, g.city, areaOf(it) !== "其他" ? areaOf(it) : ""].filter(Boolean).join(" · ") || "未能判斷地區")}</small></span></label>`; }).join("")}</div></form>
    <div class="sheet-foot"><span class="grow"></span><button class="btn" data-act="close">取消</button><button class="btn primary" data-act="wish-move-go">移到願望清單</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
}

// ---------- 購物清單 ----------
// doc.shopping = [{ id, name, qty, where, forWho, note, plan, actual, cur, done }]
function placeTitles() {
  const out = [];
  for (const d of S.doc.days) for (const it of d.kind === "day" ? seq(d).map((x) => x.item) : d.items) {
    for (const x of [it, ...(it.children || [])]) { const v = V(x); if (v.type !== "transport" && v.type !== "info" && v.type !== "flight" && v.title) out.push([v.title, v.type, x]); }
  }
  return out.sort((a, b) => (a[1] === "shop" ? 0 : 1) - (b[1] === "shop" ? 0 : 1));
}
function shopHTML() {
  const L = S.doc.shopping || [];
  const f = S.shopFilter || "todo";
  const shown = L.filter((x) => f === "all" || (f === "done" ? x.done : !x.done));
  const hk = (rows, key) => rows.reduce((a, x) => { const n = x[key]; if (n == null) return a; const h = (x.cur || localCur()) === "HKD" ? n : toHKD(n, x.cur || localCur(), x.pay); return a + (h || 0); }, 0);
  const todo = L.filter((x) => !x.done), done = L.filter((x) => x.done);
  let html = `<div class="shop">
    <form class="shop-add" id="shopAdd" onsubmit="return false"><input type="text" name="q" placeholder="新增要買的東西，例如：Sanrio 手信" enterkeyhint="done"><button class="btn primary" data-act="shop-quick">${icon("plus")}加入</button></form>
    <div class="shop-sum"><div><b>${todo.length}</b><span>未買</span><small>${hk(todo, "plan") ? "預算 ≈ " + money(hk(todo, "plan"), "HKD") : "&nbsp;"}</small></div>
      <div><b>${done.length}</b><span>已買</span><small>${hk(done, "actual") ? "實際 ≈ " + money(hk(done, "actual"), "HKD") : "&nbsp;"}</small></div></div>`;
  if (!shown.length) html += `<div class="empty">${L.length ? (f === "done" ? "還沒有買了的東西" : "全部都買齊了 🎉") : "購物清單是空的。<br>在上面輸入要買的東西就可以加入。"}</div>`;
  const groups = new Map();
  for (const x of shown) { const k = (x.where || "").trim(); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(x); }
  const keys = [...groups.keys()].sort((a, b) => (a ? 0 : 1) - (b ? 0 : 1));
  const places = placeTitles();
  for (const k of keys) {
    const p = k && places.find(([t]) => t === k);
    const link = p ? (V(p[2]).links || []).find(isMapLink) : null;
    html += `<section class="shop-group"><h3>${icon(k ? "bag" : "cart")}<span>${esc(k || "未指定地點")}</span>${link ? `<a href="${esc(link.url)}" target="_blank" rel="noopener">${icon("nav")}地圖</a>` : ""}</h3>`;
    for (const x of groups.get(k).sort((a, b) => (a.done ? 1 : 0) - (b.done ? 1 : 0))) {
      const cur = x.cur || localCur(), amt = x.done && x.actual != null ? x.actual : x.plan;
      html += `<div class="shop-row ${x.done ? "done" : ""}"><button class="check ${x.done ? "on" : ""}" data-act="shop-done" data-id="${esc(x.id)}" aria-label="${x.done ? "改為未買" : "已買"}：${esc(x.name)}">${x.done ? "✓" : ""}</button>
        ${(x.photos || []).length ? `<button class="shop-thumb" data-act="shop-photo" data-id="${esc(x.id)}" data-photo="${esc(x.photos[0])}"><img src="${esc(photoUrl(x.photos[0]))}" loading="lazy" alt="">${x.photos.length > 1 ? `<b>${x.photos.length}</b>` : ""}</button>` : ""}
        <button class="shop-body" data-act="shop-edit" data-id="${esc(x.id)}"><span class="shop-name">${esc(x.name)}${x.qty > 1 ? `<small> ×${x.qty}</small>` : ""}</span>
          ${x.forWho || x.note || whoTag(x) ? `<small>${[x.forWho ? "送給 " + esc(x.forWho) : "", whoTag(x) ? esc(whoTag(x)) : "", esc(x.note || "")].filter(Boolean).join(" · ")}</small>` : ""}</button>
        ${amt != null ? `<span class="shop-amt">${money(amt, cur)}${cur !== "HKD" && toHKD(amt, cur, x.pay) != null ? `<small>≈${money(toHKD(amt, cur, x.pay), "HKD")}</small>` : ""}</span>` : ""}</div>`;
    }
    html += `</section>`;
  }
  return html + `<p class="hint" style="margin-top:14px">已買而且有填金額的東西，會自動計入「支出」。</p></div>`;
}
let SHOPED = null; // 編輯中的購物項目照片
function shopPhotosHTML() {
  return (SHOPED.photos || []).map((p, i) => `<div class="ep"><img src="${esc(photoUrl(p))}" alt=""><button type="button" class="x" data-act="shop-del-photo" data-i="${i}">✕</button></div>`).join("")
    + (SHOPED.uploading ? `<div class="ep"><div class="ph">上傳中 ${SHOPED.uploading}</div></div>` : "")
    + `<button type="button" class="addphoto" data-act="shop-add-photo">＋ 照片</button>`;
}
function openShopEditor(id) {
  const x = id ? (S.doc.shopping || []).find((e) => e.id === id) : { id: "", name: "", qty: 1, where: "", forWho: "", note: "", plan: null, actual: null, cur: localCur() };
  if (!x) return;
  SHOPED = { photos: [...(x.photos || [])], uploading: null };
  const curs = [...new Set([localCur(), "HKD", x.cur].filter(Boolean))];
  const titles = [...new Set(placeTitles().map(([t]) => t))];
  const sheet = $("#sheet");
  sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>${icon("cart")} ${id ? "編輯購物項目" : "新增購物項目"}</h2><button class="btn ghost" data-act="close">✕</button></div>
    <form id="shopForm" onsubmit="return false">
      <label class="field"><span>要買甚麼</span><input type="text" name="name" value="${esc(x.name)}" placeholder="例如：Kuromi 毛公仔"></label>
      <div class="grid2"><label class="field"><span>數量</span><input type="number" name="qty" min="1" step="1" inputmode="numeric" value="${x.qty || 1}"></label>
      <label class="field"><span>送給誰（手信，可留空）</span><input type="text" name="forWho" value="${esc(x.forWho || "")}" placeholder="例如：媽媽"></label></div>
      <label class="field"><span>在哪裡買（可留空）</span><input type="text" name="where" list="shopWhere" value="${esc(x.where || "")}" placeholder="可揀行程中的地點，或自己輸入"><datalist id="shopWhere">${titles.map((t) => `<option value="${esc(t)}">`).join("")}</datalist></label>
      ${costFields({ plan: x.plan, actual: x.actual, cur: x.cur, pay: x.pay, share: x.share, by: x.by, for: x.for }, curs, { noPhotos: true })}
      <label class="field"><span>備註</span><input type="text" name="note" value="${esc(x.note || "")}" placeholder="顏色、尺寸、款式…"></label>
      <div class="field"><span>照片（例如貨品樣子、包裝、價錢牌）</span><div class="edit-photos" id="shopPhotos">${shopPhotosHTML()}</div></div>
      <input type="file" id="shopFile" accept="image/*" multiple hidden>
      ${id ? `<label class="checkline"><input type="checkbox" name="done" ${x.done ? "checked" : ""}><span>已買</span></label>` : ""}
    </form>
    <div class="sheet-foot">${id ? `<button class="btn danger" data-act="shop-delete" data-id="${esc(id)}">刪除</button>` : ""}<span class="grow"></span>
      <button class="btn" data-act="close">取消</button><button class="btn primary" data-act="shop-save" data-id="${esc(id)}">儲存</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
  updateCostPreview();
}

// ---------- 旅程日記 ----------
// 旅行相片和感受存在行程本身（it.memo），每天的日記存在 day.journal
const memoOf = (it) => it.memo || { photos: [], note: "" };
const memoPhotosHTML = (it) => (memoOf(it).photos || []).map((p) => `<img src="${esc(photoUrl(p))}" loading="lazy" alt="" data-act="memo-view" data-id="${esc(it.id)}" data-photo="${esc(p)}">`).join("");
// 完成後的摺疊行：相機按鈕
function memoBtn(it) {
  const n = (memoOf(it).photos || []).length;
  return `<button class="memo-btn" data-act="memo-photo" data-id="${esc(it.id)}" aria-label="加入旅行相片">${icon("camera")}${n ? `<b>${n}</b>` : ""}</button>`;
}
function memoStrip(it) {
  const m = memoOf(it);
  if (!(m.photos || []).length && !m.note) return "";
  return `<div class="memo-strip">${m.note ? `<p class="memo-note" data-act="diary-open" data-id="${esc(it.id)}">${esc(m.note)}</p>` : ""}${(m.photos || []).length ? `<div class="memo-photos">${memoPhotosHTML(it)}</div>` : ""}</div>`;
}
// 展開的卡：已完成或已有回憶時顯示「旅行回憶」
function memoSection(it) {
  const m = memoOf(it);
  if (!it.done && !(m.photos || []).length && !m.note) return "";
  return `<div class="memo-sec"><div class="memo-head">${icon("book")}<span>旅行回憶</span>
    <button class="btn small" data-act="memo-photo" data-id="${esc(it.id)}">${icon("camera")}加相片</button>
    <button class="btn small" data-act="diary-open" data-id="${esc(it.id)}">${icon("pencil")}寫日記</button></div>
    ${m.note ? `<p class="memo-note">${esc(m.note)}</p>` : ""}${(m.photos || []).length ? `<div class="memo-photos">${memoPhotosHTML(it)}</div>` : ""}</div>`;
}
// 日記中的消費照片（收據、餐點）
function costDiaryHTML(c, id, isExp) {
  if (!c || !(c.photos || []).length) return "";
  const amt = c.actual != null ? c.actual : c.plan, cur = c.cur || localCur();
  return `<div class="de-cost"><span>🧾 ${amt != null ? money(amt, cur) : "消費"}${c.pay && PAY[c.pay] ? " · " + payLabel(c.pay) : ""}</span>
    <div class="de-photos">${c.photos.map((p) => `<img src="${esc(photoUrl(p))}" loading="lazy" alt="" data-act="cost-view" data-photo="${esc(p)}">`).join("")}</div></div>`;
}
// ---- 旅程日記（獨立頁面）：可選旅程；「手帳」（標題 → 相片 → 文字）和「相簿」；可分享唯讀連結 ----
function diaryDays() { return S.doc.days.filter((x) => x.kind === "day"); }
function diaryCurDay() {
  const days = diaryDays();
  if (S.diaryDay === "all") return null;
  let d = days.find((x) => x.id === S.diaryDay);
  if (!d) d = days.find((x) => dayDate(x) === todayISO()) || days.find((x) => dayMemories(x).length || x.journal) || days[0];
  if (d) S.diaryDay = d.id;
  return d;
}
// 這一天有相片或文字的回憶（行程、子行程、有相片的支出）
function dayMemories(d) {
  const out = [];
  for (const { item } of seq(d)) for (const x of [item, ...(item.children || [])]) {
    if (isInfo(x)) continue;
    const mm = memoOf(x), cph = (V(x).cost && V(x).cost.photos) || [];
    const photos = [...(mm.photos || []), ...cph];
    if (photos.length || (mm.note || "").trim() || mm.caption) out.push({ kind: "item", x, photos, t: x.start });
  }
  for (const e of S.doc.expenses || []) if (e.dayId === d.id && (e.photos || []).length) out.push({ kind: "exp", e, photos: e.photos, t: e.time });
  return out.sort((a, b) => (a.t ?? 1e9) - (b.t ?? 1e9));
}
function polaroidHTML(photos, caption, right, id) {
  const n = photos.length, show = photos.slice(0, n > 4 ? 4 : n);
  const img = (p, k) => `<div class="pp"><img src="${esc(photoUrl(p))}" loading="lazy" alt="" data-act="album-view" data-id="${esc(id)}" data-photo="${esc(p)}">${k === 3 && n > 4 ? `<b>+${n - 4}</b>` : ""}</div>`;
  return `<div class="polaroid"><i class="tape"></i><div class="pgrid n${Math.min(n, 4)}">${show.map(img).join("")}</div>
    ${caption || right ? `<div class="pcap"><em>${esc(caption || "")}</em><span>${esc(right || "")}</span></div>` : ""}</div>`;
}
// 一則回憶：標題（右邊編輯）→ 相片 → 詳細文字；有消費金額會列出
function costLine(c) {
  if (!c) return "";
  const n = c.actual != null ? c.actual : c.plan; if (n == null) return "";
  const cur = c.cur || localCur(), hk = cur !== "HKD" ? toHKD(n, cur, c.pay) : null;
  return `${money(n, cur)}${hk != null ? `（≈${money(hk, "HKD")}）` : ""}${c.actual == null ? " 預計" : ""}`;
}
function memoryHTML(m, k) {
  const ro = !!S.share;
  if (m.kind === "exp") {
    const e = m.e, mm = e.memo || {}, amt = costLine(e);
    return `<article class="mem tilt${k % 2}">
      <div class="mmeta"><i></i>${[e.time != null ? fmt(e.time) : "", catOf(e.type || "shop")[0]].filter(Boolean).join(" · ")}</div>
      <div class="mtitle"><h4>${esc(e.title || "支出")}</h4>${!ro ? `<button class="medit" data-act="exp-memo" data-id="${esc(e.id)}" aria-label="編輯">${icon("pencil")}</button>` : ""}</div>
      ${amt ? `<div class="mcost">${icon("wallet")}${esc(amt)}</div>` : ""}
      ${polaroidHTML(m.photos, mm.caption || "", e.time != null ? fmt(e.time) : "", e.id)}
      ${(mm.note || "").trim() ? `<p class="mnote">${esc(mm.note)}</p>` : ""}</article>`;
  }
  const x = m.x, v = V(x), mm = memoOf(x), area = areaOf(x), cat = catOf(v.type || "place")[0], amt = costLine(v.cost);
  const right = [area !== "其他" ? area : "", x.start != null ? fmt(x.start) : ""].filter(Boolean).join(" · ");
  return `<article class="mem tilt${k % 2}" id="de-${esc(x.id)}">
    <div class="mmeta"><i></i>${[x.start != null ? fmt(x.start) : "", cat, area !== "其他" ? area : ""].filter(Boolean).map(esc).join(" · ")}</div>
    <div class="mtitle"><h4>${esc(v.title || "（未命名）")}</h4>${!ro ? `<button class="medit" data-act="memo-edit" data-id="${esc(x.id)}" aria-label="編輯回憶">${icon("pencil")}</button>` : ""}</div>
    ${amt ? `<div class="mcost">${icon("wallet")}${esc(amt)}</div>` : ""}
    ${m.photos.length ? polaroidHTML(m.photos, mm.caption, right, x.id) : mm.caption ? `<blockquote class="mquote">${esc(mm.caption)}</blockquote>` : ""}
    ${(mm.note || "").trim() ? `<p class="mnote">${esc(mm.note)}</p>` : ""}</article>`;
}
function footprintHTML(d) {
  const rows = seq(d).map((e) => e.item).filter((x) => !isInfo(x));
  if (!rows.length) return "";
  const key = "foot:" + d.id, closed = S.closed.has(key), ro = !!S.share;
  return `<details class="period foot" data-key="${esc(key)}" ${closed ? "" : "open"}><summary>旅途足跡 · 交通與行程</summary><ol>
    ${rows.map((x) => { const mm = memoOf(x), has = (mm.photos || []).length || (mm.note || "").trim(); const inner = `<time>${x.start != null ? fmt(x.start) : "　"}</time><span>${esc(V(x).title || "（未命名）")}</span>${has ? `<i>${icon("camera")}</i>` : ""}`;
      return `<li class="${x.done || ro ? "done" : ""}">${ro ? `<div class="frow">${inner}</div>` : `<button class="frow" data-act="memo-edit" data-id="${esc(x.id)}">${inner}</button>`}</li>`; }).join("")}
  </ol></details>`;
}
function diaryDayHTML(d, i, n) {
  const mems = dayMemories(d), wd = wdOf(d).replace(/[^A-Za-z]/g, ""), ro = !!S.share, days = diaryDays();
  return `<section class="dpage" id="dd-${esc(d.id)}">
    <header class="dhead"><div class="kicker">${String(i + 1).padStart(2, "0")} · ${esc(d.label)}${d.sub ? " · " + esc(d.sub) : ""}${wd ? " " + esc(wd) : ""}</div>
      <h3>${esc(d.title || d.label)}</h3>
      ${(d.journal || "").trim() ? `<p class="djournal" ${ro ? "" : `data-act="journal-edit" data-id="${esc(d.id)}"`}>${esc(d.journal)}</p>` : ro ? "" : `<button class="dwrite" data-act="journal-edit" data-id="${esc(d.id)}">✎ 寫下這一天…</button>`}</header>
    ${mems.length ? mems.map(memoryHTML).join("") : `<p class="dempty">${ro ? "這一天沒有留下相片和文字。" : "這一天還沒有相片和文字。<br>在下面的足跡按一個地點，就可以加入相片、寫下感受。"}</p>`}
    ${footprintHTML(d)}
    ${n ? `<nav class="dpager"><span>${String(i + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")} · 旅行回憶錄</span><span>${i > 0 ? `<button data-act="diary-day" data-id="${esc(days[i - 1].id)}">← 上一天</button>` : ""}${i < n - 1 ? `<button data-act="diary-day" data-id="${esc(days[i + 1].id)}">翻到下一天 →</button>` : ""}</span></nav>` : ""}
  </section>`;
}
// 相簿：所有相片按日子排列
function albumHTML(days) {
  let html = "", total = 0;
  for (const d of days) {
    const ph = [];
    for (const m of dayMemories(d)) for (const p of m.photos) ph.push({ p, id: m.x ? m.x.id : m.e.id, title: m.x ? V(m.x).title : m.e.title, t: m.t });
    total += ph.length;
    if (!ph.length) continue;
    html += `<section class="alday"><div class="kicker">${esc(d.label)}${d.sub ? " · " + esc(d.sub) : ""}</div><h3>${esc(d.title || d.label)}</h3>
      <div class="algrid">${ph.map((x) => `<figure><img src="${esc(photoUrl(x.p))}" loading="lazy" alt="" data-act="album-view" data-id="${esc(x.id)}" data-photo="${esc(x.p)}"><figcaption>${x.t != null ? `<time>${fmt(x.t)}</time>` : ""}${esc(x.title || "")}</figcaption></figure>`).join("")}</div></section>`;
  }
  return total ? html : `<p class="dempty">還沒有相片。</p>`;
}
function diaryHTML() {
  const m = S.doc.meta || {}, days = diaryDays();
  if (!days.length) return `<div class="diary lit"><p class="dempty">這個旅程還沒有旅遊日。</p></div>`;
  const album = S.diaryMode === "album", cur = diaryCurDay(), all = !cur, ci = cur ? days.indexOf(cur) : -1;
  let nPhotos = 0, nWords = 0;
  for (const d of days) { for (const mm of dayMemories(d)) { nPhotos += mm.photos.length; if (mm.x) nWords += (memoOf(mm.x).note || "").length; } nWords += (d.journal || "").length; }
  const chips = `<div class="ddays"><button class="${all ? "on" : ""}" data-act="diary-day" data-id="all">全部<small>ALL</small></button>${days.map((d, i) => `<button class="${d === cur ? "on" : ""}" data-act="diary-day" data-id="${esc(d.id)}">${String(i + 1).padStart(2, "0")}<small>${esc(d.sub || d.label)}</small></button>`).join("")}</div>`;
  const cover = `<div class="dcover"><div class="kicker">${esc(m.dates || "")}</div><h2>${esc(m.title || "旅程日記")}</h2><p class="dsub">${album ? "Photo album" : "Travel journal"}</p>
    <div class="dstats"><span><b>${days.length}</b> 天</span><span><b>${nPhotos}</b> 張相片</span><span><b>${nWords}</b> 字</span></div></div>`;
  let body;
  if (album) body = albumHTML(all ? days : [cur]);
  else body = all ? days.map((d, i) => diaryDayHTML(d, i, 0)).join(`<div class="dsep">❦</div>`) : diaryDayHTML(cur, ci, days.length);
  return `<div class="diary lit">${all ? cover : ""}${chips}${body}</div>`;
}
async function openShare(highlight) {
  const sheet = $("#sheet"); sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>${icon("upload")} 分享日記</h2><button class="btn ghost" data-act="close">✕</button></div><p class="hint">載入中…</p></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
  if (S.trips.length < 2) await loadTrips();
  let shares = [];
  try { const r = await fetch("/api/shares"); shares = (await r.json()).shares || []; } catch {}
  const tname = (id) => (S.trips.find((x) => x.id === id) || {}).title || id;
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>${icon("upload")} 分享日記</h2><button class="btn ghost" data-act="close">✕</button></div>
    <p class="hint" style="margin:-6px 0 12px">建立一條連結，沒有裝置權限的人也可以瀏覽日記和相片，但不能修改。</p>
    ${shares.length ? `<div class="field"><span>已建立的連結</span>${shares.map((x) => `<div class="sharerow ${x.token === highlight ? "new" : ""}"><div><b>${esc(x.trips.map(tname).join("、"))}</b>${x.money ? `<small>包括消費金額</small>` : ""}<small>${esc(location.origin)}/s/${esc(x.token)}</small></div>
      <button class="btn small primary" data-act="share-copy" data-id="${esc(x.token)}">${icon("upload")}分享</button><button class="btn small danger" data-act="share-del" data-id="${esc(x.token)}">停止</button></div>`).join("")}</div>` : ""}
    <form id="shareForm" onsubmit="return false"><div class="field"><span>新的連結包括這些旅程</span>
      ${(S.trips.length ? S.trips : [{ id: S.tripId, title: (S.doc.meta || {}).title }]).map((t) => `<label class="checkline"><input type="checkbox" name="st" value="${esc(t.id)}" ${t.id === S.tripId ? "checked" : ""}><span>${esc(t.title || t.id)}</span></label>`).join("")}</div>
      <div class="field"><span>選項</span><label class="checkline"><input type="checkbox" name="money"><span>顯示消費金額</span></label></div></form>
    <div class="sheet-foot"><span class="grow"></span><button class="btn" data-act="close">關閉</button><button class="btn primary" data-act="share-make">${icon("plus")}建立分享連結</button></div></div>`;
}
// 分享模式：只讀載入日記
async function loadShare(tripId) {
  try {
    const r = await fetch(`/api/share/${S.share}${tripId ? "?trip=" + encodeURIComponent(tripId) : ""}`, { cache: "no-store" });
    const j = await r.json();
    if (!r.ok) throw new Error(j.error || "載入失敗");
    S.trips = j.trips; S.tripId = j.tripId; S.doc = j.doc; S.dayId = DIARY; S.diaryDay = S.diaryDay || null;
    render();
  } catch (e) {
    document.body.classList.add("diarymode");
    $("#main").innerHTML = `<div class="diary lit"><p class="dempty">${esc(e.message)}</p></div>`;
  }
}
function openMemoEditor(id) {
  const f = findItem(id); if (!f) return;
  const mm = memoOf(f.item), v = V(f.item);
  const sheet = $("#sheet"); sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>${icon("book")} 編輯回憶</h2><button class="btn ghost" data-act="close">✕</button></div>
    <p class="hint" style="margin:-6px 0 12px">${esc(f.day.label)}${f.item.start != null ? " · " + fmt(f.item.start) : ""} · <b style="color:var(--ink)">${esc(v.title)}</b></p>
    <form id="memoForm" data-id="${esc(id)}" onsubmit="return false">
      <div class="field"><span>相片（按相片可以裁切、旋轉）</span><div class="edit-photos">${(mm.photos || []).map((p) => `<div class="ep"><img src="${esc(photoUrl(p))}" alt="" data-act="photo-edit" data-photo="${esc(p)}"><button type="button" class="x" data-act="memo-del" data-id="${esc(id)}" data-photo="${esc(p)}">✕</button></div>`).join("")}<button type="button" class="addphoto" data-act="memo-photo" data-id="${esc(id)}">＋ 相片</button></div></div>
      <label class="field"><span>一句話（會寫在相片下面，可留空）</span><input type="text" name="caption" value="${esc(mm.caption || "")}" placeholder="例如：A little sweetness in Osaka."></label>
      <label class="field"><span>這一站的感受</span><textarea name="note" rows="6" placeholder="吃了甚麼、看到甚麼、當時的心情…">${esc(mm.note || "")}</textarea></label>
    </form>
    <div class="sheet-foot"><span class="grow"></span><button class="btn" data-act="close">取消</button><button class="btn primary" data-act="memo-save" data-id="${esc(id)}">儲存</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
}
function openExpMemoEditor(id) {
  const e = (S.doc.expenses || []).find((x) => x.id === id); if (!e) return;
  const mm = e.memo || {};
  const sheet = $("#sheet"); sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>${icon("book")} 編輯回憶</h2><button class="btn ghost" data-act="close">✕</button></div>
    <p class="hint" style="margin:-6px 0 12px">${esc(e.title || "支出")}${costLine(e) ? " · " + esc(costLine(e)) : ""}</p>
    <form id="expMemoForm" data-id="${esc(id)}" onsubmit="return false">
      <div class="field"><span>相片（按相片可以裁切、旋轉）</span><div class="edit-photos">${(e.photos || []).map((p) => `<div class="ep"><img src="${esc(photoUrl(p))}" alt="" data-act="photo-edit" data-photo="${esc(p)}"><button type="button" class="x" data-act="exp-photo-del" data-id="${esc(id)}" data-photo="${esc(p)}">✕</button></div>`).join("")}<button type="button" class="addphoto" data-act="exp-photo-add" data-id="${esc(id)}">＋ 相片</button></div></div>
      <label class="field"><span>一句話（會寫在相片下面，可留空）</span><input type="text" name="caption" value="${esc(mm.caption || "")}"></label>
      <label class="field"><span>詳情</span><textarea name="note" rows="6" placeholder="買了甚麼、為甚麼買、用起來怎樣…">${esc(mm.note || "")}</textarea></label>
      <input type="file" id="expMemoFile" accept="image/*" multiple hidden>
    </form>
    <div class="sheet-foot"><button class="btn" data-act="expense-edit" data-id="${esc(id)}">編輯支出</button><span class="grow"></span><button class="btn" data-act="close">取消</button><button class="btn primary" data-act="exp-memo-save" data-id="${esc(id)}">儲存</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
}
// ---------- 相片編輯：裁切、旋轉 ----------
let PE = null;
function openPhotoEditor(photo, back) {
  PE = { photo, back, rot: 0, ratio: 0, box: null, img: null };
  const lb = $("#lightbox");
  lb.innerHTML = `<div class="pe"><div class="pe-stage" id="peStage"><canvas id="peCanvas"></canvas><div class="pe-box" id="peBox"><i data-h="nw"></i><i data-h="ne"></i><i data-h="sw"></i><i data-h="se"></i></div></div>
    <div class="pe-bar"><button data-act="pe-rot" data-id="-90">⟲ 左轉</button><button data-act="pe-rot" data-id="90">⟳ 右轉</button>
      ${[["0", "自由"], ["1", "1:1"], ["1.3333", "4:3"], ["0.75", "3:4"]].map(([r, t]) => `<button data-act="pe-ratio" data-id="${r}" class="${r === "0" ? "on" : ""}">${t}</button>`).join("")}</div>
    <div class="pe-bar"><button data-act="pe-cancel">取消</button><button data-act="pe-reset">還原</button><button class="pe-save" data-act="pe-save">儲存</button></div></div>`;
  lb.hidden = false;
  const img = new Image();
  img.onload = () => { PE.img = img; peDraw(true); };
  img.src = photoUrl(photo);
}
function peDraw(resetBox) {
  const c = $("#peCanvas"), st = $("#peStage"); if (!c || !PE.img) return;
  const img = PE.img, r = ((PE.rot % 360) + 360) % 360, sw = r % 180 ? img.naturalHeight : img.naturalWidth, sh = r % 180 ? img.naturalWidth : img.naturalHeight;
  const maxW = st.clientWidth, maxH = st.clientHeight, sc = Math.min(maxW / sw, maxH / sh), dpr = window.devicePixelRatio || 1;
  const cw = Math.round(sw * sc), ch = Math.round(sh * sc);
  c.width = Math.round(cw * dpr); c.height = Math.round(ch * dpr); c.style.width = cw + "px"; c.style.height = ch + "px";
  PE.W = cw; PE.H = ch;
  const g = c.getContext("2d"); g.save(); g.scale(dpr, dpr); g.translate(cw / 2, ch / 2); g.rotate((r * Math.PI) / 180);
  g.drawImage(img, -img.naturalWidth * sc / 2, -img.naturalHeight * sc / 2, img.naturalWidth * sc, img.naturalHeight * sc); g.restore();
  PE.scale = sc;
  if (resetBox || !PE.box) PE.box = { x: 0, y: 0, w: cw, h: ch };
  if (PE.ratio) peFitRatio();
  pePlace();
}
function peFitRatio() {
  const R = PE.ratio; let w = PE.W, h = w / R; if (h > PE.H) { h = PE.H; w = h * R; }
  PE.box = { x: (PE.W - w) / 2, y: (PE.H - h) / 2, w, h };
}
function pePlace() {
  const c = $("#peCanvas"), b = $("#peBox"), st = $("#peStage"); if (!c || !b) return;
  const ox = c.offsetLeft, oy = c.offsetTop;
  Object.assign(b.style, { left: ox + PE.box.x + "px", top: oy + PE.box.y + "px", width: PE.box.w + "px", height: PE.box.h + "px" });
}
function peDragStart(e) {
  const b = e.target.closest("#peBox"); if (!b || !PE) return;
  e.preventDefault();
  const h = e.target.dataset.h || "move", s = { x: e.clientX, y: e.clientY, box: { ...PE.box } };
  const W = PE.W, H = PE.H, MIN = 40;
  const mv = (ev) => {
    const dx = ev.clientX - s.x, dy = ev.clientY - s.y; let { x, y, w, h: hh } = s.box;
    if (h === "move") { x = Math.min(Math.max(0, x + dx), W - w); y = Math.min(Math.max(0, y + dy), H - hh); }
    else {
      if (h.includes("w")) { const nx = Math.min(Math.max(0, x + dx), x + w - MIN); w += x - nx; x = nx; }
      if (h.includes("e")) w = Math.min(Math.max(MIN, w + dx), W - x);
      if (h.includes("n")) { const ny = Math.min(Math.max(0, y + dy), y + hh - MIN); hh += y - ny; y = ny; }
      if (h.includes("s")) hh = Math.min(Math.max(MIN, hh + dy), H - y);
      if (PE.ratio) { hh = w / PE.ratio; if (y + hh > H) { hh = H - y; w = hh * PE.ratio; } if (h.includes("n")) y = s.box.y + s.box.h - hh; if (h.includes("w")) x = s.box.x + s.box.w - w; }
    }
    PE.box = { x, y, w, h: hh }; pePlace();
  };
  const up = () => { window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); };
  window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up);
}
document.addEventListener("pointerdown", peDragStart);
async function peSave() {
  const img = PE.img, r = ((PE.rot % 360) + 360) % 360, k = 1 / PE.scale;
  const sw = r % 180 ? img.naturalHeight : img.naturalWidth, sh = r % 180 ? img.naturalWidth : img.naturalHeight;
  const full = document.createElement("canvas"); full.width = sw; full.height = sh;
  const g = full.getContext("2d"); g.translate(sw / 2, sh / 2); g.rotate((r * Math.PI) / 180); g.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);
  const bx = Math.round(PE.box.x * k), by = Math.round(PE.box.y * k), bw = Math.max(1, Math.round(PE.box.w * k)), bh = Math.max(1, Math.round(PE.box.h * k));
  const out = document.createElement("canvas"); out.width = Math.min(bw, sw - bx); out.height = Math.min(bh, sh - by);
  out.getContext("2d").drawImage(full, bx, by, out.width, out.height, 0, 0, out.width, out.height);
  const blob = await new Promise((res) => out.toBlob(res, "image/jpeg", 0.88));
  const [id] = await uploadFiles([new File([blob], "edit.jpg", { type: "image/jpeg" })]);
  // 所有用到這張相片的地方都換成新的
  const old = PE.photo, back = PE.back;
  commit((doc) => { const walk = (o) => { if (Array.isArray(o)) { o.forEach((v, i) => { if (v === old) o[i] = id; else if (v && typeof v === "object") walk(v); }); } else if (o && typeof o === "object") for (const key of Object.keys(o)) { if (key === "photoModes" && o[key] && o[key][old]) { o[key][id] = o[key][old]; } walk(o[key]); } }; walk(doc); }, "已儲存相片");
  $("#lightbox").hidden = true; PE = null;
  if (back) back(id);
}
function openJournalEditor(dayId) {
  const d = S.doc.days.find((x) => x.id === dayId); if (!d) return;
  const sheet = $("#sheet"); sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>✎ 寫下${esc(d.label)}</h2><button class="btn ghost" data-act="close">✕</button></div>
    <form id="journalForm" onsubmit="return false"><textarea name="j" rows="10" class="jtext" placeholder="今天去了哪裡、遇到甚麼人、有甚麼想記住的…">${esc(d.journal || "")}</textarea></form>
    <div class="sheet-foot"><span class="grow"></span><button class="btn" data-act="close">取消</button><button class="btn primary" data-act="journal-save" data-id="${esc(dayId)}">儲存</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
  setTimeout(() => { const t = $("#journalForm textarea"); if (t) t.focus(); }, 80);
}
function autosize(t) { t.style.height = "auto"; t.style.height = Math.max(t.scrollHeight + 2, 0) + "px"; }
function autosizeAll() { $$("#main textarea.journal, #main textarea.de-note").forEach(autosize); }
// 日記文字：不重畫頁面，停止輸入後自動儲存
let diaryTimer = null, diaryUndo = false;
function diaryWrite(fn) {
  if (!diaryUndo) { S.undo.push(JSON.stringify(S.doc)); if (S.undo.length > 40) S.undo.shift(); diaryUndo = true; }
  fn(S.doc);
  persistLocal(true);
  clearTimeout(diaryTimer);
  diaryTimer = setTimeout(() => { diaryUndo = false; scheduleSave(); syncUI(); }, 700);
}
function photosHTML(it, v) {
  let photos = "", run = "";
  const flush = () => { if (run) { photos += `<div class="photos">${run}</div>`; run = ""; } };
  for (const p of v.photos || []) {
    const img = `<img src="${esc(photoUrl(p))}" loading="lazy" alt="" data-act="photo" data-id="${esc(it.id)}" data-photo="${esc(p)}">`;
    if (photoModeOf(it, v, p) === "full") { flush(); photos += `<div class="photos full">${img}</div>`; }
    else run += img;
  }
  flush();
  return photos;
}
function costHTML(v, it) {
  const c = v.cost; if (!c || (c.plan == null && c.actual == null && !(c.photos || []).length)) return "";
  const cur = c.cur || localCur();
  const part = (label, n) => {
    if (n == null) return "";
    const hk = cur !== "HKD" ? toHKD(n, cur, c.pay) : null;
    return `<span class="tag">${label} <b>${money(n, cur)}</b>${hk != null ? `<span class="hk">≈${money(hk, "HKD")}</span>` : ""}</span>`;
  };
  const over = c.plan != null && c.actual != null && c.actual > c.plan;
  return `<button class="cost" data-act="cost-edit" data-id="${esc(it.id)}" aria-label="修改消費">${icon("wallet")}${part("預計", c.plan)}${part("實際", c.actual)}${over ? `<span class="over">超出預計</span>` : ""}${whoTag(c) ? `<span class="paytag">${esc(whoTag(c))}</span>` : ""}${(c.photos || []).length ? `<span class="paytag">📷 ${c.photos.length}</span>` : ""}${c.pay && PAY[c.pay] ? `<span class="paytag">${payLabel(c.pay)}</span>` : ""}</button>`;
}
// 詳情一直放在頁面上，用 CSS 動畫展開／摺疊（不用重畫整頁）
function detailHTML(it, v, forceOpen) {
  const inner = `${v.details ? `<div class="detailtext">${esc(v.details)}</div>` : !forceOpen ? `<div class="detailtext hint">尚未填寫詳情</div>` : ""}
    <div class="quick">${!v.cost || (v.cost.plan == null && v.cost.actual == null) ? `<button data-act="cost-edit" data-id="${esc(it.id)}">${icon("wallet")}記錄消費</button>` : ""}</div>`;
  if (forceOpen) return mapLinksHTML(v) + inner;
  return `<div class="dwrap ${S.open.has(it.id) ? "open" : ""}" data-dw="${esc(it.id)}"><div class="dinner">${inner}</div></div>`;
}
function toggleOpen(id) {
  const open = !S.open.has(id);
  open ? S.open.add(id) : S.open.delete(id);
  const dw = $(`[data-dw="${CSS.escape(id)}"]`);
  if (!dw) { render(); return; }
  dw.classList.toggle("open", open);
  $$(`[data-tid="${CSS.escape(id)}"]`).forEach((x) => x.classList.toggle("is-open", open));
  $$(`[data-act=toggle][data-id="${CSS.escape(id)}"]`).forEach((x) => x.setAttribute("aria-expanded", open));
}
function altsHTML(it, d) {
  if (it.variants.length < 2) return "";
  const k0 = it.active || 0;
  const canIdea = !(d && isIdeas(d));
  return `<details class="alternatives" ${S.altOpen.has(it.id) ? "open" : ""} data-alt="${esc(it.id)}"><summary>${icon("swap")} ${it.variants.length} 個備選方案 · 目前 ${planLetter(k0)} · 點選切換</summary>
    ${it.variants.map((x, k) => `<div class="altrow"><button class="alt" data-act="variant" data-id="${esc(it.id)}" data-k="${k}" aria-pressed="${k === k0}"><b>${planLetter(k)}</b>${esc(x.title || "未命名")}</button>${k === k0 ? "" : `<button class="altadd" data-act="variant-out" data-id="${esc(it.id)}" data-k="${k}" aria-label="把 ${esc(x.title)} 加入行程">${icon("plus")}加入行程</button>`}${canIdea ? `<button class="altadd" data-act="variant-idea" data-id="${esc(it.id)}" data-k="${k}" aria-label="把 ${esc(x.title)} 移到備選地點">${icon("archive")}備選</button>` : ""}</div>`).join("")}
    <div class="hint" style="margin-top:6px">按方案＝切換（取代目前方案）；「加入行程」＝拆出成獨立一站，放在這項之後；「備選」＝只把這個方案移到備選地點。</div></details>`;
}
const checkBtn = (it) => S.manage ? "" : `<span class="checkwrap"><button class="check ${it.done ? "on" : ""}" data-act="done" data-id="${esc(it.id)}" aria-label="${it.done ? "取消完成" : "標記完成"}：${esc(V(it).title)}">${it.done ? "✓" : ""}</button></span>`;
const editTop = (it) => `<button class="edit-top" data-act="edit" data-id="${esc(it.id)}">${icon("pencil")}編輯</button>`;
function collapsed(it) { return it.done && !isInfo(it) && !S.expanded.has(it.id); }
function foldBtn(it) {
  if (!it.done || isInfo(it)) return "";
  return `<button class="fold" data-act="fold" data-id="${esc(it.id)}">${collapsed(it) ? "展開" : "收起"}</button>`;
}
function insertRow(at, label, route) {
  const r = route ? ` data-route="${esc(route)}"` : "";
  return `<div class="insert"><button data-act="add-main" data-at="${at}"${r}>＋ ${label}行程</button><button class="info" data-act="add-main" data-type="info" data-at="${at}"${r}>ⓘ 資訊</button>${route ? "" : `<button class="info" data-act="expense-at" data-at="${at}">💴 支出</button>`}</div>`;
}
function toolsHTML(it, d, pos) {
  const id = esc(it.id);
  const listPage = d.kind !== "day";
  return `<div class="edtools">
    <button data-act="add-child" data-id="${id}">${icon("plus")}子行程</button>
    <button data-act="quick-photo" data-id="${id}">${icon("camera")}圖片</button>
    ${!listPage && !it.locked && it.start != null ? `<button data-act="snap" data-id="${id}">${icon("up")}接上一項</button>` : ""}
    ${!listPage && pos.shared ? `<button data-act="branch-new" data-id="${id}">${icon("branch")}分叉</button>` : ""}
    ${listPage ? `<button class="strong" data-act="move-in" data-id="${id}">${icon("back")}加回行程</button>` : `<button data-act="move-out" data-id="${id}">${icon("archive")}備選</button>`}
    <button class="del" data-act="item-del" data-id="${id}">${icon("trash")}刪除</button>
  </div>`;
}
// 子行程：和主行程一樣的卡片（分類、詳情摺疊、外框），只是顯示在主行程下面
function childHTML(c, d, parent) {
  const v = V(c), type = v.type || "place", cat = catOf(type), dayPage = d.kind === "day";
  const style = `style="--c:${catVar(type)}"`;
  // 拖放：子行程可以在主行程內調整次序，或拖出成為主行程
  const dnd = parent && dayPage ? `data-dnd="${esc(c.id)}" data-arr="c:${esc(parent.id)}"` : "";
  const handle = parent && dayPage && S.manage && !c.locked ? `<button class="dnd" data-act="dnd" aria-label="按住拖放">${icon("grip")}</button>` : "";
  if (collapsed(c)) return `<div class="child card done" ${dnd} ${style}><div class="folded">${handle}<span class="cnum">${icon(cat[1])}</span>${c.start != null ? `<span class="time">${fmt(c.start)}</span>` : ""}<span class="mini-title">${esc(v.title)}</span>${dayPage ? memoBtn(c) : ""}${foldBtn(c)}${checkBtn(c)}</div>${dayPage ? memoStrip(c) : ""}</div>`;
  const info = isInfo(c);
  const open = S.open.has(c.id);
  return `<div class="child card ${c.done ? "done" : ""} ${open ? "is-open" : ""} ${info ? "info" : ""}" data-tid="${esc(c.id)}" ${dnd} ${style}>
    <div class="taphead" ${info ? "" : `data-act="toggle" data-id="${esc(c.id)}" role="button" aria-expanded="${open}"`}>
      <div class="itemtop">${handle}<span class="cnum">${icon(info ? "info" : cat[1])}</span>
        <div class="itemmeta metaline">${c.start != null && dayPage ? `<span class="time">${timeLabelLocked(c)}</span>` : ""}<span class="category">${icon(info ? "info" : cat[1])}${info ? "資訊" : cat[0]}<small class="subtag">子行程</small></span></div>
        ${S.manage || info ? editTop(c) : ""}${foldBtn(c)}${info || !dayPage ? "" : checkBtn(c)}</div>
      <div class="itemtitle"><span class="ttl">${esc(v.title || "（未命名）")}</span>${info ? "" : `<span class="chev">${icon("down")}</span>`}</div>
      ${summaryOf(v) ? `<div class="summarytext">${esc(summaryOf(v))}</div>` : ""}${type === "stay" ? stayPeriodHTML(v) : ""}</div>
    ${info ? "" : mapLinksHTML(v)}${costHTML(v, c)}${detailHTML(c, v, info)}${photosHTML(c, v)}${dayPage ? memoSection(c) : ""}${altsHTML(c, d)}
    ${S.manage ? `<div class="edtools"><button data-act="quick-photo" data-id="${esc(c.id)}">${icon("camera")}圖片</button>${dayPage ? `<button data-act="move-out" data-id="${esc(c.id)}">${icon("archive")}備選</button>` : ""}<button class="del" data-act="item-del" data-id="${esc(c.id)}">${icon("trash")}刪除</button></div>` : ""}
  </div>`;
}
function itemHTML(it, d, warn, pos = { at: 0, route: "", shared: false }) {
  const v = V(it), type = v.type || "place", cat = catOf(type);
  const listPage = d.kind !== "day";
  const kids = (it.children || []).map((c) => childHTML(c, d, it)).join("");
  const after = !listPage && S.manage ? insertRow(pos.at, "在這之後加入", pos.route) : "";
  const warnHTML = warn ? `<div class="warn">⚠ ${esc(warn)}</div>` : "";
  const origin = listPage && it.from ? `<span class="origin">· 原本 ${esc(it.from)}</span>` : "";
  const style = `style="--c:${catVar(type)}"`;
  const chev = `<span class="chev">${icon("down")}</span>`;
  const openCls = S.open.has(it.id) ? "is-open" : "";
  // 拖放調整次序（整理模式）；固定時間的行程不能拖
  const dnd = `data-dnd="${esc(it.id)}" data-arr="${pos.route ? "r:" + esc(pos.route) : "top"}"`;
  const handle = S.manage && !(it.locked && !listPage) ? `<button class="dnd" data-act="dnd" aria-label="按住拖放調整次序">${icon("grip")}</button>` : "";

  if (collapsed(it)) {
    return `<article class="${type === "transport" ? "transport" : "place"} done" ${dnd} ${style}><div class="folded">${handle}
      ${it.start != null && !listPage ? `<span class="time">${fmt(it.start)}</span>` : ""}<span class="mini-title">${esc(v.title)}</span>${listPage ? "" : memoBtn(it)}${foldBtn(it)}${checkBtn(it)}</div>${listPage ? "" : memoStrip(it)}</article>${after}`;
  }
  if (type === "info") {
    return `<article class="place info" ${dnd} ${style}>
      <div class="itemtop">${handle}<span class="number">${icon("info")}</span><div class="itemmeta"><div class="category">${icon("info")}資訊${origin}</div></div>${editTop(it)}</div>
      <div class="itemtitle"><button>${esc(v.title || "（未命名）")}</button></div>
      ${summaryOf(v) ? `<div class="summarytext">${esc(summaryOf(v))}</div>` : ""}
      ${detailHTML(it, v, true)}${costHTML(v, it)}${photosHTML(it, v)}
      ${kids ? `<div class="children">${kids}</div>` : ""}${altsHTML(it, d)}
      ${S.manage ? toolsHTML(it, d, pos) : ""}
    </article>${after}`;
  }
  if (type === "transport" && !listPage) {
    return `<article class="transport ${it.done ? "done" : ""} ${openCls} ${S.flash && S.flash.has(it.id) ? "flash-new" : ""}" data-tid="${esc(it.id)}" ${dnd} ${style}>
      <div class="transportline">${handle}<button data-act="toggle" data-id="${esc(it.id)}" aria-expanded="${S.open.has(it.id)}">${icon("train")}<span class="tbody">
        ${it.start != null ? `<div class="time">${timeLabel(it)}${it.locked ? " 🔒" : ""}</div>` : ""}${esc(v.title || "（未命名）")}${summaryOf(v) ? `<span class="tsum">${esc(summaryOf(v))}</span>` : ""}</span>${chev}</button>
        ${S.manage ? editTop(it) : ""}${foldBtn(it)}${checkBtn(it)}</div>
      ${warnHTML}${mapLinksHTML(v)}${costHTML(v, it)}${detailHTML(it, v)}${photosHTML(it, v)}${memoSection(it)}
      ${kids ? `<div class="children">${kids}</div>` : ""}${altsHTML(it, d)}
      ${S.manage ? toolsHTML(it, d, pos) : ""}
    </article>${after}`;
  }
  const num = listPage ? icon(cat[1]) : pos.num != null ? pos.num : icon(cat[1]);
  return `<article class="place ${it.done ? "done" : ""} ${openCls} ${S.flash && S.flash.has(it.id) ? "flash-new" : ""}" data-tid="${esc(it.id)}" ${dnd} ${style}>
    <div class="taphead" data-act="toggle" data-id="${esc(it.id)}" role="button" aria-expanded="${S.open.has(it.id)}">
    <div class="itemtop">${handle}<span class="number">${num}</span>
      <div class="itemmeta metaline">${!listPage && it.start != null ? `<span class="time">${timeLabelLocked(it)}</span>` : ""}<span class="category">${icon(cat[1])}${cat[0]}${origin}</span></div>
      ${S.manage ? editTop(it) : ""}${foldBtn(it)}${listPage ? "" : checkBtn(it)}</div>
    ${warnHTML}
    <div class="itemtitle"><span class="ttl">${esc(v.title || "（未命名）")}</span>${chev}</div>
    ${summaryOf(v) ? `<div class="summarytext">${esc(summaryOf(v))}</div>` : ""}${type === "stay" ? stayPeriodHTML(v) : ""}</div>
    ${listPage ? "" : arriveHTML(it, d)}${mapLinksHTML(v)}${costHTML(v, it)}${detailHTML(it, v)}${photosHTML(it, v)}${listPage ? "" : memoSection(it)}
    ${kids ? `<div class="children">${kids}</div>` : ""}${altsHTML(it, d)}
    ${S.manage ? toolsHTML(it, d, pos) : ""}
  </article>${after}`;
}

// 分叉路線：在分叉點顯示路線選擇，只有分叉內的行程會切換
function branchHTML(d, b, bi, cf, nums) {
  const r = activeRoute(b);
  let html = `<div class="branch"><div class="branchhead">${icon("branch")} 分叉路線 · 選擇其中一條<button data-act="branch-edit" data-id="${esc(b.id)}">管理</button></div>
    <div class="branchchoices">${b.routes.map((x, i) => `<button data-act="route" data-branch="${esc(b.id)}" data-id="${esc(x.id)}" aria-pressed="${x.id === r.id}">${planLetter(i)} · ${esc(x.name || "路線 " + planLetter(i))}</button>`).join("")}
    <button class="add" data-act="route-add" data-branch="${esc(b.id)}" aria-label="新增路線">＋</button></div>
    <div class="branch-body">${S.manage ? insertRow(-1, "在路線開頭加入", r.id) : ""}`;
  r.items.forEach((it, k) => { html += itemHTML(it, d, cf[it.id], { at: k, route: r.id, shared: false, num: nums[it.id] }); });
  if (!r.items.length) html += `<div class="empty small" data-arr="r:${esc(r.id)}" data-dnd-empty="1">這條路線還沒有行程${S.manage ? "<br><small>可以把行程拖到這裡</small>" : ""}</div>`;
  html += `</div><div class="branch-end">${icon("branch")} 路線匯合 · 以下行程共用</div></div>`;
  if (S.manage) html += insertRow(bi, "在匯合後加入", "");
  return html;
}

// ---------- 是日路線（地圖） ----------
function placeQuery(link) {
  try {
    const u = new URL(link.url);
    const q = u.searchParams.get("query") || u.searchParams.get("q") || u.searchParams.get("destination");
    if (q) return q;
    const m = u.pathname.match(/\/place\/([^/]+)/);
    if (m) return decodeURIComponent(m[1].replace(/\+/g, " "));
  } catch {}
  return link.label || "";
}
function coordsFromUrl(url) {
  const m = /@(-?\d+\.\d+),(-?\d+\.\d+)/.exec(url || "") || /[?&](?:query|q|ll|destination)=(-?\d+\.\d+),\s*(-?\d+\.\d+)/.exec(url || "");
  return m ? [+m[1], +m[2]] : null;
}
const geoOf = (s) => coordsFromUrl(s.link.url) || (s.link.geo && s.link.geo.q === s.key && s.link.geo.lat != null ? [s.link.geo.lat, s.link.geo.lng] : null) || s.est || null;
// 定位是否為「附近位置」：approx = 用較概括的地址找到；est = 完全找不到，暫放在前後兩站之間
const geoKind = (s) => coordsFromUrl(s.link.url) ? "" : s.link.geo && s.link.geo.q === s.key && s.link.geo.lat != null ? (s.link.geo.approx ? "approx" : "") : s.est ? "est" : "";
// 找不到的地點：用前後已定位的站估計位置（只用來顯示，不會儲存）
function estimateMissing(stops) {
  const real = stops.map((s) => { s.est = null; return geoOf(s); });
  stops.forEach((s, i) => {
    if (real[i] || !(s.link.geo && s.link.geo.q === s.key && s.link.geo.fail)) return;
    let a = null, b = null;
    for (let k = i - 1; k >= 0 && !a; k--) a = real[k];
    for (let k = i + 1; k < stops.length && !b; k++) b = real[k];
    if (a && b) s.est = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    else if (a || b) { const p = a || b; s.est = [p[0] + 0.0012, p[1] + 0.0012]; }
  });
}
const gmapsPlace = (s) => s.link.url;
function gmapsLeg(a, b) {
  return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(a.q)}&destination=${encodeURIComponent(b.q)}&travelmode=transit`;
}
function gmapsRoute(list) {
  return "https://www.google.com/maps/dir/" + list.map((s) => encodeURIComponent(s.q)).join("/");
}
let leafletP = null;
function loadLeaflet() {
  if (window.L) return Promise.resolve();
  return leafletP || (leafletP = new Promise((res, rej) => {
    const c = document.createElement("link");
    c.rel = "stylesheet"; c.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css";
    document.head.appendChild(c);
    const sc = document.createElement("script");
    sc.src = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js";
    sc.onload = () => res(); sc.onerror = () => { leafletP = null; rej(new Error("地圖需要網絡才能載入")); };
    document.head.appendChild(sc);
  }));
}
// 用 OpenStreetMap 把地點名稱轉成座標（結果存進行程，下次不用再查）
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let geoBusy = false;
async function geocode(q) {
  const r = await fetch("https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&accept-language=zh-TW,ja&q=" + encodeURIComponent(q));
  if (!r.ok) throw new Error("定位服務暫時無法使用");
  const j = await r.json();
  return j[0] ? [+j[0].lat, +j[0].lon] : null;
}
// 第二個定位服務（Photon），景點名稱的模糊搜尋比較好
async function geocodePhoton(q, near) {
  const bias = near ? `&lat=${near[0]}&lon=${near[1]}` : "";
  const r = await fetch("https://photon.komoot.io/api/?limit=1&q=" + encodeURIComponent(q) + bias);
  if (!r.ok) return null;
  const j = await r.json();
  const f = j.features && j.features[0];
  return f ? [+f.geometry.coordinates[1], +f.geometry.coordinates[0]] : null;
}
// 定位步驟（由精確到概括）：
// 1. 地點名稱（OpenStreetMap）→ 2. 地址 → 3. 第二個定位服務（Photon）試名稱和地址
// → 4. 放寬地址：去掉樓層、大廈名，逐步去掉門牌號碼（梅田3-2-2 → 梅田3-2 → 梅田3 → 梅田）→ 5. 行程標題
// 整理地址：去掉郵政編號、全形數字轉半形、「3 丁目13−17」→「3丁目13-17」
function cleanAddr(t) {
  return String(t || "").replace(/〒?\s*\d{3}\s*[-‐ー−－]\s*\d{4}/g, " ").replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 65248))
    .replace(/[‐ー−－―]/g, "-").replace(/(\d)\s+丁目/g, "$1丁目").replace(/丁目\s+(\d)/g, "丁目$1").replace(/\s+/g, " ").trim();
}
function geoCandidates(s) {
  const split = (b) => { b = cleanAddr(b); return [b, ...b.split(/[・／/|｜（）()、,，]/).map((x) => x.trim()).filter((x) => x && x !== b)]; };
  const clean = (l) => [...new Set(l.map((x) => (x || "").trim()).filter((x) => x.length > 1 && !/^\d[\d\s-]*$/.test(x)))];
  const names = clean([s.q, s.link.label].filter(Boolean).flatMap(split));
  const addrs = clean(s.link.addr ? split(s.link.addr).flatMap((a) => [a, a.replace(/(\d+)丁目(\d+)/, "$1-$2")]) : []);
  const titles = clean(s.v.title ? split(s.v.title) : []);
  const widen = (b) => {
    const out = [];
    let x = b.replace(/\s*(\d+|[一二三四五六七八九十]+)\s*(F|樓|楼|階)(?![a-z]).*$/i, "");
    out.push(x);
    // 只有像地址的才去掉大廈名和門牌（例如 3-2-2、丁目、市／区）
    if (/\d+[-‐ー－−]\d+|丁目|番地|[市区區町村縣県路街道]/.test(x)) { x = x.split(/[\s　]/)[0]; out.push(x); }
    else return out;
    for (let k = 0; k < 6; k++) {
      const y = x.replace(/[-‐ー－−の]?\d+(番地|番|号|號|丁目)?$/, "");
      if (y === x) break;
      x = y; out.push(x);
    }
    out.push(x.replace(/[\d\-‐ー－−]+$/, ""));
    return out;
  };
  const steps = [
    ...names.map((q) => ({ q })),
    ...addrs.map((q) => ({ q })),
    ...names.slice(0, 2).map((q) => ({ q, photon: true })),
    ...addrs.slice(0, 1).map((q) => ({ q, photon: true })),
    ...clean([...addrs, ...names].flatMap(widen)).map((q) => ({ q, approx: true })),
    ...titles.map((q) => ({ q })),
    ...clean(titles.flatMap(widen)).map((q) => ({ q, approx: true })),
  ];
  const seen = new Set();
  return steps.filter((c) => { const k = (c.photon ? "P" : "N") + c.q; if (c.q.length < 2 || seen.has(k)) return false; seen.add(k); return true; });
}
const kmBetween = (a, b) => Math.hypot((a[0] - b[0]) * 111, (a[1] - b[1]) * 111 * Math.cos(a[0] * Math.PI / 180));
// 定位一個地點；all = 同一組的其他地點（用來排除去了別的城市的結果）
async function geocodeStop(s, all) {
  const known = all.map((x) => x !== s && x.link.geo && x.link.geo.lat != null ? [x.link.geo.lat, x.link.geo.lng] : coordsFromUrl(x.link.url)).filter(Boolean);
  const mid = known.length ? [known.map((p) => p[0]).sort((a, b) => a - b)[known.length >> 1], known.map((p) => p[1]).sort((a, b) => a - b)[known.length >> 1]] : null;
  const ok = (p, approx) => p && (!mid || known.length < 2 || kmBetween(p, mid) < (approx ? 12 : 400));
  let hit = null, by = null, approx = false;
  for (const c of geoCandidates(s)) {
    const p = c.photon ? await geocodePhoton(c.q, mid).catch(() => null) : await geocode(c.q).catch(() => null);
    await sleep(c.photon ? 300 : 1100);
    if (ok(p, !!c.approx)) { hit = p; by = c.q; approx = !!c.approx; break; }
  }
  s.link.geo = hit ? { q: s.key, lat: hit[0], lng: hit[1], v: 3, ...(approx ? { approx: true, by } : {}) } : { q: s.key, fail: true, v: 3 };
}
// 舊版（v3 之前）的大約位置和失敗結果，用改良後的方法重新定位
const needsGeo = (s) => { const g0 = s.link.geo; return !(coordsFromUrl(s.link.url) || (g0 && g0.q === s.key && ((g0.lat != null && (!g0.approx || g0.v >= 3)) || (g0.fail && g0.v >= 3)))); };
async function geocodeMissing(d) {
  if (geoBusy) return;
  geoBusy = true;
  let changed = false;
  try {
    const all = routeStops(d);
    for (const s of all) {
      if (!needsGeo(s)) continue;
      const st = $("#geoStatus"); if (st) st.textContent = `正在定位「${s.q}」…`;
      await geocodeStop(s, all);
      changed = true;
      if (S.view === "map" && day() === d) drawRouteMap(d, true);
    }
  } finally {
    geoBusy = false;
    if (changed) { persistLocal(true); scheduleSave(); }
    const st = $("#geoStatus"); if (st) st.textContent = "";
  }
}
// 每張圖片的顯示方式：圖片自己的設定 → 行程的設定 → 底部按鈕的整體設定
function photoModeOf(it, v, p) {
  const own = v.photoModes && v.photoModes[p];
  if (own === "full" || own === "thumb") return own;
  if (it.photoMode === "full" || it.photoMode === "thumb") return it.photoMode;
  return S.photoMode;
}
const MODE_LABEL = { auto: "跟隨", full: "大圖", thumb: "縮圖" };
function timeLabel(it) {
  if (it.start == null) return "";
  const v = V(it);
  return v.dur ? `${fmt(it.start)}–${fmt(it.start + v.dur)}` : fmt(it.start);
}

// ---------- 是日路線（新版畫面） ----------
function stopOf(it, sub) {
  const v = V(it);
  const link = (v.links || []).find(isMapLink);
  if (!link) return null;
  const q = placeQuery(link);
  return { it, v, link, sub, q, key: link.addr ? q + "｜" + link.addr : q, type: v.type || "place" };
}
function routeStops(d) {
  const stops = [];
  const add = (it, sub) => { const s = stopOf(it, sub); if (s) stops.push(s); };
  for (const { item } of seq(d)) { add(item, false); for (const c of item.children || []) add(c, true); }
  estimateMissing(stops);
  return stops;
}
const stopDim = (s) => S.mapFilter !== "all" && s.type !== S.mapFilter;
function routeViewHTML(d) {
  const stops = routeStops(d);
  const hasBranch = d.items.some(isBranch);
  const bar = d.items.filter(isBranch).map((b) => { const r = activeRoute(b);
    return `<div class="mbranch">${icon("branch")}<span>分叉路線</span><div class="branchchoices">${b.routes.map((x, i) => `<button data-act="route" data-branch="${esc(b.id)}" data-id="${esc(x.id)}" aria-pressed="${x.id === r.id}">${planLetter(i)} · ${esc(x.name || "路線 " + planLetter(i))}</button>`).join("")}</div></div>`; }).join("");
  if (!stops.length) return bar + `<div class="route-wrap"><div class="empty">這天的行程還沒有加入地圖地點。<br>在行程「編輯 → 📍 地圖」填上地點名稱，就會顯示在這裡。</div></div>`;
  if (S.mapSel == null || S.mapSel >= stops.length || S.mapDay !== d.id) { S.mapSel = 0; S.mapDay = d.id; }
  const types = Object.keys(CATS).filter((t) => stops.some((s) => s.type === t));
  const chunks = [];
  for (let i = 0; i < stops.length; i += 9) chunks.push(stops.slice(i === 0 ? 0 : i - 1, i + 9));
  // 分類篩選：圓角圖示按鈕
  let html = `<div class="mfilters">${[["all", "全部", "layers"], ...types.map((t) => [t, catOf(t)[0], catOf(t)[1]])].map(([k, t, ic]) =>
    `<button data-act="map-filter" data-id="${k}" aria-pressed="${S.mapFilter === k}" style="--c:${k === "all" ? "var(--purple)" : catVar(k)}"><span class="mf-ic">${icon(ic)}</span>${t}</button>`).join("")}</div>`;
  html += bar;

  html += `<div class="route-wrap"><div class="route-box"><div id="routeMap" class="route-map"><div class="map-msg">地圖載入中…</div></div>
    <div class="map-label">${esc(d.label)} / 行程路線</div>
    <div id="stopCard">${stopCardHTML(d, stops)}</div></div>
    <p class="hint" id="geoStatus"></p>
    <div class="route-actions"><button class="btn" data-act="tp-open">${icon("train")} 自動估算交通</button>${chunks.map((c, i) => `<a class="btn" href="${esc(gmapsRoute(c))}" target="_blank" rel="noopener">${icon("map")} Google 地圖${chunks.length > 1 ? `第 ${i + 1} 段` : "整條路線"}</a>`).join("")}</div>
    ${hasBranch ? `<p class="hint">地圖顯示目前選擇的分叉路線，可以在上面切換其他路線。</p>` : ""}
    <p class="hint">${S.manage ? "按住 ⠿ 拖放調整行程次序，行程頁會同步更新；時間會自動重新計算。" : "按圓圈數字在地圖上查看；按行程可以直接修改地點。按「整理」可以拖放調整次序。"}</p>
    <ol class="stops">`;
  // 列出這天所有行程（資訊卡除外），沒有地點的也列出
  const legs = legsOf(d, stops);
  const all = [], keyOf = new Map();
  for (const { item, branch } of seq(d)) { all.push([item, false]); keyOf.set(item, branch ? "r:" + activeRoute(branch).id : "top"); for (const c of item.children || []) all.push([c, true]); }
  let si = 0;
  // 未有地點的行程：預設摺疊成一行，可以展開（整理模式全部展開，方便拖放）
  let np = [];
  const flushNP = () => {
    if (!np.length) return;
    const key = np[0].id, open = S.manage || S.npOpen.has(key);
    if (!S.manage) html += `<li class="npgroup ${open ? "open" : ""}" data-act="np-toggle" data-id="${esc(key)}"><span class="num">${icon("down")}</span><span>${open ? "收起" : `${np.length} 項未有地點`}<small>${open ? "" : np.map((x) => esc(V(x.it).title)).join("、")}</small></span></li>`;
    if (open) html += np.map((x) => x.html).join("");
    np = [];
  };
  for (const [it, sub] of all) {
    const v = V(it);
    // 整理模式：主行程可以拖放調整次序（和行程頁同一份資料）
    const dnd = !sub ? `data-dnd="${esc(it.id)}" data-arr="${esc(keyOf.get(it))}"` : "";
    const handle = S.manage && !sub && !it.locked ? `<span class="dnd" data-act="dnd" role="button" aria-label="按住拖放調整次序">${icon("grip")}</span>` : "";
    if ((v.type || "place") === "info") continue;
    const s = stops[si] && stops[si].it === it ? stops[si] : null;
    if (s) {
      const i = si++;
      flushNP();
      if (i > 0) { const lg = legs[i];
        html += `<li class="leg">${lg ? `<span class="legtxt">${lg.emoji} ${esc(lg.title)}${lg.dur ? ` · ${durText(lg.dur)}` : ""}${lg.sum ? `<small>${esc(lg.sum)}</small>` : ""}</span>` : ""}<a href="${esc(gmapsLeg(stops[i - 1], s))}" target="_blank" rel="noopener">${icon("train")} ${i} → ${i + 1} ${lg ? "Google 路線" : "交通路線"}</a></li>`; }
      html += `<li class="${sub ? "sub" : ""} ${stopDim(s) ? "dim" : ""} ${i === S.mapSel ? "sel" : ""}" style="--c:${catVar(s.type)}" data-act="place-edit" data-id="${esc(it.id)}" data-i="${i}" ${dnd}>${handle}<span class="num" data-act="map-sel" data-i="${i}">${i + 1}</span><div class="st-body">
        <div>${it.start != null ? `<b class="time">${fmt(it.start)}</b> ` : ""}${esc(v.title)}${sub ? ` <small class="hint">子行程</small>` : ""}</div>
        <span class="st-place">${icon(catOf(s.type)[1])} ${esc(s.link.label || s.q)}</span>${s.link.addr ? `<span class="st-addr">${esc(s.link.addr)}</span>` : ""}
        <span class="st-geo" data-i="${i}"></span></div><span class="st-edit">${icon("pencil")}</span></li>`;
    } else {
      const ty = v.type || "place";
      np.push({ it, id: it.id, html: `<li class="${sub ? "sub" : ""} noplace ${S.mapFilter !== "all" && ty !== S.mapFilter ? "dim" : ""}" style="--c:${catVar(ty)}" data-act="place-edit" data-id="${esc(it.id)}" ${dnd}>${handle}<span class="num">·</span><div class="st-body">
        <div>${it.start != null ? `<b class="time">${fmt(it.start)}</b> ` : ""}${esc(v.title)}${sub ? ` <small class="hint">子行程</small>` : ""}</div>
        <span class="st-place add">＋ 加入地點</span></div></li>` });
    }
  }
  flushNP();
  return html + `</ol></div>`;
}
// ---------- 自動估算交通 ----------
// 步行：用 OpenStreetMap 步行路線（routing.openstreetmap.de）計算；較遠的用電車估算（等車＋行車時間）
async function walkRoute(a, b) {
  try {
    const r = await fetch(`https://routing.openstreetmap.de/routed-foot/route/v1/foot/${a[1]},${a[0]};${b[1]},${b[0]}?overview=false`);
    if (!r.ok) return null;
    const j = await r.json(); const x = j.routes && j.routes[0];
    return x ? { km: x.distance / 1000, min: Math.max(1, Math.round(x.duration / 60)) } : null;
  } catch { return null; }
}
async function estimateLeg(a, b) {
  const straight = kmBetween(a, b);
  if (straight <= 2.2) {
    const w = await walkRoute(a, b);
    const km = w ? w.km : straight * 1.3, min = w ? w.min : Math.round(km / 4.5 * 60);
    if (min <= 25) return { mode: "walk", emoji: "🚶", label: "步行", km, min: Math.max(5, Math.ceil(min / 5) * 5), exact: !!w };
  }
  const km = straight * 1.3;
  const min = Math.max(10, Math.ceil((12 + km / 28 * 60) / 5) * 5);
  return { mode: km > 60 ? "rail" : "train", emoji: "🚃", label: km > 60 ? "電車／新幹線" : "電車", km, min, exact: false };
}
async function openTransportPlan() {
  const d = day(); if (!d || d.kind !== "day") return;
  const stops = routeStops(d).filter((s) => !s.sub && s.type !== "transport" && s.type !== "flight");
  const legs = legsOf(d, stops);
  const sheet = $("#sheet"); sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>${icon("train")} 自動估算交通</h2><button class="btn ghost" data-act="close">✕</button></div>
    <p class="hint">按地圖位置估算每兩站之間的交通方式和時間：近的用步行路線計算，遠的按電車估算（包括等車和步行到車站）。準確的電車班次請按「Google 路線」查看。</p>
    <div id="tpList"><p class="hint">計算中…</p></div>
    <div class="sheet-foot"><span class="grow"></span><button class="btn" data-act="close">取消</button><button class="btn primary" data-act="tp-apply" id="tpGo" disabled>加入交通</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
  const rows = [];
  for (let i = 1; i < stops.length; i++) {
    const A = stops[i - 1], B = stops[i];
    if (legs[i]) { rows.push({ i, A, B, has: legs[i] }); continue; }
    const a = geoOf(A), b = geoOf(B);
    if (!a || !b) { rows.push({ i, A, B, nogeo: true }); continue; }
    // 地址在同一「丁目」：就在附近，步行約 5 分鐘
    const blk = (x) => { const m = /^(.*?\d+)丁目/.exec(cleanAddr(addrOf(x.it)).replace(/^.*?(大阪市|東京都|京都市|[^\s]{2,3}市)/, "$1")); return m ? m[1] : ""; };
    if (blk(A) && blk(A) === blk(B)) { rows.push({ i, A, B, est: { mode: "walk", emoji: "🚶", label: "步行", km: 0.3, min: 5, exact: false, near: true } }); continue; }
    const rough = geoKind(A) || geoKind(B);
    const el = $("#tpList"); if (el) el.innerHTML = `<p class="hint">計算中… ${i} / ${stops.length - 1}</p>`;
    rows.push({ i, A, B, est: await estimateLeg(a, b), rough });
  }
  S.tpRows = rows;
  const el = $("#tpList"); if (!el) return;
  const n = rows.filter((r) => r.est).length;
  el.innerHTML = rows.length ? rows.map((r, k) => `<div class="tprow">
    <div class="tptop"><span>${esc(r.A.v.title)} → ${esc(r.B.v.title)}</span></div>
    ${r.has ? `<div class="tpinfo done">${r.has.emoji} 已有交通：${esc(r.has.title)}${r.has.dur ? ` · ${durText(r.has.dur)}` : ""}</div>`
      : r.nogeo ? `<div class="tpinfo">⚠ 其中一站未能在地圖定位，未能估算</div>`
      : `<label class="checkline"><input type="checkbox" data-tp="${k}" ${r.rough ? "" : "checked"}><span>${r.est.emoji} ${r.est.label} 約 ${durText(r.est.min)}<small>${r.est.near ? "地址在同一個街區（估算）" : `距離約 ${r.est.km < 1 ? Math.round(r.est.km * 1000) + " 米" : r.est.km.toFixed(1) + " 公里"}${r.est.exact ? "（按步行路線）" : "（估算）"}`}</small>${r.rough ? `<small class="warn">⚠ 其中一站在地圖上只是大約位置，結果可能不準，建議先修正地點</small>` : ""}</span></label>`}
    <a class="hint" href="${esc(gmapsLeg(r.A, r.B))}" target="_blank" rel="noopener">${icon("map")} Google 路線</a></div>`).join("") : `<p class="hint">這天未有兩個或以上已定位的地點。</p>`;
  const go = $("#tpGo"); if (go) { go.disabled = !n; go.textContent = n ? `加入交通（${n}）` : "加入交通"; }
}
function applyTransportPlan() {
  const picks = $$("[data-tp]:checked").map((x) => S.tpRows[+x.dataset.tp]).filter((r) => r && r.est);
  closeSheet();
  if (!picks.length) return;
  const dayId = S.dayId;
  commit((doc) => {
    const d = doc.days.find((x) => x.id === dayId);
    for (const r of picks) {
      const fa = locate(d, r.A.it.id), fb = locate(d, r.B.it.id); if (!fa || !fb) continue;
      const aMain = fa.parent || fa.item, list = seq(d), e = list.find((x) => x.item === aMain); if (!e) continue;
      const end = endOf(aMain) ?? aMain.start;
      const ti = newItem(end, "transport"); const v = V(ti);
      v.title = `${r.A.v.title} → ${r.B.v.title}`; v.dur = r.est.min;
      v.summary = `${r.est.label}，約 ${durText(r.est.min)}（${r.est.km < 1 ? Math.round(r.est.km * 1000) + " 米" : r.est.km.toFixed(1) + " 公里"}）`;
      v.details = r.est.exact ? "按 OpenStreetMap 步行路線計算。" : "自動估算，實際班次請查看 Google 路線。";
      v.links = [{ kind: "web", label: "Google 路線", url: gmapsLeg(r.A, r.B) }];
      e.arr.splice(e.idx + 1, 0, ti);
      // 和下一項重疊時，之後的行程順延
      const l2 = seq(d), p = l2.findIndex((x) => x.item === ti);
      const next = l2.slice(p + 1).map((x) => x.item).find((x) => x.start != null && !isInfo(x));
      if (ti.start != null && next && endOf(ti) > next.start) rippleFrom(d, p, endOf(ti) - next.start);
    }
  });
}
// 兩站之間寫了的交通方式（行程中的「交通」項目）
function modeIcon(t) {
  return /步行|走路|徒步|walk/i.test(t) ? "🚶" : /的士|計程|taxi|タクシー/i.test(t) ? "🚕" : /巴士|bus|バス/i.test(t) ? "🚌" : /船|ferry|フェリー/i.test(t) ? "⛴️" : /飛|航班|flight/i.test(t) ? "✈️" : /車|drive|自駕/i.test(t) && !/電車|列車|新幹線|鐵|線|JR|地鐵|メトロ/i.test(t) ? "🚗" : "🚃";
}
function legsOf(d, stops) {
  const main = seq(d).map((e) => e.item);
  const posOf = (it) => { const k = main.indexOf(it); if (k >= 0) return k; const pk = main.findIndex((m) => (m.children || []).includes(it)); return pk + 0.5; };
  return stops.map((s, i) => {
    if (!i) return null;
    const a = posOf(stops[i - 1].it), b = posOf(s.it);
    const tr = main.filter((m, k) => k > a && k < b && V(m).type === "transport");
    if (!tr.length) return null;
    const text = tr.map((m) => V(m).title + " " + (V(m).summary || "") + " " + (V(m).details || "")).join(" ");
    const dur = tr.reduce((x, m) => x + (V(m).dur || 0), 0);
    return { emoji: modeIcon(text), title: tr.map((m) => V(m).title).join("、"), sum: tr.map((m) => summaryOf(V(m))).filter(Boolean).join("；"), dur, id: tr[0].id };
  });
}
// 選中的地點：資料卡（蓋在地圖下方）
function stopCardHTML(d, stops) {
  const s = stops[S.mapSel]; if (!s) return "";
  if (S.cardOff) return `<button class="btn small card-show" data-act="card-show">${icon("map")} 顯示地點資料卡</button>`;
  const cat = catOf(s.type);
  const sum = summaryOf(s.v);
  const leg = legsOf(d, stops)[S.mapSel];
  return `<div class="stopcard" style="--c:${catVar(s.type)}">
    <div class="sc-top"><span class="sc-kicker">STOP ${String(S.mapSel + 1).padStart(2, "0")} / ${esc(d.label)}</span>
      <span class="sc-r"><span class="sc-chip">${icon(cat[1])}${cat[0]}</span>
      <span class="sc-step"><button data-act="map-step" data-dir="-1" ${S.mapSel === 0 ? "disabled" : ""} aria-label="上一站">‹</button><b>${S.mapSel + 1}/${stops.length}</b><button data-act="map-step" data-dir="1" ${S.mapSel >= stops.length - 1 ? "disabled" : ""} aria-label="下一站">›</button></span>
      <button class="sc-x" data-act="card-close" aria-label="關閉">✕</button></span></div>
    <h3>${esc(s.v.title)}</h3>
    <div class="sub">${s.it.start != null ? `${timeLabel(s.it)} · ` : ""}${esc(sum || s.link.label || s.q)}</div>
    ${leg ? `<div class="sc-leg">${leg.emoji} 由上一站：${esc(leg.title)}${leg.dur ? `<b>${durText(leg.dur)}</b>` : ""}</div>` : ""}
    ${geoKind(s) ? `<div class="sc-approx">≈ 地圖上是大約位置，「開啟導航」會用你填寫的 Google 地圖連結</div>` : ""}
    <div class="sc-actions"><a class="btn primary" href="${esc(gmapsPlace(s))}" target="_blank" rel="noopener">${icon("nav")}導航</a>
      ${S.mapSel > 0 ? `<a class="btn" href="${esc(gmapsLeg(stops[S.mapSel - 1], s))}" target="_blank" rel="noopener">${icon("train")}由上一站前往</a>` : ""}
      <button class="btn" data-act="map-goto" data-id="${esc(s.it.id)}">${icon("list")}查看行程</button></div>
  </div>`;
}
function pinIcon(s, i) {
  return L.divIcon({ className: "", iconSize: [34, 34], iconAnchor: [17, 17],
    html: `<div class="mpin ${geoKind(s)} ${stopDim(s) ? "dim" : ""} ${i === S.mapSel ? "sel" : ""} ${s.sub ? "sub" : ""}" style="--c:${catVar(s.type)}"><b>${i + 1}</b><span class="mbadge">${icon(catOf(s.type)[1])}</span></div>` });
}
// 只更新選取狀態（不重畫整張地圖）
function selectStop(d, i, pan) {
  const stops = routeStops(d);
  if (!stops[i]) return;
  S.mapSel = i;
  const card = $("#stopCard"); if (card) card.innerHTML = stopCardHTML(d, stops);
  $$(".stops li[data-i]").forEach((li) => li.classList.toggle("sel", +li.dataset.i === i));
  if (S.map && S.markers) {
    S.markers.forEach((m, k) => {
      if (!m) return;
      m.setIcon(pinIcon(stops[k], k));
      m.setZIndexOffset(k === i ? 1000 : 0);
      m.unbindTooltip();
      if (k === i) m.bindTooltip(`<b>${esc(stops[k].v.title)}</b><span style="color:${catVar(stops[k].type)}">${catOf(stops[k].type)[0]}</span>`, { permanent: true, direction: "right", offset: [18, 0], className: "mtip" }).openTooltip();
    });
    const g = geoOf(stops[i]);
    if (pan && g) { // 地點放在資料卡上方的可見範圍中間
      const ch = ($("#stopCard") && $("#stopCard").offsetHeight) || 0;
      const pt = S.map.project(g, S.map.getZoom()).add([0, ch / 2]);
      S.map.panTo(S.map.unproject(pt, S.map.getZoom()), { animate: true });
    }
  }
}
async function drawRouteMap(d, noGeocode) {
  const el = $("#routeMap"); if (!el) return;
  try { await loadLeaflet(); } catch (e) { el.innerHTML = `<div class="map-msg">${esc(e.message)}，下面的 Google 地圖連結仍可使用。</div>`; return; }
  if (!$("#routeMap") || S.view !== "map") return;
  const stops = routeStops(d);
  const first = !S.map;
  if (!S.map) {
    el.innerHTML = "";
    S.map = L.map(el, { zoomControl: false, attributionControl: true });
    L.control.zoom && L.control.zoom({ position: "topright" }).addTo(S.map);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(S.map);
    S.layer = L.layerGroup().addTo(S.map);
    // 按地圖空白位置：收起地點名稱的彈出標籤
    S.map.on("click", () => { (S.markers || []).forEach((m) => m && m.unbindTooltip()); });
  }
  S.layer.clearLayers();
  S.markers = [];
  const pts = [];
  estimateMissing(stops);
  stops.forEach((s, i) => {
    const g = geoOf(s);
    const tag = $(`.st-geo[data-i="${i}"]`);
    const k = geoKind(s);
    if (tag) { tag.className = "st-geo " + k; tag.textContent = k === "approx" ? `≈ 地圖上顯示附近位置（${s.link.geo.by}）` : k === "est" ? "≈ 地圖上找不到，暫放在前後兩站之間；按這裡可改名稱" : g ? "" : (s.link.geo && s.link.geo.fail ? "⚠ 地圖上未能定位，按這裡可改用更準確的名稱" : "定位中…"); }
    if (!g) { S.markers.push(null); return; }
    pts.push(g);
    const mk = L.marker(g, { icon: pinIcon(s, i) }).addTo(S.layer);
    mk.on("click", () => { if (S.cardOff) { S.cardOff = false; ls.set("trip.cardOff", ""); } selectStop(d, i, false); });
    S.markers.push(mk);
  });
  const css = getComputedStyle(document.documentElement);
  // 兩站之間寫了交通方式：在路線中間顯示
  const legs = legsOf(d, stops);
  stops.forEach((s, i) => { const lg = legs[i]; if (!lg || !i) return; const a = geoOf(stops[i - 1]), b = geoOf(s); if (!a || !b) return;
    L.marker([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], { interactive: false, keyboard: false, icon: L.divIcon({ className: "", iconSize: null, html: `<div class="legchip">${lg.emoji}${lg.dur ? `<span>${lg.dur >= 60 ? Math.floor(lg.dur / 60) + "h" + (lg.dur % 60 ? lg.dur % 60 : "") : lg.dur + "分"}</span>` : ""}</div>` }) }).addTo(S.layer); });
  if (pts.length > 1) L.polyline(pts, { color: css.getPropertyValue("--purple").trim() || "#72598e", weight: 3, opacity: 0.6, dashArray: "6 9" }).addTo(S.layer);
  // 第一次、或新定位到更多地點時，調整地圖範圍
  if (first || !noGeocode || pts.length !== S.fitN) {
    S.fitN = pts.length;
    if (pts.length) {
      const km = (a, b) => Math.hypot((a[0] - b[0]) * 111, (a[1] - b[1]) * 111 * Math.cos(a[0] * Math.PI / 180));
      const sorted = (k) => pts.map((x) => x[k]).sort((a, b) => a - b);
      const mid = [sorted(0)[pts.length >> 1], sorted(1)[pts.length >> 1]];
      const near = pts.filter((x) => km(x, mid) < 150);
      const ch = ($("#stopCard") && $("#stopCard").offsetHeight) || 0;
      S.map.fitBounds(L.latLngBounds(near.length ? near : pts).pad(0.12), { maxZoom: 15, paddingTopLeft: [20, 50], paddingBottomRight: [20, ch + 20] });
    } else S.map.setView([34.6937, 135.5023], 11);
  }
  selectStop(d, S.mapSel || 0, false);
  if (!noGeocode) geocodeMissing(d);
}

// ---------- 支出表 ----------
// 收集所有消費：行程（目前選擇的路線、方案）＋其他支出
// ---------- 同行者和分帳 ----------
// doc.meta.companions = [{ id, name, me }]；未設定時預設只有自己（Sally）
function companions() {
  const m = S.doc.meta || {};
  if (Array.isArray(m.companions) && m.companions.length) return m.companions;
  const L = [{ id: "me", name: ls.get("trip.myName") || "我", me: true }];
  for (let i = 2; i <= (+m.people || 1); i++) L.push({ id: "p" + i, name: "同行者 " + i }); // 舊資料：共同支出人數
  return L;
}
const meId = () => { const L = companions(); return (L.find((p) => p.me) || L[0]).id; };
const compName = (id, full) => { const p = companions().find((x) => x.id === id); return p ? p.name + (full && p.me ? "（我）" : "") : "?"; };
// 誰付款、買給誰（平均分攤）；舊資料的「共同」= 全部人分攤
function splitOf(c) {
  const ids = companions().map((p) => p.id), me = meId();
  const by = ids.includes(c.by) ? c.by : me;
  let f = Array.isArray(c.for) ? c.for.filter((x) => ids.includes(x)) : c.share === "shared" ? ids : [me];
  if (!f.length) f = [me];
  return { by, for: f };
}
function whoTag(c) {
  const L = companions(); if (L.length < 2 || !c) return "";
  const sp = splitOf(c), me = meId(), out = [];
  if (sp.by !== me) out.push(compName(sp.by) + " 付");
  if (!(sp.for.length === 1 && sp.for[0] === me)) out.push(sp.for.length === L.length ? "👥 全部人" : "給 " + sp.for.map((x) => compName(x)).join("、"));
  return out.join(" · ");
}
function whoFields(c) {
  const L = companions();
  if (L.length < 2) return `<div class="field"><span>誰付款／買給誰</span><small class="hint" style="margin:0">現在只有你一人。在「支出」頁新增同行者後，就可以設定誰付款、買給誰。</small></div>`;
  const sp = splitOf(c || {});
  return `<div class="field"><span>誰付款</span><div class="payseg">${L.map((p) => `<label><input type="radio" name="costBy" value="${esc(p.id)}" ${p.id === sp.by ? "checked" : ""}><span>${esc(p.name)}${p.me ? "（我）" : ""}</span></label>`).join("")}</div></div>
    <div class="field"><span>買給誰<small class="hint" style="margin:0 0 0 6px">可選多人，平均分攤</small></span><div class="payseg">${L.map((p) => `<label><input type="checkbox" name="costFor" value="${esc(p.id)}" ${sp.for.includes(p.id) ? "checked" : ""}><span>${esc(p.name)}${p.me ? "（我）" : ""}</span></label>`).join("")}</div></div>`;
}
// 每人已付、應分擔、差額，以及誰要給誰多少
// 同行者換好現金分給我：該筆現金的港幣價值當作同行者替我付了
function cashHK(x) { if (x.hkd > 0) return x.hkd; const r = cashRate() || (S.doc.meta || {}).rate; return localCur() === "HKD" ? x.amount : r ? x.amount * r : null; }
// 錢包現金由哪些同行者提供
function cashProviders() {
  const me = meId(), ids = companions().map((p) => p.id);
  return new Set(((S.doc.wallet || {}).log || []).filter((x) => x.kind === "cash" && x.by && x.by !== me && ids.includes(x.by)).map((x) => x.by));
}
// 用錢包現金付款：付款人是自己，或是提供現金的同行者（即用他給的現金付）
function fromMyCash(r) { if (r.pay !== "cash") return false; const by = splitOf(r).by; return by === meId() || cashProviders().has(by); }
// 同行者給我的現金，扣除之後用這些現金替他付的部分（那部分已在支出中記為他付款），餘下的當作他替我付了
function cashGifts(rows) {
  const me = meId(), cur = localCur(), out = [];
  const log = ((S.doc.wallet || {}).log || []);
  for (const pid of cashProviders()) {
    const ex = log.filter((x) => x.kind === "cash" && x.by === pid);
    const amt = ex.reduce((a, x) => a + x.amount, 0), hk = ex.reduce((a, x) => a + (cashHK(x) ?? 0), 0);
    const spentLoc = (rows || []).filter((r) => r.pay === "cash" && r.actual != null && r.cur === cur && splitOf(r).by === pid).reduce((a, r) => a + r.actual, 0);
    const used = Math.min(spentLoc, amt), left = hk * (amt ? (amt - used) / amt : 0);
    if (left > 0.005) out.push({ title: `${compName(pid)} 提供的現金 ${money(amt, cur)}${used ? `（扣除替他付的 ${money(used, cur)}）` : ""}`, by: pid, for: [me], hk: left, cash: true });
  }
  return out;
}
function settleOf(rows) {
  const L = companions(), paid = {}, owe = {}, det = {};
  for (const p of L) { paid[p.id] = 0; owe[p.id] = 0; det[p.id] = { paid: [], owe: [] }; }
  const add = (title, h, sp, r) => {
    paid[sp.by] += h; det[sp.by].paid.push({ title, h, r });
    for (const x of sp.for) { owe[x] += h / sp.for.length; det[x].owe.push({ title, h: h / sp.for.length, n: sp.for.length, by: sp.by, r }); }
  };
  for (const r of rows) {
    const h = hkOf(r); if (h == null) continue;
    add(r.title || "（未命名）", h, splitOf(r), r);
  }
  // 換錢只是兌換現金，不計入分帳；分帳只按實際支出（誰付款、買給誰）計算
  const bal = L.map((p) => ({ id: p.id, v: paid[p.id] - owe[p.id] }));
  const give = bal.filter((b) => b.v < -0.5).map((b) => ({ ...b, v: -b.v })).sort((a, b) => b.v - a.v);
  const get = bal.filter((b) => b.v > 0.5).sort((a, b) => b.v - a.v);
  const moves = [];
  for (const g of give) for (const r of get) { if (g.v < 0.5) break; const n = Math.min(g.v, r.v); if (n < 0.5) continue; moves.push({ from: g.id, to: r.id, n }); g.v -= n; r.v -= n; }
  return { L, paid, owe, det, moves };
}
function settleHTML(rows) {
  const L = companions();
  if (L.length < 2) return `<div class="shares"><div class="mine"><span>👤 只有你一人</span><small><button class="linkbtn" data-act="comp-edit">＋ 新增同行者</button>，就可以記錄誰付款、買給誰，並自動分帳。</small></div></div>`;
  const st = settleOf(rows), me = meId();
  return `<div class="settle"><div class="settle-h"><span>${icon("users")} 分帳</span><button class="btn small" data-act="comp-edit">${icon("pencil")}同行者</button></div>
    <table class="stable"><thead><tr><th></th><th>已付</th><th>應分擔</th><th>差額</th></tr></thead><tbody>
    ${L.map((p) => { const b = st.paid[p.id] - st.owe[p.id]; return `<tr class="${p.id === me ? "me" : ""}"><td>${esc(p.name)}${p.me ? "（我）" : ""}</td><td>${money(st.paid[p.id], "HKD")}</td><td>${money(st.owe[p.id], "HKD")}</td><td class="${b > 0.5 ? "pos" : b < -0.5 ? "neg" : ""}">${Math.abs(b) < 0.5 ? "—" : (b > 0 ? "+" : "−") + money(Math.abs(b), "HKD")}</td></tr>`; }).join("")}
    </tbody></table>
    <div class="sdetail">${L.map((p) => { const d = st.det[p.id]; const line = (x, extra) => `<div class="sline"><span>${esc(x.title)}${extra ? `<small>${extra}</small>` : ""}</span><b>${money(x.h, "HKD")}</b></div>`;
      return `<details><summary>${esc(p.name)}${p.me ? "（我）" : ""} 明細<span>付 ${money(st.paid[p.id], "HKD")} · 擔 ${money(st.owe[p.id], "HKD")}</span></summary>
        <div class="sgroup"><h4>已付（${d.paid.length}）</h4>${d.paid.length ? d.paid.map((x) => line(x, x.r && x.r.actual == null && x.r.plan != null ? "預計" : "")).join("") : `<div class="sline none">沒有</div>`}</div>
        <div class="sgroup"><h4>應分擔（${d.owe.length}）</h4>${d.owe.length ? d.owe.map((x) => line(x, [x.n > 1 ? `${x.n} 人分` : "", x.by !== p.id ? compName(x.by) + " 付" : "", x.r && x.r.actual == null && x.r.plan != null ? "預計" : ""].filter(Boolean).join(" · "))).join("") : `<div class="sline none">沒有</div>`}</div></details>`; }).join("")}</div>
    ${st.moves.length ? `<div class="moves">${st.moves.map((m) => `<div>${esc(compName(m.from, true))} → ${esc(compName(m.to, true))}<b>${money(m.n, "HKD")}</b></div>`).join("")}</div>` : `<div class="moves"><div class="even">✓ 已經平數，不用找數</div></div>`}</div>`;
}
let COMPED = null; // 編輯中的同行者
function compRowsHTML() {
  return COMPED.map((p, i) => `<div class="comprow field"><input type="text" name="cn" data-i="${i}" value="${esc(p.name)}" placeholder="名字"><label class="cme"><input type="radio" name="cme" value="${i}" ${p.me ? "checked" : ""}><span>我</span></label>${COMPED.length > 1 ? `<button type="button" class="btn small" data-act="comp-del" data-i="${i}" aria-label="刪除">${icon("trash")}</button>` : ""}</div>`).join("");
}
function compRead() {
  const f = $("#compForm"); if (!f) return;
  f.querySelectorAll("[name=cn]").forEach((x) => { COMPED[+x.dataset.i].name = x.value; });
  const me = f.querySelector("[name=cme]:checked"); COMPED.forEach((p, i) => { p.me = me ? +me.value === i : i === 0; });
}
function openCompEditor() {
  COMPED = companions().map((p) => ({ ...p }));
  const sheet = $("#sheet"); sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>${icon("users")} 同行者</h2><button class="btn ghost" data-act="close">✕</button></div>
    <p class="hint" style="margin:-6px 0 10px">記錄消費時可以選擇誰付款、買給誰，支出頁會自動計算每人要給多少。</p>
    <form id="compForm" onsubmit="return false"><div id="compRows">${compRowsHTML()}</div></form>
    <button class="btn" style="width:100%;margin-top:8px" data-act="comp-add">${icon("plus")}新增同行者</button>
    <div class="sheet-foot"><span class="grow"></span><button class="btn" data-act="close">取消</button><button class="btn primary" data-act="comp-save">儲存</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
}

function costRows() {
  const rows = [];
  const add = (it, d, sub) => {
    const v = V(it); const c = v.cost;
    if (!c || (c.plan == null && c.actual == null)) return;
    const cd = c.dayId === "none" ? null : c.dayId ? S.doc.days.find((x) => x.id === c.dayId) || d : d;
    rows.push({ id: it.id, title: c.title || v.title, type: c.type || v.type || "place", day: cd, sub, plan: c.plan, actual: c.actual, cur: c.cur || localCur(), pay: c.pay, share: c.share, by: c.by, for: c.for, note: c.note, time: c.time != null ? c.time : it.start, bill: c.bill, hkd: c.hkd, key: "i:" + it.id });
  };
  for (const d of S.doc.days) {
    if (isIdeas(d)) continue;
    const list = d.kind === "day" ? seq(d).map((x) => x.item) : d.items;
    for (const it of list) { add(it, d, false); for (const ch of it.children || []) add(ch, d, true); }
  }
  for (const x of S.doc.shopping || []) {
    if (!x.done || (x.plan == null && x.actual == null)) continue;
    rows.push({ id: x.id, shop: true, title: x.name + (x.qty > 1 ? ` ×${x.qty}` : ""), type: "shop", day: null, plan: x.plan, actual: x.actual, cur: x.cur || localCur(), pay: x.pay, share: x.share, by: x.by, for: x.for, note: x.where, bill: x.bill, hkd: x.hkd, key: "s:" + x.id });
  }
  for (const e of S.doc.expenses || []) {
    rows.push({ id: e.id, extra: true, title: e.title, type: e.type || "shop", day: S.doc.days.find((x) => x.id === e.dayId) || null, plan: e.plan, actual: e.actual, cur: e.cur || localCur(), pay: e.pay, share: e.share, by: e.by, for: e.for, note: e.note, time: e.time, bill: e.bill || e.receipt, hkd: e.hkd, key: "e:" + e.id });
  }
  return rows;
}
// ---- 單據：把不同項目歸類成同一張單（只影響顯示，計算仍按每項） ----
// doc.bills = [{ id, title, dayId }]；項目用 bill 欄位連到單據（行程消費：cost.bill；購物清單：bill；其他支出：bill）
function billMap(rows) {
  const m = new Map();
  for (const b of S.doc.bills || []) m.set(b.id, { ...b, firstDay: null });
  for (const r of rows) {
    if (!r.bill) continue;
    if (!m.has(r.bill)) { // 掃描收據時分開記的商品：當作同一張單
      const e = (S.doc.expenses || []).find((x) => x.receipt === r.bill);
      m.set(r.bill, { id: r.bill, title: (e && (e.note || "").split(" · ")[0]) || "收據購物", firstDay: null, virtual: true });
    }
    const b = m.get(r.bill); if (!b.firstDay && r.day) b.firstDay = r.day;
  }
  return m;
}
function setRowBill(doc, key, billId) {
  const [k, id] = [key.slice(0, 1), key.slice(2)];
  const apply = (o) => { if (billId) o.bill = billId; else delete o.bill; };
  if (k === "i") { const f = findItem(id); if (f && V(f.item).cost) apply(V(f.item).cost); }
  if (k === "s") { const x = (doc.shopping || []).find((y) => y.id === id); if (x) apply(x); }
  if (k === "e") { const x = (doc.expenses || []).find((y) => y.id === id); if (x) { apply(x); if (!billId) delete x.receipt; else if (x.receipt && x.receipt !== billId) delete x.receipt; } }
}
function openBill(id) {
  const rows = costRows(), bills = billMap(rows), b = bills.get(id); if (!b) return;
  const mem = rows.filter((r) => r.bill === id);
  const sheet = $("#sheet"); sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>🧾 單據</h2><button class="btn ghost" data-act="close">✕</button></div>
    <form id="billForm" onsubmit="return false">
      <div class="grid2"><label class="field"><span>單據名稱</span><input type="text" name="title" value="${esc(b.title)}" placeholder="例如：松本清"></label>
      <label class="field"><span>日期</span><select name="dayId"><option value="__auto" ${b.dayId === undefined ? "selected" : ""}>跟項目</option><option value="" ${b.dayId === "" ? "selected" : ""}>全程／其他</option>${S.doc.days.filter((d) => d.kind === "day").map((d) => `<option value="${esc(d.id)}" ${d.id === b.dayId ? "selected" : ""}>${esc(d.label)} ${esc(d.sub || "")}</option>`).join("")}</select></label></div>
      <div class="field"><span>項目（${mem.length}）· 合計 ${money(sumHK(mem, "eff").s, "HKD")}</span><div class="rclist">${mem.map((r) => `<div class="sline"><button type="button" class="bl" data-act="${r.shop ? "shop-edit" : r.extra ? "expense-edit" : "cost-edit"}" data-id="${esc(r.id)}">${esc(r.title || "（未命名）")}<small>${catOf(r.type)[0]}${whoTag(r) ? " · " + esc(whoTag(r)) : ""}</small></button><b>${money(effOf(r), r.cur)}</b><button type="button" class="btn small" data-act="bill-remove" data-id="${esc(r.key)}" data-bill="${esc(id)}" aria-label="移出單據">✕</button></div>`).join("")}</div>
      <small class="hint">每項的分類、付款人和買給誰不變，分帳仍按每項計算。</small></div>
    </form>
    <div class="sheet-foot"><button class="btn danger" data-act="bill-split" data-id="${esc(id)}">拆散單據</button><span class="grow"></span><button class="btn" data-act="close">取消</button><button class="btn primary" data-act="bill-save" data-id="${esc(id)}">儲存</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
}
// 每項的金額：有實際數就用實際數，否則用預計
const effOf = (r) => r.actual != null ? r.actual : r.plan;
// 港幣是否已確認：港幣支出、已和月結單配對、或用現金／IC卡付而且有自己填的匯率；只有預計金額的都算未確認
function hkConfirmed(r) {
  if (r.actual == null) return false;
  if (r.cur === "HKD" || r.hkd != null) return true;
  if (r.pay === "cash") return !!cashRate();
  if (r.pay === "ic") return !!(icRate() || cashRate());
  return false;
}
// 港幣金額：已和月結單配對的用月結單上的實際港幣，否則按匯率換算
const hkOf = (r) => r.hkd != null && r.actual != null ? r.hkd : toHKD(effOf(r), r.cur, r.pay);
function sumHK(rows, key) {
  let s = 0, missing = 0;
  for (const r of rows) { const n = key === "eff" ? effOf(r) : r[key]; if (n == null) continue; const h = (key === "eff" || key === "actual") && r.hkd != null && r.actual != null ? r.hkd : toHKD(n, r.cur, r.pay); if (h == null) missing++; else s += h; }
  return { s, missing };
}
function sumLocal(rows, key) {
  const cur = localCur();
  let s = 0;
  for (const r of rows) { const n = key === "eff" ? effOf(r) : r[key]; if (n == null) continue; if (r.cur === cur) s += n; else if (r.cur === "HKD" && S.doc.meta.rate) s += n / S.doc.meta.rate; }
  return s;
}
function moneyCell(n, cur, pay) {
  if (n == null) return `<span class="none">—</span>`;
  const hk = cur !== "HKD" ? toHKD(n, cur, pay) : null;
  return `<span>${money(n, cur)}</span>${hk != null ? `<span class="hk">≈${money(hk, "HKD")}</span>` : ""}`;
}
// ---------- 錢包：現金餘額、IC 卡餘額、信用卡 ----------
// doc.wallet = { cashRate, log: [{ id, kind: "cash" | "ic", amount, from: "cash" | "card", note, t }] }
function walletState(rows) {
  const w = S.doc.wallet || {}, log = w.log || [], cur = localCur();
  const loc = (n, c) => c === cur ? n : null; // 只計當地貨幣
  let cashIn = 0, icIn = 0, icFromCash = 0, icFromCard = 0;
  for (const x of log) {
    if (x.kind === "cash") cashIn += x.amount || 0;
    if (x.kind === "ic") { icIn += x.amount || 0; if (x.from === "card") icFromCard += x.amount || 0; else icFromCash += x.amount || 0; }
  }
  let cashOut = 0, icOut = 0, cardOut = 0; const icRows = [], icPlan = [], cashRows = [];
  const me = meId();
  for (const r of rows) {
    // 只計自己付款的；現金另外包括用同行者提供的現金付的
    if (!(splitOf(r).by === me || fromMyCash(r))) continue;
    if (r.pay === "ic" && r.actual == null && r.plan != null) icPlan.push(r);
    if (r.pay === "ic" && r.actual != null && r.cur !== cur) icPlan.push(r);
    const n = loc(r.actual, r.cur); if (n == null) continue; // 只計實際已付的金額
    if (r.pay === "cash") { cashOut += n; cashRows.push(r); } else if (r.pay === "ic") { icOut += n; icRows.push(r); } else if (r.pay === "card") cardOut += n;
  }
  return { cur, log, cashIn, cashOut, icIn, icOut, icFromCash, icFromCard, cardOut, icRows, icPlan, cashRows,
    cash: cashIn - cashOut - icFromCash, ic: icIn - icOut, card: cardOut + icFromCard };
}
function walletHTML(rows) {
  const st = walletState(rows), cur = st.cur, cr = cashRate();
  const hk = (n, pay) => cur !== "HKD" && toHKD(n, cur, pay) != null ? `<small>≈ ${money(toHKD(n, cur, pay), "HKD")}</small>` : "";
  return `<div class="mcard wallet"><h3>${icon("wallet")} 錢包</h3>
    <div class="wgrid">
      <div class="wbox ${st.cash < 0 ? "neg" : ""}"><div class="wk">💴 現金餘額</div><div class="wv">${money(st.cash, cur)}</div>${hk(st.cash, "cash")}
        <div class="wd">換錢 ${money(st.cashIn, cur)}<br>− 現金支出 ${money(st.cashOut, cur)}${st.icFromCash ? `<br>− IC卡增值 ${money(st.icFromCash, cur)}` : ""}</div>
        ${st.cashRows.length ? `<details class="icdet"><summary>現金明細（${st.cashRows.length}）</summary>${st.cashRows.map((r) => { const b = splitOf(r).by; return `<div class="sline"><span>${esc(r.title || "（未命名）")}<small>${r.day ? esc(r.day.label) : "全程"}${r.time != null ? " · " + fmt(r.time) : ""}${b !== meId() ? " · " + esc(compName(b)) + " 付" : ""}</small></span><b>${money(r.actual, cur)}</b></div>`; }).join("")}</details>` : ""}
        <button class="btn small" data-act="wallet-add" data-id="cash">${icon("plus")}換錢／加現金</button></div>
      <div class="wbox ${st.ic < 0 ? "neg" : ""}"><div class="wk">🚃 IC卡餘額</div><div class="wv">${money(st.ic, cur)}</div>${hk(st.ic, "ic")}
        <div class="wd">增值 ${money(st.icIn, cur)}<br>− IC卡支出 ${money(st.icOut, cur)}</div>
        ${cur !== "HKD" ? `<div class="wd">${icRate() ? `IC卡匯率：1 ${esc(cur)} = ${icRate().toFixed(4)} HKD<br><small>按增值時實際付的港幣計算</small>` : `<small>在增值紀錄填上實際付的港幣，就會用來計算 IC卡支出的港幣</small>`}</div>` : ""}
        ${st.icRows.length || st.icPlan.length ? `<details class="icdet"><summary>IC卡明細（${st.icRows.length}）</summary>${st.icRows.map((r) => `<div class="sline"><span>${esc(r.title || "（未命名）")}<small>${r.day ? esc(r.day.label) : "全程"}${r.time != null ? " · " + fmt(r.time) : ""}</small></span><b>${money(r.actual, cur)}</b></div>`).join("")}${st.icPlan.length ? `<p class="hint" style="margin:6px 0 0">⚠ 未計入：${st.icPlan.map((r) => esc(r.title || "（未命名）") + (r.actual == null ? "（只有預計）" : "（不是" + esc(CUR_NAME[cur] || cur) + "）")).join("、")}</p>` : ""}</details>` : ""}
        <button class="btn small" data-act="wallet-add" data-id="ic">${icon("plus")}增值</button></div>
    </div>
    <div class="wcard">💳 信用卡已簽 <b>${money(st.card, cur)}</b>${hk(st.card, "card")}${st.icFromCard ? `<span class="hint">（包括 IC卡增值 ${money(st.icFromCard, cur)}）</span>` : ""}</div>
    ${cur !== "HKD" ? `<div class="wrate">${icon("swap")}<span>現金匯率：${cr ? `1 ${cur} = <b>${cr.toFixed(4)}</b> HKD（固定）` : `未設定（使用市場匯率）`}</span><button class="btn small" data-act="cash-rate">${icon("pencil")}${cr ? "修改" : "設定"}</button></div>` : ""}
    ${st.log.length ? `<details class="wlog"><summary>換錢及增值紀錄（${st.log.length}）</summary>${st.log.slice().reverse().map((x) => `<div class="wrow"><button class="wedit" data-act="wallet-edit" data-id="${esc(x.id)}" aria-label="編輯"><span>${x.kind === "cash" ? "💴 換錢" + (x.by && x.by !== meId() ? ` · ${esc(compName(x.by))} 提供` : "") : `🚃 IC卡增值 · ${x.from === "card" ? "💳 信用卡" : "💴 現金"}`}${x.note ? ` · ${esc(x.note)}` : ""}<small>${new Date(x.t).toLocaleDateString("zh-HK")}${x.hkd ? " · 付了 " + money(x.hkd, "HKD") : ""}</small></span><b>${money(x.amount, cur)}</b>${icon("pencil")}</button><button class="btn small" data-act="wallet-del" data-id="${esc(x.id)}" aria-label="刪除">${icon("trash")}</button></div>`).join("")}</details>` : ""}
    <p class="hint" style="margin:8px 0 0">餘額按「實際」金額和付款方式計算：只計你付款的支出；用現金付款時，付款人是提供現金的同行者也會從你的現金扣除。IC卡增值是轉帳，不計入支出總額。</p></div>`;
}
function openWalletAdd(kind, wid) {
  const cur = localCur();
  const x = wid ? ((S.doc.wallet || {}).log || []).find((e) => e.id === wid) : null;
  if (wid && !x) return;
  if (x) kind = x.kind;
  const e = x || { amount: "", note: "", from: "cash", by: meId() };
  const sheet = $("#sheet");
  sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>${kind === "cash" ? (x ? "💴 編輯換錢紀錄" : "💴 換錢／加現金") : (x ? "🚃 編輯增值紀錄" : "🚃 IC卡增值")}</h2><button class="btn ghost" data-act="close">✕</button></div>
    <form id="walletForm" onsubmit="return false">
      <label class="field"><span>${kind === "cash" ? "換到的現金" : "增值金額"}（${esc(CUR_NAME[cur] || cur)}）</span><input type="text" inputmode="decimal" name="amount" value="${e.amount ?? ""}" placeholder="例如：${kind === "cash" ? "50000" : "3000"}"></label>
      ${kind === "cash" && companions().length > 1 ? `<div class="field"><span>現金由誰提供</span><div class="payseg">${companions().map((p) => `<label><input type="radio" name="by" value="${esc(p.id)}" ${p.id === (e.by || meId()) ? "checked" : ""}><span>${esc(p.name)}${p.me ? "（我）" : ""}</span></label>`).join("")}</div><small class="hint" style="margin:4px 0 0">同行者換好現金分給你：現金計入你的錢包，用來付款時會從你的現金扣除。換錢本身不計入分帳，分帳只按實際支出計算。</small></div>` : ""}
      ${kind === "ic" ? `<div class="field"><span>用甚麼增值</span><div class="payseg"><label><input type="radio" name="from" value="cash" ${e.from !== "card" ? "checked" : ""}><span>💴 現金</span></label><label><input type="radio" name="from" value="card" ${e.from === "card" ? "checked" : ""}><span>💳 信用卡</span></label></div></div>` : ""}
      ${kind === "cash" && cur !== "HKD" ? `<label class="field"><span>付了多少港幣（可留空，填了會用來計算現金匯率）</span><input type="text" inputmode="decimal" name="hkd" value="${e.hkd ?? ""}" placeholder="例如：2520"></label>` : ""}
      ${kind === "ic" && cur !== "HKD" ? `<label class="field"><span>實際付了多少港幣（可留空）<small class="hint" style="display:block;margin:0">填了會計算 IC 卡匯率，用 IC 卡付的行程支出會按這個匯率換算港幣</small></span><input type="text" inputmode="decimal" name="hkd" value="${e.hkd ?? e.hkdCard ?? ""}" placeholder="例如：150"></label>` : ""}
      <label class="field"><span>備註</span><input type="text" name="note" value="${esc(e.note || "")}" placeholder="${kind === "cash" ? "例如：找換店" : "例如：ICOCA"}"></label>
    </form>
    <div class="sheet-foot">${x ? `<button class="btn danger" data-act="wallet-del" data-id="${esc(x.id)}">刪除</button>` : ""}<span class="grow"></span><button class="btn" data-act="close">取消</button><button class="btn primary" data-act="wallet-save" data-id="${kind}" ${x ? `data-wid="${esc(x.id)}"` : ""}>${x ? "儲存" : "加入"}</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
  if (!x) setTimeout(() => { const i = $("#walletForm [name=amount]"); if (i) i.focus(); }, 80);
}
function openCashRate() {
  const cur = localCur(), w = S.doc.wallet || {};
  const sheet = $("#sheet");
  sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>現金匯率（固定）</h2><button class="btn ghost" data-act="close">✕</button></div>
    <p class="hint">輸入你換錢時的實際匯率。用現金和 IC 卡付款的支出會用這個匯率換算港幣；信用卡等仍用市場匯率。</p>
    <form id="rateForm" onsubmit="return false">
      <label class="field"><span>1 ${esc(cur)} = 多少港幣</span><input type="text" inputmode="decimal" name="rate" value="${w.cashRate ?? ""}" placeholder="${S.doc.meta.rate ? S.doc.meta.rate.toFixed(4) : "例如：0.0505"}"></label>
      <div class="grid2"><label class="field"><span>或：付了港幣</span><input type="text" inputmode="decimal" name="hk" placeholder="2520"></label><label class="field"><span>換到 ${esc(cur)}</span><input type="text" inputmode="decimal" name="lc" placeholder="50000"></label></div>
      <small class="hint">填了右邊兩格會自動計算匯率。</small>
    </form>
    <div class="sheet-foot">${w.cashRate ? `<button class="btn danger" data-act="cash-rate-clear">不固定</button>` : ""}<span class="grow"></span><button class="btn" data-act="close">取消</button><button class="btn primary" data-act="cash-rate-save">儲存</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
}
function moneyHTML() {
  const m = S.doc.meta || {};
  const cur = localCur();
  const rows = costRows();
  const tot = sumHK(rows, "eff"), act = sumHK(rows, "actual");
  const planOnly = rows.filter((r) => r.actual == null && r.plan != null);
  const po = sumHK(planOnly, "plan");
  let html = `<div class="money" style="padding-top:14px">`;
  // 總計：只顯示支出總額
  html += `<div class="mcard total"><div class="tk">支出總額</div><div class="tv">${money(tot.s, "HKD")}</div>
    ${cur !== "HKD" ? `<div class="tl">${money(sumLocal(rows, "eff"), cur)}</div>` : ""}
    <div class="tsplit"><span>已付 ${money(act.s, "HKD")}</span><span>預計中 ${money(po.s, "HKD")}</span><span>${rows.length} 項</span></div>
    ${(() => { const st = settleOf(rows), me = meId(); return companions().length > 1 ? `<div class="shares"><div class="mine"><span>我應分擔</span><b>${money(st.owe[me], "HKD")}</b><small>已付 ${money(st.paid[me], "HKD")}</small></div></div>` : ""; })()}
    ${tot.missing ? `<p class="hint" style="margin:8px 0 0">⚠ 有 ${tot.missing} 筆使用其他貨幣、未能換算，未計入合計。</p>` : ""}</div>`;
  // 整個行程預算（手動設定）
  const b = m.budget;
  const bHK = b && b.amount ? toHKD(b.amount, b.cur || "HKD") : null;
  if (bHK != null) {
    const pct = Math.min(100, (tot.s / bHK) * 100), left = bHK - tot.s;
    html += `<div class="mcard budget"><h3>${icon("wallet")} 行程預算<span class="right"><button class="btn small" data-act="budget-edit">${icon("pencil")}修改</button></span></h3>
      <div class="bnum"><b>${money(b.amount, b.cur || "HKD")}</b>${(b.cur || "HKD") !== "HKD" ? `<span class="hint">≈ ${money(bHK, "HKD")}</span>` : ""}</div>
      <div class="bbar"><i class="a ${tot.s > bHK ? "over" : ""}" style="width:${pct}%"></i></div>
      <div class="blegend"><span><i class="a"></i>已用 ${money(tot.s, "HKD")}（${Math.round((tot.s / bHK) * 100)}%）</span></div>
      <div class="bleft ${left < 0 ? "over" : ""}">${left < 0 ? `已超出預算 ${money(-left, "HKD")}` : `尚餘 ${money(left, "HKD")}`}</div></div>`;
  } else {
    html += `<div class="mcard budget empty-b"><h3>${icon("wallet")} 行程預算</h3><p class="hint" style="margin:0 0 10px">設定整個行程的總預算，就可以看到已用多少、還剩多少。</p><button class="btn primary" data-act="budget-edit">${icon("plus")}設定預算</button></div>`;
  }
  html += `<div class="mcard">${settleHTML(rows)}</div>`;
  html += walletHTML(rows);
  // 市場匯率
  html += `<div class="mcard"><div class="rate">${icon("swap")}
    ${cur === "HKD" ? `<span>旅程貨幣為港幣，不需要換算。</span>` : m.rate ? `<span>市場匯率 1 ${cur} = <b>${m.rate.toFixed(4)}</b> HKD</span><span class="muted">（${m.rateManual ? "手動輸入" : "自動"} · ${m.rateDate ? new Date(m.rateDate).toLocaleDateString("zh-HK") : ""}）</span>` : `<span>未取得 ${CUR_NAME[cur] || cur} 匯率</span>`}
    ${cur !== "HKD" ? `<button class="btn small" data-act="rate-refresh">${icon("refresh")}更新</button>` : ""}</div></div>`;
  if (!rows.length) {
    html += `<div class="empty">還沒有消費紀錄。<br>在行程的「編輯 → 消費」輸入預計和實際金額，<br>或按下方「＋ 新增支出」加入其他支出（例如交通卡、手信）。</div>`;
    return html + `<button class="btn" style="width:100%" data-act="expense-new">${icon("plus")} 新增其他支出（交通卡、手信等）</button></div>`;
  }
  // 類別：可切換「全部」、「按人比較」或某一位同行者（按應分擔金額計）
  {
    const cv = S.catView || "all", Lc = companions(), vp = Lc.find((p) => p.id === cv);
    const by = {}; // type -> { all, [pid]: share }
    for (const r of rows) {
      const h = hkOf(r); if (h == null) continue;
      const o = by[r.type] || (by[r.type] = { all: 0 }); o.all += h;
      const sp = splitOf(r); for (const x of sp.for) o[x] = (o[x] || 0) + h / sp.for.length;
    }
    const key = vp ? vp.id : "all";
    const ents = Object.entries(by).map(([t, o]) => [t, o[key] || 0, o]).filter(([, x]) => x > 0.005).sort((a, b) => b[1] - a[1]);
    const total = ents.reduce((a, [, x]) => a + x, 0), maxT = Math.max(1, ...ents.map(([, x]) => x));
    const pct = (x, t) => t ? Math.round((x / t) * 1000) / 10 + "%" : "0%";
    html += `<div class="mcard"><h3>${icon("sliders")} 分類<span class="right">${money(total, "HKD")}</span></h3>
      ${Lc.length > 1 ? `<div class="catview">${[["all", "全部"], ["cmp", "按人比較"], ...Lc.map((p) => [p.id, p.name + (p.me ? "（我）" : "")])].map(([k, t]) => `<button class="${cv === k || (k === "all" && !vp && cv !== "cmp") ? "on" : ""}" data-act="cat-view" data-id="${esc(k)}">${esc(t)}</button>`).join("")}</div>` : ""}`;
    if (cv === "cmp" && Lc.length > 1) {
      const all = Object.entries(by).sort((a, b) => b[1].all - a[1].all);
      html += `<div class="cmpwrap"><table class="cmptable"><thead><tr><th>分類</th>${Lc.map((p) => `<th>${esc(p.name)}</th>`).join("")}</tr></thead><tbody>
        ${all.map(([t, o]) => `<tr><td style="--c:${catVar(t)}"><i></i>${catOf(t)[0]}<small>${money(o.all, "HKD")}</small></td>${Lc.map((p) => `<td>${o[p.id] ? `${money(o[p.id], "HKD")}<small>${pct(o[p.id], o.all)}</small>` : `<span class="none">—</span>`}</td>`).join("")}</tr>`).join("")}
        <tr class="tot"><td>合計<small>${money(all.reduce((a, [, o]) => a + o.all, 0), "HKD")}</small></td>${Lc.map((p) => { const v = all.reduce((a, [, o]) => a + (o[p.id] || 0), 0), T = all.reduce((a, [, o]) => a + o.all, 0); return `<td>${money(v, "HKD")}<small>${pct(v, T)}</small></td>`; }).join("")}</tr>
        </tbody></table></div><p class="hint" style="margin:6px 0 0">每格是該人應分擔的金額，百分比是佔該分類總額的比例。</p>`;
    } else if (!ents.length) html += `<div class="hint">沒有支出</div>`;
    else html += `<div class="bars">${ents.map(([t, x]) => `<div class="bar" style="--c:${catVar(t)}"><span class="lbl">${icon(catOf(t)[1])}${catOf(t)[0]}</span><span class="tr"><i style="width:${(x / maxT) * 100}%"></i></span><span class="amt">${money(x, "HKD")}<small>${pct(x, total)}</small></span></div>`).join("")}</div>
      ${vp ? `<p class="hint" style="margin:6px 0 0">${esc(vp.name)} 應分擔的金額，百分比是佔他總開銷的比例。</p>` : ""}`;
    html += `</div>`;
  }
  // 交易紀錄篩選：分類、付款方式、付款人、買給誰（放在分類下面、交易明細上面）
  const mf = S.mf || (S.mf = { type: "", pay: "", by: "", for: "", hk: "" });
  const L2 = companions(), multi = L2.length > 1;
  const fr = rows.filter((r) => { const sp = splitOf(r); return (!mf.hk || (mf.hk === "no") !== hkConfirmed(r)) && (!mf.type || r.type === mf.type) && (!mf.pay || (r.pay || "other") === mf.pay) && (!mf.by || sp.by === mf.by) && (!mf.for || sp.for.includes(mf.for)); });
  const on = mf.type || mf.pay || mf.by || mf.for || mf.hk;
  const nUnconf = rows.filter((r) => !hkConfirmed(r)).length;
  const types = [...new Set(rows.map((r) => r.type))];
  html += `<div class="mcard mfilter"><h3>${icon("sliders")} 交易紀錄<span class="right">${on ? `<button class="btn small" data-act="mf-clear">清除篩選</button>` : ""}</span></h3>
    <div class="mfrow"><label><span>港幣</span><select data-mf="hk"><option value="">全部</option><option value="no" ${mf.hk === "no" ? "selected" : ""}>未確認（${nUnconf}）</option><option value="yes" ${mf.hk === "yes" ? "selected" : ""}>已確認</option></select></label><label><span>分類</span><select data-mf="type"><option value="">全部</option>${types.map((k) => `<option value="${esc(k)}" ${mf.type === k ? "selected" : ""}>${catOf(k)[0]}</option>`).join("")}</select></label><label><span>付款方式</span><select data-mf="pay"><option value="">全部</option>${Object.entries(PAY).map(([k, [t, e]]) => `<option value="${k}" ${mf.pay === k ? "selected" : ""}>${e} ${t}</option>`).join("")}</select></label>
    ${multi ? `<label><span>付款人</span><select data-mf="by"><option value="">全部</option>${L2.map((p) => `<option value="${esc(p.id)}" ${mf.by === p.id ? "selected" : ""}>${esc(p.name)}${p.me ? "（我）" : ""}</option>`).join("")}</select></label>
    <label><span>買給誰</span><select data-mf="for"><option value="">全部</option>${L2.map((p) => `<option value="${esc(p.id)}" ${mf.for === p.id ? "selected" : ""}>${esc(p.name)}${p.me ? "（我）" : ""}</option>`).join("")}</select></label>` : ""}</div>
    ${on ? `<div class="mfsum">符合 <b>${fr.length}</b> 項 · 合計 <b>${money(sumHK(fr, "eff").s, "HKD")}</b>${mf.for ? `<small>（${esc(compName(mf.for))} 應分擔 ${money(fr.reduce((a, r) => { const h = toHKD(effOf(r), r.cur, r.pay); const sp = splitOf(r); return a + (h == null ? 0 : h / sp.for.length); }, 0), "HKD")}）</small>` : ""}</div>` : ""}</div>`;
  // 每天（同一張單的項目合在一起顯示總額；計算仍按每項明細）
  const pick = S.billPick;
  const bills = billMap(rows);
  const rowDay = (r) => { const b = r.bill && bills.get(r.bill); if (b && b.dayId !== undefined) return b.dayId ? S.doc.days.find((x) => x.id === b.dayId) || null : null; if (b) return b.firstDay; return r.day; };
  if (pick) html += `<p class="hint billhint">${icon("check")} 勾選要合併的支出或已有的單據，然後按上方的「合併」。單據內取消勾選的商品，會被移出單據。</p>`;
  const groups = [];
  for (const d of S.doc.days.filter((x) => !isIdeas(x))) { const g = fr.filter((r) => rowDay(r) === d); if (g.length) groups.push([d.label + (d.kind === "day" && d.sub ? " · " + d.sub : ""), g]); }
  if (on && !fr.length) html += `<div class="empty">沒有符合篩選的交易</div>`;
  const noDay = fr.filter((r) => !rowDay(r)); if (noDay.length) groups.push(["全程／其他", noDay]);
  const rowHTML = (r, inBill) => {
    const act = pick ? "bill-pick" : r.shop ? "shop-edit" : r.extra ? "expense-edit" : "cost-edit", id = pick ? r.key : r.id;
    return `<tr class="${inBill ? "inbill" : ""} ${pick && pick.has(r.key) ? "picked" : ""}"><td><button class="t" data-act="${act}" data-id="${esc(id)}">${pick ? `<i class="pk">${pick.has(r.key) ? "✓" : ""}</i>` : ""}${r.sub ? "↳ " : ""}${esc(r.title || "（未命名）")}<small>${r.time != null ? fmt(r.time) + " · " : ""}${catOf(r.type)[0]}${whoTag(r) ? " · " + esc(whoTag(r)) : ""}${r.pay && PAY[r.pay] ? " · " + payLabel(r.pay) : ""}${r.shop ? " · 購物清單" : r.extra ? " · 其他支出" : ""}</small></button></td>
      <td>${r.hkd != null && r.actual != null && r.cur !== "HKD" ? `<span>${money(r.actual, r.cur)}</span><span class="hk stm" title="月結單實際港幣">✓ ${money(r.hkd, "HKD")}</span>`
        : hkConfirmed(r) && r.cur !== "HKD" && hkOf(r) != null ? `<span>${money(r.actual, r.cur)}</span><span class="hk conf" title="按${r.pay === "ic" && icRate() ? "IC卡增值" : "換錢"}時實際付的港幣計算">${money(hkOf(r), "HKD")}</span>`
        : moneyCell(effOf(r), r.cur, r.pay)}${r.actual == null ? `<span class="plantag">預計</span>` : ""}</td></tr>`;
  };
  for (const [label, g] of groups) {
    const done = new Set(); let body = "";
    for (const r of g) {
      const b = r.bill && bills.get(r.bill);
      if (!b) { body += rowHTML(r, false); continue; }
      if (done.has(b.id)) continue; done.add(b.id);
      const mem = g.filter((x) => x.bill === b.id), open = S.billOpen && S.billOpen.has(b.id);
      if (pick) {
        // 選擇模式：勾選單據＝選取單內全部商品；取消勾選某件商品＝把它移出單據
        const n = mem.filter((x) => pick.has(x.key)).length, st = n === mem.length ? "✓" : n ? "–" : "";
        body += `<tr class="billrow open ${n ? "picked" : ""}"><td><div class="bline"><button class="t" data-act="bill-pick-all" data-id="${esc(b.id)}"><i class="pk ${n && n < mem.length ? "part" : ""}">${st}</i>${esc(b.title)}<span class="bn">${mem.length} 項${n && n < mem.length ? ` · 已選 ${n}` : ""}</span></button></div></td><td></td></tr>`;
        body += mem.map((x) => rowHTML(x, true)).join("");
        continue;
      }
      const local = mem.every((x) => x.cur === mem[0].cur) ? mem.reduce((a, x) => a + (effOf(x) || 0), 0) : null;
      body += `<tr class="billrow ${open ? "open" : ""}"><td><div class="bline"><button class="t" data-act="bill-toggle" data-id="${esc(b.id)}"><span class="bico">${icon("down")}</span>${esc(b.title)}<span class="bn">${mem.length} 項${mem.some((x) => x.actual == null) ? " · 含預計" : ""}</span></button><button class="bedit" data-act="bill-open" data-id="${esc(b.id)}" aria-label="編輯單據">${icon("pencil")}</button></div></td>
        <td>${local != null ? `<span>${money(local, mem[0].cur)}</span><span class="hk">${mem.every(hkConfirmed) ? "" : "≈"}${money(sumHK(mem, "eff").s, "HKD")}</span>` : `<span>${money(sumHK(mem, "eff").s, "HKD")}</span>`}</td></tr>`;
      if (open) body += mem.map((x) => rowHTML(x, true)).join("");
    }
    html += `<div class="mcard"><h3>${icon("calendar")} ${esc(label)}<span class="right">${money(sumHK(g, "eff").s, "HKD")}</span></h3>
      <table class="mtable"><thead><tr><th>項目</th><th>金額</th></tr></thead><tbody>${body}</tbody></table></div>`;
  }
  return html + `<button class="btn" style="width:100%" data-act="expense-new">${icon("plus")} 新增其他支出（交通卡、手信等）</button></div>`;
}

// ---------- 快速記錄消費（不用進入整理模式） ----------
function openCostEditor(id) {
  const f = findItem(id); if (!f) return;
  const v = V(f.item);
  const curs = [...new Set([localCur(), "HKD", v.cost && v.cost.cur].filter(Boolean))];
  const c0 = v.cost || {}, type = c0.type || v.type || "place", dayId = c0.dayId || f.day.id;
  const sheet = $("#sheet");
  sheet.className = "sheet";
  // 和「其他支出」相同的介面；項目名稱、分類、日期只屬於這筆支出，不會改行程本身
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>${v.cost ? "編輯支出" : "記錄消費"}</h2><button class="btn ghost" data-act="close">✕</button></div>
    <form id="costForm" onsubmit="return false">
      <p class="hint" style="margin:-6px 0 10px">${icon("pin")} 屬於行程：<b style="color:var(--ink)">${esc(v.title)}</b>${f.item.variants.length > 1 ? `（方案 ${planLetter(f.item.active || 0)}）` : ""}</p>
      <label class="field"><span>項目</span><input type="text" name="title" value="${esc(c0.title || v.title || "")}"></label>
      <div class="grid2"><label class="field"><span>分類</span><select name="type">${Object.entries(CATS).filter(([k]) => k !== "info").map(([k, c]) => `<option value="${k}" ${k === type ? "selected" : ""}>${c[0]}</option>`).join("")}</select></label>
      <label class="field"><span>日期</span><select name="dayId"><option value="">全程／其他</option>${S.doc.days.filter((d) => d.kind === "day").map((d) => `<option value="${esc(d.id)}" ${d.id === dayId ? "selected" : ""}>${esc(d.label)} ${esc(d.sub || "")}</option>`).join("")}</select></label></div>
      ${costFields(v.cost, curs)}
      <label class="field"><span>備註</span><input type="text" name="note" value="${esc((v.cost && v.cost.note) || "")}"></label>
    </form>
    <div class="sheet-foot">${v.cost ? `<button class="btn danger" data-act="cost-clear" data-id="${esc(id)}">刪除</button>` : ""}<span class="grow"></span>
      <button class="btn" data-act="edit" data-id="${esc(id)}">完整編輯</button>
      <button class="btn" data-act="close">取消</button><button class="btn primary" data-act="cost-save" data-id="${esc(id)}">儲存</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
  updateCostPreview();
}


// ---------- 掃描收據 ----------
// 兩個方法：1. 網站內置 AI（Cloudflare Workers AI，免費額度）；2. 複製提示到其他 AI App，再貼上結果
const RECEIPT_PROMPT = `你是日本購物收據的讀取助手。請仔細閱讀這張收據相片，只回覆一個 JSON（不要其他文字、不要 markdown），格式如下：
{"store":"店名（看不到就留空）","date":"YYYY-MM-DD","time":"HH:MM","currency":"JPY","pay":"cash|ic|card|other","taxFree":true,"total":0,"discount":0,"items":[{"name":"繁體中文商品名稱（翻譯，盡量寫出品牌和規格）","orig":"收據上的原文","qty":1,"price":0,"amount":0}]}
規則：
- 每件商品一行；qty 是數量，price 是折扣後的單價，amount 是該行折扣後的小計（= price × qty）。
- 收據上的「値引」是折扣，要用折扣後的金額；「本体」是原價。
- total 是最後實際支付的總額；discount 是總折扣（沒有就 0）。
- pay：現金／お預り＝cash；交通系IC（ICOCA、Suica 等）＝ic；VISA、MASTER、JCB、クレジット＝card；其他＝other。
- 日期的「26/10/25」代表 2026-10-25。
- 數字只寫阿拉伯數字，不要逗號和貨幣符號。`;
let RC = null; // 確認中的收據
function pickJSON(text) {
  const t = String(text || "").replace(/```(?:json)?/g, "");
  const a = t.indexOf("{"), b = t.lastIndexOf("}");
  if (a < 0 || b <= a) return null;
  try { return JSON.parse(t.slice(a, b + 1)); } catch { return null; }
}
const numIn = (v) => { if (v == null || v === "") return null; const n = +String(v).replace(/[^\d.\-]/g, ""); return isNaN(n) ? null : n; };
function openReceipt() {
  const sheet = $("#sheet"); sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>${icon("camera")} 匯入收據／月結單</h2><button class="btn ghost" data-act="close">✕</button></div>
    <p class="hint" style="margin:-6px 0 12px">自動讀出每件商品（翻譯成中文）、金額、日期和付款方式，確認後記入支出。</p>
    <button class="rcopt" data-act="rc-photo"><b>${icon("camera")} 影相／選收據相片</b><span>由網站內置的 AI 自動讀取（免費額度）</span></button>
    <button class="rcopt" data-act="rc-paste-open"><b>${icon("swap")} 用其他 AI App</b><span>複製提示，連同相片傳給 Claude／ChatGPT／Gemini，再把回覆貼回來（通常更準確）</span></button>
    <button class="rcopt" data-act="stm-open"><b>${icon("wallet")} 匯入信用卡月結單</b><span>交給 ChatGPT 等 AI 整理成 CSV，貼回來就會自動配對，更新每筆支出實際扣了多少港幣</span></button>
    <input type="file" id="rcFile" accept="image/*" hidden>
    <div id="rcStatus" class="hint" style="margin-top:10px"></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
}
function openReceiptPaste() {
  const sheet = $("#sheet"); sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>${icon("swap")} 用其他 AI App 讀收據</h2><button class="btn ghost" data-act="close">✕</button></div>
    <ol class="rcsteps"><li>按「複製提示」。</li><li>打開 Claude、ChatGPT 或 Gemini，貼上提示並附上收據相片，傳送。</li><li>複製 AI 的回覆，貼到下面，按「讀取」。</li></ol>
    <button class="btn" style="width:100%" data-act="rc-copy">${icon("note")} 複製提示</button>
    <label class="field" style="margin-top:12px"><span>AI 的回覆</span><textarea id="rcText" rows="7" placeholder='{"store":"…","items":[…]}'></textarea></label>
    <div class="sheet-foot"><button class="btn" data-act="rc-back">返回</button><span class="grow"></span><button class="btn primary" data-act="rc-parse">讀取</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
}
async function receiptFromPhoto(file) {
  const st = $("#rcStatus"), say = (m) => { if (st) st.innerHTML = m; };
  try {
    say("正在壓縮相片…");
    const blob = await compress(file);
    const dataUrl = await new Promise((res) => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(blob); });
    say("正在上傳收據相片…");
    let photo = null;
    try { const r = await fetch("/api/photos", { method: "POST", headers: { "content-type": "image/jpeg" }, body: blob }); const j = await r.json(); if (r.ok) photo = j.id; } catch {}
    say(`${icon("wand")} AI 正在讀取收據，大約需要 10–30 秒…`);
    const r = await fetch("/api/receipt", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ image: dataUrl }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || "讀取失敗");
    openReceiptConfirm(j.data, photo);
  } catch (e) {
    say(`⚠ ${esc(e.message)}<br>可以再試一次，或改用「用其他 AI App」。`);
  }
}
function openReceiptConfirm(data, photo) {
  const items = (data.items || []).map((x) => {
    const qty = Math.max(1, Math.round(numIn(x.qty) || 1)), price = numIn(x.price), amount = numIn(x.amount) ?? (price != null ? price * qty : null);
    return { name: String(x.name || x.orig || "").trim(), orig: String(x.orig || "").trim(), qty, amount, for: "" };
  }).filter((x) => x.name || x.amount != null);
  const date = /^\d{4}-\d{2}-\d{2}$/.test(data.date || "") ? data.date : "";
  const d = date ? S.doc.days.find((x) => x.kind === "day" && dayDate(x) === date) : null;
  RC = { store: String(data.store || "").trim(), date, dayId: d ? d.id : "", time: /^\d{1,2}:\d{2}$/.test(data.time || "") ? data.time.padStart(5, "0") : "",
    pay: PAY[data.pay] ? data.pay : "card", cur: /^[A-Z]{3}$/.test(data.currency || "") ? data.currency : localCur(), total: numIn(data.total), discount: numIn(data.discount) || 0,
    taxFree: !!data.taxFree, items, photo, type: "shop", mode: "each", by: meId() };
  renderReceiptConfirm();
}
function rcRead() {
  const f = $("#rcForm"); if (!f) return;
  RC.store = f.store.value.trim(); RC.dayId = f.dayId.value; RC.time = f.time.value; RC.type = f.type.value; RC.cur = f.cur.value;
  RC.pay = (f.querySelector("[name=costPay]:checked") || {}).value || RC.pay;
  RC.by = (f.querySelector("[name=costBy]:checked") || {}).value || meId();
  RC.mode = (f.querySelector("[name=rcMode]:checked") || {}).value || "each";
  RC.total = numIn(f.total.value);
  f.querySelectorAll(".rcitem").forEach((row) => {
    const it = RC.items[+row.dataset.i]; if (!it) return;
    it.name = row.querySelector("[name=n]").value.trim(); it.qty = Math.max(1, parseInt(row.querySelector("[name=q]").value, 10) || 1);
    it.amount = numIn(row.querySelector("[name=a]").value); const w = row.querySelector("[name=w]"); it.for = w ? w.value : "";
  });
}
function rcSumHTML() {
  const sum = RC.items.reduce((a, x) => a + (x.amount || 0), 0), cur = RC.cur;
  const diff = RC.total != null ? Math.round((RC.total - sum) * 100) / 100 : null;
  return `商品合計 <b>${money(sum, cur)}</b>${diff == null ? "" : Math.abs(diff) < 0.01 ? ` <span class="ok">✓ 和收據總額相符</span>` : ` <span class="bad">⚠ 和收據總額相差 ${money(Math.abs(diff), cur)}，請檢查</span>`}`;
}
function renderReceiptConfirm() {
  const L = companions(), cur = RC.cur, curs = [...new Set([localCur(), "HKD", cur])];
  const sheet = $("#sheet"); sheet.className = "sheet";
  const y = $(".sheet-body") ? $(".sheet-body").scrollTop : 0;
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>${icon("check")} 確認收據</h2><button class="btn ghost" data-act="close">✕</button></div>
    <form id="rcForm" onsubmit="return false">
      ${RC.photo ? `<img class="rcimg" src="${esc(photoUrl(RC.photo))}" alt="收據" data-act="rc-zoom">` : ""}
      <div class="grid2"><label class="field"><span>店名</span><input type="text" name="store" value="${esc(RC.store)}" placeholder="例如：松本清"></label>
      <label class="field"><span>分類</span><select name="type">${Object.entries(CATS).filter(([k]) => k !== "info").map(([k, c]) => `<option value="${k}" ${k === RC.type ? "selected" : ""}>${c[0]}</option>`).join("")}</select></label></div>
      <div class="grid2"><label class="field"><span>日期${RC.date ? `<small class="hint" style="margin:0 0 0 6px">收據：${esc(RC.date)}</small>` : ""}</span><select name="dayId"><option value="">全程／其他</option>${S.doc.days.filter((d) => d.kind === "day").map((d) => `<option value="${esc(d.id)}" ${d.id === RC.dayId ? "selected" : ""}>${esc(d.label)} ${esc(d.sub || "")}</option>`).join("")}</select></label>
      <label class="field"><span>時間</span><input type="time" name="time" value="${esc(RC.time)}"></label></div>
      <div class="field"><span>付款方式${RC.taxFree ? `<small class="hint" style="margin:0 0 0 6px">免稅</small>` : ""}</span><div class="payseg">${Object.entries(PAY).map(([k, [t, e]]) => `<label><input type="radio" name="costPay" value="${k}" ${k === RC.pay ? "checked" : ""}><span>${e} ${t}</span></label>`).join("")}</div></div>
      ${L.length > 1 ? `<div class="field"><span>誰付款</span><div class="payseg">${L.map((p) => `<label><input type="radio" name="costBy" value="${esc(p.id)}" ${p.id === RC.by ? "checked" : ""}><span>${esc(p.name)}${p.me ? "（我）" : ""}</span></label>`).join("")}</div></div>` : ""}
      <div class="field"><span>商品（${RC.items.length}）${L.length > 1 ? `<small class="hint" style="margin:0 0 0 6px">每件可選買給誰</small>` : ""}</span>
        <div class="rcitems">${RC.items.map((x, i) => `<div class="rcitem" data-i="${i}">
          <div class="r1"><input type="text" name="n" value="${esc(x.name)}" placeholder="商品名稱"><button type="button" class="btn small" data-act="rc-del" data-i="${i}" aria-label="刪除">${icon("trash")}</button></div>
          ${x.orig ? `<small class="orig">${esc(x.orig)}</small>` : ""}
          <div class="r2"><label>×<input type="number" name="q" min="1" step="1" inputmode="numeric" value="${x.qty}"></label><label>${esc(CUR[cur] || cur)}<input type="text" inputmode="decimal" name="a" value="${x.amount ?? ""}" placeholder="小計"></label>
          ${L.length > 1 ? `<select name="w"><option value="">${esc(compName(meId()))}（我）</option>${L.filter((p) => !p.me).map((p) => `<option value="${esc(p.id)}" ${x.for === p.id ? "selected" : ""}>${esc(p.name)}</option>`).join("")}<option value="*" ${x.for === "*" ? "selected" : ""}>全部人分</option></select>` : ""}</div></div>`).join("")}</div>
        <button type="button" class="btn small" style="margin-top:6px" data-act="rc-add">${icon("plus")}加一件</button></div>
      <div class="grid2"><label class="field"><span>收據總額</span><input type="text" inputmode="decimal" name="total" value="${RC.total ?? ""}"></label>
      <label class="field"><span>貨幣</span><select name="cur">${curs.map((k) => `<option value="${k}" ${k === cur ? "selected" : ""}>${k === "HKD" ? "港幣 HK$" : (CUR_NAME[k] || k) + " " + (CUR[k] || "")}</option>`).join("")}</select></label></div>
      <div class="rcsum" id="rcSum">${rcSumHTML()}</div>
      <div class="field"><span>記錄方式</span><div class="payseg"><label><input type="radio" name="rcMode" value="each" ${RC.mode === "each" ? "checked" : ""}><span>每件分開記</span></label><label><input type="radio" name="rcMode" value="one" ${RC.mode === "one" ? "checked" : ""}><span>記成一筆（附明細）</span></label></div></div>
    </form>
    <div class="sheet-foot"><button class="btn" data-act="rc-back">重新掃描</button><span class="grow"></span><button class="btn" data-act="close">取消</button><button class="btn primary" data-act="rc-save">記入支出</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
  $(".sheet-body").scrollTop = y;
}
function saveReceipt() {
  rcRead();
  const items = RC.items.filter((x) => x.name && x.amount != null);
  if (!items.length) { toast("沒有可以記錄的商品"); return; }
  const me = meId(), all = companions().map((p) => p.id), tm = parseHHMM(RC.time);
  const forOf = (w) => w === "*" ? all : w ? [w] : [me];
  const base = { type: RC.type, dayId: RC.dayId, ...(tm != null ? { time: tm } : {}), plan: null, cur: RC.cur, pay: RC.pay, ...(RC.by !== me ? { by: RC.by } : {}), receipt: "r-" + uid() };
  const sameFor = (f) => f.length === 1 && f[0] === me ? {} : { for: f };
  const out = [];
  if (RC.mode === "one") {
    // 一筆：如果每件買給的人不同，按人分開成幾筆
    const groups = new Map();
    for (const x of items) { const k = x.for || ""; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(x); }
    for (const [k, g] of groups) out.push({ id: "e-" + uid(), ...base, title: (RC.store || "收據購物") + (groups.size > 1 ? `（${k === "*" ? "全部人" : compName(k || me)}）` : ""), actual: Math.round(g.reduce((a, x) => a + x.amount, 0) * 100) / 100, ...sameFor(forOf(k)),
      note: g.map((x) => `${x.name}${x.qty > 1 ? " ×" + x.qty : ""} ${money(x.amount, RC.cur)}`).join("、"), items: g.map((x) => ({ name: x.name, orig: x.orig, qty: x.qty, amount: x.amount })) });
  } else {
    for (const x of items) out.push({ id: "e-" + uid(), ...base, title: x.name + (x.qty > 1 ? ` ×${x.qty}` : ""), actual: x.amount, ...sameFor(forOf(x.for)), note: [RC.store, x.orig].filter(Boolean).join(" · ") });
  }
  if (RC.photo && out[0]) out[0].photos = [RC.photo];
  let bill = null;
  if (RC.mode !== "one" && out.length > 1) { bill = { id: base.receipt, title: RC.store || "收據購物", ...(RC.dayId ? {} : { dayId: "" }) }; for (const e of out) e.bill = bill.id; }
  closeSheet();
  commit((doc) => { doc.expenses = doc.expenses || []; doc.expenses.push(...out); if (bill) { doc.bills = doc.bills || []; doc.bills.push(bill); } }, `已記入 ${out.length} 筆支出`);
  RC = null;
}


// ---------- 匯入信用卡月結單：配對實際港幣 ----------
const STM_PROMPT = `請把我附上的信用卡月結單（PDF 或截圖）整理成 CSV，只回覆 CSV（放在一個 code block 內），不要其他文字。
第一行必須是標題：date,description,currency,amount,hkd
規則：
- 每筆消費一行；不要包括還款、利息、年費、上期結欠等非消費項目。退款寫負數。
- date：交易日期（不是入帳日），格式 YYYY-MM-DD。
- description：商戶名稱，原文照抄；如有逗號請用引號包住。
- currency：原本的交易貨幣，例如 JPY；港幣消費寫 HKD。
- amount：原本貨幣的金額，只寫數字，不要逗號和貨幣符號。
- hkd：這筆實際扣了多少港幣（已包括匯率和手續費），只寫數字。
- 如果月結單把海外手續費另外列成一行，請把它加到對應那筆消費的 hkd 內，不要另列一行。`;
let STM = null;
function parseCSV(text) {
  const t = String(text || "").replace(/```[a-z]*\n?/gi, "").trim();
  const rows = []; let row = [], cur = "", q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; continue; }
    if (c === '"') q = true; else if (c === "," || c === "\t") { row.push(cur); cur = ""; } else if (c === "\n" || c === "\r") { if (c === "\r" && t[i + 1] === "\n") i++; row.push(cur); rows.push(row); row = []; cur = ""; } else cur += c;
  }
  row.push(cur); rows.push(row);
  return rows.map((r) => r.map((x) => x.trim())).filter((r) => r.some((x) => x));
}
function parseStatement(text) {
  const rows = parseCSV(text); if (rows.length < 2) return [];
  const head = rows[0].map((h) => h.toLowerCase());
  const col = (names) => head.findIndex((h) => names.some((n) => h.includes(n)));
  const ci = { date: col(["date", "日期"]), desc: col(["desc", "merchant", "商戶", "說明"]), cur: col(["currency", "貨幣"]), amt: col(["amount", "金額"]), hkd: col(["hkd", "港幣"]) };
  if (ci.date < 0 || ci.hkd < 0) return [];
  return rows.slice(1).map((r, i) => {
    const num = (k) => { if (k < 0) return null; const n = +String(r[k] || "").replace(/[^\d.\-]/g, ""); return r[k] && !isNaN(n) ? n : null; };
    const d = (r[ci.date] || "").replace(/\//g, "-").replace(/^(\d{4})-(\d{1,2})-(\d{1,2}).*$/, (m, y, mo, da) => `${y}-${mo.padStart(2, "0")}-${da.padStart(2, "0")}`);
    return { i, date: /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : "", desc: ci.desc >= 0 ? r[ci.desc] : "", cur: ci.cur >= 0 ? (r[ci.cur] || "").toUpperCase() : "", amt: num(ci.amt), hkd: num(ci.hkd) };
  }).filter((x) => x.hkd != null);
}
// 可以配對的支出（實際金額、信用卡優先）和用信用卡增值的 IC 卡紀錄
function stmCandidates() {
  const out = costRows().filter((r) => r.actual != null).map((r) => ({ key: r.key, title: r.title, cur: r.cur, amt: r.actual, date: r.day ? dayDate(r.day) : null, pay: r.pay, hkd: r.hkd }));
  // 已合併的單據：按單據總額配對
  const rows = costRows().filter((r) => r.actual != null), bills = billMap(rows);
  for (const b of bills.values()) {
    const mem = rows.filter((r) => r.bill === b.id); if (mem.length < 2 || mem.some((r) => r.cur !== mem[0].cur)) continue;
    const d = b.dayId ? S.doc.days.find((x) => x.id === b.dayId) : b.firstDay;
    out.push({ key: "b:" + b.id, title: "🧾 " + b.title + `（${mem.length} 項）`, cur: mem[0].cur, amt: Math.round(mem.reduce((a, r) => a + r.actual, 0) * 100) / 100, date: d ? dayDate(d) : null, pay: mem.every((r) => r.pay === "card") ? "card" : mem[0].pay, hkd: mem.every((r) => r.hkd != null) ? 1 : null, bill: true, members: mem.map((r) => ({ key: r.key, amt: r.actual })) });
  }
  for (const x of ((S.doc.wallet || {}).log || [])) if (x.kind === "ic" && x.from === "card") out.push({ key: "w:" + x.id, title: "IC卡增值" + (x.note ? " · " + x.note : ""), cur: localCur(), amt: x.amount, date: new Date(x.t).toISOString().slice(0, 10), pay: "card", hkd: x.hkdCard ?? x.hkd });
  return out;
}
const dayDiff = (a, b) => a && b ? Math.abs((new Date(a) - new Date(b)) / 864e5) : null;
function stmMatch(lines) {
  const cands = stmCandidates(), used = new Set();
  const scored = [];
  for (const L of lines) for (const c of cands) {
    if (L.amt == null || Math.abs(Math.abs(L.amt) - c.amt) > 0.5) continue;
    if (L.cur && c.cur && L.cur !== c.cur) continue;
    const dd = dayDiff(L.date, c.date);
    if (dd != null && dd > 4) continue;
    scored.push({ L, c, s: (c.pay === "card" ? 10 : 0) + (dd == null ? 2 : 5 - dd) + (c.bill ? 1 : 0) });
  }
  scored.sort((a, b) => b.s - a.s);
  for (const { L, c } of scored) {
    if (L.match !== undefined || used.has(c.key)) continue;
    if (c.members && c.members.some((m) => used.has(m.key))) continue;
    const owner = cands.find((x) => x.members && x.members.some((m) => m.key === c.key)); if (owner && used.has(owner.key)) continue;
    L.match = c.key; used.add(c.key); if (c.members) for (const m of c.members) used.add(m.key);
  }
  for (const L of lines) if (L.match === undefined) L.match = "";
  return cands;
}
function openStatement() {
  const sheet = $("#sheet"); sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>${icon("wallet")} 匯入信用卡月結單</h2><button class="btn ghost" data-act="close">✕</button></div>
    <ol class="rcsteps"><li>按「複製提示」。</li><li>打開 ChatGPT（或 Claude、Gemini），貼上提示並附上月結單 PDF 或截圖，傳送。<br><small class="hint">卡號、地址等可以先遮蓋，配對只需要日期、商戶和金額。</small></li><li>複製 AI 回覆的 CSV，貼到下面，按「配對」。</li></ol>
    <button class="btn" style="width:100%" data-act="stm-copy">${icon("note")} 複製提示</button>
    <label class="field" style="margin-top:12px"><span>CSV</span><textarea id="stmText" rows="8" placeholder="date,description,currency,amount,hkd&#10;2026-10-24,UNIVERSAL STUDIOS JAPAN,JPY,9500,472.3"></textarea></label>
    <div class="sheet-foot"><button class="btn" data-act="rc-open">返回</button><span class="grow"></span><button class="btn primary" data-act="stm-parse">配對</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
}
function renderStatement() {
  const { lines, cands } = STM, ck = new Map(cands.map((c) => [c.key, c]));
  const n = lines.filter((x) => x.match).length;
  const sheet = $("#sheet"); sheet.className = "sheet";
  const y = $(".sheet-body") ? $(".sheet-body").scrollTop : 0;
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>${icon("check")} 配對月結單</h2><button class="btn ghost" data-act="close">✕</button></div>
    <p class="hint" style="margin:-6px 0 10px">共 ${lines.length} 筆，自動配對了 <b>${n}</b> 筆。按金額和日期配對；可以逐筆改選。配對後，支出會改用月結單上的實際港幣。</p>
    <form id="stmForm" onsubmit="return false"><div class="stmlist">${lines.map((L, i) => {
      const opts = cands.filter((c) => L.amt != null && Math.abs(Math.abs(L.amt) - c.amt) <= 0.5 && (!L.cur || !c.cur || L.cur === c.cur));
      const m = L.match && ck.get(L.match), est = m && L.cur !== "HKD" ? toHKD(m.amt, m.cur, "card") : null;
      return `<div class="stmrow ${L.match ? "ok" : ""}"><div class="s1"><span>${esc(L.date || "")}<b>${esc(L.desc || "（未命名）")}</b></span><span class="sa">${L.amt != null && L.cur && L.cur !== "HKD" ? `<small>${money(L.amt, L.cur)}</small>` : ""}<b>${money(L.hkd, "HKD")}</b></span></div>
        <select name="m${i}" data-stm="${i}"><option value="">${opts.length ? "不配對" : "找不到相同金額的支出"}</option>${opts.map((c) => `<option value="${esc(c.key)}" ${c.key === L.match ? "selected" : ""}>${esc(c.title)} · ${money(c.amt, c.cur)}${c.date ? " · " + esc(c.date.slice(5)) : ""}${c.hkd != null ? " · 已配對過" : ""}</option>`).join("")}</select>
        ${m && est != null ? `<small class="sdiff">估算 ${money(est, "HKD")} → 實際 ${money(L.hkd, "HKD")}（${L.hkd - est >= 0 ? "+" : "−"}${money(Math.abs(L.hkd - est), "HKD")}）</small>` : ""}
        ${!L.match && L.hkd > 0 ? `<label class="checkline snew"><input type="checkbox" data-stmnew="${i}" ${L.add ? "checked" : ""}><span>新增為一筆支出（信用卡）</span></label>` : ""}</div>`; }).join("")}</div></form>
    <div class="sheet-foot"><button class="btn" data-act="stm-open">重新貼上</button><span class="grow"></span><button class="btn" data-act="close">取消</button><button class="btn primary" data-act="stm-apply">更新 ${n} 筆</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
  $(".sheet-body").scrollTop = y;
}
function applyStatement() {
  const { lines } = STM;
  const upd = lines.filter((L) => L.match), add = lines.filter((L) => !L.match && L.add);
  closeSheet();
  commit((doc) => {
    for (const L of upd) {
      const [k, id] = [L.match.slice(0, 1), L.match.slice(2)];
      const set = (o) => { if (o) { o.hkd = Math.round(L.hkd * 100) / 100; o.stmt = L.desc || true; } };
      if (k === "i") { const f = findItem(id); if (f) set(V(f.item).cost); }
      if (k === "s") set((doc.shopping || []).find((x) => x.id === id));
      if (k === "e") set((doc.expenses || []).find((x) => x.id === id));
      if (k === "w") { const x = ((doc.wallet || {}).log || []).find((y) => y.id === id); if (x) { x.hkdCard = L.hkd; x.hkd = L.hkd; } }
      if (k === "b") {
        // 單據：按各項金額比例分配實際港幣（最後一項補足餘數，總和等於月結單金額）
        const c = STM.cands.find((x) => x.key === L.match); if (!c) continue;
        let left = Math.round(L.hkd * 100);
        c.members.forEach((m, i) => {
          const part = i === c.members.length - 1 ? left : Math.round(L.hkd * 100 * m.amt / c.amt); left -= part;
          const [mk, mid] = [m.key.slice(0, 1), m.key.slice(2)];
          const o = mk === "i" ? (findItem(mid) && V(findItem(mid).item).cost) : mk === "s" ? (doc.shopping || []).find((x) => x.id === mid) : (doc.expenses || []).find((x) => x.id === mid);
          if (o) { o.hkd = part / 100; o.stmt = L.desc || true; }
        });
      }
    }
    if (add.length) {
      doc.expenses = doc.expenses || [];
      for (const L of add) {
        const d = L.date && doc.days.find((x) => x.kind === "day" && dayDate(x) === L.date);
        const foreign = L.cur && L.cur !== "HKD" && L.amt != null;
        doc.expenses.push({ id: "e-" + uid(), title: L.desc || "信用卡消費", type: "shop", dayId: d ? d.id : "", plan: null, actual: foreign ? Math.abs(L.amt) : L.hkd, cur: foreign ? L.cur : "HKD", pay: "card", ...(foreign ? { hkd: L.hkd } : {}), stmt: L.desc || true, note: "由月結單新增" });
      }
    }
  }, `已更新 ${upd.length} 筆${add.length ? `，新增 ${add.length} 筆` : ""}`);
  STM = null;
}


// ---------- 下載離線版：把網站和資料打包成一個 .html ----------
function openOfflineExport() {
  const trips = S.trips.length ? S.trips : [{ id: S.tripId, title: (S.doc.meta || {}).title }];
  const sheet = $("#sheet"); sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>${icon("download")} 下載離線版</h2><button class="btn ghost" data-act="close">✕</button></div>
    <p class="hint" style="margin:-6px 0 12px">把網站和行程打包成一個 .html 檔，沒有網絡也可以用手機或電腦打開閱讀。離線版是唯讀的：可以瀏覽行程、支出、日記，但修改不會儲存；地圖和天氣需要網絡。</p>
    <form id="offForm" onsubmit="return false">
      <div class="field"><span>包括這些旅程</span>${trips.map((t) => `<label class="checkline"><input type="checkbox" name="ot" value="${esc(t.id)}" checked><span>${esc(t.title || t.id)}</span></label>`).join("")}</div>
      <div class="field"><span>選項</span><label class="checkline"><input type="checkbox" name="ph" checked><span>包括相片（檔案會較大）</span></label></div>
    </form>
    <div id="offStatus" class="hint"></div>
    <div class="sheet-foot"><span class="grow"></span><button class="btn" data-act="close">取消</button><button class="btn primary" data-act="offline-go">${icon("download")}下載</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
}
async function makeOffline() {
  const f = $("#offForm"), ids = $$("#offForm [name=ot]:checked").map((x) => x.value), withPh = f.ph.checked;
  const say = (m) => { const el = $("#offStatus"); if (el) el.innerHTML = m; };
  if (!ids.length) { notice("請選擇最少一個旅程"); return; }
  const btn = $("[data-act=offline-go]"); if (btn) btn.disabled = true;
  try {
    say("正在讀取行程…");
    const docs = {};
    for (const id of ids) {
      if (id === S.tripId) { docs[id] = S.doc; continue; }
      const r = await fetch(`/api/trips/${encodeURIComponent(id)}`, { cache: "no-store" }); const j = await r.json(); if (!r.ok) throw new Error(j.error || "讀取失敗"); docs[id] = j.doc;
    }
    const photos = {};
    if (withPh) {
      const set = new Set((JSON.stringify(docs).match(/"photos":\[[^\]]*\]/g) || []).flatMap((x) => JSON.parse(x.slice(9))).filter((x) => typeof x === "string" && !/^https?:|^data:/.test(x)));
      let k = 0;
      for (const id of set) {
        say(`正在下載相片 ${++k} / ${set.size}…`);
        try { const r = await fetch("/api/photos/" + encodeURIComponent(id)); if (!r.ok) continue; const b = await r.blob(); photos[id] = await new Promise((res) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.readAsDataURL(b); }); } catch {}
      }
    }
    say("正在打包…");
    const [html, css, js] = await Promise.all(["/", "/style.css", "/app.js"].map((u) => fetch(u, { cache: "no-store" }).then((r) => r.text())));
    const trips = ids.map((id) => ({ id, title: (docs[id].meta && docs[id].meta.title) || id, dates: docs[id].meta && docs[id].meta.dates, days: (docs[id].days || []).filter((d) => d.kind === "day").length }));
    const data = { at: Date.now(), current: ids.includes(S.tripId) ? S.tripId : ids[0], trips, docs, photos, wish: S.wish || null };
    const safe = (t) => t.replace(/<\/script/gi, "<\\/script").replace(/<!--/g, "<\\!--");
    let out = html
      .replace(/<link rel="manifest"[^>]*>\s*/g, "").replace(/<link rel="(icon|apple-touch-icon)"[^>]*>\s*/g, "")
      .replace(/<link rel="stylesheet" href="\/style\.css">/, () => `<style>${css}</style>`)
      .replace(/<script src="\/app\.js"><\/script>/, () => `<script>window.OFFLINE = ${safe(JSON.stringify(data))};</script>\n<script>${safe(js)}</script>`)
      .replace(/<title>[^<]*<\/title>/, () => `<title>${esc((docs[data.current].meta || {}).title || "旅行手帳")}（離線版）</title>`);
    const blob = new Blob([out], { type: "text/html" });
    const name = `${((docs[data.current].meta || {}).title || "trip").replace(/[\\/:*?"<>|]/g, "")}-離線版.html`;
    const file = new File([blob], name, { type: "text/html" });
    if (navigator.canShare && navigator.canShare({ files: [file] }) && /iPhone|iPad|Android/i.test(navigator.userAgent)) {
      try { await navigator.share({ files: [file], title: name }); } catch {}
    } else {
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    }
    say(`✓ 已打包（${(blob.size / 1048576).toFixed(1)} MB）。在手機上可以存到「檔案」，之後用瀏覽器打開。`);
  } catch (e) { say("⚠ 打包失敗：" + esc(e.message)); }
  if (btn) btn.disabled = false;
}

// ---------- 整個行程預算 ----------
function openBudgetEditor() {
  const b = (S.doc.meta || {}).budget || {};
  const curs = [...new Set(["HKD", localCur()])];
  const sheet = $("#sheet");
  sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>行程預算</h2><button class="btn ghost" data-act="close">✕</button></div>
    <form id="budgetForm" onsubmit="return false"><div class="grid2">
      <label class="field"><span>整個行程預算</span><input type="text" inputmode="decimal" name="amount" value="${b.amount ?? ""}" placeholder="例如：8000"></label>
      <label class="field"><span>貨幣</span><select name="cur">${curs.map((k) => `<option value="${k}" ${k === (b.cur || "HKD") ? "selected" : ""}>${k === "HKD" ? "港幣 HK$" : (CUR_NAME[k] || k) + " " + (CUR[k] || "")}</option>`).join("")}</select></label>
    </div><p class="hint">支出表會以港幣比較「預算」、「預計」和「實際」。</p></form>
    <div class="sheet-foot">${b.amount ? `<button class="btn danger" data-act="budget-clear">清除預算</button>` : ""}<span class="grow"></span><button class="btn" data-act="close">取消</button><button class="btn primary" data-act="budget-save">儲存</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
  setTimeout(() => $("#budgetForm [name=amount]").focus(), 80);
}

// ---------- 其他支出（不屬於任何行程） ----------
function openExpenseEditor(id, preset = {}) {
  const e = id ? (S.doc.expenses || []).find((x) => x.id === id) : { id: "", title: "", type: "food", plan: null, actual: null, cur: localCur(), dayId: "", note: "", ...preset };
  if (!e) return;
  const curs = [...new Set([localCur(), "HKD", e.cur].filter(Boolean))];
  const sheet = $("#sheet");
  sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>${id ? "編輯支出" : "新增支出"}</h2><button class="btn ghost" data-act="close">✕</button></div>
    <form id="expForm" onsubmit="return false">
      <label class="field"><span>項目</span><input type="text" name="title" value="${esc(e.title)}" placeholder="例如：ICOCA 交通卡、手信"></label>
      <div class="grid2"><label class="field"><span>分類</span><select name="type">${Object.entries(CATS).filter(([k]) => k !== "info").map(([k, c]) => `<option value="${k}" ${k === e.type ? "selected" : ""}>${c[0]}</option>`).join("")}</select></label>
      <label class="field"><span>日期</span><select name="dayId"><option value="">全程／其他</option>${S.doc.days.filter((d) => d.kind === "day").map((d) => `<option value="${esc(d.id)}" ${d.id === e.dayId ? "selected" : ""}>${esc(d.label)} ${esc(d.sub || "")}</option>`).join("")}</select></label></div>
      ${(e.items || []).length ? `<div class="field"><span>收據明細（${e.items.length}）</span><div class="rclist">${e.items.map((x) => `<div class="sline"><span>${esc(x.name)}${x.qty > 1 ? " ×" + x.qty : ""}${x.orig ? `<small>${esc(x.orig)}</small>` : ""}</span><b>${money(x.amount, e.cur || localCur())}</b></div>`).join("")}</div></div>` : ""}
      <label class="field"><span>時間<small class="hint" style="margin:0 0 0 6px">填了會顯示在當天行程的時間線上</small></span><input type="time" name="time" value="${e.time != null ? hhmm(e.time) : ""}"></label>
      ${costFields({ plan: e.plan, actual: e.actual, cur: e.cur, pay: e.pay, share: e.share, by: e.by, for: e.for, photos: e.photos }, curs)}
      <label class="field"><span>備註</span><input type="text" name="note" value="${esc(e.note || "")}"></label>
    </form>
    <div class="sheet-foot">${id ? `<button class="btn danger" data-act="expense-delete" data-id="${esc(id)}">刪除</button>` : ""}<span class="grow"></span>
      <button class="btn" data-act="close">取消</button><button class="btn primary" data-act="expense-save" data-id="${esc(id)}">儲存</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
  updateCostPreview();
}
let COSTPH = { photos: [] }; // 編輯中的消費照片（收據、餐點等）
function costPhotosHTML() {
  return COSTPH.photos.map((p, i) => `<div class="ep"><img src="${esc(photoUrl(p))}" alt=""><button type="button" class="x" data-act="cost-del-photo" data-i="${i}">✕</button></div>`).join("")
    + (COSTPH.uploading ? `<div class="ep"><div class="ph">上傳中 ${COSTPH.uploading}</div></div>` : "")
    + `<button type="button" class="addphoto" data-act="cost-add-photo">＋ 照片</button>`;
}
function costFields(c, curs, opt = {}) {
  c = c || {};
  if (!opt.noPhotos) COSTPH = { photos: [...(c.photos || [])], uploading: null, on: true }; else COSTPH = { photos: [], on: false };
  return `<div class="box costbox"><div class="box-title"><span>${icon("wallet")} 消費</span><span class="preview" id="costPreview"></span></div>
    <div class="grid3">
      <label class="field"><span>預計</span><input type="text" inputmode="decimal" name="costPlan" value="${c.plan ?? ""}" placeholder="0"></label>
      <label class="field"><span>實際</span><input type="text" inputmode="decimal" name="costActual" value="${c.actual ?? ""}" placeholder="0"></label>
      <label class="field"><span>貨幣</span><select name="costCur">${curs.map((k) => `<option value="${k}" ${k === (c.cur || curs[0]) ? "selected" : ""}>${k === "HKD" ? "港幣 HK$" : (CUR_NAME[k] || k) + " " + (CUR[k] || "")}</option>`).join("")}</select></label>
    </div>
    ${whoFields(c)}
    <div class="field"><span>付款方式</span><div class="payseg">${Object.entries(PAY).map(([k, [t, e]]) => `<label><input type="radio" name="costPay" value="${k}" ${k === (c.pay || "cash") ? "checked" : ""}><span>${e} ${t}</span></label>`).join("")}</div></div>
    ${opt.noPhotos ? "" : `<div class="field"><span>照片（收據、餐點等，會在日記顯示）</span><div class="edit-photos" id="costPhotos">${costPhotosHTML()}</div><input type="file" id="costFile" accept="image/*" multiple hidden></div>`}
    <small class="hint">直接輸入當地貨幣金額，會自動換算成港幣。現金和 IC 卡會用支出頁設定的現金匯率。</small></div>`;
}
function readCost(f) {
  const plan = numOrNull(f.costPlan.value), actual = numOrNull(f.costActual.value);
  const photos = COSTPH.on && f.querySelector("#costPhotos") ? COSTPH.photos.slice() : null;
  if (plan == null && actual == null && !(photos && photos.length)) return null;
  const pay = f.costPay ? (f.querySelector("[name=costPay]:checked") || {}).value : undefined;
  const me = meId(), who = {};
  const byEl = f.querySelector("[name=costBy]:checked");
  if (byEl) {
    if (byEl.value !== me) who.by = byEl.value;
    const fo = [...f.querySelectorAll("[name=costFor]:checked")].map((x) => x.value);
    if (fo.length && !(fo.length === 1 && fo[0] === me)) who.for = fo;
  }
  return { plan, actual, cur: f.costCur.value, ...(pay ? { pay } : {}), ...who, ...(photos && photos.length ? { photos } : {}) };
}
function updateCostPreview() {
  const el = $("#costPreview"); if (!el) return;
  const f = el.closest("form") || $("#edForm") || $("#expForm");
  if (!f || !f.costCur) return;
  const cur = f.costCur.value;
  const p = numOrNull(f.costPlan.value), a = numOrNull(f.costActual.value);
  if (cur === "HKD") { el.textContent = ""; return; }
  const pay = (f.querySelector("[name=costPay]:checked") || {}).value;
  const part = (lbl, n) => { if (n == null) return ""; const h = toHKD(n, cur, pay); return `${lbl} ≈ ${h == null ? "未有匯率" : money(h, "HKD")}`; };
  el.textContent = [part("預計", p), part("實際", a)].filter(Boolean).join(" · ");
}

// ---------- 菜單（旅程、外觀、工具） ----------
function openMenu() {
  const sheet = $("#sheet");
  sheet.className = "sheet drawer";
  const trips = S.trips.length ? S.trips : [{ id: S.tripId, title: (S.doc.meta || {}).title || "目前旅程", dates: (S.doc.meta || {}).dates }];
  const m = S.doc.meta || {};
  sheet.innerHTML = `<div class="sheet-body menu-body"><div class="sheet-head"><h2>旅行手帳</h2><button class="btn ghost" data-act="close" aria-label="關閉">${icon("x")}</button></div>
    <button class="menu-diary" data-act="diary-go">${icon("book")}<span><b>旅程日記</b><small>回顧每個旅程的相片和經歷</small></span>${icon("arrow")}</button>
    <button class="menu-diary wishbtn" data-act="wish-go">${icon("heart")}<span><b>旅行願望清單</b><small>未去的地點，按國家和城市分類</small></span>${icon("arrow")}</button>
    <div class="menu-sec">我的旅程</div>
    <div class="menu-list">${trips.map((t) => `<button class="${t.id === S.tripId ? "on" : ""}" data-act="trip-open" data-id="${esc(t.id)}">${icon("suitcase")}<span>${esc(t.id === S.tripId ? m.title || t.title : t.title)}<span class="tsub">${esc(t.id === S.tripId ? m.dates || "" : t.dates || "")}${t.days ? ` · ${t.days} 天` : ""}</span></span></button>`).join("")}
      <button data-act="trip-new">${icon("plus")}新增旅程</button></div>
    <details class="mgmt" id="mgmt" ${S.mgmtOpen ? "open" : ""}>
      <summary>${icon("sliders")}<span>行程管理<span class="tsub">${esc(m.title || "")}</span></span>${icon("down")}</summary>
      <div class="menu-list">
        <button data-act="trip-settings">${icon("gear")}旅程設定（名稱、日期、貨幣）</button>
        <button data-act="pdf-open">${icon("note")}匯出 PDF 手冊</button>
        <button data-act="revisions">${icon("history")}版本紀錄（可還原）</button>
        <button data-act="offline-open">${icon("download")}下載離線版（.html）</button>
        <button data-act="export">${icon("download")}匯出行程 JSON</button>
        <button data-act="import">${icon("upload")}匯入行程 JSON</button>
        <button data-act="reload">${icon("refresh")}重新載入最新版本</button>
        <button data-act="offline-prep">${icon("download")}準備離線使用（下載全部圖片）</button>
        <button data-act="auth-open">${icon("lock")}裝置認證</button>
        <button data-act="ingest-open">${icon("wallet")}連接緞帶小金庫（同步支出）</button>
        <button data-act="mcp-open">${icon("sparkles")}連接 Claude（直接編排行程）</button>
        ${trips.length > 1 ? `<button data-act="trip-delete">${icon("trash")}刪除這個旅程</button>` : ""}
      </div>
    </details>
    <div class="menu-grow"></div>
    <div class="menu-sec">外觀</div>
    <div class="seg">${[["light", "sun", "淺色"], ["dark", "moon", "深色"], ["cute", "heart", "可愛"]].map(([k, i, t]) => `<button data-act="theme" data-id="${k}" aria-pressed="${S.theme === k}">${icon(i)}${t}</button>`).join("")}</div>
    <div class="seg" style="margin-top:8px">${[["thumb", "image", "圖片縮圖"], ["full", "image", "圖片大圖"]].map(([k, i, t]) => `<button data-act="photo-mode" data-id="${k}" aria-pressed="${S.photoMode === k}">${icon(i)}${t}</button>`).join("")}</div>
    <p class="hint" style="margin-top:14px" id="authHint">所有修改都會留下版本紀錄。</p>
    <input type="file" id="importFile" accept="application/json,.json" hidden></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
  if (!S.static) fetch("/api/auth/status").then((r) => r.json()).then((j) => { const h = $("#authHint"); if (h) h.textContent = j.enabled ? `已啟用裝置認證：只有已認證的裝置可以開啟。${j.device ? "這部裝置：" + j.device.name : ""}` : "未啟用裝置認證：任何人有網址都可以查看和編輯（可在「行程管理 → 裝置認證」啟用）。所有修改都會留下版本紀錄。"; }).catch(() => {});
  if (!S.static) loadTrips().then(() => { if (!sheet.hidden && sheet.classList.contains("drawer") && S.trips.length !== trips.length) openMenu(); });
}

// ---------- 裝置認證 ----------
const devName = () => { const ua = navigator.userAgent; return (/iPhone/.test(ua) ? "iPhone" : /iPad/.test(ua) ? "iPad" : /Android/.test(ua) ? "Android 手機" : /Mac/.test(ua) ? "Mac" : /Windows/.test(ua) ? "Windows 電腦" : "裝置") + (matchMedia("(display-mode: standalone)").matches ? "（主畫面 App）" : ""); };
const ago = (t) => { const m = (Date.now() - t) / 60000; return m < 60 ? "剛剛" : m < 1440 ? Math.floor(m / 60) + " 小時前" : Math.floor(m / 1440) + " 天前"; };
async function authApi(path, method = "GET", body) {
  const r = await fetch("/api/auth/" + path, { method, headers: body ? { "content-type": "application/json" } : {}, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || r.status);
  return j;
}
async function openAuth() {
  const sheet = $("#sheet");
  sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>${icon("lock")} 裝置認證</h2><button class="btn ghost" data-act="close">✕</button></div><p class="hint">載入中…</p></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
  let st, devs = [];
  try { st = await authApi("status"); if (st.enabled && st.device) devs = (await authApi("devices")).devices; }
  catch (e) { sheet.querySelector(".sheet-body").insertAdjacentHTML("beforeend", `<p class="field-err">⚠ ${esc(e.message)}（需要網絡）</p>`); return; }
  if (sheet.hidden) return;
  const body = !st.enabled ? `
    <p>啟用後，只有輸入過密碼的裝置才可以開啟這個網站，其他人有網址也看不到內容。</p>
    <ul class="hint auth-ul"><li>每部裝置只需認證一次，之後不會過期。</li><li>這部裝置會自動成為第一部已認證的裝置。</li><li>iPhone 上「加入主畫面」的 App 和 Safari 分開記錄，App 內要再認證一次。</li></ul>
    <form id="authForm" onsubmit="return false">
      <label class="field"><span>設定密碼（最少 6 個字）</span><input type="password" name="pass" autocomplete="new-password"></label>
      <label class="field"><span>再輸入一次</span><input type="password" name="pass2" autocomplete="new-password"></label>
      <label class="field"><span>這部裝置的名稱</span><input type="text" name="name" value="${esc(devName())}"></label>
    </form>
    <div class="sheet-foot"><span class="grow"></span><button class="btn" data-act="close">取消</button><button class="btn primary" data-act="auth-setup">啟用裝置認證</button></div>`
  : `<p>已啟用：只有下面的裝置可以開啟這個網站。新裝置開啟網址時，輸入密碼就可以認證。</p>
    <div class="field"><span>已認證的裝置（${devs.length}）</span><div class="devlist">${devs.map((d) => `<div class="devrow"><div>${icon(/iPhone|Android|iPad/.test(d.name) ? "phone" : "monitor")}</div><div class="devinfo"><b>${esc(d.name)}${d.me ? ` <span class="me">這部裝置</span>` : ""}</b><small>認證於 ${new Date(d.created_at).toLocaleDateString("zh-HK")} · 最後使用 ${ago(d.last_seen)}</small></div>
      <button class="btn small ${d.me ? "" : "danger"}" data-act="auth-remove" data-id="${esc(d.id)}" data-me="${d.me ? 1 : ""}">移除</button></div>`).join("")}</div></div>
    <details class="box"><summary>更改密碼</summary><form id="pwForm" onsubmit="return false" style="margin-top:10px">
      <label class="field"><span>目前的密碼</span><input type="password" name="old" autocomplete="current-password"></label>
      <label class="field"><span>新密碼（最少 6 個字）</span><input type="password" name="pass" autocomplete="new-password"></label>
      <button class="btn primary" data-act="auth-password">更改密碼</button><small class="hint">已認證的裝置不受影響。</small></form></details>
    <details class="box"><summary>停用裝置認證</summary><form id="offForm" onsubmit="return false" style="margin-top:10px">
      <p class="hint">停用後任何人有網址都可以開啟，所有裝置的認證紀錄會刪除。</p>
      <label class="field"><span>輸入密碼確認</span><input type="password" name="pass" autocomplete="current-password"></label>
      <button class="btn danger" data-act="auth-disable">停用</button></form></details>
    <div class="sheet-foot"><span class="grow"></span><button class="btn" data-act="close">完成</button></div>`;
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>${icon("lock")} 裝置認證</h2><button class="btn ghost" data-act="close">✕</button></div>${body}</div>`;
}
// ---------- 連接緞帶小金庫：產生同步密鑰，讓記帳程式把支出同步到旅程 ----------
async function openIngest(newKey) {
  const sheet = $("#sheet");
  sheet.className = "sheet";
  let st = { enabled: false };
  try { const r = await fetch("/api/ingest/status"); st = await r.json(); } catch {}
  const row = (label, val, k) => `<label class="field"><span>${label}</span><div style="display:flex;gap:8px"><input type="text" readonly value="${esc(val)}" style="flex:1;min-width:0"><button class="btn" data-act="ingest-copy" data-id="${esc(val)}">複製</button></div></label>`;
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>${icon("wallet")} 連接緞帶小金庫</h2><button class="btn ghost" data-act="close">✕</button></div>
    <p class="hint" style="margin:-6px 0 12px">在緞帶小金庫記支出時剔選「旅行手帳」，支出就會同步到你選擇的旅程（按日期放入對應的一天）。把下面的網址和密鑰貼到緞帶小金庫「設定 → 同步到旅行手帳」。</p>
    ${row("網址", location.origin)}
    ${newKey ? row("同步密鑰（只會顯示一次）", newKey) : `<p class="hint">${st.enabled ? `已產生密鑰（${new Date(st.created).toLocaleDateString("zh-HK")}）。重新產生後，緞帶小金庫要換上新密鑰。` : "未產生密鑰。"}</p>`}
    <div class="sheet-foot">${st.enabled ? `<button class="btn danger" data-act="ingest-off">停用</button>` : ""}<span class="grow"></span><button class="btn" data-act="close">關閉</button>${newKey ? "" : `<button class="btn primary" data-act="ingest-gen">${st.enabled ? "重新產生密鑰" : "產生密鑰"}</button>`}</div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
}
// ---------- 連接 Claude（MCP 連接器） ----------
async function openMcp(url) {
  const sheet = $("#sheet");
  sheet.className = "sheet";
  let st = { enabled: false };
  try { const r = await fetch("/api/mcp/key"); st = await r.json(); } catch {}
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>${icon("sparkles")} 連接 Claude</h2><button class="btn ghost" data-act="close">✕</button></div>
    <p class="hint" style="margin:-6px 0 12px">連接後，可以叫 Claude 直接查看、加入和修改行程。在 Claude「設定 → 連接器 → 新增自訂連接器」貼上網址，不需要登入。</p>
    ${url ? `<label class="field"><span>連接器網址（只會顯示一次）</span><div style="display:flex;gap:8px"><input type="text" readonly value="${esc(url)}" style="flex:1;min-width:0"><button class="btn" data-act="ingest-copy" data-id="${esc(url)}">複製</button></div></label>
      <p class="hint">網址等同密碼，不要分享給其他人。</p>`
      : `<p class="hint">${st.enabled ? `已連接（${new Date(st.created).toLocaleDateString("zh-HK")} 產生）。重新產生後，舊網址會立即失效。` : "未產生連接器網址。"}</p>`}
    <div class="sheet-foot">${st.enabled ? `<button class="btn danger" data-act="mcp-off">停用</button>` : ""}<span class="grow"></span><button class="btn" data-act="close">關閉</button>${url ? "" : `<button class="btn primary" data-act="mcp-gen">${st.enabled ? "重新產生網址" : "產生網址"}</button>`}</div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
}
// ---------- 離線使用：預先下載所有旅程和圖片 ----------
async function prepareOffline() {
  const sheet = $("#sheet");
  sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>${icon("download")} 準備離線使用</h2><button class="btn ghost" data-act="close">✕</button></div>
    <p class="hint" id="offMsg">準備中…</p><div class="track wide"><div class="fill" id="offBar" style="width:0"></div></div>
    <div class="sheet-foot"><span class="grow"></span><button class="btn" data-act="close">完成</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
  const msg = (t, f) => { const m = $("#offMsg"), b = $("#offBar"); if (m) m.innerHTML = t; if (b && f != null) b.style.width = Math.round(f * 100) + "%"; };
  let persisted = false;
  try { persisted = navigator.storage && navigator.storage.persist ? await navigator.storage.persist() : false; } catch {}
  try {
    // 所有旅程
    const list = (await (await fetch("/api/trips", { cache: "no-store" })).json()).trips || [];
    const docs = [];
    for (const t of list) {
      msg(`下載旅程「${esc(t.title)}」…`);
      const r = await fetch("/api/trips/" + encodeURIComponent(t.id), { cache: "no-store" }); if (!r.ok) continue;
      const data = await r.json(); docs.push(data.doc);
      if (t.id !== S.tripId || !S.pending) { ls.set(`trip.${t.id}.doc`, JSON.stringify(data.doc)); ls.set(`trip.${t.id}.version`, String(data.version)); }
    }
    // 所有圖片（旅行相片、行程圖片）
    const ids = new Set();
    JSON.stringify(docs, (k, v) => { if ((k === "photos") && Array.isArray(v)) v.forEach((x) => ids.add(x)); return v; });
    const all = [...ids];
    // 地圖程式庫
    await Promise.all(["https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js", "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css"].map((u) => fetch(u).catch(() => null)));
    let done = 0, fail = 0;
    const next = async () => { while (all.length) { const id = all.shift(); try { const r = await fetch(photoUrl(id)); if (!r.ok) fail++; await r.blob(); } catch { fail++; } done++; msg(`下載圖片 ${done} / ${ids.size}…`, done / Math.max(1, ids.size)); } };
    await Promise.all([next(), next(), next(), next()]);
    msg(`✓ 完成：${list.length} 個旅程、${ids.size - fail} 張圖片已存在這部裝置。<br>沒有網絡時也可以開啟網站查看行程和圖片；離線時的修改會在恢復連線後自動上傳。<br><small>地圖底圖只會保存看過的範圍。${persisted ? "" : "瀏覽器長時間不用時有機會清除快取，出發前可以再按一次。"}</small>`, 1);
  } catch (e) { msg(`⚠ 未能完成：${esc(e.message)}（需要網絡）`); }
}

// ---------- PDF 手冊（排版好的列印頁，用系統「列印 → 儲存為 PDF」） ----------
function openPdfOptions() {
  const sheet = $("#sheet");
  sheet.className = "sheet";
  const days = S.doc.days.filter((d) => d.kind === "day");
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>匯出 PDF 手冊</h2><button class="btn ghost" data-act="close">✕</button></div>
    <form id="pdfForm" onsubmit="return false">
      <div class="field"><span>包括哪幾天</span>${days.map((d) => `<label class="checkline"><input type="checkbox" name="day" value="${esc(d.id)}" checked><span>${esc(d.label)} · ${esc(d.title || "")}</span></label>`).join("")}</div>
      <div class="field"><span>內容</span>
        <label class="checkline"><input type="checkbox" name="details" checked><span>詳情（地址、交通、營業時間）</span></label>
        <label class="checkline"><input type="checkbox" name="notes" checked><span>備注頁（住宿等，不包括備選地點）</span></label>
        <label class="checkline"><input type="checkbox" name="alts"><span>備選方案及其他分叉路線</span></label>
        <label class="checkline"><input type="checkbox" name="money" checked><span>消費及支出表</span></label>
        <label class="checkline"><input type="checkbox" name="photos"><span>圖片<small>檔案會比較大</small></span></label>
        <label class="checkline"><input type="checkbox" name="links" checked><span>連結（列出網址）</span></label>
      </div>
    </form>
    <p class="hint">按「產生手冊」後會開啟排版好的頁面，再按「列印／儲存為 PDF」。iPhone：在列印畫面按「分享」→「儲存到檔案」即可得到 PDF。</p>
    <div class="sheet-foot"><span class="grow"></span><button class="btn" data-act="close">取消</button><button class="btn primary" data-act="pdf-make">產生手冊</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
}
function handbookHTML(o, mode) {
  const m = S.doc.meta || {};
  const cur = localCur();
  const fmtCost = (c) => {
    if (!c || (c.plan == null && c.actual == null)) return "";
    const one = (lbl, n) => { if (n == null) return ""; const h = (c.cur || cur) !== "HKD" ? toHKD(n, c.cur || cur) : null; return `${lbl} ${money(n, c.cur || cur)}${h != null ? `（≈${money(h, "HKD")}）` : ""}`; };
    return `<div class="cost">💴 ${[one("預計", c.plan), one("實際", c.actual)].filter(Boolean).join("　")}</div>`;
  };
  const block = (it, sub) => {
    const v = V(it), type = v.type || "place", cat = catOf(type);
    const links = (v.links || []).filter((l) => safeUrl(l.url));
    let h = `<div class="it ${sub ? "sub" : ""} t-${cat[2]}"><div class="tm">${it.start != null ? timeLabel(it) : ""}${it.locked ? "<br><small>固定</small>" : ""}</div><div class="bd">
      <div class="ti"><span class="cat">${cat[0]}</span>${esc(v.title || "（未命名）")}</div>
      ${summaryOf(v) && !o.details ? `<div class="su">${esc(summaryOf(v))}</div>` : ""}
      ${o.details && v.details ? `<div class="de">${esc(v.details)}</div>` : ""}
      ${o.money ? fmtCost(v.cost) : ""}
      ${o.links && links.length ? `<div class="ln">${links.map((l) => `${isMapLink(l) ? "📍" : "🔗"} ${esc(l.label || "")}<span class="url">${esc(l.url)}</span>`).join("<br>")}</div>` : ""}
      ${o.photos && (v.photos || []).length ? `<div class="ph">${v.photos.map((p) => `<img src="${location.origin}${photoUrl(p)}">`).join("")}</div>` : ""}
      ${o.alts && it.variants.length > 1 ? `<div class="al">備選方案：${it.variants.map((x, k) => `${planLetter(k)}. ${esc(x.title)}${k === (it.active || 0) ? "（目前）" : ""}`).join("　")}</div>` : ""}
    </div></div>`;
    for (const c of it.children || []) h += block(c, true);
    return h;
  };
  let html = `<section class="cover"><div class="k">${esc(m.dates || "")}</div><h1>${esc(m.name || m.title || "")}</h1><div class="s">${esc(m.subtitle || m.title || "")}</div>
    <ol class="toc">${S.doc.days.filter((d) => d.kind === "day" && o.days.includes(d.id)).map((d) => `<li><b>${esc(d.label)}</b> ${esc(d.title || "")}<span>${esc(d.subtitle || "")}</span></li>`).join("")}</ol></section>`;
  if (o.notes) for (const d of S.doc.days.filter((x) => x.kind !== "day" && !isIdeas(x) && x.items.length)) {
    html += `<section class="day"><h2><span>${esc(d.label)}</span>${esc(d.title || "")}</h2>${d.items.map((it) => block(it)).join("")}</section>`;
  }
  for (const d of S.doc.days.filter((x) => x.kind === "day" && o.days.includes(x.id))) {
    html += `<section class="day"><h2><span>${esc(d.label)}${d.sub ? " · " + esc(d.sub) : ""}</span>${esc(d.title || "")}</h2>${d.subtitle ? `<p class="ds">${esc(d.subtitle)}</p>` : ""}`;
    for (const n of d.items) {
      if (isBranch(n)) {
        const r = activeRoute(n);
        html += `<div class="br">⑂ 分叉路線：${esc(r.name || "目前路線")}${o.alts && n.routes.length > 1 ? `<small>（其他：${n.routes.filter((x) => x !== r).map((x) => esc(x.name || "未命名")).join("、")}）</small>` : ""}</div>`;
        html += r.items.map((it) => block(it)).join("");
        if (o.alts) for (const other of n.routes.filter((x) => x !== r)) {
          html += `<div class="br alt">⑂ 另一路線：${esc(other.name || "未命名")}</div>${other.items.map((it) => block(it)).join("")}`;
        }
        html += `<div class="br end">⑂ 路線匯合</div>`;
      } else html += block(n);
    }
    html += `</section>`;
  }
  if (o.money) {
    const rows = costRows().filter((r) => !r.day || r.day.kind !== "day" || o.days.includes(r.day.id));
    if (rows.length) {
      const p = sumHK(rows, "plan").s, a = sumHK(rows, "actual").s;
      html += `<section class="day money"><h2><span>支出</span>旅行支出表</h2>
        <p class="ds">預計合計 ${money(p, "HKD")}　實際合計 ${money(a, "HKD")}${m.rate && cur !== "HKD" ? `　（1 ${cur} = ${m.rate.toFixed(4)} HKD）` : ""}</p>
        <table><thead><tr><th>日期</th><th>項目</th><th>預計</th><th>實際</th></tr></thead><tbody>
        ${rows.map((r) => `<tr><td>${esc(r.day ? r.day.label : "全程")}</td><td>${esc(r.title)}</td><td>${r.plan != null ? money(r.plan, r.cur) : ""}</td><td>${r.actual != null ? money(r.actual, r.cur) : ""}</td></tr>`).join("")}
        </tbody></table></section>`;
    }
  }
  const css = `@page{size:A4;margin:14mm 13mm}*{box-sizing:border-box}body{margin:0;font:10.5pt/1.6 -apple-system,"PingFang TC","Noto Sans TC",sans-serif;color:#2f2838;background:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact}
  .bar{position:sticky;top:0;display:flex;gap:10px;align-items:center;justify-content:space-between;padding:12px 16px;background:#f6f4f0;border-bottom:1px solid #e9e2eb;font-size:14px;z-index:2}
  .bar button{border:0;background:#72598e;color:#fff;border-radius:10px;padding:10px 14px;font-size:15px;white-space:nowrap}.bar .back{background:#fff;color:#72598e;border:1px solid #e9e2eb}.bar .bt{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:center}
  .wrap{max-width:780px;margin:0 auto;padding:16px}
  .cover{padding:40px 0 24px;border-bottom:2px solid #72598e;margin-bottom:10px;page-break-after:always}
  .cover .k{letter-spacing:3px;font-size:9pt;color:#877d8d}.cover h1{font:400 46pt/1.1 Georgia,serif;margin:10px 0 6px}.cover .s{color:#72598e;letter-spacing:3px}
  .toc{margin:36px 0 0;padding:0;list-style:none}.toc li{padding:10px 0;border-bottom:1px solid #e9e2eb}.toc b{color:#72598e;margin-right:10px}.toc span{display:block;color:#877d8d;font-size:9.5pt}
  .day{page-break-before:always;break-before:page;margin-top:64px;padding-top:30px;border-top:3px solid #ece5f1}.day:first-of-type{page-break-before:auto}
  .day h2{margin-bottom:8px}.day .ds{margin-bottom:18px}
  h2{font-size:17pt;margin:0 0 4px;display:flex;gap:12px;align-items:baseline}h2 span{font-size:10pt;color:#fff;background:#72598e;border-radius:6px;padding:2px 9px;letter-spacing:1px;white-space:nowrap}
  .ds{color:#877d8d;margin:0 0 12px}
  .it{display:flex;gap:12px;padding:9px 0;border-bottom:1px solid #eee8f0;page-break-inside:avoid}.it.sub{padding-left:22px}.it.sub .ti{font-size:10.5pt}
  .tm{flex:0 0 88px;font-weight:700;font-variant-numeric:tabular-nums;color:#a0603a;font-size:10pt}.tm small{font-weight:400;color:#877d8d}
  .bd{flex:1;min-width:0}.ti{font-weight:700;font-size:11.5pt}.cat{display:inline-block;font-size:8pt;font-weight:500;border-radius:5px;padding:0 6px;margin-right:6px;vertical-align:1px;background:#ece5f1;color:#72598e}
  .t-food .cat{background:#f6e9e0;color:#a86c49}.t-transport .cat{background:#eeedf2;color:#6f6a80}.t-shop .cat{background:#e6efe9;color:#4f7a61}.t-stay .cat{background:#e4edf4;color:#456c8c}.t-flight .cat{background:#f2ebe3;color:#8d7358}.t-info .cat{background:#eeedf2;color:#6c6880}
  .t-transport .ti{font-weight:500;color:#5b5266}
  .su{color:#877d8d;font-size:9.5pt}.de{white-space:pre-wrap;font-size:9.5pt;color:#3f374a;margin-top:3px}.cost{font-size:9.5pt;margin-top:3px}
  .ln{font-size:8.5pt;color:#5b5266;margin-top:4px;word-break:break-all}.ln .url{display:block;color:#9a91a3;margin-bottom:2px}
  .al{font-size:9pt;color:#72598e;margin-top:3px}.ph{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.ph img{max-width:48%;max-height:240px;border-radius:6px}
  .br{margin:12px 0 4px;padding:6px 10px;background:#ece5f1;color:#72598e;border-radius:6px;font-size:9.5pt;font-weight:600}.br small{font-weight:400}.br.alt{background:#f6f4f0}.br.end{background:none;padding:2px 0;font-weight:400}
  table{width:100%;border-collapse:collapse;font-size:9.5pt}th,td{border-bottom:1px solid #eee8f0;padding:6px 4px;text-align:left}th{color:#877d8d;font-weight:500}td:nth-child(3),td:nth-child(4),th:nth-child(3),th:nth-child(4){text-align:right;white-space:nowrap}
  @media print{.bar{display:none}.wrap{padding:0;max-width:none}.day{margin-top:0;padding-top:6mm;border-top:0}}
  ${mode === "pdf" ? `.wrap{max-width:none;width:718px;padding:0;margin:0}.day{margin-top:0;padding-top:0;border-top:0}.cover{border-bottom:2px solid #72598e}` : ""}`;
  if (mode) return `<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${css}</style>${mode === "pdf" ? `<script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"><\/script>` : ""}</head><body><div class="wrap">${html}</div></body></html>`;
  return `<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(m.title || "旅行手冊")}</title><style>${css}</style></head>
    <body><div class="bar"><button class="back" onclick="if(window.opener){window.close()}setTimeout(function(){location.href='${location.origin}/'},150)">← 返回行程</button><span class="bt">${esc(m.title || "旅行手冊")}</span><button onclick="window.print()">列印／儲存為 PDF</button></div><div class="wrap">${html}</div>
    <script>window.addEventListener("load",function(){setTimeout(function(){window.print()},400)})<\/script></body></html>`;
}
// 產生手冊：先在網站內預覽，再「儲存 PDF」（直接產生 PDF 檔，iPhone 主畫面 App 也可以用）
let HB = null;
function makeHandbook() {
  const f = $("#pdfForm");
  const o = { days: $$("#pdfForm [name=day]:checked").map((x) => x.value), details: f.details.checked, notes: f.notes.checked, alts: f.alts.checked, money: f.money.checked, photos: f.photos.checked, links: f.links.checked };
  if (!o.days.length) { $$(".field-err").forEach((x) => x.remove()); f.querySelector(".field").insertAdjacentHTML("beforeend", `<small class="field-err">⚠ 請至少選擇一天</small>`); return; }
  closeSheet();
  HB = o;
  const m = S.doc.meta || {};
  let v = $("#hbView");
  if (!v) { v = document.createElement("div"); v.id = "hbView"; v.className = "hbview"; document.body.appendChild(v); }
  v.innerHTML = `<div class="hbbar"><button class="btn" data-act="hb-close">← 返回</button><span>${esc(m.title || "旅行手冊")}</span><button class="btn primary" data-act="hb-pdf">${icon("download")}儲存 PDF</button></div>
    <div class="hbmsg" id="hbMsg" hidden></div><iframe id="hbFrame" title="手冊預覽"></iframe>`;
  v.hidden = false; document.body.style.overflow = "hidden";
  $("#hbFrame").srcdoc = handbookHTML(o, "view");
}
async function handbookPDF() {
  const msg = (t) => { const m = $("#hbMsg"); if (m) { m.hidden = !t; m.innerHTML = t; } };
  const btn = $("[data-act=hb-pdf]"); if (btn) btn.disabled = true;
  try {
    msg("準備中…");
    await loadScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js");
    // 用固定寬度的隱藏框排版（A4 內容寬約 718px）
    const fr = document.createElement("iframe");
    fr.style.cssText = "position:fixed;left:-10000px;top:0;width:718px;height:1200px;border:0";
    document.body.appendChild(fr);
    await new Promise((res) => { fr.onload = res; fr.srcdoc = handbookHTML(HB, "pdf"); });
    const doc = fr.contentDocument;
    if (!fr.contentWindow.html2canvas) throw new Error("未能載入 PDF 工具（需要網絡）");
    await Promise.all([...doc.images].map((im) => im.complete ? 0 : new Promise((r) => { im.onload = im.onerror = r; })));
    if (doc.fonts && doc.fonts.ready) await doc.fonts.ready;
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ unit: "mm", format: "a4", compress: true });
    const M = 13, PW = 210 - M * 2, PH = 297 - M * 2;
    const W = 718, pageH = Math.floor(W * PH / PW);
    const secs = [...doc.querySelectorAll(".wrap > section")];
    let first = true;
    for (let k = 0; k < secs.length; k++) {
      msg(`產生 PDF… ${k + 1} / ${secs.length}`);
      const sec = secs[k];
      const top0 = sec.getBoundingClientRect().top;
      const H = Math.ceil(sec.scrollHeight);
      // 分頁位置：盡量在項目之間分頁
      const cuts = [...sec.querySelectorAll(":scope > *, tr, .it")].map((e) => Math.round(e.getBoundingClientRect().bottom - top0)).filter((y) => y > 0 && y < H).sort((a, b) => a - b);
      let scale = 2; while (W * scale * H * scale > 15e6 && scale > 0.8) scale -= 0.2;
      const canvas = await fr.contentWindow.html2canvas(sec, { scale, backgroundColor: "#ffffff", useCORS: true, logging: false, windowWidth: W, width: W });
      let y = 0;
      while (y < H - 2) {
        let end = Math.min(H, y + pageH);
        if (end < H) { const c = cuts.filter((v) => v > y + pageH * 0.5 && v <= y + pageH); if (c.length) end = c[c.length - 1]; }
        const part = document.createElement("canvas");
        part.width = canvas.width; part.height = Math.max(1, Math.round((end - y) * scale));
        part.getContext("2d").drawImage(canvas, 0, Math.round(y * scale), canvas.width, part.height, 0, 0, canvas.width, part.height);
        if (!first) pdf.addPage(); first = false;
        pdf.addImage(part.toDataURL("image/jpeg", 0.88), "JPEG", M, M, PW, (end - y) * PW / W);
        y = end;
      }
    }
    fr.remove();
    const name = ((S.doc.meta && S.doc.meta.title) || "旅行手冊").replace(/[\\/:*?"<>|]/g, "") + ".pdf";
    const blob = pdf.output("blob");
    const file = new File([blob], name, { type: "application/pdf" });
    msg("");
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: name }); }
      catch (e) { if (e.name !== "AbortError") throw e; }
    } else {
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 60000);
      msg(`已下載「${esc(name)}」。`);
    }
  } catch (e) { msg(`⚠ 未能產生 PDF：${esc(e.message || String(e))}`); }
  finally { if (btn) btn.disabled = false; }
}
function openTripSettings() {
  const m = S.doc.meta || {};
  const sheet = $("#sheet");
  sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>旅程設定</h2><button class="btn ghost" data-act="close">✕</button></div>
    <form id="tripForm" onsubmit="return false">
      <label class="field"><span>旅程名稱（菜單顯示）</span><input type="text" name="title" value="${esc(m.title || "")}" placeholder="例如：大阪之旅"></label>
      <div class="grid2"><label class="field"><span>大標題</span><input type="text" name="name" value="${esc(m.name || "")}" placeholder="Osaka."></label>
      <label class="field"><span>副標題</span><input type="text" name="subtitle" value="${esc(m.subtitle || "")}" placeholder="大阪旅行手帳"></label></div>
      <label class="field"><span>日期文字</span><input type="text" name="dates" value="${esc(m.dates || "")}" placeholder="23—25 OCTOBER 2026"></label>
      <div class="grid2"><label class="field"><span>當地貨幣</span><select name="currency">${Object.keys(CUR).map((k) => `<option value="${k}" ${k === (m.currency || "JPY") ? "selected" : ""}>${CUR_NAME[k]} ${k}</option>`).join("")}</select></label>
      <label class="field"><span>匯率（1 當地貨幣 = ? 港幣）</span><input type="text" inputmode="decimal" name="rate" value="${m.rate ?? ""}" placeholder="自動取得"></label></div>
      <label class="checkline"><input type="checkbox" name="rateAuto" ${m.rateManual ? "" : "checked"}><span>自動更新匯率<small>每 12 小時從網上更新一次；取消勾選就會一直使用你輸入的匯率。</small></span></label>
    </form>
    <div class="sheet-foot"><span class="grow"></span><button class="btn" data-act="close">取消</button><button class="btn primary" data-act="trip-save">儲存</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
}
const WEEK = ["日", "一", "二", "三", "四", "五", "六"];
const MONTHS = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];
function openTripNew() {
  const today = new Date(); const iso = today.toISOString().slice(0, 10);
  const sheet = $("#sheet");
  sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>新增旅程</h2><button class="btn ghost" data-act="close">✕</button></div>
    <form id="newTripForm" onsubmit="return false">
      <label class="field"><span>旅程名稱</span><input type="text" name="title" placeholder="例如：東京之旅"></label>
      <div class="grid2"><label class="field"><span>大標題</span><input type="text" name="name" placeholder="Tokyo."></label>
      <label class="field"><span>副標題</span><input type="text" name="subtitle" placeholder="東京旅行手帳"></label></div>
      <div class="grid2"><label class="field"><span>出發日期</span><input type="date" name="start" value="${iso}"></label>
      <label class="field"><span>天數</span><input type="number" name="days" value="3" min="1" max="30"></label></div>
      <label class="field"><span>當地貨幣</span><select name="currency">${Object.keys(CUR).map((k) => `<option value="${k}" ${k === "JPY" ? "selected" : ""}>${CUR_NAME[k]} ${k}</option>`).join("")}</select></label>
      <p class="hint">會自動建立每一天的分頁，以及「住宿」和「備選地點」兩個備注頁。之後可以隨時增減。</p>
    </form>
    <div class="sheet-foot"><span class="grow"></span><button class="btn" data-act="close">取消</button><button class="btn primary" data-act="trip-create">建立旅程</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
  setTimeout(() => $("#newTripForm [name=title]").focus(), 60);
}
function buildTripDoc(f) {
  const title = f.title.value.trim() || "新旅程";
  const n = Math.max(1, Math.min(30, parseInt(f.days.value, 10) || 1));
  const start = f.start.value ? new Date(f.start.value + "T00:00:00") : new Date();
  const dates = [];
  for (let i = 0; i < n; i++) { const x = new Date(start); x.setDate(start.getDate() + i); dates.push(x); }
  const a = dates[0], b = dates[dates.length - 1];
  const dateText = a.getMonth() === b.getMonth()
    ? `${a.getDate()}${n > 1 ? "—" + b.getDate() : ""} ${MONTHS[a.getMonth()]} ${a.getFullYear()}`
    : `${a.getDate()} ${MONTHS[a.getMonth()].slice(0, 3)} — ${b.getDate()} ${MONTHS[b.getMonth()].slice(0, 3)} ${b.getFullYear()}`;
  return {
    title,
    meta: { title, name: f.name.value.trim() || title, subtitle: f.subtitle.value.trim(), dates: dateText, currency: f.currency.value, rate: null, rateDate: null },
    migrations: ["d1-plan-b", "plans-to-branch", "trip-meta"],
    expenses: [],
    days: [
      { id: "stay", kind: "info", label: "住宿", sub: "STAY", title: "住宿資料", subtitle: "", items: [] },
      ...dates.map((x, i) => ({ id: "d" + (i + 1) + "-" + uid().slice(0, 4), kind: "day", label: "DAY " + (i + 1),
        sub: String(x.getMonth() + 1).padStart(2, "0") + "." + String(x.getDate()).padStart(2, "0"),
        title: `${x.getMonth() + 1}月${x.getDate()}日・星期${WEEK[x.getDay()]}`, subtitle: "", items: [] })),
      { id: "ideas", kind: "info", label: "備選地點", sub: "IDEAS", title: "備選地點", subtitle: "未排進行程的地點，可以先放這裡", items: [] },
    ],
  };
}

async function openRevisions() {
  const sheet = $("#sheet");
  sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>版本紀錄</h2><button class="btn ghost" data-act="close">✕</button></div><div id="revList" class="hint">載入中…</div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
  try {
    const r = await fetch(API("/revisions"), { cache: "no-store" });
    const { revisions } = await r.json();
    $("#revList").innerHTML = revisions.length ? revisions.map((x) =>
      `<div class="rev"><span>第 ${x.version} 版<br><small class="hint">${new Date(x.created_at).toLocaleString("zh-HK", { hour12: false })}</small></span><button class="btn small" data-act="restore" data-id="${x.id}">還原此版本</button></div>`).join("")
      : "還沒有舊版本。";
  } catch (e) { $("#revList").textContent = "載入失敗：" + e.message; }
}
function setTheme(t) {
  S.theme = t;
  if (t === "auto") { delete document.documentElement.dataset.theme; ls.del("trip.theme"); }
  else { document.documentElement.dataset.theme = t; ls.set("trip.theme", t); }
  requestAnimationFrame(() => { const c = t === "cute" ? "#302536" : getComputedStyle(document.documentElement).getPropertyValue("--p").trim(); if (c) $("#themeColor").setAttribute("content", c); });
}

// ---------- 編輯行程 ----------
let ED = null; // { mode: 'new-main'|'new-child'|'edit', dayId, at, parentId, draft, k, isChild }

function openEditor(opts) {
  let d = day();
  if (opts.mode === "edit") { const f0 = findItem(opts.id); if (f0) d = f0.day; }
  let draft, isChild = false, info = d.kind !== "day";
  if (opts.mode === "edit") {
    const f = findItem(opts.id);
    draft = clone(f.item); isChild = !!f.parent;
  } else if (opts.mode === "new-main") {
    // 找出插入位置前面最近一個有時間的行程（跨越分叉也可以）
    const list = seq(d);
    const pos = insertPos(d, opts.route, opts.at);
    const prevTimed = list.slice(0, pos + 1).reverse().map((x) => x.item).find((x) => x.start != null);
    const firstTimed = list.map((x) => x.item).find((x) => x.start != null);
    let start = info ? null : prevTimed ? endOf(prevTimed) : (firstTimed ? firstTimed.start : 9 * 60);
    if (!info && start == null) start = 9 * 60;
    if (opts.type === "info") start = null;
    draft = newItem(start, opts.type || "place");
    if (opts.type === "info") draft.variants[0].dur = 0;
  } else {
    const f = findItem(opts.id);
    draft = newItem(null); draft.variants[0].dur = 0; isChild = true;
    delete draft.children;
    opts.parentId = f.item.id;
  }
  ED = { ...opts, dayId: d.id, draft, k: draft.active || 0, isChild, info, orig: opts.mode === "edit" ? clone(draft) : null };
  renderEditor();
}

function readForm() {
  const f = $("#edForm"); if (!f) return;
  const v = ED.draft.variants[ED.k];
  v.title = f.tfrom ? joinRoute(f.tfrom.value, f.tto.value) : f.title.value.trim();
  v.summary = f.summary.value.trim();
  const old = v.cost || {};
  const cost = readCost(f); if (cost) if (cost && old.hkd != null && old.actual === cost.actual && old.cur === cost.cur) { cost.hkd = old.hkd; cost.stmt = old.stmt; }
  if (cost) for (const k of ["note", "title", "type", "dayId", "time", "bill"]) if (old[k] != null) cost[k] = old[k];
  if (cost) v.cost = cost; else delete v.cost;
  v.type = f.type.value;
  v.details = f.details.value.replace(/\s+$/, "");
  if (f.stayFrom) { v.stayFrom = f.stayFrom.value || undefined; v.stayTo = f.stayTo.value || undefined; if (v.stayFrom && v.stayTo && v.stayTo < v.stayFrom) v.stayTo = undefined; }
  v.links = readLinkRows();
  if (f.level) ED.level = f.level.value;
  if (f.area) { const a = f.area.value.trim(); if (a) ED.draft.area = a; else delete ED.draft.area; }
  if (!ED.info && f.start) {
    const s = parseHHMM(f.start.value), e = f.end ? parseHHMM(f.end.value) : null;
    if (f.tdur) { const m = parseInt(f.tdur.value, 10); v.dur = m >= 0 ? m : 0; }
    if (s == null) ED.draft.start = null;
    else {
      // 凌晨 0:00–5:59 而且原本已是翌日（或前面有晚上的行程）才算翌日，其他時間都是當日
      const base = s < NEXTDAY_END && ED.orig && ED.orig.start != null && (ED.orig.start >= 1440 || ED.orig.start >= 1080) ? 1440 : 0;
      ED.draft.start = s + base;
    }
    if (f.tdur) { /* 交通：用「交通時間」 */ }
    else if (f.dur && f.dur.value !== "") { const m = parseInt(f.dur.value, 10); v.dur = m >= 0 ? m : 0; }
    else if (s != null && e != null) { let dur = e - s; if (dur < 0) dur += 1440; v.dur = dur; }
    else if (e == null) v.dur = 0;
    if (f.locked) ED.draft.locked = f.locked.checked;
  }
  if (v.type === "info") { ED.draft.start = null; v.dur = 0; ED.draft.locked = false; ED.draft.done = false; }
  else if (!ED.info && ED.draft.start == null && !ED.isChild && !f.start) {
    // 由「資訊」改回一般行程：給一個預設時間
    const d = S.doc.days.find((x) => x.id === ED.dayId); const list = seq(d).map((x) => x.item); const i = list.findIndex((x) => x.id === ED.draft.id);
    const prev = list.slice(0, i < 0 ? list.length : i).reverse().find((x) => x.start != null);
    ED.draft.start = prev ? endOf(prev) : 9 * 60; if (!v.dur) v.dur = 60;
  }
  if (f.photoMode.value === "auto") delete ED.draft.photoMode; else ED.draft.photoMode = f.photoMode.value;
}

// 交通：標題拆成「起點 → 終點」
function splitRoute(t) {
  const parts = (t || "").split(/\s*(?:→|->|⇒|➡|➔|＞)\s*/);
  return [parts[0] || "", parts.slice(1).join(" → ")];
}
const joinRoute = (a, b) => (a = a.trim(), b = b.trim(), a && b ? `${a} → ${b}` : a || b);
function arrText(start, dur) {
  if (start == null || !(dur > 0)) return "填出發時間和交通時間，會自動計算到達時間；之後改出發時間，到達時間也會跟著變。";
  return `到達時間：<b>${fmt(start + dur)}</b>（${durText(dur)}）`;
}
// 時間旁邊的鎖：鎖定後時間不會被自動改變
const lockBtn = (it) => `<button type="button" class="lockbtn ${it.locked ? "on" : ""}" data-act="ed-lock" aria-pressed="${!!it.locked}" aria-label="${it.locked ? "解除鎖定時間" : "鎖定時間"}">${icon(it.locked ? "lock" : "unlock")}</button>`;
const lockHint = (it) => `<input type="checkbox" name="locked" hidden ${it.locked ? "checked" : ""}><p class="hint lockhint" id="lockHint">${it.locked ? "🔒 時間已鎖定：前面的行程延後、拖放次序或「接上一項」時，這個時間都不會自動改變。" : "航班、訂位等不能改動的時間，可以按時間欄內的 🔓 鎖定。"}</p>`;
function renderEditor() {
  const it = ED.draft, v = it.variants[ED.k];
  const typeInfo = v.type === "info";
  const isTr = v.type === "transport";
  const title = typeInfo ? (ED.mode === "edit" ? "編輯資訊" : "新增資訊") : ED.mode === "edit" ? (ED.isChild ? "編輯子行程" : "編輯行程") : ED.mode === "new-child" ? "新增子行程" : "新增主行程";
  const isMainInDay = !ED.info && !ED.isChild && !typeInfo;
  const showRipple = isMainInDay;
  const rippleLabel = ED.mode === "edit" ? "時間或長度改變時，之後的行程跟著移動" : "自動把之後的行程延後";
  const sheet = $("#sheet");
  sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body" role="dialog" aria-label="${title}">
    <div class="sheet-head"><h2>${title}</h2><button class="btn ghost" data-act="close">✕</button></div>
    ${ED.isChild ? `<p class="hint">子行程顯示在主行程下面，新增或修改都<b>不會</b>改動其他行程的時間。</p>` : ""}
    ${ED.mode === "edit" && twinsOf(ED.draft.id).length ? `<p class="hint twinhint">${icon("branch")} 其他路線（${twinsOf(ED.draft.id).map(([r]) => esc(r.name || "另一條路線")).join("、")}）也有「${esc(V(ED.draft).title)}」，內容會一起更新，只有時間各自不同。</p>` : ""}
    <form id="edForm" autocomplete="off" onsubmit="return false">
      ${it.variants.length > 1 || ED.mode === "edit" ? `<div class="box"><div class="box-title"><span>備選方案</span><button type="button" class="btn small" data-act="ed-add-variant">＋ 新增方案</button></div>
        <div class="vtabs">${it.variants.map((x, k) => `<button type="button" class="chip ${k === ED.k ? "on" : ""}" data-act="ed-variant" data-k="${k}">${String.fromCharCode(65 + k)}・${esc(x.title || "未命名")}</button>`).join("")}</div>
        <p class="hint">儲存時，目前正在編輯的方案會設為「使用中」。${it.variants.length > 1 ? `<button type="button" class="btn small danger" data-act="ed-del-variant" style="margin-left:6px">刪除此方案</button>` : ""}</p></div>` : ""}
      ${isTr ? (() => { const [a, b] = splitRoute(v.title); return `<div class="field"><span>路線（起點 → 終點）</span><div class="trow">
        <input type="text" name="tfrom" value="${esc(a)}" placeholder="起點，例如：酒店"><span class="tarrow">→</span><input type="text" name="tto" value="${esc(b)}" placeholder="終點，例如：KITTE大阪"></div></div>`; })()
        : `<label class="field"><span>標題</span><input type="text" name="title" value="${esc(v.title)}" placeholder="例如：大阪城公園"></label>`}
      <label class="field"><span>簡介（顯示在標題下面，可留空）</span><input type="text" name="summary" value="${esc(v.summary || "")}" placeholder="例如：梅田・神社參拜與御守"></label>
      ${levelField()}
      ${(() => { const dd = S.doc.days.find((x) => x.id === ED.dayId); if (!dd || !isIdeas(dd)) return ""; const auto = detectArea(ED.draft); const known = [...new Set(dd.items.map(areaOf).filter((x) => x !== "其他"))];
        return `<label class="field"><span>地區（用來分組${auto ? `，自動判斷為「${esc(auto)}」` : ""}）</span><input type="text" name="area" list="areaList" value="${esc(ED.draft.area || "")}" placeholder="${esc(auto || "例如：梅田、難波、心齋橋")}"><datalist id="areaList">${known.map((a) => `<option value="${esc(a)}">`).join("")}</datalist></label>`; })()}
      <label class="field"><span>類型</span><select name="type">${Object.entries(TYPES).map(([k, t]) => `<option value="${k}" ${k === v.type ? "selected" : ""}>${t}</option>`).join("")}</select></label>
      <label class="field"><span>這個行程的圖片顯示方式（個別圖片可再按下方標籤設定）</span><select name="photoMode">${[["auto", "跟隨整體設定"], ["full", "永遠顯示大圖"], ["thumb", "永遠顯示縮圖"]].map(([k, t]) => `<option value="${k}" ${k === (it.photoMode || "auto") ? "selected" : ""}>${t}</option>`).join("")}</select></label>
      ${typeInfo ? `<p class="hint">資訊不佔時間，不會影響前後行程的時間。</p>` : ""}
      ${v.type === "stay" ? (() => { const stays = tripStays(ED.draft.id); const d0 = S.doc.days.filter((x) => x.kind === "day"); const first = d0[0] && dayDate(d0[0]), last = d0.length && dayDate(d0[d0.length - 1]);
        return `<div class="box"><div class="box-title"><span>${icon("bed")} 住宿期間</span>${v.stayFrom && v.stayTo && nights(v.stayFrom, v.stayTo) > 0 ? `<span class="hint">${nights(v.stayFrom, v.stayTo)} 晚</span>` : ""}</div>
        ${(() => { const onDay = (S.doc.days.find((x) => x.id === ED.dayId) || {}).kind === "day"; const f0 = v.stayFrom || (!onDay && first) || "", t0 = v.stayTo || (!onDay && !v.stayFrom && last && last !== first ? last : "") || "";
          return `<div class="grid2"><label class="field"><span>入住日期</span><input type="date" name="stayFrom" value="${esc(f0)}"></label>
        <label class="field"><span>退房日期</span><input type="date" name="stayTo" value="${esc(t0)}"></label></div>`; })()}
        ${stays.length ? `<div class="field"><span>套用這個旅程的住宿資料</span><div class="vtabs">${stays.map((x) => `<button type="button" class="chip ${v.stayRef === x.id ? "on" : ""}" data-act="ed-stay" data-id="${esc(x.id)}">${icon("bed")} ${esc(V(x).title)}</button>`).join("")}</div><small class="hint">會帶入名稱、地址、地圖連結和住宿期間。</small></div>` : ""}</div>`; })() : ""}
      ${ED.info || typeInfo ? "" : isTr ? `<div class="grid2">
        <label class="field"><span class="tlabel">出發時間${ED.isChild ? "<small>可留空</small>" : ""}</span><span class="tbox lk"><input type="time" name="start" value="${hhmm(it.start)}">${lockBtn(it)}<button type="button" class="tclear" data-act="time-clear" data-name="start" aria-label="清除時間">✕</button></span></label>
        <label class="field"><span>交通時間（分鐘）</span><input type="number" name="tdur" inputmode="numeric" min="0" step="1" value="${v.dur || ""}" placeholder="例如：25"></label>
      </div><p class="hint" id="arrHint">${arrText(it.start, v.dur)}</p>${lockHint(it)}` : `<div class="grid2">
        <label class="field"><span class="tlabel">開始時間${ED.isChild ? "<small>可留空</small>" : ""}</span><span class="tbox lk"><input type="time" name="start" value="${hhmm(it.start)}">${lockBtn(it)}<button type="button" class="tclear" data-act="time-clear" data-name="start" aria-label="清除時間">✕</button></span></label>
        <label class="field"><span class="tlabel">結束時間${ED.isChild ? "<small>可留空</small>" : ""}</span><span class="tbox"><input type="time" name="end" value="${it.start != null && v.dur ? hhmm(it.start + v.dur) : ""}"><button type="button" class="tclear" data-act="time-clear" data-name="end" aria-label="清除時間">✕</button></span></label>
      </div>
      <div class="field durfield"><span>持續時間<small>改開始時間或調換次序時，結束時間按持續時間自動計算；也可以直接改結束時間</small></span>
        <div class="durrow"><input type="number" name="dur" inputmode="numeric" min="0" step="5" value="${v.dur || ""}" placeholder="分鐘"><span class="durunit">分鐘</span>
        ${[15, 30, 45, 60, 90, 120].map((m) => `<button type="button" class="chip durchip" data-act="dur-set" data-id="${m}">${m < 60 ? m + "分" : m / 60 + "小時"}</button>`).join("")}</div></div>
      ${lockHint(it)}
      ${showRipple ? `<label class="checkline"><input type="checkbox" name="ripple" checked><span>${rippleLabel}</span></label>` : ""}`}
      ${costFields(v.cost, [...new Set([localCur(), "HKD", v.cost && v.cost.cur].filter(Boolean))])}
      <label class="field"><span>詳情（按標題展開時顯示）</span><textarea name="details" placeholder="地址、交通、營業時間、備註…">${esc(v.details)}</textarea></label>
      ${linkSection(v, "map")}
      ${linkSection(v, "web")}
      <div class="field"><span>圖片</span><div class="edit-photos" id="edPhotos">${editPhotos(v)}</div></div>
      <input type="file" id="edFile" accept="image/*" multiple hidden>
    </form>
    <div class="sheet-foot">
      ${ED.mode === "edit" ? `<button class="btn danger" data-act="ed-delete">刪除</button>` : ""}
      ${ED.mode === "edit" && !ED.isChild ? (ED.info ? `<button class="btn" data-act="move-in" data-id="${esc(ED.draft.id)}">↩ 加回</button>` : `<button class="btn" data-act="move-out" data-id="${esc(ED.draft.id)}" aria-label="移到備選">↘ 備選</button>`) : ""}
      ${prevMainOf() ? `<button class="btn" data-act="ed-to-child" aria-label="移到子行程：併入「${esc(V(prevMainOf()).title)}」">↳ 子行程</button>` : ""}
      <span class="grow"></span>
      <button class="btn" data-act="close">取消</button>
      <button class="btn primary" data-act="ed-save">儲存</button>
    </div>
  </div>`;
  sheet.className = "sheet";
  sheet.hidden = false;
  document.body.style.overflow = "hidden";
  updateCostPreview();
}
// 地圖、連結：每行分開填「名稱」和「網址」
// 上一個主行程（「移到子行程」用）
function prevMainOf() {
  if (!ED || ED.mode !== "edit" || ED.isChild || ED.info) return null;
  const d = S.doc.days.find((x) => x.id === ED.dayId); if (!d) return null;
  const list = seq(d).map((x) => x.item);
  const i = list.findIndex((x) => x.id === ED.draft.id);
  for (let k = i - 1; k >= 0; k--) if (!isInfo(list[k]) && V(list[k]).type !== "transport") return list[k];
  return null;
}
// 層級：主行程，或某個主行程下的子行程
function levelField() {
  if (ED.info || ED.mode !== "edit" || V(ED.draft).type === "info") return "";
  const d = S.doc.days.find((x) => x.id === ED.dayId);
  const cur = ED.isChild ? (locate(d, ED.draft.id) || {}).parent?.id : "main";
  const parents = seq(d).map((x) => x.item).filter((x) => x.id !== ED.draft.id && !isInfo(x));
  const hasKids = !ED.isChild && (ED.draft.children || []).length;
  return `<label class="field"><span>層級</span><select name="level">
    <option value="main" ${cur === "main" ? "selected" : ""}>主行程（會影響之後的時間）</option>
    ${parents.map((x) => `<option value="${esc(x.id)}" ${cur === x.id ? "selected" : ""}>子行程：放在「${x.start != null ? fmt(x.start) + " " : ""}${esc(V(x).title)}」下面</option>`).join("")}
  </select>${hasKids ? `<small class="hint">改成子行程時，它原本的子行程也會一起移過去。</small>` : ""}</label>`;
}

function linkSection(v, kind) {
  const rows = (v.links || []).filter((l) => (kind === "map") === isMapLink(l));
  if (!rows.length) rows.push({ label: "", url: "", _blank: true });
  const isMap = kind === "map";
  return `<div class="field linkbox"><span>${isMap ? "📍 地圖" : "↗ 連結"}</span>
    ${rows.map((l) => `<div class="lrow" data-kind="${kind}">
      <input type="text" class="l-label" value="${esc(l.label || "")}" placeholder="${isMap ? "地點名稱（例如：露天神社）" : "連結名稱（例如：官方網站）"}">
      <div class="l-url-row"><input type="url" class="l-url" inputmode="url" autocapitalize="off" value="${esc(l.url || "")}" placeholder="${isMap ? "Google 地圖網址（可留空）" : "https://…"}">
      <button type="button" class="l-del" data-act="link-del" aria-label="刪除">✕</button></div>
      ${isMap ? `<input type="text" class="l-addr" value="${esc(l.addr || "")}" placeholder="地址（地圖找不到名稱時用，可留空）">` : ""}</div>`).join("")}
    <button type="button" class="btn small" data-act="link-add" data-kind="${kind}">＋ 新增${isMap ? "地圖" : "連結"}</button>
    ${isMap ? `<small class="hint">只填地點名稱、網址留空時，會自動用 Google 地圖搜尋這個名稱。是日路線的地圖找不到名稱時，會改用地址定位。</small>` : ""}</div>`;
}
function readLinkRows() {
  const out = [];
  for (const row of $$("#edForm .lrow")) {
    const kind = row.dataset.kind;
    const label = row.querySelector(".l-label").value.trim();
    const raw = row.querySelector(".l-url").value.trim();
    const addr = row.querySelector(".l-addr") ? row.querySelector(".l-addr").value.trim() : "";
    if (!label && !raw && !addr) continue;
    let url = normUrl(raw);
    if (kind === "map" && !raw && (label || addr)) url = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(label || addr);
    const o = { kind, label: label || (url ? url.replace(/^https?:\/\/(www\.)?/, "").split("/")[0] : ""), url: url || "", _raw: raw, _row: row };
    if (addr) o.addr = addr;
    // 保留之前的定位結果（名稱或地址改了的話會自動重新定位）
    const old = ED && ED.draft ? (ED.draft.variants[ED.k].links || []).find((l) => l.geo && l.kind === kind && (l.url === o.url || l.label === o.label)) : null;
    if (old) o.geo = old.geo;
    out.push(o);
  }
  return out;
}

function editPhotos(v) {
  return (v.photos || []).map((p, i) => { const m = (v.photoModes && v.photoModes[p]) || "auto";
    return `<div class="ep"><img src="${esc(photoUrl(p))}" alt=""><button type="button" class="x" data-act="ed-del-photo" data-i="${i}">✕</button><button type="button" class="pm ${m}" data-act="ed-photo-mode" data-i="${i}">${MODE_LABEL[m]}</button></div>`; }).join("")
    + (ED.uploading ? `<div class="ep"><div class="ph">上傳中 ${ED.uploading}</div></div>` : "")
    + `<button type="button" class="addphoto" data-act="ed-add-photo">＋ 圖片</button>`;
}
function closeSheet() {
  $("#sheet").hidden = true; $("#sheet").innerHTML = ""; $("#sheet").className = "sheet"; ED = null;
  document.body.style.overflow = "";
}

function fieldError(name, msg) {
  const f = $("#edForm"); const el = typeof name === "string" ? f && f[name] : name;
  $$(".field-err").forEach((x) => x.remove());
  $$(".invalid").forEach((x) => x.classList.remove("invalid"));
  if (el) {
    el.classList.add("invalid");
    const lab = el.closest(".field") || el.parentElement;
    lab.insertAdjacentHTML("beforeend", `<small class="field-err">⚠ ${esc(msg)}</small>`);
    el.scrollIntoView({ block: "center", behavior: "smooth" });
    setTimeout(() => el.focus(), 250);
  }
  toast("未能儲存：" + msg);
}
function validate() {
  const it = ED.draft, v = V(it);
  const f = $("#edForm");
  if (!v.title) return f.tfrom ? ["tfrom", "請輸入起點和終點"] : ["title", "請輸入標題"];
  if (f.start && !ED.isChild && (!ED.level || ED.level === "main") && v.type !== "info" && !ED.info && !f.start.value) return ["start", "請輸入開始時間（主行程需要時間）"];
  if (f.start && f.end && f.end.value && !f.start.value) return ["start", "已填結束時間，請同時填開始時間"];
  for (const l of v.links || []) {
    if (!l.url) return [l._row.querySelector(".l-url"), l.kind === "map" ? "地圖網址格式不正確" : (l._raw ? "網址格式不正確（需要 https:// 開頭）" : "請填寫連結網址")];
  }
  return null;
}

function saveEditor() {
  try {
    readForm();
    const it = ED.draft;
    it.active = ED.k;
    const ripOn = $("#edForm [name=ripple]") ? $("#edForm [name=ripple]").checked : false;
    const bad = validate();
    if (bad) { fieldError(bad[0], bad[1]); return; }
    // 其他備選方案沒有標題
    for (const x of it.variants) x.links = (x.links || []).map(({ kind, label, url, addr, geo }) => ({ kind: kind || (MAP_RE.test(url) ? "map" : "web"), label, url, ...(addr ? { addr } : {}), ...(geo ? { geo } : {}) }));
    const emptyAlt = it.variants.findIndex((x) => !x.title);
    if (emptyAlt >= 0) { ED.k = emptyAlt; renderEditor(); fieldError("title", `備選方案 ${planLetter(emptyAlt)} 未填標題`); return; }
    const E = ED;
    closeSheet();
    commit((doc) => {
      const d = doc.days.find((x) => x.id === E.dayId);
      if (E.mode === "new-main") {
        const arr = E.route ? findRoute(d, E.route).route.items : d.items;
        const at = E.at + 1;
        arr.splice(at, 0, it);
        if (!E.info && ripOn && it.start != null) {
          const list = seq(d), p = list.findIndex((x) => x.item === it);
          const next = list.slice(p + 1).map((x) => x.item).find((x) => x.start != null);
          const delta = next ? endOf(it) - next.start : 0;
          if (delta > 0) { const n = rippleFrom(d, p, delta); if (n) return { msg: `已加入，之後 ${n} 項延後 ${durText(delta)}` }; }
        }
        return { msg: isInfo(it) ? "已加入資訊（時間不變）" : "已加入行程" };
      }
      if (E.mode === "new-child") {
        const p = locate(d, E.parentId).item;
        (p.children = p.children || []).push(it);
        return { msg: "已加入子行程（其他時間不變）" };
      }
      // edit
      const f = locate(d, it.id);
      if (!f) throw new Error("找不到這個行程，可能已被其他裝置刪除");
      const curLevel = f.parent ? f.parent.id : "main";
      if (E.level && E.level !== curLevel) {
        if (E.level === "main") {
          // 子行程 → 主行程：放在原本主行程之後
          f.arr.splice(f.index, 1);
          const pa = locate(d, f.parent.id);
          it.children = [];
          if (it.start == null) it.start = endOf(f.parent) ?? f.parent.start;
          if (!V(it).dur) V(it).dur = 30;
          pa.arr.splice(pa.index + 1, 0, it);
          return { msg: `已改為主行程，放在「${V(f.parent).title}」之後` };
        }
        const target = locate(d, E.level);
        if (!target) throw new Error("找不到要放入的主行程");
        f.arr.splice(f.index, 1);
        const kids = it.children || [];
        delete it.children;
        target.item.children = target.item.children || [];
        target.item.children.push(it, ...kids);
        return { msg: `已改為「${V(target.item).title}」的子行程（其他時間不變）` };
      }
      if (f.parent) { f.arr[f.index] = it; return { msg: "已儲存" }; }
      const oldEnd = endOf(E.orig);
      const oldStart = E.orig.start;
      f.arr[f.index] = it;
      // 主行程的開始時間改變時，子行程跟著移動
      if (oldStart != null && it.start != null && it.start !== oldStart) {
        const dd = it.start - oldStart;
        for (const c of it.children || []) if (c.start != null && (E.orig.children || []).some((o) => o.id === c.id && o.start === c.start)) c.start += dd;
      }
      if (!E.info && ripOn && oldEnd != null && endOf(it) != null) {
        const delta = endOf(it) - oldEnd;
        const n = ripple(d, it, delta);
        if (n) return { msg: `已儲存，之後 ${n} 項${delta > 0 ? "延後" : "提前"} ${durText(Math.abs(delta))}` };
      }
      return { msg: "已儲存" };
    });
  } catch (err) {
    console.error(err);
    toast("儲存失敗：" + (err.message || err));
  }
}

function deleteFromEditor() {
  const E = ED;
  const isMain = !E.isChild && !E.info;
  const sheet = $("#sheet .sheet-foot");
  sheet.innerHTML = `<span class="grow" style="font-size:14px">確定刪除「${esc(V(E.orig).title)}」？</span>
    ${isMain ? `<button class="btn danger" data-act="ed-delete-go" data-pull="1">刪除並提前之後時間</button>` : ""}
    <button class="btn danger" data-act="ed-delete-go">${isMain ? "只刪除" : "刪除"}</button>
    <button class="btn" data-act="close">取消</button>`;
}
// 整理模式的「刪除」按鈕
function openItemDelete(id) {
  const f = findItem(id); if (!f) return;
  const timedMain = !f.parent && f.day.kind === "day" && f.item.start != null && V(f.item).dur;
  const sheet = $("#sheet"); sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>${icon("trash")} 刪除</h2><button class="btn ghost" data-act="close">✕</button></div>
    <p>確定刪除「${esc(V(f.item).title || "（未命名）")}」？${(f.item.children || []).length ? `它的 ${f.item.children.length} 個子行程也會一併刪除。` : ""}刪除後可以按標題旁的復原。</p>
    <div class="sheet-foot"><span class="grow"></span><button class="btn" data-act="close">取消</button>
      ${timedMain ? `<button class="btn danger" data-act="item-del-go" data-id="${esc(id)}">只刪除</button><button class="btn danger" data-act="item-del-go" data-pull="1" data-id="${esc(id)}">刪除並提前之後時間</button>` : `<button class="btn danger" data-act="item-del-go" data-id="${esc(id)}">刪除</button>`}</div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
}
function doItemDelete(id, pull) {
  closeSheet();
  keepAnchor(() => commit(() => {
    const f = findItem(id); if (!f) return;
    if (f.parent) { f.parent.children.splice(f.index, 1); return; }
    const d = f.day, dur = f.item.start != null ? V(f.item).dur || 0 : 0, p = d.kind === "day" ? posOf(d, f.item) : -1;
    f.arr.splice(f.index, 1);
    if (pull && dur && p >= 0) rippleFrom(d, p - 1, -dur);
  }));
}
function doDelete(pull) {
  const E = ED; closeSheet();
  commit((doc) => {
    const d = doc.days.find((x) => x.id === E.dayId);
    const f = locate(d, E.orig.id);
    if (!f) return { msg: "這個行程已不存在" };
    if (f.parent) { f.parent.children.splice(f.index, 1); return { msg: "已刪除子行程" }; }
    const dur = endOf(f.item) != null ? V(f.item).dur : 0;
    const p = posOf(d, f.item);
    f.arr.splice(f.index, 1);
    if (pull && dur && p >= 0) { const n = rippleFrom(d, p - 1, -dur); if (n) return { msg: `已刪除，之後 ${n} 項提前 ${durText(dur)}` }; }
    return { msg: "已刪除" };
  });
}

// ---------- 日子 ----------
function openDayEditor(isNew, kind) {
  const n = S.doc.days.filter((x) => x.kind === "day").length + 1;
  const d = isNew ? (kind === "info" ? { id: uid(), kind: "info", label: "備注", sub: "NOTES", title: "備注", subtitle: "", items: [] }
    : { id: uid(), kind: "day", label: "DAY " + n, sub: "", title: "", subtitle: "", items: [] }) : day();
  const sheet = $("#sheet");
  sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>${isNew ? (d.kind === "info" ? "新增備注頁" : "新增一天") : "編輯分頁"}</h2><button class="btn ghost" data-act="close">✕</button></div>
    ${isNew ? `<p class="hint">${d.kind === "info" ? "備注頁放在第一行（例如住宿、購物清單、注意事項）。" : "新的一天會加在第二行。"}</p>` : ""}
    <form id="dayForm" onsubmit="return false">
      <div class="grid2"><label class="field"><span>分頁名稱</span><input type="text" name="label" value="${esc(d.label)}"></label>
      <label class="field"><span>分頁小字（如 10.26）</span><input type="text" name="sub" value="${esc(d.sub)}"></label></div>
      <label class="field"><span>標題</span><input type="text" name="title" value="${esc(d.title)}" placeholder="10月26日（一）"></label>
      <label class="field"><span>副標題</span><input type="text" name="subtitle" value="${esc(d.subtitle)}"></label>
      <label class="field"><span>類型</span><select name="kind"><option value="day" ${d.kind === "day" ? "selected" : ""}>行程日（有時間軸）</option><option value="info" ${d.kind === "info" ? "selected" : ""}>備注頁（住宿、備選等，放第一行）</option></select></label>
      ${isNew ? "" : `<div class="grid2"><button type="button" class="btn" data-act="day-move" data-dir="-1">← 往左移</button><button type="button" class="btn" data-act="day-move" data-dir="1">往右移 →</button></div>`}
    </form>
    <div class="sheet-foot">${isNew ? "" : `<button class="btn danger" data-act="day-delete">刪除分頁</button>`}<span class="grow"></span>
    <button class="btn" data-act="close">取消</button><button class="btn primary" data-act="day-save" data-new="${isNew ? 1 : ""}" data-id="${esc(d.id)}">儲存</button></div></div>`;
  sheet.hidden = false;
  document.body.style.overflow = "hidden";
}

// ---------- 選單 ----------
// ---------- 移到備選／加回行程 ----------
// 備選地點不分子行程：全部拆成獨立項目
function flattenIdeas(d) {
  if (!d) return false;
  let changed = false;
  for (let i = 0; i < d.items.length; i++) {
    const it = d.items[i];
    if (!(it.children || []).length) continue;
    const kids = it.children; it.children = [];
    d.items.splice(i + 1, 0, ...kids.map((c) => ({ ...c, children: [], locked: false, done: false, from: c.from || it.from, fromDay: it.fromDay, fromStart: c.start ?? it.fromStart })));
    changed = true;
  }
  return changed;
}
function ideasDayOf(doc, create) {
  let d = doc.days.find((x) => x.id === "ideas") || doc.days.find((x) => x.kind === "info" && /備選/.test(x.label + x.title));
  if (!d && create) { d = { id: "ideas", kind: "info", label: "備選地點", sub: "IDEAS", title: "備選地點", subtitle: "未排進行程的地點，可以先放這裡", items: [] }; doc.days.push(d); }
  return d;
}
function openMoveOut(id) {
  const f = findItem(id); if (!f) return;
  const timed = !f.parent && f.item.start != null && V(f.item).dur;
  const sheet = $("#sheet");
  sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>↘ 移到備選地點</h2><button class="btn ghost" data-act="close">✕</button></div>
    <p>「${esc(V(f.item).title)}」會移到「備選地點」，圖片和備選方案都會保留。${f.item.children && f.item.children.length ? `它的 ${f.item.children.length} 個子行程會分拆成獨立的地點。` : ""}之後可以在那裡按「↩ 加回行程」放回任何一天。</p>
    <div class="sheet-foot"><span class="grow"></span><button class="btn" data-act="close">取消</button>
    ${timed ? `<button class="btn" data-act="move-out-go" data-id="${esc(id)}">只移走</button><button class="btn primary" data-act="move-out-go" data-pull="1" data-id="${esc(id)}">移走並提前之後時間</button>`
      : `<button class="btn primary" data-act="move-out-go" data-id="${esc(id)}">移到備選</button>`}</div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
}
function doMoveOut(id, pull) {
  closeSheet();
  commit((doc) => {
    let f = null;
    for (const d of doc.days) { f = locate(d, id); if (f) break; }
    if (!f) return { msg: "找不到這個行程" };
    const d = f.day, it = f.item;
    const dur = !f.parent && it.start != null ? V(it).dur || 0 : 0;
    const p = f.parent ? -1 : posOf(d, it);
    f.arr.splice(f.index, 1);
    let n = 0;
    if (pull && dur && p >= 0) n = rippleFrom(d, p - 1, -dur);
    it.from = `${d.label}${it.start != null ? " " + fmt(it.start) : ""}`;
    it.fromDay = d.id; it.fromStart = it.start;
    it.done = false;
    // 子行程分拆成獨立的地點
    const kids = it.children || [];
    it.children = [];
    const ideas = ideasDayOf(doc, true);
    ideas.items.push(it);
    for (const c of kids) ideas.items.push({ ...c, children: [], locked: false, done: false,
      from: `${d.label}${c.start != null ? " " + fmt(c.start) : ""}・${V(it).title}`, fromDay: d.id, fromStart: c.start ?? it.start });
    flattenIdeas(ideas);
    return { msg: `已移到「備選地點」${n ? `，之後 ${n} 項提前 ${durText(dur)}` : ""}` };
  });
}
// 把圖片文字（或貼上的文字）分析成行程資料
function parsePlaceText(text) {
  const CJK = "぀-ヿ㐀-鿿豈-﫿＀-￯";
  let t = String(text || "").replace(/\r/g, "")
    .replace(new RegExp(`(?<=[${CJK}])[ \\t]+(?=[${CJK}])`, "g"), "") // OCR 在中日文字之間加的空格
    .replace(new RegExp(`(?<=[${CJK}])[ \\t]+(?=[0-9０-９])|(?<=[0-9０-９])[ \\t]+(?=[${CJK}])`, "g"), "")
    .replace(/[：︰]/g, ":");
  const emojiRe = /[\u{1F000}-\u{1FAFF}\u{2300}-\u{23FF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu;
  const raw = t.split("\n").map((l) => l.trim()).filter(Boolean);
  const lines = raw.map((l) => {
    const em = (l.match(emojiRe) || []).join("");
    const body = l.replace(emojiRe, "").replace(/^\s*[:：\-・•]\s*/, "").trim();
    return { l, em, body };
  }).filter((x) => x.body);
  const out = { title: "", address: "", phone: "", hours: "", station: "", closed: "", url: "", price: "", notes: [] };
  const lab = (re, s) => re.test(s);
  const isPhone = (s) => /(\+81[\s-]?|0)\d{1,4}[-‐ー−\s]\d{1,4}[-‐ー−\s]\d{3,4}/.test(s) || /^(電話|TEL|Tel|☎)/i.test(s);
  const isHours = (s) => /\d{1,2}[:：]\d{2}\s*[-~〜～–—]\s*\d{1,2}[:：]\d{2}/.test(s) || /^(營業|営業|時間|Open|OPEN|Hours)/i.test(s);
  const isAddr = (s) => /(都|道|府|県|縣)?.{0,6}[市区區町村郡].{0,20}(\d|丁目|番地?|号|號)/.test(s) || /^(地址|住所|Address|地點)/i.test(s) || /^〒/.test(s);
  const isStation = (s, em) => /🚇|🚉|🚃|🚆|🚄|🚈|🚊/.test(em) || /(駅|站|Station|最寄|車站)/i.test(s) || /^#/.test(s);
  const strip = (s) => s.replace(/^(地址|住所|Address|地點|電話|TEL|營業時間|営業時間|營業|時間|Open|Hours|定休日|休息日|車站|最寄駅|交通)\s*[:：]?\s*/i, "").trim();
  let addrIdx = -1;
  lines.forEach((x, i) => {
    const s = x.body, em = x.em;
    if (!out.url && /https?:\/\//.test(s)) { out.url = s.match(/https?:\/\/\S+/)[0]; return; }
    if (!out.phone && (/☎|📞|📱/.test(em) || isPhone(s)) && /\d{2,}/.test(s)) { out.phone = strip(s); return; }
    if (!out.hours && (/⏰|🕐|🕒|⌚|🕙|⏱/.test(em) || isHours(s))) { out.hours = strip(s); return; }
    if (/定休|休息日|公休|Closed/i.test(s)) { out.closed = strip(s); return; }
    if (!out.address && (/🚗|📍|🏠|🗺|📮/.test(em) || isAddr(s)) && !isStation(s, "")) { out.address = strip(s); addrIdx = i; return; }
    if (!out.station && isStation(s, em)) { out.station = strip(s).replace(/^#\s*/, "").replace(/\s*#\s*/g, "、"); return; }
    if (/[¥￥]\s?\d|円|預算|価格|price/i.test(s)) { out.price = strip(s); return; }
    // 地址換行：接在地址後面、不是其他資料的短行
    if (addrIdx === i - 1 && !em && s.length <= 20 && out.title) { out.address += s; addrIdx = i; return; }
    if (!out.title) { out.title = s; return; }
    out.notes.push(s);
  });
  if (!out.title && out.address) out.title = out.address;
  const all = raw.join(" ");
  out.type = /鮨|寿司|壽司|すし|ラーメン|らーめん|拉麵|拉面|うどん|そば|蕎麦|丼|焼肉|燒肉|焼き|食堂|居酒屋|カフェ|喫茶|珈琲|コーヒー|cafe|café|レストラン|餐廳|餐|料理|食|ベーカリー|パン|甜品|スイーツ|bar|バー|酒場|ramen|sushi|restaurant/i.test(all) ? "food"
    : /ホテル|hotel|旅館|民宿|hostel|酒店/i.test(all) ? "stay"
    : /店|ショップ|shop|store|モール|百貨|ドンキ|outlet|商場|商店|書店|専門/i.test(all) ? "shop" : "place";
  return out;
}

// ---------- 由圖片匯入（瀏覽器內文字辨識，Tesseract.js） ----------
let ocrWorker = null;
function loadScript(src) {
  return new Promise((res, rej) => { if ([...document.scripts].some((x) => x.src === src)) return res(); const sc = document.createElement("script"); sc.src = src; sc.onload = res; sc.onerror = () => rej(new Error("未能載入文字辨識（需要網絡）")); document.head.appendChild(sc); });
}
async function ocrImage(file, onProgress) {
  if (!ocrWorker) {
    await loadScript("https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js");
    ocrWorker = await window.Tesseract.createWorker(["jpn", "chi_tra"], 1, { logger: (m) => onProgress && onProgress(m) });
  }
  const r = await ocrWorker.recognize(file);
  return r.data.text || "";
}
let IMP = null; // { items: [{ file, url, text, data, keep }] }
function openImport() {
  IMP = { items: [] };
  const sheet = $("#sheet");
  sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>${icon("image")} 由圖片匯入地點</h2><button class="btn ghost" data-act="close">✕</button></div>
    <p class="hint">揀選店舖資料的截圖，會自動辨識文字，填入名稱、地址、電話、營業時間和車站。可以一次揀多張，每張變成一個備選地點。</p>
    <div class="imp-actions"><button class="btn primary" data-act="imp-pick">${icon("image")} 揀選圖片</button><button class="btn" data-act="imp-text">${icon("note")} 貼上文字</button></div>
    <input type="file" id="impFile" accept="image/*" multiple hidden>
    <div id="impPaste" hidden><label class="field"><span>貼上文字（iPhone 可以在相片上長按文字選取複製，最準確）</span><textarea name="impText" rows="6" placeholder="鮨難波中&#10;🚗: 大阪市浪速区難波中３丁目17-22&#10;☎️: 050-5303-2247&#10;⏰: 10:00-14:00、17:00-22:00"></textarea></label><button class="btn" data-act="imp-parse-text">分析文字</button></div>
    <p class="hint" id="impMsg"></p>
    <div id="impList"></div>
    <div class="sheet-foot"><span class="grow"></span><button class="btn" data-act="close">取消</button><button class="btn primary" data-act="imp-add" id="impGo" disabled>加入備選地點</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
}
function impCardHTML(x, i) {
  const d = x.data;
  const f = (k, label, ph) => `<label class="field"><span>${label}</span><input type="text" data-imp="${i}" data-k="${k}" value="${esc(d[k] || "")}" placeholder="${ph || ""}"></label>`;
  return `<div class="imp-card">
    <div class="imp-top">${x.url ? `<img src="${x.url}" alt="">` : ""}<label class="checkline"><input type="checkbox" data-imp-use="${i}" ${x.use !== false ? "checked" : ""}><span>加入這個地點</span></label></div>
    ${f("title", "名稱")}
    <label class="field"><span>類型</span><select data-imp="${i}" data-k="type">${Object.entries(TYPES).filter(([k]) => k !== "info" && k !== "transport" && k !== "flight").map(([k, t]) => `<option value="${k}" ${k === d.type ? "selected" : ""}>${t}</option>`).join("")}</select></label>
    ${f("address", "地址")}${f("phone", "電話")}${f("hours", "營業時間")}${f("station", "最近車站")}${d.closed ? f("closed", "休息日") : ""}${d.price ? f("price", "價錢") : ""}
    ${x.url ? `<label class="checkline"><input type="checkbox" data-imp-keep="${i}" ${x.keep !== false ? "checked" : ""}><span>把這張圖片存入地點</span></label>` : ""}
    ${x.text ? `<details><summary class="hint">辨識到的文字</summary><pre class="imp-raw">${esc(x.text)}</pre></details>` : ""}
  </div>`;
}
function impRender() {
  const list = $("#impList"); if (!list) return;
  list.innerHTML = IMP.items.map(impCardHTML).join("");
  const n = IMP.items.filter((x) => x.data && x.use !== false && x.data.title).length;
  const go = $("#impGo"); if (go) { go.disabled = !n; go.textContent = n ? `加入備選地點（${n}）` : "加入備選地點"; }
}
async function impFiles(files) {
  const msg = (t) => { const m = $("#impMsg"); if (m) m.innerHTML = t; };
  for (let k = 0; k < files.length; k++) {
    const file = files[k];
    msg(`辨識第 ${k + 1} / ${files.length} 張…（第一次使用要先下載文字辨識資料，約 10 秒）`);
    let text = "";
    try {
      text = await ocrImage(file, (m) => { if (m.status && m.progress != null) msg(`${m.status === "recognizing text" ? `辨識第 ${k + 1} / ${files.length} 張` : "下載文字辨識資料"}… ${Math.round(m.progress * 100)}%`); });
    } catch (e) { msg(`⚠ ${esc(e.message)}。可以改用「貼上文字」。`); }
    if (!IMP) return;
    IMP.items.push({ file, url: URL.createObjectURL(file), text, data: parsePlaceText(text), keep: true });
    impRender();
  }
  msg(IMP.items.length ? "請檢查辨識結果，有需要可以直接修改。" : "");
}
async function impAdd() {
  const go = $("#impGo"); go.disabled = true;
  const use = IMP.items.filter((x) => x.use !== false && x.data.title);
  const made = [];
  for (const x of use) {
    let photos = [];
    if (x.file && x.keep !== false) { go.textContent = "上傳圖片中…"; try { photos = await uploadFiles([x.file]); } catch {} }
    const d = x.data;
    const details = [d.address && `地址：${d.address}`, d.phone && `電話：${d.phone}`, d.hours && `營業時間：${d.hours}`, d.closed && `休息日：${d.closed}`, d.station && `車站：${d.station}`, d.price && `價錢：${d.price}`, ...(d.notes || [])].filter(Boolean).join("\n");
    const links = [];
    if (d.address || d.title) links.push({ kind: "map", label: d.title, url: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(d.title + (d.address ? " " + d.address : "")), ...(d.address ? { addr: d.address } : {}) });
    if (d.url && safeUrl(d.url)) links.push({ kind: "web", label: "網站", url: d.url });
    made.push({ id: uid(), start: null, locked: false, done: false, active: 0, children: [], from: "由圖片匯入",
      variants: [{ id: uid(), title: d.title, type: d.type || "place", dur: d.type === "food" ? 60 : 45, summary: [d.station && `${d.station}`, d.hours].filter(Boolean).join(" · "), details, links, photos }] });
  }
  closeSheet();
  IMP = null;
  commit((doc) => { ideasDayOf(doc, true).items.push(...made); });
  S.dayId = ideasDayOf(S.doc, false).id; S.ideaFilter = "all"; render();
}

// ---------- 自動排程：把備選地點按距離和空檔放進行程 ----------
function coordOfItem(it) {
  for (const x of [it, ...(it.children || [])]) {
    const s = stopOf(x); if (!s) continue;
    const g = coordsFromUrl(s.link.url) || (s.link.geo && s.link.geo.q === s.key && s.link.geo.lat != null ? [s.link.geo.lat, s.link.geo.lng] : null);
    if (g) return g;
  }
  return null;
}
const roadKm = (a, b) => kmBetween(a, b) * 1.3;
// 交通時間估算：1.2 公里內步行，否則以公共交通估算（每 5 分鐘進位）
function travelMin(a, b) {
  if (!a || !b) return 15;
  const km = roadKm(a, b);
  const m = km <= 1.2 ? km / 4.5 * 60 : 10 + km / 25 * 60;
  return Math.max(5, Math.ceil(m / 5) * 5);
}
const up5 = (m) => Math.ceil(m / 5) * 5;
function bestSlot(it, days, opt) {
  const v = V(it), dur = v.dur || 60, type = v.type || "place";
  const x = coordOfItem(it);
  let best = null;
  for (const d of days) {
    const L = seq(d).filter((e) => e.item.start != null && !isInfo(e.item));
    for (let p = -1; p < L.length; p++) {
      const prev = L[p] && L[p].item, next = L[p + 1] && L[p + 1].item;
      if (prev && V(prev).type === "transport") continue; // 不要插在交通和目的地之間
      const earliest = prev ? endOf(prev) : opt.dayStart;
      const pc = prev ? coordOfItem(prev) : null, nc = next ? coordOfItem(next) : null;
      const tin = prev ? travelMin(pc, x) : 0, tout = next ? travelMin(x, nc) : 0;
      const st = up5(Math.max(earliest + tin, prev ? 0 : opt.dayStart)), en = st + dur;
      if (!prev && next && en + tout > next.start) continue; // 第一項之前放不下就不放
      if (en > 24 * 60) continue;
      const limit = next ? next.start : opt.dayEnd;
      const over = en + tout - limit;
      if (over > 0 && next) {
        if (next.locked) continue;
        // 延後會撞到之後的固定時間行程嗎？
        let k = p + 2; while (k < L.length && !L[k].item.locked) k++;
        if (k < L.length && over > L[k].item.start - endOf(L[k - 1].item)) continue;
      }
      if (!next && en > opt.dayEnd + 60) continue;
      const detour = x && pc && nc ? roadKm(pc, x) + roadKm(x, nc) - roadKm(pc, nc) : x && (pc || nc) ? roadKm(x, pc || nc) : 6;
      let score = detour + (over > 0 ? 3 + over / 6 : 0); // 要推後其他行程：盡量避免
      if (en > opt.dayEnd) score += 4 + (en - opt.dayEnd) / 6; // 超過每天的結束時間
      if (st < opt.dayStart) score += 4 + (opt.dayStart - st) / 6;
      if (type === "food") score += Math.min(Math.abs(st - 12 * 60), Math.abs(st - 18 * 60 - 30)) / 60 * 2.5;
      if (!best || score < best.score) best = { d, prev, next, st, en, over, tin, tout, detour, score, gap: limit - earliest, km: x && pc ? roadKm(pc, x) : null };
    }
  }
  return best;
}
// 在 doc 上執行排程（預覽時用複本，套用時用真正的資料；結果一樣）
function planSchedule(doc, ids, opt) {
  const ideas = ideasDayOf(doc, false);
  const days = doc.days.filter((d) => d.kind === "day" && (opt.dayId === "auto" || d.id === opt.dayId));
  const out = [];
  for (const id of ids) {
    const f = ideas && locate(ideas, id); if (!f) continue;
    const it = f.item;
    const slot = bestSlot(it, days, opt);
    if (!slot) { out.push({ id, title: V(it).title, fail: true }); continue; }
    f.arr.splice(f.index, 1);
    const d = slot.d, list = seq(d);
    let arr = d.items, at = 0;
    if (slot.prev) { const e = list.find((x) => x.item === slot.prev); arr = e.arr; at = e.idx + 1; }
    const old = it.start;
    it.start = slot.st;
    for (const c of it.children || []) if (c.start != null) c.start += old != null ? slot.st - old : 0;
    if (!V(it).dur) V(it).dur = 60;
    delete it.from; delete it.fromDay; delete it.fromStart; it.done = false;
    arr.splice(at, 0, it);
    let n = 0, delta = 0;
    if (slot.next) {
      delta = slot.en + slot.tout - slot.next.start;
      if (delta > 0) { const l2 = seq(d); n = rippleFrom(d, l2.findIndex((x) => x.item === it), delta); }
    }
    out.push({ id, title: V(it).title, type: V(it).type || "place", day: d.label, dayId: d.id, st: slot.st, en: slot.en,
      prev: slot.prev ? V(slot.prev).title : "", next: slot.next ? V(slot.next).title : "", gap: slot.gap, km: slot.km, tin: slot.tin, pushed: n, delta: Math.max(0, delta), late: slot.en > opt.dayEnd });
  }
  return out;
}
function schedOpt() {
  const f = $("#schedForm");
  return { dayId: f.day.value, dayStart: parseHHMM(f.dstart.value) ?? 540, dayEnd: parseHHMM(f.dend.value) ?? 1320 };
}
const schedIds = () => $$("#schedForm [name=pick]:checked").map((x) => x.value);
function openScheduler() {
  const ideas = ideasDayOf(S.doc, false);
  const items = (ideas ? ideas.items : []).filter((x) => !isInfo(x));
  const days = S.doc.days.filter((d) => d.kind === "day");
  const sheet = $("#sheet");
  sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>${icon("wand")} 自動排程</h2><button class="btn ghost" data-act="close">✕</button></div>
    <p class="hint">揀選要排進行程的地點，會按地點之間的距離和行程中的空檔，找出最順路的位置。餐飲會盡量放在午餐或晚餐時間。</p>
    <form id="schedForm" onsubmit="return false">
      <div class="field"><span>揀選地點（${items.length}）</span><div class="pos-list">${items.length ? items.map((it) => { const v = V(it), c = catOf(v.type || "place");
        return `<label class="checkline"><input type="checkbox" name="pick" value="${esc(it.id)}"><span style="--c:${catVar(v.type || "place")}"><b class="sc-cat">${icon(c[1])}</b> ${esc(v.title || "（未命名）")}<small>停留約 ${durText(v.dur || 60)}${stopOf(it) ? "" : "・未有地點，只按空檔安排"}</small></span></label>`; }).join("") : `<p class="hint">備選地點還沒有項目。</p>`}</div></div>
      <label class="field"><span>排到</span><select name="day"><option value="auto">自動選擇最順路的日子</option>${days.map((d) => `<option value="${esc(d.id)}">${esc(d.label)}　${esc(d.title || "")}</option>`).join("")}</select></label>
      <div class="grid2"><label class="field"><span>每天最早</span><input type="time" name="dstart" value="09:00"></label><label class="field"><span>每天最晚</span><input type="time" name="dend" value="22:00"></label></div>
    </form>
    <div id="schedOut"></div>
    <div class="sheet-foot"><span class="grow"></span><button class="btn" data-act="close">取消</button><button class="btn primary" data-act="sched-calc" id="schedGo">計算建議</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
}
async function schedCalc() {
  const out = $("#schedOut"), ids = schedIds();
  if (!ids.length) { out.innerHTML = `<p class="field-err">⚠ 請先揀選最少一個地點</p>`; return; }
  const opt = schedOpt();
  // 先定位：揀選的地點＋相關日子的行程
  const ideas = ideasDayOf(S.doc, false);
  const days = S.doc.days.filter((d) => d.kind === "day" && (opt.dayId === "auto" || d.id === opt.dayId));
  const stops = [];
  for (const id of ids) { const f = locate(ideas, id); const s = f && stopOf(f.item); if (s) stops.push(s); }
  for (const d of days) for (const { item } of seq(d)) { const s = stopOf(item); if (s) stops.push(s); }
  const todo = stops.filter(needsGeo);
  $("#schedGo").disabled = true;
  if (todo.length && !geoBusy) {
    geoBusy = true;
    try {
      for (let i = 0; i < todo.length; i++) {
        if (!$("#schedOut")) return;
        out.innerHTML = `<p class="hint">定位中 ${i + 1} / ${todo.length}：${esc(todo[i].q)}…（地圖服務每秒只能查一次）</p>`;
        await geocodeStop(todo[i], stops);
      }
    } finally { geoBusy = false; persistLocal(true); scheduleSave(); }
  }
  if (!$("#schedOut")) return;
  S.schedPlan = { ids, opt };
  renderSchedPlan();
}
function renderSchedPlan() {
  const { ids, opt } = S.schedPlan;
  const res = planSchedule(clone(S.doc), ids, opt);
  const ok = res.filter((r) => !r.fail);
  $("#schedOut").innerHTML = `<div class="box sched-res"><div class="box-title"><span>建議安排</span></div>
    ${res.map((r) => r.fail ? `<div class="sres fail"><b>${esc(r.title)}</b><small>找不到合適的空檔（可能被固定時間的行程擋住），未排程</small></div>`
      : `<div class="sres" style="--c:${catVar(r.type)}"><div class="sres-top"><span class="sres-day">${esc(r.day)}</span><b class="time">${fmt(r.st)}–${fmt(r.en)}</b></div>
        <b>${esc(r.title)}</b>
        <small>${r.prev ? `放在「${esc(r.prev)}」之後` : "放在這天最前面"}${r.next ? `、「${esc(r.next)}」之前` : ""}</small>
        <small>${r.km != null ? `離上一站約 ${r.km < 1 ? Math.round(r.km * 1000) + " 米" : r.km.toFixed(1) + " 公里"}・交通約 ${r.tin} 分鐘` : r.prev ? `交通預留 ${r.tin} 分鐘（未有地點座標）` : ""}</small>
        ${r.pushed ? `<small class="warn">空檔不夠：之後 ${r.pushed} 項會延後 ${durText(r.delta)}</small>` : r.next ? `<small class="good">原本空檔 ${durText(Math.max(0, r.gap))}，放得下</small>` : ""}
        ${r.late ? `<small class="warn">會超過每天最晚時間</small>` : ""}</div>`).join("")}
    <p class="hint">不滿意可以取消部分地點再計算，或改「排到」的日子。套用後可以按標題旁的復原。</p></div>`;
  const go = $("#schedGo");
  go.disabled = !ok.length; go.textContent = ok.length ? `套用（${ok.length} 個）` : "計算建議";
  go.dataset.act = ok.length ? "sched-apply" : "sched-calc";
}
function schedApply() {
  const { ids, opt } = S.schedPlan;
  let res = [];
  closeSheet();
  commit((doc) => { res = planSchedule(doc, ids, opt); });
  const first = res.find((r) => !r.fail);
  if (first) { S.dayId = first.dayId; S.view = "list"; ls.set("trip.view", "list"); S.flash = new Set(res.filter((r) => !r.fail).map((r) => r.id)); render(); 
    const el = $(`[data-tid="${first.id}"]`); if (el) el.scrollIntoView({ block: "center", behavior: "smooth" });
    setTimeout(() => { S.flash = null; $$(".flash-new").forEach((x) => x.classList.remove("flash-new")); }, 2600); }
}
function openMoveIn(id, dayId) {
  const days = S.doc.days.filter((x) => x.kind === "day");
  if (!days.length) { toast("還沒有行程日"); return; }
  const f = findItem(id); if (!f) return;
  const d = days.find((x) => x.id === (dayId || f.item.fromDay)) || days[0];
  const list = seq(d);
  const info = isInfo(f.item);
  // 預設放回原本的位置：原本開始時間之前最後一項
  let def = list.length - 1;
  if (d.id === f.item.fromDay && f.item.fromStart != null) {
    def = -1;
    list.forEach((x, k) => { if (x.item.start != null && x.item.start < f.item.fromStart) def = k; });
  }
  const opts = [`<label class="checkline"><input type="radio" name="pos" value="-1" ${def === -1 ? "checked" : ""}><span>放在最前面</span></label>`]
    .concat(list.map((x, k) => `<label class="checkline"><input type="radio" name="pos" value="${k}" ${k === def ? "checked" : ""}><span>${x.item.start != null ? `<b class="time">${fmt(x.item.start)}</b> ` : ""}${esc(V(x.item).title)} <small>之後${x.branch ? `（分叉：${esc(activeRoute(x.branch).name || "目前路線")}）` : ""}</small></span></label>`));
  const sheet = $("#sheet");
  sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>↩ 加回行程</h2><button class="btn ghost" data-act="close">✕</button></div>
    <p class="hint">「${esc(V(f.item).title)}」${f.item.from ? `（原本：${esc(f.item.from)}）` : ""}</p>
    <form id="moveForm" onsubmit="return false">
      <label class="field"><span>加到哪一天</span><select name="day" data-id="${esc(id)}">${days.map((x) => `<option value="${esc(x.id)}" ${x.id === d.id ? "selected" : ""}>${esc(x.label)}　${esc(x.title)}</option>`).join("")}</select></label>
      <div class="field"><span>放在哪裡</span><div class="pos-list">${opts.join("")}</div></div>
      ${info ? "" : `<label class="checkline"><input type="checkbox" name="ripple" checked><span>自動把之後的行程延後</span></label>`}
    </form>
    <div class="sheet-foot"><span class="grow"></span><button class="btn" data-act="close">取消</button><button class="btn primary" data-act="move-in-go" data-id="${esc(id)}">加回行程</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
}
function scrollChecked() { const c = $("#moveForm [name=pos]:checked"); if (c) c.closest("label").scrollIntoView({ block: "center" }); }
function doMoveIn(id) {
  const form = $("#moveForm");
  const dayId = form.day.value, pos = +(form.querySelector("[name=pos]:checked") || { value: -1 }).value;
  const ripOn = form.ripple ? form.ripple.checked : false;
  closeSheet();
  commit((doc) => {
    let f = null;
    for (const dd of doc.days) { f = locate(dd, id); if (f) break; }
    if (!f) return { msg: "找不到這個項目" };
    const it = f.item;
    f.arr.splice(f.index, 1);
    const d = doc.days.find((x) => x.id === dayId);
    const list = seq(d);
    let arr = d.items, at = 0;
    if (pos >= 0 && list[pos]) { arr = list[pos].arr; at = list[pos].idx + 1; }
    const prevTimed = list.slice(0, pos + 1).reverse().map((x) => x.item).find((x) => x.start != null);
    const firstTimed = list.map((x) => x.item).find((x) => x.start != null);
    const oldStart = it.start;
    if (isInfo(it)) it.start = null;
    else {
      it.start = prevTimed ? endOf(prevTimed) : firstTimed ? firstTimed.start : 9 * 60;
      if (!V(it).dur) V(it).dur = 60;
      const dd = oldStart != null ? it.start - oldStart : 0;
      for (const c of it.children || []) if (c.start != null) c.start += dd;
    }
    delete it.from; delete it.fromDay; delete it.fromStart; it.done = false;
    arr.splice(at, 0, it);
    if (ripOn && it.start != null) {
      const l2 = seq(d), p = l2.findIndex((x) => x.item === it);
      const next = l2.slice(p + 1).map((x) => x.item).find((x) => x.start != null);
      const delta = next ? endOf(it) - next.start : 0;
      if (delta > 0) { const n = rippleFrom(d, p, delta); if (n) return { msg: `已加回 ${d.label} ${fmt(it.start)}，之後 ${n} 項延後 ${durText(delta)}` }; }
    }
    return { msg: `已加回 ${d.label}${it.start != null ? " " + fmt(it.start) : ""}` };
  });
}

function openBranchEditor(bid) {
  const d = day(); const b = findBranch(d, bid); if (!b) return;
  const r = activeRoute(b), i = b.routes.indexOf(r);
  const sheet = $("#sheet");
  sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>分叉路線 ${planLetter(i)}</h2><button class="btn ghost" data-act="close">✕</button></div>
    <form id="routeForm" onsubmit="return false"><label class="field"><span>路線名稱</span><input type="text" name="name" value="${esc(r.name || "")}" placeholder="例如：先參拜，再喫茶"></label></form>
    <p class="hint">分叉前後的行程所有路線共用，只有分叉內的行程會隨路線切換。<br>「解除分叉」會保留目前這條路線的行程，其他路線會刪除。</p>
    <div class="menu-list" style="margin-top:12px">
      <button data-act="route-add" data-branch="${esc(b.id)}">＋ 複製目前路線成新路線</button>
      ${b.routes.length > 1 ? `<button data-act="route-delete" data-branch="${esc(b.id)}">🗑 刪除這條路線</button>` : ""}
      <button data-act="branch-dissolve" data-branch="${esc(b.id)}">⑂ 解除分叉（保留目前路線）</button>
    </div>
    <div class="sheet-foot"><span class="grow"></span><button class="btn" data-act="close">取消</button><button class="btn primary" data-act="route-save" data-branch="${esc(b.id)}">儲存</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
}
// 是日路線：直接修改行程的地圖地點
function openPlaceEditor(id) {
  const f = findItem(id); if (!f) return;
  const v = V(f.item);
  const l = (v.links || []).find(isMapLink);
  const raw = l && !/google\.com\/maps\/search\/\?api=1&query=/.test(l.url || "") ? l.url : "";
  const sheet = $("#sheet");
  sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>${icon("nav")} 地點</h2><button class="btn ghost" data-act="close">✕</button></div>
    <p class="hint">${f.item.start != null ? `<b class="time">${fmt(f.item.start)}</b> ` : ""}${esc(v.title)}</p>
    <form id="placeForm" onsubmit="return false">
      <label class="field"><span>地點名稱</span><input type="text" name="name" value="${esc(l ? l.label || "" : "")}" placeholder="例如：露天神社"></label>
      <label class="field"><span>Google 地圖網址（可留空）</span><input type="url" name="url" inputmode="url" autocapitalize="off" value="${esc(raw)}" placeholder="https://maps.app.goo.gl/…"></label>
      <label class="field"><span>地址（可留空）</span><input type="text" name="addr" value="${esc(l ? l.addr || "" : "")}" placeholder="例如：大阪市北区梅田3-2-2"></label>
      <small class="hint">「開啟導航」會用 Google 地圖網址；沒有網址就用地點名稱搜尋。<br>這裡的地圖先用名稱定位，找不到才用地址；都找不到就顯示附近位置。</small>
    </form>
    <div class="sheet-foot">${l ? `<button class="btn" data-act="place-remove" data-id="${esc(id)}">移除地點</button>` : ""}<span class="grow"></span><button class="btn" data-act="close">取消</button><button class="btn primary" data-act="place-save" data-id="${esc(id)}">儲存</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
}
function openBranchCreator(id) {
  const d = day();
  const i = d.items.findIndex((x) => x.id === id);
  const rest = d.items.slice(i).filter((x) => !isBranch(x));
  let opts = "";
  for (let k = i; k < d.items.length; k++) {
    const n = d.items[k]; if (isBranch(n)) break;
    opts += `<label class="checkline"><input type="radio" name="end" value="${k}" ${k === i ? "checked" : ""}><span>${n.start != null ? `<b class="time">${fmt(n.start)}</b> ` : ""}${esc(V(n).title)}</span></label>`;
  }
  const sheet = $("#sheet");
  sheet.className = "sheet";
  sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>⑂ 從這裡分叉</h2><button class="btn ghost" data-act="close">✕</button></div>
    <p class="hint">由「${esc(V(d.items[i]).title)}」開始分叉。請選擇分叉到哪一項為止，之後的行程會共用。<br>建立後會多一條「路線 B」（內容先複製路線 A），直接修改就可以。</p>
    <form id="branchForm" onsubmit="return false"><label class="field"><span>路線 B 名稱</span><input type="text" name="nameB" placeholder="例如：先參拜，再喫茶"></label>
    <label class="field"><span>路線 A（目前）名稱</span><input type="text" name="nameA" placeholder="例如：先喫茶，後參拜"></label>
    <div class="field"><span>分叉包括到：</span>${opts}</div></form>
    <div class="sheet-foot"><span class="grow"></span><button class="btn" data-act="close">取消</button><button class="btn primary" data-act="branch-create" data-id="${esc(id)}">建立分叉</button></div></div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
}

// 重畫時保持畫面停在同一個行程（例如按「整理」會多了工具列，內容會變長）
function keepAnchor(fn) {
  const top = ($("#tabs").getBoundingClientRect().bottom || 0) + 4;
  const els = $$("#main [data-dnd], #main [data-tid], #main .dayhead, #main .period > summary").filter((x) => x.offsetParent);
  // 以畫面上第一個完整開始的行程為準
  const a = els.find((x) => x.getBoundingClientRect().top >= top) || els.find((x) => x.getBoundingClientRect().bottom > top);
  const key = a ? (a.dataset.dnd ? `[data-dnd="${a.dataset.dnd}"]` : a.dataset.tid ? `[data-tid="${a.dataset.tid}"]` : null) : null;
  const off = a ? a.getBoundingClientRect().top : 0;
  fn();
  if (!key) return;
  const b = $("#main " + key);
  if (b) window.scrollBy(0, b.getBoundingClientRect().top - off);
}
// 把行程的時間接在上一個行程之後（保持本身長度）；之後的行程重疊時順延
function snapToPrev(doc, dayId, id) {
  const d = doc.days.find((x) => x.id === dayId); if (!d) return null;
  const list = seq(d), p = list.findIndex((e) => e.item.id === id); if (p < 0) return null;
  const it = list[p].item;
  if (it.locked || it.start == null) return { msg: "固定時間的行程不能移動" };
  const prev = list.slice(0, p).reverse().map((e) => e.item).find((x) => x.start != null && !isInfo(x));
  if (!prev) return null;
  const delta = endOf(prev) - it.start;
  if (!delta) return null;
  shiftItem(it, delta);
  const next = list.slice(p + 1).map((e) => e.item).find((x) => x.start != null && !isInfo(x));
  if (next && endOf(it) > next.start) rippleFrom(d, p, endOf(it) - next.start);
  return { delta };
}
// ---------- 拖放調整次序 ----------
// 把 id 移到 key 那一組（"top" = 共用行程，"r:路線id" = 分叉路線）中 refId 之前／之後（refId 空 = 最後）
function moveItem(doc, dayId, id, key, refId, after) {
  const d = doc.days.find((x) => x.id === dayId); if (!d) return;
  const f = locate(d, id); if (!f) return;
  let arr, parent = null;
  if (key === "top") arr = d.items;
  else if (key.startsWith("r:")) arr = (findRoute(d, key.slice(2)) || {}).route?.items;
  else if (key.startsWith("c:")) { const pf = locate(d, key.slice(2)); if (!pf || pf.parent || pf.item === f.item) return; parent = pf.item; arr = parent.children = parent.children || []; }
  if (!arr) return;
  const isDay = d.kind === "day";
  const listOld = isDay ? seq(d).map((e) => e.item) : null;
  const it = f.arr.splice(f.index, 1)[0];
  // 變成子行程：它本身的子行程一起搬過去（子行程不可以再有子行程）
  let extra = [];
  if (parent) { extra = it.children || []; delete it.children; } else if (!it.children) it.children = [];
  let to = refId ? arr.findIndex((x) => x.id === refId) : -1;
  to = to < 0 ? arr.length : to + (after ? 1 : 0);
  arr.splice(to, 0, it, ...extra);
  if (!isDay || parent) return; // 子行程保持原本時間
  // 子行程拖出成為主行程：時間接在前一個行程之後
  if (f.parent) {
    const list = seq(d).map((e) => e.item), p = list.indexOf(it);
    const prev = list.slice(0, p).reverse().find((x) => x.start != null && !isInfo(x));
    if (!it.locked || it.start == null) it.start = prev ? endOf(prev) : (it.start ?? 9 * 60);
    if (!V(it).dur) V(it).dur = 30;
    const next = list.slice(p + 1).find((x) => x.start != null && !isInfo(x));
    if (next && endOf(it) > next.start) rippleFrom(d, p, endOf(it) - next.start);
    return;
  }
  // 重新計算時間（按顯示次序）：保留原本每個位置之間的空檔，固定時間的行程不動
  const listNew = seq(d).map((e) => e.item);
  const from = listOld.indexOf(it), dest = listNew.indexOf(it);
  if (from < 0 || dest < 0 || from === dest) return;
  const lo = Math.min(from, dest), hi = Math.max(from, dest);
  const timed = (a) => a.slice(lo, hi + 1).filter((x) => x.start != null && !isInfo(x));
  const slotsOld = timed(listOld), slotsNew = timed(listNew);
  if (!slotsOld.length) return;
  const gaps = slotsOld.map((x, k) => k ? Math.max(0, x.start - endOf(slotsOld[k - 1])) : 0);
  const oldEnd = endOf(slotsOld[slotsOld.length - 1]);
  let cur = slotsOld[0].start;
  slotsNew.forEach((x, k) => {
    if (k) cur += gaps[k];
    if (x.locked) { cur = Math.max(cur, endOf(x)); return; }
    shiftItem(x, cur - x.start);
    cur = endOf(x);
  });
  const delta = cur - oldEnd;
  if (delta > 0) rippleFrom(d, listNew.indexOf(slotsNew[slotsNew.length - 1]), delta);
}
let DRAG = null;
document.addEventListener("pointerdown", (e) => {
  const h = e.target.closest(".dnd"); if (!h) return;
  const art = h.closest("[data-dnd]"); if (!art) return;
  e.preventDefault();
  // 可以放到任何一組：共用行程、目前顯示的分叉路線
  // 沒有子行程的主行程：拖放時暫時加入「放進來成為子行程」的位置
  if (day() && day().kind === "day") $$("#main article[data-dnd]").forEach((a) => { if (a !== art && !a.querySelector(".children") && !art.contains(a)) a.insertAdjacentHTML("beforeend", `<div class="cdrop" data-arr="c:${a.dataset.dnd}" data-dnd-empty="1">放到這裡成為子行程</div>`); });
  const sibs = $$("#main [data-arr]").filter((x) => x === art || !art.contains(x));
  const line = document.createElement("div"); line.className = "dnd-line"; document.body.appendChild(line);
  DRAG = { art, sibs, y0: e.clientY, s0: window.scrollY, y: e.clientY, target: null, line, raf: 0 };
  art.classList.add("dragging");
  try { h.setPointerCapture(e.pointerId); } catch {}
  dragMove(e.clientY);
  const tick = () => { if (!DRAG) return; const top = ($("#tabs").getBoundingClientRect().bottom || 0) + 40;
    if (DRAG.y < top) window.scrollBy(0, -10); else if (DRAG.y > innerHeight - 50) window.scrollBy(0, 10);
    dragMove(DRAG.y); DRAG.raf = requestAnimationFrame(tick); };
  DRAG.raf = requestAnimationFrame(tick);
});
function dragMove(y) {
  const g = DRAG; g.y = y;
  g.art.style.transform = `translateY(${y - g.y0 + window.scrollY - g.s0}px)`;
  const others = g.sibs.filter((x) => x !== g.art && x.offsetParent);
  if (!others.length) return;
  // 有子行程的主行程：只用卡片上半部（子行程之前）計算位置
  const rects = others.map((x) => { const r = x.getBoundingClientRect(); const ch = x.querySelector(":scope > .children, :scope > .cdrop"); if (!ch) return r; const b = ch.getBoundingClientRect().top; return { top: r.top, bottom: b, height: b - r.top, left: r.left, width: r.width }; });
  let k = rects.findIndex((r) => y < r.top + r.height / 2);
  // A = 上面一項，B = 下面一項；兩項屬於不同組（例如分叉路線最後一項和匯合後第一項）時，按距離決定放進哪一組
  const A = k === -1 ? others.length - 1 : k - 1, B = k;
  let t;
  if (B === -1) t = { el: others[A], after: true };
  else if (A < 0) t = { el: others[B], after: false };
  else if (others[A].dataset.arr !== others[B].dataset.arr) t = Math.abs(y - rects[A].bottom) < Math.abs(rects[B].top - y) ? { el: others[A], after: true } : { el: others[B], after: false };
  else t = { el: others[B], after: false };
  g.target = t;
  const r = rects[others.indexOf(t.el)];
  $$(".cdrop.hot").forEach((x) => x.classList.remove("hot")); if (t.el.classList.contains("cdrop")) t.el.classList.add("hot");
  const lineY = t.el.dataset.dndEmpty ? r.top + r.height / 2 : t.after ? r.bottom + 5 : r.top - 5;
  Object.assign(g.line.style, { top: lineY + "px", left: r.left + 4 + "px", width: r.width - 8 + "px" });
  $$(".dnd-into").forEach((x) => x.classList.remove("dnd-into"));
  const br = t.el.closest(".branch"); if (br) br.classList.add("dnd-into");
}
document.addEventListener("pointermove", (e) => { if (DRAG) { e.preventDefault(); DRAG.y = e.clientY; } }, { passive: false });
const endDrag = (cancel) => {
  if (!DRAG) return;
  const g = DRAG; DRAG = null;
  cancelAnimationFrame(g.raf); g.line.remove();
  $$(".dnd-into").forEach((x) => x.classList.remove("dnd-into"));
  $$(".cdrop").forEach((x) => x.remove());
  g.art.classList.remove("dragging"); g.art.style.transform = "";
  if (cancel || !g.target) return;
  const id = g.art.dataset.dnd, t = g.target, key = t.el.dataset.arr;
  const refId = t.el.dataset.dndEmpty ? null : t.el.dataset.dnd;
  // 位置沒有改變就不用儲存
  const i = g.sibs.indexOf(g.art);
  if (key === g.art.dataset.arr && ((!t.after && g.sibs[i + 1] === t.el) || (t.after && g.sibs[i - 1] === t.el))) return;
  const dayId = S.dayId;
  commit((doc) => moveItem(doc, dayId, id, key, refId, t.after));
  if ((S.doc.days.find((x) => x.id === dayId) || {}).kind === "day") { S.lastMoved = id; render(); }
};
document.addEventListener("pointerup", () => endDrag(false));
document.addEventListener("pointercancel", () => endDrag(true));

// ---------- 事件 ----------
document.addEventListener("click", async (e) => {
  const t = e.target.closest("[data-act]");
  if (!t) {
    if (e.target.id === "sheet" || e.target.classList.contains("sheet")) closeSheet();
    if (e.target.closest("#lightbox") && !e.target.closest(".pe")) $("#lightbox").hidden = true;
    return;
  }
  const a = t.dataset.act, id = t.dataset.id;
  switch (a) {
    // ---- 新版：菜單、旅程、支出、外觀 ----
    case "menu": openMenu(); break;
    case "manage": keepAnchor(() => { S.manage = !S.manage; render(); }); toast(S.manage ? "整理模式：可以編輯、新增、分叉、移到備選" : "已完成整理"); break;
    case "trip-open": if (id === S.tripId) closeSheet(); else switchTrip(id); break;
    case "trip-new": openTripNew(); break;
    case "trip-create": {
      const f = $("#newTripForm");
      if (!f.title.value.trim()) { fieldErrorIn(f, "title", "請輸入旅程名稱"); break; }
      const doc = buildTripDoc(f);
      t.disabled = true; t.textContent = "建立中…";
      try {
        const r = await fetch("/api/trips", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ doc }) });
        const j = await r.json();
        if (!r.ok) throw new Error(j.error || r.status);
        S.trips.push({ id: j.id, title: doc.meta.title, dates: doc.meta.dates, days: doc.days.filter((x) => x.kind === "day").length });
        await switchTrip(j.id);
        toast(`已建立「${doc.meta.title}」`);
      } catch (err) { t.disabled = false; t.textContent = "建立旅程"; toast("建立失敗：" + err.message); }
      break;
    }
    case "trip-settings": closeSheet(); openTripSettings(); break;
    case "trip-save": {
      const f = $("#tripForm");
      const rate = numOrNull(f.rate.value);
      const auto = f.rateAuto.checked;
      const oldCur = (S.doc.meta || {}).currency;
      closeSheet();
      commit((doc) => {
        const m = doc.meta = doc.meta || {};
        m.title = f.title.value.trim() || m.title || "旅程";
        m.name = f.name.value.trim(); m.subtitle = f.subtitle.value.trim(); m.dates = f.dates.value.trim();
        m.currency = f.currency.value;
        if (!auto && rate) { m.rate = rate; m.rateManual = true; m.rateDate = Date.now(); }
        else { m.rateManual = false; if (m.currency !== oldCur) { m.rate = null; m.rateDate = null; } }
      }, "已儲存旅程設定");
      if (auto) updateRate(false);
      const tr = S.trips.find((x) => x.id === S.tripId); if (tr) { tr.title = S.doc.meta.title; tr.dates = S.doc.meta.dates; }
      break;
    }
    case "trip-delete": {
      if (!t.dataset.sure) { t.innerHTML = `${icon("trash")}再按一次確定刪除「${esc((S.doc.meta || {}).title || "")}」`; t.dataset.sure = "1"; break; }
      try {
        const r = await fetch(API(), { method: "DELETE" });
        const j = await r.json(); if (!r.ok) throw new Error(j.error);
        ls.del(K("doc")); ls.del(K("pending")); ls.del(K("version"));
        S.trips = S.trips.filter((x) => x.id !== S.tripId);
        const next = S.trips[0] ? S.trips[0].id : "osaka";
        S.pending = false; S.tripId = null;
        await switchTrip(next);
        toast("已刪除旅程");
      } catch (err) { toast("刪除失敗：" + err.message); }
      break;
    }
    case "theme": setTheme(id); openMenu(); break;
    case "rate-refresh": updateRate(true); break;
    case "map-filter": S.mapFilter = id; render(); break;
    case "pdf-open": openPdfOptions(); break;
    case "budget-edit": openBudgetEditor(); break;
    case "budget-save": {
      const f = $("#budgetForm"); const amount = numOrNull(f.amount.value);
      if (amount == null || amount <= 0) { fieldErrorIn(f, "amount", "請輸入預算金額"); break; }
      const cur = f.cur.value; closeSheet();
      commit((doc) => { doc.meta = doc.meta || {}; doc.meta.budget = { amount, cur }; }, "已設定行程預算");
      break;
    }
    case "wallet-add": openWalletAdd(id); break;
    case "wallet-edit": openWalletAdd("", id); break;
    case "wallet-save": {
      const f = $("#walletForm"), amount = numOrNull(f.amount.value);
      if (amount == null || amount <= 0) { fieldErrorIn(f, "amount", "請輸入金額"); break; }
      const wid = t.dataset.wid, old = wid ? ((S.doc.wallet || {}).log || []).find((e) => e.id === wid) : null;
      const x = { id: old ? old.id : "w-" + uid(), kind: id, amount, note: f.note.value.trim(), t: old ? old.t : Date.now() };
      if (id === "ic") x.from = (f.querySelector("[name=from]:checked") || {}).value || "cash";
      if (id === "cash") { const b = (f.querySelector("[name=by]:checked") || {}).value; if (b && b !== meId()) x.by = b; }
      const hkd = f.hkd ? numOrNull(f.hkd.value) : null;
      closeSheet();
      commit((doc) => {
        doc.wallet = doc.wallet || { log: [] }; doc.wallet.log = doc.wallet.log || [];
        if (hkd > 0) x.hkd = hkd;
        const k = doc.wallet.log.findIndex((e) => e.id === x.id);
        if (k >= 0) doc.wallet.log[k] = x; else doc.wallet.log.push(x);
        // 填了港幣：按所有換錢紀錄計算平均現金匯率（未手動固定時）
        if ((hkd > 0 || (old && old.hkd)) && !doc.wallet.cashRateManual && doc.wallet.log.some((e) => e.kind === "cash" && e.hkd > 0)) {
          const ex = doc.wallet.log.filter((e) => e.kind === "cash" && e.hkd > 0);
          doc.wallet.cashRate = ex.reduce((a, e) => a + e.hkd, 0) / ex.reduce((a, e) => a + e.amount, 0);
        }
      });
      break;
    }
    case "wallet-del": {
      if (!t.dataset.sure) { t.innerHTML = "確定？"; t.dataset.sure = "1"; break; }
      closeSheet();
      commit((doc) => { if (doc.wallet) doc.wallet.log = (doc.wallet.log || []).filter((x) => x.id !== id); });
      break;
    }
    case "cash-rate": openCashRate(); break;
    case "comp-edit": closeSheet(); openCompEditor(); break;
    case "comp-add": compRead(); COMPED.push({ id: "c-" + uid(), name: "" }); $("#compRows").innerHTML = compRowsHTML(); { const xs = $("#compForm").querySelectorAll("[name=cn]"); xs[xs.length - 1].focus(); } break;
    case "comp-del": compRead(); { const i = +t.dataset.i, wasMe = COMPED[i].me; COMPED.splice(i, 1); if (wasMe && COMPED[0]) COMPED[0].me = true; } $("#compRows").innerHTML = compRowsHTML(); break;
    case "comp-save": {
      compRead();
      const L = COMPED.map((p) => ({ id: p.id, name: p.name.trim(), ...(p.me ? { me: true } : {}) })).filter((p) => p.name);
      if (!L.length) { toast("請最少輸入一個名字"); break; }
      if (!L.some((p) => p.me)) L[0].me = true;
      closeSheet();
      ls.set("trip.myName", L.find((p) => p.me).name);
      commit((doc) => { doc.meta.companions = L; delete doc.meta.people; }, "已儲存同行者");
      break;
    }
    case "people-edit": {
      const sheet = $("#sheet"); sheet.className = "sheet";
      sheet.innerHTML = `<div class="sheet-body"><div class="sheet-head"><h2>👥 共同支出人數</h2><button class="btn ghost" data-act="close">✕</button></div>
        <form id="peopleForm" onsubmit="return false"><label class="field"><span>共同支出由幾多人分擔（包括你）</span><input type="number" name="n" min="1" step="1" inputmode="numeric" value="${S.doc.meta.people || 2}"></label></form>
        <div class="sheet-foot"><span class="grow"></span><button class="btn" data-act="close">取消</button><button class="btn primary" data-act="people-save">儲存</button></div></div>`;
      sheet.hidden = false; document.body.style.overflow = "hidden"; break;
    }
    case "people-save": { const n = parseInt($("#peopleForm").n.value, 10); if (!(n >= 1)) { fieldErrorIn($("#peopleForm"), "n", "請輸入人數"); break; } closeSheet(); commit((doc) => { doc.meta.people = n; }); break; }
    case "cash-rate-save": {
      const f = $("#rateForm");
      let r = numOrNull(f.rate.value);
      const hk = numOrNull(f.hk.value), lc = numOrNull(f.lc.value);
      if (hk > 0 && lc > 0) r = hk / lc;
      if (!(r > 0)) { fieldErrorIn(f, "rate", "請輸入匯率，或填港幣和換到的金額"); break; }
      closeSheet();
      commit((doc) => { doc.wallet = doc.wallet || { log: [] }; doc.wallet.cashRate = r; doc.wallet.cashRateManual = true; });
      break;
    }
    case "cash-rate-clear": closeSheet(); commit((doc) => { if (doc.wallet) { delete doc.wallet.cashRate; delete doc.wallet.cashRateManual; } }); break;
    case "budget-clear": closeSheet(); commit((doc) => { if (doc.meta) delete doc.meta.budget; }, "已清除預算"); break;
    case "pdf-make": makeHandbook(); break;
    case "hb-close": { const v = $("#hbView"); if (v) { v.hidden = true; v.innerHTML = ""; } document.body.style.overflow = ""; break; }
    case "hb-pdf": handbookPDF(); break;
    case "add": addFromBottom(); break;
    case "refresh": forceRefresh(); break;
    case "undo-btn": undo(); break;
    case "sync": if (S.pending) { S.saveError = null; save(); } else forceRefresh(); break;
    case "photo-mode": setPhotoMode(id); render(); openMenu(); break;
    case "cost-edit": closeSheet(); openCostEditor(id); break;
    case "cost-save": {
      const fm = $("#costForm"), c = readCost(fm);
      const title = fm.title ? fm.title.value.trim() : "", type = fm.type ? fm.type.value : "", note = fm.note ? fm.note.value.trim() : "", dayId = fm.dayId ? fm.dayId.value : null;
      closeSheet();
      commit(() => {
        const f = findItem(id); if (!f) return; const v = V(f.item);
        if (c) {
          // 只在和行程不同時才另外記下（行程改名時，未改過的支出名稱會跟著）
          if (note) c.note = note;
          if (title && title !== v.title) c.title = title;
          if (type && type !== (v.type || "place")) c.type = type;
          if (dayId != null && dayId !== f.day.id) c.dayId = dayId || "none";
          if (v.cost && v.cost.bill) c.bill = v.cost.bill;
          if (v.cost && v.cost.hkd != null && v.cost.actual === c.actual && v.cost.cur === c.cur) { c.hkd = v.cost.hkd; c.stmt = v.cost.stmt; } // 月結單港幣：金額沒改就保留
          v.cost = c;
        } else delete v.cost;
      }, c ? "已儲存消費" : "已清除消費");
      break;
    }
    case "cost-clear": closeSheet(); commit(() => { const f = findItem(id); if (f) delete V(f.item).cost; }, "已清除消費"); break;
    case "sched-open": openScheduler(); break;
    case "imp-open": openImport(); break;
    case "area-jump": {
      const el = $$("details.period.area").find((x) => x.dataset.key === "area:" + id); if (!el) break;
      el.open = true; S.closed.delete(el.dataset.key);
      window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - ($("#tabs").offsetHeight || 0) - 8, behavior: "smooth" });
      $$(".areachips button").forEach((b) => b.setAttribute("aria-pressed", b === t)); break;
    }
    case "wish-go": closeSheet(); S.wishPrev = isSpecial(S.dayId) ? S.wishPrev : S.dayId; S.dayId = WISH; S.manage = false; render(); window.scrollTo(0, 0); wishLoad(true).then(() => S.dayId === WISH && render()); break;
    case "wish-back": S.dayId = S.wishPrev && S.doc.days.some((x) => x.id === S.wishPrev) ? S.wishPrev : (S.doc.days.find((x) => x.kind === "day") || S.doc.days[0]).id; render(); window.scrollTo(0, 0); break;
    case "wish-filter": S.wishFilter = id; render(); break;
    case "wish-new": openWishEditor(""); break;
    case "wish-edit": openWishEditor(id); break;
    case "wish-save": {
      const f = $("#wishForm"); const title = f.title.value.trim();
      if (!title) { fieldErrorIn(f, "title", "請輸入地點名稱"); break; }
      const raw = f.addr.value.trim(), isUrl = /^https?:\/\//i.test(raw);
      const vals = { country: f.country.value.trim(), city: f.city.value.trim(), area: f.area.value.trim() || undefined };
      const link = raw ? { kind: "map", label: title, url: isUrl ? raw : "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(title + " " + raw), ...(isUrl ? {} : { addr: raw }) } : null;
      closeSheet();
      await wishCommit((doc) => {
        doc.items = doc.items || [];
        let x = id && doc.items.find((e) => e.id === id);
        if (!x) { x = { id: uid(), start: null, locked: false, done: false, active: 0, children: [], variants: [{ id: uid(), title, type: "place", dur: 60, details: "", links: [], photos: [] }] }; doc.items.push(x); }
        Object.assign(x, vals);
        const v = V(x); v.title = title; v.type = f.type.value; v.details = f.details.value;
        const others = (v.links || []).filter((ll) => !isMapLink(ll));
        v.links = link ? [link, ...others] : others;
      });
      break;
    }
    case "wish-del": {
      if (!t.dataset.sure) { t.textContent = "再按一次確定刪除"; t.dataset.sure = "1"; break; }
      closeSheet(); await wishCommit((doc) => { doc.items = (doc.items || []).filter((e) => e.id !== id); }); break;
    }
    case "wish-to-trip": {
      // 加到目前旅程的備選地點，並從願望清單移除
      // 加到目前旅程的備選地點；排進行程後才會從願望清單移除
      const x = (S.wish.doc.items || []).find((e) => e.id === id); if (!x) break;
      closeSheet();
      if (x.link && x.link.trip === S.tripId && findItem(x.link.id)) { const m = $("#wishMsg"); if (m) { m.hidden = false; m.textContent = `「${V(x).title}」已經在這個旅程的備選地點。`; } break; }
      const it = clone(x); it.id = uid(); delete it.country; delete it.city; delete it.link; it.from = "願望清單"; it.children = it.children || [];
      const ok = await wishCommit((doc) => { const e = (doc.items || []).find((y) => y.id === id); if (e) e.link = { trip: S.tripId, id: it.id }; });
      if (!ok) break;
      commit((doc) => { ideasDayOf(doc, true).items.push(it); });
      const m = $("#wishMsg"); if (m) { m.hidden = false; m.textContent = `已把「${V(x).title}」加到「${(S.doc.meta || {}).title || "目前旅程"}」的備選地點；排進行程後會從願望清單移除。`; }
      break;
    }
    case "wish-move-open": openWishMove(); break;
    case "wish-move-go": {
      const ids = $$("#wishMoveForm [name=pick]:checked").map((x) => x.value);
      if (!ids.length) break;
      const ideas = ideasDayOf(S.doc, false);
      const moving = ideas.items.filter((x) => ids.includes(x.id)).map((it) => { const g = guessPlace(it, S.doc); const a = areaOf(it);
        const c = clone(it); c.country = g.country; c.city = g.city; if (a !== "其他") c.area = a; c.from = (S.doc.meta || {}).title || ""; c.done = false; c.start = null; delete c.fromDay; delete c.fromStart; return c; });
      closeSheet();
      const ok = await wishCommit((doc) => { doc.items = (doc.items || []).concat(moving); });
      if (ok) commit((doc) => { const d = ideasDayOf(doc, false); d.items = d.items.filter((x) => !ids.includes(x.id)); });
      break;
    }
    case "np-toggle": S.npOpen.has(id) ? S.npOpen.delete(id) : S.npOpen.add(id); keepAnchor(() => render()); break;
    case "snap": { const dayId = S.dayId; S.lastMoved = null; keepAnchor(() => commit((doc) => snapToPrev(doc, dayId, id))); break; }
    case "snap-dismiss": S.lastMoved = null; render(); break;
    case "imp-pick": { const inp = $("#impFile"); inp.value = ""; inp.click(); break; }
    case "imp-text": $("#impPaste").hidden = false; $("#impPaste textarea").focus(); break;
    case "imp-parse-text": { const v = $("#impPaste textarea").value.trim(); if (!v) break; IMP.items.push({ text: v, data: parsePlaceText(v) }); $("#impPaste textarea").value = ""; impRender(); break; }
    case "imp-add": impAdd(); break;
    case "offline-prep": prepareOffline(); break;
    case "auth-open": openAuth(); break;
    case "mcp-open": openMcp(); break;
    case "mcp-gen": { try { const r = await fetch("/api/mcp/key", { method: "POST" }); const j = await r.json(); if (!r.ok) throw new Error(j.error || r.status); openMcp(j.url); } catch (e) { toast("未能產生網址：" + e.message); } break; }
    case "mcp-off": { if (!t.dataset.sure) { t.textContent = "再按一次停用"; t.dataset.sure = "1"; break; } try { const r = await fetch("/api/mcp/key", { method: "DELETE" }); if (!r.ok) throw new Error("未能停用"); toast("已停用 Claude 連接器"); openMcp(); } catch (e) { toast(e.message); } break; }
    case "ingest-open": openIngest(); break;
    case "ingest-gen": { try { const r = await fetch("/api/ingest/key", { method: "POST" }); const j = await r.json(); if (!r.ok) throw new Error(j.error || r.status); openIngest(j.key); } catch (e) { toast("未能產生密鑰：" + e.message); } break; }
    case "ingest-off": { if (!t.dataset.sure) { t.textContent = "再按一次停用"; t.dataset.sure = "1"; break; } try { await fetch("/api/ingest/key", { method: "DELETE" }); toast("已停用同步"); openIngest(); } catch (e) { toast(e.message); } break; }
    case "ingest-copy": { try { await navigator.clipboard.writeText(id); notice("已複製"); } catch { toast("未能複製，請手動選取"); } break; }
    case "auth-setup": {
      const f = $("#authForm");
      if (f.pass.value.length < 6) { fieldErrorIn(f, "pass", "密碼最少 6 個字"); break; }
      if (f.pass.value !== f.pass2.value) { fieldErrorIn(f, "pass2", "兩次輸入的密碼不一樣"); break; }
      t.disabled = true;
      try { await authApi("setup", "POST", { pass: f.pass.value, name: f.name.value }); openAuth(); }
      catch (err) { t.disabled = false; fieldErrorIn(f, "pass", err.message); }
      break;
    }
    case "auth-remove": {
      if (!t.dataset.sure) { t.textContent = t.dataset.me ? "確定移除這部？" : "確定移除？"; t.dataset.sure = "1"; break; }
      try { await authApi("devices/" + id, "DELETE"); if (t.dataset.me) { location.reload(); break; } openAuth(); } catch (err) { t.textContent = err.message; }
      break;
    }
    case "auth-password": {
      const f = $("#pwForm");
      try { await authApi("password", "POST", { old: f.old.value, pass: f.pass.value }); t.textContent = "✓ 已更改"; f.old.value = f.pass.value = ""; }
      catch (err) { fieldErrorIn(f, /目前/.test(err.message) ? "old" : "pass", err.message); }
      break;
    }
    case "auth-disable": {
      const f = $("#offForm");
      try { await authApi("disable", "POST", { pass: f.pass.value }); openAuth(); } catch (err) { fieldErrorIn(f, "pass", err.message); }
      break;
    }
    case "shop-filter": S.shopFilter = id; render(); break;
    case "shop-quick": {
      const f = $("#shopAdd"), name = f.q.value.trim();
      if (!name) { f.q.focus(); break; }
      commit((doc) => { doc.shopping = doc.shopping || []; doc.shopping.push({ id: "s-" + uid(), name, qty: 1, cur: localCur(), done: false }); });
      if (S.shopFilter === "done") { S.shopFilter = "todo"; render(); }
      const q = $("#shopAdd [name=q]"); if (q) q.focus();
      break;
    }
    case "shop-done": commit((doc) => { const x = (doc.shopping || []).find((e) => e.id === id); if (x) x.done = !x.done; }); break;
    case "shop-edit": $("#lightbox").hidden = true; openShopEditor(id); break;
    case "shop-add-photo": { const inp = $("#shopFile"); inp.value = ""; inp.click(); break; }
    case "shop-del-photo": SHOPED.photos.splice(+t.dataset.i, 1); $("#shopPhotos").innerHTML = shopPhotosHTML(); break;
    case "shop-photo": {
      const x = (S.doc.shopping || []).find((e) => e.id === id); if (!x) break;
      const lb = $("#lightbox");
      lb.innerHTML = `<img src="${esc(photoUrl(t.dataset.photo))}" alt=""><button data-act="lb-close">✕</button>
        <div class="lb-tools">${x.photos.length > 1 ? x.photos.map((p, i) => `<button data-act="shop-photo" data-id="${esc(id)}" data-photo="${esc(p)}" ${p === t.dataset.photo ? 'style="background:#72598e"' : ""}>${i + 1}</button>`).join("") : ""}<button data-act="shop-edit" data-id="${esc(id)}">編輯項目</button></div>`;
      lb.hidden = false; break;
    }
    case "shop-save": {
      const f = $("#shopForm");
      const name = f.name.value.trim();
      if (!name) { fieldErrorIn(f, "name", "請輸入要買甚麼"); break; }
      const c = readCost(f) || { plan: null, actual: null, cur: f.costCur.value };
      const vals = { name, qty: Math.max(1, parseInt(f.qty.value, 10) || 1), forWho: f.forWho.value.trim(), where: f.where.value.trim(), note: f.note.value.trim(), share: undefined, by: undefined, for: undefined, ...c, photos: SHOPED && SHOPED.photos.length ? SHOPED.photos.slice() : undefined };
      if (f.done) vals.done = f.done.checked;
      closeSheet();
      commit((doc) => {
        doc.shopping = doc.shopping || [];
        if (id) { const o = doc.shopping.find((e) => e.id === id); if (o.hkd != null && (o.actual !== vals.actual || o.cur !== vals.cur)) { delete o.hkd; delete o.stmt; } Object.assign(o, vals); }
        else doc.shopping.push({ id: "s-" + uid(), done: false, ...vals });
      });
      break;
    }
    case "shop-delete": {
      if (!t.dataset.sure) { t.textContent = "再按一次確定刪除"; t.dataset.sure = "1"; break; }
      closeSheet();
      commit((doc) => { doc.shopping = (doc.shopping || []).filter((e) => e.id !== id); });
      break;
    }
    case "sched-calc": schedCalc(); break;
    case "sched-apply": schedApply(); break;
    case "variant-idea": {
      const k = +t.dataset.k;
      commit((doc) => {
        const f = findItem(id); if (!f) return { msg: "找不到這個行程" };
        const it = f.item;
        if (it.variants.length < 2) return;
        const oldEnd = endOf(it), a0 = it.active || 0;
        const v = it.variants.splice(k, 1)[0];
        if (a0 > k) it.active = a0 - 1;
        else if (a0 === k) it.active = Math.min(a0, it.variants.length - 1);
        // 移走的是使用中的方案：之後的時間按新方案的長度調整
        if (a0 === k && !f.parent && f.day.kind === "day" && oldEnd != null) ripple(f.day, it, endOf(it) - oldEnd);
        const ni = { id: uid(), start: null, locked: false, done: false, active: 0, children: [], variants: [v],
          from: `${f.day.label}「${V(it).title}」的方案`, fromDay: f.day.kind === "day" ? f.day.id : undefined, fromStart: it.start };
        ideasDayOf(doc, true).items.push(ni);
        return { msg: `已把「${v.title}」移到備選地點` };
      });
      break;
    }
    case "variant-out": {
      const k = +t.dataset.k;
      commit(() => {
        const f = findItem(id); if (!f) return { msg: "找不到這個行程" };
        const it = f.item;
        if (it.variants.length < 2 || k === (it.active || 0)) return;
        const v = it.variants.splice(k, 1)[0];
        if ((it.active || 0) > k) it.active -= 1;
        const d = f.day;
        const timed = d.kind === "day" && v.type !== "info" && !f.parent;
        const start = timed ? (endOf(it) ?? it.start) : f.parent ? endOf(it) : null;
        const ni = { id: uid(), start, locked: false, done: false, active: 0, variants: [v] };
        if (!f.parent) ni.children = [];
        if (timed && !v.dur) v.dur = 60;
        f.arr.splice(f.index + 1, 0, ni);
        if (timed && start != null) {
          const list = seq(d), p = list.findIndex((x) => x.item === ni);
          const next = list.slice(p + 1).map((x) => x.item).find((x) => x.start != null);
          const delta = next ? endOf(ni) - next.start : 0;
          if (delta > 0) { const n = rippleFrom(d, p, delta); if (n) return { msg: `已把「${v.title}」加入行程（${fmt(start)}），之後 ${n} 項延後 ${durText(delta)}` }; }
        }
        return { msg: `已把「${v.title}」加入行程${start != null ? `（${fmt(start)}）` : ""}` };
      });
      break;
    }
    case "map-sel": selectStop(day(), +t.dataset.i, true); $("#routeMap") && $("#routeMap").scrollIntoView({ block: "center", behavior: "smooth" }); break;
    case "map-step": { const n = routeStops(day()).length; selectStop(day(), Math.max(0, Math.min(n - 1, (S.mapSel || 0) + +t.dataset.dir)), true); break; }
    case "card-close": S.cardOff = true; ls.set("trip.cardOff", "1"); selectStop(day(), S.mapSel || 0, false); break;
    case "card-show": S.cardOff = false; ls.set("trip.cardOff", ""); selectStop(day(), S.mapSel || 0, false); break;
    case "place-edit": openPlaceEditor(id); break;
    case "place-save": case "place-remove": {
      const f = $("#placeForm");
      const name = f.name.value.trim(), raw = f.url.value.trim(), addr = f.addr.value.trim();
      if (a === "place-save" && !name && !raw && !addr) { fieldErrorIn(f, "name", "請輸入地點名稱、地圖網址或地址"); break; }
      let url = normUrl(raw);
      if (a === "place-save" && raw && !url) { fieldErrorIn(f, "url", "網址格式不正確"); break; }
      if (a === "place-save" && !raw) url = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(name || addr);
      const pid = t.dataset.id;
      closeSheet();
      commit((doc) => {
        const f2 = findItem(pid); if (!f2) return;
        const v = V(f2.item); v.links = v.links || [];
        const k = v.links.findIndex(isMapLink);
        if (a === "place-remove") { if (k >= 0) v.links.splice(k, 1); return; }
        const link = { kind: "map", label: name || addr || url.replace(/^https?:\/\/(www\.)?/, "").split("/")[0], url };
        if (addr) link.addr = addr;
        if (k >= 0) { const old = v.links[k]; if (old.label === link.label && old.url === link.url && (old.addr || "") === addr) return; if (old.geo) link.geo = old.geo; v.links[k] = link; }
        else v.links.unshift(link);
      });
      break;
    }
    case "map-goto": {
      S.view = "list"; ls.set("trip.view", "list"); S.open.add(id); S.q = "";
      const f = findItem(id); if (f && f.item.done) S.expanded.add(id);
      render();
      requestAnimationFrame(() => { const el = $(`[data-act=toggle][data-id="${CSS.escape(id)}"]`); if (el) el.scrollIntoView({ block: "center", behavior: "smooth" }); });
      break;
    }
    case "expense-new": openExpenseEditor(""); break;
    case "expense-at": {
      // 在行程時間線中間加入支出：預設日期是這一天，時間是前一個行程結束時間
      const d = day(), at = +t.dataset.at, n = at >= 0 ? d.items[at] : null;
      const prev = n ? (isBranch(n) ? activeRoute(n).items.filter((x) => x.start != null).pop() : n) : null;
      openExpenseEditor("", { dayId: d.id, time: prev && prev.start != null ? endOf(prev) : undefined });
      break;
    }
    case "reorder-go": closeSheet(); keepAnchor(() => commit(() => ({ sort: true }), "已按時間重新排列")); break;
    case "rc-open": openReceipt(); break;
    case "stm-open": openStatement(); break;
    case "stm-copy": {
      let ok = false; try { await navigator.clipboard.writeText(STM_PROMPT); ok = true; } catch {}
      if (!ok) { const x = $("#stmText"); if (x) { x.value = STM_PROMPT; x.focus(); x.select(); try { ok = document.execCommand("copy"); } catch {} } }
      t.innerHTML = ok ? `${icon("check")} 已複製提示，可以貼到 AI App` : `${icon("note")} 提示已放在下面，請手動複製`; t.classList.add("copied");
      if (ok) notice("已複製提示"); else notice("未能自動複製，請手動複製下面的提示");
      setTimeout(() => { if (t.isConnected) { t.innerHTML = `${icon("note")} 複製提示`; t.classList.remove("copied"); } }, 3000);
      break;
    }
    case "stm-parse": { const lines = parseStatement($("#stmText").value); if (!lines.length) { notice("讀不到 CSV，請確認第一行是 date,description,currency,amount,hkd"); break; } const cands = stmMatch(lines); STM = { lines, cands }; renderStatement(); break; }
    case "stm-apply": applyStatement(); break;
    case "rc-group": openReceiptGroup(id); break;
    case "rc-photo": { const inp = $("#rcFile"); inp.value = ""; inp.click(); break; }
    case "rc-paste-open": openReceiptPaste(); break;
    case "rc-back": openReceipt(); break;
    case "rc-copy": {
      let ok = false; try { await navigator.clipboard.writeText(RECEIPT_PROMPT); ok = true; } catch {}
      if (!ok) { const x = $("#rcText"); if (x) { x.value = RECEIPT_PROMPT; x.focus(); x.select(); try { ok = document.execCommand("copy"); } catch {} } }
      t.innerHTML = ok ? `${icon("check")} 已複製提示，可以貼到 AI App` : `${icon("note")} 提示已放在下面，請手動複製`; t.classList.add("copied");
      if (ok) notice("已複製提示"); else notice("未能自動複製，請手動複製下面的提示");
      setTimeout(() => { if (t.isConnected) { t.innerHTML = `${icon("note")} 複製提示`; t.classList.remove("copied"); } }, 3000);
      break;
    }
    case "rc-parse": { const data = pickJSON($("#rcText").value); if (!data || !Array.isArray(data.items)) { notice("讀不到結果，請確認貼上了 AI 回覆的 JSON"); break; } openReceiptConfirm(data, null); break; }
    case "rc-del": rcRead(); RC.items.splice(+t.dataset.i, 1); renderReceiptConfirm(); break;
    case "rc-add": rcRead(); RC.items.push({ name: "", orig: "", qty: 1, amount: null, for: "" }); renderReceiptConfirm(); break;
    case "rc-save": saveReceipt(); break;
    case "rc-zoom": { const lb = $("#lightbox"); lb.innerHTML = `<img src="${esc(t.src)}" alt=""><button data-act="lb-close">✕</button>`; lb.hidden = false; break; }
    case "cat-view": S.catView = id; render(); break;
    case "bill-pick-on": S.billPick = new Set(); render(); break;
    case "bill-pick-off": S.billPick = null; render(); break;
    case "bill-pick": if (S.billPick) { S.billPick.has(id) ? S.billPick.delete(id) : S.billPick.add(id); keepAnchor(() => render()); } break;
    case "bill-pick-all": {
      if (!S.billPick) break;
      const mem = costRows().filter((r) => r.bill === id), all = mem.every((r) => S.billPick.has(r.key));
      for (const r of mem) all ? S.billPick.delete(r.key) : S.billPick.add(r.key);
      keepAnchor(() => render()); break;
    }
    case "bill-make": {
      const keys = [...(S.billPick || [])], sel = new Set(keys);
      const all = costRows(), bills = billMap(all);
      // 涉及的舊單據：有任何一件商品被選中的單據
      const involved = [...new Set(all.filter((r) => sel.has(r.key) && r.bill && bills.has(r.bill)).map((r) => r.bill))];
      S.billPick = null;
      if (!keys.length && !involved.length) { render(); break; }
      const rows = all.filter((r) => sel.has(r.key));
      const days = [...new Set(rows.map((r) => r.day && r.day.id).filter(Boolean))];
      const target = involved[0] || "b-" + uid();
      const removed = all.filter((r) => r.bill && involved.includes(r.bill) && !sel.has(r.key));
      commit((doc) => {
        doc.bills = doc.bills || [];
        if (!doc.bills.some((b) => b.id === target)) {
          const old = bills.get(target);
          doc.bills.push({ id: target, title: old ? old.title : (rows.find((r) => r.extra && r.note) || {}).note?.split(" · ")[0] || rows[0].title + (rows.length > 1 ? " 等" : ""), ...(days.length === 1 ? {} : { dayId: "" }) });
        }
        for (const r of removed) setRowBill(doc, r.key, null); // 取消勾選的商品移出單據
        for (const k of keys) setRowBill(doc, k, target);
        // 合併後不再使用的單據
        const usedIds = new Set(costRows().map((r) => r.bill).filter(Boolean));
        doc.bills = doc.bills.filter((b) => usedIds.has(b.id));
      });
      if (keys.length) { S.billOpen = S.billOpen || new Set(); S.billOpen.add(target); if (!involved.length) openBill(target); }
      break;
    }
    case "bill-toggle": S.billOpen = S.billOpen || new Set(); S.billOpen.has(id) ? S.billOpen.delete(id) : S.billOpen.add(id); keepAnchor(() => render()); break;
    case "bill-open": openBill(id); break;
    case "bill-save": {
      const f = $("#billForm"), title = f.title.value.trim() || "單據", dv = f.dayId.value;
      closeSheet();
      commit((doc) => {
        doc.bills = doc.bills || [];
        let b = doc.bills.find((x) => x.id === id);
        if (!b) { b = { id }; doc.bills.push(b); for (const e of doc.expenses || []) if (e.receipt === id) e.bill = id; }
        b.title = title; if (dv === "__auto") delete b.dayId; else b.dayId = dv;
      }, "已儲存單據");
      break;
    }
    case "bill-remove": { const bid = t.dataset.bill; commit((doc) => setRowBill(doc, id, null)); openBill(bid); break; }
    case "bill-split": {
      if (!t.dataset.sure) { t.textContent = "再按一次拆散"; t.dataset.sure = "1"; break; }
      closeSheet();
      commit((doc) => { for (const r of costRows()) if (r.bill === id) setRowBill(doc, r.key, null); doc.bills = (doc.bills || []).filter((x) => x.id !== id); }, "已拆散單據");
      break;
    }
    case "mf-clear": S.mf = { type: "", pay: "", by: "", for: "", hk: "" }; render(); break;
    case "expense-edit": openExpenseEditor(id); break;
    case "expense-save": {
      const f = $("#expForm");
      if (!f.title.value.trim()) { fieldErrorIn(f, "title", "請輸入項目名稱"); break; }
      const c = readCost(f);
      if (!c) { fieldErrorIn(f, "costPlan", "請輸入預計或實際金額"); break; }
      const tm = parseHHMM(f.time.value);
      const vals = { title: f.title.value.trim(), type: f.type.value, dayId: f.dayId.value, time: tm == null ? undefined : tm, note: f.note.value.trim(), share: undefined, by: undefined, for: undefined, photos: undefined, ...c };
      closeSheet();
      commit((doc) => {
        doc.expenses = doc.expenses || [];
        if (id) { const o = doc.expenses.find((x) => x.id === id); if (o.hkd != null && (o.actual !== vals.actual || o.cur !== vals.cur)) { delete o.hkd; delete o.stmt; } Object.assign(o, vals); }
        else doc.expenses.push({ id: "e-" + uid(), ...vals });
      }, id ? "已儲存支出" : "已新增支出");
      break;
    }
    case "expense-delete": {
      if (!t.dataset.sure) { t.textContent = "再按一次確定刪除"; t.dataset.sure = "1"; break; }
      closeSheet();
      commit((doc) => { doc.expenses = (doc.expenses || []).filter((x) => x.id !== id); }, "已刪除支出");
      break;
    }

    case "tab": S.dayId = id; S.q = ""; render(); window.scrollTo(0, 0); break;
    case "add-day": openDayEditor(true, t.dataset.kind); break;
    case "edit-day": openDayEditor(false); break;
    case "arrive": doArrive(id); break;
    case "arrive-ask": openArriveUndo(id); break;
    case "arrive-undo": closeSheet(); doArriveUndo(id); toast("已取消到達，時間已還原"); break;
    case "leave": S.expanded.delete(id); doLeave(id); break;
    case "done": S.expanded.delete(id); commit(() => { const f = findItem(id); f.item.done = !f.item.done; }); break;
    case "toggle": toggleOpen(id); break;
    case "route": {
      const d = day(); const b = findBranch(d, t.dataset.branch); const k = b.routes.findIndex((r) => r.id === id);
      commit((doc) => {
        const dd = doc.days.find((x) => x.id === d.id); const bb = findBranch(dd, b.id);
        const res = switchRoute(dd, bb, id);
        const name = `路線 ${planLetter(k)}`;
        return { msg: res && res.n ? `已切換到${name}，匯合後 ${res.n} 項${res.delta > 0 ? "延後" : "提前"} ${durText(Math.abs(res.delta))}` : `已切換到${name}` };
      });
      break;
    }
    case "route-add": {
      const did = day().id, bid = t.dataset.branch; closeSheet();
      commit((doc) => {
        const d = doc.days.find((x) => x.id === did); const b = findBranch(d, bid);
        const r = activeRoute(b); const letter = planLetter(b.routes.length);
        const nr = { id: "r-" + uid(), name: "", items: copyItems(r.items) };
        b.routes.push(nr); b.active = nr.id;
        return { msg: `已複製成路線 ${letter}，修改它不會影響其他路線` };
      });
      break;
    }
    case "branch-edit": openBranchEditor(id); break;
    case "branch-new": openBranchCreator(id); break;
    case "move-out": closeSheet(); openMoveOut(id); break;
    case "move-out-go": doMoveOut(id, !!t.dataset.pull); break;
    case "move-in": closeSheet(); openMoveIn(id); scrollChecked(); break;
    case "move-in-go": doMoveIn(id); break;
    case "idea-filter": S.ideaFilter = id; render(); break;
    case "view": S.view = id; ls.set("trip.view", id); render(); window.scrollTo(0, 0); break;
    case "branch-create": {
      const f = $("#branchForm"); const endIdx = +f.querySelector("[name=end]:checked").value;
      const nameA = f.nameA.value.trim(), nameB = f.nameB.value.trim();
      const did = day().id; closeSheet();
      commit((doc) => {
        const d = doc.days.find((x) => x.id === did);
        const i = d.items.findIndex((x) => x.id === id);
        const seg = d.items.slice(i, endIdx + 1);
        const b = { id: "br-" + uid(), branch: true, routes: [
          { id: "r-" + uid(), name: nameA, items: seg },
          { id: "r-" + uid(), name: nameB, items: copyItems(seg) },
        ] };
        b.active = b.routes[1].id;
        d.items.splice(i, seg.length, b);
        return { msg: "已建立分叉，現在顯示路線 B，可以直接修改" };
      });
      break;
    }
    case "route-save": {
      const name = $("#routeForm").name.value.trim(); const did = day().id, bid = t.dataset.branch;
      closeSheet();
      commit((doc) => { const b = findBranch(doc.days.find((x) => x.id === did), bid); activeRoute(b).name = name; }, "已儲存");
      break;
    }
    case "route-delete": {
      if (!t.dataset.sure) { t.textContent = "再按一次確定刪除這條路線"; t.dataset.sure = "1"; break; }
      const did = day().id, bid = t.dataset.branch; closeSheet();
      commit((doc) => {
        const d = doc.days.find((x) => x.id === did); const b = findBranch(d, bid);
        const cur = activeRoute(b); const other = b.routes.find((r) => r !== cur);
        switchRoute(d, b, other.id);
        b.routes = b.routes.filter((r) => r !== cur);
        if (b.routes.length === 1) { d.items.splice(d.items.indexOf(b), 1, ...b.routes[0].items); return { msg: "已刪除路線，只剩一條路線，已解除分叉" }; }
        return { msg: "已刪除路線" };
      });
      break;
    }
    case "branch-dissolve": {
      if (!t.dataset.sure) { t.textContent = "再按一次確定解除（其他路線會刪除）"; t.dataset.sure = "1"; break; }
      const did = day().id, bid = t.dataset.branch; closeSheet();
      commit((doc) => { const d = doc.days.find((x) => x.id === did); const b = findBranch(d, bid); d.items.splice(d.items.indexOf(b), 1, ...activeRoute(b).items); }, "已解除分叉");
      break;
    }
    case "variant": {
      const k = +t.dataset.k;
      const f = findItem(id);
      if ((f.item.active || 0) === k) break;
      commit(() => {
        const g = findItem(id);
        const oldEnd = endOf(g.item);
        g.item.active = k;
        const label = `已切換到方案 ${String.fromCharCode(65 + k)}`;
        if (!g.parent && g.day.kind === "day" && oldEnd != null) {
          const delta = endOf(g.item) - oldEnd;
          const n = ripple(g.day, g.item, delta);
          if (n && delta) return { msg: `${label}，之後 ${n} 項${delta > 0 ? "延後" : "提前"} ${durText(Math.abs(delta))}` };
        }
        return { msg: label };
      });
      break;
    }
    case "add-main": openEditor({ mode: "new-main", at: +t.dataset.at, type: t.dataset.type, route: t.dataset.route || "" }); break;
    case "fold": S.expanded.has(id) ? S.expanded.delete(id) : S.expanded.add(id); render(); break;
    case "add-child": openEditor({ mode: "new-child", id }); break;
    case "edit": closeSheet(); openEditor({ mode: "edit", id }); break;
    case "quick-photo": {
      const inp = $("#quickPhoto"); inp.dataset.id = id; inp.dataset.memo = ""; inp.value = ""; inp.click(); break;
    }
    case "memo-photo": {
      const inp = $("#quickPhoto"); inp.dataset.id = id; inp.dataset.memo = "1"; inp.value = ""; inp.click(); break;
    }
    case "memo-view": {
      const lb = $("#lightbox");
      lb.innerHTML = `<img src="${esc(photoUrl(t.dataset.photo))}" alt=""><button data-act="lb-close">✕</button>
        <div class="lb-tools"><button data-act="memo-del" data-id="${esc(id)}" data-photo="${esc(t.dataset.photo)}">移除這張旅行相片</button></div>`;
      lb.hidden = false; break;
    }
    case "memo-del": {
      $("#lightbox").hidden = true;
      const mf = $("#memoForm"), keep = mf ? { note: mf.note.value, caption: mf.caption.value } : null;
      commit(() => { const f = findItem(id); if (!f || !f.item.memo) return; f.item.memo.photos = f.item.memo.photos.filter((p) => p !== t.dataset.photo); });
      if (keep) { openMemoEditor(id); const g = $("#memoForm"); g.note.value = keep.note; g.caption.value = keep.caption; }
      break;
    }
    case "diary-open": {
      S.dayId = DIARY; S.manage = false;
      const f = findItem(id); if (f && f.day.kind === "day") { S.diaryDay = f.day.id; S.diaryMode = "day"; }
      render(); window.scrollTo(0, 0);
      const el = document.getElementById("de-" + id); if (el) el.scrollIntoView({ block: "center" });
      openMemoEditor(id);
      break;
    }
    case "diary-jump": { const el = document.getElementById("dd-" + id); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - ($("#tabs").offsetHeight || 0) - 8, behavior: "smooth" }); break; }
    case "diary-go": closeSheet(); if (S.dayId !== DIARY) S.prevDay = S.dayId; S.dayId = DIARY; S.manage = false; render(); window.scrollTo(0, 0); if (S.trips.length < 2) loadTrips().then(() => { if (S.dayId === DIARY && S.trips.length > 1) render(); }); break;
    case "diary-back": { const days = S.doc.days; S.dayId = S.prevDay && (isSpecial(S.prevDay) || days.some((d) => d.id === S.prevDay)) && S.prevDay !== DIARY ? S.prevDay : ((days.find((d) => d.kind === "day" && dayDate(d) === todayISO()) || days.find((d) => d.kind === "day") || days[0]).id); render(); window.scrollTo(0, 0); break; }
    case "diary-trip": if (id !== S.tripId) { S.diaryDay = null; if (S.share) await loadShare(id); else { await switchTrip(id); S.dayId = DIARY; render(); } window.scrollTo(0, 0); } break;
    case "diary-mode": S.diaryMode = id; ls.set("trip.diaryMode", id); render(); window.scrollTo(0, 0); break;
    case "diary-day": S.diaryDay = id; render(); window.scrollTo(0, 0); break;
    case "album-view": {
      const f = findItem(id), e = !f && (S.doc.expenses || []).find((x) => x.id === id);
      const title = f ? V(f.item).title : e ? e.title : "", mm = f ? memoOf(f.item) : {};
      const all = f ? [...(mm.photos || []), ...((V(f.item).cost || {}).photos || [])] : e ? e.photos : [t.dataset.photo];
      const k = Math.max(0, all.indexOf(t.dataset.photo));
      const lb = $("#lightbox");
      lb.innerHTML = `<img src="${esc(photoUrl(all[k]))}" alt=""><button data-act="lb-close">✕</button>
        <div class="lb-cap"><b>${esc(title || "")}</b>${mm.caption ? `<em>${esc(mm.caption)}</em>` : ""}</div>
        <div class="lb-tools">${all.length > 1 ? all.map((p, i) => `<button data-act="album-view" data-id="${esc(id)}" data-photo="${esc(p)}" ${i === k ? 'style="background:#72598e"' : ""}>${i + 1}</button>`).join("") : ""}${!S.share ? `<button data-act="photo-edit" data-photo="${esc(all[k])}">✂ 裁切／旋轉</button>` : ""}${!S.share && f && (mm.photos || []).includes(all[k]) ? `<button data-act="memo-del" data-id="${esc(id)}" data-photo="${esc(all[k])}">移除這張</button>` : ""}</div>`;
      lb.hidden = false; break;
    }
    case "share-open": openShare(); break;
    case "ks-open": openKs(); break;
    case "ks-sync": ksRun(); break;
    case "ks-save": { const f = $("#ksForm"); localStorage.setItem(KS_KEY, JSON.stringify({ url: f.url.value.trim(), key: f.key.value.trim(), who: f.who.value, auto: f.auto.checked })); $("#ksMsg").textContent = f.auto.checked ? "已儲存，自動同步已開啟 ♡" : "已儲存（自動同步關閉）"; ksTick(); break; }
    case "exp-memo": openExpMemoEditor(id); break;
    case "exp-memo-save": {
      const f = $("#expMemoForm"), note = f.note.value, caption = f.caption.value.trim();
      closeSheet();
      commit(() => { const e = (S.doc.expenses || []).find((x) => x.id === id); if (!e) return; const mm = {}; if (note.trim()) mm.note = note; if (caption) mm.caption = caption; if (Object.keys(mm).length) e.memo = mm; else delete e.memo; });
      break;
    }
    case "exp-photo-add": { const inp = $("#expMemoFile"); inp.value = ""; inp.click(); break; }
    case "exp-photo-del": {
      const f = $("#expMemoForm"), keep = { note: f.note.value, caption: f.caption.value };
      commit(() => { const e = (S.doc.expenses || []).find((x) => x.id === id); if (e) e.photos = (e.photos || []).filter((p) => p !== t.dataset.photo); });
      openExpMemoEditor(id); const g = $("#expMemoForm"); g.note.value = keep.note; g.caption.value = keep.caption; break;
    }
    case "photo-edit": {
      const mf = $("#memoForm"), ef = $("#expMemoForm"), f = mf || ef, keep = f ? { note: f.note.value, caption: f.caption.value, id: f.dataset.id, exp: !!ef } : null;
      openPhotoEditor(t.dataset.photo, keep ? () => { keep.exp ? openExpMemoEditor(keep.id) : openMemoEditor(keep.id); const g = $(keep.exp ? "#expMemoForm" : "#memoForm"); if (g) { g.note.value = keep.note; g.caption.value = keep.caption; } } : null);
      break;
    }
    case "pe-rot": PE.rot += +id; peDraw(true); break;
    case "pe-ratio": PE.ratio = +id; $$(".pe-bar [data-act=pe-ratio]").forEach((b) => b.classList.toggle("on", b === t)); if (PE.ratio) peFitRatio(); else PE.box = { x: 0, y: 0, w: PE.W, h: PE.H }; pePlace(); break;
    case "pe-reset": PE.rot = 0; PE.ratio = 0; $$(".pe-bar [data-act=pe-ratio]").forEach((b) => b.classList.toggle("on", b.dataset.id === "0")); peDraw(true); break;
    case "pe-cancel": $("#lightbox").hidden = true; PE = null; break;
    case "pe-save": t.disabled = true; t.textContent = "儲存中…"; try { await peSave(); } catch (err) { toast("儲存失敗：" + err.message); t.disabled = false; t.textContent = "儲存"; } break;
    case "share-make": {
      const ids = $$("#shareForm [name=st]:checked").map((x) => x.value);
      if (!ids.length) { toast("請選擇最少一個旅程"); break; }
      try { const r = await fetch("/api/shares", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ trips: ids, money: !!($("#shareForm [name=money]") || {}).checked }) }); const j = await r.json(); if (!r.ok) throw new Error(j.error); openShare(j.token); } catch (err) { toast("建立分享連結失敗：" + err.message); }
      break;
    }
    case "share-copy": { const u = location.origin + "/s/" + id; try { if (navigator.share) await navigator.share({ title: "旅行回憶錄", url: u }); else { await navigator.clipboard.writeText(u); notice("已複製連結"); } } catch { try { await navigator.clipboard.writeText(u); notice("已複製連結"); } catch {} } break; }
    case "share-del": {
      if (!t.dataset.sure) { t.textContent = "再按一次停止分享"; t.dataset.sure = "1"; break; }
      try { await fetch("/api/shares/" + encodeURIComponent(id), { method: "DELETE" }); toast("已停止分享"); openShare(); } catch (err) { toast("失敗：" + err.message); }
      break;
    }
    case "journal-edit": openJournalEditor(id || (diaryCurDay() || diaryDays().find((x) => dayDate(x) === todayISO()) || diaryDays()[0]).id); break;
    case "journal-save": { const v = $("#journalForm").j.value; closeSheet(); commit(() => { const d = S.doc.days.find((x) => x.id === id); if (d) d.journal = v; }); break; }
    case "memo-edit": openMemoEditor(id); break;
    case "memo-save": {
      const f = $("#memoForm"), note = f.note.value, caption = f.caption.value.trim();
      closeSheet();
      commit(() => { const x = findItem(id); if (!x) return; const mm = x.item.memo = x.item.memo || { photos: [], note: "" }; mm.note = note; if (caption) mm.caption = caption; else delete mm.caption; });
      break;
    }
    case "memo-fav": commit(() => { const x = findItem(id); if (!x) return; const mm = x.item.memo = x.item.memo || { photos: [], note: "" }; mm.fav = !mm.fav; if (!mm.fav) delete mm.fav; }); break;
    case "photo": {
      const lb = $("#lightbox");
      const f = findItem(id), pv = V(f.item), cur = photoModeOf(f.item, pv, t.dataset.photo);
      const next = cur === "full" ? "thumb" : "full";
      lb.innerHTML = `<img src="${esc(photoUrl(t.dataset.photo))}" alt=""><button data-act="lb-close">✕</button>
        <div class="lb-tools"><button data-act="lb-mode" data-id="${esc(id)}" data-photo="${esc(t.dataset.photo)}" data-mode="${next}">${next === "full" ? "🖼 這張改為大圖顯示" : "▦ 這張改為縮圖顯示"}</button>
        <button data-act="lb-del" data-id="${esc(id)}" data-photo="${esc(t.dataset.photo)}">移除圖片</button></div>`;
      lb.hidden = false; break;
    }
    case "lb-close": $("#lightbox").hidden = true; break;
    case "lb-del":
      $("#lightbox").hidden = true;
      commit(() => { const f = findItem(id); const v = V(f.item); v.photos = v.photos.filter((p) => p !== t.dataset.photo); if (v.photoModes) delete v.photoModes[t.dataset.photo]; });
      break;
    case "lb-mode":
      $("#lightbox").hidden = true;
      commit(() => { const f = findItem(id); const v = V(f.item); v.photoModes = v.photoModes || {}; v.photoModes[t.dataset.photo] = t.dataset.mode; });
      break;
    case "close": closeSheet(); break;
    case "dur-set": { const f = $("#edForm"); if (!f || !f.dur) break; f.dur.value = id; f.dur.dispatchEvent(new Event("input", { bubbles: true })); break; }
    case "cost-view": { const lb = $("#lightbox"); lb.innerHTML = `<img src="${esc(photoUrl(t.dataset.photo))}" alt=""><button data-act="lb-close">✕</button>`; lb.hidden = false; break; }
    case "cost-add-photo": { const inp = $("#costFile"); inp.value = ""; inp.click(); break; }
    case "cost-del-photo": COSTPH.photos.splice(+t.dataset.i, 1); $("#costPhotos").innerHTML = costPhotosHTML(); break;
    case "ed-stay": { readForm(); const src = findItem(id); if (src) applyStay(ED.draft.variants[ED.k], src.item, true); const y = $(".sheet-body").scrollTop; renderEditor(); $(".sheet-body").scrollTop = y; break; }
    case "time-clear": { const inp = t.parentElement.querySelector("input"); if (inp) { inp.value = ""; inp.dispatchEvent(new Event("input", { bubbles: true })); inp.dispatchEvent(new Event("change", { bubbles: true })); } break; }
    case "ed-save": saveEditor(); break;
    case "ed-lock": {
      const f = $("#edForm"); if (!f || !f.locked) break;
      const on = !f.locked.checked; f.locked.checked = on;
      $$("#edForm .lockbtn").forEach((b) => { b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); b.setAttribute("aria-label", on ? "解除鎖定時間" : "鎖定時間"); b.innerHTML = icon(on ? "lock" : "unlock"); });
      const h = $("#lockHint"); if (h) h.textContent = on ? "🔒 時間已鎖定：前面的行程延後、拖放次序或「接上一項」時，這個時間都不會自動改變。" : "航班、訂位等不能改動的時間，可以按時間欄內的 🔓 鎖定。";
      break;
    }
    case "ed-to-child": {
      const prev = prevMainOf(); if (!prev) break;
      readForm(); ED.level = prev.id;
      const lv = $("#edForm [name=level]"); if (lv) lv.value = prev.id;
      saveEditor();
      break;
    }
    case "ed-delete": deleteFromEditor(); break;
    case "item-del": openItemDelete(id); break;
    case "tp-open": openTransportPlan(); break;
    case "tp-apply": applyTransportPlan(); break;
    case "item-del-go": doItemDelete(id, !!t.dataset.pull); break;
    case "ed-delete-go": doDelete(!!t.dataset.pull); break;
    case "ed-variant": readForm(); ED.k = +t.dataset.k; renderEditor(); break;
    case "ed-add-variant": {
      readForm();
      const base = ED.draft.variants[ED.k];
      ED.draft.variants.push({ ...clone(base), id: uid(), title: "", details: "", links: [], photos: [] });
      ED.k = ED.draft.variants.length - 1; renderEditor();
      setTimeout(() => $("#edForm [name=title]").focus(), 50);
      break;
    }
    case "ed-del-variant":
      if (ED.draft.variants.length > 1) { ED.draft.variants.splice(ED.k, 1); ED.k = Math.max(0, ED.k - 1); renderEditor(); }
      break;
    case "link-add": {
      readForm();
      const v = ED.draft.variants[ED.k];
      v.links = (v.links || []).map(({ kind, label, url, addr, geo }) => ({ kind, label, url, ...(addr ? { addr } : {}), ...(geo ? { geo } : {}) }));
      v.links.push({ kind: t.dataset.kind, label: "", url: "", _new: true });
      const y = $(".sheet-body").scrollTop; renderEditor(); $(".sheet-body").scrollTop = y;
      const rows = $$(`#edForm .lrow[data-kind="${t.dataset.kind}"]`); rows[rows.length - 1].querySelector(".l-label").focus();
      break;
    }
    case "link-del": {
      const row = t.closest(".lrow"); const box = row.parentElement;
      if (box.querySelectorAll(".lrow").length > 1) row.remove();
      else row.querySelectorAll("input").forEach((x) => (x.value = ""));
      break;
    }
    case "ed-add-photo": $("#edFile").value = ""; $("#edFile").click(); break;
    case "ed-photo-mode": {
      const v = ED.draft.variants[ED.k], p = v.photos[+t.dataset.i];
      const order = ["auto", "full", "thumb"];
      const next = order[(order.indexOf((v.photoModes && v.photoModes[p]) || "auto") + 1) % 3];
      v.photoModes = v.photoModes || {};
      if (next === "auto") delete v.photoModes[p]; else v.photoModes[p] = next;
      readForm(); $("#edPhotos").innerHTML = editPhotos(v); break;
    }
    case "ed-del-photo": readForm(); { const v = ED.draft.variants[ED.k]; if (v.photoModes) delete v.photoModes[v.photos[+t.dataset.i]]; } ED.draft.variants[ED.k].photos.splice(+t.dataset.i, 1); $("#edPhotos").innerHTML = editPhotos(ED.draft.variants[ED.k]); break;
    case "day-save": {
      const f = $("#dayForm");
      const vals = { label: f.label.value.trim() || "未命名", sub: f.sub.value.trim(), title: f.title.value.trim(), subtitle: f.subtitle.value.trim(), kind: f.kind.value };
      const isNew = !!t.dataset.new, did = id;
      closeSheet();
      commit((doc) => {
        if (isNew) {
          const d = { id: did, items: [], ...vals };
          const lastSame = doc.days.map((x) => x.kind === "day" ? "day" : "info").lastIndexOf(vals.kind === "day" ? "day" : "info");
          doc.days.splice(lastSame + 1, 0, d);
          S.dayId = did;
        } else Object.assign(doc.days.find((x) => x.id === did), vals);
      }, isNew ? "已新增分頁" : "已儲存");
      break;
    }
    case "day-move": {
      const dir = +t.dataset.dir;
      commit((doc) => {
        const i = doc.days.findIndex((x) => x.id === S.dayId), j = i + dir;
        if (j < 0 || j >= doc.days.length) return;
        [doc.days[i], doc.days[j]] = [doc.days[j], doc.days[i]];
      });
      openDayEditor(false);
      break;
    }
    case "day-delete": {
      if (t.dataset.sure) {
        closeSheet();
        commit((doc) => { doc.days = doc.days.filter((x) => x.id !== S.dayId); S.dayId = (doc.days.find((x) => x.kind === "day") || doc.days[0])?.id; }, "已刪除分頁");
      } else { t.textContent = "再按一次確定刪除"; t.dataset.sure = "1"; }
      break;
    }
    case "undo": $("#toast").hidden = true; undo(); break;
    case "take-server": S.doc = S.conflict.doc; S.version = S.conflict.version; S.conflict = null; S.pending = false; ls.del(K("pending")); persistLocal(false); render(); toast("已載入最新版本"); break;
    case "force-save": S.conflict = null; S.pending = true; await save(true); render(); break;
    case "revisions": openRevisions(); break;
    case "restore": {
      try {
        const r = await fetch(API("/revisions/" + id)); const data = await r.json();
        if (!r.ok) throw new Error(data.error);
        closeSheet();
        commit((doc) => { S.doc = data.doc; }, `已還原到第 ${data.version} 版`);
        S.doc = data.doc; persistLocal(true); render(); scheduleSave();
      } catch (err) { toast("還原失敗：" + err.message); }
      break;
    }
    case "export": {
      const blob = new Blob([JSON.stringify(S.doc, null, 2)], { type: "application/json" });
      const aEl = document.createElement("a"); aEl.href = URL.createObjectURL(blob);
      aEl.download = ((S.doc.meta && S.doc.meta.title) || "trip") + ".json"; aEl.click(); setTimeout(() => URL.revokeObjectURL(aEl.href), 2000);
      break;
    }
    case "import": $("#importFile").click(); break;
    case "offline-open": closeSheet(); openOfflineExport(); break;
    case "offline-go": makeOffline(); break;
    case "rename-trip": {
      const name = prompt("旅程名稱", S.doc.title || ""); // 單純文字輸入，非阻塞流程
      if (name != null) { closeSheet(); commit((doc) => { doc.title = name.trim() || "旅行手帳"; }, "已改名"); }
      break;
    }
    case "reload": ls.del(K("doc")); location.reload(); break;
  }
});

// ---------- 其他介面事件 ----------
function fieldErrorIn(form, name, msg) {
  const el = form[name];
  $$(".field-err").forEach((x) => x.remove());
  $$(".invalid").forEach((x) => x.classList.remove("invalid"));
  if (el) {
    el.classList.add("invalid");
    (el.closest(".field") || el.parentElement).insertAdjacentHTML("beforeend", `<small class="field-err">⚠ ${esc(msg)}</small>`);
    el.scrollIntoView({ block: "center", behavior: "smooth" });
    setTimeout(() => el.focus(), 250);
  }
  toast("未能儲存：" + msg);
}
// 「＋ 新增」：按目前分頁決定新增甚麼
function addFromBottom() {
  if (!S.doc) return;
  if (S.dayId === MONEY) { openExpenseEditor(""); return; }
  if (S.dayId === DIARY) return;
  if (S.dayId === SHOP) { openShopEditor(""); return; }
  if (S.dayId === WISH) { openWishEditor(""); return; }
  const d = day();
  if (d.kind === "day") {
    const last = d.items.length - 1;
    const n = d.items[last];
    if (n && isBranch(n)) openEditor({ mode: "new-main", at: last, route: "" });
    else openEditor({ mode: "new-main", at: last, route: "" });
  } else openEditor({ mode: "new-main", at: d.items.length - 1, type: S.ideaFilter !== "all" && S.ideaFilter !== "info" ? S.ideaFilter : "place" });
}
// 分組、備選方案展開狀態（details 的 toggle 不會冒泡，所以用 capture）
document.addEventListener("toggle", (e) => {
  const el = e.target;
  if (el.classList && el.classList.contains("period")) { const k = el.dataset.key; el.open ? S.closed.delete(k) : S.closed.add(k); }
  if (el.id === "mgmt") S.mgmtOpen = el.open;
  if (el.dataset && el.dataset.alt) { el.open ? S.altOpen.add(el.dataset.alt) : S.altOpen.delete(el.dataset.alt); }
}, true);
window.addEventListener("scroll", () => { const t = $("#tabs"); if (t) t.classList.toggle("stuck", window.scrollY > ($("#brand").offsetHeight || 80) - 4); }, { passive: true });

function setPhotoMode(m) { S.photoMode = m; ls.set("trip.photoMode", m); }
// 刷新：先上傳自己的修改，再讀取其他人編輯的最新內容
async function forceRefresh() {
  const btn = $("#refreshBtn"); if (btn) btn.classList.add("spin");
  try {
    if (S.pending) await save();
    if (S.conflict) { render(); return; }
    const before = S.version;
    const r = await fetch(API(), { cache: "no-store" });
    const data = await r.json();
    if (!r.ok) throw new Error(data.error || r.status);
    if (!S.pending) {
      S.doc = data.doc; S.version = data.version; S.savedAt = data.updatedAt; S.offline = false;
      persistLocal(false); render();
      toast(data.version !== before ? "已更新到最新內容" : "已經是最新內容");
    }
    loadTrips();
  } catch (e) { S.offline = !navigator.onLine; syncUI(); toast("刷新失敗：" + (navigator.onLine ? e.message : "目前離線")); }
  finally { const b2 = $("#refreshBtn"); if (b2) b2.classList.remove("spin"); }
}
setPhotoMode(ls.get("trip.photoMode") === "full" ? "full" : "thumb");
S.view = ls.get("trip.view") === "map" ? "map" : "list";
S.cardOff = ls.get("trip.cardOff") === "1";
S.npOpen = new Set();
S.diaryMode = ls.get("trip.diaryMode") === "album" ? "album" : "book";
// 沒有選擇過外觀的話，按手機目前的深淺色決定一次
S.theme = ["dark", "light", "cute"].includes(ls.get("trip.theme")) ? ls.get("trip.theme") : (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
document.documentElement.dataset.theme = S.theme;
setTheme(S.theme);

document.addEventListener("input", (e) => {
  if (e.target.classList && e.target.classList.contains("invalid")) { e.target.classList.remove("invalid"); const er = e.target.closest(".field")?.querySelector(".field-err"); if (er) er.remove(); }
  if (e.target.dataset.act === "search") { S.q = e.target.value; render(); }
  if (/^cost(Plan|Actual)$/.test(e.target.name || "")) updateCostPreview();
  if (e.target.closest && e.target.closest("#rcForm") && RC) { rcRead(); const el = $("#rcSum"); if (el) el.innerHTML = rcSumHTML(); }
  if (e.target.dataset && e.target.dataset.imp != null && e.target.dataset.k && IMP) { const x = IMP.items[+e.target.dataset.imp]; x.data[e.target.dataset.k] = e.target.value; if (e.target.dataset.k === "title") { const n = IMP.items.filter((y) => y.use !== false && y.data.title).length; const go = $("#impGo"); if (go) { go.disabled = !n; go.textContent = n ? `加入備選地點（${n}）` : "加入備選地點"; } } }
  if (e.target.dataset && e.target.dataset.journal) { const id = e.target.dataset.journal, val = e.target.value; autosize(e.target); diaryWrite((doc) => { const d = doc.days.find((x) => x.id === id); if (d) { if (val.trim()) d.journal = val; else delete d.journal; } }); }
  if (e.target.dataset && e.target.dataset.memo && e.target.classList.contains("de-note")) { const id = e.target.dataset.memo, val = e.target.value; autosize(e.target); diaryWrite(() => { const f = findItem(id); if (!f) return; f.item.memo = f.item.memo || { photos: [] }; f.item.memo.note = val; }); }
  // 開始／持續時間／結束 互相連動
  if (e.target.form && e.target.form.id === "edForm" && e.target.form.dur && ["start", "end", "dur"].includes(e.target.name)) {
    const f = e.target.form, st = parseHHMM(f.start.value), en = parseHHMM(f.end.value), du = parseInt(f.dur.value, 10);
    if (e.target.name === "end") { if (st != null && en != null) { let d = en - st; if (d < 0) d += 1440; f.dur.value = d; } else if (en == null) f.dur.value = ""; }
    else if (st != null && du >= 0) f.end.value = hhmm(st + du);
  }
  if ((e.target.name === "start" || e.target.name === "tdur") && e.target.form && e.target.form.id === "edForm" && $("#arrHint")) {
    const f = e.target.form, st = parseHHMM(f.start.value), m = parseInt(f.tdur.value, 10);
    $("#arrHint").innerHTML = arrText(st, m);
  }
});

document.addEventListener("change", async (e) => {
  if (e.target.id === "rcFile" && e.target.files[0]) { receiptFromPhoto(e.target.files[0]); return; }
  if (STM && e.target.dataset && e.target.dataset.stm != null) { const L = STM.lines[+e.target.dataset.stm]; const v = e.target.value; for (const o of STM.lines) if (o !== L && v && o.match === v) o.match = ""; L.match = v; renderStatement(); return; }
  if (STM && e.target.dataset && e.target.dataset.stmnew != null) { STM.lines[+e.target.dataset.stmnew].add = e.target.checked; return; }
  if (e.target.id === "expMemoFile" && e.target.files.length) {
    const f = $("#expMemoForm"), id = f.dataset.id, keep = { note: f.note.value, caption: f.caption.value };
    try { const ids = await uploadFiles([...e.target.files]); commit(() => { const x = (S.doc.expenses || []).find((y) => y.id === id); if (x) x.photos = [...(x.photos || []), ...ids]; }); openExpMemoEditor(id); const g = $("#expMemoForm"); g.note.value = keep.note; g.caption.value = keep.caption; } catch (err) { toast("上傳失敗：" + err.message); }
    return;
  }
  if (e.target.dataset && e.target.dataset.mf) { S.mf = S.mf || {}; S.mf[e.target.dataset.mf] = e.target.value; render(); return; }
  if (e.target.name === "costCur") { updateCostPreview(); return; }
  if (e.target.form && e.target.form.id === "schedForm") { const go = $("#schedGo"); if (go) { go.dataset.act = "sched-calc"; go.textContent = "重新計算"; go.disabled = false; } return; }
  if (e.target.name === "type" && e.target.form && e.target.form.id === "edForm") {
    readForm();
    const v = ED.draft.variants[ED.k];
    if (v.type === "stay") {
      const d = S.doc.days.find((x) => x.id === ED.dayId);
      if (d && d.kind === "day") { const src = stayForDate(dayDate(d), ED.draft.id); if (src) applyStay(v, src, false); }
      else if (!v.stayFrom) { const days = S.doc.days.filter((x) => x.kind === "day"); if (days.length) { v.stayFrom = dayDate(days[0]) || undefined; v.stayTo = days.length > 1 && dayDate(days[days.length - 1]) || undefined; } }
    }
    renderEditor(); return;
  }
  if (e.target.name === "day" && e.target.form && e.target.form.id === "moveForm") { openMoveIn(e.target.dataset.id, e.target.value); scrollChecked(); return; }
  if (e.target.id === "edFile") {
    const files = [...e.target.files]; if (!files.length) return;
    readForm();
    try {
      const ids = await uploadFiles(files, (i, n) => { ED.uploading = `${i + 1}/${n}`; $("#edPhotos").innerHTML = editPhotos(ED.draft.variants[ED.k]); });
      if (!ED) return;
      ED.uploading = null; ED.draft.variants[ED.k].photos.push(...ids);
      $("#edPhotos").innerHTML = editPhotos(ED.draft.variants[ED.k]);
    } catch (err) { if (ED) { ED.uploading = null; $("#edPhotos").innerHTML = editPhotos(ED.draft.variants[ED.k]); } toast("圖片上傳失敗：" + err.message); }
  }
  if (e.target.id === "costFile") {
    const files = [...e.target.files]; if (!files.length) return;
    try { const ids = await uploadFiles(files, (i, n) => { COSTPH.uploading = `${i + 1}/${n}`; const el = $("#costPhotos"); if (el) el.innerHTML = costPhotosHTML(); }); COSTPH.photos.push(...ids); } catch {}
    COSTPH.uploading = null; const el = $("#costPhotos"); if (el) el.innerHTML = costPhotosHTML();
    return;
  }
  if (e.target.id === "impFile") { const files = [...e.target.files]; if (files.length) impFiles(files); return; }
  if (e.target.dataset && e.target.dataset.impUse != null && IMP) { IMP.items[+e.target.dataset.impUse].use = e.target.checked; impRender(); return; }
  if (e.target.dataset && e.target.dataset.impKeep != null && IMP) { IMP.items[+e.target.dataset.impKeep].keep = e.target.checked; return; }
  if (e.target.dataset && e.target.dataset.imp != null && e.target.tagName === "SELECT" && IMP) { IMP.items[+e.target.dataset.imp].data.type = e.target.value; return; }
  if (e.target.id === "shopFile") {
    const files = [...e.target.files]; if (!files.length || !SHOPED) return;
    try {
      const ids = await uploadFiles(files, (i, n) => { SHOPED.uploading = `${i + 1}/${n}`; const el = $("#shopPhotos"); if (el) el.innerHTML = shopPhotosHTML(); });
      SHOPED.uploading = null; SHOPED.photos.push(...ids);
    } catch (err) { SHOPED.uploading = null; }
    const el = $("#shopPhotos"); if (el) el.innerHTML = shopPhotosHTML();
    return;
  }
  if (e.target.id === "quickPhoto") {
    const files = [...e.target.files], id = e.target.dataset.id, memo = e.target.dataset.memo === "1"; if (!files.length) return;
    try {
      const ids = await uploadFiles(files);
      if (memo) {
        const mf = $("#memoForm"), keep = mf && mf.dataset.id === id ? { note: mf.note.value, caption: mf.caption.value } : null;
        commit(() => { const f = findItem(id); if (!f) return; f.item.memo = f.item.memo || { photos: [], note: "" }; f.item.memo.photos = [...(f.item.memo.photos || []), ...ids]; });
        if (keep) { openMemoEditor(id); const g = $("#memoForm"); g.note.value = keep.note; g.caption.value = keep.caption; }
        return;
      }
      commit(() => { const f = findItem(id); V(f.item).photos.push(...ids); });
    } catch (err) { toast("圖片上傳失敗：" + err.message); }
  }
  if (e.target.id === "importFile") {
    const file = e.target.files[0]; if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!Array.isArray(data.days)) throw new Error("不是這個網站匯出的格式");
      closeSheet();
      commit(() => { S.doc = data; }, "已匯入");
      S.doc = data; persistLocal(true); render(); scheduleSave();
    } catch (err) { toast("匯入失敗：" + err.message); }
  }
});
window.addEventListener("online", () => { S.offline = false; save(); });
window.addEventListener("offline", () => { S.offline = true; syncUI(); });
document.addEventListener("visibilitychange", () => { if (!document.hidden) { S.pending ? save() : refresh(); } });
setInterval(() => { S.pending ? save() : refresh(); }, 30000);
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.form && e.target.form.id === "shopAdd" && !e.isComposing) { e.preventDefault(); $("[data-act=shop-quick]").click(); }
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeSheet(); $("#lightbox").hidden = true; } });

window.addEventListener("hashchange", () => { const h = (location.hash.match(/t=([\w-]+)/) || [])[1]; if (h && h !== S.tripId) switchTrip(h); });
const shareTok = (location.pathname.match(/^\/s\/([\w-]+)/) || [])[1];
if (window.OFFLINE) {
  // 離線版 .html：資料和相片都包在檔案內，唯讀（修改不會儲存）
  const O = window.OFFLINE;
  S.static = true; S.trips = O.trips; S.tripId = O.current && O.docs[O.current] ? O.current : O.trips[0].id;
  S.doc = JSON.parse(JSON.stringify(O.docs[S.tripId])); S.version = 1; S.wish = O.wish || null;
  document.body.insertAdjacentHTML("afterbegin", `<div class="offbar">離線版 · ${esc(new Date(O.at).toLocaleString("zh-HK"))} 匯出 · 修改不會儲存</div>`);
  render(); syncUI && syncUI();
} else if (shareTok) {
  // 分享的日記：唯讀，不用認證，不儲存任何東西
  S.share = shareTok; S.diaryDay = "all";
  loadShare(null);
} else {
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => {});
  (async () => {
    S.tripId = await pickTrip();
    load();
    loadTrips();
  })();
}
})();
