# Codely lead integration register

## URC-02 application health gate (2026-12-29)

| Item | Exact source and decision | Owner and next action |
| --- | --- | --- |
| Accepted creative base | `codex/claude02-followup` `a656a11fac30a2918c6aa59947ee8c3cc9aae4ed`; conditionally accepted for its creative scope by Codex 03. Current isolated founder review on port 8080 remains at this SHA. | Codex 01 preserves it while repair is reviewed. |
| Application-health candidate | `codex/application-health` `6205fcf34413ac85b8f64fb91ae3a92aeb0b4d7a`; one application commit after `a656a11`. Codex 03 **rejected** full scope because historical Ask Codely retry sends an assistant-final transcript and receives HTTP 400. Other scoped passes do not clear this gate. | Codex 02 repairs `app.js`; Codex 01 checks API compatibility. |
| Independent evidence | `qa/agent03-urc01-acceptance` `53a883c4f8b4eabdabef95faf745a5b0e33ed6a3`, `docs/quality/urc02/APPLICATION_HEALTH_ACCEPTANCE.md` and `evidence/application-health-6205fcf/retry-contract.*`. | Codex 03 repeats the exact synthetic sequence on the reconciled SHA. |
| Track B | PR #5 `9cde61494c3c466dbb8ec2b52b38677575c878be` diverges from the creative branch at URC-01 main. | Separate reconciliation and independent acceptance; do not include in the retry repair. |
| Retry repair candidate | Draft PR #12 `codex/urc02-ask-retry-repair` `a094308536a4ae1da324c55b3f28537cf4a98fe4`, directly based on rejected `6205fcf`. It appends the selected prompt as a visible final user turn and adds a portable synthetic browser regression. The server's assistant-final rejection remains required and unchanged. | Codex 02 reviews the focused `app.js` repair; Codex 03 independently executes the protocol at `1f2b6dedab154dc3688e5e50f49618feb82048dd` on this exact candidate SHA. Direct handoff was posted to PR #9 and PR #12; see `docs/quality/urc02/ASK_CODELY_RETRY_ACCEPTANCE_HANDOFF.md`. |

URC-02 promotion, beta activation and production remain **HOLD**. The QA
report's 299/299 repository tests and other scoped passes are not full
application acceptance. Founder data, main, frozen beta and the running
review server are unchanged by this documentation batch.

Status: active isolated rehearsal; production release **HOLD**. Candidate branch: `codex/unified-rehearsal-next`, based on `dc02ee12b2b912077fc94329bee3f2bbcf663f48`. Main, founder data, the frozen beta and protected branches are unchanged.

## Workstream completion matrix

