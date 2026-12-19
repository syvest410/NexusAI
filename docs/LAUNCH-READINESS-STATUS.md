# Umsetzia — Launch Readiness Status

**Last updated:** 19 December 2026  
**Working branch:** `feature/umsetzia-operating-system`  
**Pull request:** https://github.com/syvest410/NexusAI/pull/4  
**Production status:** Unchanged. No merge or public launch has been authorized.  
**Spending status:** €0 additional spend authorized.

## Completed in the repository

- [x] Created a reusable website delivery kit and client content/asset brief covering discovery, content, implementation, QA, release and handover.
- [x] Added the client website starter test plan with clean build and local Chromium evidence; remaining route-specific accessibility/mobile tests are explicitly listed.
- [x] Added a typed, configuration-driven React website starter with reusable sections and a clearly marked, noindex fictional preview route.
- [x] Added a provider-neutral production enquiry architecture covering tenant isolation, RBAC, data model, APIs, security, GDPR operations, retention and go-live blockers.
- [x] Implemented the provider-neutral enquiry application/HTTP boundary, tenant-scoped repository contract, status transition controls and record-bound short-lived support grant; API is not mounted and no live persistence/auth provider is connected.
- [x] Added provider-neutral session-verifier/membership composition and issuer-scoped identity keys; roles and tenant selection are resolved from active DB membership, not browser claims.
- [x] Added PostgreSQL repository and transactional audit writes, transaction-local user/tenant context, atomic status transitions and an initial FORCE RLS schema/policy migration. The migration is executed in local PGlite integration tests; no hosted database/provider or production driver is selected.
- [x] Added API composition root for the future auth, PostgreSQL pool, and rate-limiter adapters; no route is mounted and no secrets are read.
- [x] Implemented Neon Managed Better Auth EdDSA/JWKS verification in `server/enquiries/neon-auth.ts`, with issuer/audience/expiry/subject checks, bounded JWKS caching, fail-closed invalid tokens and explicit infrastructure-outage handling.
- [x] Added Neon/Postgres composition helper; database membership still resolves tenant and role on every request. Token role/org claims are not trusted.
- [x] Added eight auth-provider tests covering JWT signature, algorithm, issuer, audience, timestamps, banned users, JWKS cache/outage, URL validation and membership composition; no Neon project or real token used.
- [x] Expanded regression coverage to 43 passing security/integration tests covering auth, membership, fake-pool transactions/rollback, migration policy assertions and the existing application/HTTP security rules.
- [x] Researched current official Neon and Supabase free-tier limits, Frankfurt region support, managed-auth options, backup/restore constraints, DPAs and subprocessors. Added a shortlist and approval gates in `ENQUIRY-PROVIDER-DECISION.md`; **no provider is selected, no account/project is created, and no client data is approved**.
- [x] Added internal bounded offer envelopes for website, enquiry workflow, automation and maintenance; prices remain unapproved and quote calculations remain effort/cost based.
- [x] Added a dedicated workflow automation demo with synthetic inputs, human approval, a simulated connection failure, retry and manual handoff; added a route and links from the services page.
- [x] Expanded the enquiry workflow demo with search, status filtering, local-only sample record creation and CSV export; retained explicit synthetic-data/no-persistence/no-external-action disclosures.
- [x] Added a dedicated enquiry-demo test plan and updated the service readiness matrix.

- [x] Added an internal service catalogue/business model with concrete scope, deliverables, exclusions, acceptance criteria, revenue model and delivery lifecycle.
- [x] Added a per-service readiness matrix and a safe automation delivery runbook covering human approval, privacy/security review, testing, rollback and handover.
- [x] Updated the German services page to describe bounded deliverables, a four-step delivery lifecycle and ongoing care with explicit limits; removed the standalone SEO product framing.
- [x] Added an animated, perspective-styled workflow map to the live website/enquiry/automation showcase; reduced-motion support is included.

- [x] Created the first structured service catalogue and business-model specification, including deliverables, exclusions, acceptance criteria, revenue model, delivery lifecycle, proof rules and per-service readiness gates. This is an internal specification; it does not claim that every service is production-ready.

- [x] German-first customer journey exists on the feature branch.
- [x] Contact and introductory-call email handoff were tested and confirmed by the owner on the earlier German preview.
- [x] Fictional local-trades website demo added at `/#/demo/handwerk`.
- [x] Interactive synthetic enquiry workflow added at `/#/demo/anfragen`.
- [x] Internal operating playbook created for hybrid founder-led delivery and full-time capacity.
- [x] Customer discovery guide and website/enquiry audit checklist created.
- [x] Project brief, proposal, QA/handover, estimation, and enquiry workflow templates created.
- [x] Blank sales pipeline CSV template created.
- [x] Germany launch/admin readiness checklist created.
- [x] Vercel build command configured to run `npm run lint` before `npm run build`.
- [x] Removed the external Google Fonts request; the site now uses a system font stack, reducing third-party browser requests.
- [x] Updated the privacy-notice draft so its font description matches the implementation.
- [x] Latest previously recorded preview deployment at commit `c3aba9c5b001c0824cae833531053e893bc76e8a` reached READY; TypeScript check and Vite build completed successfully (1,733 modules transformed).
- [x] At commit `ec9af597e8e62cadc237c2374f4de42841d74c4b`, TypeScript check completed and Vite built successfully (1,731 modules); deployment reached READY.

