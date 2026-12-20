# Canonical component inventory and runtime performance

| Gate | Main `f31e527` | Provisional `dbb15f6` |
| --- | ---: | ---: |
| Source / generated registry unique IDs | 809 / 809 | 2,186 / 2,186 |
| Source categories | 57 | 57 |
| Runtime registry unique IDs | 809 | 2,186 |
| Canonical IDs present in runtime | 806 | 2,186 |
| Runtime aliases presented with a leading dash | 3 | 0 |
| Recipe files loaded | 22 / 22 | 53 / 53 |
| Empty raw HTML or CSS records | 0 | 0 |
| Duplicate IDs or exact HTML/CSS/JS groups | 0 | 0 |
| Declared HTML / CSS / vanilla JavaScript | 809 / 809 / 437 | 2,186 / 2,186 / 605 |

The candidate retains all 809 canonical IDs. Its fingerprints show 608 unchanged and 201 changed retained entries, plus 1,377 candidate-only IDs. The overlap contains no main-only canonical IDs. No generated registry metadata orphan was found. On main, the canonical detail routes for `as-featured-in-strip`, `sound-on-vsl-banner` and `or-text-divider` did not create a component stage. The same three legacy leading-dash routes opened previews. Provisional reversed this behavior, confirming the canonical source change. Prior bookmark/legacy alias compatibility is still open where required.

A source record and registered ID establish identity and discoverability. They cannot establish six-width rendering, usable controls, full accessibility or parity for every export. The 937 provisional factory warnings remain tracked. Zero byte-identical HTML/CSS/JS groups leaves near-duplicate semantic review open. React, TSX, Next, Systeme.io and Tailwind availability can depend on the converter and recipe, beyond base framework metadata. Prior sample confirms a customized Tailwind parity failure or missing disclosure. The browser register and test coverage use separate fields in the per-ID CSV.

## Provenance

All 1,377 new-to-main IDs exist in the recovered Claude 02 `1f5f364` registry and the combined `a1abbac` registry. Exactly 1,330 retain the recovered Claude 02 fingerprint. The remaining 47 were changed relative to that checkpoint. Repeating the same comparison against Claude 01's Phase 11 and Phase 11.1 snapshots tracks selected stabilization fingerprints. The ledger shows the commit and Git author for each recipe name line separately. Much of the Git blame points to the founder-named integration identity on `0db789e`. That identity cannot establish original human or agent authorship. Claude 02 supplied the catalogue expansion, Claude 01 supplied creative tools and later component stabilization, and Codex integrated and selectively repaired catalogue entries. Keep content provenance distinct from integration authorship.

## Comparable Chromium measurements

Linux Cloud, Node 24.22.3, Chromium 156, 2-CPU quota, warming authenticated routes, external requests blocked. Ran serial main → provisional → provisional → main with identical probe and viewport profiles. Per branch, four warm reloads and four observations each at 390px and 1440px. No hosted testing or founder data. Browser loopback URLs and exact hashes are in [benchmark evidence](evidence/benchmark-summary.json).

| Measured median | Main 809 | Provisional 2,186 |
| --- | ---: | ---: |
| Signed-in Home ready | 889 ms | 1,188 ms |
| JS heap at sample | 21.9 MB | 30.1 MB |
| 390px app-to-grid | 364 ms | 295 ms |
| 390px search route and results | 433 ms | 398 ms |
| 390px component iframe source | 282 ms | 222 ms |
| 1440px app-to-grid | 730 ms | 888 ms |
| 1440px search route and results | 807 ms | 748 ms |
| 1440px component iframe source | 371 ms | 411 ms |

Browser readiness tracks a visible DOM signal. Preview clocks stop when iframe source is present. Heap numbers are sampled JavaScript heap, excluding browser process and worker memory. Loopback warm results do not model cold Render or sustained traffic.

Decoded JavaScript was **2,364,636 → 4,830,453 bytes**. Eager recipe files accounted for **1,567,828 → 3,075,248 bytes**, about **61%** of the delta. Other JS accounted for **796,808 → 1,755,205 bytes**. The browser requested 22 versus 53 recipe files. The extra runtime includes additional product and creative tooling. Main and provisional both use eager script tags despite the existing generated registry and runtime chunk tooling. Gallery previews already delay offscreen initialization.

Codex 02 should evaluate separating compact search metadata from preview sources, loading creative route modules on demand, and retaining existing preview lazy loading with bounded live frames. Measure end-to-end auth entry, search indexing and scroll at 809, 2,186 and future inventories before setting budgets. Keep registry search relevance and compatibility checks intact. Existing synthetic 2,000-record search remained within its unchanged maintained budget in prior scoped runs. This measurement does not approve loading beyond 2,186 recipes.
