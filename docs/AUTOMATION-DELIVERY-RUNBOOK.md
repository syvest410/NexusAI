# Umsetzia — Automation Delivery Runbook

**Status:** Internal delivery procedure; not a claim that a production automation platform is connected.  
**Use for:** Small, bounded workflow automations and AI-assisted internal tasks.  
**Default:** Human approval, least privilege, minimal data, observable failures and a manual fallback.

## 1. Intake gate

Do not start by choosing an automation tool. First document:

- Process owner and people affected.
- Trigger and frequency.
- Current steps, handoffs and tools.
- Inputs, outputs and data categories.
- Current failure modes and manual workaround.
- What must never happen automatically.
- Expected benefit and how it could be measured.
- Who can approve the change and production access.

**Decline or pause** if the process has no clear owner, relies on unlawful or unapproved data, cannot be safely reversed, or requires high-impact decisions without a separate assessment.

## 2. Baseline and scope

Record:
- Number of occurrences in a representative period.
- Approximate manual handling time per occurrence.
- Error/rework examples, if known.
- Current turnaround time, if measurable.
- Systems and subscription costs involved.
- Known exceptions and seasonal variation.

Do not invent a baseline. If reliable data is unavailable, state that the first phase is observation and process mapping, not a savings claim.

The pilot scope must define one trigger, one bounded transformation and one destination. Additional branches and integrations require a change request.

## 3. Design record

Create a one-page design with:

| Field | Required content |
|---|---|
| Trigger | Exact event that starts the workflow |
| Inputs | Minimum fields and allowed formats |
| Validation | Required fields, type and range checks |
| Transformation | Deterministic rules or AI task |
| Output | Exact expected record/document/task |
| Destination | Approved client-owned system |
| Human gate | Who reviews and what they approve |
| Failure path | Alert, retry, queue or manual fallback |
| Duplicate handling | Idempotency key or safe duplicate review |
| Access | Service identity and least-privilege permissions |
| Retention | What is stored, where and for how long |
| Monitoring | Health signal and responsible owner |
| Disable/rollback | How to pause and restore manual operation |

## 4. Data and provider review

Before real data is used:
- Identify controller/processor roles.
- Confirm lawful basis, transparency and purpose limitation with the client.
- Identify hosting region, subprocessors, international transfers and retention.
- Put required processor agreements in place.
- Review provider terms and AI training/retention settings.
- Minimise data sent to third parties; remove unnecessary identifiers.
- Confirm credentials are stored server-side or in an approved secret manager.
- Confirm access, audit and deletion procedures.
- Never use production personal data in public demos or unapproved test environments.

If any requirement is unresolved, use synthetic data only and do not connect production systems.

## 5. Build and test

Build in a non-production environment. Keep configuration documented and version controlled.

Required synthetic test cases:
1. Valid normal input.
2. Missing required input.
3. Invalid type or unexpected format.
4. Duplicate trigger.
5. Provider timeout or unavailable destination.
6. Permission denied / expired credential.
7. AI output uncertain, malformed or outside expected structure.
8. Retry after partial completion.
9. Human reviewer rejects the proposed output.
10. Workflow paused and manually completed.

Expected result for every failure: no silent loss, no uncontrolled external action, a visible status and a defined manual recovery step.

## 6. Human approval and AI boundaries

- AI may prepare a draft, classify routine information or summarise approved inputs only within the agreed purpose.
- A named human approves external messages, prices, quotes, contracts, payments, account changes and consequential decisions.
- Do not use AI output as the sole basis for legal, financial, medical, employment, credit or other high-impact decisions.
- Show the source input and allow the reviewer to correct or reject the draft.
- If confidence or output validation fails, route to manual review; do not guess.

## 7. Release gate

Before go-live:
- [ ] Written scope and acceptance criteria approved.
- [ ] Client confirms system ownership and access.
- [ ] Data-flow and provider review complete.
- [ ] Required contracts and notices approved by the client.
- [ ] All agreed test cases pass.
- [ ] Duplicate and retry behaviour verified.
- [ ] Human approval works.
- [ ] Alerting and manual fallback tested.
- [ ] Pause/rollback procedure tested.
- [ ] Logs exclude unnecessary personal/confidential data.
- [ ] Client owner trained and signs off.
- [ ] Support and monitoring responsibilities are contracted.

Go-live requires explicit written approval. A successful local demonstration is not production approval.

## 8. Handover

Deliver:
- workflow diagram;
- trigger/input/output specification;
- list of connected systems and permissions;
- data-flow and retention summary;
- test results and known limitations;
- monitoring owner and alert route;
- manual fallback and pause instructions;
- change log and version;
- support scope and third-party recurring costs.

## 9. Post-launch review

At the agreed interval, compare observed performance with the baseline. Report measured counts and time only where evidence exists. Separate:
- measured facts;
- client estimates;
- assumptions;
- qualitative feedback.

Review failures, exceptions, support time, provider costs and whether the automation remains worth operating. Disable or redesign a workflow whose risk, error rate or maintenance burden exceeds its value.
