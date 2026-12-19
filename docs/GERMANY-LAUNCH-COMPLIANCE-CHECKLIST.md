# Umsetzia — Germany Launch and Administration Readiness

**Status:** Internal checklist for preparation, not legal/tax advice.  
**Market:** Germany first.  
**Rule:** Do not start accepting paid work until the actual business activity, registration route, tax setup, customer terms, and data handling have been checked. The exact requirements depend on the chosen legal form, activity, customer type, and sales channel.

## 1. Activity and registration classification

- [ ] Describe the real activities in plain language: website implementation, digital consulting, SEO foundations, process automation, and AI-assisted workflow implementation.
- [ ] Ask the competent Finanzamt / tax adviser whether any part qualifies as a liberal profession (Freiberuflichkeit) or whether the activity is a trade (Gewerbe). Do not decide based on the marketing label alone.
- [ ] If it is a Gewerbe, identify the competent local Gewerbeamt and its current process, timing, fee, and documents. The federal administrative portal states that a trade must be registered with the competent authority at the same time the trade begins.
- [ ] If the activity is freelance, confirm the tax-office registration route and whether any other professional or regulatory rules apply.
- [ ] Confirm the chosen legal form and the exact legal business name before preparing final legal notices, invoices, or contracts.
- [ ] Check whether any planned activity requires a special authorization, qualification, chamber membership, or professional title. Do not claim regulated qualifications without evidence.

Official starting points:
- Federal administrative portal — Gewerbe anmelden: https://verwaltung.bund.de/leistungsverzeichnis/DE/leistung/99050012104000
- ELSTER — Unternehmensgründung / Fragebogen zur steuerlichen Erfassung: https://www.portal.elster.de/elsterweb/infoseite/unternehmensgruendung

## 2. Tax registration and accounting

- [ ] Create / verify ELSTER access before starting, allowing time for registration and activation.
- [ ] Submit the electronic Fragebogen zur steuerlichen Erfassung within the applicable deadline after starting the activity. ELSTER currently says it must be submitted unsolicited within one month after commencement.
- [ ] Confirm income-tax, trade-tax, VAT, and any advance-payment obligations for the selected setup.
- [ ] Decide whether the Kleinunternehmerregelung is suitable only after checking current thresholds, eligibility, expected turnover, customer mix, and input VAT consequences with an authoritative source or tax adviser.
- [ ] Define invoice numbering, invoice fields, payment terms, bookkeeping categories, receipt capture, and record retention.
- [ ] Establish a separate, controlled process for business income and expenses.
- [ ] Confirm whether a business bank account is legally required for the chosen legal form and whether it is operationally useful.
- [ ] Confirm the applicable tax filing and payment calendar.

Official starting point:
- ELSTER says the tax-registration questionnaire is electronic and due within one month after the activity begins: https://www.portal.elster.de/elsterweb/infoseite/unternehmensgruendung

## 3. E-invoice readiness

- [ ] Ensure Umsetzia can receive structured e-invoices. The BMF says domestic businesses must be able to receive them from 1 January 2025; an email inbox can be sufficient as the receiving channel.
- [ ] Decide how received structured invoices will be validated, stored in original form, routed to bookkeeping, and retrieved later.
- [ ] Before issuing B2B invoices, confirm the applicable issue format and transitional rules for the specific business and transaction. The BMF FAQ describes transitional rules through 31 December 2026 and a further transition for issuers with prior-year turnover up to €800,000 through 2027.
- [ ] Do not assume a PDF attachment is a structured e-invoice. Confirm the format and the recipient's requirements.
- [ ] Choose a free/manual receiving workflow first; buy invoicing software only if the real requirements justify it.

Official source:
- BMF FAQ on mandatory e-invoicing: https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html

## 4. Website provider information and marketing

- [ ] Finalize the provider identity and contact information only after the legal form and registration details are confirmed.
- [ ] Check the applicability and required contents of § 5 DDG and make required provider information easy to find and permanently accessible.
- [ ] Check commercial-communication rules and ensure advertising is clearly identifiable and the sender is not disguised.
- [ ] Do not publish unverified testimonials, client logos, case studies, qualifications, awards, guarantees, or results.
- [ ] Check trademark and domain conflicts before investing in brand assets.
- [ ] Confirm ownership/licensing for all images, fonts, icons, software, and copy.

