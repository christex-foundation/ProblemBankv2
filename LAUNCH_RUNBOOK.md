# Problem Bank — Public library launch runbook

## Before deployment

- Run `npm ci` and `npm run build`.
- Start the production build locally and run `npm run test:public` and `npm run test:hero`.
- Complete `QA_CHECKLIST.md` on the preview deployment.
- Set `NEXT_PUBLIC_BASE_URL` to the public HTTPS origin before building.
- No Supabase, authentication, OTP, email, bot-protection, or GitHub credentials are required.
- Library content ships from `src/data/`; publishing content requires a code deployment.
- The draft Terms & Privacy text still needs review by qualified counsel.

## Connect Airtable

The server saves private topic suggestions and report notification signups directly to Airtable; the browser never receives the token.

1. Create a private Airtable base with **two separate tables** using these exact field names and types:

   **Table 1 — Suggestions** (`POST /api/suggestions`)

   | Field | Type | Configuration |
   |---|---|---|
   | Topic | Single line text | Use as the primary field |
   | Explanation | Long text | Plain text |
   | Name | Single line text | Optional |
   | Email | Email | Optional |
   | Phone | Single line text | Not a number field; preserves `+` and leading zeroes |
   | Submitted at | Date | Enable **Include time**; use an editable Date field, not Created time or a formula |
   | Status | Single select | Add the option **New**, with no quotation marks or extra spaces |

   **Table 2 — Subscriptions** (`POST /api/report-subscriptions`)

   | Field | Type | Configuration |
   |---|---|---|
   | Email | Single line text or Email | Primary field; validated as an email by the server |
   | Report | Single line text | Stores the upcoming report title |
   | Subscribed at | Date | Enable **Include time**; use an editable Date field, not Created time or a formula |

2. At [Airtable's token page](https://airtable.com/create/tokens), create a token with only **`data.records:write`**. Under **Access**, explicitly add this base (covering both tables). The token owner needs editor access. Do not grant all-base access or schema permissions; remove any temporary diagnostic read scope.
3. Copy the base ID (starts with `app`) and each table's ID (starts with `tbl`) from the table URLs, typically `airtable.com/app…/tbl…/viw…`. Use the IDs, not the base or table names, and not the view IDs. Do not reuse `AIRTABLE_TABLE_ID` for `AIRTABLE_SUBSCRIPTIONS_TABLE_ID`.
4. In `.env.local` or the hosting environment settings, add the following, replacing the placeholders privately. Never paste the token into chat or use a `NEXT_PUBLIC_` prefix.

   ```dotenv copy Copy Airtable Configuration
   AIRTABLE_TOKEN=replace_with_your_personal_access_token
   AIRTABLE_BASE_ID=appReplaceWithYourBaseId
   AIRTABLE_TABLE_ID=tblReplaceWithSuggestionsTableId
   AIRTABLE_SUBSCRIPTIONS_TABLE_ID=tblReplaceWithSubscriptionsTableId
   ```

5. Restart the local server or use the next approved deployment to apply the settings. Without valid Airtable configuration, suggestions and report signups report unavailable; the website does not fall back to Google Sheets.
6. Smoke-test both forms against the configured tables:
   - **Suggestions (`/suggest`)**: submit a labelled test and confirm exactly one record appears in **Suggestions** with **Status = New**. Test a topic starting with `=` and phone numbers with a leading `+` and `0`; these should remain literal text. Submit once with just a topic (leaving Email, Name, Phone, and Explanation blank) and confirm optional fields stay empty.
   - **Subscriptions (`/library`)**: open **Notify me when published** on an upcoming report, submit a labelled test email, and confirm exactly one record appears in **Subscriptions** with the email, report title, and timestamp. Repeated signups create separate rows; the application stores the request only and does not send publication emails automatically (the team handles notifications when a report publishes).
   - Both endpoints report success only after Airtable returns a saved `rec…` record ID.

Keep the base private, restrict access to reviewers, and delete personal details when no longer needed (including honoring signup removal requests). Use a separate base and token for previews.

## Security headers and rate limiting

- **Response headers (`next.config.ts`)**: All routes send `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, `Permissions-Policy`, and `Cross-Origin-Opener-Policy: same-origin`; `X-Powered-By` is disabled. All `/api/*` routes also send `Cache-Control: no-store`. On Vercel (`VERCEL=1`), CSP includes `upgrade-insecure-requests`.
- **Application rate limiting (`src/lib/rateLimit.ts`)**: Both public write routes enforce per-IP fixed-window limits right after the same-origin (`403`) and JSON content-type (`415`) checks, before body parsing or Airtable requests:
  - `POST /api/suggestions`: **5 requests per 10 minutes** per IP.
  - `POST /api/report-subscriptions`: **10 requests per 10 minutes** per IP.
  - Exceeded bursts return `429 Too Many Requests` with `Retry-After`, `X-RateLimit-*`, and a clear JSON `error` message without touching Airtable.
- **Shared state across serverless instances (recommended for production)**: Without external store env vars, the app falls back to a bounded per-instance in-memory limiter (fine for local runs and light traffic, but not shared across concurrent serverless invocations). For multi-instance enforcement on Vercel, either:
  1. **Upstash Redis REST (zero extra dependencies)**: Create an Upstash Redis database (or connect the Vercel Upstash integration) and set server-only `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` in Vercel environment variables. The app automatically switches to atomic Redis counters (with a 2-second timeout and fail-open fallback to the in-memory limiter).
  2. **Vercel Firewall / WAF rate limiting (edge layer)**: In **Vercel Dashboard → Project → Firewall → Configure → Custom Rules**, add edge rate-limit rules targeting `POST /api/suggestions` (5 req / 10 min per IP) and `POST /api/report-subscriptions` (10 req / 10 min per IP) returning `429` before traffic reaches serverless functions. Both layers can run together.

Check Airtable's [API limits](https://support.airtable.com/docs/managing-api-call-limits-in-airtable) as well. The spam trap and origin check complement — and do not replace — rate limiting.

An unconfirmed submission or signup may already be saved. Check the table before trying again; the server never retries automatically.

API references: [Create records](https://airtable.com/developers/web/api/create-records) and [Authentication](https://airtable.com/developers/web/api/authentication).

## Deployment and smoke checks

Deploy through the project's normal reviewed deployment process. This document
does not authorize a production deployment or infrastructure changes.

- Confirm `/`, `/library`, `/suggest`, both research reports, and `/terms` load with security headers (`Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`) and zero CSP console violations. Upcoming reports appear as gray entries in the library with notification signup buttons; `/library/upcoming` returns 404.
- Confirm `/api/health` returns 200 with `ok: true`, security headers, and `Cache-Control: no-store`. This is application liveness,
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
