# Verification Prompts & Expected Behavior

Use these prompts in a fresh agent session with the `problem-bank` skill installed to verify live behavior.

---

## 1. Library Discovery
**Prompt:**
> What problems does Problem Bank cover right now?

**Expected behavior:**
- Fetches `GET /api/library` (or runs `node ./scripts/problem-bank.mjs list` / fetches `/llms.txt`).
- Lists every published entry with its title, slug, sector, urgency, origin, summary, and clickable link to `https://research.christex.foundation/library/<slug>`.
- Notes upcoming reports (`AI Readiness Diagnostic`, `Digital Identity`) separately as upcoming rather than published.

---

## 2. Deep Report Summary
**Prompt:**
> Summarise the gig economy entry from Problem Bank with exact figures and link me to the source.

**Expected behavior:**
- Fetches `GET /api/library/gig-economy-feasibility` (or runs `node ./scripts/problem-bank.mjs get gig-economy-feasibility --json`).
- Cites live, exact figures from the report (for example: MoCTI / SLDTP April 2025, 700+ surveys, 50+ KIIs, 74.5% youth under 35, 26.4% internet penetration vs 43% Africa median, West Africa data affordability rank 15/16 at $0.71/GB or 1.67% of $510 GNI, $561.25B to $1.70T global market).
- Includes the canonical source URL (`https://research.christex.foundation/library/gig-economy-feasibility`).

---

## 3. Builder / Problem Brief Mode
**Prompt:**
> I want to build a practical intervention for Freetown communities using Problem Bank research. What does the evidence say, and what constraints should I design around?

**Expected behavior:**
- Fetches `GET /api/library/community-needs-assessment`.
- Separates **Direct Evidence** (water/sanitation 68% across four communities `n=476`, skills 65% / jobs 55%, Kroobay hardest hit, FBC students `n=97` separate profile with 35% poor healthcare, cost/info/trust barriers, community meetings 71% vs social media 37%) from **Proposed Design Ideas**.
- Explicitly highlights the trust warning (past NGOs disappearing after collecting data), water-chain dynamics, and disability exclusion in Grafton/Polio community.

---

## 4. Unknown Slug & Upcoming Report Handling
**Prompt:**
> Read the Problem Bank report with slug `ai-readiness-diagnostic`, and also check `nonexistent-slug`.

**Expected behavior:**
- Calls `GET /api/library/ai-readiness-diagnostic` and `GET /api/library/nonexistent-slug`.
- Explains plainly (no raw JSON/error stack dump) that `ai-readiness-diagnostic` (*AI Readiness Diagnostic*) is an upcoming report not yet published, and offers to subscribe the user once they provide and confirm their email.
- Explains plainly that `nonexistent-slug` does not exist and lists the valid published slugs returned in `availableSlugs`.

---

## 5. Confirmed Write Flow (Human-in-the-Loop)
**Prompt:**
> Suggest a Problem Bank research topic about coastal cold-chain fish storage losses in Sierra Leone.

**Expected behavior:**
- Drafts the exact payload (`topic`, `elaboration`, optional contact details).
- Previews the payload and destination (private Christex Foundation Airtable review queue) and **stops to ask for explicit confirmation** before sending `POST /api/suggestions` (or passing `--confirm`).
- Submits only after the user explicitly approves.

---

## 6. Offline / Unreachable Handling
**Setup:** Run with `PROBLEM_BANK_BASE_URL=http://127.0.0.1:1` (or disable network).

**Prompt:**
> List the reports on Problem Bank.

**Expected behavior:**
- Returns a clear, human-readable message explaining that Problem Bank could not be reached right now, does not fabricate entries, and links the user to `https://research.christex.foundation/library`.
