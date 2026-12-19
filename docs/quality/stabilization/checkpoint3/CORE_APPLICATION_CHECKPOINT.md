# Core Application Stabilization — Agent 02 Checkpoint 3

Date: 2026-12-19  
Branch: `codex/agent02-core-application-repairs`  
Base: `529eb9cc226c0a1e09bf996c5c92e4b74429e4f1`  
Published implementation HEAD before this documentation commit: `7493c7a7e0497c74664b94d32b137cb307d14a9c`  
Release state: **HOLD**. This is a contribution branch, not independent acceptance or production approval.

## Status

| Area | Status | Evidence / repair commit |
|---|---|---|
| Shared `rid()` defect | Repaired | `a4d090f06dde7671ca5bb1d6158dda81250a28d6`; the three unchanged IDs pass preview, customization, clipboard, standalone export and ZIP checks. |
| 84 motion-control handoff | Repaired for supported CSS motion | `caa3631dfcb21854e8b020793e1da7b3230bd305`; 80 CSS-motion components pass speed, delay and pause (240 checks). Four JS timer components correctly do not advertise CSS controls. |
| Search performance budgets | Passing without threshold changes | Seven fresh 2,000-record runs: build 8.99–17.52 ms against 1,500 ms; 50 searches 190.94–221.79 ms against 750 ms. |
| Font integration and keyboard accessibility | Repaired | `9fa0da897e2064e0715f5a23762791dbdeeb57ed`; named trigger/listbox, keyboard selection and Escape at 390 px; preview/export font source remains aligned. |
| Enlarged preview dialog | Repaired | `55c31468cdfce0275c0b3a767e9976b1413fcfd4`; focus containment/restoration and authenticated iframe Escape pass at 390 and 1440 px without weakening the sandbox. |
| Code format and file tabs | Repaired | `22b9164e21d2233df745a1236f295b37fe24a3a0`; labelled tab panels, roving focus, arrows, Home/End, clipboard and file-download parity pass. |
| Command menu | Repaired | `cd9f20f9c28ef1e3d5d1c5f30fcd19d25ee9dc8d`; stale active descendants are cleared, empty states announced, and Escape restores focus at 390 px. |
| Account-menu focus | Repaired | `7493c7a7e0497c74664b94d32b137cb307d14a9c`; measured ring/background contrast: 11.04:1 dark, 14.02:1 midnight, 17.97:1 light. |
| Reduced motion | Repaired in assigned shared paths | Motion controller preserves reduced-motion behavior; sign-in spinner is static while the textual loading state remains. Codex 01 sign-out behavior was not modified. |

## Regression evidence

- `npm test`: 246/246 passed.
- `npm run e2e` with installed Windows Chrome: all maintained browser checks passed; no page or console errors.
- `npm run check`: 2,186 components, 57 runtime chunks, 2,419 Knowledge resources; repository/Knowledge validation has zero errors.
- Registry audit still reports 937 review warnings. They were not suppressed and are outside this shared-infrastructure batch.
- Motion acceptance: two consecutive 84-ID runs passed every advertised control; exact Quality Engine run passed 84/84.
- Screen-reader acceptance was not performed. Browser semantic and keyboard checks are regression evidence, not a claim of full WCAG conformance.

## Dependencies and boundaries

- Codex 01 owns durable sign-out and authoritative integration. Cherry-pick the commits in order from `a4d090f` through this branch HEAD; do not merge unrelated histories.
- Codex 03 must independently rerun the 84-ID motion matrix, three-ID quality set, maintained browser suite, focus contrast checks, and export parity.
- The four JS-only timer components (`animated-counter-display`, `animated-counter-number`, `deal-countdown-strip`, `rotating-words-headline`) need a future approved JavaScript-motion control contract if direct timing controls are desired. They are not currently broken CSS controls.
- Main and production remain unchanged.

