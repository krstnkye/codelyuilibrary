# Codely V1 launch specification

**Specification baseline:** `36eead418027e473573005b5e1c67e7e112e77a8`
**Audit checkpoint:** `8a4c5e5502dc96c7cc850d1c3562f97ffa21ff5c`
**Current frontend correction checkpoint:** `7b1f415` (publication commit recorded after final validation)
**Accessibility baseline:** integrated master commits `7ce1449` and `15debf2`; component audit reports 809 components, 0 errors and 0 warnings.
**Production target:** `https://codely.socialsbytine.com`
**Local target:** `http://localhost:8080`

## Product definition

Codely V1 is a members-only creative development platform centered on one connected promise: discover a verified resource, preview it safely, customize it, save the work with an explicit storage destination, and export an implementation that matches the preview. V1 may include beta workflows, but every beta must disclose its persistence, compatibility, service and export limitations before the user relies on it.

V1 does not claim native publishing integrations, global workspace synchronization, automated billing, hosted form submissions, full professional collaboration, or hosted AI when those services are unavailable.

## V1 release scope

### P0 — mandatory

1. Real account/session flow backed by Agent 01's production persistence, with founder accounts preserved.
2. Truthful storage and sync language across Dashboard, Settings, Creator and exports.
3. One comprehensible navigation hierarchy and no labels that imply nonexistent native integrations.
4. Verified component discovery, isolated preview, supported customization and matching export.
5. Creator local recovery plus explicit account project save/reopen/conflict behavior.
6. Production-safe registration/access request, login, account, admin and session-expiration states.
7. Launch resource readiness labels and no blanket “production-ready” claim for unreviewed resources.
8. Accessibility stabilization: inactive overlays, keyboard/focus, reduced motion, responsive layouts and clear errors.
9. Legal, privacy, help/support and feedback entry points appropriate to actual data processing.
10. Complete launch acceptance on the exact deployable commit.

### P1 — important

- Durable favorites, collections, Brand Vault profiles and preferences after Agent 01 publishes the canonical contracts.
- Project-scoped AI Studio history, provenance, cancellation, retry and retention controls.
- Canonical Quality Engine results in Creator before export.
- Agent Pack inspection/download for eligible standalone projects.
- Asset upload and manifest UX.
- Connected Vibe flow from project context to portable instructions.

### P2 — optional enhancements

- Account preference synchronization.
- Improved onboarding and contextual help.
- Curated experimental gallery with explicit Demo/Concept labels.
- Saved platform-guide preferences and export-target recommendations.
- Account activity limited to real events.

### P3 — post-launch

- Professional Client Mode and client-facing previews.
- Team collaboration and approval workflows.
- Native publishing integrations.
- Automated billing and invoices.
- Hosted forms/leads.
- Full notification center.
- Additional application kits and immersive resource expansion.

## Authoritative launch requirements

