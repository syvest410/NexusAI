# Umsetzia Operating Playbook — Zero-Cost Build

**Version:** 0.1  
**Status:** Internal working document — not a public offer, legal document, or authorization to trade.  
**Market:** Germany first  
**Operating model:** Hybrid founder-led delivery with automation and reusable assets  
**Capacity assumption:** Full-time, approximately 6–8 focused hours per working day  
**Spending rule:** No paid domain, software, advertising, subscriptions, contractors, registration fees, or other purchases until the pre-investment gates are reviewed and the owner explicitly approves spending.

## 1. Operating principle

Build the business system before buying infrastructure. Use the existing GitHub repository, Vercel preview deployments, and Gmail. Prefer free tiers and local tools; do not enter payment details or start trials that auto-renew. Do not collect real prospect or client personal data in test systems. Use synthetic data for demonstrations.

The website and this playbook are preparation assets. They do not mean the business is legally ready to accept paid work. Keep public launch and paid delivery gated until legal, tax, privacy, security, and operational checks are completed.

## 2. Business model

Umsetzia is a small-business digital implementation partner. It diagnoses a practical business bottleneck, scopes the smallest useful intervention, implements it, tests it, documents it, and hands it over with optional support.

### Positioning draft

**German:** „Wir helfen kleinen Unternehmen, online professioneller aufzutreten, Anfragen zuverlässig zu bearbeiten und wiederkehrende Abläufe sinnvoll zu vereinfachen — Schritt für Schritt und ohne unnötige Software.“

**English working translation:** We help small businesses improve their online presence, handle enquiries reliably, and simplify repetitive workflows — step by step, without unnecessary software.

### Customer segments to validate

1. **Local service businesses:** trades, repair, cleaning, beauty/wellness, home and property services. Likely problems: outdated or missing website, unclear service area, missed enquiries, manual follow-up.
2. **Professional services:** consultants, independent specialists, small agencies and practices. Likely problems: explaining expertise, qualifying enquiries, appointment preparation, document-heavy admin.
3. **E-commerce:** small online shops. Likely problems: repetitive customer questions, product/content workflows, order-status communications, reporting.

Do not assume these problems are present in every business. Discovery must verify the problem, frequency, impact, current tools, and willingness to pay.

### Initial focus

Run discovery across all three segments, but use **local service businesses as the first delivery-design reference segment**. This gives the team a narrow test case for website, local visibility, and enquiry-flow work without permanently excluding the other segments. Reassess after evidence from conversations and sample audits.

## 3. Service architecture

Sell outcomes and defined deliverables, not a vague list of technologies. These are working service lines; scope and prices remain unapproved until delivery tests and cost calculations are complete.

### A. Website and enquiry foundation

Potential deliverables:
- Page and navigation plan based on the customer's services and audience.
- Responsive website implementation using an agreed platform.
- Clear service, location, trust, and contact information.
- Accessible enquiry journey and tested handoff.
- Basic technical SEO, page titles, metadata, sitemap/robots review, and performance checks.
- Handover notes and a short owner walkthrough.

Out of scope unless separately agreed:
- Guaranteed rankings, leads, revenue, or conversion rates.
- Copywriting claims not substantiated by the client.
- Complex e-commerce, custom integrations, or ongoing content production.
- Hosting, domains, paid plugins, stock assets, and third-party fees paid by Umsetzia.

### B. Enquiry handling and follow-up

Potential deliverables:
- Map channels and current steps from first enquiry to response.
- Define a simple status model and ownership.
- Set up a lightweight lead register or CRM using a customer-approved tool.
- Create response and follow-up templates.
- Configure notifications or reminders where permitted and technically appropriate.
- Test edge cases and document the process.

Out of scope unless separately agreed:
- Bulk unsolicited messaging or purchased contact lists.
- Legal advice on marketing consent or retention.
- Storing sensitive data in unapproved tools.
- Guaranteed response or sales outcomes.

### C. Workflow automation and AI assistance

Potential deliverables:
- Process map and baseline time estimate.
- Identify repetitive, low-risk steps suitable for automation.
- Build a small pilot with human review and a manual fallback.
- Test normal, failure, duplicate, and exception cases.
- Document data flow, permissions, monitoring, and rollback.
- Train the client and hand over ownership.

