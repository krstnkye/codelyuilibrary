# Codely task ownership

This registry prevents simultaneous incompatible work. Claim a batch before editing; completed batches move to `CODELY_PROGRESS.md`.

Updated: 2026-12-11

## Active agents

| Agent | Branch / worktree | Current batch | State |
|---|---|---|---|
| Agent 01 — Principal Systems Engineer | `codex/codely-client-foundations` / attached isolated worktree | Milestone 5 professional client vertical slice | Integrated into `main` at `5cdbb02`; code and documentation locks released for Agent 02 consumption |
| Agent 02 — Principal Creative Product Engineer | `feature/codely-creative-experience` / `C:\\Users\\Kristine\\.codex\\worktrees\\agent02\\codelyuilibrary` | Milestone 5 technical handoff | Documentation-only checkpoint; no product-file lock remains after commit |
| Agent 01 — Systems stabilization | `codex/agent01-ai-stabilization` / `C:\\Users\\kianj\\.codex\\worktrees\\agent01-ai-stabilization\\CULibrary` | AI safeguards/AI-3 contracts, resource integrity, project sync/persistence, context composition, Agent Pack and recoverable export | Backend batch pushed through `385a8e4`; combined reconciliation pending; Agent 02 frontend files excluded |
| Agent 03 — Reconciliation and QA | `codex/agent03-reconciliation` / `C:\\Users\\kianj\\.codex\\worktrees\\agent03-reconciliation\\CULibrary` | Immediate recovery/export, then read-only 30-entry Batch 2 semantic reconciliation | Recovery baseline `e561208`; no prior Agent 03 source recovered; production files unlocked pending matrix findings |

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

- Agent 01 currently owns the focused stabilization changes in `server/ai-provider.js`, `server/ai/agent.js`, any additive AI usage/validation module under `server/ai/`, `.env.example`, the matching server wiring in `serve.js`, focused backend tests, resource/Knowledge validation tooling, and authoritative checkpoint/contract documentation. This lock excludes `platform/`, `platform.css`, `index.html`, `app.js`, and other Agent 02 frontend surfaces.
- Agent 01 additionally owns the additive `core/ai-contract.js`, `core/project-context.js`, `server/agent-pack.js` and focused intelligent-infrastructure tests in this batch. No frontend entry point or product view is claimed.
- Agent 01 will not add an Agent Pack download route until a production approved Smart Block registry can resolve every selected Creator resource. Agent 02 owns the resource-backed Creator integration and review/download workflow; Agent 03 owns combined acceptance and archive inspection.
- Agent 03's reported `feature/codely-consolidated-integration` branch, commit `b6a8679`, verification record, and transfer package are not present in the local or fetched remote refs as of 2026-12-11. Agent 01 will not modify or claim that branch; semantic reconciliation remains blocked until those artifacts are supplied.
- Agent 01 completed this batch's additive client contracts and server boundary at `12b1692`, documented them at `3521dd0`, and integrated both at `5cdbb02`. No Agent 02 frontend file changed; all batch locks are released.
- The frontend stabilization claim from `4e37f85` is integrated into this branch. Its unused broad entry-point locks are closed; the current About batch is limited to `platform/studio.js`, positioning copy in `platform/shell.js`, focused browser tests and checkpoint documentation.
- Agent 01 completed the generated catalog reconciliation at `faac935`; there is no active catalog file lock. The application entry point and frontend views were not changed.
- Agent 01 completed the additive Quality Engine, platform-engine tests and matching contracts at `7fdd408`; there is no active Quality Engine file lock.
- Agent 01 owns Batch 2 changes in the canonical project schema, project API/store, AI request context, Project Brain tests and matching contracts. No user-facing view or global style is included.
- Agent 01 owns this batch's additive resource registry and the matching changes in `server/knowledge/`, `server/ai/`, knowledge-sync tooling/tests, schemas, integration records and verified schema-only corrections in `codely2050/src/experiences-concepts-2.js`. No frontend entry point is included.
- Agent 01 owns the unmerged changes in `serve.js`, `server/auth.js`, `server/project-store.js`, `server/projects.js`, `core/project.js`, and `schemas/project.schema.json` through branch commit `0d41025`.
- Agent 01 completed the Milestone 2 engine files at `1c96a36` and the matching integration contracts at `72dfd82`; there is no active Milestone 2 code or documentation lock. `index.html`, platform views, global styles and routing remain untouched.
- The coordination baseline is committed at `ab36038`; no coordination-document edit is currently locked after this checkpoint update.
- No Agent 02 file lock is visible yet. Absence of a visible lock is not permission to overwrite Agent 02's work; fetch and inspect before every batch.

## Agent 02 active batch locks

- Owned frontend files for this batch: `platform/creator.js`, `platform/studio.js`, `platform.css`, and focused creator/About additions in `tests/e2e.js`.
- Shared entry-point claim: `index.html` script order only, to load Agent 01's `core/project.js` plus the new creator modules. Agent 02 will not change `app.js`, `lab.js`, routing internals, `core/store.js`, `core/convert.js`, or `core/sandbox.js` in this batch.
- Persistence ruling: canonical creator projects remain local-first inside the existing `codely-ws-v1` store through `CX.store.setting`; no existing local project is migrated, replaced, or deleted. Account sync remains an explicit future action using Agent 01's API.
- Export ruling: this batch exports only validated project configuration, design tokens, DESIGN.md, and funnel specification. Website source and Blueprint exports remain unavailable until Agent 01 publishes the canonical export manifest contract.

## Dependency request format

An agent requesting shared infrastructure records: workflow, caller, route or module, input, output, permissions, expected errors, scale limit, and acceptance test. The providing agent records the versioned contract in `CODELY_INTEGRATION_CONTRACTS.md` before the consumer invents a substitute.
