# Problem Bank

**Problem Bank** is an open research library of real-world problems in Sierra Leone, built and maintained by **Christex Foundation**.

Live site: **[Problem Bank](https://research.christex.foundation/)**

---

## Why Problem Bank Exists

Good solutions start with understanding the problem properly. Too many projects, startups, and interventions begin from assumptions instead of talking to the people affected or checking what data already exists.

Problem Bank gathers grounded, evidence-backed research in one public place so builders, researchers, organisations, and policymakers can start from verified local reality rather than a blank page.

## What You Can Do on Problem Bank

- **[Explore the Library](https://research.christex.foundation/library)** — Read deep, visual research reports grounded in fieldwork and national studies, including *Community Survey 2026* (609 residents and students across Freetown), the *Gig Economy Feasibility Report* (MoCTI / SLDTP), and the *Sierra Leone ID4D Diagnostic* (World Bank). Every report lays out the findings, numbers, methodology, and caveats clearly.
- **Follow Upcoming Research** — See which reports are currently in preparation (including the *AI Readiness Diagnostic*) and leave your email to be notified the moment a report goes live.
- **[Suggest a Topic](https://research.christex.foundation/suggest)** — Point our research team toward an under-documented problem or sector in Sierra Leone that deserves closer study.

---

## Use Problem Bank with Your AI Agent

Problem Bank includes an open-standard **Agent Skill** ([`skills/problem-bank/`](skills/problem-bank/SKILL.md)) that anyone can install so their AI assistant works directly with live Problem Bank research.

It works across **Claude Code, Codex, OpenCode, Cursor, GitHub Copilot, Gemini CLI, and Antigravity** with no account or API key required.

### Install

```bash
npx skills add christex-foundation/problembank
```

To make it available across all of your projects:

```bash
npx skills add christex-foundation/problembank -g
```

If your agent does not use the Skills CLI, copy the [`skills/problem-bank/`](skills/problem-bank/) folder into your agent's skills directory (for example `.agents/skills/problem-bank/` or `.claude/skills/problem-bank/`).

### What Your Agent Can Do

- **Discover problems:** Browse published and upcoming reports by sector, urgency, or keyword.
- **Read full reports with citations:** Pull verified statistics, sample sizes, regional benchmarks, resident quotes, and methodology caveats, always linked back to the source page.
- **Work as a builder or research partner:** Turn Problem Bank evidence into grounded problem briefs, product specs, hackathon scopes, or grant and policy drafts while keeping report facts distinct from new recommendations.
- **Take action with your approval:** Draft and submit a private topic suggestion or subscribe you to an upcoming report release alert after showing you the exact details and asking for confirmation.

### Try Asking Your Agent

- *"What problems does Problem Bank cover right now?"*
- *"Summarise the Gig Economy Feasibility Report with exact figures and link me to the source."*
- *"Using Problem Bank research, what barriers and trust caveats should I design around if I'm building for Freetown communities?"*
- *"Help me suggest a new research topic to Problem Bank."*

### Direct Machine-Readable Links

Agents and tools with web access can also read Problem Bank directly without installing anything:

- **Catalog JSON:** `https://research.christex.foundation/api/library`
- **Full Report JSON:** `https://research.christex.foundation/api/library/<slug>`
- **Agent Directory:** `https://research.christex.foundation/llms.txt`
- **Complete Markdown Digest:** `https://research.christex.foundation/llms-full.txt`

---

## Community & Links

- **Website:** [Problem Bank](https://research.christex.foundation/)
- **Terms & Privacy:** [Problem Bank Terms](https://research.christex.foundation/terms)
- **Community:** [Discord](https://discord.gg/NbfwJRMcz) · [WhatsApp](https://chat.whatsapp.com/D2rH0mP8hHV085CWH4rsFC) · [X](https://x.com/ChristexFndn) · [LinkedIn](https://www.linkedin.com/company/christex-foundation/)

For contributors and maintainers looking for technical setup, API documentation, or deployment instructions, see [`docs/deployment.md`](docs/deployment.md) and [`docs/endpoints/index.md`](docs/endpoints/index.md).
