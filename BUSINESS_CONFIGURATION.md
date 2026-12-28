# UnifiedLive launch checklist

Public release needs separate authorisation. Development can proceed with all unconfirmed details hidden. The website uses UnifiedLive as its public brand. No company registration, ABN or domain has been inferred from a similar name.

## Business approval

- [x] UnifiedLive selected as the customer-facing brand on 25 December 2026. The corporate entity, domain and trade mark remain unconfirmed.

- [ ] Verify the registered entity and ABN. Populate BUSINESS_LEGAL_NAME and BUSINESS_ABN only after verification.
- [x] Sydney and Mumbai office addresses supplied on 28 December 2026. Manage addresses in `src/data/company.ts`.
- [ ] Confirm SITE_URL, the business email, phone and LinkedIn URL. Use the public variables in .env.example. Leave unapproved fields empty.
- [ ] Approve the proposed U symbol, wordmark, visual assets and usage rights. Confirm name, trade mark and domain suitability before publication.
- [ ] Approve services, operating hours, plan boundaries and contract terms. Dedicated staffing and 24/7 response remain conditional Enterprise options.
- [ ] Verify any manufacturer relationship, accreditation or customer reference before using it. The technology catalogue describes examples for evaluation.
- [ ] Have the privacy and terms pages reviewed for the operating jurisdiction. Confirm enquiry recipients, retention limits, backup retention, access and deletion procedures, third-party processors and any international transfers.

## Operational approval

- [ ] Choose the delivery mode and provision the database, encryption key, scheduler, receiver credentials and staff escalation route described in docs/Operations.md.
- [ ] Assign owners to failed deliveries and alerts. Approve the retry periods and ENQUIRY_TTL_HOURS. The proposed default is 24 hours.
- [ ] Run sandbox acceptance with non-customer data, including provider rejection, downtime, duplicates, alerting and expiry. Confirm backups and rollback.
- [ ] Review mobile and desktop behaviour, assistive technology checks and performance on private staging. Check canonical links, robots, sitemap, site identity and index settings against the approved production origin.
- [ ] Authorise release explicitly before making the site public.