| Workstream | Status | Source branch / commit | Completed actions and evidence | Remaining action / dependency | Owner / next action |
|---|---|---|---|---|---|
| 1. Repository and branch reconciliation | IN PROGRESS | this branch; source inventory below | Fetched authorized refs; created isolated worktree; verified previous rehearsal, current Phase 11, sign-out, frontend, QA, PostgreSQL and audio heads | Record future Codex 02/03/Claude checkpoints as they publish; prune warnings from four locked stale worktree records are non-destructive | Codex 01; update this register before each import |
| 2. Historical recovery | BLOCKED | collaborator-only draft `untagged-441a352f99862df9516b` | Local authorized paths searched; exact expected hashes retained | Authenticated draft assets are unavailable; exact artifacts listed in `CODELY_HISTORICAL_RECOVERY_REPORT.md` | Owner supplies an authenticated download or files; Codex 01 verifies in an isolated repository |
| 3. Unified integration rehearsal | IN PROGRESS | `dc02ee1` -> `1e0a479` and later current branch | Rehearsal worktree created; independently accepted durable sign-out imported; Phase 11.1 responsive and print-title repairs integrated; Codex 02 motion customization imported; 2,186 IDs and Knowledge integrity pass | Exact 22-component 15/7 selection and the 986-component acceptance matrix remain inaccessible; those per-ID implementations are not guessed | Codex 01; integrate only exact per-ID sources after the owner supplies the evidence |
| 4. PostgreSQL readiness | BLOCKED LOCALLY / ACCEPTED SCOPE EXISTS | `codex/milestone-3-6b-postgres-completion` / `ffd0fbcd5df634cec871e01f761316cc4cd81bf3` | Remote history includes migrations, two-instance HTTP, private assets and restart-safe AI replay; Agent 03 QA refs are available | This host has no Docker, Podman or `psql`; live TLS and full release gates require Agent 03's isolated PostgreSQL environment | Codex 01 prepares candidate; Codex 03 executes live acceptance |
| 5. Platform interoperability | IN PROGRESS | `dc02ee1` candidate | Component discovery, customization/export, Playground, Remix, Creator, Studio and professional workflow foundations are present | Complete journey evidence and persistence classification remain; see `CODELY_PLATFORM_INTEROPERABILITY_REPORT.md` | Codex 01 systems audit; Codex 02 shared UI |
| 6. Security and authentication | INTEGRATED; INTEGRATED ACCEPTANCE PENDING | `codex/p0-durable-signout-closure-audit` / `e690270c009bb7ad8deec0978b3657d897a69cd8` | Codex 03 independently accepted the source checkpoint: 42 maintained checks and eight scenarios. The rehearsal rerun passes the complete maintained auth harness, including navigation, cross-tab, offline, restart and retry paths. | Codex 03 must accept the combined candidate; isolated acceptance is not represented as integrated acceptance | Codex 03 tests the candidate SHA; Codex 01 keeps server authority |
| 7. Performance and offline readiness | IN PROGRESS | this candidate | Full-suite performance failures reproduced; isolated runs pass; no budget weakened | Profile shared search under parallel suite load; offline end-to-end behavior remains untested | Codex 02 owns search implementation; Codex 01 owns evidence |
| 8. Windows verification | IN PROGRESS | Windows 11 worktrees | Fetch, worktree creation, Node checks and browser auth suite executed from paths containing spaces | Clean-machine install, OneDrive contention, ZIP restore and beginner startup remain | Codex 01 |
| 9. End-to-end workflow testing | IN PROGRESS | current candidate | Auth flow and focused responsive/print workflows pass; print preview/export/ZIP/stress criteria pass | Run the complete browse -> customize -> project -> brand -> remix -> Studio -> reopen -> export and professional client journey | Codex 01, then Codex 03 |
| 10. Release readiness | HOLD | `CODELY_RELEASE_ACCEPTANCE_GATES.md` | Inventory/auth/repository evidence recorded | Component overlap, Phase 11 acceptance, performance, offline, PostgreSQL, full E2E and founder acceptance remain open | Codex 01 maintains HOLD; owner authorizes any release |

## Source and dependency inventory

| Workstream | Exact available head | Integration state |
|---|---|---|
| Previous rehearsal | `dc02ee12b2b912077fc94329bee3f2bbcf663f48` | Base of this isolated candidate |
| Combined frontend preservation | `5f3c5ab14396e2f60ee3f7e8ae4e41f4851f3d99` | Already an ancestor of the rehearsal; independently accepted application checkpoint remains `5ecf54f45df7936beaf8b0f3b7698bfa20481be1` |
| Agent 03 continued acceptance | `7f98f67ab769e7bb9957ce79caf6a6e8140a4cb2` | Already represented by rehearsal stage 3 |
| Phase 11 stabilization CP2 | `529eb9cc226c0a1e09bf996c5c92e4b74429e4f1` | Newer than `ba0fc135`; candidate repairs remain awaiting acceptance; 22 overlap decisions blocked by draft access |
| Phase 11.1 gallery engine | `0c75144df15aa3c6aec54202c658b9efab96e2fd` | Integrated semantically: 73/73 deterministic narrow-tier fixes, six final gallery repairs, two same-class repairs, user-menu transient correction, print-title repair and evidence; Knowledge regenerated |
| Durable sign-out final repair | `e690270c009bb7ad8deec0978b3657d897a69cd8` | Semantically imported as `58359cf` + `fa1ddb8`; independently accepted in isolation by Codex 03; combined-candidate acceptance pending |
| Codex 02 core application repairs | `55c31468cdfce0275c0b3a767e9976b1413fcfd4` | Motion customization (`132f875`), keyboard-accessible font selector (`37f28ef`) and contained enlarged-preview focus (`750439e`) integrated; focused and maintained browser checks pass; independent combined acceptance pending |
| PostgreSQL implementation | `ffd0fbcd5df634cec871e01f761316cc4cd81bf3` | Experimental, not activated in founder environment |
| Audio candidate | `61dc65111d76bb1da8dfb76980aaa862c3b10af2` | Owner listening approval remains open; not integrated |
| Unavailable isolated QA candidate | `023c676268a47f74252f0afe86bbd8eaf8f8cc53` | Not present locally or on fetched refs; no changes inferred |

