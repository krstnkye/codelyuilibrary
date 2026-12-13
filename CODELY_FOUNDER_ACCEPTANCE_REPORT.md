# CODELY Founder Acceptance Report

Independent focused acceptance of the Agent 02 checkpoints:

- Search Intelligence: `e74adaee6281d0f3a8b280dcdffab9e40ad2edcd`
- Functional Excellence: `c7a9d999701a584347f5a9fc0e55e520834a2dfc`
- PostgreSQL acceptance was previously completed at `80b4dd7e51c26fbd3e8d550fb9ac397eb9801ac7` and was not repeated here.

## Evidence

| Check | Result | Evidence |
|---|---|---|
| Search unit/integration tests | PASS | `node --test tests/search-intelligence.test.js`: 6/6 |
| Full automated suite on Search checkpoint | PASS | `node --test`: 136/136 |
| Original 107-query benchmark | PARTIAL | 107 executed; 1 verified exact-name expectation passed; 106 require human judgment. Median 0.141 ms, p95 1.101 ms, max 4.333 ms. |
| Original gold score | PARTIAL | Train judged 16: P@5 0.775, top-result highly relevant 0.188, compatibility 0.875, no-match 1. Held-out judged 3: P@5 1.0, top-result highly relevant 0.667. The judged denominator is not the 107-query total. |
| Independent held-out set | PASS | `node qa/agent03/search-heldout-acceptance.cjs`: 12/12; 809 registry records and 809 Knowledge records. |
| Maintained browser acceptance | PARTIAL by checkpoint | On `e74adae`, `CHROME_PATH=/usr/bin/chromium node tests/e2e.js` passed all focused search checks but failed `admin account search and paging fit at 360px`. On the separate `c7a9d99` functional checkpoint, the same command completed with `All browser checks passed`. |
| Functional Excellence font correction | PASS | `node --test tests/fonts.test.js`: 4/4; CSS import is emitted before component styles and uses `!important`; preview/export parity assertion passes. |
| Component inventory | PASS | 809 registry components; 809 Knowledge components. Documentation files are not counted. |

## Search coverage

PASS: natural-language family ranking, one-edit typo tolerance, Taglish terms (`pindutan`), synonym matching, explicit React/Next/Systeme compatibility filtering, honest no-match results, related alternatives, browser/server leading-set agreement for the covered queries, homepage/library/search wiring, command palette and Find My Component routes present in source.

PARTIAL: relevance is not objectively established for most original queries. The original benchmark deliberately marks 106/107 queries for curator judgment; this is a denominator limitation, not evidence that all 107 are correct. The fresh held-out set provides objective regression checks but is not a substitute for human review of ambiguous business and design requests.

## Founder functional requirements

| Requirement | Status | Evidence / limitation |
|---|---|---|
| Recently Used successful-copy semantics | PASS | Existing browser acceptance covers successful copy, no view-only entry and account isolation. |
| Font catalog and searchable selection | PASS | 270-family catalog and font tests; selected font is loaded before component styles in `c7a9d99`. |
| Playground customization and preview/export parity | PASS | Existing e2e checks visual controls, generated CSS and iframe preview; functional checkpoint adds computed-font assertion. |
| Brand Kit presets/customization | PASS | Existing e2e covers save, active kit, variant, visual controls and export path. |
| Code Doctor / analysis | PASS | Existing e2e covers issue selection, explanation and generated remediation prompt; provider-free deterministic behavior only. |
| Accessibility Check | PASS | Existing e2e covers findings, impact and remediation output. Automated checks do not prove WCAG conformance. |
| Sound effects/preferences | PASS | Existing settings implementation is opt-in, volume-controlled and browser-autoplay aware; no live device/audio hardware test in this run. |
| Mascot Studio state behavior | PARTIAL | Source and existing tests cover mascot/state surfaces; exhaustive visual/device/audio state matrix was not rerun for these checkpoints. |
| Account interfaces | PASS | Existing e2e covers authenticated settings, role display, account action and unavailable-backend honesty. |
| Project synchronization | PARTIAL | Existing sync suite covers acknowledgements, conflicts, drafts and isolation. SYNC-001 remains: `platform/creator.js` `adoptAccountProject()` updates `updatedAt` but does not set `syncLocalUpdatedAt`, so a successful “Reload account copy” can be shown as unsaved. |
| Admin console mobile layout | FAIL | 360px search/paging overflow remains in maintained browser acceptance. |

## Confirmed defects

### SYNC-001 — stale dirty state after account-copy reload

Severity: P1 (truthful persistence state and possible unnecessary overwrite prompt). On the Search checkpoint, `adoptAccountProject()` sets `stored.updatedAt = now` but leaves the prior `syncLocalUpdatedAt`. The next `stateFor()` computes `accountStale` from those unequal timestamps and can display Unsaved changes after a confirmed reload. Owner: Agent 01/Agent 02 synchronization implementation. Retest after the correction only.

### UX-ADMIN-360 — admin account search/paging overflow on Search checkpoint

Severity: P2 on `e74adae`. Reproduce with the maintained browser suite at 360px: `CHROME_PATH=/usr/bin/chromium node tests/e2e.js`; the check `admin account search and paging fit at 360px` fails while other admin checks pass. The separate `c7a9d99` checkpoint passes the complete browser suite, so this is awaiting confirmation in the eventual integrated commit rather than proven present there. Owner: Agent 02 frontend. This is a browser acceptance failure, not a search-ranking failure.

## Acceptance verdict

- Search Intelligence engineering: **PASS with PARTIAL relevance evidence**.
- Functional Excellence checkpoint: **PASS for the font correction; other founder features remain inherited evidence, not newly implemented by `c7a9d99`.**
- Founder acceptance readiness: **PARTIAL** due SYNC-001 and the Search-checkpoint Admin 360px failure; the Functional checkpoint’s browser run passes, so the integrated master must be retested.
- Local development readiness: **PASS** for focused work; no deployment was performed.
- Shared-database readiness: **Not re-evaluated here**; use the published PostgreSQL acceptance checkpoint.
- Private beta/public production: **BLOCKED** until the two confirmed UI/data-state defects are corrected and the ambiguous search set receives curator decisions.

Reproducible commands:

```text
node --test tests/search-intelligence.test.js
node --test
node qa/agent03/search-gold.cjs
node qa/agent03/search-score.cjs
node qa/agent03/search-heldout-acceptance.cjs
CHROME_PATH=/usr/bin/chromium node tests/e2e.js
node --test tests/fonts.test.js
```