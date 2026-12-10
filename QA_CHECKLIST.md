# Problem Bank — Public library QA

## Automated

- [ ] `npm ci` and `npm run build` succeed without service credentials.
- [ ] With the production app running, `npm run test:public` passes.
- [ ] `npm run test:hero` passes.
- [ ] `npm run test:suggestions` passes without contacting a real receiver.

## Public pages

- [ ] Landing page renders; hero pauses off-screen and resumes when revisited.
- [ ] Reduced motion keeps the hero static; no grain overlay is present.
- [ ] Library index lists both research reports; filters and clear-filter links work.
- [ ] Library shows entry and sector counts, not retired builder-registration counts.
- [ ] Both research reports render their charts, figures, and scroll reveals.
- [ ] Terms & Privacy describes private topic submissions and optional contact details, without promising accounts.
- [ ] Suggestion form requires only a topic; optional name, email, phone, and explanation work. Pending, success, and failure states reveal no delivery provider.
- [ ] Failed submissions keep input; successful submissions clear it only after confirmed receipt.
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
- [ ] Server-only delivery secret is configured, destination access is restricted, and shared hosting/firewall rate limiting protects `POST /api/suggestions`.
