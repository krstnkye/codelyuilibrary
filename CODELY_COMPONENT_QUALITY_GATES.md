# Component quality gates

Every candidate requires a unique ID, schema-valid metadata, category, tags, source, dependencies, framework/platform compatibility, provenance/license status, safe sandbox preview, export, accessibility notes, responsive status, reduced-motion handling, and Knowledge Core registration.

`qa/agent03/registry-gates.cjs` checks structural fields, duplicate IDs/names, source/provenance, framework/tags, license status and motion review. Warnings require human review; they are not silently suppressed. Near-duplicate review should compare normalized source, structure and metadata, with visual comparison reserved for flagged candidates.

Baseline result on the current master: 809 components and no structural errors, but 202 component records have `animation.present` with `animation.reducedMotionReviewed: false`, and the Knowledge index has two duplicate IDs (`ai` and `playground`) across different resource types. These are metadata/registry-review findings, distinct from the existing CSS reduced-motion audit, and remain open until reconciled.

Maintain separate counts for approved components, variants, templates, sections, animations, concepts and rejected resources. A color-only change does not create a new component without documented semantic value.

Expansion gates: run the complete structural gate at 1,000, 1,250, 1,500, 1,800, 2,000 and 2,200 components; add representative preview/export/search/accessibility/performance samples at each checkpoint.
