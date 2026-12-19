# Umsetzia — Internal build assets

These documents support the zero-cost preparation phase. They are internal working materials, not public promises, approved prices, contracts, or legal advice.

## Operating system
- [Accessibility and functional QA](ACCESSIBILITY-FUNCTIONAL-QA.md) — Chromium/Playwright production-build route and interaction matrix, axe-core results, fixes, and remaining manual checks.
- [Dependency and security review](DEPENDENCY-SECURITY-REVIEW.md) — full npm lockfile audit, registry signature/attestation checks, install-script review, and remaining security limits.
- [Launch readiness status](LAUNCH-READINESS-STATUS.md) — current completion, blockers, and approval gates.
- [Website delivery kit](WEBSITE-DELIVERY-KIT.md) — repeatable website project sequence, content rules, technical baseline, acceptance checks and handover pack.
- [Configurable client website starter](CLIENT-WEBSITE-STARTER.md) — typed React configuration, reusable site sections, demo route and release gates.
- [Client website starter test plan](CLIENT-WEBSITE-STARTER-TEST-PLAN.md) — clean build and local browser evidence plus remaining QA.
- [Enquiry system architecture](ENQUIRY-SYSTEM-TECHNICAL-ARCHITECTURE.md) — tenant isolation, roles, adapters, data model, API, security, GDPR operations and go-live gates.
- [Enquiry provider decision](ENQUIRY-PROVIDER-DECISION.md) — provider screening criteria and explicit no-provider/no-spend decision.
- [PostgreSQL integration test plan](ENQUIRY-POSTGRESQL-INTEGRATION-TEST-PLAN.md) — local PGlite/PostgreSQL engine tests and the remaining hosted-provider migration, RLS and cross-tenant checks.
- Enquiry backend source: `../server/enquiries/` — Neon Managed Better Auth EdDSA/JWKS verifier, session/membership ports, PostgreSQL repository, migration, composition root and synthetic repository.
- Security and SQL integration tests: `npm test` — synthetic role/auth/membership cases, fake-pool transaction tests and PGlite/PostgreSQL migration, RLS, cross-tenant and rollback tests.
- [Offer package envelopes](OFFER-PACKAGE-ENVELOPES.md) — bounded internal package definitions and cost-based quote method.
- [Automation demo test plan](AUTOMATION-DEMO-TEST-PLAN.md) — manual checks for synthetic processing, human approval, failure, retry and manual fallback.
- [Enquiry demo test plan](ENQUIRY-DEMO-TEST-PLAN.md) — test cases and explicit limits for the synthetic enquiry pipeline.
- [Client website content brief](../templates/website-starter/CLIENT-CONTENT-BRIEF.md) — reusable content and asset collection template.
- [Service readiness matrix](SERVICE-READINESS-MATRIX.md) — current state and gates for each service before it can be offered.
- [Automation delivery runbook](AUTOMATION-DELIVERY-RUNBOOK.md) — scoped implementation, privacy/security review, testing, human approval and rollback.
- [Service catalogue and business model](SERVICE-CATALOGUE-AND-BUSINESS-MODEL.md) — defined offers, deliverables, exclusions, revenue model, delivery lifecycle and readiness gates.
- [Operating playbook](UMSETZIA-OPERATING-PLAYBOOK.md) — business model, hybrid delivery, weekly rhythm, spending gate.
- [Project estimation worksheet](PROJECT-ESTIMATION-WORKSHEET.md) — delivery hours, direct costs, contribution, capacity and risk.
- [Germany launch and administration checklist](GERMANY-LAUNCH-COMPLIANCE-CHECKLIST.md) — registration, tax, e-invoicing, website disclosures, privacy, and contracts.

## Sales and discovery
- [Customer discovery guide](CUSTOMER-DISCOVERY-GUIDE.md) — interview process and evidence capture.
- [30-day customer validation plan](30-DAY-CUSTOMER-VALIDATION.md) — focused segment test, conversation targets, and decision criteria.
- [Initial offers and pricing test](OFFER-AND-PRICING-TEST.md) — bounded service hypotheses and an effort-based pricing method.
- [German outreach scripts](OUTREACH-MESSAGES-DE.md) — warm introductions, permission-based openers, follow-ups, and pilot proposal.
- [Sales pipeline CSV](SALES-PIPELINE-TEMPLATE.csv) — blank, minimal lead-tracking structure; apply retention and contact rules before live use.
- [Website and enquiry audit](WEBSITE-ENQUIRY-AUDIT-CHECKLIST.md) — repeatable preliminary review.

## Delivery
- [Project brief template](PROJECT-BRIEF-TEMPLATE.md) — scope, dependencies, data and acceptance.
- [Proposal template](PROPOSAL-TEMPLATE.md) — structured, non-binding proposal draft.
- [Delivery QA and handover](DELIVERY-QA-HANDOVER-CHECKLIST.md) — functional, technical, security and handover gates.
- [Enquiry handling workflow](ENQUIRY-HANDLING-WORKFLOW.md) — human-reviewed lead process with synthetic test cases.

## Demonstration
- Workflow automation demo route: `/#/demo/automation` — synthetic processing, human approval and failure/fallback simulation.
- Configurable website starter preview: `/#/demo/website-starter` — a typed configuration rendered by a reusable React template.
- Website demo route in the application: `/#/demo/handwerk`.
- Interactive enquiry workflow demo: `/#/demo/anfragen`.
- Demo business name and content are fictional. Do not present it as a customer project or case study.

## Operating rules
1. No paid purchases or subscriptions without explicit approval.
2. Use synthetic data for demos.
3. Do not process real client personal/confidential data in unreviewed tools.
4. Keep legal, tax, pricing, and contract content in draft until checked.
5. Do not merge to production or launch publicly until the owner approves and all gates are satisfied.
