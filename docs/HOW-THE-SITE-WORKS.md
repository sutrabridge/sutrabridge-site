# SutraBridge React site: how each control works

This guide follows the page from top to bottom. Open the React copy using the commands in the [README](../README.md). Keep the page on one side and the matching source file on the other. You do not need to understand the entire codebase to change one label or one link.

## 1. Which file starts the page?

| Open this file | What it does | Why it belongs there |
|---|---|---|
| [`index.html`](../index.html) | Sets the tab title, mobile viewport, page description, fonts and empty mounting element named `root`. | Browsers need a small HTML entry page even when React builds the content. |
| [`src/main.jsx`](../src/main.jsx) | Loads the stylesheet and connects React to `root`. In development it renders the page; in the production build it attaches interactions to the already-rendered page. | This is the one place React starts. To edit what appears on the page, go to a component instead. |
| [`src/App.jsx`](../src/App.jsx) | Puts the header, page sections and footer in reading order. | It is the table of contents for the actual website. Move a component here to reorder sections, not in CSS. |
| [`styles.css`](../styles.css) | Controls layout, fonts, colors, hover/focus states and the desktop/tablet/phone adjustments. | Keep presentation separate from click behavior. Reusing the existing CSS keeps the same visual design. |
| [`vite.config.js`](../vite.config.js), [`src/entry-server.jsx`](../src/entry-server.jsx) and [`scripts/prerender.mjs`](../scripts/prerender.mjs) | Compile the JSX, then render the page into built HTML ahead of time. | Content is already present when the browser loads it; React then activates only the behavior. The output stays static and does not need a running React server. |

**Reading JSX:** `className` adds a CSS class, `href` is a link destination, and `onClick` connects a click to a JavaScript function. React **state** is a value the component remembers. Changing state tells React to refresh the part of the screen that uses it. A **ref** gives code access to a rendered element, for example to return keyboard focus to a button.

## 2. Find each control

| What you see | Code file and what to search | What happens and why |
|---|---|---|
| **Skip to main content** | [`App.jsx`](../src/App.jsx): `skip-link`, `main-content` | Keyboard users can skip the repeated header. `href="#main-content"` finds the matching `id="main-content"`. It is a native link, not a React click handler. |
| **Header logo** | [`Header.jsx`](../src/components/Header.jsx): `brand`, `#home` | Goes back to the hero section rendered by [`Hero.jsx`](../src/components/Hero.jsx). A link is correct because it navigates. |
| **Mobile menu ☰** | [`Header.jsx`](../src/components/Header.jsx): `menuOpen`, `toggleRef`, `closeMenu` | Starts closed. Clicking or tapping reverses `menuOpen`. React changes the nav class and the accessible button label and expanded state. Choosing a nav link closes the menu; Escape closes it and returns focus to ☰. This is a button because it changes the current page, not the destination. |
| **What we do / Workflow Explorer / Industries / Concept Demos / Approach / About** | [`Header.jsx`](../src/components/Header.jsx): `primary-navigation` | Each link uses a section ID such as `#workflow-lab` or `#about`. The browser scrolls to that section. There is no need for React Router: this is a one-page site. Change the matching link and section ID together if you rename an anchor. |
| **Discuss your workflow / See how we solve it** | [`Header.jsx`](../src/components/Header.jsx) and [`Hero.jsx`](../src/components/Hero.jsx): `#contact`, `#workflow-lab` | The first goes to Contact, the second to Workflow Explorer. Discuss links elsewhere use the same contact anchor rather than making a duplicate enquiry form. |
| **Orbit pills: Web, ERP, AI & Automation, Finance** | [`Hero.jsx`](../src/components/Hero.jsx): `orbit-node`; [`Services.jsx`](../src/components/Services.jsx): `service-web`, `service-erp`, `service-ai`, `service-finance` | Each pill links to the matching service card. Pointer motion shifts the art and light, not the hit areas. Touch and keyboard users can activate the same links. The motion logic is in the [pointer hook](../src/hooks/usePointerMotion.js), not in the link. |
| **Four Workflow Explorer examples** | [`WorkflowExplorer.jsx`](../src/components/WorkflowExplorer.jsx): `workflow-lab-case`, `summary` | A browser-native `<details>` stores the open/closed state; `<summary>` is the clickable heading. The shared name keeps one open at a time in supporting browsers. The first example starts open. Mouse, touch, Enter and Space work without writing a custom accordion. |
| **Five industry tabs** | [`Industries.jsx`](../src/components/Industries.jsx): `industries` data; [`IndustrySelector.jsx`](../src/components/IndustrySelector.jsx): `active`, `onTabKey` | The data file defines labels, descriptions and sector IDs. The selector sets the active index on click/tap, supported mouse hover or keyboard selection, and hides the other panels. Arrow keys cycle; Home and End jump. Screen readers get the selected state and the linked panel. A direct sector URL selects its tab. Without JavaScript the sector links go to visible panels. |
| **Discuss your project (industry panel)** | [`Industries.jsx`](../src/components/Industries.jsx): `industry-cta` | Goes to `#contact`. It does not send the selected industry; the visitor chooses their industry in the enquiry form. |
| **Three finance concept questions** | [`ConceptDemos.jsx`](../src/components/ConceptDemos.jsx): `workflow-steps` | Native disclosures again, but there is no shared group name, so several can stay open. “Discuss a similar reporting pack” goes to Contact. The storefront, dashboard and assistant mockups are illustrations, not functioning tools; the illustrated chat box does not accept input. |
| **Approach and Our mission** | [`Approach.jsx`](../src/components/Approach.jsx), [`Mission.jsx`](../src/components/Mission.jsx) | These are informational sections, not extra pages, forms or buttons. Header links simply scroll to them. |
| **Send a project enquiry** | [`Contact.jsx`](../src/components/Contact.jsx): search for the visible label or `viewform` | The button-shaped element is an ordinary external link, styled through `button button-light`. It opens the public Google Form. There is no `onClick` function, no React submission, and no need for an API key. The form is intentionally kept separate from the frontend. |
| **Email, phone and WhatsApp** | [`Contact.jsx`](../src/components/Contact.jsx): `mailto:`, `tel:`, `wa.me` | These open the corresponding app or website on the visitor's device. The React site does not send a text, email or WhatsApp message on its own. |
| **Back to top / footer logo** | [`Footer.jsx`](../src/components/Footer.jsx): `back-top`, `#home`, `year` | Both links return to the hero. The footer receives the current year from `App.jsx`; the footer disclaimer itself is plain text. |

