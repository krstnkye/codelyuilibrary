# Codely lead integration register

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

## Codex 02 beta-readiness evidence workstream (2026-12-20)

| Field | Value |
|---|---|
| Branch / base | `codex/beta-readiness-evidence` / `9cc93dc39f4a90b2b9398845d816ee56ddb7eea2` |
| Workstream 0 | Source and evidence reconciliation completed against the latest fetched unified rehearsal; no runtime, recipe, database, generated-data or private-data change |
| Workstream 1 | Accessibility acceptance disposition recorded in `CODELY_ACCESSIBILITY_ACCEPTANCE_MATRIX.md`; engineering evidence is separated from independent, assistive-technology and real-device acceptance |
| Fresh baseline | `npm ci` completed with zero reported vulnerabilities; `npm test` 235/235; lint 495 files / 2,186 recipes; check 0 errors / 937 preserved warnings; Knowledge 0 errors/warnings; contracts/HTTP 29/29; maintained E2E passed; Agent 03 browser 21/21; quality self-test passed |
| Deliverables | Cross-browser, interoperability, AI reliability, beta readiness, database compatibility, remaining defects and Codex 01/03 handoffs added as documentation-only evidence |
| Blockers preserved | Exact 22-component overlap selection, reported 986-component matrix, 937 review warnings, live PostgreSQL, live-provider AI, screen-reader, Firefox/Safari/real-device and complete end-to-end acceptance |
| New P0 finding | `e2e:auth` fails twice at the durable retry-button detachment race after 23 printed passes; 10 later assertions are blocked. Candidate runtime/test correction is isolated in `dbb15f6`, not imported here because Codex 01 owns auth. |
| Ownership | Codex 01 remains integration/release owner; Codex 03 remains independent acceptance owner; founder retains approval |
| Protected state | Main, protected branches, founder data, frozen beta and production unchanged; recovery draft unpublished |

Codex 01 should integrate the eventual documentation commit by cherry-pick after semantically comparing this register with its newer branch. It must not merge this contribution wholesale over newer integration facts.
