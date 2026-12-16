# Notes for coding agents (Codex, Claude Code, etc.)

Read `README.md` first for the architecture. These are the rules that keep Codely working.

## Multi-agent coordination

Before starting a batch, fetch Git and read `CODELY_FEATURE_MATRIX.md`, `CODELY_PROGRESS.md`, `CODELY_TASK_OWNERSHIP.md`, `CODELY_INTEGRATION_CONTRACTS.md`, and `CODELY_HANDOFF.md`. Claim the batch and any shared files in `CODELY_TASK_OWNERSHIP.md` before editing them. Work on a separate branch or worktree, record validated commits in `CODELY_PROGRESS.md`, and never merge another agent's branch or resolve its conflicts without an authorized integration step.

Read `CODELY_MASTER_PLAN.md` for the approved product scope and `CODELY_NEXT_STEPS.md` for the current continuation point. Treat unmerged review patches as proposals until they are validated against the live branch.

## Ground rules

- Run the app with `npm start`: it always serves http://localhost:8080. Do not move Codely to another port (sign-in cookies and bookmarks belong to localhost:8080). If 8080 is busy, stop the other program. `.claude/launch.json` pins 8080 for the Claude desktop preview.
- Commit and push finished work to `main` as you go, not only at the end. The owner continues on other accounts and devices when usage limits are reached, and GitHub is the only shared copy.
- Stay vanilla: plain HTML, CSS and ES5-style JavaScript (`var`, `function`), no framework, no bundler, no TypeScript in the app. Node code in `serve.js`, `server/` and `tests/` may use modern syntax.
- Do not rename or remove existing routes, recipe names, localStorage keys or `window.*` APIs. Other code and users' saved data depend on them:
  - localStorage: `codely-ws-v1` (workspace), `codely-fav` (favorites, shared with app.js), `codely-theme`, `codely-motion`, `codely-sound`, `codely-xray`, `codely-intro-seen`, `codely-pg-draft`, `codely-sb-collapsed`, `codely-studio-v1` (Codely Studio designs, favourites, colours, drafts)
  - globals: `CL_R`, `CL_CATS`, `R()`, `CX`, `CL_LAB`, `Codely` (event bus), `Codely*` core modules (incl. `CodelyColor`, `CodelyPaint`, `CodelyGradient`, `CodelyBgEngines`, `CodelyBackground`, `CodelyMotion`), `CODELY_LESSONS`, `CODELY_GRADIENT_PRESETS`, `CODELY_BG_PRESETS`, `CX.studio`
- Never delete user data without a confirm dialog. Imports must add, never overwrite.
- Never put API keys or secrets in client files. AI calls go through `/api/ai` and `/api/ai/chat` in `serve.js`.
- The whole app is members-only. Without a session, `serve.js` sends only the sign-in page (`auth/`) and the files listed in `PUBLIC`; every other file and every `/api/` route answers 401. Never add app code, components or data to `PUBLIC`. Accounts and sessions: `server/auth.js`.
- Never run user or AI code in the main page. Use `CX.stage()` or `CodelySandbox.mount()` (sandboxed iframe). Do not add `allow-same-origin` to the sandbox.
- No fake numbers: no invented user counts, ratings, testimonials, prices or partners. Unfinished features say "Coming Soon" and are disabled, never dead buttons.
- Brand: charcoal `#151719`, lime `#B9F36B`, violet `#A78BFA`, off-white `#F5F5F0`; Space Grotesk / Inter / JetBrains Mono. Use the tokens in `platform.css` (`var(--c-primary)`, `var(--sp-4)`, ...), not raw values.
- Codely's components, copy and mascot are original. Do not copy other products' branding or interfaces.

## Where things go

