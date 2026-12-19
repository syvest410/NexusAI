# Umsetzia — Service Catalogue and Business Model

**Status:** Internal working specification — version 1.0  
**Market:** Germany first  
**Business stage:** Service business first; productisation later  
**Commercial status:** No public prices approved; no paid tools or subscriptions authorised  
**Rule:** A service is sellable only when its scope, dependencies, acceptance checks, handover and support boundaries are clear.

---

## 1. Business definition

Umsetzia designs, implements and supports practical digital systems that help small and medium-sized businesses present their services clearly, handle customer enquiries consistently and reduce repetitive administrative work.

We do not sell “AI” as an outcome. We sell a defined business improvement, implemented with suitable technology and human oversight.

### Positioning statement

**Umsetzia — Digitale Lösungen, die Arbeit einfacher machen.**

Websites, customer-enquiry systems and workflow automation, planned around the way each business actually works.

### Operating principles

1. Understand the business process before proposing technology.
2. Recommend the smallest reliable solution that solves the agreed problem.
3. Prefer customer-owned accounts, domains and subscriptions.
4. Use synthetic data in public demonstrations.
5. Keep a human approval step wherever an automated action could affect a customer, money, legal obligations or important business records.
6. Never promise rankings, lead volumes, revenue increases, time savings or AI accuracy that have not been measured and contractually defined.
7. Document ownership, access, recurring costs, support limits and exit/handover before implementation.
8. Do not accept work outside current competence or available capacity.

---

## 2. Target customer and initial focus

### Primary initial customer profile

Owner-led German small businesses and local service providers that:
- rely on enquiries, calls, bookings or quote requests;
- have a website or need one;
- handle some customer communication or administration manually;
- can identify a practical friction point;
- are willing to provide a decision-maker, content and timely feedback.

### Secondary profiles

Professional services and smaller e-commerce operators may be served where the problem and delivery scope fit an existing package. They are not separate product lines until demand and delivery capability are demonstrated.

### Qualification: good-fit signals

- A clear business owner or decision-maker is involved.
- The problem can be described in observable terms.
- The client can provide content, access and approvals.
- The solution can be delivered using maintainable tools.
- The client accepts the proposed scope, budget range and responsibilities.
- Data protection and security requirements are proportionate and understood.

### Disqualifying or pause signals

- The client expects guaranteed sales, search rankings or revenue.
- The project requires unreviewed handling of sensitive data.
- The client expects unlimited revisions or permanent on-call support.
- Required platform access, content, approvals or ownership are unavailable.
- The work depends on a paid tool or third-party contract the client has not approved.
- The requested system would make consequential decisions without suitable human review.
- The project falls outside our proven technical capability.

---

## 3. Service architecture

The initial catalogue has three core services and one recurring support layer. These are deliberately modular: a client can start with one service and add another only when there is a real need.

### Service A — Website & Digital Presence

**Problem addressed:** A business's online presentation is unclear, outdated, difficult to use on mobile, or does not make the next step obvious.

**Client receives (standard scope):**
- discovery session and agreed website brief;
- sitemap and page/content outline;
- responsive design and implementation for the agreed page count;
- clear service, location/service-area and contact information;
- accessible navigation, headings, labels and basic keyboard usability;
- contact route selected and documented (for example email handoff or a client-owned form service);
- foundational technical SEO: page titles, descriptions, semantic structure, indexability checks and sitemap/robots configuration where appropriate;
- analytics only if separately agreed, configured lawfully and documented;
- cross-device functional QA;
- handover notes, ownership/access list and basic editing guidance.

**Explicit exclusions unless separately scoped:** professional photography, copywriting beyond agreed page content, translation beyond agreed languages, paid advertising, ongoing SEO campaigns, backlink acquisition, ranking guarantees, complex portals, custom e-commerce, legal review, hosting/domain fees and third-party subscriptions.

