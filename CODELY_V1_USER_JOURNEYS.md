# Codely V1 user journeys

**Master baseline:** `36eead418027e473573005b5e1c67e7e112e77a8`
**Frontend correction checkpoint:** `7b1f415` (full commit recorded after publication)

## Journey 1 — Discover → Preview → Customize → Save → Export

| ID | Affected module | Current implementation status | Source evidence | Required improvement | Priority | Dependencies | Responsible agent | Acceptance criteria |
|---|---|---|---|---|---|---|---|---|
| JRN-001 | Codely UI discovery | Functional with broad inventory | `platform/library.js`, `core/registry.js` | Search/filter only resources with accurate status and compatibility metadata. | P0 | Resource evidence schema | Agent 02 / Claude Creative | Search result exposes category, motion, framework, status and source. |
| JRN-002 | Resource preview | Functional, isolated | `core/sandbox.js`, `platform/shell.js` | Fix inactive overlay semantics and label example data. | P0 | None | Agent 02 | Preview opens by keyboard, is isolated, and closed UI leaves focus/accessibility tree. |
| JRN-003 | Customization | Partial by resource | `core/customize.js`, component drawer | Show only supported controls and persist selected variant/customization. | P0 | Canonical customization/provenance | Agent 02 | Each changed control produces observable preview and source changes. |
| JRN-004 | Save | Device-local project/favorite/collection paths | `core/store.js`, `platform/workspace.js` | Ask where to save; show Local versus Account destination and confirmation. | P0 | Project/workspace API capability | Agent 01 + Agent 02 | Refresh and another device show only records saved to the stated destination. |
| JRN-005 | Export | Functional for supported formats | `core/convert.js`, ZIP helpers | Include manifest, assets, dependencies and compatibility limitations; compare with preview. | P0 | Export manifest contract | Agent 01 + Agent 02 + Agent 03 | Extracted source renders the selected customized variant and names unresolved assets. |

**Missing connection:** component drawer, modern detail page, Playground and generic Projects overlap. V1 should use one resource detail → customize → save/export path and leave classic tools under All tools.

## Journey 2 — Idea → Blueprint → Design System → Components → Project → Agent Pack

| ID | Affected module | Current implementation status | Source evidence | Required improvement | Priority | Dependencies | Responsible agent | Acceptance criteria |
|---|---|---|---|---|---|---|---|---|
| JRN-006 | Idea/creative brief | Partial deterministic inputs | Creator/Vibe prompt code, `core/project-context.js` | One bounded brief that feeds canonical project context. | P1 | Project Context Composer | Agent 02; Agent 01 contract | Business, audience, objective and constraints appear once in the context preview. |
| JRN-007 | Blueprint | Canonical compiler/Blueprint validated | `core/project-compiler.js`, feature matrix row 29 | Expose actual pages, sections, dependencies and limitations before acceptance. | P1 | Compiler contract | Agent 02 | Blueprint preview and exported `project-config.json` agree. |
| JRN-008 | Design System | Partial Creator integration | `core/creator.js`, `core/brand.js` | Apply/compare/restore while preserving content. | P1 | Canonical project state | Agent 02 / Claude Creative | Tokens, preview, DESIGN.md and export change together; restore returns exact prior revision. |
| JRN-009 | Components / Smart Blocks | Foundation validated; Creator connection incomplete | `core/smart-block.js`, feature matrix row 20 | Insert only compatible approved blocks and show dependency findings. | P1 | Approved Smart Block registry | Agent 01 + Agent 02 | Insert/reorder/remove survives save/reopen and compiler validation. |
| JRN-010 | Project | Creator beta plus account copy | `platform/creator.js`, `core/project-sync.js` | Use canonical account project and visible sync/revision state. | P0 | PostgreSQL project repository | Agent 01 + Agent 02 | Project reopens on a second device; conflicts preserve both drafts. |
| JRN-011 | Agent Pack | Backend engine, UI pending | `server/agent-pack.js` | Eligibility, file selection/inspection, generation progress and real archive download. | P1 | Trusted pack endpoint/export | Agent 01 + Agent 02 | User sees implementation/spec/instruction file types; ZIP hashes and manifest validate. |

