# Codely V1 frontend implementation backlog

> **For agentic workers:** REQUIRED SUB-SKILL: use `subagent-driven-development` or `executing-plans` to implement one independently reviewable task at a time.

**Goal:** deliver a truthful, connected, production-ready V1 frontend against Agent 01's verified contracts.

**Architecture:** retain the current vanilla-JavaScript shell, canonical project schema, isolated preview renderer and server APIs. Frontend changes consume versioned capabilities and never create alternative persistence, authentication, export or AI engines.

**Tech stack:** HTML, CSS, browser JavaScript, Node server, `node:test`, current browser harness.

**Spec:** `CODELY_V1_LAUNCH_SPECIFICATION.md`

## Global constraints

- Do not modify authoritative backend contracts without Agent 01 approval.
- Preserve local recovery and explicit conflict handling.
- Never simulate saved, synced, shared, submitted, verified or generated states.
- Keep user/AI code inside the existing sandbox.
- Validate dark, midnight and light themes at desktop and 360 px.
- Add reduced-motion and keyboard evidence for every affected interactive surface.

## Review focus

1. Network loss during save must preserve the complete local draft.
2. Account switching during an async request must never expose or apply another account's data.
3. An unsupported target/resource must be disabled before export, not rejected after a fake success.
4. Closing any overlay must remove it from focus/accessibility trees and restore the trigger.
5. Imported/old project data must migrate additively or fail closed without creating an empty replacement.

## Ordered tasks

