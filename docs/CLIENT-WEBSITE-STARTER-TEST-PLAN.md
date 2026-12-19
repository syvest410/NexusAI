# Client Website Starter — Test Plan

**Test environment:** clean ephemeral checkout of feature/umsetzia-operating-system, local Vite production preview.  
**Test date:** 19 December 2026  
**Scope:** newly added /#/demo/website-starter route and reusable client-site template.

## Automated build checks

| Check | Result | Evidence |
|---|---|---|
| npm ci --no-audit --no-fund | Pass | 125 packages installed from lockfile |
| npm run lint | Pass | tsc --noEmit returned exit code 0 |
| npm run build | Pass | Vite 6.4.6 transformed 1,737 modules and completed production build |
| Browser route load | Pass | Chromium loaded route and returned correct document title |
| Content checks | Pass | Rendered fictional company, service sections, process, FAQs, contact placeholder and demo disclosures |
| Contact handling | Pass by inspection | Example config contains no email, phone or address; template shows configuration placeholder; no form or submission API exists |
| Visual review | Pass at desktop preview size | Screenshot reviewed; no missing images or obvious layout break observed |

## Manual checks run

1. Loaded http://127.0.0.1:4173/#/demo/website-starter from the production build.
2. Confirmed the top-level Umsetzia navigation and the client-site navigation render.
3. Confirmed configurable content appears: business identity, trade label, headline, introduction, service area, theme, services, differentiator, four process steps, FAQs and contact expectation.
4. Confirmed the optional project/reference section is omitted when projects is absent.
5. Confirmed no contact form, persistent storage, outbound form submission, email, phone or real address is configured.
6. Confirmed the route metadata uses noindex.
7. Reviewed a full-page desktop screenshot.

## Not yet tested

- 320px / 390px mobile, tablet and desktop viewport matrix for this new route.
- Keyboard-only navigation and focus order on the new sections.
- Screen-reader announcement/reading order and 200% zoom/reflow.
- axe-core scan for the new route.
- Actual alternative theme configs (slate, blue) and malformed configuration cases.
- Hosted Vercel preview smoke test; the preview environment remains protected by Vercel Deployment Protection.
- Real client content, approved contact routes, legal text, hosting, analytics or integrations.

## Known design considerations

- The component has three theme variants but this sample exercises only forest.
- Project cards are textual and intentionally do not fabricate photography or client proof.
- Contact routes are optional; the example is deliberately missing them.
- The new local QA does not supersede the earlier nine-route / four-viewport QA matrix because this route did not exist in that run.

## Release gate

Do not publish this starter as a client website until the client-specific configuration contains only verified and approved information, all contact routes are tested, licensing/data-flow/legal review is complete, the required responsive/accessibility checks pass, and the customer gives written release approval.
