# SutraBridge Technologies

Responsive portfolio site for SutraBridge Technologies, positioning the studio around four core services: web and e-commerce, finance and reporting, ERP and integrations, and AI automation. The home page shows a sample online order, ERP entry, payment match and dashboard flow. The hero and industry sections use interactive SVG orbits, and the detailed order example uses static sample data and native HTML disclosures.

## Live site

https://sutrabridge.github.io/sutrabridge-site/

The public source repository is https://github.com/sutrabridge/sutrabridge-site. GitHub Pages publishes the root of the `main` branch.

## Preview locally

Open `index.html` in a modern browser. Google Fonts load when an internet connection is available; system sans-serif fonts are used as a fallback.

## UX and accessibility notes

- Content starts with customer and team needs, then explains services in plain language.
- The page includes a skip link, keyboard-visible focus, labelled navigation, an Escape-to-close mobile menu, responsive layouts, and reduced-motion handling.
- Orbit nodes preview on mouse hover and keyboard focus. Click, tap or press Enter/Space to keep a selection open; activate it again or press Escape to close it. The same content stays readable as linked examples without JavaScript. Pointer motion is off for reduced-motion users.
- Finance and all three other services share the same resting color and hover treatment.
- Concept demos are identified as concepts. Sample dashboard data is illustrative, not a business result.
- The contact links use the owner-provided Gmail address and phone number. Confirm they can receive enquiries.

## Portfolio note and copyright

The footer uses a short, client-friendly note explaining that portfolio examples are concepts rather than client projects and that each project's scope, timing, and deliverables are agreed before work begins. The separate copyright line displays the current year.

## Work independently in Antigravity and Codex

The Antigravity workspace stays in `outputs/sutrabridge-site` on `main`. Codex works in the separate `work/codex-publish` Git worktree on `codex/site-ux-disclosures`. Each workspace has its own files and branch, so edits do not overwrite each other. Review and merge branch changes before publishing them to `main`; GitHub Pages deploys from `main`.

See [CHANGELOG.md](CHANGELOG.md) for the work history.
