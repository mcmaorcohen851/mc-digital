#!/usr/bin/env node
/* מעבר האתר לדומיין חדש: מחליף את הכתובת בכל הקבצים ומוסיף הפניות קבועות ב-vercel.json.
 * שימוש: node scripts/migrate-domain.mjs [תיקייה]   (להריץ רק אחרי שהדומיין החדש חי עם SSL) */
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join, resolve, extname } from "node:path";

const OLD = "mc-digital-iota.vercel.app";
const NEW = "mc-digital.co.il";
const root = resolve(process.argv[2] || ".");
const EXT = new Set([".html", ".xml", ".txt", ".mjs", ".js", ".css", ".json"]);
const SKIP = new Set([".git", ".vercel", ".claude", "node_modules", "vercel.json", "migrate-domain.mjs", "oauth-client.json", "oauth-token.json", "gsc-data.js"]);
let files = 0, hits = 0;

function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) { walk(p); continue; }
    if (!EXT.has(extname(e.name))) continue;
    const s = readFileSync(p, "utf8");
    const n = s.split(OLD).length - 1;
    if (!n) continue;
    writeFileSync(p, s.replaceAll(OLD, NEW));
    files++; hits += n;
  }
}
walk(root);

const vj = join(root, "vercel.json");
const cfg = existsSync(vj) ? JSON.parse(readFileSync(vj, "utf8")) : {};
/* קובץ האימות של גוגל נשאר נגיש בכתובת הישנה, אחרת האימות שם נופל ואי אפשר לבצע "שינוי כתובת" */
const rule = (host) => ({
  source: host === OLD ? "/((?!google[0-9a-f]+\\.html).*)" : "/(.*)",
  has: [{ type: "host", value: host }],
  destination: `https://${NEW}/$1`,
  statusCode: 301,
});
cfg.redirects = [...(cfg.redirects || []).filter((r) => !r.has?.some((h) => [OLD, `www.${NEW}`].includes(h.value))), rule(OLD), rule(`www.${NEW}`)];
writeFileSync(vj, JSON.stringify(cfg, null, 2) + "\n");
console.log(`${hits} החלפות ב-${files} קבצים; vercel.json עודכן`);
