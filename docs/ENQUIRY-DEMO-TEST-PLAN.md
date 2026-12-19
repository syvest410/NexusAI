# Enquiry Workflow Demonstration — Test Plan

**Environment:** Local browser / Vercel preview.  
**Data:** Fictional records only.  
**Persistence:** None; state resets on page reload.  
**External actions:** None; no messages, APIs, CRM or calendar calls.

## Test cases

| ID | Action | Expected result |
|---|---|---|
| E-01 | Open demo | Synthetic notice visible; three sample entries displayed |
| E-02 | Search for a sample company | Matching entry remains; unrelated entries are filtered |
| E-03 | Filter by status | Only entries with selected status appear |
| E-04 | Select a record | Detail panel shows same record and next action |
| E-05 | Advance status | Status and next action update locally; no external request |
| E-06 | Open response draft | Draft is visible and clearly marked not sent |
| E-07 | Add a synthetic record | Record appears with a demo ID and initial status Neu |
| E-08 | Submit empty add form | Browser required-field validation prevents creation |
| E-09 | Export CSV | CSV downloads with synthetic records only and German Excel delimiter/encoding |
| E-10 | Search for no match | Empty-state message appears |
| E-11 | Reload page | All changes reset to the initial synthetic dataset |
| E-12 | Close a record | Further status progression is disabled |

## Safety assertions

- Never enter real customer/personal data in this demo.
- No backend persistence, authentication, role permissions or audit log exists.
- No notification or response is sent.
- CSV export is a client-side file containing only the current synthetic dataset.
- The demo must not be described as a production CRM or customer database.

## Production gap before a client deployment

A real deployment requires a separately designed and approved backend, authentication/authorization, tenant separation where relevant, encryption, backups, auditability, data retention/deletion, processor contracts, provider/data-location review, monitoring, incident response and tested restore procedures. This demo is not a shortcut around those requirements.
