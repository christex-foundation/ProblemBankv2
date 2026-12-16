# Deployment & Maintainer Setup

## Local Development

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`. No database or auth service is required to run the site locally.

## Environment Variables

Copy `.env.local.example` to `.env.local` for local testing or configure these in Vercel:

```dotenv
NEXT_PUBLIC_BASE_URL=https://research.christex.foundation
AIRTABLE_TOKEN=
AIRTABLE_BASE_ID=
AIRTABLE_TABLE_ID=
AIRTABLE_SUBSCRIPTIONS_TABLE_ID=
```

- `NEXT_PUBLIC_BASE_URL` sets the canonical HTTPS origin used by Open Graph metadata, `/sitemap.xml`, `/robots.txt`, `/llms.txt`, and `/api/library` links (defaults to `https://research.christex.foundation`).
- Never expose `AIRTABLE_*` variables with a `NEXT_PUBLIC_` prefix.

## Airtable Setup

Topic suggestions (`POST /api/suggestions`) and upcoming report notification signups (`POST /api/report-subscriptions`) write directly from server-side Route Handlers to two separate tables in a private Airtable base.

### Table 1 — Suggestions (`AIRTABLE_TABLE_ID`)

| Field | Type | Configuration |
| :--- | :--- | :--- |
| `Topic` | Single line text | Primary field |
| `Explanation` | Long text | Plain text (optional) |
| `Name` | Single line text | Optional |
| `Email` | Email | Optional (omitted by server when blank) |
| `Phone` | Single line text | Optional (not a number field; preserves `+` and leading zeroes) |
| `Submitted at` | Date | Enable **Include time**; editable Date field |
| `Status` | Single select | Include option `New` |

### Table 2 — Subscriptions (`AIRTABLE_SUBSCRIPTIONS_TABLE_ID`)

| Field | Type | Configuration |
| :--- | :--- | :--- |
| `Email` | Single line text or Email | Primary field |
| `Report` | Single line text | Stores the upcoming report title |
| `Subscribed at` | Date | Enable **Include time**; editable Date field |

### Token Scope & IDs

1. Create a personal access token at [airtable.com/create/tokens](https://airtable.com/create/tokens) with **`data.records:write`** scoped only to the Problem Bank base.
2. Copy the Base ID (`app…`) and each Table ID (`tbl…`) from the Airtable URLs. Do not reuse `AIRTABLE_TABLE_ID` for `AIRTABLE_SUBSCRIPTIONS_TABLE_ID`.
3. Both endpoints return `{ "ok": true }` only after Airtable confirms a saved `rec…` record ID. Delivery failures return `503`; timeouts return `504` without automatic retries to avoid duplicate records.

## Security Headers & Rate Limiting

- **Headers (`next.config.ts`):** All routes set `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, `Permissions-Policy`, and `Cross-Origin-Opener-Policy: same-origin` (`X-Powered-By` disabled). `/api/*` sets `Cache-Control: no-store`.
- **Rate limits (`src/lib/rateLimit.ts`):** Per-IP fixed-window limits run before body parsing or Airtable requests (`5 req / 10 min` on `/api/suggestions`; `10 req / 10 min` on `/api/report-subscriptions`), returning `429` with `Retry-After` and `X-RateLimit-*` headers.

## Verification Commands

With a production build running (`npm run build && npm start`):

```bash
npm run test:public
npm run test:hero
npm run test:skill
```

Set `TEST_URL` to target another origin and `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` if using an existing Chromium/Brave binary.
