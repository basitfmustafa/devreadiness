# DevReadiness V4.1 — Vercel deployment edition

The existing V4.1 calculator JS and CSS are preserved byte for byte. This package adapts the website to Vercel static hosting, without a Python process, database, public login or AI API. The original VPS/SQLite package is separate and unchanged. Vercel Hobby is for personal/non-commercial use only; verify eligibility before deployment. Commercial use requires a suitable plan or host.

## 1. Local preview (Node.js 22+)

Run `npm test` then `npm run build`. Serve the generated `dist` folder via a local static server. Clean URL routing is provided by Vercel (use `/calculator.html`, `/guide.html` and `/privacy.html` on a simple local file server). No project data is sent to an AI API. Export JSON to back up local project data; browser storage is origin-specific.

## 2. GitHub (once)

1. Extract this ZIP. Create a **private repository under your personal GitHub account**, e.g. `devreadiness` at https://github.com/new. Enable 2FA for both accounts. Do not put passwords, tokens, project exports or reports in Git.
2. Upload the *contents* of this folder, with `vercel.json`, `package.json`, `scripts/`, `public/` and `docs/` at repository root. Do not upload `dist/`. GitHub Desktop is convenient for repeated updates: https://desktop.github.com/.
3. Commit to `main` and push. If using a browser upload, verify that `.gitignore` and all nested files are included.

## 3. Vercel (once)

1. Sign in at https://vercel.com/ using GitHub. Select New Project and import your personal repo. Grant only the necessary repository access.
2. Choose Framework Preset **Other**, Root Directory repository root, production branch `main`, Node.js 22.x if available (or another supported Node.js version). The supplied `vercel.json` sets the build command `node scripts/build.mjs` and output `dist`; do not override with a different preset. Deploy.
3. Copy the actual stable production `.vercel.app` URL from Settings > Domains. The initial build intentionally has noindex metadata and analytics disabled. It is publicly reachable unless deployment protection is enabled; noindex is not access control. Check the stable site, not a preview URL.
4. Review the site and security according to `docs/GO_LIVE.md`. Do not call a public launch complete until these checks pass.

## 4. Activate production SEO and analytics

In Vercel Project > Settings > Environment Variables, select **Production** for these settings:

| Name | Value |
|---|---|
| SITE_URL | Actual stable HTTPS URL, no trailing path, e.g. `https://your-name.vercel.app` |
| OPERATOR_EMAIL | Real public operator contact email (will appear on privacy page) |
| SITE_INDEXABLE | `1` only after final review and launch approval |
| ANALYTICS_ENABLED | `1` only after enabling Web Analytics in Vercel and reviewing privacy |
| GOOGLE_SITE_VERIFICATION | Optional HTML meta verification token from Google Search Console |

Enable Web Analytics in the Vercel project Analytics tab. Redeploy after setting the variables. Verify production meta robots, canonical and sitemap. The build rejects invalid settings and prevents indexing without a real contact and HTTPS canonical origin. Preview builds always have noindex and analytics disabled; system environment `VERCEL_ENV` must be available (automatic system environment exposure on). If not, the build fails safe as a non-indexable review build.

Analytics is opt-in page-view tracking only; no prompt/project content or custom usage events are sent. Test using a browser with privacy signals off, select Allow traffic statistics in the footer, and confirm the same-origin script and page-view request succeed. Opt-out reloads and stops future script loads. Counts are estimates and incomplete due to consent/ad blockers. No Python/SQLite reports or custom-event tracking are provided in this edition. Vercel plan limits apply.

Google Search Console: https://search.google.com/search-console/ — add URL-prefix property using the actual stable HTTPS URL. Choose HTML tag verification; copy just the content token into GOOGLE_SITE_VERIFICATION, redeploy, then verify. Submit `sitemap.xml`, inspect URLs and request indexing. Indexing is not guaranteed. Never submit preview URLs.

## 5. Subsequent updates

Use a `dev` or feature branch, commit and push. Vercel creates a preview deployment. Check it and then merge into `main` to update the stable site automatically. Keep production environment settings unchanged unless needed. Save release tags and backups. On a bad release, revert the faulty commit and push to `main` (or use Vercel rollback if available on your plan). Existing browser data remains on the stable origin; review schema migrations and export JSON before significant upgrades.

## 6. Scope and limitations

The calculator and its 60-process rules, 11 project types, 44 configurable features, tool grouping and prompt modes are unchanged. Public site pages retain their title/description. This is a deployment candidate; no actual GitHub repository, Vercel account, domain or analytics dashboard has been created by this package. Actual live routing, TLS, headers, analytics and Google ownership must be verified after deployment. No guarantee of full security or SEO ranking. No backend storage in this variant; keep the original VPS package if custom analytics are required later.

Official references: https://vercel.com/docs/git/vercel-for-github • https://vercel.com/docs/domains/working-with-domains • https://vercel.com/docs/analytics/quickstart • https://vercel.com/docs/plans/hobby
