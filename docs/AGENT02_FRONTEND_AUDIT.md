# Agent 02 frontend product audit

Updated: 2026-12-11  
Branch: `codex/agent02-frontend-checkpoint`  
Evidence: source inspection, `npm test`, `npm run check`, and the authenticated Playwright suite.

| Product area | Status | Actual behavior and highest-priority gap |
|---|---|---|
| Homepage | Working | Primary routes and framework support render in all themes; product metadata now uses the verified 809-record count. |
| Navigation | Working | Hash routing, sidebar, skip link and command/search entry points work; no new navigation category was added. |
| Dashboard | Working locally | Local projects and saved resources render; account/client workspace data is not connected. |
| UI Library | Working | 809 recipe records are discoverable and validation-clean. |
| Component discovery | Working | Category/search/style/motion/framework discovery is present across Library and Explorer; recently viewed is not implemented. |
| Component previews | Working | Modern and legacy previews use the sandbox contract; no `allow-same-origin`. |
| Component customization | Working, bounded | Accent, background and supported component controls update real previews; availability varies by recipe. |
| Ask Codely | Partial | Deterministic registry answers work; hosted provider behavior needs an owner key and Agent 01’s unintegrated stabilization branch. |
| AI Studio | Partial | Seven deterministic modes, cancel/retry, history and sandbox preview work; AI-3 progress/usage/provenance contract is not integrated here. |
| Prompts | Working portable workflow | Forty-two prompts, bounded context and Markdown downloads work; these are manual instructions, not native agent connections. |
| Remix | Working | Saved local component variations open in Playground. |
| Playground | Working | Isolated preview, code editing, errors, versions and visual controls pass browser checks. |
| Component Factory | Working CLI foundation | Validation/runtime/Knowledge checks pass; provenance, screenshot and full publication gates remain incomplete. |
| Website Creator | Working locally | Three multi-page website kits, edits, responsive preview, recovery, revisions and configuration exports work. |
| Funnel Creator | Working locally | Two connected three-page funnels work; forms are explicitly display-only. |
| Background Maker | Not a dedicated product yet | The misleading link to Mascot Studio was removed. Background resources exist, but no independent saved background-maker workflow is claimed. |
| Gradient Maker | Working inside Creator | Color stops and angle update the real project preview and supported configuration export. |
| Design Systems | Partial | Creator directions and local Brand Kits work; professional Brand Vault UI is not connected. |
| Codely 2050 | Partial/conceptual | Valid concepts and prompts exist; do not represent them as complete exported applications. |
| Codely OS | Partial | Existing workspace pages share navigation and local stores, but do not form a cloud-synchronized operating system. |
| Codely Vibe | Partial | Project-aware portable briefs and continuation prompts work; full application planning and Agent Pack inspection are pending. |
| Blueprint | Engine only | Canonical standalone/Blueprint compiler is tested, but Creator blocks are not approved Smart Blocks and UI download remains disabled. |
| Agent Packs | Backend branch only | Agent 01 implements the validated standalone engine on `origin/codex/agent01-ai-stabilization`; this branch does not claim integration. |
| Professional workspace | Backend foundation only | Client/brand/brief/preview/feedback/approval contracts exist on main; Agent 02 UI is pending. |
| About page | Working | Approved identity, story, letter, mission, vision, struggles, values, promise, audiences, ecosystem, factual timeline and honest feedback status pass browser checks. |

## Resource-count reconciliation

The former 809-source versus 329-runtime wording is no longer a current runtime discrepancy. `npm run check` verifies 809 source records, 809 runtime-index records and 57 chunks. The number 329 remains only a historical independently reviewed baseline in planning documentation; it must not be presented as the current runtime count. The stale 473-record public metadata was corrected in this checkpoint.

## Cross-agent dependencies

- Agent 01: AI-3/AI-4 contract, project-sync transport, Project Context Composer and standalone Agent Pack engine are pushed through `385a8e4` but are not integrated here.
- Agent 03: reconciliation branch/package remains unavailable; combined acceptance testing is blocked.
- Frontend continuation: consume those modules only after authorized integration, then verify account conflicts, AI provenance/usage/progress, and Agent Pack contents in the browser.

## Existing intermittent test behavior

One final browser rerun briefly failed the pre-existing `admin account search and paging fit at 360px` width assertion. No admin or CSS file changed, and an immediate identical rerun passed the complete suite. Treat this as an existing timing/scrollbar-sensitive assertion to isolate in a future admin-test hardening batch, not as evidence that this frontend checkpoint regressed the admin layout.

