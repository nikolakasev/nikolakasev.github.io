import { writeFileSync, readFileSync } from "node:fs";
import { origin, pages } from "../site.config.ts";
const agents = [
  "Googlebot",
  "Google-Extended",
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "Bingbot",
  "GPTBot",
  "ClaudeBot",
  "*",
];
const put = (path, text) => writeFileSync("dist/" + path, text + "\n");
put(
  "robots.txt",
  agents.map((agent) => "User-agent: " + agent + "\nAllow: /\n").join("\n") +
    "\nSitemap: " +
    origin +
    "/sitemap.xml",
);
const production = process.env.PUBLIC_STAGE !== "preview";
const entries = Object.entries(pages).filter(([, p]) => production && p.index);
const xml = entries.map(
  ([path, page]) =>
    "  <url><loc>" +
    origin +
    path +
    "</loc><lastmod>" +
    page.modified +
    "</lastmod></url>",
);
put(
  "sitemap.xml",
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...xml,
    "</urlset>",
  ].join("\n"),
);
const key = readFileSync("scripts/indexnow.key", "utf8").trim();
if (production) put(key + ".txt", key);
// GitHub Pages serves static files. Keep the existing public demo link working.
put(
  "demo.html",
  `<!doctype html>
<html lang="nl-NL"><head>
<meta charset="utf-8">
<title>Vrachtendemo bekijken | AlgoHusky</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${origin}/demo/">
<meta http-equiv="refresh" content="0;url=/demo/">
</head><body><main><h1>Vrachtendemo</h1>
<p><a href="/demo/">Bekijk de demonstratie van automatisch reageren op vrachten</a>.</p>
</main></body></html>`,
);
