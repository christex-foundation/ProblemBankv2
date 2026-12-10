# Problem Bank — Public library launch runbook

## Before deployment

- Run `npm ci` and `npm run build`.
- Start the production build locally and run `npm run test:public` and `npm run test:hero`.
- Complete `QA_CHECKLIST.md` on the preview deployment.
- Set `NEXT_PUBLIC_BASE_URL` to the public HTTPS origin before building.
- No Supabase, authentication, OTP, email, bot-protection, or GitHub credentials are required.
- Library content ships from `src/data/`; publishing content requires a code deployment.
- The draft Terms & Privacy text still needs review by qualified counsel.

## Connect the private suggestion webhook

1. Create a private Discord channel restricted to Christex reviewers. Go to **Server Settings → Integrations → Webhooks → New Webhook**, select the channel, save, and copy the URL.
2. Set `DISCORD_WEBHOOK_URL` in your ignored `.env.local` file and the hosting project's **Production** environment. Mark it **Sensitive** on Vercel. Never commit the URL, log it, or use a `NEXT_PUBLIC_` prefix. Use a separate test webhook for previews.
3. Configure a shared firewall rate limit for `POST /api/suggestions` before public launch.
4. After the next approved deployment, send a labelled test through `/suggest` and check the topic title and attachments arrive. If the URL leaks, replace the webhook and update the secret.

PDF and Word uploads are limited to three files and 3 MB total. Treat files as untrusted; file validation is not malware scanning.

## Deployment and smoke checks

Deploy through the project's normal reviewed deployment process. This document
does not authorize a production deployment or infrastructure changes.

- Confirm `/`, `/library`, both research reports, and `/terms` load.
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
