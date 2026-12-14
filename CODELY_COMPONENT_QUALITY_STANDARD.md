# Codely component quality standard

Applies to every new component and every batch. Complements Agent 03's `CODELY_COMPONENT_QUALITY_GATES.md` (branch `codex/agent03-quality-engineering-foundation`, `8beb9c3`); where they differ, the stricter rule wins.

## Required for approval

1. Stable unique id (from name via the factory), unique name, category from the registry, tags.
2. Clear purpose in `d`; difficulty `l`; root selector `s` that covers every element the component renders (including fixed overlays such as cursor bubbles).
3. Working HTML/CSS/JS, previewable in the sandbox with no page errors.
4. No horizontal overflow at 360 px and 1024 px. Inputs and blocks sized `width:100%` must use `box-sizing:border-box`.
5. Codely a11y audit (`core/a11y.js`) reports no critical or serious finding. Form fields have a `<label>` or `aria-label` (placeholder is not a label). Text contrast ≥ 4.5:1 (3:1 for large text).
6. Visible focus on every interactive element.
7. Motion standard below.
8. Not a near-duplicate: normalized-source bigram similarity < 0.72 against the whole library, and no "II/III" renames. Variants are recorded as variants, not as new components.
9. Original code, no external fonts/images/audio without a licence record; sample numbers are clearly sample data.
10. Registered: `npm run components:export && npm run knowledge:sync`, then `npm run check` with 0 errors and 0 warnings.

## Motion standard

- Every component with transitions, animations or scripted motion includes a component-level `@media (prefers-reduced-motion: reduce)` rule scoped to its own selector(s).
- Under reduce: no movement, scaling, parallax, clip/wipe reveals, cursor trailing, auto-advancing carousels or infinite loops. Colour, opacity and shadow changes up to 150 ms are allowed as feedback.
- Content must be visible without the motion. Scroll-reveal components add their visible state immediately when reduced motion is on or `IntersectionObserver` is missing.
- Scripts check `matchMedia('(prefers-reduced-motion: reduce)')` before starting pointer-following, timers or `requestAnimationFrame` loops. Loops stop when they have nothing left to animate.
- Essential motion (for example a progress indicator) stays but must not loop faster than once per second and must have a static equivalent.
- Verification: headless Chrome in normal and reduced contexts; under reduce no transition/animation longer than 1 ms except allowed feedback, and the visible element count does not drop.

The scoped CSS fallback used across the library:

```css
@media (prefers-reduced-motion:reduce){
  .x,.x *,.x::before,.x::after,.x *::before,.x *::after{
    transition-duration:.01ms!important;transition-delay:0ms!important;
    animation-duration:.01ms!important;animation-delay:0ms!important;
    animation-iteration-count:1!important;scroll-behavior:auto!important}}
```

It is a minimum, not a substitute for reviewing JavaScript-driven motion.

## Batch procedure

1. Scaffold through the Component Factory; never a parallel registry.
2. Run: `npm run lint`, `npm run components:validate`, `npm run components:audit`, `npm test`, the a11y and near-duplicate batch scripts (see `CODELY_COMPONENT_FACTORY_HANDOFF.md`), Agent 03's `qa/agent03/registry-gates.cjs`, `reduced-motion-audit.cjs` and `motion-regression.cjs`.
3. Hold back anything that fails, with the reason recorded in `factory/batches/<batch>.json`.
4. Commit one batch per commit with counts in the message; ask Agent 03 for acceptance.
