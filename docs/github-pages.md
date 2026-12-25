# Deploy AlgoHusky to GitHub Pages

GitHub Pages already serves [algohusky.com](https://algohusky.com/). Keep the existing domain, nameservers, DNSSEC, Google Workspace records and HTTPS settings. The only hosting setting that changes is the publishing source. GitHub Actions will build Astro and publish the contents of `dist/`.

Cloudflare Web Analytics measures visits and performance through one browser script. You only need its public site token. No Cloudflare API key, DNS change or database is required.

## 1. Preview the site before changing anything

Run these commands in Terminal with Node 24.12 or later. Use the branch containing the new website.

~~~sh
cd ~/work/nikolakasev.github.io
git status --short --branch
node --version
npm ci
npm run check:preview
npm run check
npm run preview -- --host 127.0.0.1 --port 4324
~~~

Open [the homepage](http://127.0.0.1:4324/) and [the audit](http://127.0.0.1:4324/vibe-code-audit/). Use the address printed by Astro if the port differs. The second check replaces the noindex preview with the normal build. Neither command publishes anything.

- [ ] Check the mobile layout, FAQ and contact links with JavaScript disabled.
- [ ] Confirm the €495 price excluding VAT, one workflow, 90 minutes and delivery within three working days.
- [ ] Open the terms PDF. Check that [the old demo link](http://127.0.0.1:4324/demo.html) takes you to the video.
- [ ] Check that the [pull request](https://github.com/nikolakasev/nikolakasev.github.io/pull/1) has a passing **SEO and static HTML** check. Review Lighthouse warnings.

For live editing, run `npm run dev:site -- --ignore-lock` and open [port 4322](http://127.0.0.1:4322/). The separate design gallery uses port 4321. Rebuild before checking the video and generated files on port 4324.

## 2. Add Cloudflare Web Analytics once

1. Open [Cloudflare](https://dash.cloudflare.com/) and select **Web Analytics** in your account.
2. Select **Add a site**. Enter `algohusky.com`. Follow the instructions for a site that is **not proxied through Cloudflare**. If the site already exists, open **Manage site** and find its JavaScript snippet.
3. Find `data-cf-beacon` in the snippet. Copy only the 32 hexadecimal characters inside the token value. The Astro template already contains the script.
4. Open [GitHub → Settings → Secrets and variables → Actions → Variables](https://github.com/nikolakasev/nikolakasev.github.io/settings/variables/actions). Select **New repository variable**.
5. Enter `PUBLIC_CF_BEACON` as the name. Paste the token as the value without quotes or braces. Save it. The token is public because each production page includes it.
6. Leave automatic script injection off. The production check requires exactly one beacon. Preview builds omit it.

## 3. Switch the publishing source once

Do this during the approved launch window. The [deployment workflow](../.github/workflows/pages.yml) is manual. Merging alone will not deploy the Astro build.

1. Open [Settings → Pages](https://github.com/nikolakasev/nikolakasev.github.io/settings/pages). Record the current settings and last working deployment. On 25 December 2026 the source was **Deploy from a branch → master → / (root)**.
2. Confirm **Custom domain** is `algohusky.com` and **Enforce HTTPS** is checked. Leave those values unchanged.
3. Under **Build and deployment → Source**, select **GitHub Actions**. Use the workflow in this repository. Skip the suggested starter templates because a second workflow could deploy a different build.
4. In [Settings → Environments](https://github.com/nikolakasev/nikolakasev.github.io/settings/environments), check that the `github-pages` environment permits deployment from `master`. Keep any required reviewers in place.
5. After release approval, merge the reviewed PR into `master`. The **Run workflow** button appears once the workflow file is on the default branch.

## 4. Publish each release

1. Open [Actions → Deploy GitHub Pages](https://github.com/nikolakasev/nikolakasev.github.io/actions/workflows/pages.yml).
2. Select **Run workflow**. Choose `master` and confirm. Other branches skip deployment.
3. Watch **build**. It checks the production site token, runs the site checks and records the changed URLs before publication. It uploads the site and the separate `indexnow-changes` artifact.
4. Watch **deploy**. Approve the environment if prompted. GitHub publishes only the built site. No personal access token is needed.
5. Watch **verify**. It retries the public checks for about 15 minutes because GitHub may still serve cached files. The workflow submits changed URLs to IndexNow only after the comparison passes. A 200 or 202 confirms receipt. Search engines decide whether to index the pages.

## 5. Check the live website

Run these read-only commands. They show the first HTTP response and any redirect destination.

~~~sh
for url in \
  'http://algohusky.com/' \
  'https://www.algohusky.com/over/' \
  'https://algohusky.com/' \
  'https://algohusky.com/vibe-code-audit/' \
  'https://algohusky.com/over' \
  'https://algohusky.com/over/' \
  'https://algohusky.com/index.html' \
  'https://algohusky.com/demo.html' \
  'https://algohusky.com/does-not-exist/'
do
  curl -sS -o /dev/null -w '%{http_code} %{url_effective} %{redirect_url}\\n' "$url"
done
curl -fsS https://algohusky.com/robots.txt
curl -fsS https://algohusky.com/sitemap.xml
~~~

| Address | Expected result |
|---|---|
| HTTP homepage | 301 to https://algohusky.com/ |
| www profile | 301 to https://algohusky.com/over/ |
| /over | 301 to /over/ |
| /, /vibe-code-audit/, /over/ | 200 with a self-referencing canonical and no noindex directive |
| /index.html | 200 with the canonical pointing to https://algohusky.com/ |
| /demo.html | 200 with an immediate HTML refresh to /demo/ and a visible fallback link |
| /demo/ and /articles/ | 200 with noindex at launch. The article list becomes indexable with the first published article |
| Invented address | 404 with the Dutch error page |

GitHub Pages handles the HTTP and www redirects. The legacy HTML addresses use the static alternatives shown above. A browser follows the HTML refresh. Curl only reports the 200 response.

- [ ] Open the site on a phone. Check the logo, fonts, PDF, video and email link.
- [ ] Open the page source. Confirm the Dutch text and the visible price match the structured data.
- [ ] Check the [sitemap](https://algohusky.com/sitemap.xml) for the three initial indexable URLs. Check [robots.txt](https://algohusky.com/robots.txt) for crawler access and the sitemap line.
- [ ] With JavaScript enabled and blockers off, open browser developer tools → **Network**. Reload. Look for one request to `beacon.min.js` and a successful analytics request. Check that a visit appears in Cloudflare Web Analytics.
- [ ] Verify the domain in Google Search Console and Bing Webmaster Tools. Submit the sitemap to both. Inspect each indexable URL. Follow the [monthly measurement instructions](seo-geo.md#maandelijkse-meting).

## 6. Troubleshoot or roll back

| Symptom | Action |
|---|---|
| No Run workflow button | Check that pages.yml is on master and that Actions is enabled. |
| Build fails on the site token | Check the repository variable name and the 32-character value. A secret with the same name does not populate the variable. |
| Deployment denied | Check that the Pages source is GitHub Actions and the github-pages environment allows master. |
| Verification fails | Check the failing URL against the table. Confirm the custom domain and HTTPS setting. A successful deploy can remain live after a failed verification. |
| IndexNow failed after upload | Keep the original run's indexnow-changes artifact. Retry only the failed verify job after fixing the problem. A fresh build compares against the already updated site and could miss the original changes. |
| First deployment is unusable | If the original root files are still intact, restore **Deploy from a branch → master → / (root)** in Settings → Pages. Check the old homepage and HTTPS. Switch back to Actions before the next Astro release. |
| A later release is unusable | Revert the faulty changes through a reviewed PR. Merge the correction and run the deployment again. |

## Official references

Checked 25 December 2026. GitHub documents the [publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site), [Pages workflow](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) and [custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). Cloudflare documents [Web Analytics on externally hosted sites](https://developers.cloudflare.com/web-analytics/get-started/) and the [Referer dimension](https://developers.cloudflare.com/web-analytics/data-metrics/dimensions/).
