# Problem Bank

Christex Foundation's public research library, built with Next.js 16 and React 19.
The site serves the landing page, library index, research reports, upcoming report notification signups, private topic suggestions, and Terms & Privacy.
Accounts, authentication, the community feed, voting, comments, builder profiles,
and the build registry have been retired. Their pages and API endpoints return 404.

## Development

Run `npm ci`, then `npm run dev`. Open http://localhost:3000.

No database is required. `NEXT_PUBLIC_BASE_URL` sets the public origin for metadata, Open Graph cards, sitemap, and robots URLs (defaults to `https://problem-bankv2.vercel.app`).
Suggestions and upcoming report notification signups use separate private Airtable tables; see [setup instructions](LAUNCH_RUNBOOK.md#connect-airtable).

## Content

- `src/data/sampleLibraryEntries.ts`: the curated public library index.
- `src/data/reports/`: report figures and copy; bespoke report pages live in `src/app/library/`.
- `src/data/responses.tsv`: preserved source survey data, not processed by the build.

The old map/universe generator and its generated JSON have been removed. `d3-force`
is still used by the community report's interactive problem matrix.

## Agent Skill

Problem Bank ships an installable [Agent Skills](https://agentskills.io)-compatible skill in [`skills/problem-bank/`](skills/problem-bank/SKILL.md) so any AI agent (Claude Code, Codex, OpenCode, Cursor, Copilot, Gemini CLI, Antigravity) can query live Problem Bank research without credentials or an MCP server.

Install with the Skills CLI:

```bash
npx skills add christex-foundation/ProblemBankv2
```

Install globally across all projects:

```bash
npx skills add christex-foundation/ProblemBankv2 -g
```

Or copy `skills/problem-bank/` directly into your agent's skills directory (for example `.agents/skills/problem-bank/` or `.claude/skills/problem-bank/`).

Once installed, try prompts such as:
- *"What problems does Problem Bank cover?"*
- *"Summarise the gig economy entry with exact figures and link me to the source."*
- *"Use Problem Bank research to draft a problem brief for Freetown communities."*

Public machine-readable endpoints powering the skill (default origin `https://problem-bankv2.vercel.app`, override with `PROBLEM_BANK_BASE_URL`):
- `GET /api/library` — published entries and upcoming reports (filterable by `sector`, `urgency`, `q`).
- `GET /api/library/<slug>` — full curated structured report data and citation metadata.
- `GET /llms.txt` and `GET /llms-full.txt` — plain-Markdown directory and full research digest for web-fetch-only agents.

See [`skills/problem-bank/references/prompts.md`](skills/problem-bank/references/prompts.md) for verification prompts.

## Build and checks

- `npm run build`: production build, including route generation and TypeScript checks.
- `npm start`: serve the production build.
- `npm run test:public`: public routes, retired endpoints, health, sitemap, filters, and no auth requests.
- `npm run test:hero`: hero pause/resume, reduced motion, resize, and grain removal.
- `npm run test:skill`: public library JSON API, `/llms.txt`, `/llms-full.txt`, agent write-endpoint guards, and `skills/problem-bank` CLI checks.

Browser checks require a running app and Playwright Chromium (`npx playwright install chromium`).
Set `TEST_URL` to test another origin and `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to use
an existing Chromium installation. The scripts do not start a server themselves.

## Operations

See `QA_CHECKLIST.md`, `LAUNCH_RUNBOOK.md`, and `docs/endpoints/` for the current site.
Old design documents and `archive/` are historical references, not deployment
requirements. No database migration is needed for this version; existing stored
data has not been altered or deleted.
