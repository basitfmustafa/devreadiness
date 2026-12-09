# Go-live checklist — owner review required

- [ ] Account 2FA enabled; GitHub repository private, personal account, limited Vercel access.
- [ ] Confirm non-commercial Hobby eligibility, or use an appropriate commercial hosting plan.
- [ ] Build tests pass (`npm test`); preview deployment has noindex and analytics off.
- [ ] Confirm production stable URL and HTTPS certificate; HTTP redirects to HTTPS.
- [ ] Open /, /calculator, /guide, /privacy; verify navigation, mobile, themes and both languages.
- [ ] Test feature selection, calculations, all three prompt modes, tool selection, checklist, JSON export/import.
- [ ] Inspect CSP, nosniff, anti-framing, referrer and permissions headers; verify no browser CSP errors; verify no public secrets or project exports.
- [ ] Verify no Python routes, private traffic report, database or admin endpoint are published.
- [ ] Publish real operator contact and review privacy disclosures and applicable legal requirements.
- [ ] Activate Web Analytics and production ANALYTICS_ENABLED=1; verify no analytics load before consent, no project content in requests, opt-out, preview and DNT/GPC behavior. Confirm actual dashboard counts.
- [ ] Enable SITE_INDEXABLE=1 after approval; redeploy; verify canonical URLs, robots.txt, sitemap.xml and production index meta. Preview remains noindex.
- [ ] Verify Google Search Console URL-prefix property; submit sitemap; inspect URLs.
- [ ] Test a small dev branch change, preview, merge and rollback/revert procedure.
- [ ] Keep original V4.1 ZIP and project JSON backups; record release version and Git commit.
