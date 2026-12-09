# Codely Component Factory

The Component Factory is the internal production workflow for expanding Codely without turning the runtime into a collection of ungoverned files.

## Commands

```bash
npm run components:validate
npm run components:audit
npm run components:export
npm run components:scaffold -- --name "Spotlight CTA" --category buttons --style futuristic
```

- `components:validate` loads every existing recipe, checks required fields, IDs, categories, levels, preview layouts, JavaScript syntax, and exact source duplication.
- `components:audit` prints coverage and quality warnings, including missing reduced-motion fallbacks.
- `components:export` creates the machine-readable registry at `data/component-registry.json`.
- `components:scaffold` creates a non-runtime draft in `factory/drafts/`. A draft is not counted until it is reviewed, registered, and validated.

## Production stages

1. Concept and intended user need.
2. Category, family, and design-style assignment.
3. Original implementation.
4. Responsive and interaction-state review.
5. Accessibility and reduced-motion review.
6. Duplicate and licensing review.
7. Desktop and mobile visual verification.
8. Registration in the runtime source.
9. `npm run components:validate`.
10. Registry export and approval.

Only `approved` components may count toward public milestones. Color-only changes, spacing-only changes, unfinished drafts, and generator permutations do not count as separate components.

## Current migration rule

The existing `recipes-*.js` files remain the editable source of truth during Phase 1. The browser no longer loads them directly: `components:export` generates the metadata-only runtime index and per-category source chunks. Always regenerate and validate after recipe edits; retire the legacy recipe authoring format only after a reviewed replacement can produce the same registry and chunks.
