# Research suggestions

`POST /api/suggestions` accepts same-origin multipart form data, or JSON for text-only submissions. Only `topic` is required. Optional text fields are `elaboration`, `name`, `email`, and `phone`. The form also includes an empty `website` bot-trap field. Unknown fields, non-string text values, repeated text fields, nonempty bot traps, invalid emails, and blank topics are rejected.

Limits after trimming: topic 200, elaboration 2000, name 150, email 254, phone 50 characters. JSON bodies are capped at 16 KiB. Multipart bodies are capped at 3 MiB plus 16 KiB for text and multipart overhead, below Vercel's default 4.5 MB request limit.

Optional `attachments` parts accept up to three PDF or Word (`.pdf`, `.doc`, `.docx`) files, 2 MiB per file and 3 MiB combined. The server checks extensions and file signatures, and forwards files directly without adding a local file store. These checks reject obvious mismatches; they do not fully parse documents or scan for malware. Staff must treat all attachments as untrusted, especially legacy Word documents that may contain macros.

The topic is the message title, followed by the explanation and optional contact details. Files travel with the same private message. The client only knows this site's endpoint.

Successful delivery returns HTTP 200 with `{ "ok": true }`. All errors have `{ "error": "User-facing explanation" }`:

| Status | Meaning |
| --- | --- |
| 400 | Invalid input |
| 403 | Missing or mismatched Origin |
| 413 | Body too large |
| 415 | Unsupported content type |
| 503 | Delivery unavailable or rejected |
| 504 | Delivery unconfirmed; do not automatically retry |

The server reads `DISCORD_WEBHOOK_URL`, restricts it to an HTTPS `discord.com/api/webhooks/{id}/{token}` URL, disables redirects and mentions, and uses `wait=true` to require a message receipt. The provider's URL, response body, and credentials never enter client responses. Requests time out after eight seconds. There is no database, queue, automatic retry, or exactly-once guarantee: a lost response may follow an accepted message.

Origin and bot-trap checks are basic abuse screening, not rate limiting. Before public deployment, configure a shared hosting/firewall rate limit for this endpoint. Do not use per-process counters as a serverless rate limiter. Logs must not contain submission content, contact details, or webhook credentials.

Run `npm run test:suggestions` on Node 22.18+ (or Node 24). Tests intercept delivery; they never contact the real receiver.
