# Upcoming Reports Implementation Plan

> **For agentic workers:** Implement the following task in the existing checkout and verify the whole change before handing it back.

**Goal:** Add a separate public Upcoming reports page, discoverable from the Library, with an honest empty state.

**Architecture:** Add a static server-rendered route at `/library/upcoming`. Reuse the existing navigation, footer, layout primitives, and visual tokens; keep published report data untouched.

**Tech Stack:** Next.js 16.2.6 App Router, React 19, Tailwind CSS 4, Playwright.

**Spec:** `docs/superpowers/specs/2026-12-10-upcoming-reports-design.md`

## Global Constraints

- Read the installed Next.js routing and metadata guides before implementation.
- No invented report titles, progress, or release dates.
- No new dependencies, backend, subscriptions, or unused data schema.
- Keep published report counts, filters, pagination, URLs, and report data unchanged.
- Leave changes local and uncommitted unless the user asks otherwise.

## Review Focus

- Direct access to `/library/upcoming` returns the public page rather than a missing report.
- The Upcoming link appears below published reports and navigates correctly; the return link opens the Library.
- Existing filtered Library views remain unchanged.
- Narrow mobile layouts do not overflow or truncate the message or navigation.
- Sitemap consumers receive the new public URL without losing existing URLs.

## Task 1: Ship the public upcoming destination

**Files:**
- Create `src/app/library/upcoming/page.tsx`: metadata, shared page chrome, heading, empty state, and return link.
- Modify `src/app/library/page.tsx`: add navigation to the upcoming destination without altering filters or report counts.
- Modify `src/app/sitemap.ts`: include `/library/upcoming`.
- Modify `scripts/test-public.mjs`: include the route and sitemap URL, and verify Library-to-Upcoming navigation and the empty state.

**Interfaces:** Consume the existing `SiteNav`, `Footer`, `Section`, and `Container` components. Produce a public `/library/upcoming` route, with no new data API.

- [x] Extend the existing public-route test with the new URL, expected sitemap entry, and assertions for the empty-state heading and return link. Run against the unchanged app to establish failure.
- [x] Implement the route and Library navigation with semantic links, visible focus, responsive typography, and the copy in the design.
- [x] Add the sitemap entry and run `npx tsc --noEmit`, `npm run build`, and `npm run test:public` against the running app.
- [x] Exercise navigation and inspect desktop, 390px mobile, and 320px narrow layouts. Capture and inspect desktop and mobile screenshots; check horizontal overflow and keyboard focus.
- [x] Read the final diff for scope and report the local delivery state with inspected screenshots. Do not commit or push without a request.