**Acceptance checks:**
- agreed pages and content are present;
- responsive layouts checked at agreed viewport widths;
- navigation and all agreed links work;
- forms or contact handoffs pass test cases;
- basic accessibility checks completed and known limitations disclosed;
- metadata and indexability configuration checked;
- client receives the agreed assets, access and handover documentation.

**Completion event:** Client approves the agreed acceptance checklist or the documented review/correction process in the contract is completed.

### Service B — Enquiry & Customer-Handling System

**Problem addressed:** Enquiries arrive through several channels, are hard to track, lack key information or do not have a consistent follow-up process.

**Client receives (standard scope):**
- current-state enquiry journey map;
- agreed intake fields and required information;
- a structured enquiry capture method;
- status stages such as New, In review, Waiting for client, Quoted and Closed;
- notification and task/follow-up rules;
- response templates for human review;
- exception and escalation rules;
- test cases using synthetic records;
- a short operating guide and handover session.

**Default operating design:** The system organises and prompts. A person reviews the enquiry and approves customer-facing replies, quotes, rejections and other consequential actions.

**Possible integrations (only after feasibility and approval):** client-owned email, calendar, spreadsheet, CRM or form provider. Each integration requires access, security, privacy, retention and cost review.

**Explicit exclusions unless separately scoped:** guaranteed response times, 24/7 monitoring, automatic quoting, autonomous customer commitments, bulk marketing, importing historical personal data, CRM migration, call recording, WhatsApp/API fees and third-party subscriptions.

**Acceptance checks:**
- test enquiries can be captured with required fields;
- each test record reaches the correct status;
- notification/follow-up rules behave as specified;
- duplicates, missing fields and failures have defined handling;
- permissions and access are documented;
- no live customer message is sent during testing;
- client can operate the workflow using the handover guide.

**Completion event:** Agreed test cases pass in the client's approved environment and the operating owner accepts the handover.

### Service C — Workflow Automation & AI Assistance

**Problem addressed:** Repetitive, rule-based administrative work consumes time or causes avoidable handoffs and errors.

**Client receives (standard scope):**
- process discovery and current/future-state map;
- baseline description of the existing task (frequency, steps, handoffs and known pain points);
- feasibility, risk and data review;
- one narrowly defined workflow automation or AI-assisted process;
- documented trigger, inputs, outputs, permissions and exception path;
- human review step for uncertain or consequential output;
- test plan including normal, missing-data, duplicate and failure cases;
- monitoring/alerting approach proportionate to the system;
- rollback/manual fallback procedure;
- handover and maintenance notes.

**Examples:** turning an approved form submission into a structured internal task; preparing a draft response for review; organising supplied documents into a consistent folder structure; generating a first draft of a routine report from approved inputs.

**Explicit exclusions unless separately scoped:** autonomous legal/medical/financial advice, employment decisions, credit decisions, uncontrolled sending of customer messages, scraping or processing data without a lawful basis, guaranteed AI correctness, high-risk decision automation, unapproved third-party AI processing and any workflow without a workable fallback.

**Acceptance checks:**
- workflow matches the agreed process map;
- test inputs produce expected outputs or a safe exception;
- duplicate/retry behaviour is defined;
- permissions and data flows are documented;
- human approval and fallback work;
- logs/monitoring do not expose unnecessary personal data;
- client can pause or disable the workflow;
- operational owner accepts the handover.

**Completion event:** All agreed test cases pass, exceptions are documented and the client can operate, pause and recover the workflow.

### Service D — Care & Optimisation (recurring)

**Problem addressed:** A delivered website or workflow needs defined maintenance, small improvements and a reliable point of contact.

**Possible monthly scope (select and price explicitly):**
- agreed update and maintenance allowance;
- dependency/security update review;
- backup/restore check where the hosting setup supports it;
- uptime or workflow health review where measurable;
- a defined number of small content or configuration changes;
- monthly summary of work, issues and recommendations;
- scheduled optimisation review.

