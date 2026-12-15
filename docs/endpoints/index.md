# Endpoints

The application is a public, locally sourced research library with machine-readable read endpoints, private topic suggestions, and upcoming report notification signups.

## Read Endpoints

- `GET /api/health`: application liveness; see [health.md](./health.md).
- `GET /api/library`: public JSON catalog of published library entries and upcoming reports. Supports optional `sector`, `urgency` (`critical`, `high`, `medium`, `low`), and `q` (keyword search, max 200 chars) query parameters. Returns `400` with valid option lists for invalid filters.
- `GET /api/library/[slug]`: public JSON detail for a published entry, returning catalog metadata, citation info, and the curated structured report payload (raw survey rows in `src/data/responses.tsv` are never exposed). Unknown slugs return `404` JSON with `availableSlugs` and, when matching an upcoming report ID, an `upcomingMatch` object.
- `GET /llms.txt`: concise plain-Markdown directory (`text/plain; charset=utf-8`) for AI agents and web-fetch clients.
- `GET /llms-full.txt`: complete plain-Markdown digest (`text/plain; charset=utf-8`) generated from the published library and upcoming report data modules.

Public read endpoints include `Access-Control-Allow-Origin: *` and support `GET`, `HEAD`, and `OPTIONS`.

## Write Endpoints

Both write endpoints accept same-origin browser requests and non-browser JSON clients (absent `Origin` header), while blocking mismatched `Origin` headers and `Sec-Fetch-Site: cross-site` requests with `403`. Both enforce `Content-Type: application/json` (`415`), per-IP rate limiting (`429`), payload caps (`413`), honeypot checks, and field validation (`400`), and never send `Access-Control-Allow-Origin`.

- `POST /api/suggestions`: private text-only research suggestions stored in Airtable (`AIRTABLE_TABLE_ID`).
  Rate limit: 5 requests / 10 minutes per IP. Returns `{ ok: true }` only after Airtable confirms a saved record ID.
  Delivery failures return 503; unconfirmed delivery returns 504 without automatic retries.
  See [Airtable setup](../../LAUNCH_RUNBOOK.md#connect-airtable).
- `POST /api/report-subscriptions`: upcoming report publication notification signups stored in a separate Airtable table (`AIRTABLE_SUBSCRIPTIONS_TABLE_ID`).
  Rate limit: 10 requests / 10 minutes per IP. Returns `{ ok: true }` only after Airtable confirms a saved record ID.
  Delivery failures return 503; unconfirmed delivery returns 504 without automatic retries.
  See [Airtable setup](../../LAUNCH_RUNBOOK.md#connect-airtable).

The authentication, submissions, votes, comments, builder profiles, build registry,
GitHub activity, and registry badge endpoints have been removed. Old paths return
404 for reads and writes; none have been converted into anonymous write APIs.

Next.js also serves `/sitemap.xml` and `/robots.txt` from the current public routes.
