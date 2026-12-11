# Endpoints

The current application is a public, locally sourced research library.
`GET /api/health` reports liveness; see [health.md](./health.md).

`POST /api/report-subscriptions` accepts same-origin JSON with `email`, `reportId`,
and an optional empty `website` spam trap. The server validates the report against
the upcoming catalog and stores Email, Report, and Subscribed at in a
separate Airtable table. The report ID is internal and is not stored in Airtable.
It returns `{ ok: true }` only after Airtable confirms a
saved record ID. Errors return `{ error: string }`: 400 invalid fields/report,
403 invalid origin, 413 oversized body, 415 unsupported content type, 503 unavailable,
or 504 unconfirmed delivery. Requests are not idempotent and are never retried
automatically. There is no public endpoint to list subscriber emails.

The authentication, submissions, votes, comments, builder profiles, build registry,
GitHub activity, and registry badge endpoints have been removed. Old paths return
404 for reads and writes; none have been converted into anonymous write APIs.

Next.js also serves `/sitemap.xml` and `/robots.txt` from the current public routes.
