# Codely private beta: what testers get

## Source checkpoint

| | Commit |
|---|---|
| Beta branch | `beta/private-preview-7day` (beta lock, notice, membership copy, docs on top of the base) |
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
| Membership page | States the subscription-only model; no prices, no purchase |

## Not available or disabled

- Payments and subscriptions: none exist in the code; nothing can be bought.
- Admin console, admin sign-in, access requests: disabled on the server (404).
- Public client preview links: disabled.
- Codely 2050 gallery and standalone Background / Gradient Maker: not routed in this checkpoint, so not shown.
- Live AI generation, cloud sync between devices, Professional Client Mode, Brand Vault, Agent Pack workspace.

## Known limitations

- Free hosting sleeps after 15 minutes idle; the first visit after that takes about a minute.
- Restarts sign everyone out and erase test data (accounts are re-created from the invitation list).
- Four accessibility flags and a few older lab page headers remain open (see `CODELY_REMAINING_DEFECTS.md`).
- Founder approval of the new About copy is still pending.

## Security controls (server-side, `server/beta.js`)

- Starts only with valid beta dates (max 7 days), invitation hashes and a temporary `codely-beta*` data folder outside the app.
- Refuses to start if any API key, database URL, payment key, founder data path, live AI provider or open sign-up is configured.
- Tester accounts are synthetic (`testerNN@beta.codely`), role "user", expire at the beta end, and are seeded fresh at each boot.
- Admin, sign-up and client-preview routes return 404; internal docs, tools, QA and factory files are not served.
- Existing protections stay: scrypt passwords, HttpOnly SameSite=Strict secure cookies, CSRF double submit, rate limits and per-account lockout, CSP, no files without a session.
- After the end date every route answers 410 "beta has ended"; before the start, 403 "opens soon".
- `noindex` on every response, `robots.txt` disallows all, HSTS over HTTPS.

## Cost

Render free web service: $0. One service running all week uses about 170 of the 750 free instance hours in a month. Without a payment method on the Render workspace, exceeding free bandwidth suspends the service instead of billing. Google Forms: free.
