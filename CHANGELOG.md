# SutraBridge Technologies website change log

Changes are recorded here in order and in Git history.

## 2026-11-18 — Initial portfolio and visual direction

1. Created the responsive one-page portfolio with services, industries, concept demonstrations, approach, and contact sections.
2. Added the owner-provided email and phone links for email, calls, and WhatsApp.
3. Added the requested saffron-yellow, orange, maroon, and green palette and a spring-like pointer response in the hero illustration, with reduced-motion and touch-device handling.
4. Recorded the work in Git and uploaded it to the public repository `sutrabridge/sutrabridge-site`.
5. Enabled GitHub Pages from the root of the `main` branch. The live site is https://sutrabridge.github.io/sutrabridge-site/.

## 2026-11-18 — UX, accessibility, and disclosure update

1. Rewrote the opening copy to lead with understandable, people-centred web and product experiences.
2. Clarified service descriptions around UX, e-commerce, AI assistance, human review, operations, and Tally ERP workflows.
3. Added a skip link, stronger keyboard focus, larger reading text, a mobile menu controlled by `aria-expanded`, Escape-to-close support, and more readable mobile service navigation.
4. Identified all showcase pieces as illustrative concept demos and replaced the dashboard's result-like percentage with clearly marked sample data.
5. Added a footer disclaimer covering concepts, AI limitations, project scope, sensitive information, advice boundaries, and independent third-party trademark references.
6. Added a dynamic-year copyright notice and clarified site setup, deployment, and parallel workspace guidance in this README.

## 2026-11-18 — Friendlier portfolio note

1. Replaced the long, formal website disclaimer with a short note that explains concept examples and how project scope is agreed.
2. Kept the copyright notice as a separate footer line and renamed the note link to “About these examples.”

## 2026-12-08 — Tablet navigation

Use the collapsible navigation through 760 pixels to keep the header within the viewport. Keep the existing page layout breakpoint at 640 pixels.

## Parallel workspace setup

The user's Antigravity workspace remains in `outputs/sutrabridge-site` on `main`. Codex's isolated working copy is `work/codex-publish` on `codex/site-ux-disclosures`. Changes can be reviewed and merged when ready; GitHub Pages continues to publish from `main`.

## 2026-12-08 — Connected services and finance workflow

1. Repositioned the homepage around web and e-commerce, finance and reporting, ERP integration, and AI automation.
2. Replaced the orbit and slide counter with an order-to-dashboard workflow, and changed the main action to “Discuss your workflow.”
3. Added dedicated service cards and a keyboard-operable sample order walkthrough with no client claims or live integrations.
4. Kept the static stack, existing contact routes, warm palette, and prior responsive navigation fix.
5. Adjusted headline sizing to keep its two phrases readable at desktop and narrow widths.

## 2026-12-08 — Interactive orbit redesign

- Restored the hero graphic as a pointer-responsive orbit that explains a sample order, ERP handoff, payment match and dashboard.
- Replaced the ordered industry rows with a five-node orbit and industry-specific example details. Mouse hover previews; click, keyboard and touch support reading a selection. Keep reduced-motion and no-script fallbacks.
- Removed Finance & Reporting’s special green fill. All four service cards have the same resting and hover styles. Added hover feedback elsewhere and clarified the prototype-and-test approach.
- Kept the static stack, illustrative examples and existing enquiry channels. No dependencies, new data handling or tracking.

## 2026-12-08 — Studio-wide motion and real-estate finance positioning

- Reworked the hero orbit as a linked map of SutraBridge services. Removed the sample-order copy and instruction strip.
- Replaced the repeated industry orbit with a wide tabbed capabilities area. Real estate now leads with project finance, management reporting, reconciliation, exception flags and payroll tracking.
- Added site-wide cursor lighting and local depth effects across the main sections, with stable targets and reduced-motion support.
- Replaced the generic order example and real-estate discovery concept with a clearly labelled real-estate finance review concept and a distinct storefront concept. Kept contact links and the static stack unchanged.

## 2026-12-08 — Footer readability

- Removed the cursor-following glow beneath footer text. Increased text contrast and size on a solid dark background. Kept the motion effects elsewhere.
- Darkened the solid footer and removed its redundant examples link. Kept the note identifying concept work.
- Switched the static footer to dark text on a light background. Enlarged the note, copyright and navigation, and kept the redundant link removed.
- Isolated the footer above the page-wide glow. Fixed low-contrast text and link hover states in the adjacent contact card.

## 2026-12-08 — Problem-led homepage and workflow explorer

- Reframed the hero around finding the root cause and building an appropriate tool; kept the orbit and all four practices.
- Added a native workflow explorer covering finance close, ERP mismatches, document intake and enquiry follow-up. No uploads, saved data or integrations.

## 2026-12-08 — Improve the tools clients already use

- Clarified the homepage promise: diagnose the cause and improve the customer's existing website, store, ERP, finance and automation workflows instead of selling a replacement platform.
- Gave the Workflow Explorer one labelled case per core service, starting with e-commerce checkout. Cases show investigation, changes inside existing systems and the day-to-day result.

## 2026-12-08 — Approved homepage and mission

- Published the approved bottlenecks headline and introduction, and added a short mission in About SutraBridge. The Workflow Explorer, contact options and footer are unchanged.

## 2026-12-08 — Homepage flow and navigation

- Restored the approved “Connect your systems. Cut manual work.” headline; kept the hero paragraph and mission copy.
- Matched header links to the page sequence and added Workflow Explorer and About. Kept the contact button on desktop and added a matching entry inside the compact menu.
- Ordered the page as services, workflow examples, industries, concept work, approach, About and contact. Adjusted the menu breakpoint and anchor offsets for the sticky header.

## 2026-12-09 — Concept Demos label

- Matched the navigation label and section heading to “Concept Demos.” The examples and their disclaimer are unchanged.

## 2026-12-09 — Website enquiry form

- Added a public Google Form link under Start a conversation. Email, phone and WhatsApp are still available. The private tracker and folders are not linked from the site.

## 2026-12-09 — Separate attachment form

- Added an optional signed-in upload link under Start a conversation. The main enquiry still does not require sign-in. The upload form accepts files or a ZIP; Drive folder links remain available in the main form.

- Made the optional upload link bold and underlined so clients can spot it in the contact card.

## 2026-12-09 — Upload without a Google account

- The enquiry now offers an optional, expiring upload link by email. It accepts local files and folder ZIPs without a Google login. The Google sign-in upload and private Drive link remain as alternatives.

- Simplified the contact card to one no-account upload option. Removed the public Google sign-in alternative.

## 2026-12-12 — React copy on a separate branch

- Ported the full public frontend to React and Vite while retaining the existing page content, styles, links and responsive design.
- Reimplemented mobile navigation and industry tabs with React state. Kept native anchor and disclosure interactions, and moved pointer motion into a React hook.
- Kept the existing Google Forms, Apps Script, Gmail, Sheets and Drive workflow. No deployment, data migration or backend change.
- Added a beginner's control-to-code guide and browser regression tests. The existing HTML/CSS/JavaScript site remains live on `main`.

## 2026-12-12 — Publish React at the existing public URL

- Switched GitHub Pages from the original handwritten frontend to the tested React static build from `f3b670233f9c97c3f5c57b494bec8fcc1a762a40`. No Pages settings changed.
- Kept the original design, existing URLs and Google enquiry workflow. React is the source for future development; the original remains under the static backup branch.

## 2026-12-12 — Hero orbit logo

- Replaced the orange dot beside the hero service label with the existing SutraBridge orbit logo. The rest of the page and the existing enquiry flow are unchanged.
