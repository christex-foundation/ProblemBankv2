# Problem Bank Public API Reference

Base URL: `https://research.christex.foundation` (override with `PROBLEM_BANK_BASE_URL` for local dev or another deployment).

All endpoints below are public and require **no authentication**.

---

## Read Endpoints

Read endpoints include `Access-Control-Allow-Origin: *` and support `GET`, `HEAD`, and `OPTIONS`.

### 1. `GET /api/library`

Returns all published library entries and upcoming reports, with optional filters.

**Query Parameters:**

| Param | Type | Description |
| :--- | :--- | :--- |
| `sector` | string | Case-insensitive sector filter (`Economy`, `Health`, `Education`, `Agriculture`, `Finance`, `Logistics`, `Energy`, `Infrastructure`, `Other`). |
| `urgency` | string | Case-insensitive urgency filter (`critical`, `high`, `medium`, `low`). |
| `q` | string | Keyword search (max 200 chars). All whitespace-separated terms must match anywhere in the entry's metadata or structured report text (or upcoming report summary). |

**`200 OK` Response Shape:**

```json
{
  "origin": "https://research.christex.foundation",
  "count": 3,
  "upcomingCount": 1,
  "entries": [
    {
      "id": "lib-community-needs-assessment",
      "slug": "community-needs-assessment",
      "title": "Community Survey 2026",
      "summary": "An early release of a community needs assessment...",
      "sector": "Infrastructure",
      "urgency": "critical",
      "urgencyLabel": "Critical",
      "origin": "research",
      "publishedAt": "2026-05-20",
      "url": "https://research.christex.foundation/library/community-needs-assessment",
      "apiUrl": "https://research.christex.foundation/api/library/community-needs-assessment",
      "hasStructuredReport": true,
      "headline": [{ "key": "Water", "stat": "~7 in 10", "note": "named water or sanitation, every group" }],
      "kitUrl": null,
      "demoUrl": null,
      "infographicUrl": null
    }
  ],
  "upcoming": [
    {
      "id": "ai-readiness-diagnostic",
      "title": "AI Readiness Diagnostic",
      "summary": "Where Sierra Leone stands on AI adoption and what needs to change to put it to work.",
      "sector": "Infrastructure",
      "urgency": "critical",
      "urgencyLabel": "Critical",
      "subscribeEndpoint": "https://research.christex.foundation/api/report-subscriptions",
      "pageUrl": "https://research.christex.foundation/library"
    }
  ],
  "filters": {
    "availableSectors": ["Economy", "Health", "Education", "Agriculture", "Finance", "Logistics", "Energy", "Infrastructure", "Other"],
    "availableUrgencies": ["critical", "high", "medium", "low"],
    "applied": { "sector": null, "urgency": null, "q": null }
  },
  "endpoints": {
    "library": "https://research.christex.foundation/api/library",
    "entryTemplate": "https://research.christex.foundation/api/library/{slug}",
    "suggestions": "https://research.christex.foundation/api/suggestions",
    "reportSubscriptions": "https://research.christex.foundation/api/report-subscriptions",
    "health": "https://research.christex.foundation/api/health",
    "llmsTxt": "https://research.christex.foundation/llms.txt",
    "llmsFullTxt": "https://research.christex.foundation/llms-full.txt"
  }
}
```

**`400 Bad Request`:** Returned when `sector`, `urgency`, or `q` (> 200 chars) is invalid. Includes `availableSectors` or `availableUrgencies` for self-correction.

---

### 2. `GET /api/library/{slug}`

Returns full catalog metadata, citation metadata, and the curated structured report payload for a published entry. Raw respondent rows (`responses.tsv`) are never exposed.

**`200 OK` Response Shape:**

```json
{
  "origin": "https://research.christex.foundation",
  "entry": { "...same shape as /api/library entries[] item..." },
  "citation": {
    "title": "Gig Economy Feasibility Report",
    "organization": "Ministry of Communication, Technology & Innovation (MoCTI), Government of Sierra Leone",
    "date": "April 2025",
    "status": "National feasibility study",
    "url": "https://research.christex.foundation/library/gig-economy-feasibility"
  },
  "report": { "...full curated structured figures, methodology, tables, quotes, recommendations..." }
}
```