## 3. Trace the enquiry button from click to storage

1. **On the website:** In `Contact.jsx`, the visible words sit inside an `<a>` tag. The browser navigates to the address in `href`. Editing the button label does not change its destination. Change both only if the business deliberately replaces the form.
2. **Inside Google Forms:** This is where the fields and **Submit** button are configured: name, email, organization, industry, and project details, plus optional sharing. The form can accept a redacted Drive link. Keep its Google Forms and production settings separate from React.
3. **After a submitted enquiry:** The existing Google Apps Script processes the response. The SutraBridge Google Sheet tracks the enquiry; the SutraBridge Drive folder houses its files. Website JavaScript neither reads the tracker nor accesses those private folders.
4. **If the visitor wants a file upload:** They select **Email me a secure upload link** in the form. The Google-side automation sends the private link via Gmail. Its Apps Script upload page, not `Contact.jsx`, has **Choose a file or ZIP** and **Upload or resume**. Zip a folder before sending it. The upload page states five files per link, up to 1 GB each, within 48 hours; limits and link validation belong to the separate Google-side workflow.
5. **On successful upload:** The existing Google-side workflow is designed to place the file in the relevant private Drive folder and log it. No React code or GitHub branch should contain real upload tokens, customer data, private folder URLs or credentials.

In short: **React shows the link → Google Forms receives the enquiry → Apps Script handles it → Sheets tracks it and Drive stores files.** React did not replace or redeploy the Google tools.

## 4. Follow the moving orbit

Open [`usePointerMotion.js`](../src/hooks/usePointerMotion.js). It looks for the `data-gravity` marker on React-rendered elements. A mouse movement is converted to horizontal and vertical offsets. `requestAnimationFrame` applies the offsets gradually by setting CSS variables like `--pointer-x`; `styles.css` uses those variables to move the artwork. When the pointer leaves, the values return toward the centre. The effect is skipped for touch and reduced-motion settings. On unmount it removes the listeners and cancels unfinished frames. This keeps motion out of the layout and avoids rendering the whole page for every mouse movement.

## 5. Make one safe learning change

1. Open `src/components/Contact.jsx` on a local branch and temporarily change only the words **Send a project enquiry**. Do not change `href`.
2. Run `npm run dev`, scroll down, and see the label update. Click to confirm the same form opens; do not submit a live enquiry for a copy check. Restore the label after the exercise.
3. Open `src/components/Header.jsx`, switch to a narrow browser window, and tap ☰. Follow `onClick` to `setMenuOpen`; notice both the CSS class and `aria-expanded` change.
4. Make one comparable change in a safe branch, then run `npm run build` and `npm test`. Review the branch before any change to the live site.

**Rule of thumb:** Use a link to go somewhere. Use a button to change something on this screen. Use the browser's built-in control when it already does the job. Use React state when several parts of the screen need to agree about the same selection.