| ID | Affected module / files | Current implementation status | Required improvement | Priority | Dependencies | Responsible agent | Acceptance criteria and verification |
|---|---|---|---|---|---|---|---|
| FE-001 | Settings/Dashboard — `platform/workspace.js`; tests `tests/e2e.js` | Implemented on `7b1f415`; integration pending | Preserve current-session rendering and Device / explicit Account copy / unavailable Full sync labels. | P0 integration | LCH-003; future project summary contract | Agent 02 + Agent 01 | Browser tests assert the authenticated account/actions and truthful storage scopes without invented values. |
| FE-002 | Creator save status — `platform/creator.js`; browser QA | Detailed but Creator-specific | Standardize unsaved/local/uploading/account/conflict/failed vocabulary. | P0 | Project summary/revision API | Agent 02 | Browser tests cover success, offline, 401 and 409 without lost drafts. |
| FE-003 | Navigation — `platform/shell.js`; route smoke tests | Platform-guide truth corrected; broad IA deferred | Claude Design implements task-led groups and All tools using `CODELY_CLAUDE_DESIGN_HANDOFF.md`. | P0 | Readiness matrix | Claude Design + Agent 02 | Keyboard/mobile route tests; incomplete modules absent from primary nav. |
| FE-004 | Legacy overlays — `index.html`, `app.js`, `lab.js`, `style.css`; browser tests | Implemented on `7b1f415`; integration pending | Preserve `hidden`/`inert`/ARIA, modal focus trap, Escape and trigger restoration. | P0 integration | None | Closed overlays have no accessible/focusable descendants; open dialog traps focus and Escape closes. |
| FE-005 | Resource readiness — `core/registry.js`, `platform/library.js`, cards/detail | No complete evidence display | Consume status/provenance/data-mode/target metadata. | P0 | A-006 / Agent 01 registry fields | Agent 02 | Cards/detail/export disclose actual readiness and limitations. |
| FE-006 | Preview/customization — `core/customize.js`, `platform/library.js` | Functional per-resource | Make selected variant/customization one state passed to preview/export. | P0 | Stable resource/variant IDs | Agent 02 | Fixture changes color/content/motion, then compares preview code and archive. |
| FE-007 | Export review — Creator and component export UI | Multiple entry points | Add canonical file/dependency/asset/compatibility review. | P0 | A-017 export manifest | Agent 02 | No success until a valid download exists; archive inspection passes. |
| FE-008 | Project index — shell/workspace/Creator | Two project concepts | Present canonical projects and separate device recoveries/component workspaces. | P0 | A-003 project summaries | Agent 02 | Project row shows type, scope, revision and timestamp; owner-only data. |
| FE-009 | Auth states — `platform/account.js`, shell gate | Core auth works | Add expired-session, degraded-service and safe re-authentication UX. | P0 | A-001/A-015 | Agent 02 | Interrupted edit survives; re-auth resumes only after owner confirmation. |
| FE-010 | First-run onboarding — boot UI/lab/shell | Can cover deep links | Make first-run, dismissible and task-based. | P1 | Optional preference API | Agent 02 + Claude Design | Deep link stays intact; returning user is not blocked; keyboard dismissal works. |
| FE-011 | Creator Quality/Smart Blocks — `platform/creator.js` | Engines exist; integration incomplete | Insert approved compatible blocks and show Quality before export. | P1 | Smart Block/Quality contracts | Agent 02 | Insert/reorder/save/reopen/export fixture passes with measured/heuristic labels. |
| FE-012 | AI Studio — `platform/studio.js` | Partial AI-3 presentation | Show mode/origin/progress/tool/source/usage/validation/cancel/retry states. | P1 | AI-3 response/events | Agent 02 | Deterministic and provider cases are distinguishable; cancellation has no late write. |
| FE-013 | AI history/context | Device-local | Add authorized project selector and optional account history controls. | P1 | A-008 conversation/history | Agent 02 | Search/rename/delete/retention work only when API capability is true; otherwise labeled local. |
| FE-014 | Vibe context flow — Prompts/Vibe UI | Portable prompts work | Connect brief, design, resources, requirements and continuation output. | P1 | Context Composer | Agent 02 | Concise/comprehensive packages contain bounded real context and exclude secrets. |
| FE-015 | Agent Pack UI | Not implemented | Add eligibility, contents preview, limitations and real download. | P1 | Agent Pack server contract | Agent 02 | Unsupported project blocked; valid ZIP manifest/hashes inspected. |
| FE-016 | Brand Vault UI | Local kits only; backend foundation exists | Build private profile CRUD, assets and project application. | P1 | Brand/asset contracts | Agent 02 + Claude Design | Two-account isolation; apply/restore survives another device. |
| FE-017 | Public routes — shell/server-facing pages | Authenticated-first | Add public Home, Features, About, Help, Privacy and Terms presentation. | P0 | Agent 01 routing/security; legal copy | Agent 02 + Claude Design | Signed-out public routes load; protected app/admin/API stay protected. |
| FE-018 | Support/feedback | No launch-complete workflow | Add truthful support/report form or authorized external destination. | P1 | Support handling decision/API | Agent 02 + Claude Design | Submission has real destination/reference or is clearly a mail/manual action. |
| FE-019 | Offline/global status — shell | Incomplete | Add online/offline/degraded/session strip and retry affordances. | P0 | Health/session status | Agent 02 | Network emulation tests preserve work and show correct state transitions. |
| FE-020 | Responsive/accessibility polish | Representative coverage only | Correct launch-route mobile, focus, text size, dialog and motion defects. | P0 | Consolidated route list | Agent 02 + Claude Design + Claude Creative | Agent 03 route matrix passes desktop/tablet/mobile, three themes, keyboard and reduced motion. |

## Task execution protocol

For each task:

1. Add or update the narrow automated/browser test and verify the current failure.
2. Implement only the required frontend behavior against an existing verified contract.
3. Run the focused test, then `npm test`, `npm run lint`, `npm run check` and applicable browser suites.
4. Record changed files, actual results, backend dependency and remaining limitation.
5. Commit the single independently reviewable outcome on an Agent 02 branch; Agent 01 integrates after Agent 03 acceptance.

## Recommended first batch

Integrate and independently verify FE-001 and FE-004, then freeze the Project Core summary contract before FE-002/FE-008. Claude Design owns FE-003's broader information-architecture work; Agent 02 retains route wiring and accessibility acceptance.
