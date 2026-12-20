# Codely remaining defect register

Candidate: `9cc93dc39f4a90b2b9398845d816ee56ddb7eea2`. Do not close a row without exact-candidate evidence and, where assigned, independent acceptance.

| ID | Severity | Defect / missing evidence | Current disposition | Owner |
|---|---|---|---|---|
| DEF-001 | P0 release gate | Exact 22-component 15/7 overlap selection is inaccessible | BLOCKED; no recipe source guessed | Codex 01 obtains evidence; Codex 03 validates |
| DEF-002 | P0 release gate | Reported 986-component acceptance matrix is unavailable | BLOCKED | Source owner supplies artifact |
| DEF-003 | P1 quality | 937 `selector is not documented` review warnings | OPEN; repository errors remain zero; warnings not suppressed | Component quality owners + Codex 03 |
| DEF-004 | P1 accessibility | Four historical serious findings classified as audit limitations lack independent AT evidence | OPEN | Codex 03/manual AT tester |
| DEF-005 | P1 accessibility | Complete screen-reader, 200% zoom and real mobile acceptance absent | OPEN | Codex 03/manual tester |
| DEF-006 | P1 compatibility | Firefox, Safari and real-device matrix absent | OPEN | Codex 03 |
| DEF-007 | P1 performance | Two historical search budgets failed only under concurrent full-suite contention | MONITOR; fresh Workstream 0 suite passes; repeat integrated runs required | Codex 02 implementation, Codex 03 acceptance |
| DEF-008 | P0 persistence | PostgreSQL production activation, outage and restore evidence absent | BLOCKED | Codex 01 |
| DEF-009 | P1 AI | Authorized live-provider evaluation absent | BLOCKED pending owner-configured key | Codex 01 + Codex 03 |
| DEF-010 | P1 export | Exhaustive per-recipe customized copy/export/ZIP parity incomplete | OPEN | Codex 03 sampling/risk-based acceptance |
| DEF-011 | P1 workflow | Full cross-module professional journey on exact candidate incomplete | OPEN | Codex 01 integration; Codex 03 acceptance |
| DEF-012 | P1 offline | Complete offline/cross-device recovery evidence absent | OPEN | Codex 01 + Codex 03 |
| DEF-013 | P0 regression | Durable sign-out retry control is replaced while Playwright attempts activation; `e2e:auth` times out and 10 downstream assertions do not run | CONFIRMED twice on `9cc93dc`; narrow idempotent-control candidate exists in `dbb15f6` (`platform/account.js` plus race-aware regression helper) | Codex 01 semantically integrates/reviews; Codex 03 independently reruns all 34 assertions |

Existing source register: `CODELY_COMPONENT_DEFECT_REGISTER.md`; integration blockers: `CODELY_MASTER_INTEGRATION_REGISTER.md`; release gates: `CODELY_RELEASE_ACCEPTANCE_GATES.md`.
