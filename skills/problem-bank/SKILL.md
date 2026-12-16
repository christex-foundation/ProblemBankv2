---
name: problem-bank
description: >-
  Query Christex Foundation's Problem Bank research library for Sierra Leone:
  list and filter published and upcoming reports, read full structured findings
  with exact figures and citations, turn validated problems into builder briefs
  or policy/grant drafts, and submit confirmed topic suggestions or upcoming
  report notification signups. Use whenever a user asks about Problem Bank,
  Sierra Leone community or gig-economy research, grounded local problems to
  build for, or wants to suggest a research topic or subscribe to an upcoming
  report.
license: MIT
compatibility: Works with any agent that can fetch HTTPS URLs (web fetch, curl, or Node.js 18+). No API key or MCP server required.
metadata:
  author: Christex Foundation
  version: "1.0.0"
  homepage: https://research.christex.foundation
---

# Problem Bank

Work directly with live data from **Problem Bank** (Christex Foundation's public research library documenting grounded problems in Sierra Leone).

- **Default base URL:** `https://research.christex.foundation`
- **Override for local dev or custom domain:** set `PROBLEM_BANK_BASE_URL` (for example `http://localhost:3000`).
- **Authentication:** None required. Only use the documented public endpoints below; never probe retired or private routes.

---

## Choose How to Call Problem Bank

Pick whichever method fits your environment:

1. **Web-fetch-only agents (no shell):**
   - Catalog JSON (published + upcoming): `GET https://research.christex.foundation/api/library`
   - Full structured entry JSON: `GET https://research.christex.foundation/api/library/<slug>`
   - Concise Markdown index: `GET https://research.christex.foundation/llms.txt`
   - Complete plain-Markdown digest of all reports: `GET https://research.christex.foundation/llms-full.txt`
2. **Shell agents with Node.js 18+ (recommended when available):**
   Run the bundled zero-dependency CLI helper relative to this skill folder:
   ```bash
   node ./scripts/problem-bank.mjs list
   node ./scripts/problem-bank.mjs search "water"
   node ./scripts/problem-bank.mjs get gig-economy-feasibility --json
   node ./scripts/problem-bank.mjs upcoming
   node ./scripts/problem-bank.mjs digest
   ```
3. **Shell agents with `curl`:**
   ```bash
   curl -fsSL "https://research.christex.foundation/api/library"
   curl -fsSL "https://research.christex.foundation/api/library?sector=Economy&urgency=high"
   curl -fsSL "https://research.christex.foundation/api/library/gig-economy-feasibility"
   ```

For exact schemas, query parameters, field limits, and status codes, read [references/api-reference.md](./references/api-reference.md).

---

## Workflows

### 1. Browse, Filter & Search Problems

Use `GET /api/library` (or `node ./scripts/problem-bank.mjs list`) whenever the user asks what Problem Bank covers, what problems exist in a sector, or what reports are upcoming.

- Optional query params: `sector`, `urgency` (`critical`, `high`, `medium`, `low`), and `q` (keyword search across published report content and upcoming summaries).
- Present each published entry with its **title**, **slug**, **sector**, **urgency**, **origin** (`research` or `community`), **published date**, concise summary, and clickable canonical URL (`entry.url`).
- Mention matching **upcoming** reports (with `reportId`, sector, urgency, and summary) when helpful, noting they are not published yet and users can subscribe for a release alert.
- If `entries` is empty for a query or the library has no matches, say so plainly, list what filters were applied, mention any matching upcoming reports, and offer to broaden the query or suggest a topic.

### 2. Deep-Read & Summarize a Report

Use `GET /api/library/<slug>` (or `node ./scripts/problem-bank.mjs get <slug> --json`, or `GET /llms-full.txt` if working in Markdown) whenever the user asks to summarize, analyze, or pull specific evidence from a report.

Follow strict evidence discipline:
- **Fetch live data first** — never answer from memory when live endpoints are reachable.
- **Cite exact figures, sample sizes, dates, and units** directly from the payload. Never invent numbers, interpolate missing breakdowns, or blend distinct subgroups (for example, keep Four Communities `n=476` distinct from FBC Students `n=97` and total `n=609` in `community-needs-assessment`; preserve verbatim Annex I ranks in `gig-economy-feasibility`).
- **Include key caveats & limitations** alongside headline numbers (such as trust barriers from past NGO withdrawal or national connectivity/affordability constraints).
- **Always link back to the source page** (`entry.url`, e.g. `https://research.christex.foundation/library/gig-economy-feasibility`) and credit the publishing organization in `citation.organization`.

### 3. Builder, Research & Policy Partner Mode

When a user wants to build a product, scope a hackathon project, write a PRD/problem brief, or draft a grant or policy memo grounded in Problem Bank:

1. Fetch `GET /api/library` and then fetch the full structured payload for each relevant report (`GET /api/library/<slug>`).
2. Structure your output with a clear boundary between:
   - **Grounded Problem Bank Evidence:** exact stats, target cohorts, root causes, quotes, inclusion gaps, trust caveats, and canonical source links.
   - **Proposed Solution / Brief / Recommendations:** your synthesis tailored to the user's goal.
3. Explicitly check the report's **barriers, trust conditions, and preferred reach channels** (for example, low trust in short pilots, exclusion of disabled residents, mobile data cost vs GNI, or community meetings + radio vs social media) so proposed solutions do not ignore local realities.

### 4. Submit a Topic Suggestion (Confirmation Required)

Endpoint: `POST /api/suggestions` (`Content-Type: application/json`; rate limit: 5 requests / 10 minutes per IP).
Allowed fields: `topic` (required, max 200 chars), `elaboration` (optional, max 2000), `name` (optional, max 150), `email` (optional, max 254), `phone` (optional, max 50). Never send a non-empty `website` field (honeypot).

**Mandatory human-in-the-loop rule:**
1. Draft the exact fields with the user.
2. Show the user the exact payload and clearly state that it will be sent privately to Christex Foundation's research review queue (under `https://research.christex.foundation/terms`).
3. **Wait for explicit user confirmation** before sending the `POST` request.
4. Only after confirmation, submit via `curl` or `node ./scripts/problem-bank.mjs suggest ... --confirm`. (Running `suggest` without `--confirm` prints a safe preview without sending.)
5. **Never auto-retry on `504` timeouts:** delivery may already have succeeded. Tell the user to wait before retrying so duplicate submissions are avoided.

### 5. Subscribe to an Upcoming Report (Confirmation Required)

Endpoint: `POST /api/report-subscriptions` (`Content-Type: application/json`; rate limit: 10 requests / 10 minutes per IP).
Allowed fields: `email` (required, max 254 chars) and `reportId` (required, must match an active `id` in `upcoming` from `GET /api/library`). Never send a non-empty `website` field.

**Mandatory human-in-the-loop rule:**
1. Fetch `GET /api/library` first to confirm the exact `reportId` and title in `upcoming`.
2. Never submit an email address without the user explicitly supplying their own email and confirming the exact `email` + report title preview.
3. Only after confirmation, submit via `curl` or `node ./scripts/problem-bank.mjs subscribe --report-id <id> --email <email> --confirm`.
4. **Never auto-retry on `504` timeouts.**

---

## Failure & Edge-Case Handling

Always respond in clear, plain language — never dump raw stack traces or unformatted error JSON to the user.

- **Unknown slug (`404`):** Read `availableSlugs` and `upcomingMatch` from the JSON response. Tell the user the entry was not found, list the published slugs available right now, and — if `upcomingMatch` is present — explain that the report is upcoming and offer to subscribe them once they confirm.
- **Invalid filter (`400`):** Use `availableSectors` or `availableUrgencies` from the response to correct the query automatically or explain valid options.
- **Rate limited (`429`):** Read `Retry-After` and tell the user how long to wait before trying again.
- **Offline, DNS failure, timeout, or `503`:** Explain plainly that Problem Bank could not be reached right now (do not fabricate cached data), suggest trying again shortly, and provide direct links to `https://research.christex.foundation/library` and `https://research.christex.foundation/suggest`.

---

## Verification

See [references/prompts.md](./references/prompts.md) for sample prompts and expected behaviors to verify this skill in a fresh agent session.