**Not included by default:** unlimited development, emergency 24/7 support, third-party subscription fees, new features, large redesigns, content production, SEO campaigns or response-time SLAs.

**Service boundaries:** Each plan must specify included hours/tasks, business hours, response target, exclusions, rollover policy, cancellation notice, customer responsibilities and third-party costs. No recurring plan is offered until monitoring, access and support capacity are operational.

---

## 4. Offer ladder and buying path

The customer should be able to start with a small, low-risk engagement and expand only when value is clear.

| Stage | Offer | Purpose | Commercial model |
|---|---|---|---|
| 1 | Digital process / website review | Identify issues and prioritise opportunities | Fixed-fee review or explicitly limited complimentary discovery; decide after effort test |
| 2 | Defined implementation | Deliver one website, enquiry or automation scope | Fixed project fee after discovery and estimation |
| 3 | Connected improvement | Add a second workflow or integration | Separate scoped project/change order |
| 4 | Care & optimisation | Maintain and improve what was delivered | Monthly recurring fee with defined limits |

Do not disguise unpaid consulting as an unlimited audit. Any complimentary review must have a fixed timebox, limited output and no expectation of implementation.

---

## 5. Revenue model

Umsetzia should begin with project revenue and add recurring revenue only where an ongoing responsibility exists.

### Revenue streams
1. Fixed-scope website projects.
2. Fixed-scope enquiry workflow setup.
3. Fixed-scope automation/integration projects.
4. Monthly care and optimisation agreements.
5. Later: licensed software or SaaS subscriptions for validated repeatable workflows.

### Pricing method (internal)

No public prices are approved yet. Price each engagement from:
- expected delivery hours, including discovery, communication, QA, revisions and handover;
- risk/uncertainty allowance;
- direct project costs and payment fees;
- support obligations and warranty/defect correction period;
- desired contribution and capacity;
- applicable VAT/tax treatment, verified before quoting.

Formula for internal floor:
**Project fee excluding VAT = expected delivery hours × internal target contribution per hour + direct costs + risk/rework allowance.**

This is a floor-setting aid, not a market price. Validate willingness to pay and competitor context before publishing price points. Do not treat VAT collected as revenue. Do not absorb third-party monthly fees silently.

### Payment structure (to be decided per contract)
For larger projects, use clearly stated milestones such as deposit, agreed implementation milestone and final handover. The contract must define payment due dates, acceptance, change requests, cancellation and ownership transfer. Do not collect payments until legal/tax setup and contract terms are reviewed.

---

## 6. Standard delivery lifecycle

Every service follows the same controlled lifecycle.

1. **Enquiry and qualification** — capture the problem, decision-maker, timing, budget context and fit; do not promise a solution yet.
2. **Discovery** — understand current process, users, constraints, data, systems and desired outcome.
3. **Solution brief** — document current state, proposed state, deliverables, exclusions, assumptions, dependencies and acceptance tests.
4. **Estimate and risk review** — estimate hours/costs, confirm capability, privacy/security implications and support load.
5. **Proposal and agreement** — send scope, fee, schedule, responsibilities, payment terms and contract documents.
6. **Access and onboarding** — use customer-owned accounts; least-privilege access; record access owner and revoke plan.
7. **Implementation** — work in a controlled environment, version changes and document configuration.
8. **Quality assurance** — run agreed test cases, accessibility/responsive checks, security/privacy checks and failure scenarios.
9. **Client review** — demonstrate the actual workflow and collect consolidated feedback within the agreed revision allowance.
10. **Go-live approval** — explicit written approval; backup/rollback plan; no launch based solely on a preview.
11. **Handover** — transfer assets, access, documentation, training and ownership.
12. **Support/closure** — start only the contracted support scope; revoke temporary access; archive/delete working data per the agreed retention schedule; request feedback only after genuine delivery.