Note: If a future entry has not yet been given a bespoke structured report module, `entry.hasStructuredReport` is `false` and `report` is `null`.

**`404 Not Found` Response Shape:**

```json
{
  "error": "Library entry not found.",
  "slug": "missing-report",
  "availableSlugs": ["community-needs-assessment", "digital-identity", "gig-economy-feasibility"],
  "upcomingIds": ["ai-readiness-diagnostic"],
  "hint": "Fetch GET https://research.christex.foundation/api/library to list all published entries and upcoming reports."
}
```

If `{slug}` matches an upcoming report ID (for example `ai-readiness-diagnostic`), the `404` payload also includes an `upcomingMatch` object with its title, summary, and subscription instructions.

---

### 3. `GET /llms.txt` and `GET /llms-full.txt`

Plain-text Markdown (`Content-Type: text/plain; charset=utf-8`):
- `/llms.txt` — Concise index of Problem Bank, endpoints, published reports, and upcoming reports.
- `/llms-full.txt` — Complete structured Markdown digest of all published and upcoming reports for agents with web-fetch only.

---

### 4. `GET /api/health`

Returns `{ "ok": true, "timestamp": "<ISO-8601>", "checks": {} }`.

---

## Write Endpoints (Explicit User Confirmation Required)

Write endpoints accept same-origin browser requests and non-browser JSON clients (absent `Origin` header). Mismatched `Origin` headers or cross-site browser requests return `403`. Both require `Content-Type: application/json` (`415` otherwise).

### 5. `POST /api/suggestions`

Submits a private research topic suggestion to Christex Foundation's Airtable review queue.

- **Rate limit:** 5 requests / 10 minutes per IP (`X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`, `Retry-After` on `429`).
- **Max payload size:** 16 KB (`413` if exceeded).
- **Allowlisted JSON fields:**
  - `topic` (string, **required**, max 200 chars)
  - `elaboration` (string, optional, max 2000 chars)
  - `name` (string, optional, max 150 chars)
  - `email` (string, optional, valid email, max 254 chars)
  - `phone` (string, optional, max 50 chars)
  - `website` (honeypot — **omit** or keep empty; non-empty returns `400`)

**`curl` example (run only after user confirmation):**

```bash
curl -sS -X POST "https://research.christex.foundation/api/suggestions" \
  -H "Content-Type: application/json" \
  -d '{"topic":"Clean cold-chain storage for artisanal fishers","elaboration":"Investigate post-harvest losses along coastal landing sites in Western Area."}'
```

**Status codes:** `200` (`{ "ok": true }`), `400` (invalid/extra fields), `403` (blocked cross-site origin), `413` (too large), `415` (wrong content type), `429` (rate limited), `503` (delivery unavailable), `504` (delivery unconfirmed — **do not auto-retry**).

---

### 6. `POST /api/report-subscriptions`

Subscribes an email address to receive a publication notice when an upcoming report releases.

- **Rate limit:** 10 requests / 10 minutes per IP.
- **Max payload size:** 4 KB (`413` if exceeded).
- **Allowlisted JSON fields:**
  - `email` (string, **required**, valid email, max 254 chars)
  - `reportId` (string, **required**, must match an active `upcoming[].id` from `GET /api/library`)
  - `website` (honeypot — **omit** or keep empty)

**`curl` example (run only after user confirmation):**

```bash
curl -sS -X POST "https://research.christex.foundation/api/report-subscriptions" \
  -H "Content-Type: application/json" \
  -d '{"email":"reader@example.com","reportId":"ai-readiness-diagnostic"}'
```

**Status codes:** `200` (`{ "ok": true }`), `400` (invalid email or inactive `reportId`), `403`, `413`, `415`, `429`, `503`, `504` (**do not auto-retry**).
