# Problem Bank

Christex Foundation's public research library, built with Next.js 16 and React 19.
The site serves the landing page, library index, research reports, private topic suggestions, and Terms & Privacy.
Accounts, authentication, the community feed, voting, comments, builder profiles,
and the build registry have been retired. Their pages and API endpoints return 404.

## Development

Run `npm ci`, then `npm run dev`. Open http://localhost:3000.

No database is required. `NEXT_PUBLIC_BASE_URL` sets sitemap and robots URLs.
For suggestions, configure the server-only `AIRTABLE_TOKEN`, `AIRTABLE_BASE_ID`,
and `AIRTABLE_TABLE_ID`. The server saves suggestions to a private Airtable table.
See [Airtable setup](LAUNCH_RUNBOOK.md#connect-airtable).

## Content

- `src/data/sampleLibraryEntries.ts`: the curated public library index.
- `src/data/reports/`: report figures and copy; bespoke report pages live in `src/app/library/`.
- `src/data/responses.tsv`: preserved source survey data, not processed by the build.

The old map/universe generator and its generated JSON have been removed. `d3-force`
is still used by the community report's interactive problem matrix.

## Build and checks

- `npm run build`: production build, including route generation and TypeScript checks.
- `npm start`: serve the production build.
- `npm run test:suggestions`: suggestion validation and delivery with simulated Airtable responses; requires Node.js 22.18+ or 24+ and no credentials.
- `npm run test:public`: public routes, retired endpoints, health, sitemap, filters, and no auth requests.
- `npm run test:hero`: hero pause/resume, reduced motion, resize, and grain removal.

Browser checks require a running app and Playwright Chromium (`npx playwright install chromium`).
Set `TEST_URL` to test another origin and `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to use
an existing Chromium installation. The scripts do not start a server themselves.

## Operations

See `QA_CHECKLIST.md`, `LAUNCH_RUNBOOK.md`, and `docs/endpoints/` for the current site.
Old design documents and `archive/` are historical references, not deployment
requirements. No database migration is needed for this version; existing stored
data has not been altered or deleted.
