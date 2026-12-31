# Codely task ownership

## Beta release-gate dependency review

Codex 01 owns `codex/beta-release-gate-dependency-review`, based on
`96d09899dfe62cf802e47e4ff02a1c2d20b29a31`. This read-only source
review records the scoped expiry API contract, Codex 02 export-schema handoff,
and durable-host/rollback gates in `docs/beta/BETA_RELEASE_GATE_DEPENDENCIES.md`.
Codex 02 owns browser export implementation; Codex 03 owns independent
combined acceptance. No beta runtime, Render service, founder data, main or
frozen seven-day branch is modified.

## Render host assessment for the inactive beta

Codex 01 owns `codex/beta-render-host-assessment`, a documentation-only branch
from the unchanged `6287318` beta HTTP retention candidate. The batch records
read-only Render inspection and public signed-out preflight in
`docs/beta/RENDER_READINESS.md` and `docs/beta/RENDER_LIVE_ASSESSMENT.md`, plus
coordination evidence. Codex 03 owns independent application acceptance;
Codex 02 retains browser recovery/export ownership. No hosted setting, data,
protected branch, or runtime code is changed in this batch.

## Beta HTTP retention regression

Codex 01 owns `codex/beta-http-retention-regression`, based on the published
workspace-integrity and continuation checkpoints. This batch changes the
disposable `tests/beta-restart.test.js` acceptance drill and beta handoff
evidence only. Codex 02 retains frontend recovery ownership; Codex 03 owns
independent beta application acceptance. No protected branch or live data is
in scope.

## Beta workspace integrity follow-up

Codex 01 owns `codex/beta-workspace-integrity` based on the isolated beta
recovery candidate. This batch changes `server/client-store.js`, adds focused
corruption and failed-write tests, and updates coordination records. It does
not modify the founder data store, main, the frozen beta or any Render service.
Codex 03 owns independent acceptance before integration.

## Beta backup and isolated restore drill

Codex 01 owns `codex/beta-recovery-operations` from the published beta
persistence and expiry candidates. This batch selectively imports the
independently scoped file recovery tool from `2f4df72854858b0dbd02a9be4e6fc245d6016a8f`,
adds a beta-only marker guard and disposable restore tests, and updates beta
operations documents and coordination records. Codex 03 owns independent
acceptance. The generic recovery source is not represented as a PostgreSQL
backup or a live Render retention result.

## Beta individual-expiry response copy

Codex 01 owns `codex/beta-expiry-message`, based on the separate persistence
candidate, for the beta-only branch in `server/auth.js`, its focused HTTP test,
and coordination records. Codex 03 owns independent acceptance. This batch
does not change paid-member renewal behavior or either published beta branch.

## Thirty-day beta persistence and rollback remediation

Codex 01 owns `codex/beta-persistence-rollback-remediation` from
`cfe84ee401772e3f25aaf0e16152602e4aad4f44`. This isolated batch claims
`server/beta.js`, `server/auth.js`, `server/beta-session-store.js`,
`tools/beta-start-gate.js`, `package.json`, focused beta tests,
`docs/beta/RENDER_READINESS.md`, `render.yaml`, and the coordination records.
Codex 02 retains frontend recovery ownership. Codex 03 owns independent
acceptance. Main, the frozen seven-day branch, the published 30-day candidate,
founder data and the Render service are untouched.

## Render readiness evidence

Codex 01 owns `codex/beta-render-readiness` from the unchanged 30-day candidate
`c33604a6ccd0025806b481eef6cc2f1472ff31a0`. This batch claims only
`tests/beta-restart.test.js`, `docs/beta/RENDER_READINESS.md`, this tracker
and `CODELY_PROGRESS.md`. It does not alter the beta runtime, frozen branch,
Render service, founder data or production. Codex 03 owns independent review.

## Isolated 30-day beta candidate

