# Codely private beta: what testers get

## Source checkpoint

| | Commit |
|---|---|
| Frozen beta branch | `beta/private-preview-7day` at `adbbfdc7a5b5c47e5dce41cbd477d128757775a8` |
| Isolated 30-day candidate | `beta/private-preview-30day`, prepared from `75b6eff` without changing the frozen branch |
| Base | `a021912` on `claude/ui-integration-544b6fa-features`: Claude 2 interface ported onto Codex `544b6fa` |
| Codex base | `544b6fa` = `codex/integration-claude02-components-2200` minus one later docs-only commit (`a1abbac`) |

Codex contributions that are not in `544b6fa` (for example the PostgreSQL work on `codex/milestone-3-6b-*` and `codex/agent03-postgres-*`) are **not** part of the beta. The beta uses the file-based account store in a temporary folder.

## Available to testers

| Area | State in the beta |
|---|---|
| Component library | 2,186 validated components with live previews, filters, search, detail pages and code copy |
| Sections, templates, animations | Browsable, previewable, copyable |
| Playground | Works; drafts stay in the browser |
| Website & Funnel Creator | Partially complete (beta): pages, sections, design tokens, responsive preview, project download. Form submissions are display-only |
| Prompt library | Works (portable prompts to copy into your own AI tool) |
| AI Studio and Ask Codely AI | **Demo mode only.** No live AI model is connected, so no AI costs. Registry-based instant answers work; generation that needs a model reports that AI is off |
| Accessibility checker, Code Checker / Code Doctor | Work locally in the browser |
| Projects, collections, favorites, brand kits | Work, but are reset whenever the free server restarts |
| About page, branding, themes (dark, midnight, light) | Included; founder portrait stays hidden (not approved for publication) |
| Pricing page | Removed (founder rejected Free/Pro/Team). Old `#pricing` links go to My Account. Pricing-table components stay in the library as design resources for users' own sites |

## Not available or disabled

- Payments and subscriptions: none exist in the code; nothing can be bought.
- Admin console, admin sign-in, access requests: disabled on the server (404).
- Public client preview links: disabled.
- Codely 2050 gallery and standalone Background / Gradient Maker: not routed in this checkpoint, so not shown.
- Live AI generation, cloud sync between devices, Professional Client Mode, Brand Vault, Agent Pack workspace.

## Agent 03 beta findings: reconciled against this branch

| Finding | Result here |
|---|---|
| `npm start` hard-codes port 8080 | Confirmed. Render uses `npm run start:beta` = `node serve.js`, which reads `PORT` |
| Build `npm ci --omit=dev --ignore-scripts` | Adopted; lockfile is committed and installs cleanly (8 packages) |
| Node 20+ | `engines` >=20; Render pinned to `NODE_VERSION=22` |
| `HOST=0.0.0.0` | Set; beta mode also defaults to 0.0.0.0 when HOST is unset |
| `CODELY_ALLOW_SIGNUP=0`, `CODELY_AI_PROVIDER=none` | Set explicitly and forced by beta mode; any other value refuses startup |
| HTTPS sessions | Verified: `__Host-` cookies with Secure, HttpOnly, SameSite=Strict; HSTS sent |
| Expired accounts and live sessions | Verified: a signed-in session got 410 on pages, AI and sign-in right after the cutoff |
| Preview isolation | Component previews run in `sandbox="allow-scripts"` iframes without same-origin; public client-preview links are closed |

## Known limitations

- Free hosting sleeps after 15 minutes idle; the first visit after that takes about a minute.
- Restarts sign everyone out and erase test data (accounts are re-created from the invitation list).
- Four accessibility flags and a few older lab page headers remain open (see `CODELY_REMAINING_DEFECTS.md`).
- Founder approval of the new About copy is still pending.

## Security controls (server-side, `server/beta.js`)

- Starts only with ISO UTC beta dates (max 30 days), invitation hashes and a verified `codely-beta*` data folder outside the app.
- Refuses to start if any API key, database URL, payment key, founder data path, live AI provider or open sign-up is configured.
- Tester accounts are synthetic (`testerNN@beta.codely`), role "user", and expire at their authorized end. Restarts preserve records only when the configured data directory itself survives. Removing an invitation disables its account without deleting the record.
- Admin, sign-up and client-preview routes return 404; internal docs, tools, QA and factory files are not served.
- Existing protections stay: scrypt passwords, HttpOnly SameSite=Strict secure cookies, CSRF double submit, rate limits and per-account lockout, CSP, no files without a session.
- At the global cutoff, protected pages and APIs answer 410 "beta has ended"; before the start, 403 "opens soon". Health, robots, config and notice assets remain available.
- `noindex` on every response, `robots.txt` disallows all, HSTS over HTTPS.

## Cost

The current `render.yaml` selects a Free web service but is not deployed by this candidate. Render's [current Free service limits](https://render.com/docs/free) include idle spin-down, ephemeral local files and usage limits. A 30-day data-preserving beta cannot rely on its `/tmp` account store. Confirm the approved durable-storage plan and workspace billing safeguards before activation; do not assume a zero-cost, always-on service.
