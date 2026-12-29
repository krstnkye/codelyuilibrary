# Codely task ownership

## Active URC-02 retry contract batch

Codex 01 owns the isolated `codex/urc02-retry-contract` documentation batch:
`CODELY_MASTER_INTEGRATION_REGISTER.md`, this claim, and
`docs/quality/urc02/ASK_CODELY_RETRY_CONTRACT.md`. Codex 02 owns the
`app.js` chat retry repair on a separate branch. Codex 01 reviews the server
contract and reconciles the completed repair; Codex 03 independently accepts
the exact reconciled application commit. No runtime file is claimed by this
documentation batch. Release the documentation claim after publication.

## Current four-agent stewardship (2026-12-22)

Claude Code 02 is unavailable indefinitely. Its published branches remain preserved; the exact source inventory, overlap rules and handoff are in `docs/quality/urc02/CLAUDE02_RECOVERY_AND_OWNERSHIP.md`. Historical Claude 02 entries below are provenance, not active file claims.

| Active agent | Current ownership | Coordination gate |
|---|---|---|
| Codex 01 | Integration, backend/security, schema, migration and release engineering | Reviews server and shared data contracts; owns final isolated integration candidate |
| Codex 02 | Functional frontend, usability, navigation, Creator/Studio handoff and component UX | Claims shared `app.js`/`platform/` files per batch; coordinates Genome/2050 rendering with Claude Code 01 |
| Claude Code 01 | Design Genome, Codely 2050 creative behavior and design/render fidelity | Claims creative files per batch; coordinates shared schema and UI entry points with Codex 01/02 |
| Codex 03 | Independent QA, security, accessibility and integrated acceptance | Validates exact heads; retains independent ledger and no implementation ownership |

No Claude Code 02 claim remains active. New work starts from fetched refs in isolated branches; existing `codex/claude02-followup` is an unaccepted candidate, not the founder baseline.

Codex 02 claims the Creator Agent Pack review and download workflow in
`server/projects.js`, `core/project-sync.js`, `platform/creator.js`
and focused tests. The endpoint uses the existing engine and session checks.
Codex 01 reviews the server boundary and Codex 03 validates the archive.

Codex 02 owns the follow-up accessibility and export checks on
`codex/claude02-followup` from `08e7948`. Scope covers the date picker,
tooltip, Factory output and 2050 download tests. Codex 03 retains independent
acceptance. The founder preview runs from the separate PR #7 worktree.

Codex 02 owns the 2050 export and Playground transfer repair on
`codex/track-b-creative-repairs` from `383b102`. Claude 02 owns demo visuals.
Codex 03 verifies rendered downloads and navigation before promotion.

This registry prevents simultaneous incompatible work. Claim a batch before editing; completed batches move to `CODELY_PROGRESS.md`.

Updated: 2026-12-20

## Active agents

- **URC-02 reconciliation cycle** — `codex/urc02-reconciliation-cycle` from `a656a11fac30a2918c6aa59947ee8c3cc9aae4ed`; report and coordination record completed, file claim released. Runtime files remain owned by their source branches. Independent acceptance is required before promotion.
- **Design Genome v2 + Codely 2050 integration rehearsal** — `codex/genome-2050-integration-rehearsal`, based on accepted URC-01 `d9b59e2195649b9cc027289cb2eb7336ae009466`. Codex 01 owns only the reviewed integration of published Genome commits through `66651f4` and the three Codely 2050 commits after shared base `d9fcbcf`, semantic conflict resolution, generated-artifact reconciliation, tests and handoff records. Audio, component remediation, protected branches, beta activation, founder data and deployment are out of scope.
- **Development protocol and tooling** — `codex/codely-development-protocol`, based on `5761fca`. Scope: agent instructions, developer commands in `package.json`, isolated tooling, CI and coordination docs. No runtime source or dependency versions changed. Review via pull request.
- **Beta infrastructure recovery** — `codex/beta-infrastructure-recovery` / `fffb21b`, based on `f31e527`, integrated into `main` at `8707055`. Implementation, validation and synchronization are complete. Beta remains inactive, current authentication is preserved, and deployment/founder data remain out of scope. Shared runtime files are released.

