# SutraBridge Technologies | React edition

This is a separate React copy of the existing SutraBridge site. It keeps the same content, CSS, section links, service orbit, menus, concept demos, and enquiry destination. The [live site](https://sutrabridge.github.io/sutrabridge-site/) still comes from the root of `main`. This branch does not deploy it.

## Read this first

- [How the site works: a beginner’s guide to every control](docs/HOW-THE-SITE-WORKS.md)
- [Verification and test limits](docs/TEST-NOTES.md)
- [Change history](CHANGELOG.md)

## Open the React copy

Use Node.js 22.12 or newer. From this branch:

```sh
npm ci
npm run dev
```

Open the local URL printed in the terminal. For the production build and test:

```sh
npm run build
npm run preview
npx playwright install chromium
npm test
```

`npm run build` writes a static, pre-rendered site to `dist/`. The JavaScript and CSS outputs use relative URLs; the build can be hosted at a subpath such as `/sutrabridge-site/`. Do not publish the raw React source or deploy this branch by pointing the existing Pages branch setting at it. Publishing later requires a separate approval and a build-to-Pages workflow or another static host for `dist/`. No deployment workflow or production configuration is changed by this branch.

## What is and is not React

- React renders the complete SutraBridge homepage. React state controls mobile navigation and industry panels; browser-native anchors and disclosures are kept where simpler.
- The CSS and pointer treatment preserve the existing design. The animation hook honors reduced motion and only moves decorative effects on hover-capable devices.
- The public enquiry link still opens Google Forms. Apps Script, Gmail, Sheets and Drive continue handling the enquiry and secured, optional upload outside React. There is no new database, API, analytics, account flow or data collection.
- Do not commit credentials, personal upload links, client documents or the private tracker URL. This is the public source repository; operational details belong in the private handoff.

The production build includes server-rendered HTML for viewability before JavaScript loads and uses React hydration to activate the interactive controls. See the [React entry-point docs](https://react.dev/reference/react-dom/client/hydrateRoot) and [Vite deployment guide](https://vite.dev/guide/static-deploy) for the underlying tooling.
