# Deploy AlgoHusky to Cloudflare Pages

Use this guide for [nikolakasev/nikolakasev.github.io](https://github.com/nikolakasev/nikolakasev.github.io). The [Pages workflow](../.github/workflows/pages.yml) builds Astro and uploads only `dist/`. The project uses **Direct Upload**. Connecting the repository through Cloudflare's Git integration would conflict with the deployment script.

**For a preview, stop after step 3.** A preview requires no change to DNS, GitHub Pages or the live website. For subsequent releases, start at [step 7](#7-deploy-production) after verifying the preview.

## 1. Prepare GitHub access

1. Sign in to the [Cloudflare dashboard](https://dash.cloudflare.com/) and select the account that will own algohusky.com. Copy its account ID.
2. Open **My Profile → API Tokens → Create Token → Create Custom Token**. Grant **Account → Cloudflare Pages → Edit**. Limit access to the selected account. Create the token and copy it once. The workflow does not need DNS permissions.
3. Go to [GitHub → Settings → Secrets and variables → Actions](https://github.com/nikolakasev/nikolakasev.github.io/settings/secrets/actions). Use **New repository secret** for each secret below.
4. Open [Variables](https://github.com/nikolakasev/nikolakasev.github.io/settings/variables/actions). Use **New repository variable** for the three variables below. Leave the beacon unset until step 4.

| Name | Type | Value |
|---|---|---|
| `CLOUDFLARE_ACCOUNT_ID` | Secret | Selected account ID |
| `CLOUDFLARE_API_TOKEN` | Secret | Scoped Pages token |
| `PAGES_PREVIEW` | Variable | `enabled` for pushes to `feat/seo-geo` |
| `PUBLIC_CF_BEACON` | Variable | Public 32-character token from Web Analytics |
| `CUTOVER_APPROVED` | Variable | `no` until a production release is approved |

Keep the API token out of commits, terminal commands and screenshots. The beacon token appears in public HTML. These two tokens have different purposes.

## 2. Run the first preview

1. Check **Workers & Pages** for an existing project named `algohusky`. If it exists, confirm that it belongs to this site, uses Direct Upload and has `master` as its production branch. Stop if it belongs to a different project.
2. Before [PR #1](https://github.com/nikolakasev/nikolakasev.github.io/pull/1) merges, a push to `feat/seo-geo` triggers the preview when `PAGES_PREVIEW` is `enabled`. Saving a secret alone does not trigger a push. If there are no edits to push, run the following in a clean checkout after confirming the branch is up to date. The last two commands create and publish an empty commit.

   ~~~sh
   cd ~/work/nikolakasev.github.io
   git switch feat/seo-geo
   git status --short --branch
   git pull --ff-only
   git commit --allow-empty -m "Run Cloudflare Pages preview"
   git push origin feat/seo-geo
   ~~~

3. Once the workflow is on master, use **GitHub → Actions → Pages → Run workflow** instead. Choose the branch to test and select `preview`.
4. Open [GitHub Actions](https://github.com/nikolakasev/nikolakasev.github.io/actions) and select the **Pages** run for your commit. Open **preview → node scripts/pages.mjs preview**. The script creates the project if it is missing. It deploys to the `seo-preview` branch.
5. Copy the full deployment URL printed by Wrangler. Use the URL with a deployment hash because it identifies the exact build. Confirm that the log ends with `Verified` and that the production job was skipped.

If the job says **Skipped**, check the event, branch and exact variable spelling. If the API returns 403, confirm the account ID and Pages permission. If the project check fails, inspect the existing project before making changes.

## 3. Check the preview

Open the deployment URL on a phone and a desktop. The preview is public. A noindex instruction does not restrict access.

- [ ] Open the homepage, audit, articles, profile and demo. Check the logo, fonts, mobile layout and contact links.
- [ ] Confirm the offer with Nikola before release. The current build shows €495 excl. btw for one 90-minute workflow review. Payment precedes scheduling. The written plan follows within three working days. Repairs are excluded.
- [ ] Check that the PDF opens and the demo video plays. Test the FAQ with JavaScript disabled.
- [ ] Open the page source. Confirm that the heading and text are present. Check for a robots meta tag containing `noindex`. The canonical should point to the matching page on https://algohusky.com/.
- [ ] In browser developer tools, open **Network** and reload. Check the document response for `X-Robots-Tag: noindex`. Search for `beacon.min.js`. There should be zero requests.
- [ ] Open `/sitemap.xml`. It should have zero URL entries. Open `/robots.txt`. Crawlers must be allowed to read the noindex instruction.
- [ ] Confirm the **SEO and static HTML** check passed for this commit. Review Lighthouse warnings separately.

**Stop here if you only need a preview.** The next steps prepare the real domain.

## 4. Set up analytics before production

### Cloudflare Web Analytics

1. Open **Web Analytics → Add a site**. Select or enter `algohusky.com`. For an existing site, choose **Manage site**.
2. Select **Enable with JS Snippet installation**. Use the manual setting because the site already supplies the script. Avoid an EU exclusion if Dutch visits should be counted.
3. Find the token inside `data-cf-beacon` in the supplied snippet. Save only its 32 hexadecimal characters as the GitHub variable `PUBLIC_CF_BEACON`.
4. Leave automatic injection in Pages and Zaraz off. Check for other script injection, including email obfuscation, because it can change the HTML that the release check compares.

### Daily AI referral counts

1. In Cloudflare, open **D1 SQL Database → Create database**. Name it `algohusky-referrals`. Stay on the free plan.
2. Open the database console. Copy and run the complete [schema.sql](../cloudflare/schema.sql). Run `SELECT COUNT(*) FROM referrals;`. A fresh database should return 0.
3. Open **Workers & Pages → algohusky → Settings → Bindings**. Select the **Production** environment. Add a D1 database binding named exactly `REFERRALS`. Choose `algohusky-referrals` and save. The production script checks for this binding before upload.
4. Leave the production database disconnected from preview. Review the Functions usage limit and failure setting. If you choose fail open, static files can remain available at the limit. Worker redirects and referral counts may stop.

The D1 table counts requests by UTC day, referring service and page. It does not store raw referrers, IP addresses or visitor IDs. Web Analytics and D1 measure different things. Do not add their totals together.

## 5. Back up DNS and move nameservers separately

**Stop before changing DNS until the domain owner approves the move.** On 24 December 2026 the public DNS showed Google nameservers, a DNSSEC DS record with a TTL of 86,400 seconds, four GitHub Pages IPv4 addresses and five Google mail exchangers. Check again because these records can change.

1. Export the full DNS zone from the current provider. Keep a private copy and record the registrar, nameservers, DNSSEC settings, old website records and TTLs. Public lookups cannot discover every subdomain or DKIM selector.
2. In Cloudflare, add `algohusky.com` as a domain on the free plan. Compare its imported records with the export. Preserve MX, SPF, DKIM, DMARC, domain verification records, CAA and other subdomains. Keep mail-related hostnames DNS-only. Keep the existing website records DNS-only and pointing to GitHub Pages for this stage.
3. Save the two nameservers Cloudflare assigns. Before replacing the old nameservers, follow [Cloudflare's DNSSEC migration instructions](https://developers.cloudflare.com/dns/dnssec/). For the standard migration, disable DNSSEC at the registrar and confirm removal of the old DS record from the parent zone. Keep the old DNS service working during this transition.
4. Allow the previous DS cache lifetime to expire after removal. The observed value was 24 hours. Recheck with the commands below. The DS answers must be empty and the status must be NOERROR. A timeout or SERVFAIL is a failure. **Do not change nameservers while the old DS is still present.**

   ~~~sh
   dig +noall +comments +answer DS algohusky.com @a.gtld-servers.net
   dig +noall +comments +answer DS algohusky.com @1.1.1.1
   dig +noall +comments +answer DS algohusky.com @8.8.8.8
   ~~~

5. Replace the nameservers at the registrar with the assigned Cloudflare pair. Wait until Cloudflare marks the zone **Active**. Leave the previous DNS zone available while caches expire.
6. Verify that the old GitHub website still opens. Confirm all five Google MX records against the backup. Send and receive a test email using an external mailbox. Stop if mail or the website fails.

   ~~~sh
   dig +short NS algohusky.com
   dig +short A algohusky.com
   dig +short AAAA algohusky.com
   dig +short CNAME www.algohusky.com
   dig +short MX algohusky.com
   curl -I https://algohusky.com/
   ~~~

7. Once the Cloudflare nameservers are stable, enable DNSSEC in **DNS → Settings**. Publish the new Cloudflare DS at the registrar. Confirm the new DS matches Cloudflare and check for successful resolution with a validating resolver. Never reuse the previous provider's DS.

## 6. Prepare the launch

1. Keep the existing GitHub Pages site and its custom domain available for rollback. Save the current deployment details. At the initial check the apex pointed to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`. The www CNAME pointed to `nikolakasev.github.io`. Your fresh backup takes precedence.
2. In **AI Crawl Control**, allow the required crawlers. Check **Block AI bots**, **Managed robots.txt**, WAF rules, challenges and rate limits. Disable rules that replace this site's robots.txt or prevent the intended access. Avoid security exceptions based only on the User-Agent header.
3. In [GitHub Environments](https://github.com/nikolakasev/nikolakasev.github.io/settings/environments), configure `production` for master and a required reviewer where supported. Confirm access to the registrar and Cloudflare before starting.
4. Review the exact preview commit and the required check. After approval, mark the PR ready and merge it into master. GitHub Pages currently serves files from the repository root. Check the existing homepage again after the merge.
5. Have the Cloudflare **Custom domains** screen ready. The first production job starts checking the real domain after upload. The retry window is about 15 minutes. A nameserver migration can take longer. Complete step 5 first.

## 7. Deploy production

1. Confirm release approval. Set the GitHub repository variable `CUTOVER_APPROVED` to `yes`.
2. Open **GitHub → Actions → Pages → Run workflow**. Choose branch `master` and target `production`. Confirm the environment approval if prompted.
3. Watch the production log. The workflow builds the site, runs checks and compares the existing site with the build. Download the **indexnow-changes** artifact from the run summary when available. It records the URLs that changed before this upload.
4. Wait for **node scripts/pages.mjs production** to succeed. On the first launch, proceed immediately to step 8. For later releases, leave the existing domain configuration in place.
5. Watch **Wait for the approved custom domain** and the IndexNow step. Reset `CUTOVER_APPROVED` to `no` after the run, including failed runs. Check step 10 before retrying.

## 8. Connect the website and set redirects

1. In **Workers & Pages → algohusky → Custom domains**, choose **Set up a custom domain**. Enter `algohusky.com`. Review the proposed DNS change. Replace only the old conflicting website records for the apex. Preserve MX, TXT and unrelated records. Use the Pages wizard because a standalone DNS entry does not associate the hostname with the project.
2. Wait for the custom domain and HTTPS certificate to become active. Check that the apex serves the new site.
3. For `www`, use a proxied DNS record pointing to the apex. Replace the old www CNAME after confirming the backup. Confirm that the certificate covers www.
4. Under **Rules → Redirect Rules**, create a Single Redirect. Match only `http.host eq "www.algohusky.com"`. Choose a dynamic destination of `concat("https://algohusky.com", http.request.uri.path)`. Set 301 and preserve the query string.
5. Create a second 301 rule for `(http.host eq "algohusky.com" and not ssl)` using the same destination and query option. This limits the change to the website because other subdomains may serve different applications.
6. Use **Bulk Redirects** for the exact production hostname shown in Pages, for example `algohusky.pages.dev`. Target `https://algohusky.com` with 301. Enable subpath matching, preserve path suffix and preserve query string. Leave **Include subdomains** off because preview addresses must remain accessible. Enable the rule associated with the list.
7. The deployed Worker handles `/index.html`, `/demo.html` and missing trailing slashes. Check those routes before adding any other redirect rules.

## 9. Verify the public site

Run these read-only checks from a terminal. They show the first response without following redirects.

~~~sh
for url in \
  'http://algohusky.com/' \
  'https://www.algohusky.com/over/?test=1' \
  'https://algohusky.com/index.html' \
  'https://algohusky.com/demo.html' \
  'https://algohusky.com/over' \
  'https://algohusky.com/' \
  'https://algohusky.com/vibe-code-audit/' \
  'https://algohusky.com/over/' \
  'https://algohusky.com/does-not-exist/'
do
  curl -sS -o /dev/null -w '%{http_code} %{url_effective} %{redirect_url}\n' "$url"
done
curl -fsS https://algohusky.com/robots.txt
curl -fsS https://algohusky.com/sitemap.xml
~~~

| Check | Expected result |
|---|---|
| HTTP homepage | 301 to https://algohusky.com/ |
| www profile with query | 301 to https://algohusky.com/over/?test=1 |
| /index.html, /demo.html, /over | 301 to /, /demo/, /over/ respectively |
| /, /vibe-code-audit/, /over/ | 200, self-referencing HTTPS canonical, no noindex in the HTML or headers |
| /articles/ and /demo/ | 200 and noindex at launch. Articles becomes indexable after the first article |
| Invented address | 404 with the Dutch error page |
| Sitemap | Initially only the three indexable URLs with real modification dates |
| robots.txt | Sitemap line and access for Googlebot, Google-Extended, OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, Bingbot, GPTBot and ClaudeBot |

- [ ] Open the live site on mobile. Check the audit price, email link, terms PDF and video. Repeat the preview checks for visible content.
- [ ] In **Network**, confirm one beacon script and a successful analytics request in a browser without blockers. Verify that the visit appears in Cloudflare Web Analytics. A preview should still load zero beacons.
- [ ] For an optional D1 test, read the counter below, send the test request once and repeat the query. This adds one synthetic ChatGPT referral to production. Record the test date so you can account for it in the monthly report.

   ~~~sql
   SELECT COALESCE(SUM(requests), 0) AS total FROM referrals
   WHERE day = date('now') AND source = 'chatgpt.com'
     AND path = '/vibe-code-audit/';
   ~~~

   ~~~sh
   curl -fsS -o /dev/null -e 'https://chatgpt.com/' https://algohusky.com/vibe-code-audit/
   ~~~

- [ ] Check **Security Events** for blocked verified crawlers. Inspect the live URLs in Google Search Console and Bing Webmaster Tools. Submit https://algohusky.com/sitemap.xml to both. Check Google's generative AI setting.
- [ ] The workflow should report a successful comparison and IndexNow 200 or 202, or no changes. Acceptance does not guarantee indexing. Follow the [monthly measurement guide](seo-geo.md#maandelijkse-meting).

## 10. Recover from a failed launch

| Symptom | Action |
|---|---|
| Upload failed before DNS changed | Keep the old website running. Check the token, project, branch, REFERRALS binding and beacon value in the failed step. |
| Upload succeeded but verification timed out | Check DNS, certificate status, redirects, HTML changes and robots.txt. Save the original changes artifact because another deployment can produce an empty comparison. |
| Website works but D1 stays empty | Confirm the production binding and schema. Check the Worker logs for `Referral counter unavailable`. The Worker serves the page even when counting fails. |
| A later production release is broken | In **Workers & Pages → algohusky → Deployments**, find a known working production build. Select **… → Rollback to this deployment**. Preview builds cannot be rollback targets. Recheck the public URLs. |
| The first launch is broken | Restore the saved GitHub Pages records for the apex and www in the active Cloudflare zone. Return them to DNS-only. Undo the new web redirect rules if needed. Keep the nameservers and mail records intact. Check HTTPS and email again. |

For a delayed launch, check out the exact deployed commit in a clean directory. Export the same public beacon token used by GitHub. Run the following to verify the site without submitting URLs.

~~~sh
npm ci
npm run check
node scripts/release.mjs verify
~~~

If verification now passes but the original run missed the notification, keep its `changes.json`. The current notification script requires a manual GitHub Actions run on master. The workflow has no separate retry action for an earlier artifact. Use [Bing URL Submission](https://www.bing.com/webmasters/) for those changed URLs if necessary. Keep production approval off until the next approved release.

## References

Checked on 24 December 2026 against the repository workflow and Cloudflare documentation.

- [Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/), [CI token permissions](https://developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/) and [preview deployments](https://developers.cloudflare.com/pages/configuration/preview-deployments/)
- [DNSSEC migration](https://developers.cloudflare.com/dns/dnssec/), [custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/) and [redirecting the production pages.dev address](https://developers.cloudflare.com/pages/how-to/redirect-to-custom-domain/)
- [Cloudflare HTTPS rule field](https://developers.cloudflare.com/ruleset-engine/rules-language/fields/reference/ssl/)
- [D1 bindings](https://developers.cloudflare.com/pages/functions/bindings/), [Web Analytics setup](https://developers.cloudflare.com/web-analytics/get-started/) and [production rollbacks](https://developers.cloudflare.com/pages/configuration/rollbacks/)
