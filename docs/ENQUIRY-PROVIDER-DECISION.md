# Umsetzia — Enquiry system provider decision

**Status:** No provider selected. Internal decision record only.  
**Date:** 19 December 2026  
**Spending:** No additional spend approved.  
**Live data:** Not permitted at this stage.

## Current decision

Implement and test provider-neutral ports first. Do not connect a database, identity provider, email service, CRM, analytics or customer website yet. The PostgreSQL adapter is written against an injected pool interface and adds no driver dependency. The session interface requires a provider-verification adapter but contains no token parser or cryptographic implementation.

This avoids choosing vendors before the actual client workflow, user count, data categories, retention, support requirements and budget are known.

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

## Approval gates

A provider cannot be connected until all are true:

- [ ] A real pilot use case and its data flow are defined.
- [ ] Data categories, purpose, legal roles, retention and deletion are decided.
- [ ] Provider contract/DPA, processors, regions, transfer and incident terms are reviewed.
- [ ] Costs are understood and specifically approved by the owner.
- [ ] Security setup is documented: app role separate from migration owner, secret storage, network restrictions, backups, rotation and restore.
- [ ] A disposable test environment is available and the PostgreSQL integration plan passes.
- [ ] Auth provider is selected separately from the DB and its MFA/session implementation is tested.
- [ ] No production route is exposed until security and privacy gates are signed off.

This is an internal technology decision record, not legal advice or an approval to process personal data.
