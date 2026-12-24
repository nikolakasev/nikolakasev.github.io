import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
const {
  CLOUDFLARE_ACCOUNT_ID: account,
  CLOUDFLARE_API_TOKEN: token,
  GITHUB_REF: ref,
} = process.env;
const mode = process.argv[2];
assert(["preview", "production"].includes(mode));
assert(account && token, "Set Cloudflare Actions secrets");
const name = "algohusky";
const url =
  "https://api.cloudflare.com/client/v4/accounts/" +
  account +
  "/pages/projects";
const headers = {
  Authorization: "Bearer " + token,
  "Content-Type": "application/json",
};
let response = await fetch(url + "/" + name, { headers });
if (response.status === 404 && mode === "preview") {
  response = await fetch(url, {
    headers,
    method: "POST",
    body: JSON.stringify({ name, production_branch: "master" }),
  });
}
assert(
  response.ok,
  "Cloudflare Pages project lookup or creation failed " + response.status,
);
const { result } = await response.json();
assert(
  result.name === name &&
    result.production_branch === "master" &&
    !result.source,
  "Expected a Direct Upload project with master as production branch",
);
if (mode === "production") {
  assert.equal(ref, "refs/heads/master");
  assert(
    result.deployment_configs.production.d1_databases?.REFERRALS?.id,
    "Bind REFERRALS before deploying",
  );
}
const output = execFileSync(
  "node_modules/.bin/wrangler",
  [
    "pages",
    "deploy",
    "dist",
    "--project-name",
    name,
    "--branch",
    mode === "production" ? "master" : "seo-preview",
    "--commit-dirty=true",
  ],
  { encoding: "utf8" },
);
console.log(output);
if (mode === "preview") {
  const preview = output.match(
    /https:\/\/[a-f0-9]{8,}\.[a-z0-9-]+\.pages\.dev\b/i,
  )?.[0];
  assert(preview, "Missing preview URL");
  for (let attempt = 0; attempt < 6; attempt++) {
    try {
      execFileSync(
        process.execPath,
        ["scripts/release.mjs", "verify", preview],
        { stdio: "inherit" },
      );
      break;
    } catch (error) {
      if (attempt === 5) throw error;
      await new Promise((r) => setTimeout(r, 5000));
    }
  }
}
