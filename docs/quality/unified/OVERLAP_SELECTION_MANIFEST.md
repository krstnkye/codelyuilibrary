# 22-component overlap selection manifest

Status: integrated in the isolated unified rehearsal; awaiting integrated independent acceptance.

This checkpoint applies Codex 03's per-component decision matrix. It does not apply either competing repair set wholesale.

## Verified evidence

- Comparison: `CODELY_V5_OVERLAP_COMPARISON_ba0fc13.md`
- Comparison SHA-256: `e90755efa5b33321ddb2cb6483b47133dcbe7fe2a49bea31f4b5e8143609e8c3`
- Numbered recovery archive SHA-256: `84a91f436f9b86277b93a65833e6621d8f81b73e07adbf727923a095746fe1ae`
- Reassembled 16-ref bundle SHA-256: `d616aef77e57859967505bb59f4734d734a9f31855930c64f4f2a390361306a0`
- v5 source: `b4260c93753bc6cce8670b89ba12d6ced39d98bd`
- Claude source: `ba0fc13592f4e7c0d96832685a21f7c29de2aeb5`
- Preserved Phase 11.1 source: `0c75144df15aa3c6aec54202c658b9efab96e2fd`

The deterministic verifier is `tools/quality/integrate-overlap-selection.js`. `--check` compares each complete recipe call with its selected source and must report `22` matching recipes.

## Selected implementations

| Component ID | Selection | Source file |
| --- | --- | --- |
| inline-alert-notification | Claude | recipes-23.js |
| text-skeleton | v5 | recipes-23.js |
| searchable-dropdown | Claude | recipes-24.js |
| click-popover | v5 | recipes-24.js |
| card-carousel | v5 | recipes-24.js |
| tab-bar | v5 | recipes-25.js |
| centered-logo-navbar | v5 | recipes-26.js |
| gradient-divider | Claude | recipes-26.js |
| cta-banner | v5 | recipes-31.js |
| metric-dashboard-row | v5 | recipes-32.js |
| color-swatch | v5 | recipes-33.js |
| stats-counter | v5 | recipes-34.js |
| flip-digit-countdown | v5 | recipes-36.js |
| definition-tooltip | v5 | recipes-36.js |
| logo-and-newsletter-footer | v5 | recipes-38.js |
| gradient-fade-divider | Claude | recipes-38.js |
| content-placeholder-skeleton | Claude | recipes-39.js |
| dot-grid-pattern-background | Claude | recipes-39.js |
| video-speed-control-bar | Claude | recipes-41.js |
| event-countdown-card | v5 | recipes-41.js |
| organizational-chart-row | v5 | recipes-41.js |
| four-column-footer-with-newsletter | v5 | recipes-41.js |

Totals: 15 v5 and 7 Claude implementations.

## Preservation rules

- Existing component IDs and routes are unchanged.
- Generated runtime and Knowledge Core artifacts are regenerated through repository scripts.
- Phase 11.1 responsive repairs remain required and are verified separately.
- Known interaction observations from the source comparison remain evidence, not silently rewritten behavior.
- Integrated acceptance remains required before release. Production status is HOLD.

## Integrated checkpoint validation

- Selection verifier: 22/22 exact source matches.
- Focused customization, export-parity, recipe-wiring and reduced-motion tests: 13/13 passed.
- Lint: 485 files and 2,186 recipes passed.
- Repository validation: 2,186 components, 57 categories, zero registry errors; the existing 937 audit warnings remain classified work, not suppressed failures.
- Knowledge Core: 2,419 approved resources, zero errors and zero warnings.
- Automated component quality engine: 19/22 passed all applicable checks. All 22 passed render, runtime, accessibility-name, clipboard, standalone export, ZIP parity, asset-reference and customization-control checks.

The following selected v5 recipes retain narrow-preview overflow findings and require independent remediation/acceptance rather than an undocumented change to the selection:

| Component | Reproduced finding |
| --- | --- |
| event-countdown-card | overflow at 320px and 360px |
| organizational-chart-row | overflow at 320px and 360px |
| four-column-footer-with-newsletter | newsletter button overflow at 320px |

Automated evidence is stored outside the repository under the isolated Codex evidence directory. It is not independent acceptance.
