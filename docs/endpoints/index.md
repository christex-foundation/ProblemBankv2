# Endpoints

The application is a public research library with report notification signups.

- `GET /api/health`: application liveness; see [health.md](./health.md).
- `POST /api/report-subscriptions`: saves email, report title, and signup time in Airtable.
  Returns `{ ok: true }` only after Airtable confirms a saved record ID.
  Delivery failures return 503; unconfirmed delivery returns 504 without automatic retries.
  See [Airtable setup](../../LAUNCH_RUNBOOK.md#connect-report-signups-to-airtable).

The authentication, submissions, votes, comments, builder profiles, build registry,
GitHub activity, and registry badge endpoints have been removed. Old paths return
404 for reads and writes; none have been converted into anonymous write APIs.

Next.js also serves `/sitemap.xml` and `/robots.txt` from the current public routes.