**Missing connection:** Vibe/Prompts produce portable instructions, but the complete Agent Pack inspection flow is not yet a primary frontend journey. It must not be represented as a native connection to coding agents.

## Journey 3 — Register → Verify Account → Onboarding → Dashboard → Create Project

| ID | Affected module | Current implementation status | Source evidence | Required improvement | Priority | Dependencies | Responsible agent | Acceptance criteria |
|---|---|---|---|---|---|---|---|---|
| JRN-012 | Registration/access request | Real manual approval workflow | `platform/account.js`, `server/auth.js` | Call it manual access review; define production email/temporary-password delivery. | P0 | Identity/entitlement and authorized email channel | Agent 01 + Agent 02 | Request does not promise automatic payment match; status/error is accessible and rate-limited. |
| JRN-013 | Account verification | Manual admin + temporary password | Auth/admin implementation | Preserve one-time password and forced change; avoid exposing whether arbitrary emails exist. | P0 | Production identity store | Agent 01; Agent 03 | Enumeration, rate-limit, expiry and first-password tests pass. |
| JRN-014 | Onboarding | Boot sequence exists, can obstruct deep links | `index.html`, `lab.js`, audit F-013 | Replace with first-run, dismissible task onboarding; preserve destination. | P1 | Optional preference storage | Claude Design + Agent 02 | Returning user/deep link is never covered; dismissal persists at intended scope. |
| JRN-015 | Dashboard | Honest device-local counts | `platform/workspace.js`, `core/store.js` | Show authorized real summaries and storage freshness, with truthful empty/loading/error states. | P0 | Workspace/project summary API | Agent 01 + Agent 02 | No dummy metrics; each count has source, timestamp and empty state. |
| JRN-016 | Create Project | Real five-kit Creator flow | `platform/creator.js`, Creator tests | Start Website/Funnel clearly; establish account/local destination before first save. | P0 | Project repository/capabilities | Agent 02 | New user reaches editable preview without unnecessary steps and knows storage scope. |

## Journey 4 — Login → Retrieve → Edit → Save → Continue on another device

| ID | Affected module | Current implementation status | Source evidence | Required improvement | Priority | Dependencies | Responsible agent | Acceptance criteria |
|---|---|---|---|---|---|---|---|---|
| JRN-017 | Login/session | Functional current storage | Auth implementation | Production session persistence, expiry and degraded-service states. | P0 | PostgreSQL/session store | Agent 01 + Agent 02 | Correct account opens; expired session preserves draft and requests re-authentication. |
| JRN-018 | Retrieve projects | Explicit account list exists in Creator path | `core/project-sync.js`, `server/projects.js` | Present canonical account project list with type/revision/updated time. | P0 | Project summary API | Agent 01 + Agent 02 | Only owner records appear; archived/invalid records excluded. |
| JRN-019 | Edit/offline draft | Local recovery validated | `platform/creator.js`, `core/store.js` | Show offline/local-save state continuously. | P0 | Health/session status | Agent 02 | Refresh/restart recovers complete draft without mutating confirmed account revision. |
| JRN-020 | Save/conflict | Explicit account save and 409 handling validated | `core/project-sync.js`, project API | Productionize and use consistent status vocabulary. | P0 | Optimistic revision API | Agent 01 + Agent 02 | Late/stale write cannot replace newer revision; duplicate option creates a private new project. |
| JRN-021 | Continue on device B | Validated integration candidate | Existing two-context acceptance | Add production DB and end-user freshness indicators. | P0 | Shared PostgreSQL and deployment | Agent 01; Agent 03 QA | Device B retrieves confirmed revision after login; local-only data is not falsely shown as synced. |

## Cross-journey simplification decisions

1. **Create** opens the canonical Website/Funnel flow; component-only work uses “Component workspace.”
2. **Projects** lists canonical account projects first and device-only recovery separately.
3. **Export** is a stage, not a scattered set of unrelated buttons; it shows readiness, files, assets and limitations.
4. **Platform guides** remain manual instructions, never “integrations.”
5. **All tools** contains classic, experimental and developer utilities; primary navigation stays task-oriented.
6. **Storage badge** appears in every editing surface and uses the same vocabulary.