| ID | Affected module | Current implementation status | Source evidence | Required improvement | Priority | Dependencies | Responsible agent | Acceptance criteria |
|---|---|---|---|---|---|---|---|---|
| LCH-001 | Account Management / Founder Administration | Functional with current repository storage; production migration pending | `platform/account.js`, `server/auth.js`, `CODELY_FEATURE_MATRIX.md:9-10` | Preserve founder/member identities, password hashes, access status and roles during the approved database migration. | P0 | Agent 01 identity migration and rollback plan | Agent 01; Agent 03 verifies | Synthetic migration and founder-record reconciliation pass; no duplicate or lost account; cross-account access denied. |
| LCH-002 | Registration and login | Partially functional | `platform/account.js`, `server/auth.js` | Replace ambiguous payment-matching language with manual access review; add session-expired and service-unavailable recovery. | P0 | Session/entitlement response contract | Agent 02 UI; Agent 01 API; Agent 03 QA | Every auth outcome has a truthful, keyboard-accessible state; local work survives re-authentication. |
| LCH-003 | Dashboard / Settings | Corrected for current capabilities | `platform/workspace.js`, `tests/e2e.js`, correction `7b1f415` | Keep Device, explicit Creator account copy and unavailable Full sync states distinct; add timestamps only when supplied by a verified contract. | P0 integration | Project summary/status contract | Agent 02; Agent 01 API | Current session and actions render from `/api/auth/session`; no server-backed statistic or whole-workspace sync is implied. |
| LCH-004 | Navigation / Codely OS | Partially functional, overly broad | `platform/shell.js:390-470`, audit F-003 | Reduce primary navigation to Discover, Create, Projects and Export; move classic/experimental tools under All tools; rename Platforms to Platform guides. | P0 | Optional product capability registry | Agent 02 + Claude Design | A first-time user reaches discovery, Creator and an existing project in one action; mobile navigation restores focus. |
| LCH-005 | Codely UI | Functional with bounded verification | `platform/library.js`, `core/registry.js`, `data/component-registry.json` | Add per-resource status, validation scope, example-data and compatibility labels. | P0 | Resource evidence fields | Agent 02 UI; Claude Creative metadata; Agent 03 validation | A launch resource exposes source, variant, review state, dependencies, data mode and supported exports. |
| LCH-006 | Component overlays / global shell | Implemented on Agent 02 correction branch | `index.html`, `app.js`, `lab.js`, `tests/e2e.js` | Integrate and independently verify hidden/inert semantics, modal focus trap and trigger restoration. | P0 integration | None | Agent 02; Agent 03 QA | Keyboard and accessibility-tree tests find only the active dialog; Escape/close returns focus. |
| LCH-007 | Component motion | Integrated and validated | `tools/component-factory.js audit`, `7ce1449`, `15debf2` | Preserve the validated recipe/runtime behavior. | P0 preserve | None | Agent 02; Agent 03 QA | Audit remains 809 components, 0 errors, 0 warnings; normal/reduced preview and export checks pass. |
| LCH-008 | Preview/customize/export | Partially functional | `platform/library.js`, `core/customize.js`, `core/convert.js`, `core/sandbox.js` | Prove selected variant and customization state are identical in preview and downloaded source. | P0 | Canonical provenance/export manifest | Agent 02; Agent 01 export contract; Agent 03 QA | Automated fixture compares preview configuration, source attribution and archive contents. |
| LCH-009 | Project Workspaces | Two working but confusing project models | `platform/workspace.js`, `platform/creator.js`, audit F-005 | Name local component workspaces distinctly or converge lists through the canonical project summary. | P0 | Canonical project identity/type schema | Agent 01 contract; Agent 02 UX | Users can identify project type, owner, storage scope, revision and last save before opening it. |
| LCH-010 | Codely Builder / Funnels | Validated beta workflow | `platform/creator.js`, `core/creator.js`, `CODELY_FEATURE_MATRIX.md:35` | Connect approved Smart Blocks, canonical Quality findings and supported exports without enabling unimplemented forms/adapters. | P0 | Smart Block registry, compiler, Quality Engine | Agent 02; Agent 01 contracts; Agent 03 QA | Website and funnel journeys save/reopen across devices, preserve conflicts and produce an independently served ZIP. |
| LCH-011 | Cross-device projects | Integration candidate, not whole-workspace sync | `core/project-sync.js`, `server/projects.js`, feature matrix rows 16-17 | Productionize explicit account project transport and communicate its bounded scope. | P0 | PostgreSQL project repository and session ownership | Agent 01; Agent 02 status UI | Two devices reopen the confirmed revision; stale save yields conflict; local draft remains recoverable. |
| LCH-012 | Favorites / Collections | Device-local only | `core/store.js`, `platform/workspace.js` | Persist through the approved account workspace contract or clearly retain device-only labels. | P1 | Account workspace persistence | Agent 01 API; Agent 02 UI | Cross-device mutations preserve revision/ownership; offline changes never silently replace server state. |
| LCH-013 | Brand Vault / assets | Local brand kits; backend client foundation; UI pending | `platform/workspace.js`, `server/client-workspaces.js`, `docs/CLIENT_WORKSPACE_CONTRACTS.md` | Build private reusable brand profiles and authorized asset handling only after API validation. | P1 | Brand profile and private asset APIs | Agent 01 backend; Agent 02 UI; Claude Design | Logo/palette/type/motion apply to a supported project, survive another device and remain tenant-isolated. |
| LCH-014 | AI Studio / Ask Codely | Partially functional | `platform/studio.js`, `app.js`, `core/ai.js`, feature matrix row 24 | Surface deterministic/provider origin, progress, sources, usage, cancellation, retry and project scope; persist history only through approved APIs. | P1 | AI-3 contract and AI history/retention | Agent 01 API; Agent 02 UI; Agent 03 QA | No simulated response; provider outage keeps deterministic workflow useful; private history is owner-only. |
| LCH-015 | Codely Vibe / Prompts | Portable prompts validated; full Vibe workspace partial | `platform/prompts.js`, `core/prompts.js`, feature matrix row 27 | Connect idea, project context, selected resources, design direction and continuation brief in one guided flow. | P1 | Project Context Composer; approved resources | Agent 02; Agent 01 contracts | A user exports concise/comprehensive instructions with bounded real project context and no secrets. |
| LCH-016 | Agent Packs | Backend engine validated; user-facing workflow pending | `server/agent-pack.js`, feature matrix row 26 | Add eligibility, file inspection, limitations and actual archive download for compiler-ready standalone projects. | P1 | Agent Pack/export endpoint or trusted server call | Agent 01 API; Agent 02 UI; Agent 03 archive QA | Download is enabled only after a valid manifest; extracted files/hashes and preview source match. |
| LCH-017 | Background/Gradient/Design Systems/Motion | Inline controls exist; standalone named products incomplete | `core/creator.js`, `core/customize.js`, `lab.js` | Present these as connected Creator controls until dedicated project-aware tools update canonical config and export. | P1 | Canonical project editing interfaces | Agent 02 + Claude Creative | Every visible control changes project state, preview and export; no decorative save/apply action. |
| LCH-018 | Codely Studio | Legacy Mascot Studio/demo surface, not a unified production studio | `app.js`, `lab.js`, route `#studio` | Rename/label accurately or hide from primary navigation; do not imply a complete creative workspace. | P2 | None | Claude Design + Agent 02 | Label matches actual mascot/demo functionality and route is accessible on mobile. |
| LCH-019 | Codely 2050 | Live implementations plus concepts/prompts | `core/c2050.js`, progress rows 57-59 | Keep Experimental and label every item Demo, Concept, Prompt or Exportable implementation. | P2 | Resource status metadata | Claude Creative; Agent 02 | Concept items cannot trigger implementation-success or unsupported export claims. |
| LCH-020 | Professional Client Mode | Backend foundation validated; frontend not implemented | `server/client-workspaces.js`, feature matrix row 37 | Keep hidden for V1 unless private owner/client journeys and authorization are completed. | P3 | Client workspace APIs and preview grants | Agent 01; Agent 02; Agent 03 | Two-tenant preview, feedback, approval, revocation and handoff pass independent acceptance. |
| LCH-021 | Forms / leads | Display-only forms | `core/creator.js`, `core/compatibility.js`, feature matrix row 32 | Preserve disabled honest previews; enable only with authorized submission service. | P3 | Form/lead service | Agent 01 backend; Agent 02 UX | No preview or export simulates success; real submission covers consent, spam, errors and owner retrieval. |
| LCH-022 | Public marketing / About | About validated; app remains authenticated-first | `platform/studio.js`, `serve.js`, `tests/e2e.js` | Decide public homepage/product/about/legal routes versus protected application routes. | P0 | Deployment routing, content/privacy review | Agent 01 infra; Claude Design; Agent 02 | Public routes expose no private APIs/data; protected routes redirect safely; all public claims match readiness. |
| LCH-023 | Help, feedback and support | Learn content exists; support workflow incomplete | `platform/studio.js`, About feedback copy | Provide searchable help, contact/report path and status expectations without fake chat availability. | P1 | Support channel and privacy handling | Claude Design + Agent 02; Agent 01 endpoint if stored | A user can report a problem, knows what data is sent and receives a real reference/confirmation. |
| LCH-024 | Legal/privacy | Not implemented as launch-complete pages | Existing navigation/content audit | Publish Privacy, Terms and data-deletion guidance for actual auth, AI, project, asset and analytics behavior. | P0 | Legal review and final data inventory | Founder/legal; Agent 01 data map; Agent 02 pages | Links visible before registration and in account; content names processors/retention accurately. |
| LCH-025 | Offline/recovery | Local drafts work; global offline UX incomplete | `core/store.js`, `platform/creator.js`, audit F-010/F-016 | Add global offline/session/degraded states and never discard unsaved work. | P0 | Health/session contracts | Agent 01 API; Agent 02 UI | Network loss during edit preserves local draft; reconnect requires explicit conflict resolution when revisions differ. |
| LCH-026 | Dashboard statistics/activity | Real local counts, no server summary | `platform/workspace.js`, `core/store.js` | Use real account/project summaries with source/freshness; no fake engagement or activity. | P1 | Workspace summary/activity API | Agent 01; Agent 02 | Every statistic traces to authorized records and has an empty/error state. |
| LCH-027 | Production operations | Local Node/Vercel handler validated; final domain not deployed | `serve.js`, `vercel.json`, server tests | Configure domain, TLS, secrets, backups, monitoring and rollback without exposing server files. | P0 | Production infrastructure | Agent 01; Agent 03 verifies | Exact release commit passes health/security/backup restore and rollback rehearsal at the production origin. |
| LCH-028 | Launch validation | Strong current automated baseline, production migration outstanding | tests, `qa/agent03/*`, audit validation | Re-run unit, HTTP/contracts, browser, registry, accessibility, isolation and archive inspection on exact release candidate. | P0 | Consolidated release commit and isolated test data | Agent 03 lead; all agents fix owned defects | Checklist in `CODELY_V1_ACCEPTANCE_CHECKLIST.md` is fully evidenced; no P0 blocker open. |

## Implementation order

1. Agent 01 publishes stable production persistence/capability contracts and migration evidence.
2. Agent 02 corrects truth states, navigation, overlay semantics and save/sync UX without changing schemas.
3. Claude Creative and Agent 02 gate launch resources and resolve motion/export integrity.
4. Agent 02 connects Creator, Quality, Vibe and Agent Pack surfaces only to verified contracts.
5. Claude Design completes public/onboarding/help/legal responsive presentation.
6. Agent 03 validates the exact consolidated release candidate and deployment package.

No public deployment is authorized by this specification.
