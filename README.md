# Codely UI Library

Codely is an AI-powered UI library and visual builder that helps creators discover, customize, test, and export production-ready web interfaces without starting from scratch.

- 809 original components in 57 categories (buttons, heroes, pricing, forms, auth, dashboards, empty states, bento grids and more)
- Live, sandboxed previews at 7 device sizes and 3 backgrounds
- Playground with visual controls, undo/redo, saved versions and a console
- AI Studio with 7 modes (generate, remix, repair, explain, convert, brand, page). Runs in demo mode until you add an API key on the server
- Projects, collections, favorites and brand kits (stored in the browser)
- Export to HTML/CSS/JS, React, TypeScript React, Next.js (App Router), Systeme.io and Tailwind (where available), one file or a ZIP
- Accessibility checker, 11 lessons, 3 themes (Codely Dark, Midnight Blue, Light)

Plain HTML, CSS and JavaScript. No framework and no build step.

## Run it

You need Node.js 20 or newer (https://nodejs.org).

```bash
npm install        # only needed for AI Studio with a real model, and for the browser tests
npm start          # http://localhost:8080
```

Codely always runs at **http://localhost:8080**. If port 8080 is already in use, `npm start` stops with a message instead of picking another port: close the other program (often an earlier `npm start` window) and run it again. The Claude desktop preview uses `.claude/launch.json`, which pins the same port.

`node serve.js . 8080` works too, without `npm install`. Opening `index.html` directly mostly works, but AI Studio stays in demo mode and some browsers block features on `file://` pages.

### Connect a real AI model (optional)

Codely's AI (the "Ask Codely AI" chat agent and AI Studio) is provider-independent. Google Gemini is the default; Anthropic Claude also works.

1. Copy `.env.example` to `.env`.
2. Set `GEMINI_API_KEY` to a key from Google AI Studio (https://aistudio.google.com/apikey), or set `ANTHROPIC_API_KEY` instead.
3. Run `npm start` (`npm install` is only needed for Claude). The terminal prints "AI Studio: connected to Google Gemini (...)".

The key is read only by `serve.js` on your machine. The browser never sees it. Without a key, the chat answers with Codely's built-in rules and AI Studio runs in demo mode.

### Environment variables

| Variable | Default | What it does |
|---|---|---|
| `CODELY_AI_PROVIDER` | empty (auto) | `gemini`, `anthropic`, `openai`, `deepseek`, `ollama` or `none`. Empty picks the first configured provider, Gemini first. |
| `GEMINI_API_KEY` | empty | Enables the AI agent and AI Studio with Google Gemini. |
| `ANTHROPIC_API_KEY` | empty | Enables them with Anthropic Claude. |
| `CODELY_AI_MODEL` | `gemini-3.5-flash-lite` (Gemini) / `claude-opus-5-5` (Claude) | Model id for the chosen provider. |
| `CODELY_AI_THINKING` | empty | Gemini only: `minimal`, `low`, `medium` or `high` thinking. Empty uses the model default. |
| `CODELY_AI_RATE_LIMIT` | `20` | AI requests allowed per IP per minute. |
| `CODELY_AI_ACCOUNT_DAILY_REQUESTS` | `20` | Development hosted-AI allowance per account per UTC day; in-memory, not billing. |
| `CODELY_AI_DAILY_REQUESTS` | `500` | Development hosted-AI allowance for this server process per UTC day. |
| `HOST` | `127.0.0.1` | Address the server listens on. Keep it local unless you put HTTPS in front. |
| `PORT` | `8080` | Port, when not given on the command line. |

### Accounts and paid access

The app is members-only. Member requests, password hashes, paid-access end dates and sessions are managed by `server/auth.js`; account data stays in `.data/accounts.json` and is never served as a static file. Create the first administrator with `node tools/create-admin.js you@example.com`, then use `#admin` to create paid member accounts, approve access requests with a duration, or confirm renewals. When paid access ends, existing member sessions close and sign-in explains that an administrator must confirm the renewal. Existing accounts without an end date remain active until an administrator assigns one.

## Files

- `index.html` — application shell and script loading order.
- `style.css`, `lab.css` — application and laboratory styles.
- `app.js`, `lab.js` — routing, views, generator drawer, chat, and lab features.
- `recipes-1.js` through `recipes-22.js` — editable component recipe sources (809 components; `index.html` loads them directly so the platform views have full source).
- `data/runtime-index.js` — generated lightweight discovery metadata (factory output; not loaded by `index.html` right now).
- `data/chunks/` — generated per-category source for on-demand loading (factory output).
- `runtime-loader.js` — browser-side on-demand source loader.
- `data/product-registry.json` — truthful status and dependency record for the six core products.
- `PRODUCT.md`, `CODELY_ARCHITECTURE.md`, `CODELY_MASTER_PLAN.md` — durable product and architecture context.
- `favicon.svg`, `mascot.webp` — application artwork.
- `codely-brand/` — reusable logo and mascot source assets.
- `serve.js` — local server for the app and the AI Studio endpoint (`createServer(folder)` is used by `tools/server-check.js`).
- `core/`, `platform/`, `content/`, `platform.css` — platform modules and views (library, workspace, AI Studio, Learn).
- `core/color.js`, `core/paint.js`, `core/gradient.js`, `core/bg-engines.js`, `core/background.js`, `content/*-presets.js`, `platform/studio-*.js`, `platform-studio.css` — Codely Studio (Gradient Maker and Background Maker, routes `#create…`). See `docs/CODELY_STUDIO.md`.
- `server/ai-provider.js` — server-side AI provider; `tests/` — unit, server, lint and browser tests.

## Commands

| Command | What it does |
|---|---|
| `npm start` | Runs the app and the AI endpoint on port 8080. |
| `npm test` | Unit and server tests (Node's built-in test runner). No browser needed. |
| `npm run lint` | Checks that every JS file parses, recipe names are unique, recipe JS runs, and no file contains an API key. |
| `npm run check` | Factory, runtime, ecosystem and dev-server checks. |
| `npm run export:check` | Validates honest direct-file, HTTP and framework runtime requirements for current exports. |
| `npm run e2e:studio` | Browser checks for Codely Studio (same setup as `npm run e2e`). |
| `npm run e2e` | Browser test of the main flows. First run `npx playwright install chromium`, or set `CHROME_PATH` to your Chrome. |
| `npm run beta:init -- <private-folder>` | Creates an empty purpose-marked beta data directory outside the repository. |
| `npm run beta:invite -- <count> <private-folder>` | Generates private beta invitation codes and server-side hashes outside the repository. |
| `npm run beta:preflight -- http://localhost:8080` | Audits a deliberately activated beta instance without changing its data. |

### Controlled beta mode

Beta infrastructure is present but inactive unless `CODELY_BETA=1` and the complete fail-closed configuration in `docs/beta/BETA_OPERATIONS.md` is supplied. It uses a separate synthetic `codely-beta*` data directory, invitation-only temporary credentials, server-enforced access dates and demo AI. It never uses founder data, opens public registration, activates payments or deploys the application by itself.

## Architecture
Add a call like this to the appropriate recipe file. The recipe files are the editable source of truth; do not add them to `index.html`.

```
index.html            App shell. Loads CSS, recipe files, core modules, platform views, then lab.js and app.js
platform.css          Design tokens (--c-*, --sp-*, --radius-*, ...), themes, and all .cx-* platform UI
style.css, lab.css    The original Codely look and the "lab" layer (mascot, intro, X-Ray, showcase)

core/                 Pure modules. Work in the browser (window.Codely*) and in Node (require) for tests
  registry.js         Normalizes recipes into component records (id, group, tags, frameworks, a11y, compat)
  convert.js          HTML -> React / TSX / Next.js / Systeme.io / Tailwind export, README builder
  sandbox.js          Builds isolated preview documents (sandboxed iframe + CSP + error bridge)
  store.js            Local workspace: favorites, collections, projects + versions, brand kits, AI history
  a11y.js             Accessibility audit that runs inside the preview
  brand.js            Contrast maths, design tokens, CSS/JSON/Tailwind export, apply-to-code
  customize.js        Finds the visual controls a component supports and applies them
  ai.js               Result schema + validation, demo engine for all 7 modes, server/demo providers
  ai-contract.js      Versioned Studio/chat readiness, progress, usage, provenance and error metadata
  project-context.js  Bounded canonical project + Project Brain context and Design Lock
  zip.js              Small ZIP writer for downloads

platform/             Views. Each registers on window.CX.views and renders into #app
  shell.js            CX helpers: router hook, toasts, dialogs, menus, preview stage, cards, themes, Ctrl+K
  library.js          Home, component explorer, templates, component detail page, ZIP export
  workspace.js        Playground, dashboard, projects, collections, favorites, brand kits, settings, a11y tool, share links
  studio.js           AI Studio, learning center, pricing, about

content/learn.js      Lessons (data only)
content/tailwind.js   Hand-written Tailwind versions keyed by component id (fills `tw` on matching recipes)
recipes-1..9.js       Component recipes: R({c, n, d, l, s, h, css, js, p, tw, tags})
lab.js, app.js        The original app (classic library, drawer, chat, lab views). app.js calls CX.tryRoute first

core/agent-client.js  Ask Codely AI client: status, library-grounded context, SSE streaming, safe markdown
serve.js              Static server with security headers + /api/ai, /api/ai/status and /api/ai/chat (SSE)
server/ai-provider.js AI Studio prompts, structured JSON output, validation, refusal handling
server/ai/index.js    Provider registry (CODELY_AI_PROVIDER): picks Gemini or Claude, one adapter interface
server/ai/providers/  gemini.js (REST), anthropic.js (SDK), openai-compatible.js (OpenAI, DeepSeek, Ollama)
server/ai/agent.js    Codely AI orchestrator: instant registry answers, retrieval, bounded tool loop, link checks
server/ai/tools.js    Read-only agent tools over the Knowledge Core; server/ai/identity.js = Codely AI identity
server/knowledge/     Codely Knowledge Core + search (see docs/CODELY_AI_ARCHITECTURE.md); npm run knowledge:sync
server/agent-pack.js  Compiler-backed standalone Agent Pack generator with hashes and truthful limitations
server/auth.js        Member/admin accounts, sessions, access requests, paid-access expiry and renewals
tests/                node:test unit/server tests, lint script, Playwright e2e
```

Routing: everything is a hash route (`#components`, `#component/<id>`, `#playground/<id>`, `#projects/<id>`, `#ai?mode=remix&component=<id>`, ...). New routes are handled by `CX.tryRoute` in `platform/shell.js`. Older routes (`#library`, `#category-*`, `#explore`, `#finder`, `#studio`, ...) still go to `app.js` and `lab.js`.

## Add a component

Add a call to a recipes file (or a new `recipes-10.js` with a script tag in `index.html` before the `core/` scripts):

```js
R({c:'buttons', n:'My Button', d:'Short description', l:'Easy', s:'.my-btn', tags:['cta'],
   h:`<a href="#" class="my-btn">Click</a>`,
   css:`.my-btn{background:#B9F36B;color:#151719}`,
   js:``, p:'center'});
```

- `c` category key, `n` unique name (the id comes from it), `l` Easy/Medium/Advanced, `p` 'center' or 'full', `s` the main selector (enables visual controls), optional `tw` Tailwind markup.
- Use `#B9F36B` / `rgba(185,243,107,x)` for the accent and `#151719` for ink, so colour controls and brand kits can swap them.
- `{{IMG}}` becomes a placeholder image in previews.
- Prefix every class, wrap JS in `(function(){ ... })();`, and add a `prefers-reduced-motion` block for animation.
- Run `npm run lint` and `npm test`. To refresh the factory data, run `npm run components:export` and then `npm run check`.

To add a Tailwind version to an existing component without touching its recipe file, add an entry to `content/tailwind.js` (key = component id). `npm test` checks each entry maps to a real component, has balanced tags and no scripts or inline styles.

New categories go in a `window.CL_CATS.push({...})` at the top of a recipes file (see `recipes-9.js`).

## Security notes

- Previews run in `<iframe sandbox="allow-scripts">` without `allow-same-origin`, so preview code has an opaque origin and cannot read Codely's storage, cookies or DOM. A CSP inside each preview blocks network requests (`connect-src 'none'`) and form posts. Errors reach the app through `postMessage` with a per-frame token, and the app checks the message source.
- The API key lives only in `.env` on the server. `serve.js` never serves dotfiles, `server/`, `tests/`, `node_modules/` or `package.json`.
- `/api/ai` accepts same-origin JSON only, limits body size (200 KB) and rate (20/min per IP), validates the mode and input, and validates the model's output against a JSON schema before returning it.
- AI results are always labelled, shown in the sandbox first, and come with an accessibility check.
- `serve.js` sends a Content-Security-Policy, `nosniff`, `X-Frame-Options`, `Referrer-Policy` and `Permissions-Policy`.
- Every app page and API requires an active server session. Expired, disabled and unapproved members cannot load the application; admin sign-in uses a separate endpoint and shorter sessions.
- Share links contain a read-only copy of the code inside the link itself. Nothing is uploaded.
- Before deploying publicly: put HTTPS in front, replace `codely.example` in `index.html`, `robots.txt` and `sitemap.xml`, and consider adding authentication to `/api/ai` so strangers cannot spend your AI credits.

## What is done and what is next

Done: everything listed at the top, covered by unit, server, security and browser checks.

Dec 9 polish pass: the Playground editor has syntax colouring (a highlighted layer under the textarea, no editor dependency), 26 components now ship a Tailwind version, older-style previews (`#cat/...`, Explorer, Showcase) use the same locked-down sandbox document as the rest of the app, page titles follow the heading on every route, and the Skip to content link no longer triggers the router.

Coming Soon (marked in the app): account-sync UI, durable hosted AI credits, Pro and Team plans, and team sharing. Local Creator projects and brand kits remain stored per browser until the explicit account-sync UX is integrated.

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

Without a configured provider, Codely AI keeps deterministic local registry workflows and labels them honestly. Hosted generation is available only through the authenticated Node server when an owner configures a provider key.
See [`docs/EXPORT_COMPATIBILITY.md`](docs/EXPORT_COMPATIBILITY.md) for the supported direct-file, static-server and framework export workflows.
See `AGENTS.md` for working on this code with an AI coding agent such as Codex.
