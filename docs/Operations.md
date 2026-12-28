# Deployment and enquiry operations

The public site uses direct email links and does not display an enquiry form. The API and delivery worker are retained for private staging. Keep delivery disabled. The optional delivery procedures below apply only if automated enquiries are reintroduced.

## Application

Deploy the source using the Next.js preset on Vercel or a Node container on AWS. Use npm ci --legacy-peer-deps followed by npm run build. For a container, start with npm start, route HTTPS to port 3000 and include public, .next, package files, configuration and installed runtime dependencies. Do not expose the filesystem as a static server. Keep private staging behind authentication. A static export cannot process enquiries.

Set SITE_URL to the final HTTPS origin without a trailing slash. Rebuild for domain, public details and canonical metadata changes. Use a separate database and secrets per environment. Keep live sending off in development. Store secrets in the host’s secret manager. Use an authenticated, encrypted PostgreSQL connection, least-privilege runtime credentials and a separate migration role.

## Enable delivery on private staging

1. Set DATABASE_URL for a PostgreSQL database. Run npm run db:setup using migration credentials. Review scripts/schema.sql before applying it to an existing database. Grant the runtime role SELECT, INSERT, UPDATE and DELETE on the two enquiry tables.
2. Generate a fresh 32-byte random key, encoded as 64 hex digits, for ENQUIRY_KEY. Supply a separate random CRON_SECRET. Never log either. Keep the encryption key stable until outstanding jobs have drained. Retain recovery keys separately from database backups.
3. Set ENQUIRY_MODE to email, webhook or both. For email, use an smtps:// transport URL, an authorised ENQUIRY_FROM and a single monitored ENQUIRY_TO mailbox. The default enquiry recipient and public contact address are support@unifiedlive.co. Update any old BUSINESS_EMAIL or ENQUIRY_TO overrides in Vercel Production to this address before enabling delivery. For a webhook, set an HTTPS ENQUIRY_WEBHOOK and ENQUIRY_TOKEN. A receiver such as n8n can forward to HubSpot, SES or Resend. Direct CRM credentials are unnecessary.
4. Configure the receiver to accept a JSON object containing first, last, company, email, phone, country, interest, project, locations, timeframe, message, privacy and the empty website trap. Verify the bearer token and persist the Idempotency-Key with the resulting record. Return a 2xx response after durable acceptance. Set WEBHOOK_DEDUPLICATES=yes only if repeats of the same key cannot create another record.
5. Schedule an authenticated GET to /api/delivery with the Authorization header set to Bearer followed by a space and CRON_SECRET. Use a host scheduler or private worker. Each call takes one pending job. Run at least once a minute and scale the number of invocations to suit peak volume. Two destinations produce two jobs. Row locking allows concurrent workers. Monitor the oldest pending job, endpoint failures, absence of scheduler calls and the attention count. Route non-zero counts and error logs to a staff alert. Never include submitted text in alerts.
6. Set ENQUIRY_TTL_HOURS between 1 and 168 after approval. The default is 24. Enable TRUST_PROXY=yes only when the ingress overwrites X-Real-IP with a trusted value. Otherwise the six-request minute limit is shared. Also enforce a 32 KB request limit and throttling at the gateway.
7. On a production build with test destinations and an authorised staging operator, set ENQUIRY_LIVE=yes and exercise each enabled channel. Test duplicate posts and check the receiver records before any live migration. Use the real destinations only after separate release approval.

## Receipt and recovery

The endpoint validates the request, then writes encrypted copies for all selected destinations in one database statement. A 202 response confirms storage for delivery. An identical repeat is rejected while its keyed reference remains. A database error prevents acceptance. No message is delivered by the offline preview.

A worker erases each encrypted payload on acknowledgement. Temporary failures are retried after 1, 5, 15, 60 and 180 minutes, subject to the scheduler and retention limit. Uncertain SMTP acknowledgements, an interrupted dispatch, permanent errors and exhausted attempts require staff review. The worker flags records within 30 minutes of expiry. Each run removes expired payloads and clears completed reference records once at least 24 hours old. If scheduling stops, cleanup also stops. Monitor scheduler health independently and apply the agreed backup retention policy.

Inspect only operational metadata for triage.

    SELECT ref, destination, state, attempts, due, expires
    FROM enquiry_delivery
    WHERE state IN ('review','ready','sending')
    ORDER BY expires;

Check the receiving system for that reference before any manual retry. When acceptance is confirmed, clear the payload and mark the reviewed record sent. If rejection is confirmed, fix the destination before returning only the affected, unexpired record to ready. Involve the assigned owner if the result remains uncertain. Do not resend a successful destination.

## Rollback

Keep the previous build, database backup and required keys available. On a delivery incident close intake at the gateway, preserve queued records and restore the last verified application and configuration. Keep cleanup running. Reconcile outstanding references against both destinations before resuming dispatch. Verify a sandbox receipt, alert and expiry after a restore.
