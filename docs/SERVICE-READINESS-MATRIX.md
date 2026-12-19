# Umsetzia — Service Readiness Matrix

**Purpose:** Prevent marketing or selling a service before the business can deliver it reliably.  
**Status:** Initial baseline for internal use; update after each build and test.

## Status definitions

- **Not started:** no implementation kit or validated demonstration.
- **In build:** work exists but one or more readiness gates remain open.
- **Demo-ready:** synthetic demonstration works; production delivery is not yet validated.
- **Pilot-ready:** internal process, test plan, contract scope and rollback are ready for a tightly bounded pilot, subject to legal/business prerequisites.
- **Ready to offer:** all service gates pass and capacity, pricing, contracts, data handling and handover are approved.

## Current baseline

| Capability | Existing evidence | Remaining work | Status |
|---|---|---|---|
| Website implementation | Fictional handcraft website demo; typed `ClientSiteConfig`, reusable `ClientSiteTemplate`, sample config and noindex preview route; clean TypeScript/Vite build and local Chromium route render passed | Complete mobile/accessibility matrix for new route; test alternate themes/config edge cases; confirm per-client release, hosting and handover | In build |
| Website & enquiry audit | Audit checklist and service specification | Add scoring rubric, sample output and timebox; validate effort | In build |
| Enquiry handling | Synthetic dashboard plus provider-neutral application/HTTP layer, role matrix, tenant-scoped repository contract, support access constraints and 43 passing tests, including 10 PGlite/PostgreSQL 19.0 migration/RLS tests and 8 Neon EdDSA/JWKS auth tests with synthetic keys/data | Select/approve hosted provider; repeat tests against hosted PostgreSQL; test Neon JWKS against an approved real Auth project; resolve token logout/revocation, configure production rate limiter; mount reviewed route; complete retention/export/deletion, notifications and independent security review | In build |
| Workflow automation | Interactive workflow simulator with synthetic input, human approval, error state, retry and manual fallback | Validate all demo interactions and add automated/manual evidence; select no vendor until client need is known; design production architecture only after requirements and privacy review | In build |
| AI-assisted workflow | Server-side strategy generator exists for the website's own planning feature | Define a separate client delivery pattern, provider/data review, evaluation set, monitoring and human approval | In build |
| Care & optimisation | Service concept only | Define operating hours, tools, backup/monitoring capability, response targets, limits and economics | Not started |
| Sales/proposal | Proposal and estimation templates | Align templates to approved service packages, pricing and final legal review | In build |
| Client onboarding/handover | Project brief, QA and handover checklist | Create account/access inventory, secure transfer process and client training checklist | In build |

## New architecture artefacts

- `CLIENT-WEBSITE-STARTER.md` describes the configuration contract and deployment steps. `CLIENT-WEBSITE-STARTER-TEST-PLAN.md` records the successful clean build and local route render; mobile/axe/keyboard and hosted checks remain open.
- `ENQUIRY-SYSTEM-TECHNICAL-ARCHITECTURE.md` now includes a Neon Managed Better Auth EdDSA/JWKS verifier, server-side membership resolver, PostgreSQL adapter, FORCE-RLS migration and a Neon/Postgres composition root. Unit tests plus 10 PGlite/PostgreSQL-engine integration tests and 8 synthetic Neon JWT/JWKS tests pass. No Neon project or hosted DB is connected; JWT logout/revocation and hosted pool behaviour remain unverified, and the API remains unmounted.
- `OFFER-PACKAGE-ENVELOPES.md` defines internal bounded scopes and quote inputs; no public price list or purchasable package is approved.

## Universal service gate

A service cannot be marked Ready to Offer until:
- [ ] Problem and intended customer are defined.
- [ ] Scope, exclusions, assumptions and change control are documented.
- [ ] Reusable implementation kit exists.
- [ ] Demonstration is functional and accurately labelled.
- [ ] End-to-end test cases pass.
- [ ] Failure and manual fallback are tested.
- [ ] Security, privacy and provider dependencies are reviewed.
- [ ] Pricing covers actual time, risk, direct costs and support.
- [ ] Proposal, agreement and payment terms are approved.
- [ ] Client handover and support ownership are defined.
- [ ] Delivery capacity and competence are confirmed.
- [ ] Public wording avoids unsupported claims.

## Evidence to record per service

For each build, store:
- Git commit or release identifier;
- test date, environment and test cases;
- screenshots or walkthrough;
- known limitations;
- estimated versus actual hours;
- third-party dependencies and costs;
- review owner and next review date.

## Current business-level blockers

- Legal form, registration, tax and VAT setup are not final.
- Legal pages and contract templates remain drafts.
- No domain purchase or trademark clearance.
- No approved production CRM/form/automation vendor.
- No real client project or testimonial.
- Hosted preview smoke test and remaining manual accessibility checks are outstanding.

Passing a technical service gate does not override these business-level launch blockers.
