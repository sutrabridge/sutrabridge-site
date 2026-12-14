# SutraBridge Technologies | React edition

This is the working source for the [live public SutraBridge website](https://sutrabridge.github.io/sutrabridge-site/). The React edition retains the existing content, CSS, section links, orbit, menus, concept demos and enquiry destination. Edit the React source here; GitHub Pages serves the compiled output from `main`.

## Read this first

- [How the site works: a beginner’s guide to every control](docs/HOW-THE-SITE-WORKS.md)
- [Verification and test limits](docs/TEST-NOTES.md)
- [Change history](CHANGELOG.md)

## Open the React copy

- **Browser:** [Open the React source in StackBlitz](https://stackblitz.com/github/sutrabridge/sutrabridge-site/tree/react-site-copy). This imports the frontend for preview; edits there do not publish or automatically update the GitHub source branch.
- **VS Code:** Clone the editable branch (not the compiled `main` branch), then open its folder:

```sh
git clone --branch react-site-copy https://github.com/sutrabridge/sutrabridge-site.git
cd sutrabridge-site
```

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

`npm run build` writes a static, pre-rendered site to `dist/`. The JavaScript and CSS outputs use relative URLs; the build can be hosted at a subpath such as `/sutrabridge-site/`. Do not publish the raw React source or deploy this branch by pointing the existing Pages branch setting at it. Production is already configured to publish the root of `main`. After testing, copy only the built `dist/` output into a clean checkout of `main` for the reviewed release, keep the root `.nojekyll` file, update the release notes and verify the public site. Pushing a source edit here does not automatically change production. The first React release is [commit `a5e2d1c`](https://github.com/sutrabridge/sutrabridge-site/commit/a5e2d1cb2b3c2c0201ba2befd7c1bfc057183ade).

## What is and is not React

- React renders the complete SutraBridge homepage. React state controls mobile navigation and industry panels; browser-native anchors and disclosures are kept where simpler.
- The CSS and pointer treatment preserve the existing design. The animation hook honors reduced motion and only moves decorative effects on hover-capable devices.
- The public enquiry link still opens Google Forms. Apps Script, Gmail, Sheets and Drive continue handling the enquiry and secured, optional upload outside React. There is no new database, API, analytics, account flow or data collection.
- Do not commit credentials, personal upload links, client documents or the private tracker URL. This is the public source repository; operational details belong in the private handoff.

The production build includes server-rendered HTML for viewability before JavaScript loads and uses React hydration to activate the interactive controls. See the [React entry-point docs](https://react.dev/reference/react-dom/client/hydrateRoot) and [Vite deployment guide](https://vite.dev/guide/static-deploy) for the underlying tooling.