## Current candidate evidence

- `npm run check`: 2,186 components, 57 chunks, 2,419 approved resources, zero registry errors, zero Knowledge errors/warnings.
- Component audit: 937 warnings, all `selector is not documented`; zero duplicate-source and zero missing reduced-motion warnings. These are metadata review gaps, not 937 confirmed component defects.
- `npm run e2e:auth`: all maintained and runtime-navigation sign-out checks pass on an ephemeral isolated server after integration.
- `npm test`: 233/235 pass. The two preserved failures are the concurrent search-performance budgets; both pass in three consecutive isolated focused runs.
- Phase 11.1 deterministic check: 73/73 recorded responsive fixes present. The eight final gallery targets report zero overflow at 278px and 320px.
- Print acceptance: preview, exported HTML, ZIP and five-page stress output satisfy all six criteria; `pdftotext` was resolved from the existing Git for Windows installation.
- Maintained `npm run e2e`: pass, including 390px/1440px modal focus containment, iframe Escape, keyboard font selection, account/project/Creator/export/Studio/AI workflows and no console errors.
- Runnable isolated candidate: `http://localhost:8086`, PID `12192`, synthetic data at `C:\Users\kianj\.codex\data\codely-unified-rehearsal-next`; founder port 8080 and founder data are unchanged.
- Phase 11 non-component QA infrastructure is now integrated as `eb35944`, `960d2fc`, `5d30e2e`, `330d2d9`, `e9a8bdb` and `c3d8027`: ZIP classification, failure records, CSS-valid probing, stabilization selection, motion acceptance and the reproducible SYS-03 ledger. Focused quality tests pass 17/17; lint passes 431 files/2,186 recipes.

Immediate next integration action: publish the current documented candidate, hand its exact SHA to Codex 03, and obtain the inaccessible exact 22-row comparison plus 986-component acceptance matrix before importing the 15 Codex 03 v5 and seven Claude 01 recipe bodies individually.

## URC-01 candidate handoff (Codex 02)

- Branch: `codex/urc-01-integration`.
- Tested application checkpoint: `55b821e246340e97e2b2281317a7a50521d85c01`.
- Base: accepted beta-infrastructure main `b5ad3e8aa39175e673e88fc6126be33a44b7a572`.
- Integrated provisional parent: `dbb15f6bb1a8803bf183bbde29c2e25215b6026e` through merge checkpoint `6b83d353600a2237cd33479c849f1d868bdb6a16`.
- Local acceptance: 2,186 IDs / 57 categories; 250/250 unit tests; full maintained Chromium PASS; URC browser 4/4; beta runtime 7/7; workflow gates 7/7; zero repository or Knowledge errors.
- Preserved limitations: 937 component review warnings; 4.87 MB eager decoded JavaScript; audio `61dc651` unintegrated pending selective review and listening approval; exact-candidate independent QA and founder acceptance pending.
- Integration instruction: Codex 01 should review the merge parents and focused commits, then request Codex 03 acceptance of the exact published branch head. Do not activate beta, modify main or deploy until that evidence and founder approval exist.
