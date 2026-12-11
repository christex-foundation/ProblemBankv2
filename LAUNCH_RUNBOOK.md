# Problem Bank — Public library launch runbook

## Before deployment

- Run `npm ci` and `npm run build`.
- Start the production build locally and run `npm run test:public` and `npm run test:hero`.
- Complete `QA_CHECKLIST.md` on the preview deployment.
- Set `NEXT_PUBLIC_BASE_URL` to the public HTTPS origin before building.
- No Supabase, authentication, OTP, email, bot-protection, or GitHub credentials are required.
- Library content ships from `src/data/`; publishing content requires a code deployment.
- The draft Terms & Privacy text still needs review by qualified counsel.

## Connect report signups to Airtable

Reuse the private suggestions branch's `AIRTABLE_TOKEN` and `AIRTABLE_BASE_ID`.
The token needs `data.records:write` and access to the base. Keep it server-only.
Create a separate private **Subscriptions** table with these exact fields:

| Field | Type |
|---|---|
| Email | Single line text (primary field; validated as an email by the server) |
| Report | Single line text |
| Subscribed at | Editable Date with **Include time** enabled, not Created time or a formula |

Set `AIRTABLE_SUBSCRIPTIONS_TABLE_ID` to that table's `tbl…` ID in `.env.local`
and in the hosting environment, then restart or use the next approved deployment.
Do not reuse the suggestions table's `AIRTABLE_TABLE_ID`.

- The modal calls `POST /api/report-subscriptions`. Success requires an Airtable record ID.
- Missing configuration or Airtable rejection shows an error and preserves the email.
- Timeouts may have saved a row. Check Airtable before retrying; nothing retries automatically.
- Each successful signup creates a row. Repeated signups can create duplicates; this endpoint does not verify email ownership.
- Keep the upcoming report catalog current. Report IDs are internal catalog keys only; Airtable stores the report title.
- Configure shared hosting/firewall rate limiting for `POST /api/report-subscriptions`. The origin check and spam trap do not replace it.
- Restrict table access to the team. Honor removal requests and delete signup details after handling the publication notification.

Verify with `node scripts/test-report-subscriptions.mjs` and `npm run test:public`.
These checks mock delivery and do not create live Airtable records. A live smoke
test still needs a designated test address and confirmation of the saved row.
Email delivery belongs to the team and is outside this feature.

## Deployment and smoke checks

Deploy through the project's normal reviewed deployment process. This document
does not authorize a production deployment or infrastructure changes.

- Confirm `/`, `/library`, both research reports, and `/terms` load.
- Confirm `/api/health` returns 200 with `ok: true`. This is application liveness,
  not a database readiness check.
- Confirm `/sitemap.xml` contains the public library and report URLs, not `/feed`.
- Confirm `/robots.txt` points to the public sitemap.
- Confirm old account, feed, registry, badge, and auth API URLs return 404.
- Confirm navigation does not request `/api/auth/session` or set auth cookies.
- Check browser and hosting logs for errors.

## Rollback and historical infrastructure

Use the hosting provider's normal rollback process with explicit approval.
No database migrations or destructive SQL are part of this release. Existing
database data and historical migrations are preserved. Deleting hosted data,
revoking credentials, or shutting down old services requires a separate review
and authorization; removing the application code does not do those things.
