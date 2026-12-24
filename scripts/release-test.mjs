// Exercise the complete release gate without sending any requests.
import { readFileSync, existsSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import assert from "node:assert/strict";
import worker from "../dist/_worker.js";
import { origin, audit } from "../site.config.ts";
const file = join(mkdtempSync(join(tmpdir(), "release-")), "changes.json");
let stale = true,
  submissions = 0;
globalThis.fetch = async (url, options) => {
  if (url === "https://api.indexnow.org/indexnow") {
    assert.equal(options.method, "POST");
    const { key, keyLocation, urlList } = JSON.parse(options.body);
    assert.equal(keyLocation, origin + "/" + key + ".txt");
    assert.deepEqual(urlList, [origin + audit.path]);
    submissions++;
    return new Response(null, { status: 202 });
  }
  const request = new Request(url);
  const { pathname: p } = new URL(request.url);
  const asset = "dist" + p + (p.endsWith("/") ? "index.html" : "");
  return worker.fetch(
    request,
    {
      ASSETS: {
        fetch() {
          if (!existsSync(asset)) return new Response(null, { status: 404 });
          if (stale && p === audit.path) return new Response("Old text");
          return new Response(readFileSync(asset));
        },
      },
    },
    {},
  );
};
process.env.GITHUB_EVENT_NAME = "workflow_dispatch";
process.env.GITHUB_REF = "refs/heads/master";
async function run(mode, id) {
  process.argv = ["node", "release", mode, file];
  return import("./release.mjs?test=" + id);
}
await run("before", 1);
await assert.rejects(run("notify", 2), /content mismatch/);
assert.equal(submissions, 0);
stale = false;
await run("notify", 3);
await run("before", 4);
await run("notify", 5);
assert.equal(submissions, 1);
