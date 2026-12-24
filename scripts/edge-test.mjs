import { handler } from "../cloudflare/worker.js";
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const db = new DatabaseSync(":memory:");
db.exec(readFileSync("cloudflare/schema.sql", "utf8"));
const origin = "https://algohusky.com";
const worker = handler({
  origin,
  routes: ["/"],
  aliases: { "/index.html": "/" },
});
const env = {
  ASSETS: {
    fetch: async () =>
      new Response("public", { headers: { "Content-Type": "text/html" } }),
  },
  REFERRALS: {
    prepare: (sql) => ({
      bind: (...args) => ({ run: () => db.prepare(sql).run(...args) }),
    }),
  },
};
async function get(
  ref,
  host = origin,
  route = "/",
  method = "GET",
  bindings = env,
) {
  const pending = [];
  const res = await worker.fetch(
    new Request(host + route + "?ignore=secret", {
      method,
      headers: { referer: ref },
    }),
    bindings,
    { waitUntil: (p) => pending.push(p) },
  );
  await Promise.all(pending);
  return res;
}
for (const domain of [
  "chatgpt.com",
  "gemini.google.com",
  "claude.ai",
  "perplexity.ai",
  "copilot.microsoft.com",
]) {
  await get("https://" + domain + "/private?customer=secret");
}
await get("https://www.perplexity.ai/");
for (const bad of [
  "",
  "abc",
  "https://badclaude.ai/",
  "https://claude.ai.fake.com",
  "http://chatgpt.com",
])
  await get(bad);
const ref = "https://chatgpt.com/";
assert.equal(
  (await get(ref, "https://preview.pages.dev")).headers.get("x-robots-tag"),
  "noindex",
);
assert.equal(
  (await get(ref, "http://www.algohusky.com", "/index.html")).headers.get(
    "location",
  ),
  origin + "/?ignore=secret",
);
await get(ref, origin, "/", "HEAD");
await get(ref, origin, "/unlisted/");
assert.equal(
  (
    await get(ref, origin, "/", "GET", {
      ...env,
      REFERRALS: {
        prepare() {
          throw Error();
        },
      },
    })
  ).status,
  200,
);
assert.equal(
  (await get(ref, origin, "/", "GET", { ASSETS: env.ASSETS })).status,
  200,
);
const rows = db.prepare("SELECT * FROM referrals").all();
assert.equal(rows.length, 5);
assert.equal(
  rows.reduce((n, r) => n + r.requests, 0),
  6,
);
assert.equal(JSON.stringify(rows).includes("secret"), false);
db.prepare(readFileSync("cloudflare/monthly.sql", "utf8")).all();
console.log("Referral aggregate and outage tests passed");
