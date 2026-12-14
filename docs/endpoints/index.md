# Endpoints

The application is a public, locally sourced research library with private topic suggestions and upcoming report notification signups.

- `GET /api/health`: application liveness; see [health.md](./health.md).
- `POST /api/suggestions`: private text-only research suggestions stored in Airtable (`AIRTABLE_TABLE_ID`).
  Returns `{ ok: true }` only after Airtable confirms a saved record ID.
  Delivery failures return 503; unconfirmed delivery returns 504 without automatic retries.
  See [Airtable setup](../../LAUNCH_RUNBOOK.md#connect-airtable).
- `POST /api/report-subscriptions`: upcoming report publication notification signups stored in a separate Airtable table (`AIRTABLE_SUBSCRIPTIONS_TABLE_ID`).
  Returns `{ ok: true }` only after Airtable confirms a saved record ID.
  Delivery failures return 503; unconfirmed delivery returns 504 without automatic retries.
  See [Airtable setup](../../LAUNCH_RUNBOOK.md#connect-airtable).

The authentication, submissions, votes, comments, builder profiles, build registry,
GitHub activity, and registry badge endpoints have been removed. Old paths return
404 for reads and writes; none have been converted into anonymous write APIs.

Next.js also serves `/sitemap.xml` and `/robots.txt` from the current public routes.
