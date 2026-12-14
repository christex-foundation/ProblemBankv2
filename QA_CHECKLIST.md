# Problem Bank — Public library QA

## Automated

- [ ] `npm ci` and `npm run build` succeed without service credentials.
- [ ] With the production app running, `npm run test:public` passes.
- [ ] `npm run test:hero` passes.

## Public pages

- [ ] Landing page renders; hero pauses off-screen and resumes when revisited.
- [ ] Reduced motion keeps the hero static; no grain overlay is present.
- [ ] Library index lists both research reports; filters and clear-filter links work.
- [ ] AI Readiness Diagnostic and Digital Identity appear below published reports as gray entries labelled Upcoming; titles are not links, and each notification button opens a signup for the correct report.
- [ ] Library shows entry and sector counts, not retired builder-registration counts.
- [ ] Both research reports render their charts, figures, and scroll reveals.
- [ ] Upcoming report notification signups save privately to Airtable (`AIRTABLE_SUBSCRIPTIONS_TABLE_ID`).
- [ ] Private topic suggestions (`/suggest`) save to Airtable (`AIRTABLE_TABLE_ID`), including anonymous topic-only submissions.
- [ ] Terms & Privacy describes private topic submissions, optional contact details, and report notification signups/removal without promising accounts.
- [ ] Unknown slugs and retired auth, feed, and profile URLs show the custom 404.
- [ ] Retired API paths reject GET and write requests with 404, rather than accepting anonymous writes.

## Responsive and accessible

- [ ] Inspect landing, library, and reports on desktop and mobile with no horizontal overflow.
- [ ] Links and filters work by keyboard and show visible focus.
- [ ] Navigation, labels, and main content remain readable with reduced motion.
- [ ] No runtime errors or auth-session requests appear in the browser.

## Operations

- [ ] `/api/health` reports application liveness without database or auth secrets.
- [ ] `/sitemap.xml` lists `/`, `/library`, `/terms`, and both published report URLs; `/library/upcoming` returns 404.
- [ ] `/robots.txt` serves the correct sitemap URL.
- [ ] Existing database data and migrations are untouched.
- [ ] Draft legal copy has been reviewed before public launch.
- [ ] Complete [Airtable setup and verification](LAUNCH_RUNBOOK.md#connect-airtable) for both **Suggestions** (`AIRTABLE_TABLE_ID`) and **Subscriptions** (`AIRTABLE_SUBSCRIPTIONS_TABLE_ID`), including private access and hosting-level rate limiting on both POST routes.