Codex 01 owns `beta/private-preview-30day` from existing preparation
`75b6effb4ff689816f363c55c7537cdf21f8c007`. This batch claims only
`server/beta.js`, `beta/beta.js`, `tools/beta-preflight.js`, beta tests,
`render.yaml`, `serve.js`, `CODELY_PROGRESS.md` and `docs/beta/`. The frozen `beta/private-preview-7day`, main,
founder data and any deployed service remain unchanged. Codex 03 must
independently accept the published candidate before activation.

This registry prevents simultaneous incompatible work. Claim a batch before editing; completed batches move to `CODELY_PROGRESS.md`.

Updated: 2026-12-13

## Active agents

| Agent | Branch / worktree | Current batch | State |
|---|---|---|---|
| Agent 01 — Principal Systems Engineer | `codex/codely-client-foundations` / attached isolated worktree | Milestone 5 professional client vertical slice | Integrated into `main` at `5cdbb02`; code and documentation locks released for Agent 02 consumption |
| Agent 01 — Systems stabilization | `codex/agent01-ai-stabilization` after `d7561a8` | Agent 03 acceptance follow-up: cancellation, late-write reporting and source reconciliation | Corrections and full regression complete; transfer checkpoint in progress |
| Agent 02 — Principal Creative Product Engineer | `codex/agent02-frontend-checkpoint` through `8259991` | Frontend truth, About completion and recoverable transfer checkpoint | Integrated locally into `main`; frontend locks released after combined validation |
| Agent 03 — Reconciliation and QA | `codex/agent03-reconciliation` / `b3d2780` | Batch 2 semantic reconciliation, independent QA and transfer | 30 entries classified; no backend production conflict; additional two-account test remains on its branch |
| Agent 02 — Consolidated frontend preparation | `codex/agent02-consolidated-frontend` / `7df56f5` plus final docs | Explicit account-sync UX, frontend audit, Agent 03 handoff and sanitized transfer | Account workflow validated; owns focused Creator/tests/entry-point and Agent 02 documents until transfer refresh; no backend/schema ownership |
| Authorized master recovery | `codex/codely-master-recovery` from `57a9887` | Reconcile accessible Agent 01, Agent 02 and selective Agent 03 work | Integration and combined validation complete locally; founder testing/package delivery remain; `main` is unchanged |
| Agent 01 — Final master QA incorporation | `codex/codely-master-recovery` after `f0bbba0` | Incorporate recovered Agent 03 QA sources and historical reports, run combined validation, refresh founder package | Completed and validated; documentation/packaging lock released after final checkpoint; no production/UI files changed |
| Agent 01 — Final browser acceptance integration | `codex/codely-master-recovery` after `fbc6032` | Integrated Agent 02 commits `f7e7cf0..dc84b86`; validated both browser suites and unified contracts | Completed and published to the authorized recovery branch; application, test and master-record locks released |
| Agent 01 — Knowledge Core master integration | `codex/codely-master-recovery` from `2b4a3d6` | Integrate validated `codex/agent01-knowledge-core-corrections`, refresh the unified installation/package, run combined acceptance and publish the recovery branch | Completed, validated and published to the authorized recovery branch; all integration locks released; Agent 02 recipes and accessibility/browser work remain untouched |
| Agent 02 — Accessibility stabilization | `codex/agent02-final-accessibility-stabilization` from `36eead4` | Stable animation acceptance, reduced-motion browser coverage and the 69-recipe audit remediation | Integrated into master recovery; implementation and generated-artifact locks released after combined validation |
| Agent 02 — Pre-launch frontend corrections | `codex/agent02-prelaunch-frontend-corrections` from integrated master `30789df` | Authentication Settings truth, legacy dialog accessibility, platform-guide/data-scope labels, V1 specs and frontend Project Core proposal | Runtime batch complete at `7b1f415`; validation/publication in progress; no backend, schema or database ownership |
| Agent 01 — Knowledge Core corrections | `codex/agent01-knowledge-core-corrections` from `2b4a3d6` | Complete the four incomplete Codely 2050 experiences and regenerate Knowledge artifacts | Completed at `ceef1cc`; validation and documentation finished, locks released for authorized master integration; no recipe, platform or browser-test files changed |
| Agent 01 — Final Milestone 3.5 integration | `codex/codely-master-recovery` from `36eead4` | Integrate Agent 02 accessibility stabilization, regenerate unified delivery, run complete acceptance and publish recovery branch | Completed and published; integration, generated-artifact, documentation and packaging locks released for independent Agent 03 acceptance |
| Agent 01 — Final frontend integration | `codex/codely-master-recovery` from `30789df` | Integrate Agent 02 prelaunch frontend corrections, run combined acceptance, refresh unified delivery and publish recovery branch | Completed and validated; master integration and QA-harness locks release after packaging/publication |
| Agent 01 — Milestone 3.6B database foundation | `codex/milestone-3-6b-database-foundation` / `fdbcbb8` from `e55e877` | Provider-independent persistence contracts, PostgreSQL migrations, environment guards and synthetic tests | Separate foundation contribution published; not active in founder master. Complete adapters and current isolated PostgreSQL/two-instance validation remain required before integration; real data remains untouched |
| Agent 02 — Milestone 3.6 frontend sync foundation | `codex/agent02-milestone-3-6-frontend-sync-foundation` / `9f54585` from `8deae09` | Reusable Project Core sync-state consumer, truthful Creator status UI and focused frontend acceptance | Implementation and full validation complete; ready for isolated integration. No server, schema, migration or database ownership |
| Claude 2 — Strict product audit, UX remediation and motion fixes | `claude/strict-product-audit` from `8deae09` | Header/sidebar, Code Checker/Doctor, homepage, six reduced-motion recipes, audit documents, component expansion plan | Active; claims the edited lines in `app.js` (sidebar, legacy tools), `lab.js` (top-bar preferences icon), `platform/account.js` (header chip), an appended block at the end of `platform.css`, `recipes-1.js`/`recipes-7.js` (six named recipes) and the new `CODELY_*` audit documents |
| Agent 01 — Milestone 3.6A persistence inventory | `codex/milestone-3-6a-persistence-inventory` from `36eead4` | Read-only persistence inventory, masked founder-data discovery, real-data audit and centralized database/migration architecture planning | Completed and integrated as documentation only; no production code, stored record, database, cloud service or deployment changed |
| Agent 01 — Founder environment stabilization | `codex/founder-environment-stabilization` from `e55e877` | Explicit founder/recovery/synthetic environments, startup guards, safe environment disclosure and reproducible Windows founder startup | Completed and validated; private data remained outside Git. Source locks released for authorized master integration |
| Agent 02 — Combined frontend integration | `codex/combined-frontend-integration` from `2616802` | Reconcile published Frontend Sync, functional-excellence and search-intelligence contributions; stage Claude strict-audit contribution after verified handoff | Validated through `214d0ad`; published and ready for independent acceptance. Claude source remains blocked because `handoff/claude-strict-audit/` is unavailable |
| Agent 02 — Functional excellence | `codex/agent02-functional-excellence` from `e55e877` | Recently Used correctness, shared licensed font catalog, functional Playground/Brand Kit controls, Code Doctor, accessibility guidance, opt-in sound and Mascot Studio synchronization | Implemented and validated; publication checkpoint ready. Search intelligence is **BLOCKED — awaiting Agent 03 handoff**. Claude Design retains broader layouts, navigation and visual-system ownership |

