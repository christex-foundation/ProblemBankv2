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

The server saves suggestions directly to Airtable; the browser never receives the token.

1. Create a private Airtable base and a table named **Suggestions**. Use these exact field names and types:

   | Field | Type | Configuration |
   |---|---|---|
   | Topic | Single line text | Use as the primary field |
   | Explanation | Long text | Plain text |
   | Name | Single line text | Optional |
   | Email | Email | Optional |
   | Phone | Single line text | Not a number field; preserves `+` and leading zeroes |
   | Submitted at | Date | Enable **Include time**; use an editable Date field, not Created time or a formula |
   | Status | Single select | Add the option **New**, with no quotation marks or extra spaces |

2. At [Airtable's token page](https://airtable.com/create/tokens), create a token with only **`data.records:write`**. Under **Access**, explicitly add the Suggestions base. The token owner needs editor access. Do not grant all-base access or schema permissions; remove any temporary diagnostic read scope.
3. Copy the base ID (starts with `app`) and table ID (starts with `tbl`) from the table's URL, typically `airtable.com/app…/tbl…/viw…`. Use the IDs, not the base or table names, and not the view ID.
4. In `.env.local` or the hosting environment settings, add the following, replacing the placeholders privately. Never paste the token into chat or use a `NEXT_PUBLIC_` prefix.

   ```dotenv copy Copy Airtable Configuration
   AIRTABLE_TOKEN=replace_with_your_personal_access_token
   AIRTABLE_BASE_ID=appReplaceWithYourBaseId
   AIRTABLE_TABLE_ID=tblReplaceWithYourTableId
   ```

5. Restart the local server or use the next approved deployment to apply the settings. Without valid Airtable configuration, suggestions report unavailable; the website does not fall back to Google Sheets.
6. Submit a labelled test through `/suggest` and confirm that exactly one record appears with **Status = New**. Test a topic starting with `=` and phone numbers with a leading `+` and `0`; these should remain literal text. Submit once with just a topic and confirm optional fields can stay empty. The website must report success only after Airtable returns a saved record ID.

Keep the base private, restrict access to reviewers, and delete personal details when no longer needed. Use a separate base and token for previews.

Check Airtable's [API limits](https://support.airtable.com/docs/managing-api-call-limits-in-airtable) and configure shared hosting/firewall rate limiting for `POST /api/suggestions` before launch. The spam trap and origin check do not replace rate limiting.

An unconfirmed submission may already be saved. Check the table before trying again; the server never retries automatically.

API references: [Create records](https://airtable.com/developers/web/api/create-records) and [Authentication](https://airtable.com/developers/web/api/authentication).

### Report notification signups

Use a separate private Airtable table with **Email** (Email), **Report** (Single line text), and **Subscribed at** (Date with time enabled). Set `AIRTABLE_SUBSCRIPTIONS_TABLE_ID` to that table's `tbl…` ID in the same base, using the existing server-only token. Apply hosting-level rate limiting to `POST /api/report-subscriptions` as well.

Each upcoming report's “Notify me when published” button collects signups for that report. The application stores the request; it does not send publication emails automatically. The team must handle those notifications when the report is published.

## Deployment and smoke checks

Deploy through the project's normal reviewed deployment process. This document
does not authorize a production deployment or infrastructure changes.

- Confirm `/`, `/library`, both research reports, and `/terms` load. Upcoming reports appear as gray entries in the library with notification signup buttons; `/library/upcoming` returns 404.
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
