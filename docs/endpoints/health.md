# Health

`GET /api/health` is a public application-liveness endpoint. It accepts no input
and returns HTTP 200 with:

```json
{
  "ok": true,
  "checks": {},
  "timestamp": "2026-12-07T00:00:00.000Z"
}
```

The timestamp is generated for each request. The previous response envelope is
preserved, but database and environment checks have been removed: the public
library no longer depends on those services. This endpoint does not claim to
validate report content, external links, or hosting-provider readiness.
