// בונה את llms-full.txt — הטקסט המלא של כל עמודי האתר, לפי הסדר ב-sitemap.xml,
// כדי שמנועי AI (ChatGPT, Perplexity, Claude, Gemini) יוכלו לקרוא ולצטט את התוכן בקלות.
// הרצה מתיקיית השורש: node scripts/build-llms-full.mjs
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const BASE = "https://mc-digital-iota.vercel.app/";
const sitemap = readFileSync("sitemap.xml", "utf8");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const decode = (s) => s
  .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
  .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&larr;/g, "←").replace(/&rarr;/g, "→");

function toText(html) {
  let main = (html.match(/<main[\s\S]*?<\/main>/i) || [html])[0];
  main = main
    .replace(/<b[^>]*data-count="(\d+)"(?:[^>]*data-suffix="([^"]*)")?[^>]*>[^<]*<\/b>/gi, (m, n, suf) => `${n}${suf || ""} `)
    .replace(/<(script|style|svg|noscript|form|canvas)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<(span|p|div|ul)[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<span class="(?:live|ba)"[^>]*>[\s\S]*?<\/span>/gi, " ")
    .replace(/<h1[^>]*>/gi, "\n# ").replace(/<h2[^>]*>/gi, "\n\n## ").replace(/<h3[^>]*>/gi, "\n\n### ")
    .replace(/<li[^>]*>/gi, "\n- ").replace(/<(tr)[^>]*>/gi, "\n").replace(/<\/t[dh]>/gi, " | ")
    .replace(/<summary[^>]*>/gi, "\n\n**ש:** ").replace(/<\/summary>/gi, "\n**ת:** ")
    .replace(/<(p|div|section|br|table|blockquote|details)[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, "");
  return decode(main).split("\n").map((l) => l.replace(/\s+/g, " ").trim())
    .filter((l, i, a) => l && !(l === a[i - 1])).join("\n").replace(/\n(#+ )/g, "\n\n$1").trim();
}

const out = [
  "# MC Digital — הטקסט המלא של האתר",
  "",
  "> סטודיו דיגיטלי ישראלי בהובלת מאור כהן: בניית אתרים, אפליקציות, חנויות אונליין, קמפיינים ממומנים ואוטומציות AI לעסקים.",
  `> מקור: ${BASE} · גרסה מקוצרת: ${BASE}llms.txt · עודכן: ${new Date().toISOString().slice(0, 10)}`,
  "",
];
let n = 0;
for (const url of urls) {
  let path = url.replace(BASE, "") || "index.html";
  if (path.endsWith("/")) path += "index.html";
  if (!existsSync(path) || !path.endsWith(".html")) continue;
  const html = readFileSync(path, "utf8");
  const title = decode((html.match(/<title>([\s\S]*?)<\/title>/i) || [, path])[1].trim());
  const text = toText(html);
  if (text.length < 200) continue;
  out.push("---", "", `## ${title}`, `URL: ${url}`, "", text, "");
  n++;
}
writeFileSync("llms-full.txt", out.join("\r\n").replace(/\r?\n/g, "\r\n"));
console.log(`llms-full.txt: ${n} עמודים, ${Math.round(out.join("\n").length / 1024)}KB`);
