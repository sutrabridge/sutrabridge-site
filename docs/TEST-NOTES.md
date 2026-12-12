# React copy verification | 12 December 2026

Compared against the current static baseline, commit `accc6ec6d9f618f3bd6581d37386b3d1b8965b85`.

| Check | Result |
|---|---|
| Production build and static pre-render | Passed with Node.js 24. |
| Chromium browser regression suite | 6 passed: desktop/hydration and enquiry URLs; service orbit and disclosures; keyboard/hover/deep link industry navigation; phone touch menu and overflow; reduced motion; pre-rendered content without JavaScript. |
| Desktop (1440px) and mobile (390px) visual comparison | Full-page screenshots matched pixel-for-pixel under the same controlled conditions (reduced motion, fallback fonts). Section dimensions, navigation and contact links matched. |
| Project subpath | Served the built copy at `/sutrabridge-site/`; React loaded and interacted with no asset path issue. |
| Enquiry and private upload | Existing public destination unchanged. The React regression verified the destination without submitting a live response. In the separate live enquiry check, the form accepted the test, created a SutraBridge Drive folder and emailed its upload link. File receipt and the 1 GB limit were not reverified on 12 December. |

Run `npm test` with Chromium installed (see [README](../README.md)). Tests emulate a phone viewport and touch; they are not a physical-device or cross-browser certification.