| Task | File |
|---|---|
| New page/route | a `V['name'] = function (root, r, API) {...}` in a `platform/*.js` file. `r.path`, `r.view`, `r.sub`, `r.q` (query) |
| Shared UI helper | `platform/shell.js` (export on `CX`) |
| Logic that should be unit-tested | `core/*.js` (UMD; no DOM access except in `a11y.js` audit) |
| New component | a recipes file, see README "Add a component" |
| New lesson | `content/learn.js` |
| Tailwind version of an existing component | `content/tailwind.js` |
| Styles for platform UI | `platform.css`, classes prefixed `cx-`. The root wrapper class is `.cxp` (not `.cx`: lab.css uses `.cx`) |
| AI Studio prompts | `server/ai-provider.js`. Result shape: `RESULT_SCHEMA` in `core/ai.js` (keep both in sync) |
| AI provider / model | `server/ai/index.js` + `server/ai/providers/*.js` (one adapter interface; keys only from `.env`) |
| Ask Codely AI chat agent | identity `server/ai/identity.js`, orchestrator `server/ai/agent.js`, read-only tools `server/ai/tools.js`; browser `core/agent-client.js` + `chatSend` in `app.js` |
| Codely Studio (Gradient Maker, Background Maker, future makers) | read `docs/CODELY_STUDIO.md`. Models in `core/gradient.js`, `core/background.js`, `core/bg-engines.js`; views in `platform/studio-*.js`; styles in `platform-studio.css`. Register a new maker with `CX.studio.registerTool` only once it works |
| Codely Knowledge Core (what the AI knows) | `server/knowledge/` (built from recipes, lessons, product registry, `pages.js`). After publishing components run `npm run knowledge:sync`. Never ingest .env, .data, drafts |

Script order in `index.html` matters: recipes, then `content/tailwind.js`, then `core/`, then `content/`, then `platform/shell.js` before the other platform files, then `lab.js`, then `app.js` (which calls `CX.init`).

## UI conventions

- Use `CX.util.esc()` for every piece of text you put into `innerHTML`.
- Dialogs: `CX.dialog`, `CX.confirm`, `CX.prompt`. Menus: `CX.menu`. Toasts: `CX.notify(msg, type)`.
- Every page sets its title with `CX.setMeta(title, description)` and has exactly one `<h1>`.
- Buttons are `<button type="button">`; links that navigate are `<a href="#route">`. Icon-only buttons need `aria-label`.
- Toggle buttons use `aria-pressed`; tabs use `role="tab"` + `aria-selected` and arrow keys.
- Respect reduced motion (`@media (prefers-reduced-motion: reduce)` and `html[data-motion=reduce]`).

## Continuing the Codely AI agent work (any coding agent, e.g. ChatGPT / Codex or Claude)

1. Pull `main`. Read `docs/AI_AGENT_PLAN.md` (phase table, live check, next priorities) and `docs/CODELY_AI_ARCHITECTURE.md` (how it works).
2. Keep the rules in that architecture doc: keys only in `.env`; the model gets read-only tools only (`server/ai/tools.js`); Codely AI never invents components, counts or features; anything that changes data is a user-clicked button; drafts never enter the Knowledge Core.
3. New provider = one file in `server/ai/providers/` implementing `turn`, `streamText`, `generateJSON`, plus one entry in `server/ai/index.js`.
4. New tool = one entry in `TOOLS` in `server/ai/tools.js` with a schema; add a test in `tests/knowledge.test.js`.
5. After changing components run `npm run knowledge:sync`. Then run the checks below, update `docs/AI_AGENT_PLAN.md`, commit and push to `main`.

To use ChatGPT models as Codely AI's brain: in `.env` set `CODELY_AI_PROVIDER=openai`, `OPENAI_API_KEY=...` and `CODELY_AI_MODEL=<an OpenAI model id>`.

## Checks before you finish

```bash
npm run lint
npm test
npm run e2e     # needs Playwright: npx playwright install chromium (or CHROME_PATH=/path/to/chrome)
npm run e2e:studio   # Codely Studio browser checks
```

Also open the app (`npm start`) and look at the pages you changed in all three themes (theme button in the top bar) and at 360px width.

## Continuous contribution integration

- Read `CODELY_CONTINUOUS_INTEGRATION_PROTOCOL.md` and `CODELY_AGENT_SYNC_LOG.md` before importing another agent's work.
- Fetch and inspect the official repository at the start of a session, before a new batch, after each coherent batch, and before handoff. Never assume an unpublished Claude/Codex filesystem is shared.
- Preserve source attribution by cherry-picking or applying an ordered, verified handoff. Record the source branch, full commit, base, conflicts and validation in the sync log.
- Publish validated checkpoints to a dedicated `codex/*` contribution branch and verify the remote hash. Do not modify `main` or the authoritative recovery branch without the established integration approval.
- Never publish secrets, `.env`, private records, private databases, unapproved founder photographs or customer assets. A missing handoff is a documented blocker, not permission to recreate or guess its changes.
