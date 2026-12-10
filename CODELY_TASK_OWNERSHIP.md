# Codely task ownership

This registry prevents simultaneous incompatible work. Claim a batch before editing; completed batches move to `CODELY_PROGRESS.md`.

Updated: 2026-12-10

## Active agents

| Agent | Branch / worktree | Current batch | State |
|---|---|---|---|
| Agent 01 — Principal Systems Engineer | `codex/codely-platform-core` / attached isolated worktree | Canonical project schema, persistence, security and integration contract | Implemented and pushed; awaiting authorized integration |
| Agent 02 — Principal Creative Product Engineer | `feature/codely-creative-experience` / `C:\\Users\\Kristine\\.codex\\worktrees\\agent02\\codelyuilibrary` | Canonical website/funnel kit creation and unified local-first editor | Active; implementation batch based on Agent 01 commit `977c6ee` |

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

- Agent 01 owns the unmerged changes in `serve.js`, `server/auth.js`, `server/project-store.js`, `server/projects.js`, `core/project.js`, and `schemas/project.schema.json` through branch commit `0d41025`.
- The coordination baseline is committed at `ab36038`; no coordination-document edit is currently locked after this checkpoint update.
- No Agent 02 file lock is visible yet. Absence of a visible lock is not permission to overwrite Agent 02's work; fetch and inspect before every batch.

## Agent 02 active batch locks

- Owned frontend files for this batch: new `content/creative-kits.js`, new `core/creator.js`, new `platform/creator.js`, `platform.css`, `tests/creator.test.js`, and the creator workflow additions in `tests/e2e.js`.
- Shared entry-point claim: `index.html` script order only, to load Agent 01's `core/project.js` plus the new creator modules. Agent 02 will not change `app.js`, `lab.js`, routing internals, `core/store.js`, `core/convert.js`, or `core/sandbox.js` in this batch.
- Persistence ruling: canonical creator projects remain local-first inside the existing `codely-ws-v1` store through `CX.store.setting`; no existing local project is migrated, replaced, or deleted. Account sync remains an explicit future action using Agent 01's API.
- Export ruling: this batch exports only validated project configuration, design tokens, DESIGN.md, and funnel specification. Website source and Blueprint exports remain unavailable until Agent 01 publishes the canonical export manifest contract.

## Dependency request format

An agent requesting shared infrastructure records: workflow, caller, route or module, input, output, permissions, expected errors, scale limit, and acceptance test. The providing agent records the versioned contract in `CODELY_INTEGRATION_CONTRACTS.md` before the consumer invents a substitute.
