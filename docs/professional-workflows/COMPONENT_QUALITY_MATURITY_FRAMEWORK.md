# Component Quality Maturity Framework

Implemented as `tools/quality/component-maturity.js` (read-only; never edits recipes or IDs).

## Levels

| Level | Name | Requirements | Who can award |
| --- | --- | --- | --- |
| M0 | Broken | No markup, or missing id/category | Automated |
| M1 | Catalogued | Renders, but has a blocking static finding or weak metadata (description < 40 chars, < 4 tags, no selector) | Automated |
| M2 | Usable (automated) | No blocking finding: focus kept, fields labelled, images have alt, buttons named, animation respects reduced motion; metadata adequate | Automated |
| M3 | Professional | M2 + customization schema + recorded human review of responsive, accessibility, visual quality and uniqueness | Human reviewer flags in registry |
| M4 | Flagship | M3 + independent acceptance + export verified | Codex 03 |

Automated scoring never awards M3/M4 and never implies an accessibility, usability or performance result.

## Measured results

| Registry | Components | M1 | M2 | M3 | M4 |
| --- | --- | --- | --- | --- | --- |
| Candidate dbb15f6 (2,186 IDs, 57 categories) | 2,186 | 1,254 | 932 | 0 | 0 |
| main b5ad3e8 (809 IDs) | 809 | 187 | 622 | 0 | 0 |

Top findings on the 2,186 registry: no customization schema (2,186), no related components (2,186), unclassified style (1,685), no selector (937), fewer than 4 tags (777), unscoped JS (553), thin description (50), focus removed with no replacement (26), fixed width with no responsive rule (23), external URL (18), inline event handler (10), unlabelled field (8), animation without reduced-motion (7), nameless button (2). No exact duplicate sources.

Weakest categories by average score: search, timeline, dividers, maps, consent, stats, empty, chat, compare, video. Flagship candidates (highest automated score per category) are listed in [evidence/component-maturity-dbb15f6.md](evidence/component-maturity-dbb15f6.md).

## Improvement order (no inventory growth)

1. Fix the 43 blocking findings (PW-08). Component IDs stay unchanged.
2. Metadata pass by category, weakest first: selector, 4+ tags, style classification, related components. This directly improves search and blueprint recommendations.
3. Add customization schemas to one flagship per category, then review to M3.
4. Scope JS to the component root for the 553 unscoped components, starting with the ones recommended by the blueprint.
5. Only then consider new components, and only for categories under 30 that blueprints need.

Stable IDs and existing user projects are preserved: the scorer reads only, and every fix keeps `id` and `slug`.
