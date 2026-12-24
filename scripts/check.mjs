import { preview } from "astro";
import assert from "node:assert/strict";
import { readFileSync, globSync, statSync } from "node:fs";
import { load } from "cheerio";
import { parse } from "csv-parse/sync";
import { origin, pages, audit } from "../site.config.ts";
import worker from "../dist/_worker.js";
const test = process.env.PUBLIC_STAGE === "preview";
const read = (p) => readFileSync("dist" + p, "utf8");
const index = Object.keys(pages).filter((p) => !test && pages[p].index);
const xml = load(read("/sitemap.xml"), { xml: true });
assert.deepEqual(
  xml("loc")
    .toArray()
    .map((el) => xml(el).text())
    .sort(),
  index.map((p) => origin + p).sort(),
);
for (const el of xml("url")) {
  const p = xml(el).find("loc").text().slice(origin.length);
  const date = xml(el).find("lastmod").text();
  assert.equal(date, pages[p].modified);
  assert.equal(new Date(date).toISOString().slice(0, 10), date);
}
const robots = read("/robots.txt");
assert.doesNotMatch(robots, /disallow|noindex|nosnippet|noai|max-snippet/i);
for (const bot of "Googlebot Google-Extended OAI-SearchBot ChatGPT-User Claude-SearchBot Claude-User Bingbot GPTBot ClaudeBot *".split(
  " ",
))
  assert(robots.includes("User-agent: " + bot + "\nAllow: /\n"), bot);
assert(robots.includes("Sitemap: " + origin + "/sitemap.xml"));
const headers = read("/_headers");
assert.equal(/noindex/i.test(headers), test);
assert.doesNotMatch(headers, /noai|nosnippet|max-snippet/i);
const html = (p) => (p.endsWith("/") ? p + "index.html" : p);
assert.deepEqual(
  globSync("**/*.html", { cwd: "dist" }).sort(),
  Object.keys(pages)
    .map((p) => html(p).slice(1))
    .sort(),
);
const titles = new Set(),
  descriptions = new Set(),
  links = new Map();
