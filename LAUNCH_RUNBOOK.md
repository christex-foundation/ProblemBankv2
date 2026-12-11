# Problem Bank — Public library launch runbook

## Before deployment

- Run `npm ci` and `npm run build`.
- Run `npm run test:suggestions` with Node.js 22.18+ or 24+; this uses simulated Airtable responses and sends no real submissions.
- Start the production build locally and run `npm run test:public` and `npm run test:hero`.
- Complete `QA_CHECKLIST.md` on the preview deployment.
- Set `NEXT_PUBLIC_BASE_URL` to the public HTTPS origin before building.
- No Supabase, authentication, OTP, email, bot-protection, or GitHub credentials are required.
- Library content ships from `src/data/`; publishing content requires a code deployment.
- The draft Terms & Privacy text still needs review by qualified counsel.

## Connect Airtable

The website's server saves suggestions directly to Airtable. The browser never receives the access token. The library and reports still ship from `src/data/`.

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

2. At [Airtable's token page](https://airtable.com/create/tokens), create a personal access token with only the **`data.records:write`** scope. Under **Access**, explicitly add the base containing **Suggestions**; selecting a scope alone does not grant base access. The token owner must have editor access to the base. This scope permits record writes, not only creates, so keep the token private. Do not grant access to all bases or add schema or read scopes. Remove any temporary read scope after diagnostics.
3. Copy the base ID (starts with `app`) and table ID (starts with `tbl`) from the table's URL, typically `airtable.com/app…/tbl…/viw…`. Use the IDs, not the base or table names, and not the view ID.
4. In `.env.local` or the hosting environment settings, add the following, replacing the placeholders privately. Never paste the token into chat or use a `NEXT_PUBLIC_` prefix.

   ```dotenv copy Copy Airtable Configuration
   AIRTABLE_TOKEN=replace_with_your_personal_access_token
   AIRTABLE_BASE_ID=appReplaceWithYourBaseId
   AIRTABLE_TABLE_ID=tblReplaceWithYourTableId
   ```

5. Restart the local server or use the next approved deployment to apply the settings. Without valid Airtable configuration, suggestions report unavailable; the website does not fall back to Google Sheets.
6. Submit a labelled test through `/suggest` and confirm that exactly one record appears with **Status = New**. Test a topic starting with `=` and phone numbers with a leading `+` and `0`; these should remain literal text. Submit once with just a topic and confirm optional fields can stay empty. The website must report success only after Airtable returns a saved record ID.

Restrict base access to staff who review suggestions. Do not publish shared views or embed this table on the public site because it contains optional contact details. Staff can add review statuses and private filtered views without changing the website; keep **New** available for incoming submissions.

Use a separate test base and a separately scoped token for previews. Airtable has plan-dependent API and record limits; check the [current API limits](https://support.airtable.com/docs/managing-api-call-limits-in-airtable) before launch. Configure shared hosting/firewall rate limiting for `POST /api/suggestions`; the form's spam trap and origin check do not replace it.

Only the topic is required. File uploads are not supported. Delete personal details when no longer needed. An unconfirmed submission may already be saved, so the server never retries automatically. Airtable rejection or quota errors produce a generic unavailable message; timeouts and unreadable or incomplete receipts produce an unconfirmed-delivery warning.

The old Google Sheets receiver is no longer part of this codebase. Existing Sheet data, hosted Apps Script deployments, and credentials have not been changed or deleted. No historical submissions are migrated automatically.

API references: [Create records](https://airtable.com/developers/web/api/create-records) and [Authentication](https://airtable.com/developers/web/api/authentication).

### Troubleshoot setup

- A valid token still needs explicit access to the correct base. Check the token's **Access** list and the configured base and table IDs.
- Field names must match the table above exactly, including **Explanation** and **Submitted at**.
- A rejected timestamp usually needs an editable **Date** field with **Include time**, not **Created time**.
- The **New** select option must already exist. The website does not create options or change the table schema.
- An unconfirmed-delivery warning does not prove a failed save. Check the table for the submitted topic before trying again; never share the token or contact details when reporting an error.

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