| Agent | Branch / worktree | Current batch | State |
|---|---|---|---|
| Agent 01 — Principal Systems Engineer | `codex/codely-client-foundations` / attached isolated worktree | Milestone 5 professional client vertical slice | Integrated into `main` at `5cdbb02`; code and documentation locks released for Agent 02 consumption |
| Agent 01 — Systems stabilization | `codex/agent01-ai-stabilization` after `d7561a8` | Agent 03 acceptance follow-up: cancellation, late-write reporting and source reconciliation | Corrections and full regression complete; transfer checkpoint in progress |
| Agent 02 — Principal Creative Product Engineer | `codex/agent02-frontend-checkpoint` through `8259991` | Frontend truth, About completion and recoverable transfer checkpoint | Integrated locally into `main`; frontend locks released after combined validation |
| Agent 03 — Reconciliation and QA | `codex/agent03-reconciliation` / `b3d2780` | Batch 2 semantic reconciliation, independent QA and transfer | 30 entries classified; no backend production conflict; additional two-account test remains on its branch |
| Agent 02 — Consolidated frontend preparation | `codex/agent02-consolidated-frontend` / `7df56f5` plus final docs | Explicit account-sync UX, frontend audit, Agent 03 handoff and sanitized transfer | Account workflow validated; owns focused Creator/tests/entry-point and Agent 02 documents until transfer refresh; no backend/schema ownership |
| Authorized master recovery | `codex/codely-master-recovery` from `57a9887` | Reconcile accessible Agent 01, Agent 02 and selective Agent 03 work | Integration and combined validation complete locally; founder testing/package delivery remain; `main` is unchanged |
| Agent 01 — Final master QA incorporation | `codex/codely-master-recovery` after `f0bbba0` | Incorporate recovered Agent 03 QA sources and historical reports, run combined validation, refresh founder package | Completed and validated; documentation/packaging lock released after final checkpoint; no production/UI files changed |
| Agent 01 — Final browser acceptance integration | `codex/codely-master-recovery` after `fbc6032` | Integrated Agent 02 commits `f7e7cf0..dc84b86`; validated both browser suites and unified contracts | Implementation and validation complete; master coordination/package records remain claimed only until publication is verified |

- **Claude 02 — Creative intelligence roadmap** — `claude/claude02-innovation-roadmap`, based on `b5ad3e8`. Scope: new `core/design-genome.js`, `tests/design-genome.test.js`, `docs/product-experience/INNOVATION_ROADMAP.md`, an appended section in `docs/EXPANSION_ROADMAP.md`, and one row each in the feature matrix and progress records. No runtime entry point, view, server, beta or URC-01 file is touched. Experimental; awaiting Agent 03 acceptance before any merge.
- **Claude 02 — Design Genome integration and unified Studio experience** — `claude/claude02-innovation-roadmap-v2`, based on URC-01 candidate `d9b59e2`. Scope: `core/design-genome.js` v2 (inheritance, surfaces, responsive), `core/project.js` (genome layers + inherits in cleanDesignSystem), `core/store.js` (genome layers in validateKit), `core/creator.js` (render uses motion/type, applyDirection preserves layers), `app.js` (N1: 10 Studio links → 1, active-state logic), `platform/studio-atlas.js` (Brand Kit CRUD, motion section, type scale, genome export), `platform/studio-unified.js` (redirect to studio hub), `tests/design-genome.test.js` (33 tests), `tests/data-environment.test.js` (/tmp fix), `index.html` (design-genome.js script tag), tracking docs. **Shared files need Codex 02 review**: project.js, store.js, creator.js, app.js, studio-atlas.js, studio-unified.js. Supersedes prior Claude 02 innovation entries. Awaiting Agent 03 acceptance.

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

- Codex 01 owns the beta-recovery batch in `server/beta.js`, `serve.js`, `beta/`, `tools/beta-*.js`, `tests/beta.test.js`, `docs/beta/`, `.env.example`, `.gitignore`, `package.json`, `README.md` and matching coordination records. Existing authentication internals remain unchanged unless a verified compatibility defect requires a separately documented edit.
- Final browser acceptance integration consumed the exact `origin/codex/agent02-final-browser-acceptance` range and released the 12 application/test file locks after 123/123, 29/29, 19/19 and maintained-browser validation. Master coordination/package records remain temporarily held through publication verification.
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
