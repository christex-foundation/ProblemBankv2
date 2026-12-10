# Problem Bank — Public library launch runbook

## Before deployment

- Run `npm ci` and `npm run build`.
- Start the production build locally and run `npm run test:public` and `npm run test:hero`.
- Complete `QA_CHECKLIST.md` on the preview deployment.
- Set `NEXT_PUBLIC_BASE_URL` to the public HTTPS origin before building.
- Set server-only `DISCORD_WEBHOOK_URL` for suggestion delivery. Use a webhook in a private channel restricted to authorised Christex staff; never expose its URL in public environment variables or logs.
- Before enabling public submissions, configure a shared hosting/firewall rate limit for `POST /api/suggestions`. Origin and bot-trap checks alone do not stop direct-client spam.
- Run `npm run test:suggestions` on Node 22.18+ or Node 24. This test uses simulated delivery, never a live webhook.
- No Supabase, authentication, OTP, email, bot-protection, or GitHub credentials are required.
- Library content ships from `src/data/`; publishing content requires a code deployment.
- The draft Terms & Privacy text still needs review by qualified counsel.

## Connect the private suggestion webhook

1. In Discord, create or choose a private text channel. Restrict **View Channel** access to authorised Christex staff who may review suggestions and optional contact details.
2. Open **Server Settings → Integrations → Webhooks → New Webhook**. Name it **Problem Bank Suggestions**, select the private channel, and save. This requires permission to manage webhooks.
3. Select **Copy Webhook URL**. Treat the URL as a password: anyone with it can post through the webhook. Never paste it into source code, pull requests, issue comments, browser configuration, or logs.
4. For local development, copy `.env.local.example` to `.env.local` only if no local file exists. Set `DISCORD_WEBHOOK_URL` in that ignored file. Keep owner-only permissions, and restart the development server if it has not picked up the setting. Do not overwrite other local environment values.
5. In the production hosting project's environment settings, add `DISCORD_WEBHOOK_URL` with the copied URL as its value. On Vercel, select the **Production** environment and mark the value **Sensitive** where available. Never use a `NEXT_PUBLIC_` prefix.
6. Leave the production webhook out of **Preview** environments. If preview delivery is needed, create a separate webhook and private test channel. Missing configuration leaves browsing functional and returns a generic delivery-unavailable message on submission.
7. Configure a shared firewall rate limit for `POST /api/suggestions` before public launch. The code provides origin checks, a bot trap, bounded requests, and file validation; these do not replace a shared rate limit. Creating the PR does not configure this rule.
8. The hosting secret takes effect on the next approved deployment. After deployment, send one clearly labelled test through `/suggest`; verify the topic is the message title, followed by the explanation and contact details, and that optional PDF and Word attachments arrive. Avoid automatic retries if delivery is unconfirmed.
9. If the webhook URL is exposed, delete or replace that webhook in Discord, update the server secret, and deploy through the approved process. Removing a leaked URL from a document is not enough.

The client only calls `/api/suggestions`; the webhook destination remains server-side. No bot token or Discord client SDK is required. Attachments support `.pdf`, `.doc`, and `.docx`, up to three files, 2 MiB each and 3 MiB combined. Signature checks are not malware scanning: staff must treat files as untrusted, and legacy Word files may contain macros.

## Deployment and smoke checks

Deploy through the project's normal reviewed deployment process. This document
does not authorize a production deployment or infrastructure changes.

- Confirm `/`, `/library`, both research reports, and `/terms` load.
- Confirm `/suggest` validates input, preserves it on failure, and clears it only after confirmed delivery. With approval, send one clearly labelled test suggestion and confirm it arrives in the private channel.
- Verify browser assets and network responses reveal neither the provider nor its secret URL.
- Review stored suggestions regularly and delete those no longer needed, including optional contact details; fulfil privacy requests in the private channel as well as any exports.
- Confirm `/api/health` returns 200 with `ok: true`. This is application liveness,
  not a database readiness check.
- Confirm `/sitemap.xml` contains the public library and report URLs, not `/feed`.
- Confirm `/robots.txt` points to the public sitemap.
- Confirm old account, feed, registry, badge, and auth API URLs return 404.
- Confirm navigation does not request `/api/auth/session` or set auth cookies.
- Check browser and hosting logs for errors.

## Rollback and historical infrastructure

Use the hosting provider's normal rollback process with explicit approval.
No database migrations or destructive SQL are part of this release. Existing
database data and historical migrations are preserved. Deleting hosted data,
revoking credentials, or shutting down old services requires a separate review
and authorization; removing the application code does not do those things.