Safety boundaries:
- Never automate a high-impact decision about a person without a separately assessed lawful and human-governed design.
- Keep human approval for external messages, payments, legal/financial decisions, and consequential customer actions.
- Do not send client personal, confidential, or special-category data to AI services until the provider, contract, lawful basis, retention, transfer, and security requirements have been checked.
- No production credentials in source code, prompts, screenshots, or this repository.

### D. Search visibility foundations

Potential deliverables:
- Service and location page map.
- Basic on-page structure and internal links.
- Google Business Profile readiness checklist (client remains account owner).
- Technical indexing and metadata review.
- Measurement plan using approved analytics, if any.

Out of scope:
- Ranking guarantees, fake reviews, link schemes, or fabricated local presence.
- Ongoing SEO retainers until capacity, measurement, and reporting are validated.

## 4. Hybrid delivery model

The founder owns discovery, solution design, client communication, quality assurance, and final approval. Reusable templates and automations reduce repetitive work; they do not replace review.

### Work split

**Founder-led**
- Discovery and qualification.
- Scope, estimates, proposals, and change control.
- Architecture and risk decisions.
- Client-facing communication.
- Final QA, acceptance, and handover.

**System-assisted**
- Intake summaries from non-sensitive data.
- Reusable page structures and content checklists.
- Repeatable testing and QA checklists.
- Drafting of reports and documentation.
- Reminders, status tracking, and internal task routing.

**Deferred**
- Contractors, until repeatable demand and cash flow justify them.
- Paid SaaS subscriptions, until a specific client requirement and margin calculation justify them.
- Fully autonomous customer-facing AI agents, until risk and monitoring controls are proven.

## 5. Standard project lifecycle

1. **Enquiry:** record only the minimum information needed; acknowledge manually.
2. **Qualification:** check fit, urgency, decision-maker, budget range, current tools, and access constraints.
3. **Discovery:** understand the current process and desired outcome; do not promise savings or results.
4. **Audit:** capture current state, bottleneck, baseline, risks, and dependencies.
5. **Scope:** define deliverables, exclusions, assumptions, client responsibilities, acceptance criteria, timeline, price, taxes, and third-party costs.
6. **Agreement:** no work begins until the appropriate contract, required consumer information/withdrawal handling where relevant, and payment terms are settled.
7. **Access and data:** request least-privilege access; use client-owned accounts; document processors and data flows.
8. **Implementation:** work in a test/staging environment; use version control and documented changes.
9. **QA:** test against written acceptance criteria, mobile/accessibility basics, security, failure modes, and data handling.
10. **Approval and handover:** obtain written acceptance; transfer ownership, credentials securely, documentation, and training.
11. **Support:** define a separate support scope, response window, exclusions, and review cadence.

## 6. Scope and change-control template

Every project brief must specify:
- Customer and project owner.
- Business problem and current workflow.
- Desired outcome and measurable acceptance criteria.
- Deliverables and explicit exclusions.
- Dependencies and client-supplied content/access.
- Data categories and systems touched.
- Security, privacy, and third-party services.
- Milestones and review windows.
- Price, VAT treatment, payment schedule, and reimbursable costs (to be confirmed before offer).
- Change-request process.
- Support period and handover.
- Cancellation, defects, liability, intellectual-property, and applicable consumer terms (legal review required).

Any request outside the signed scope becomes a written change request before implementation.

## 7. Quality gates

A project is not ready for handover until:
- All agreed acceptance criteria pass.
- No secrets or test credentials are exposed.
- Forms and notifications have been tested end-to-end.
- Failure and manual fallback paths are documented.
- Mobile and keyboard navigation receive a basic check.
- Client data is not left in test accounts or unnecessary exports.
- The client has access to the systems they own.
- Handover and support boundaries are clear.

## 8. Full-time weekly operating rhythm

Use this as a sustainable starting schedule, not a rigid target. Reserve time for building reusable assets as well as sales and delivery.

| Work block | Daily target | Purpose |
|---|---:|---|
| Priority planning and admin | 30 min | Review pipeline, risks, next actions |
| Sales and customer discovery | 2 hours | Research, tailored outreach preparation, calls, follow-ups |
| Build and delivery systems | 2.5 hours | Website, templates, demos, automation, QA |
| Documentation and learning | 1 hour | SOPs, technical learning, case-study assets |
| Review and next-day plan | 30 min | Record decisions, blockers, progress |

Keep the remaining capacity for breaks, meetings, unexpected work, and deeper implementation. Do not fill every hour with speculative building.

