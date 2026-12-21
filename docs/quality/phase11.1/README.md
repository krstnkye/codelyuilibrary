# Phase 11.1: gallery responsiveness and engine accuracy (Claude 01)

Branch `claude/phase11.1-gallery-engine` from ba0fc13 (unchanged). Tag `phase11.1-checkpoint-1`. AWAITING INDEPENDENT ACCEPTANCE (Codex 03).

| Document | Contents |
|---|---|
| GALLERY_DEFECT_LEDGER_P111.csv / .md | Deduplicated 77-ID ledger + Codex 03 rows, source column |
| REPAIR_COMMIT_MANIFEST.md | SHAs, files, IDs |
| REGRESSION_EVIDENCE.md | Tests, four-context probe, export check |
| CONTRAST_ENGINE_FIX.md | Workstream B: fix, fixtures, library result |
| MANUAL_REVIEW_TEST_INSTRUCTIONS.md | Workstream C: 12 cases |
| CODEX03_ACCEPTANCE_HANDOFF_P111.md | Acceptance request |
| CODEX01_COORDINATION_NOTE.md | The 22 (+2) v5 IDs: files, untouched |
| SYS-P111_SHARED_PATCH_PROPOSAL.md + .patch | Shared `core/sandbox.js` proposal (not committed) |
| BLOCKERS.md | Outstanding blockers |

Counts: 77 IDs reconciled. 63 component defects repaired. 10 shared-container IDs: 2 fit now (with a component tier), 8 need SYS-P111 (1 of those also has a component tier). 4 not reproduced. 66 recipes changed in total; 0 IDs changed.

## Final responsive repair (tag `phase11.1-final-repair`)
See `final-repair/`: `FINAL_REPAIR_P111.md` (before/after measurements, user-menu-dropdown classification, print-title port, regression), `INTEGRATION_P111_FINAL.md`, `CODEX03_FINAL_ACCEPTANCE_HANDOFF_P111.md`, `evidence/`. Gallery card: 0 of 81 ledger IDs overflow (8 at checkpoint 1). SYS-P111 is no longer needed. AWAITING INDEPENDENT ACCEPTANCE.
