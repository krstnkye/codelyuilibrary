# Codely UI Library

Codely is a browser-based library of 329 ready-to-paste UI recipes across 36 categories. It includes a component explorer, live previews, a playground, accessibility notes, a component finder, and reusable brand assets.

## Quick start

Requirements: [Node.js 18 or newer](https://nodejs.org/).

```bash
npm start
```

Then open <http://localhost:8080>.

There are no runtime dependencies and no install step is required. You can also run `node serve.js . 8080` directly. Opening `index.html` works for most features, but using the local server avoids browser restrictions on `file://` pages.

## Project structure

- `index.html` — application shell and script loading order.
- `style.css`, `lab.css` — application and laboratory styles.
- `app.js`, `lab.js` — routing, views, generator drawer, chat, and lab features.
- `recipes-1.js` through `recipes-8.js` — editable component recipe sources.
- `data/runtime-index.js` — generated lightweight discovery metadata.
- `data/chunks/` — generated per-category source loaded only when needed.
- `runtime-loader.js` — browser-side on-demand source loader.
- `data/product-registry.json` — truthful status and dependency record for the six core products.
- `PRODUCT.md`, `CODELY_ARCHITECTURE.md`, `CODELY_MASTER_PLAN.md` — durable product and architecture context.
- `favicon.svg`, `mascot.webp` — application artwork.
- `codely-brand/` — reusable logo and mascot source assets.
- `serve.js` — dependency-free local development server.

## Add a recipe

Add a call like this to the appropriate recipe file. The recipe files are the editable source of truth; do not add them to `index.html`.

```js
R({
  c: 'buttons',
  n: 'My Button',
  d: 'Short description',
  l: 'Easy',
  s: '.my-btn',
  h: `<a href="#" class="my-btn">Click</a>`,
  css: `.my-btn{background:#B9F36B;color:#151719}`,
  js: '',
  p: 'center'
});
```

- `c` is the category key, `n` is a unique name, `l` is `Easy`, `Medium`, or `Advanced`, and `p` is `center` or `full`.
- Use `#B9F36B` / `rgba(185,243,107,x)` for the accent and `#151719` for ink so the Accent Colour picker can replace them.
- `{{IMG}}` becomes a placeholder image.
- Prefix every class (for example, `cl-xyz-`) and wrap JavaScript in `(function(){ ... })();` so pasted recipes do not clash.

After editing recipes, regenerate the browser data and validate it:

```bash
npm run components:export
npm run check
```

## Add a category

`window.CL_CATS` near the top of `recipes-5.js` contains the additional categories. Add an entry in this form:

```js
{k:'key', n:'Name', lbl:'CARD LABEL', kind:'content', a11y:'Accessibility note', ic:'<svg ...>'}
```

`kind` is one of `cta`, `layout`, `content`, `capture`, `trust`, or `motion`; it is used by Find My Component.

## Working on the project

1. Pull the latest `main` branch.
2. Start the site with `npm start`.
3. Make and test a focused change.
4. Commit the change with a short, descriptive message and push it to GitHub.

The repository is intentionally dependency-light, so future edits can be made directly in this folder without a build step.

## Component factory

The internal factory validates and inventories the library, then generates the compact runtime index and category chunks:

```bash
npm run components:validate
npm run components:audit
npm run components:export
npm run runtime:check
npm run ecosystem:check
npm run server:check
```

See [`factory/README.md`](factory/README.md), [`docs/COMPONENT_AUDIT.md`](docs/COMPONENT_AUDIT.md), and [`docs/EXPANSION_ROADMAP.md`](docs/EXPANSION_ROADMAP.md) for the production workflow and expansion plan.

## Core workflows

- `#explore` discovers components.
- `#component/<id>` opens a shareable component detail.
- `#remix/<id>` customizes and saves a local component variation.
- `#playground/<id>` continues the component in the isolated Playground.

The current Codely AI panel is a local rule-based helper, not a connected generative AI provider. See [`CODELY_ARCHITECTURE.md`](CODELY_ARCHITECTURE.md) for the server boundary required before adding provider credentials.