## Shared-file ownership

| Area | Default owner | Coordination rule |
|---|---|---|
| `server/`, authentication, API security, persistence adapters | Agent 01 | Agent 02 submits an interface requirement before backend changes |
| `schemas/`, project/resource/Smart Block contracts | Agent 01 | Agent 02 reviews consumer needs; no parallel schema |
| `core/project.js`, future server project adapters | Agent 01 | Versioned changes only; backward-compatible migration required |
| `platform/`, user-facing product views, `platform.css` | Agent 02 | Agent 01 changes only for a documented security/integration requirement |
| Component and page visual implementation | Agent 02 | Factory gates and registry invariants remain mandatory |
| `index.html`, `app.js`, `lab.js`, routing and global script order | Batch owner must be explicitly recorded | These are shared entry points; never edit concurrently |
| `core/store.js`, `core/convert.js`, `core/sandbox.js` | Explicit per-batch claim | Shared local data/export/rendering boundaries; review both agents' callers |
| `package.json`, lockfiles, deployment config | Agent 01 | Agent 02 requests dependencies; no dependency added without repository need |
| `CODELY_ARCHITECTURE.md` and coordination records | Agent 01 maintains structure; both contribute evidence | Resolve facts from code/tests, not competing plans |
| `CODELY_MASTER_PLAN.md` | Product owner / authorized integration | Do not rewrite the roadmap independently |