Official sources:
- § 5 DDG: https://www.gesetze-im-internet.de/ddg/__5.html
- § 6 DDG (commercial communications): https://www.gesetze-im-internet.de/ddg/__6.html

## 5. Privacy and data protection

- [ ] Map every data flow on the Umsetzia website: contact form, mailto handoff, hosting, serverless API, AI provider, rate limiting, logs, analytics, fonts, embeds, and any future CRM.
- [ ] Confirm controller/processor roles for Umsetzia and each client project.
- [ ] Identify the legal basis, purpose, categories, recipients, retention period, and user rights for each processing activity.
- [ ] Update the privacy notice to match the real implementation, not a generic template.
- [ ] Review provider DPAs, subprocessors, processing locations, international transfers, retention, and deletion before sending personal data to third parties or AI services.
- [ ] Keep real customer personal or confidential data out of demos, unapproved spreadsheets, and AI prompts.
- [ ] If cookies or device access beyond what is strictly necessary are used, assess consent and information requirements under § 25 TDDDG before deployment.
- [x] External Google Fonts request removed from the current feature-branch website; it now uses system fonts. Re-check if fonts, analytics, advertising pixels, maps, videos, or chat widgets are added later.
- [ ] Define an incident/breach response process and access-control policy.

Official starting points:
- GDPR text: https://eur-lex.europa.eu/eli/reg/2016/679/oj
- § 25 TDDDG: https://www.gesetze-im-internet.de/ttdsg/__25.html

## 6. Customer contracts and consumer rules

- [ ] Decide whether Umsetzia will serve businesses only, consumers, or both. Do not rely on a B2B-only assumption if the website invites consumer enquiries.
- [ ] Prepare project-specific scope, deliverables, exclusions, milestones, acceptance criteria, change control, price, VAT treatment, payment, expenses, third-party costs, support, IP/licensing, confidentiality, data processing, liability, termination, and defect handling.
- [ ] If contracting with consumers remotely or away from business premises, check pre-contract information and withdrawal rules for the exact service. Do not copy generic terms without assessing the specific contract.
- [ ] If asking a consumer to allow work to begin during a withdrawal period, use the correct information and express consent process after legal review.
- [ ] Keep the proposal separate from the final agreement and ensure all binding terms are supplied before acceptance.
- [ ] Define what counts as client acceptance and how change requests are approved.

Official starting points:
- § 312c BGB (distance contracts): https://www.gesetze-im-internet.de/bgb/__312c.html
- § 312d BGB (information duties): https://www.gesetze-im-internet.de/bgb/__312d.html
- § 312g BGB (withdrawal rights): https://www.gesetze-im-internet.de/bgb/__312g.html
- § 355 BGB (withdrawal): https://www.gesetze-im-internet.de/bgb/__355.html

## 7. Insurance, risk, and operations

- [ ] Evaluate professional indemnity / Vermögensschadenhaftpflicht and cyber cover based on the actual service scope and client contracts.
- [ ] Define security practices for credentials, access, backups, devices, source code, and client-owned accounts.
- [ ] Keep a documented incident and rollback plan for websites and automations.
- [ ] Establish a clear support window and response commitment that fits actual capacity.
- [ ] Confirm whether subcontractors will be used and review confidentiality, IP, data-processing, and access controls before engagement.

## 8. Go-live approval

The business is not approved to launch until each applicable item is checked and the owner has reviewed the evidence.

- [ ] Activity classification confirmed.
- [ ] Required registration completed at the correct time.
- [ ] ELSTER and tax setup completed or correctly scheduled.
- [ ] VAT / Kleinunternehmer decision documented.
- [ ] E-invoice receiving and issuing process ready for applicable rules.
- [ ] Final provider notice reviewed.
- [ ] Privacy notice reflects real data flows.
- [ ] Cookie/device-access behaviour reviewed.
- [ ] Consumer / B2B contract terms reviewed.
- [ ] Pricing and project economics validated.
- [ ] Brand/trademark and domain screening completed.
- [ ] Security and delivery QA passed.
- [ ] Owner has explicitly approved spending and public launch.

**No spending or public launch is authorized by this checklist.** It is a preparation and review tool. Confirm current requirements with the responsible authority or qualified German legal/tax adviser before acting.
