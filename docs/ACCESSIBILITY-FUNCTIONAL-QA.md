# Accessibility and functional QA — current pass

**Review date:** 19 December 2026  
**Scope:** Static source review of the Umsetzia feature branch. This is not a WCAG conformance audit and does not replace keyboard, screen-reader, browser, zoom, contrast, or mobile device testing.

## Changes applied

- Added a keyboard-visible “Zum Inhalt springen” skip link and a focusable main landmark.
- Added a consistent high-visibility `:focus-visible` outline for links, buttons, form controls, summaries and other tab stops.
- Added an `aria-controls` relationship for the mobile menu and kept its controlled navigation element present while collapsed; Escape closes the menu when the header has focus.
- Marked the CSS orbit illustration as a labelled image for assistive technology.
- Connected all five Strategy Generator labels to explicit input/select IDs and added useful `name` attributes.
- Added a labelled progressbar with current value, polite progress announcement and an alert role for validation/API errors.
- Moved focus to the generated strategy report after completion, with a named region for assistive technology.
- Exposed the selected live-demo mode and selected enquiry record as pressed states; workflow-step changes and enquiry-detail updates are announced politely.
- Existing system-font implementation and reduced-motion CSS support were retained.

## Functional and content observations

- The app uses a HashRouter. The intended routes are `/#/`, `/#/solutions`, `/#/contact`, `/#/strategy-call`, `/#/demo/handwerk`, `/#/demo/anfragen`, `/#/impressum`, `/#/datenschutz`, and `/#/bedingungen`.
- Contact and call-request forms are email-draft handoffs, not server-side form submissions or bookings. The user must review and send the email themselves.
- The enquiry workflow demo uses fictional in-memory records only. It does not persist data or send messages.
- The handcraft demo is fictional and must not be presented as a real customer website or case study.
- Legal pages remain visibly marked as incomplete drafts and are noindex.
- The ROI calculator describes a scenario based on visitor assumptions, not guaranteed savings.

## Preview environment correction

The PR #4 preview branch initially lacked the public `VITE_CONTACT_EMAIL` variable, which meant the enquiry composer would show its “Postfach noch nicht eingerichtet” state and disable the email-draft action. Added `VITE_CONTACT_EMAIL=support.umsetzia@gmail.com` for **Preview only**, scoped to `feature/umsetzia-operating-system`. No Production or Development environment variable was changed. A fresh deployment is required for the built frontend to include it.

## Manual QA still required

1. Test every listed route in a real browser, including direct route refresh and unknown-route redirect.
2. Complete keyboard-only navigation, visible focus, Escape behavior and mobile menu checks.
3. Test the strategy generator's validation, loading, error, result and download states with non-sensitive sample data.
4. Test the mailto handoff and copy fallback in browsers with and without a configured mail client.
5. Check at 200% zoom and narrow mobile widths; confirm no horizontal overflow or clipped controls.
6. Run an automated axe/WAVE scan and manually inspect contrast, heading order, landmark names, accessible names, and screen-reader announcements.
7. Test reduced-motion settings and confirm the animated hero remains understandable when motion is reduced.

**Decision:** targeted source-level accessibility fixes are committed. Full visual/browser QA and WCAG conformance remain **not verified**.
