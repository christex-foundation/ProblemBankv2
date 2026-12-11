# Problem Bank — Public library QA

## Automated

- [ ] `npm ci` and `npm run build` succeed without service credentials.
- [ ] `npm run test:suggestions` passes with simulated Airtable responses.
- [ ] With the production app running, `npm run test:public` passes.
- [ ] `npm run test:hero` passes.

## Public pages

- [ ] Landing page renders; hero pauses off-screen and resumes when revisited.
- [ ] Reduced motion keeps the hero static; no grain overlay is present.
- [ ] Library index lists both research reports; filters and clear-filter links work.
- [ ] Library shows entry and sector counts, not retired builder-registration counts.
- [ ] Both research reports render their charts, figures, and scroll reveals.
- [ ] Terms & Privacy describes private topic submissions and optional contact details, without promising accounts.
- [ ] Unknown slugs and retired auth, feed, and profile URLs show the custom 404.
- [ ] Retired API paths reject GET and write requests with 404, rather than accepting anonymous writes.

## Responsive and accessible

- [ ] Inspect landing, library, and reports on desktop and mobile with no horizontal overflow.
- [ ] Links and filters work by keyboard and show visible focus.
- [ ] Navigation, labels, and main content remain readable with reduced motion.
- [ ] No runtime errors or auth-session requests appear in the browser.

## Operations

- [ ] `/api/health` reports application liveness without database or auth secrets.
- [ ] `/sitemap.xml` lists `/`, `/library`, `/terms`, and both report URLs.
- [ ] `/robots.txt` serves the correct sitemap URL.
- [ ] Existing database data and migrations are untouched.
- [ ] Draft legal copy has been reviewed before public launch.
- [ ] Server-only Airtable token, base ID, and table ID are configured; the token has only `data.records:write` and access to the suggestions base.
- [ ] A labelled `/suggest` test creates exactly one private Airtable record with status **New**; topic-only submissions and phone prefixes work.
- [ ] Airtable access is restricted to reviewers, previews use a separate test base, and shared hosting/firewall rate limiting protects `POST /api/suggestions`.