### Weekly cadence

- **Monday:** pipeline review, weekly goals, one segment/problem focus.
- **Tuesday:** prospect research and discovery.
- **Wednesday:** build one reusable service asset or demo.
- **Thursday:** test, document, and refine delivery.
- **Friday:** review evidence, conversion, time spent, risks, and next-week priorities.

## 9. Sales process — preparation only

Build an ethical, small-volume process:
- Research businesses individually using public business information.
- Contact only where there is a relevant, specific reason and a lawful channel/basis; German unsolicited email and telephone marketing rules require particular care. Do not use mass cold email, scraped personal addresses, or automated bulk outreach.
- Prefer referrals, inbound enquiries, public networking, and conversations where the recipient has invited contact.
- Make no unsupported claims about results, clients, testimonials, certifications, or partnerships.
- Offer a short, useful observation, not a free full implementation.
- Record the source, date, business context, next action, and any objection in a minimal pipeline.

### Discovery questions

1. How do new customers currently find and contact you?
2. What happens after an enquiry arrives?
3. Where do delays, repeated work, or missed handoffs occur?
4. How often does that happen, and who is involved?
5. Which tools are already in use?
6. What would a successful improvement look like?
7. Who approves the project and any system access?
8. What constraints exist around budget, timing, data, or compliance?

## 10. Simple pipeline stages

Use a spreadsheet with these stages:
- Research — not contacted.
- Permission-based / inbound contact.
- Conversation scheduled.
- Discovery completed.
- Qualified — problem and decision process understood.
- Scope in preparation.
- Proposal sent.
- Won — agreement and prerequisites complete.
- Delivery.
- Handover / support.
- Lost / not now.

Store only necessary business contact information. Define a deletion/review routine before keeping personal data in a live CRM.

## 11. Zero-cost build backlog

### Priority 0 — finish the foundation
- [ ] Review the current German preview on desktop and mobile.
- [ ] Resolve remaining lint, audit, and accessibility issues.
- [ ] Verify all routes, enquiry handoff, strategy generator, and downloads.
- [ ] Keep legal pages visibly draft and noindex until reviewed.
- [ ] Add clear service scope and avoid unverified claims.
- [ ] Create this playbook and a decision log in the repository.

### Priority 1 — delivery assets
- [ ] Discovery questionnaire.
- [ ] Website audit checklist.
- [ ] Workflow audit worksheet.
- [ ] Project brief and scope template.
- [ ] Proposal template.
- [ ] QA and acceptance checklist.
- [ ] Handover and training checklist.
- [ ] Support and change-request templates.

### Priority 2 — demonstrable proof of capability
- [ ] Build a fictional local-service-business website demo using clearly labelled synthetic business data.
- [ ] Build a sample enquiry tracking workflow using fake contacts.
- [ ] Build a small automation demo with human approval and error handling.
- [ ] Record short walkthroughs or screenshots without implying they are client work.
- [ ] Test each demo from a clean user perspective.

### Priority 3 — market validation
- [ ] Create one-page ideal-customer profiles for the three segments.
- [ ] Prepare a list of interview questions and a discovery note template.
- [ ] Conduct genuine conversations through appropriate channels.
- [ ] Record evidence: problem frequency, current workaround, impact, buying process, and objections.
- [ ] Choose the first narrow offer based on evidence, not assumptions.

## 12. Pre-investment gate

Do not spend money until all of these are true:
- A narrow initial customer/problem pair is supported by discovery evidence.
- At least one end-to-end service can be delivered using a documented process.
- Time estimates and direct costs are known well enough to model margin.
- A demo proves capability without using real customer data.
- Website and customer journey pass QA.
- Legal, tax, privacy, contract, and registration requirements have been checked for the actual activity and launch plan.
- Domain/trademark risks have been screened sufficiently to make an informed decision.
- The owner reviews the exact cost, expected benefit, alternatives, renewal terms, and exit route and explicitly approves it.

**No spending is implied by passing this gate.** It only makes a purchase decision possible.

## 13. Decision log

Record decisions with date, decision, evidence, owner, and review date. Keep assumptions visibly separate from verified facts. Do not treat draft prices, legal text, customer segments, or forecasts as approved facts.

---

**Immediate next build task:** complete the Priority 0 website QA and create the first reusable delivery asset: the website and enquiry-flow audit checklist.