for (const [p, page] of Object.entries(pages)) {
  const raw = read(html(p)),
    $ = load(raw);
  assert(!raw.includes("TODO(Nikola)"), p);
  assert.equal($("html").attr("lang"), "nl-NL");
  assert.equal($("h1").length, 1, p);
  assert(
    $("main h1").text().trim() && $("main p").text().trim().length > 35,
    p,
  );
  assert(!$("main[hidden],main [hidden],main script,[onclick]").length, p);
  let level = 0;
  for (const el of $("main :header")) {
    const next = Number(el.name[1]);
    assert(next <= level + 1, p + " " + el.name);
    level = next;
  }
  for (const [selector, actual, expected, set] of [
    ["title", $("title").text(), page.title, titles],
    [
      "meta[name=description]",
      $("meta[name=description]").attr("content"),
      page.description,
      descriptions,
    ],
  ]) {
    assert.equal($(selector).length, 1, p);
    assert.equal(actual, expected, p);
    assert(actual.trim() && !set.has(actual), p);
    set.add(actual);
  }
  const canonical = $("link[rel=canonical]");
  assert.equal(canonical.length, p === "/404.html" ? 0 : 1, p);
  if (canonical.length) assert.equal(canonical.attr("href"), origin + p);
  const rules = $("meta[name=robots]")
    .toArray()
    .map((e) => $(e).attr("content"));
  assert.deepEqual(rules, index.includes(p) ? [] : ["noindex"], p);
  assert(!/noai|nosnippet|max-snippet/i.test($("head meta").toString()), p);
  const js = $('script:not([type="application/ld+json"])');
  const token = test ? undefined : process.env.PUBLIC_CF_BEACON;
  assert.equal(js.length, token ? 1 : 0, p);
  if (token) {
    assert.match(token, /^[a-f0-9]{32}$/i);
    assert.equal(
      js.attr("src"),
      "https://static.cloudflareinsights.com/beacon.min.js",
    );
    assert.deepEqual(JSON.parse(js.attr("data-cf-beacon")), { token });
  }
  const ld = $('script[type="application/ld+json"]');
  assert.equal(ld.length, p === "/404.html" ? 0 : 1, p);
  for (const script of ld) {
    const graph = JSON.parse($(script).text())["@graph"];
    const types = graph.map((n) => n["@type"]);
    for (const name of [
      "Organization",
      "WebSite",
      "Person",
      ...(p === "/" ? [] : ["BreadcrumbList"]),
      ...(page.article ? ["BlogPosting"] : []),
      ...(p === "/over/" ? ["ProfilePage"] : []),
    ])
      assert(types.includes(name), p + " " + name);
    assert.equal(types.includes("Service"), p === audit.path, p);
    if (p === audit.path)
      assert.equal(
        graph.find((n) => n["@type"] === "Service").offers["@type"],
        "Offer",
      );
    const prices = [
      ...$("main")
        .text()
        .matchAll(/€\s*([\d.,]+)/g),
    ].map((m) => Number(m[1].replaceAll(".", "").replace(",", ".")));
    JSON.stringify(graph, (_, v) => {
      if (v?.["@type"] === "Offer" || v?.price !== undefined) {
        assert.equal(v.priceCurrency, "EUR");
        assert.equal(v.price, audit.price);
        assert(
          prices.length && prices.every((amount) => amount === v.price),
          p + " price mismatch",
        );
      }
      return v;
    });
  }
  const targets = new Set();
  links.set(p, targets);
  for (const el of $("a[href],link[href],[src],video[poster]")) {
    const href =
      $(el).attr("href") ?? $(el).attr("src") ?? $(el).attr("poster");
    assert(href, p);
    const url = new URL(href, origin + p);
    if (url.origin !== origin) {
      assert(
        url.hostname !== "www.algohusky.com" &&
          ["mailto:", "tel:", "https:"].includes(url.protocol),
        href,
      );
      continue;
    }
    const target = decodeURIComponent(url.pathname);
    if (Object.hasOwn(pages, target)) {
      if (el.name === "a") targets.add(target);
      if (url.hash) {
        const dest = load(read(html(target)));
        assert(
          dest("[id]")
            .toArray()
            .some(
              (n) =>
                dest(n).attr("id") === decodeURIComponent(url.hash.slice(1)),
            ),
          p + " " + href,
        );
      }
    } else
      assert(
        !target.endsWith(".html") && statSync("dist" + target).isFile(),
        href,
      );
  }
  for (const img of $("img"))
    assert(
      $(img).attr("alt") !== undefined &&
        +$(img).attr("width") &&
        +$(img).attr("height"),
      p,
    );
}
const seen = new Set(["/"]);
for (let i = 0; i < 3; i++)
  for (const p of [...seen]) for (const dest of links.get(p)) seen.add(dest);
for (const p of Object.keys(pages))
  assert(p === "/404.html" || seen.has(p), "Cannot reach " + p);
const questions = parse(readFileSync("geo/questions.csv"), { columns: true });
assert.equal(new Set(questions.map((q) => q.question)).size, 25);
assert.equal(questions.length, 25);
assert.equal(questions.filter((q) => q.branded === "yes").length, 5);
for (const q of questions)
  assert.equal(q.branded, /algohusky/i.test(q.question) ? "yes" : "no");
const server = await preview({
  configFile: "astro.public.mjs",
  server: { host: "127.0.0.1", port: 4617 },
});
try {
  const assets = {
    fetch: (req) =>
      fetch("http://127.0.0.1:" + server.port + new URL(req.url).pathname, {
        redirect: "manual",
      }),
  };
  const get = (p) =>
    worker.fetch(new Request(origin + p), { ASSETS: assets }, {});
  for (const p of Object.keys(pages).filter((p) => p.endsWith("/"))) {
    const res = await get(p);
    assert.equal(res.status, 200, p);
    assert.equal(await res.text(), read(html(p)), p);
    if (index.includes(p)) assert(!res.headers.has("x-robots-tag"), p);
    for (const alias of [
      p + "index.html",
      ...(p === "/" ? [] : [p.slice(0, -1), p.slice(0, -1) + ".html"]),
    ]) {
      const r = await get(alias);
      assert.equal(r.status, 301, alias);
      assert.equal(r.headers.get("location"), origin + p);
    }
  }
  assert.equal((await get("/absent-page-check/")).status, 404);
} finally {
  await server.stop();
}
console.log(
  "Passed",
  links.size,
  "pages,",
  index.length,
  "indexable URLs and 25 questions",
);
