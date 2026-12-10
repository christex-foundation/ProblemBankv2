# Endpoints

The application is a public, locally sourced research library with private topic suggestions.

- `GET /api/health`: application liveness; see [health.md](./health.md).
- `POST /api/suggestions`: private research suggestions; see [suggestions.md](./suggestions.md).

The authentication, submissions, votes, comments, builder profiles, build registry,
GitHub activity, and registry badge endpoints have been removed. Old paths return
404 for reads and writes; none have been converted into anonymous write APIs.

Next.js also serves `/sitemap.xml` and `/robots.txt` from the current public routes.
