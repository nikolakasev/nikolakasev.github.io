import { readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { load } from "cheerio";
import { origin, pages } from "../site.config.ts";
const [mode, argument] = process.argv.slice(2);
const read = (p) => readFileSync("dist" + p, "utf8");
const manifest = () =>
  load(read("/sitemap.xml"), { xml: true })("loc")
    .toArray()
    .map((e) => e.children[0].data);
const key = readFileSync("scripts/indexnow.key", "utf8").trim();
const local = (p) => read(p.endsWith("/") ? p + "index.html" : p);
const request = (url) =>
  fetch(url, {
    redirect: "manual",
    signal: AbortSignal.timeout(15000),
    headers: { "Cache-Control": "no-cache" },
  });
async function content(url) {
  const r = await request(url);
  assert.equal(r.status, 200, url);
  return r.text();
}
function fingerprint(body) {
  const $ = load(body);
  return JSON.stringify(
    [
      "title",
      "meta[name=description]",
      "meta[name=robots]",
      "link[rel=canonical]",
      "script[type='application/ld+json']",
      "header",
      "main",
      "footer",
    ].map((s) => $(s).toString().replace(/\s+/g, " ")),
  );
}
function valid(url) {
  assert.equal(new URL(url).origin, origin);
  assert.match(url.slice(origin.length), /^\/(?:[a-z0-9-]+\/)*$/);
  return new URL(url).pathname;
}
async function changes() {
  const xml = load(await content(origin + "/sitemap.xml"), { xml: true });
  const old = xml("loc")
    .toArray()
    .map((el) => xml(el).text());
  const current = manifest();
  assert(current.length);
  const changed = [];
  for (const url of new Set([...old, ...current])) {
    const p = valid(url);
    if (
      !old.includes(url) ||
      !current.includes(url) ||
      fingerprint(await content(url)) !== fingerprint(local(p))
    )
      changed.push(url);
  }
  return changed;
}
async function verify(base) {
  const preview = base !== origin;
  if (preview)
    assert.match(base, /^https:\/\/[a-z0-9-]+\.[a-z0-9-]+\.pages\.dev$/);
  const files = [
    "/robots.txt",
    "/sitemap.xml",
    ...(!preview ? ["/" + key + ".txt"] : []),
  ];
  for (const p of files)
    assert(
      (await content(base + p)).trim() === read(p).trim(),
      p + " mismatch",
    );
  for (const [p, page] of Object.entries(pages)) {
    if (!p.endsWith("/")) continue;
    const r = await request(base + p);
    assert.equal(r.status, 200, p);
    const body = await r.text();
    assert(
      fingerprint(body) === fingerprint(local(p)),
      p + " content mismatch",
    );
    const $ = load(body);
    const count = $("script[data-cf-beacon]").length;
    assert.equal(count, preview ? 0 : 1, p + " analytics");
    if (!preview)
      assert.equal(
        $("script[data-cf-beacon]").attr("data-cf-beacon"),
        load(local(p))("script[data-cf-beacon]").attr("data-cf-beacon"),
      );
    const excluded = /noindex/i.test(
      (r.headers.get("x-robots-tag") || "") +
        " " +
        ($("meta[name=robots]").attr("content") || ""),
    );
    assert.equal(excluded, preview || !page.index, p);
  }
  for (const p of [
    "/NLdigital-Voorwaarden-NL.pdf",
    "/images/algohusky-logo.svg",
    "/demo.mp4",
  ]) {
    const res = await request(base + p);
    await res.body?.cancel();
    assert.equal(res.status, 200, p);
  }
  const redirects = [
    [base + "/index.html", base + "/"],
    [base + "/demo.html", base + "/demo/"],
    [base + "/over", base + "/over/"],
  ];
  if (!preview)
    redirects.push(
      ["http://algohusky.com/", origin + "/"],
      ["https://www.algohusky.com/over/", origin + "/over/"],
    );
  for (const [from, to] of redirects) {
    const r = await request(from);
    assert.equal(r.status, 301, from);
    assert.equal(r.headers.get("location"), to, from);
  }
  assert.equal((await request(base + "/missing-seo-probe/")).status, 404);
  console.log("Verified", base);
}
if (mode === "before") {
  const urls = await changes();
  console.log("Changed URLs", urls);
  if (argument) writeFileSync(argument, JSON.stringify(urls));
} else if (mode === "verify") await verify(argument || origin);
else if (mode === "notify") {
  assert.equal(process.env.GITHUB_REF, "refs/heads/master");
  assert.equal(process.env.GITHUB_EVENT_NAME, "workflow_dispatch");
  await verify(origin);
  const urlList = JSON.parse(readFileSync(argument, "utf8"));
  for (const url of urlList) {
    valid(url);
    if (!manifest().includes(url)) {
      const response = await request(url);
      assert(
        [301, 404, 410].includes(response.status) ||
          (response.status === 200 &&
            /noindex/i.test(
              load(await response.text())("meta[name=robots]").attr(
                "content",
              ) || "",
            )),
        url,
      );
    }
  }
  if (urlList.length) {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        host: new URL(origin).hostname,
        key,
        keyLocation: origin + "/" + key + ".txt",
        urlList,
      }),
    });
    assert([200, 202].includes(res.status), "IndexNow " + res.status);
    console.log("IndexNow", res.status, urlList);
  } else console.log("No changes");
} else throw Error("Use before, verify or notify");
