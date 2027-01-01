// Cloudflare Workers 入口：先做裝置認證檢查，/api/* 由 lib/api.js 處理，其他由 public/ 靜態檔案提供
import { handleApi, publicShare, publicSharePhoto } from "../lib/api.js";
import { handleAuth, gate, loginPage } from "../lib/auth.js";
import { json } from "../lib/db.js";
import { handleIngest } from "../lib/ingest.js";
import { handleMcp } from "../lib/mcp.js";

// 不需要認證的檔案（只有圖示等，沒有行程資料）
const OPEN = /^\/(icon[\w-]*\.png|manifest\.webmanifest|favicon\.ico|style\.css|app\.js)$/;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const p = url.pathname;
    if (p.startsWith("/api/auth/")) return handleAuth(request, env);
    // 其他程式（緞帶小金庫）同步支出：用密鑰認證；設定密鑰的部分仍要已認證裝置
    if (p.startsWith("/api/ingest/")) return handleIngest(request, env, async () => (await gate(request, env)).ok);
    // Claude 連接器：網址內的密鑰就是認證
    if (p.startsWith("/mcp/")) return handleMcp(request, env);
    // 分享的日記：不用認證，只讀
    let m;
    if ((m = /^\/api\/share\/([\w-]+)\/photos\/([\w-]+)$/.exec(p)) && request.method === "GET") return publicSharePhoto({ request, env, ctx, params: { token: m[1], id: m[2] } });
    if ((m = /^\/api\/share\/([\w-]+)\/?$/.exec(p)) && request.method === "GET") return publicShare({ request, env, ctx, params: { token: m[1] } });
    if (/^\/s\/[\w-]+\/?$/.test(p) && request.method === "GET") return env.ASSETS.fetch(new Request(new URL("/", url), { headers: request.headers }));
    if (!OPEN.test(p)) {
      let g;
      try { g = await gate(request, env); } catch (e) { return json({ error: e.message || String(e) }, 500); }
      if (!g.ok) return p.startsWith("/api/") ? json({ error: "這部裝置未認證", auth: true }, 401) : loginPage();
    }
    if (p.startsWith("/api/")) return handleApi(request, env, ctx);
    return env.ASSETS.fetch(request);
  },
};
