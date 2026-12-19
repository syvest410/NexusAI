# Umsetzia — Enquiry system provider decision

**Status:** No provider selected. Internal decision record only.  
**Last reviewed:** 19 December 2026  
**Spending:** No additional spend approved.  
**Live data:** Not permitted at this stage.

## Current decision

Implement and test provider-neutral ports first. Do not connect a database, identity provider, email service, CRM, analytics or customer website yet. The PostgreSQL adapter is written against an injected pool interface and adds no driver dependency. A Neon Managed Better Auth verifier is now implemented with `jose` EdDSA/JWKS verification and strict issuer/audience/expiry validation. It is tested against locally generated keys and a local JWKS endpoint only; no real Neon Auth project or credentials are connected.

This avoids choosing vendors before the actual client workflow, user count, data categories, retention, support requirements and budget are known.

## Research shortlist — 19 December 2026

The two strongest current candidates for a later isolated technical prototype are **Neon** and **Supabase**. Both publish Frankfurt AWS regions and have a free tier. This is a shortlist for a future synthetic-data test only, not a provider selection or approval to process personal data.

| Criterion | Neon Free | Supabase Free |
|---|---|---|
| Price | $0/month | $0/month |
| Postgres location | AWS Europe (Frankfurt), `aws-eu-central-1`; region fixed at project creation | AWS Central EU (Frankfurt), exact region `eu-central-1`; region fixed at project creation |
| Managed auth | Managed Better Auth included, up to 60,000 MAU/project; users and sessions stored in the project's Postgres | Supabase Auth included, up to 50,000 MAU |
| Database allowance | 1 GB per project; 20 GB aggregate across Free projects | 500 MB per project |
| Compute / activity | 100 CU-hours per project/month; always scale-to-zero after 5 minutes idle | Shared compute; projects may pause after 7 days of low activity |
| Network allowance | 5 GB public egress/project/month | 5 GB egress and 5 GB cached egress |
| Recovery on Free | 6-hour instant-restore history (up to 1 GB of changes), one manual snapshot; scheduled backups not available | Automatic backups and PITR not included; export and keep independent backups |
| Availability/support | No uptime SLA; community support | Community support; no daily backups on Free |
| Contract/data-processing note | Neon terms contract with Databricks, Inc.; DPA is through the Databricks MCSA. Neon terms add Grafana Labs (US) plus the Databricks subprocessor list. Verify exact DPA acceptance and all subprocessors before use. | DPA available. Primary Postgres, Auth and Storage can be pinned to a specific EU region. Account/billing, global support access, telemetry/logs/metadata and CDN use can create other processing locations or transfers. |
| Free-plan suitability | Synthetic prototype and adapter testing only; not a production enquiry store | Synthetic prototype and adapter testing only; not a production enquiry store |

### Neon — preferred technical prototype candidate, not approved

Why it is worth testing first:
- Frankfurt Postgres and Managed Better Auth are both listed as available in `aws-eu-central-1`.
- Managed Better Auth stores users and sessions in the project's Postgres database and is available on Free within its MAU allowance.
- Its PostgreSQL shape maps naturally to the new repository and membership interfaces.

Risks and gates:
- The Free plan is explicitly for prototypes/small teams: 1 GB Postgres/project, 100 CU-hours/project/month, 5 GB egress, six-hour restore history, one manual snapshot, scale-to-zero after five minutes, community support and no uptime SLA.
- Scheduled automated backups are not available on Free. The single manual snapshot and short instant-restore window are not a sufficient backup strategy for customer enquiries.
- The current Neon plan comparison says its formal compliance/security feature bundle is not available on Free. The existence of a DPA and Frankfurt region does not establish that the Free plan is suitable for the intended client-data processing.
- The contracting entity is Databricks, Inc. under the Neon Product Specific Schedule and Databricks MCSA. The schedule identifies Grafana Labs in the United States as an additional subprocessor plus all listed Databricks subprocessors. Review the current list and transfer terms.
- The server-side adapter now verifies signed Managed Better Auth EdDSA JWTs against the configured JWKS URL, with exact issuer/audience, expiry and subject requirements. The actual Neon Auth URL, JWKS, signing-key rotation and browser token flow still need an isolated real-project test. The browser obtains `data.session.token` using `authClient.getSession()` and the API receives it as a Bearer token; cross-origin cookie behaviour must be tested on the intended domain. The adapter does not introspect a logged-out/revoked session; a minted JWT may remain usable until its documented 15-minute expiry. DB membership revocation is immediate on each API request.
- Neon project region is fixed at creation; migration to another project is required to change region.

### Supabase — alternative candidate

Why it is worth retaining:
- Postgres, Auth and Storage can be hosted in the exact Frankfurt region `eu-central-1`.
- A DPA is available and the provider's GDPR guide explains the shared-responsibility model.
- It provides a familiar integrated Postgres/Auth offering with a slightly smaller database allowance than Neon Free.

Risks and gates:
- The Free plan is 500 MB database, 50,000 MAU, 5 GB egress, community support and a maximum of two active projects.
- Free projects can pause after seven days of low activity. The current Free plan does not include automatic backups; the owner must arrange and test regular exports/backups.
- Supabase states that primary Postgres, Auth and Storage are hosted in the selected region, but account/billing systems, globally distributed support, telemetry/logs/metadata and CDN delivery can involve processing outside that region. Review the DPA and transfer FAQ, not just the project region.
- The first Pro tier is currently advertised from $25/month and includes daily backups retained for seven days, but no paid tier or usage has been approved.
- A Frankfurt project region cannot be changed in place; changing region requires migration to a new project.

### Preliminary disposition

