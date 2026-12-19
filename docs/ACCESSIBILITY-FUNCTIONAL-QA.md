# Accessibility and functional QA — browser pass

**Review date:** 19 December 2026
**Scope:** Production Vite build for `feature/umsetzia-operating-system`, tested in headless Chromium using Playwright and axe-core. The local build was produced from the locked dependency tree with `VITE_CONTACT_EMAIL` set to the existing Umsetzia support inbox for handoff testing. No message was sent.

## Browser test matrix

All nine application routes were checked at four viewport sizes (36 route/viewport checks total):

| Viewport | Size | Routes | HTTP | Horizontal overflow | axe-core WCAG 2.1 A/AA violations | Console/page errors |
|---|---:|---:|---|---|---|---|
| Small mobile | 320 × 780 | 9/9 | All 200 | None | 0 | 0 |
| Mobile | 390 × 844 | 9/9 | All 200 | None | 0 | 0 |
| Tablet | 768 × 1024 | 9/9 | All 200 | None | 0 | 0 |
| Desktop | 1440 × 1000 | 9/9 | All 200 | None | 0 | 0 |

Routes checked: `/#/`, `/#/solutions`, `/#/demo/handwerk`, `/#/demo/anfragen`, `/#/contact`, `/#/strategy-call`, `/#/impressum`, `/#/datenschutz`, and `/#/bedingungen`.

## Interaction checks passed

- Desktop navigation is visible. The mobile menu opens, navigates to the selected route, and closes.
- ROI calculator slider updates the displayed calculation.
- Live simulator changes between Website, Anfragen and Automatisierung modes; advancing and resetting the steps works.
- Synthetic enquiry dashboard selects a record, shows a non-sent draft, advances statuses, reaches the closed state, and disables further status progression.
- Contact form accepts valid test values, copies the enquiry to the clipboard, and uses the disclosed `mailto:` handoff. The browser stayed on the page after the handoff attempt; no server-side POST was made. Sending remains the user's action in their email client.
- Introductory-call request form accepts test values and explicitly states that no calendar entry is reserved.
- Strategy generator blocks submission when its three required fields are empty; three invalid required inputs were detected and no generation API request was made.
- Reduced-motion preference was enabled for browser checks.
- The 320px pass initially found overflow in the offers grid and synthetic enquiry dashboard; both were corrected and the complete route matrix rerun successfully.

## Changes made during this pass

- Added a local SVG favicon to remove the missing favicon request.
- Corrected low-contrast labels and CTA text/background combinations in the calculator, enquiry form, footer and services page.
- Put legal-page draft text on a readable light surface and allowed long legal headings to wrap.
- Added light backgrounds to the content areas of both demos so their dark text is readable.
- Fixed narrow-screen grid sizing and long-text wrapping in the services and enquiry demos.
- Added explicit text colors to enquiry controls and shortened the optional default call-availability value to `Flexibel`.

## Boundaries and remaining checks

- This was browser automation against the local production build, not a browser session against the hosted Vercel preview. Vercel Deployment Protection requires authenticated access; the test box did not have that access. Re-run a smoke test on the hosted preview after authorized access is available.
- The strategy-generation API was not invoked in this browser pass because the local production preview does not have the production serverless environment. The owner previously confirmed successful German report generation and download on the preview; that test is recorded separately.
- A zero axe-core result is not WCAG certification. Manual keyboard-only testing, screen-reader testing, 200% zoom/reflow, browser-specific email-client behavior, and a final visual review on physical devices remain outstanding.
- The call-request page is an email handoff, not a calendar integration. The contact form is not a server-side lead inbox.
- Legal pages remain incomplete, noindex drafts. This QA pass does not approve legal or tax content for launch.

**Decision:** automated production-build browser and interaction QA passed for all nine routes at four viewport sizes. Manual assistive-technology/device checks and authenticated hosted-preview verification remain open.
