# Umsetzia — Enquiry Handling Workflow Blueprint

**Purpose:** Define a simple, auditable enquiry process suitable for a small local service business.  
**Status:** Design blueprint only; no real client system or personal data is connected.  
**Demo data:** Use fictional records only.

## 1. Workflow overview

New enquiry → capture minimum details → acknowledge receipt → human review → assign owner → next action → follow-up → close and record outcome.

## 2. Suggested statuses

| Status | Meaning | Next action |
|---|---|---|
| Neu | Enquiry received, not yet reviewed | Check completeness and urgency |
| In Prüfung | Human is reviewing fit and details | Clarify missing information |
| Rückfrage offen | Waiting for customer information | Set a reminder |
| Angebot vorbereiten | Scope and estimate being prepared | Confirm requirements |
| Angebot versendet | Proposal sent | Follow up only as agreed |
| Gewonnen | Customer accepted and prerequisites complete | Start onboarding |
| Verloren | Not proceeding | Record reason if appropriate |
| Geschlossen | No further action required | Apply retention/deletion rule |

## 3. Minimum record fields

Only collect fields necessary for the workflow:
- Internal enquiry reference (non-identifying ID).
- Received date.
- Business name (if relevant).
- Contact name and preferred contact method only when needed.
- Enquiry summary.
- Requested service.
- Status.
- Assigned owner.
- Next action and due date.
- Source of enquiry.
- Permission / contact preference record where relevant.
- Closure date and retention review date.

Do not collect sensitive personal data, identity documents, payment details, or detailed health/legal information for a routine sales enquiry.

## 4. Human review rules

A person must review before:
- Sending any substantive or AI-drafted reply.
- Rejecting or prioritizing an enquiry based on sensitive or consequential characteristics.
- Making a price or delivery commitment.
- Creating a customer account or changing a customer record.
- Triggering a booking, payment, contract, or external system action.

AI may help summarize a minimal, non-sensitive enquiry after provider and data-protection review. It must not be treated as the decision-maker.

## 5. Acknowledgement template

Subject: Vielen Dank für Ihre Anfrage

Guten Tag,

vielen Dank für Ihre Nachricht. Wir haben Ihre Anfrage erhalten und prüfen die Angaben. Falls wir weitere Informationen benötigen, melden wir uns.

Diese Nachricht ist noch keine Auftragsbestätigung und stellt keine Terminreservierung dar.

Freundliche Grüße  
[Unternehmen]

Use only after an actual enquiry has been received and the acknowledgement channel is configured and tested.

## 6. Follow-up policy

- Follow up only where there is an appropriate legal basis and the customer context permits it.
- Do not use purchased lists, scraped personal addresses, or unsolicited bulk email.
- Respect opt-outs and requests not to be contacted.
- Keep a clear record of the source and contact preference.
- Set a defined review and deletion period; do not retain records indefinitely.
- Do not assume a quote follow-up is automatically permitted for every channel or recipient.

## 7. Failure and manual fallback

If automation fails:
1. Preserve the original enquiry in the approved system.
2. Notify the responsible owner through a tested channel.
3. Add a manual task with a due date.
4. Avoid duplicate replies by checking the status first.
5. Record the failure and resolve it before re-enabling automation.

## 8. Test cases using synthetic records

| Test | Expected result |
|---|---|
| Complete new enquiry | Record created with status Neu |
| Missing optional field | Record still created; no fabricated data |
| Duplicate submission | Flag for human review; no duplicate external reply |
| Notification failure | Manual task/fallback is created |
| Customer asks not to be contacted | Contact preference is recorded and respected |
| Enquiry is out of scope | Human reviews and closes or refers appropriately |
| AI summary unavailable | Original enquiry remains accessible; manual review continues |
| Deletion/retention review due | Record is reviewed under the documented policy |

## 9. Data and security checklist

Before a live implementation:
- Identify controller/processor roles.
- Confirm lawful basis and transparency information.
- Document systems, hosting locations, subprocessors, and transfers.
- Put required data-processing agreements in place.
- Configure access controls and retention/deletion.
- Confirm whether cookies, tracking, or third-party embeds are present.
- Test logging so it does not expose unnecessary personal data.
- Provide the client with a manual operating procedure.

This blueprint is not a legal compliance guarantee. Validate the real business process and applicable requirements before use.