## In progress / verification

- [x] Latest deployment containing both interactive demos and launch documents reached READY at commit `59ceea6efd5a6695aae4a711768c813f5ab19dff`.
- [x] Production-build Chromium browser QA completed across all nine routes at 320px, 390px, 768px and 1440px widths; no horizontal overflow, axe-core WCAG 2.1 A/AA findings, console errors or page exceptions remained.
- [x] Interactive checks completed for desktop/mobile navigation, calculator, live simulator, synthetic enquiry workflow, copy/email handoff, call-request disclosure and required-field validation.
- [x] Full lockfile `npm audit` and production-only audit completed with zero known vulnerabilities; 125 registry signatures and 45 attestations verified. Full report in `DEPENDENCY-SECURITY-REVIEW.md`.
- [x] Reviewed `esbuild` and `protobufjs` install scripts without executing or approving them; no package permissions changed.
- [x] Source-level accessibility fixes added: skip link, visible keyboard focus, mobile menu semantics, form labels, and strategy progress/error announcements.
- [x] `VITE_CONTACT_EMAIL` configured for the PR #4 Preview branch only; Production remains unchanged.
- [x] Clean ephemeral checkout, `npm ci`, `npm run lint` and `npm run build` passed for the new starter (Vite transformed 1,737 modules).
- [x] Local Chromium loaded `/#/demo/website-starter`; expected configuration sections, fictional-data disclosures and no-contact-submission behaviour were verified; full-page desktop visual review completed.
- [x] Latest PR branch commit `01ec33d211e0e5bff490ce6ce7d065270e08287c` had a Vercel Preview deployment reach READY (`dpl_9hJFFJSzEwJumJGJKPUrX4p4m7oX`).
- [ ] Complete mobile/axe/keyboard checks for the new route and smoke-test the hosted deployment; the prior test box could access only the local production preview.
- [x] Enquiry security regression suite passes (43 tests); `npm test` runs the suite and `npm run build` runs it before Vite compilation. Ten additional integration tests apply the migration and exercise RLS and the PostgreSQL adapters against an embedded PostgreSQL 19.0 engine (PGlite) with synthetic data. This is not a managed-provider test and does not cover multi-connection pool concurrency.
- [ ] Refresh Preview deployment for the latest enquiry-security commits. The Vercel deployment API reached its free daily quota (>100 deployments); the CLI fallback is not installed in the isolated QA box. Local security tests, type-check and production build pass; no production deployment was attempted.
- [ ] Repeat smoke tests on the hosted Vercel preview after authenticated access is available; Deployment Protection prevented this test box from opening the protected deployment.
- [ ] Complete manual keyboard-only, screen-reader, 200% zoom/reflow, physical-device and browser-specific mail-client checks.
- [ ] Complete final visual review and confirm the latest PR diff is clean and ready for owner review.

- [ ] Repeat the SQL migration and cross-tenant/role-matrix integration plan against an isolated hosted PostgreSQL instance after provider approval; local PGlite/PostgreSQL-engine tests now pass, but hosted-provider role, networking and backup/restore behaviour remain unverified.
- [ ] Provision an approved isolated Neon Auth project and validate its real JWKS/signing-key rotation/browser token flow against the adapter; test the 15-minute JWT logout/revocation limitation and MFA/session policy. No real Neon Auth project or SDK is connected.
- [ ] Select a PostgreSQL host/region after DPA, subprocessor, transfer, backup, access and cost review; no database resource or credentials were created.

## Not started / intentionally gated

- [ ] Domain registration. Owner reports `umsetzia.de` appears available, but it has not been purchased or connected.
- [ ] Trademark clearance in DPMA, EUIPO/TMview, and WIPO. Not established.
- [ ] Final legal identity, legal form, and business activity classification.
- [ ] Gewerbe / freelance registration decision and required filing.
- [ ] ELSTER tax registration and VAT/Kleinunternehmer decision.
- [ ] Final Impressum, privacy notice, terms, consumer withdrawal and contract review.
- [ ] Final pricing and margin validation based on actual delivery estimates and market evidence.
- [ ] Customer discovery interviews and validation of the first narrow offer.
- [ ] Real customer project, case study, or testimonial. None should be claimed yet.
- [ ] Domain email, payment collection, production DNS, and public launch.

## Launch blockers

The following must be resolved before accepting paid work or publicly launching:
1. Confirm legal form and trade/freelance classification with the competent authority or qualified adviser.
2. Complete required registration and tax setup at the correct time.
3. Approve final website provider information and privacy/legal content based on real data flows.
4. Finalize scope, customer contract, pricing, VAT treatment, and consumer/B2B rules.
5. Complete trademark/domain screening and decide whether to register the domain.
6. Re-verify all website routes and both demos on the hosted preview, and complete the remaining manual accessibility checks.
7. Obtain explicit owner approval for merge, production deployment, purchases, and launch.

## Operating decision

Continue building and testing with existing tools only. Do not spend money, register a domain, change DNS, merge PRs, or change production until the owner explicitly approves the specific action.
