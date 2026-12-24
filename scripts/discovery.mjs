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
put(
  "_headers",
  [
    "/*",
    "  X-Content-Type-Options: nosniff",
    "  Referrer-Policy: strict-origin-when-cross-origin",
    ...(production ? [] : ["  X-Robots-Tag: noindex"]),
    "/_astro/*",
    "  Cache-Control: public, max-age=31536000, immutable",
  ].join("\n"),
);
// Only use known routes. Unknown URLs must reach Pages' real 404.
const routes = Object.keys(pages).filter((p) => p.endsWith("/"));
const aliases = Object.fromEntries(
  routes.flatMap((p) => [
    [p + "index.html", p],
    ...(p === "/"
      ? []
      : [
          [p.slice(0, -1), p],
          [p.slice(0, -1) + ".html", p],
        ]),
  ]),
);
put(
  "_routes.json",
  JSON.stringify({
    version: 1,
    include: [...routes, ...Object.keys(aliases)],
    exclude: [],
  }),
);
put(
  "_worker.js",
  readFileSync("cloudflare/worker.js", "utf8") +
    "\nexport default handler(" +
    JSON.stringify({ origin, routes, aliases }) +
    ");",
);