## Current locks

- Codex 01 owns the isolated `codex/beta-30-day-extension-prep` beta-duration configuration, preservation-safe tester seeding, focused tests and beta documentation. The frozen `beta/private-preview-7day` branch and any deployed environment remain unchanged.
- Agent 02's combined frontend integration temporarily owns `app.js`, `index.html`, `lab.js`, `lab.css`, `platform/library.js`, `platform/shell.js`, `platform/workspace.js`, `core/a11y.js`, `core/activity.js`, `core/code-doctor.js`, `core/fonts.js`, `core/registry.js`, `core/search-intelligence.js`, `server/knowledge/core.js`, `server/knowledge/search.js` and focused tests while reconciling already-published contributions. It does not own backend persistence, schemas, authentication or Claude files that have not been supplied.
- Agent 02's frontend-only persistence-state module, narrow Creator sync-status presentation, one additive script include and focused tests are complete. Claude Design retains navigation, global header/search, dashboard composition and shared visual-system ownership; this contribution adds no competing redesign.
- Milestone 3.6A completed the seven persistence/audit/planning documents and coordinated status records. Its documentation locks are released after validation; application code, schemas, stored records, `.data`, synthetic fixtures and Agent 02 accessibility files were not modified.
- Knowledge Core implementation, test and master-delivery locks are released after combined validation and publication. Agent 02 retains exclusive ownership of its interrupted recipe accessibility and browser-locator work.
- The Knowledge Core correction batch completed `kinetic-type`, `depth-map`, `sound-garden` and `topology` as coherent v2 prompt-only blueprints. Its definition, derived-data, focused-test and coordination locks are released; Agent 02's recipes, application UI and browser acceptance files were untouched.
- Final browser acceptance integration consumed the exact `origin/codex/agent02-final-browser-acceptance` range and released all application, test and master-record locks after 123/123, 29/29, 19/19, maintained-browser and remote-publication verification.
- The authorized `codex/codely-master-recovery` integration owns coordination records and packaging until founder review finishes. `main` remains unchanged.
- Agent 01's stabilization files and Agent 02's focused frontend files are merged; their former branch locks are released. Future edits require a new recorded batch.
- Agent 01 continues to maintain the versioned contracts in `core/ai-contract.js`, `core/project-context.js`, `core/project-sync.js` and `server/agent-pack.js`; compatibility fixes must remain additive unless a migration is approved.
- Agent 01 will not add an Agent Pack download route until a production approved Smart Block registry can resolve every selected Creator resource. Agent 02 owns the resource-backed Creator integration and review/download workflow; Agent 03 owns combined acceptance and archive inspection.
- Agent 03 recovery is available at `b3d2780`. It begins from older `e561208`, changes no production runtime and is being adapted selectively; merging it wholesale would discard newer Agent 01 and Agent 02 work.
- Agent 01 completed this batch's additive client contracts and server boundary at `12b1692`, documented them at `3521dd0`, and integrated both at `5cdbb02`. No Agent 02 frontend file changed; all batch locks are released.
- The frontend stabilization claim from `4e37f85` is integrated into this branch. Its unused broad entry-point locks are closed; the current About batch is limited to `platform/studio.js`, positioning copy in `platform/shell.js`, focused browser tests and checkpoint documentation.
- Agent 01 completed the generated catalog reconciliation at `faac935`; there is no active catalog file lock. The application entry point and frontend views were not changed.
- Agent 01 completed the additive Quality Engine, platform-engine tests and matching contracts at `7fdd408`; there is no active Quality Engine file lock.
- Agent 01 owns Batch 2 changes in the canonical project schema, project API/store, AI request context, Project Brain tests and matching contracts. No user-facing view or global style is included.
- Agent 01 owns this batch's additive resource registry and the matching changes in `server/knowledge/`, `server/ai/`, knowledge-sync tooling/tests, schemas, integration records and verified schema-only corrections in `codely2050/src/experiences-concepts-2.js`. No frontend entry point is included.
- Agent 01 owns the unmerged changes in `serve.js`, `server/auth.js`, `server/project-store.js`, `server/projects.js`, `core/project.js`, and `schemas/project.schema.json` through branch commit `0d41025`.
- Agent 01 completed the Milestone 2 engine files at `1c96a36` and the matching integration contracts at `72dfd82`; there is no active Milestone 2 code or documentation lock. `index.html`, platform views, global styles and routing remain untouched.
- The coordination baseline is committed at `ab36038`; no coordination-document edit is currently locked after this checkpoint update.
- No other file lock is active. Absence of a lock is not permission to overwrite another agent's uncommitted work; fetch and inspect before every batch.

