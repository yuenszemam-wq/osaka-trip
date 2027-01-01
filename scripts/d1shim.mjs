// 用 node:sqlite 模擬 Cloudflare D1（本機開發和測試用）
class Stmt {
  constructor(db, sql, args = []) { this.db = db; this.sql = sql; this.args = args; }
  bind(...a) { return new Stmt(this.db, this.sql, a); }
  async first() { return this.db.prepare(this.sql).get(...this.args) ?? null; }
  async all() { return { results: this.db.prepare(this.sql).all(...this.args) }; }
  async run() { const r = this.db.prepare(this.sql).run(...this.args); return { meta: { changes: Number(r.changes) } }; }
}
export const d1 = (sqlite) => ({
  prepare: (sql) => new Stmt(sqlite, sql),
  async batch(list) { const out = []; sqlite.exec("BEGIN"); try { for (const s of list) out.push(await s.run()); sqlite.exec("COMMIT"); } catch (e) { sqlite.exec("ROLLBACK"); throw e; } return out; },
});
