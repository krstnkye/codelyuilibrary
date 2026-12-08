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

The existing `recipes-*.js` files remain the runtime source during Phase 1 so the current site does not need to be rebuilt. The exported registry provides the migration bridge to chunked JSON modules and a richer search index. Once the runtime reads versioned registry chunks, the legacy recipe files can be retired deliberately.