## Agent 02 completed-batch rulings

- Owned frontend files for this batch: `platform/creator.js`, `platform/studio.js`, `platform.css`, and focused creator/About additions in `tests/e2e.js`.
- Shared entry-point claim: `index.html` script order only, to load Agent 01's `core/project.js` plus the new creator modules. Agent 02 will not change `app.js`, `lab.js`, routing internals, `core/store.js`, `core/convert.js`, or `core/sandbox.js` in this batch.
- Persistence ruling: canonical creator projects remain local-first inside the existing `codely-ws-v1` store through `CX.store.setting`; no existing local project is migrated, replaced, or deleted. Account sync remains an explicit future action using Agent 01's API.
- Export ruling: this batch exports only validated project configuration, design tokens, DESIGN.md, and funnel specification. Website source and Blueprint exports remain unavailable until Agent 01 publishes the canonical export manifest contract.

## Dependency request format

An agent requesting shared infrastructure records: workflow, caller, route or module, input, output, permissions, expected errors, scale limit, and acceptance test. The providing agent records the versioned contract in `CODELY_INTEGRATION_CONTRACTS.md` before the consumer invents a substitute.

- Agent 01 completed isolated beta account/session fault remediation in `server/beta.js`, `server/auth.js`, `server/beta-session-store.js`, `serve.js` and focused synthetic tests. No founder data or other agent worktree is included; this batch's file claim is released.

- Agent 01 completed and released the scoped beta account-store atomic rollback follow-up in `server/auth.js` and focused synthetic tests on `codex/beta-account-atomic-rollback`. The previously published `471a74c` candidate remains unchanged; independent QA is pending.

- Agent 01 completed the related account-store outage HTTP guard in `server/auth.js`, `serve.js` and `tests/beta-storage-faults.test.js` on the same isolated branch. Shared file claim is released; no protected branch changed.

- Agent 01 completed and released isolated beta operational reliability changes in `server/project-store.js`, `server/client-store.js`, `server/beta.js`, `server/beta-operations.js`, `server/auth.js`, `server/projects.js`, `server/client-workspaces.js`, `serve.js`, focused synthetic tests and docs on `codex/beta-operational-reliability`. No other worktree or protected branch is in scope; independent QA is pending.

- Agent 01 claims the isolated beta retention fault reacceptance batch in server/beta.js, tools/beta-start-gate.js, tools/beta-recovery.js, targeted synthetic tests and handoff documentation on codex/beta-retention-fault-reacceptance. No protected branch or private data is in scope.
