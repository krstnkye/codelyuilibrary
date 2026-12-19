# Shared ID and Motion Repair Report

## Shared ID repair

Root cause: duplicated slug logic removed trailing punctuation but could retain a leading dash when a component name began with punctuation or emoji. Selector construction and downstream quality/customization lookup then disagreed.

Repair:

- `core/registry.js` owns the canonical `rid()` normalization and strips leading and trailing separators.
- `app.js`, quality inventory/probes and lint consumers use the same canonical behavior.
- Generated Knowledge artifacts were regenerated from the unchanged recipe IDs.
- IDs were not renamed: `as-featured-in-strip`, `sound-on-vsl-banner`, `or-text-divider`.

Before: 0/3 passed the complete targeted quality path.  
After: 3/3 pass preview rendering, customization, clipboard, standalone HTML and generated ZIP inspection.

## Motion controls

Root causes included selectorless overrides being discarded, pseudo/nested/multiple animation gaps, variable timing values, and quality-run contamination from a reused browser Window.

The shared controller in `core/customize.js` now applies speed, additive delay and pause to real `document.getAnimations()` objects. It is idempotent, supports nested and multiple animations, preserves exact reset defaults, persists through generated source, and does not force motion when reduced motion is requested. The acceptance runner destroys the prior Window between components and measures actual animation timing.

Result:

- 84 IDs exercised.
- 80 components expose supported CSS animation controls.
- 240/240 advertised checks pass (speed, delay, pause).
- Four JavaScript-timer components no longer expose unsupported CSS controls.
- Normal-motion rendering remains active; reduced-motion rendering remains understandable and static where movement is non-essential.

