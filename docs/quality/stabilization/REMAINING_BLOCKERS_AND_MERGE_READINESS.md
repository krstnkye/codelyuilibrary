# Remaining blockers and merge-readiness recommendation

Claude 01 (acting lead), Phase 11 stabilization, 2026-12-17. Branch `claude/phase11-stabilization` (pushed; not merged anywhere). Gate status was checked against `origin` on 2026-12-17. I have not changed any gate here; this page records what I found.

## Recommendation

**Not ready to merge into `main`.** It is ready for **Codex 03 independent acceptance** and for **inclusion in a new rehearsal**. Merge readiness depends on the open gates below, not on more component repairs.

Proposed order (each step is someone else's decision):
1. Codex 03 accepts or rejects the 168 IDs (159 + checkpoint 2) (`CODEX03_ACCEPTANCE_HANDOFF.md`) and decides the 22 IDs that both v5 and this branch repaired.
2. Codex 02 fixes SYS-03 in `core/customize.js` against `CODEX02_MOTION_CONTROLS_REPRO.md` and fixes the 3 `rid()` IDs. The behavioural test must pass, not just the code-diff check.
3. Rebuild a fresh rehearsal from `integration/codely-unified-rehearsal` plus this branch, in a new worktree. The existing rehearsal (dc02ee1, `Director/codely-unified`, :8080) has not been touched.
4. Close the gates below, then the owner decides on `main`.

## Integration gates

| Gate | Status | Evidence | Owner |
|---|---|---|---|
| Durable sign-out repair | **Open**: candidate only, not in this branch or the rehearsal | `claude/experimental-durable-signout` d998a1c (local = remote) | Codex 01 review, Codex 03 acceptance |
| Audio listening verification | **Open**: waiting for the founder's listening check | `claude/f30-audio-system` e38e327, `-latest` 61dc651; neither is in this branch | Founder |
| Search and font integration | **Open**: not integrated | `codex/agent02-search-intelligence` e74adae is not in this branch; bfffb47 and 49f746b (fonts) are still to reconcile | Codex 02 |
| PostgreSQL and DB-backed tests | **Blocked on this machine**: no PostgreSQL server or `psql`, and the `pg` module is not installed ("Cannot find module 'pg'") | `codex/agent03-postgres-*` and `codex/milestone-3-6b-postgres-completion` ffd0fbc are not in this branch | Codex 01 / Codex 03 |
| P0 v5 archive and checksums | **Found and verified**. Earlier records called it missing; that was stale | `CODEX_03/Codely_QA_source_patches_2026-12-16_v5.zip`, sha256 `4205007007e2165522c8f16f65463f793fe5e702d7c6eec99de55f8210908028` (3 identical copies); internal SHA256SUMS 11/11 OK; all 10 patches apply at c6e493a; base+v5 engine run 23/24 pass | Codex 03 (decides per ID) |
| SYS-03 shared motion controls (84 IDs) | **Open** | `CODEX02_MOTION_CONTROLS_REPRO.md`. Delay 84/84 and pause 84/84 have no measured effect | Codex 02 |
| `rid()` leading dash (3 IDs) | **Open** | as-featured-in-strip, sound-on-vsl-banner, or-text-divider | Codex 02 (`app.js`) |
| SYS-01 export pipeline (white body, no reset) | **Decision needed**: fixed per recipe for 18 IDs; the global change is deliberately not made | `REPAIR_COMMIT_MANIFEST.md` (4bbf1e5) | Codex 02 / owner |
| Quality-engine gaps A–E (Codex 03 findings) | **Open, my ownership** (77 more IDs overflow the 278px in-app card, `checkpoint2/INAPP_CARD_SCAN_BACKLOG.md`): in-app frame width, clipping by a 0-width root, keyboard, print, name quality. The probes are in `tools/quality/probes/`; the engine is unchanged so the regression evidence stays valid | `CHECKPOINT2_CODEX03_FINDINGS.md` | Claude 01 (next engine change, then a full rerun) |
| Codex 03 findings on bfb6ede | **Repaired as candidates in checkpoint 2** (10 IDs; print as the owner decided); Notification Settings independently confirmed resolved | `CHECKPOINT2_CODEX03_FINDINGS.md` | Codex 03 acceptance |
| Manual review (12 IDs) | **Needs a person** | `DEFECT_LEDGER.md` (class manual-review) | Codex 03 / founder |
| Windows compatibility | **Partial**: every automated run in this phase ran on Windows 11 (Node 26, Git Bash, PowerShell); no packaged or clean-machine install test | this report | Codex 01 |
| Performance | **Not measured** in this phase. The 2 timing unit tests (`ai-eval.test.js:123`, `core.test.js:26`) fail under parallel load on the base too, and pass when run alone | `npm test` 239/241 | Codex 01 |
| Offline functionality | **Not tested** in this phase | — | Codex 03 |
| Beginner usability | **Not tested**: needs people, not automation | — | Founder |

## Numbers

Full rerun at the regression checkpoint `ede9221`: **2,083 pass / 103 fail** of 2,186 (before: 1,927 / 259), **0 regressions**, contract v1 0/0 in every stage. Of the 103 still failing: 78 + 6 are SYS-03 controls (Codex 02), 3 are rid() (Codex 02), 12 are manual review and 4 are harness false positives (contrast probe).

## What is honest about the numbers

- Every pass on this branch is **automated evidence / candidate**. None is an accepted component.
- Fixes held to the rules: no blanket `overflow:hidden`, no control hidden or disabled, no threshold or test weakened, no ID or name changed (2,186 loaded, 2,186 unique, 0 added or removed).
- Contrast was measured on the library's dark host. Exports with a white body are covered by the SYS-01 decision.
- The engine change (714880a) removes a false positive. It does not loosen a threshold: Chromium drops `::-moz-*` rules by design, and `@import` is not a style rule.
