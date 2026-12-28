#!/usr/bin/env node
/* בדיקת מצב אינדוקס לכל כתובת ב-sitemap דרך URL Inspection API (קריאה בלבד).
 * node inspect-urls.mjs [--json]  */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
const __dirname = dirname(fileURLToPath(import.meta.url));
const SITE_URL = process.env.GSC_SITE_URL || "https://mc-digital.co.il/";
const { google } = await import("googleapis");
const { installed } = JSON.parse(readFileSync(resolve(__dirname, "oauth-client.json"), "utf8"));
const auth = new google.auth.OAuth2(installed.client_id, installed.client_secret);
auth.setCredentials(JSON.parse(readFileSync(resolve(__dirname, "oauth-token.json"), "utf8")));
const sc = google.searchconsole({ version: "v1", auth });
const xml = await fetch(SITE_URL + "sitemap.xml?nc=" + Date.now()).then((r) => r.text());
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const out = [];
for (const u of urls) {
  try {
    const { data } = await sc.urlInspection.index.inspect({ requestBody: { inspectionUrl: u, siteUrl: SITE_URL } });
    const r = data.inspectionResult.indexStatusResult;
    out.push({ url: u.replace(SITE_URL, "/"), verdict: r.verdict, coverage: r.coverageState, crawled: r.lastCrawlTime?.slice(0, 10) || null, robots: r.robotsTxtState, indexing: r.indexingState, fetch: r.pageFetchState, canonicalGoogle: r.googleCanonical?.replace(SITE_URL, "/") || null, canonicalUser: r.userCanonical?.replace(SITE_URL, "/") || null, referrers: (r.referringUrls || []).length, sitemaps: (r.sitemap || []).length });
  } catch (e) { out.push({ url: u, error: e.message }); }
}
if (process.argv.includes("--json")) console.log(JSON.stringify(out, null, 2));
else {
  const by = {};
  for (const o of out) (by[o.coverage || o.error] ||= []).push(o);
  for (const [k, v] of Object.entries(by)) { console.log(`\n## ${k} (${v.length})`); for (const o of v) console.log(`  ${o.url}  | נסרק ${o.crawled ?? "-"} | קנוני גוגל ${o.canonicalGoogle ?? "-"}`); }
}
