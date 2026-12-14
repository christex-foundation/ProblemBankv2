# Problem Bank — Public library QA

## Automated

- [ ] `npm ci` and `npm run build` succeed without service credentials.
- [ ] With the production app running, `npm run test:public` passes.
- [ ] `npm run test:hero` passes.

## Public pages

- [ ] Landing page renders; hero pauses off-screen and resumes when revisited.
- [ ] Reduced motion keeps the hero static; no grain overlay is present.
- [ ] Library index lists both research reports; filters and clear-filter links work.
- [ ] “View upcoming reports” appears below the published reports; it and the return link work.
- [ ] Library shows entry and sector counts, not retired builder-registration counts.
- [ ] Both research reports render their charts, figures, and scroll reveals.
- [ ] Terms & Privacy describes private topic submissions and optional contact details, without promising accounts.
- [ ] Unknown slugs and retired auth, feed, and profile URLs show the custom 404.
- [ ] Retired API paths reject GET and write requests with 404, rather than accepting anonymous writes.

## Responsive and accessible

- [ ] Inspect landing, library, upcoming, and reports on desktop and mobile with no horizontal overflow.
- [ ] Links and filters work by keyboard and show visible focus.
- [ ] Navigation, labels, and main content remain readable with reduced motion.
- [ ] No runtime errors or auth-session requests appear in the browser.

## Operations

- [ ] `/api/health` reports application liveness without database or auth secrets.
- [ ] `/sitemap.xml` lists `/`, `/library`, `/library/upcoming`, `/terms`, and both report URLs.
- [ ] `/robots.txt` serves the correct sitemap URL.
- [ ] Existing database data and migrations are untouched.
- [ ] Draft legal copy has been reviewed before public launch.
- [ ] Complete [Airtable setup and submission verification](LAUNCH_RUNBOOK.md#connect-airtable), including private access and hosting-level rate limiting.