1. **For a future synthetic integration test:** Neon is the first technical candidate because Frankfurt Postgres and Managed Better Auth are available together, and the 1 GB free database allowance is larger. This is only a provisional technical preference.
2. **Alternative:** Supabase remains a credible option if its Auth workflow, project controls or operational fit prove better in a concrete test.
3. **For client enquiries or production:** neither Free plan is approved. The backup, availability, contractual, support, compliance and incident-response gaps must be assessed against the actual project and customer obligations. A later paid plan could be required and would need explicit owner approval.
4. **No account/project has been created and no provider API, database or Neon Auth SDK has been connected.** The server-side verifier is a local implementation using the standard `jose` library and synthetic test keys; it is not proof of connection to Neon Auth. No spending or real-data processing is authorized by this research.

## Candidate evaluation requirements

| Area | Mandatory evidence before selection |
|---|---|
| PostgreSQL hosting | Contract/DPA, named processing locations, subprocessors, transfer mechanism if relevant, encryption, backup/PITR, restore process, network access controls, retention and deletion behaviour, incident notification, export/exit path, cost at expected usage |
| Identity/session provider | DPA and subprocessors, issuer/audience model, verified session/JWKS handling, MFA for owners, session expiry/revocation, account recovery, tenant-membership separation, account export/deletion and practical lockout recovery |
| API/hosting | DPA, deployment and log locations, secret handling, access model, network path to DB, backups where relevant, build/deploy access control and rollback |
| Rate limiting | Shared/atomic behaviour across instances, privacy-minimising identifiers, retention, EU/transfer assessment and fail-closed behaviour |
| Email/notifications (later) | Separate client-owned sender/domain strategy, DPA, region/subprocessors, deliverability and abuse handling, bounce/suppression, idempotency, human approval and no accidental auto-reply |

## Selection method

For each candidate, record:

1. Legal contracting entity and governing terms.
2. DPA availability and current subprocessor list.
3. Primary data region, backup region, support access locations and any transfer mechanism.
4. Authentication, MFA, session and role capabilities.
5. Database RLS support and ability to run the migration on a non-superuser runtime role.
6. Encryption, backups, restore evidence, deletion/retention and audit exports.
7. Usage-based cost for a synthetic pilot and credible growth scenario, plus egress/overage fees.
8. Exit path: complete export, schema portability, account deletion and credential rotation.
9. Operational complexity for founder-led support and a client-owned environment.
10. A reasoned fit score, open questions and a documented approval.

Do not treat an advertised EU region as proof that all data, backups, metadata or support access remain in the EU. Verify the actual service configuration and contracts.

## Current technical baseline

- PostgreSQL schema/migration: `server/enquiries/migrations/001_initial_enquiry_schema.sql`.
- Runtime repository and membership lookup: `server/enquiries/postgres.ts`.
- Verified identity/membership composition: `server/enquiries/auth.ts`.
- Framework composition: `server/enquiries/production.ts`.
- No database URL, pool, driver, auth SDK, service credentials or customer data is configured.

## Neon Auth implementation notes

- `server/enquiries/neon-auth.ts` implements the `SessionVerifier` contract using the current Neon Managed Better Auth JWT/JWKS specification.
- `server/enquiries/production.ts` includes `createNeonPostgresEnquiryApi` to compose that verifier with PostgreSQL-backed membership resolution.
- `jose` 6.3.1 is pinned as a runtime dependency; `@electric-sql/pglite` remains a dev-only dependency.
- Tests use locally generated Ed25519 keys and a local HTTP JWKS fixture. No real Neon token or hosted endpoint has been contacted.
- Token `role` and organization claims are ignored. Umsetzia role and tenant come from active membership rows. JWTs are short-lived (15 minutes per Neon documentation); individual logout is not introspected by this adapter.

## Provider source register

Official vendor documentation checked on 19 December 2026:

- Neon plans, quotas, restore and backup features: https://neon.com/docs/introduction/plans
- Neon AWS regions and Managed Better Auth availability: https://neon.com/docs/introduction/regions
- Neon Better Auth migration and React SPA configuration: https://neon.com/docs/auth/migrate/from-legacy-auth
- Neon Product Specific Schedule, contracting entity and subprocessors: https://neon.com/platform-terms
- Databricks subprocessor list: https://www.databricks.com/legal/databricks-subprocessors
- Supabase pricing, free limits and Pro backup tier: https://supabase.com/pricing
- Supabase free-project pausing: https://supabase.com/docs/guides/platform/free-project-pausing
- Supabase GDPR shared-responsibility and DPA: https://supabase.com/docs/guides/security/gdpr-compliance
- Supabase region list and fixed region selection: https://supabase.com/docs/guides/platform/regions
- Supabase data residency and international transfer FAQ: https://supabase.com/legal/privacy-resources/data-residency-and-transfers-faq

Vendor pages and terms can change. Re-check the actual terms, DPA, subprocessors, project region and plan immediately before any account/project provisioning or data processing.

## Approval gates

A provider cannot be connected until all are true:

- [ ] A real pilot use case and its data flow are defined.
- [ ] Data categories, purpose, legal roles, retention and deletion are decided.
- [ ] Provider contract/DPA, processors, regions, transfer and incident terms are reviewed.
- [ ] Costs are understood and specifically approved by the owner.
- [ ] Security setup is documented: app role separate from migration owner, secret storage, network restrictions, backups, rotation and restore.
- [ ] A disposable test environment is available and the PostgreSQL integration plan passes.
- [ ] Auth provider is selected separately from the DB and its MFA/session implementation is tested.
- [ ] API runtime, logs and deployment regions are assessed alongside the DB/Auth region.
- [ ] No production route is exposed until security and privacy gates are signed off.

This is an internal technology decision record, not legal advice or an approval to process personal data.