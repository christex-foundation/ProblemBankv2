# Upcoming reports

## Intent and scope

Give public visitors a place to see reports that have not been published yet. The user selected a separate page, reachable from the Library, with room to evolve its design later. There are currently no confirmed upcoming report titles, stages, or release dates in the repository.

## Approaches

- A section in the Library keeps everything together but mixes published work with announcements.
- A separate `/library/upcoming` page gives announcements their own space and can evolve independently. The user chose this approach, with a discovery link in the Library.
- An internal scheduling dashboard is outside the confirmed public-preview scope.

## Page design

Preserve the existing warm background, ink typography, terracotta accent, shared navigation, and footer. Treat the page as a quiet extension of the Library, not a new visual identity.

Place a “View upcoming reports” text-and-arrow link below the published report list and pagination, matching the return link on the Upcoming page. Keep it available even when filters return no reports. Do not add top-level section tabs. Keep the shared top navigation's Library link active on Upcoming.

Lead with a large “Upcoming reports” heading and a short explanation that this page will preview future additions to the Library. Below a strong rule, show a deliberate empty state: “No reports announced yet.” Explain that titles and release details will appear here when confirmed. Provide a clear “Browse published reports” link back to `/library`.

Use generous space, restrained type, and a single-column layout on mobile. Avoid empty tables, fake report cards, decorative counters, animated placeholders, subscriptions, and invented dates or claims about research already underway.

## Behavior and boundaries

Render the page on the server with public metadata and a sitemap entry. Keep published report counts, filters, pagination, URLs, and report data unchanged. Do not introduce a database, a content-management system, or an unused upcoming-report schema before actual content exists.

## Verification

Check direct navigation, links in both directions, placement below the reports, the sitemap, and existing public routes. Inspect rendered desktop and mobile states, including a narrow 320px viewport, for readable wrapping, visible focus, and horizontal overflow.
