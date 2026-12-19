# Workflow Automation Demonstration — Test Plan

**Environment:** Local browser / Vercel preview.  
**Data:** Prepared synthetic examples only.  
**Execution:** No model inference, file upload, external request, persistence or real automation occurs.

## Test cases

| ID | Action | Expected result |
|---|---|---|
| A-01 | Open `/#/demo/automation` | Synthetic-data disclosure, sample selector and workflow states visible |
| A-02 | Select another sample | Example input/output changes; state returns to Bereit |
| A-03 | Start normal workflow | Status changes to In Prüfung and human approval becomes available |
| A-04 | Approve the result | Status changes to Abgeschlossen; completion notice explains no external action occurred |
| A-05 | Reset | Status and event log return to initial state |
| A-06 | Enable error simulation and start | Error state appears with no data transfer |
| A-07 | Retry after error | Simulated retry reaches In Prüfung and still requires human approval |
| A-08 | Choose manual handoff after error | Workflow changes to Pausiert and no automated progression is possible |
| A-09 | Reset after manual handoff | Workflow returns to Bereit |
| A-10 | Inspect event log | Events describe only local demonstration actions |

## Safety assertions

- Example inputs and outputs are synthetic and prewritten; no AI model is called.
- No real files are uploaded or processed.
- No customer messages, documents or records are sent, stored or modified.
- The error is a simulated state, not a real provider failure.
- This page is not evidence of production monitoring, retry queues, authentication, logging or rollback infrastructure.

## Production gap

A real client workflow requires process discovery, approved architecture, provider and data-flow review, access control, secure credentials, failure/duplicate handling, monitoring, human approval, retention/deletion rules, tested recovery and a client-owned operational owner. Do not treat this front-end simulation as a production automation service.