### Change control

Anything outside agreed deliverables, pages, integrations, data sources, revision count or acceptance criteria requires a written change request and revised estimate before work begins.

---

## 7. Standard client deliverable pack

Every completed project should leave the client with:
- final deliverables and source/assets as agreed;
- list of customer-owned and third-party accounts;
- access/role inventory and recovery owner;
- configuration and integration summary;
- data-flow and retention summary where personal data is involved;
- test results and known limitations;
- operating instructions;
- backup, rollback and pause instructions where relevant;
- support scope, contact route and expiry/renewal dates;
- confirmation of outstanding client actions.

---

## 8. Tooling and architecture policy

### Zero-cost preparation phase
- Build and test using the current repository, local tooling and existing preview environment.
- Use synthetic records in demonstrations.
- Keep secrets server-side; never place API keys in browser code or commit them.
- No new paid tools, plans, domains, email services or API credits without explicit approval.
- Avoid binding the business to a vendor before the workflow and data requirements are understood.

### Client production systems
- Prefer customer-owned accounts and billing for hosting, domains, CRM, email, automation and AI services.
- Review provider terms, data location, subprocessors, international transfers, retention, access controls and deletion before connecting personal data.
- Use data minimisation and least privilege.
- Keep human approval for customer-facing or consequential outputs.
- Document vendor costs and operational dependencies in the proposal.

### Productisation gate
A workflow may be considered for SaaS only after:
- it has been delivered repeatedly;
- multiple customers share the same underlying problem;
- the workflow and data model are stable;
- support burden and unit economics are understood;
- security, privacy, tenancy, billing and uptime responsibilities can be met;
- a customer is willing to pay for the product rather than a bespoke service.

---

## 9. Proof and marketing rules

Permitted proof:
- live functional demonstrations, clearly labelled as demonstrations;
- concept projects, clearly labelled as fictional/sample work;
- screenshots of synthetic data;
- documented delivery methods and acceptance criteria;
- genuine customer feedback with permission;
- measured before/after results only where the measurement method and context are recorded.

Not permitted:
- invented testimonials, customer logos, client names or case studies;
- fabricated review scores or outcome percentages;
- guaranteed rankings, leads, revenue or time savings;
- describing a local-only simulation as a connected live system;
- implying a prototype has production security, monitoring or integrations it does not have.

---

## 10. Readiness gates before a service is publicly offered

A service is **Ready to Offer** only when all are true:
- [ ] Scope and exclusions are approved.
- [ ] Delivery procedure is written and repeatable.
- [ ] Reusable templates/components exist.
- [ ] A working demonstration exists and is accurately labelled.
- [ ] Test cases and acceptance criteria pass.
- [ ] Estimate includes communication, QA, handover and rework.
- [ ] Required skills and support capacity are available.
- [ ] Third-party dependencies and recurring costs are known.
- [ ] Privacy/security and data-flow implications are reviewed.
- [ ] Proposal, contract and handover materials cover the service.
- [ ] Public wording makes no unsupported promises.

**Current status:** The catalogue is a working specification, not proof that all three services are production-ready. Each service must pass its own readiness gate before being marketed as available.

---

## 11. Decisions still required

These are intentionally open rather than invented:
- final legal form and business/tax registration;
- final service package boundaries and page/integration limits;
- target contribution/hour and final pricing;
- standard project payment milestones and contract terms;
- exact support hours, response targets and maintenance plans;
- approved hosting, CRM, form and automation providers;
- data processing agreements and retention schedule for each real integration;
- whether to offer fixed-fee discovery or a short complimentary qualification call;
- customer segment priority after the service packages and demos are tested.

**Next build sequence:** convert each service into a reusable implementation kit; build a real enquiry workflow with persistence and controlled integrations only after the backend/data/security design is reviewed; create a service-specific interactive demonstration and a matching German public service page for each ready offer.
