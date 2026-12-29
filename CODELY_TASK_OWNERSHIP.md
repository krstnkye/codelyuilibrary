# Codely task ownership

## Current product handoff to Codex 01

The founder transferred Claude Code 02's product responsibilities to
Codex 02. This section takes precedence over historical assignments below.
The transfer covers product usability, onboarding, navigation between tools,
interface consistency, user journeys, frontend design system integration,
beta experience, loading, empty and error states, responsive layouts and
accessibility. Codex 02 also retains application behavior, registry
integration and performance. This is a coordination record. Individual
runtime changes still need a specific file claim.

### Release work comes first

The accepted baseline is `d9b59e2195649b9cc027289cb2eb7336ae009466`.
Codex 01's reconciliation at `cd6af1b` identifies PR #8 at `a656a11`
as the next independent acceptance target. PR #9 at `6205fcf` adds
application health fixes on that base. Review the delta separately.
PR #8 contains the relevant PR #6 and #7 work. PR #5 has separate
loader and JSX changes with overlapping Studio repairs. The founder
preview uses PR #8. Codex 01 owns candidate composition and release
operations. Codex 03 owns independent acceptance. Beta remains inactive
and production remains on hold.

1. Resolve confirmed regressions in authentication, draft recovery,
   export fidelity, keyboard access and critical navigation first. Verify
   the Agent Pack session and CSRF boundary with Codex 01. Check the
   exact candidate with Codex 03 before promoting any change.
2. Preserve the existing beta safeguards, all 2,186 component IDs,
   category assignments and saved project compatibility. Rebuild generated
   data from recipes when needed. Review the 937 missing selectors and
   the older maturity findings against current evidence.
3. After critical fixes, take one user journey per batch. Start with
   sign-in through first successful export, then returning users' project
   recovery and cross-tool handoffs. Exercise keyboard, reduced motion,
   360px and desktop layouts in all three themes. Record failures and
   route dependencies in the existing progress tracker.

### Ownership boundaries

| Area | Owner and coordination |
| --- | --- |
| Design Genome and Codely 2050 | Claude Code 01 owns engine behavior, identity rules, demo content and creative direction. Codex 02 owns application wiring, accessible controls, navigation, preview and export interaction. Coordinate changes to `platform/studio-2050.js`, `platform/studio-atlas.js`, `platform-studio.css` and `core/creator.js` before editing. |
| Brand Kits and design system | Codex 02 integrates the existing Atlas editor, Brand Kits and Creator controls. Claude Code 01 owns Genome semantics. Codex 01 reviews persistent shapes, migrations and access rules. Preserve per-project overrides and disclose lossy conversions. |
| Shared shell and account experience | Codex 02 owns frontend routes, focus, states and presentation in `app.js`, `lab.js`, `index.html`, `platform/shell.js` and related styles. Codex 01 owns authentication, sessions, storage, access decisions and deployment. Coordinate changes to shared entry points and sign-in behavior. |
| Beta experience | Codex 02 owns the tester guide, scenarios, feedback intake design, triage and usability findings. Codex 01 owns invitations, expiry, data handling, preflight, revocation and rollback. Codex 03 verifies release gates. The founder approves cohort, duration, copy and activation. |
| Registry and exports | Codex 02 owns discovery, frontend integration, performance and export UX. Review component source changes with their authors and coordinate generated files with Codex 01. Codex 03 verifies actual artifacts and component behavior. |

### Inherited work and dependencies

The references below retain their original IDs. Historical findings
require reproduction on the current candidate before implementation.

| Source | Disposition and acceptance |
| --- | --- |
| Product register `0c1d0da`, PX-01–02, 11, 15–16, 22–23, 26 | Preserve the accepted pricing redirect, multi-file copy, mobile launcher, admin fit, theme contrast and icon sizing. Retest customization and Tailwind limits through real exports. Founder review covers licensing claims. |
| PX-03–05, 07–09, 24–25 | PR #9 addresses the count cap and chat lifecycle. Verify contextual local answers, consistent assistant names, search relevance, sort state, stale queries, initial chat scroll and navigation duplication. Preserve deep links and keyboard discovery. |
| PX-06, 10, 12, 14, 18–21 | Review theme accents, color labels, motion explanations, mobile preview priority, Studio consistency and specific route announcements. PR #9 adds headings. Coordinate 2050 labels and Atlas with Claude Code 01. Founder direction governs homepage spacing and accent changes. |
| PX-13, 17, 27–28 | Reuse the first lesson and existing welcome. Test dismissible onboarding, direct links, offline recovery and truthful save states. Client UI depends on Codex 01's authorization contract. |
| Beta plan `826073a`, E1–E7 | Reconcile the draft guide with current sign-in, local versus account storage, provider availability, export requirements and 2050 coverage. Confirm feedback privacy, support, pause criteria and rollback with Codex 01. Keep human feedback distinct from automated evidence. |
| Innovation roadmap `17c5579`, N1, G1–G3, F1, S2, M1–M2 | Preserve the single Studio entry, Atlas editor and project overrides. Verify kit portability, undo, reduced motion, the three rendered demo downloads and concept labels. Test Studio-to-Creator transfers and framework motion exports against supported targets. |
| C1–C3, I1–I3, P1, L1, X1, E1–E2, S3 | Review grounded recommendations, measured contrast, section ordering, metadata, project context, lessons and Playground reuse. Coordinate portable schemas with Codex 01. Defer embeddings, free-layout editing and user extensions pending evidence and scope approval. |
| Professional workflows `c65dc10`, PW-01–11, W1–W4 | Preserve objective isolation and the existing Agent Pack. Review the separate Blueprint engine, SaaS shell, client workflow, portability probes and maturity scorer before reuse. Confirm kit naming and new kits with the founder. Hosted forms, client permissions and new adapters need backend contracts. Creative starter work depends on Claude Code 01. |

The product register, beta plan, innovation roadmap and professional
workflow records remain the detailed sources. The existing feature
matrix and progress tracker carry implementation status.

This registry prevents simultaneous incompatible work. Claim a batch before editing; completed batches move to `CODELY_PROGRESS.md`.

Updated: 2026-12-20

## Active agents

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
