# Codely 2050 experience audit

Owner: Claude 02 (Product Experience and Beta Readiness Lead). Status: **verified on `dbb15f6`**. Production remains **HOLD**.

Evaluated revision: `dbb15f6` (`codex/local-provisional-integration-8080`). Method: source inspection of `codely2050/src/*.js` and `codely2050/core/c2050.js`, plus scripted walkthrough of the `#create/2050` route at 1440×900 and 390×844. **No human tester has used Codely 2050 in this evaluation.**

## Summary

Codely 2050 ships **36 experience blueprints** across **10 design universes**. Every blueprint is a detailed structured prompt: concept, palette, typography, layout, sections, motion storyboard, tech spec and accessibility notes. The UI lets a member customize framework, layout, palette and typography, then **Compile prompt** or **Export** the blueprint.

**All 36 experiences have `status: 'prompt'`**. No live interactive demonstration, working component or complete website experience ships in `dbb15f6` or in `origin/main` (`f31e527`). The header comment in `experiences-flagship.js` says "the 9 that get live demos", but every entry registers with `status: 'prompt'`.

The runtime modules `codely2050/kit.js` (171 lines, demo sandboxing/bridge) and `core/c2050.js` (628 lines, validation/search/customizer/prompt compiler/SVG previews) are present and functional. They are the scaffolding for demos but do not contain any rendered experience.

### Demo history on other branches

Commit `d3b3c8f` ("Add Codely 2050 demo kit and core module") added `kit.js` and `core/c2050.js`. Earlier patches (handoff `0009`, `0011` on `claude/agent01-creative-studio`) referenced AETHER WebGL and flagship demos, but **none of that code is in `dbb15f6` or any branch reachable from the current clone**. No files matching `codely2050/demos*`, `codely2050/demo*` or `codely2050/live*` exist on any branch (`git log --all` returns no commits for those paths).

## Classification key

| Classification | Definition |
|---|---|
| **Prompt only** | A complete structured prompt (concept, palette, sections, motion, tech spec). No rendered HTML/CSS/JS demo. The UI shows a "Prompt only" chip. The member gets a text prompt for an external AI coding agent |
| **Working component** | A self-contained rendered HTML/CSS/JS component that can be previewed in the browser. Not a full page experience |
| **Interactive demonstration** | A multi-section rendered page with working interactivity (scroll effects, hover, click, WebGL/Canvas) that demonstrates the blueprint's concept |
| **Complete website experience** | A fully functional, responsive, accessible website that implements every section of the blueprint with real content placeholders |

## 10 design universes

| # | Universe ID | Universe name | Motif | Experiences |
|---|---|---|---|---|
| 1 | `cinematic-realities` | Cinematic Realities | cinematic | AETHER, MONOLITH, DEPTH MAP |
| 2 | `spatial-futures` | Spatial Futures | spatial | EVENT HORIZON, INFINITE MUSEUM, ZERO GRAVITY |
| 3 | `synthetic-life` | Synthetic Life | synthetic | BIOFORM, HERBARIUM, BLOOM |
| 4 | `liquid-dimensions` | Liquid Dimensions | liquid | CHROMA 2050, PRISMATIC, SOFT MATTER, GLASS MORPHISM |
| 5 | `cosmic-architecture` | Cosmic Architecture | cosmic | NEURAL BLOOM, ORBITAL, TOPOLOGY |
| 6 | `post-digital-editorial` | Post-Digital Editorial | editorial | ECHO, KINETIC TYPE, VINYL |
| 7 | `machine-intelligence` | Machine Intelligence | machine | CHRONOS, SIGNAL, RETRO TERMINAL, CIPHER |
| 8 | `beyond-minimalism` | Beyond Minimalism | minimal | LIQUID ARCHIVE, INK WASH, SPECTRUM |
| 9 | `digital-dreamscapes` | Digital Dreamscapes | dreamscape | TERRAFORM, SOUND GARDEN, MEMBRANE |
| 10 | `living-data` | Living Data | data | WAVEFORM, GRID CITY, NEON DISTRICT, TESSELLATE, PAPER FOLD, CRYSTAL |

## 36 experiences — full inventory

### Flagship experiences (9) — `experiences-flagship.js`

These are described in the source as "the 9 that get live demos". All are prompt-only at `dbb15f6`.

| # | ID | Name | Universe | Render tech | 3D | Complexity | Interactivity | Classification at `dbb15f6` | Demo on other branch? |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `aether` | AETHER | Cinematic Realities | WebGL | Yes | advanced | ambient | **Prompt only** | Referenced in older patches (not in current clone) |
| 2 | `monolith` | MONOLITH | Cinematic Realities | WebGL | Yes | advanced | interactive | **Prompt only** | No |
| 3 | `event-horizon` | EVENT HORIZON | Spatial Futures | CSS 3D | No | advanced | interactive | **Prompt only** | No |
| 4 | `bioform` | BIOFORM | Synthetic Life | Canvas 2D | No | advanced | playable | **Prompt only** | No |
| 5 | `neural-bloom` | NEURAL BLOOM | Cosmic Architecture | Canvas 2D | No | advanced | ambient | **Prompt only** | No |
| 6 | `zero-gravity` | ZERO GRAVITY | Spatial Futures | CSS 3D | No | considered | interactive | **Prompt only** | No |
| 7 | `echo` | ECHO | Post-Digital Editorial | CSS | No | considered | ambient | **Prompt only** | No |
| 8 | `chronos` | CHRONOS | Machine Intelligence | CSS, Canvas 2D | No | considered | interactive | **Prompt only** | No |
| 9 | `liquid-archive` | LIQUID ARCHIVE | Beyond Minimalism | CSS | No | considered | interactive | **Prompt only** | No |

### Concept experiences batch 1 (14) — `experiences-concepts-1.js`

| # | ID | Name | Universe | Render tech | Complexity | Interactivity | Classification at `dbb15f6` |
|---|---|---|---|---|---|---|---|
| 10 | `chroma-2050` | CHROMA 2050 | Liquid Dimensions | WebGL | advanced | playable | **Prompt only** |
| 11 | `infinite-museum` | INFINITE MUSEUM | Spatial Futures | CSS 3D | advanced | interactive | **Prompt only** |
| 12 | `prismatic` | PRISMATIC | Liquid Dimensions | WebGL | considered | ambient | **Prompt only** |
| 13 | `soft-matter` | SOFT MATTER | Liquid Dimensions | CSS | considered | interactive | **Prompt only** |
| 14 | `signal` | SIGNAL | Machine Intelligence | Canvas 2D | advanced | interactive | **Prompt only** |
| 15 | `aurora` | AURORA | Cosmic Architecture | WebGL | advanced | ambient | **Prompt only** |
| 16 | `terraform` | TERRAFORM | Digital Dreamscapes | Canvas 2D | advanced | playable | **Prompt only** |
| 17 | `paper-fold` | PAPER FOLD | Living Data | CSS 3D | considered | interactive | **Prompt only** |
| 18 | `grid-city` | GRID CITY | Living Data | CSS, Canvas 2D | advanced | interactive | **Prompt only** |
| 19 | `waveform` | WAVEFORM | Living Data | Canvas 2D, CSS | considered | ambient | **Prompt only** |
| 20 | `herbarium` | HERBARIUM | Synthetic Life | Canvas 2D | advanced | playable | **Prompt only** |
| 21 | `retro-terminal` | RETRO TERMINAL | Machine Intelligence | CSS | considered | interactive | **Prompt only** |
| 22 | `crystal` | CRYSTAL | Living Data | WebGL | advanced | interactive | **Prompt only** |
| 23 | `membrane` | MEMBRANE | Digital Dreamscapes | Canvas 2D | considered | playable | **Prompt only** |

### Concept experiences batch 2 (13) — `experiences-concepts-2.js`

| # | ID | Name | Universe | Render tech | Complexity | Interactivity | Classification at `dbb15f6` |
|---|---|---|---|---|---|---|---|
| 24 | `kinetic-type` | KINETIC TYPE | Post-Digital Editorial | CSS | considered | ambient | **Prompt only** |
| 25 | `depth-map` | DEPTH MAP | Cinematic Realities | CSS | considered | interactive | **Prompt only** |
| 26 | `orbital` | ORBITAL | Cosmic Architecture | CSS, Canvas 2D | considered | interactive | **Prompt only** |
| 27 | `ink-wash` | INK WASH | Beyond Minimalism | Canvas 2D | advanced | interactive | **Prompt only** |
| 28 | `neon-district` | NEON DISTRICT | Living Data | CSS, Canvas 2D | advanced | interactive | **Prompt only** |
| 29 | `tessellate` | TESSELLATE | Living Data | CSS | considered | interactive | **Prompt only** |
| 30 | `sound-garden` | SOUND GARDEN | Digital Dreamscapes | Web Audio, Canvas 2D | advanced | playable | **Prompt only** |
| 31 | `glass-morphism` | GLASS MORPHISM | Liquid Dimensions | CSS | considered | interactive | **Prompt only** |
| 32 | `vinyl` | VINYL | Post-Digital Editorial | CSS, Canvas 2D | considered | interactive | **Prompt only** |
| 33 | `topology` | TOPOLOGY | Cosmic Architecture | Canvas 2D | advanced | interactive | **Prompt only** |
| 34 | `bloom` | BLOOM | Synthetic Life | CSS, Canvas 2D | considered | ambient | **Prompt only** |
| 35 | `cipher` | CIPHER | Machine Intelligence | CSS | considered | interactive | **Prompt only** |
| 36 | `spectrum` | SPECTRUM | Beyond Minimalism | CSS | considered | interactive | **Prompt only** |

## Blueprint quality assessment

Each flagship blueprint includes: concept narrative, experience description, signature effect with technical implementation, identity/tone/mood, full palette (6 colours with roles), typography spec, layout, materials, navigation, hero, CTA, footer, 4–6 detailed sections (each with content, layout, visuals, motion, interaction, responsive notes), motion storyboard (entrance, hero, scroll, camera, hover, click, timing, exit, reduced-motion), 3D scene description (when applicable), tech spec (rendering, libraries, components, state, budget), render tags, accessibility notes and related experiences.

Concept blueprints follow the same schema but with slightly less detail in sections and motion.

**Quality verdict**: The prompts are production-quality structured briefs. An AI coding agent (Cursor, Windsurf, Claude) given one of these blueprints plus the kit.js runtime would have enough specification to build a working page. The gap is that **no rendered output exists for the user to see before committing to a build**.

## Runtime infrastructure

| File | Lines | Purpose | Status at `dbb15f6` |
|---|---|---|---|
| `codely2050/kit.js` | 171 | ES5 demo sandbox: pause, reduced motion, quality tiers, colour/font application, WebGL helpers, parent-frame bridge | Present, functional, unused (no demos to sandbox) |
| `core/c2050.js` | 628 | UMD core: blueprint validation, search/facets, customizer config, prompt compiler, blueprint JSON export, concept SVG previews, Experience Director | Present, functional |
| `codely2050/src/universes.js` | ~140 | 10 universe definitions with shared defaults | Present, functional |
| `codely2050/src/experiences-flagship.js` | ~660 | 9 flagship blueprints | Present, all `status: 'prompt'` |
| `codely2050/src/experiences-concepts-1.js` | ~365 | 14 concept blueprints | Present, all `status: 'prompt'` |
| `codely2050/src/experiences-concepts-2.js` | ~340 | 13 concept blueprints | Present, all `status: 'prompt'` |

## Render technology breakdown

| Render tech | Count | Examples |
|---|---|---|
| WebGL | 6 | AETHER, MONOLITH, CHROMA 2050, PRISMATIC, AURORA, CRYSTAL |
| Canvas 2D | 10 | BIOFORM, NEURAL BLOOM, SIGNAL, TERRAFORM, HERBARIUM, MEMBRANE, INK WASH, SOUND GARDEN, TOPOLOGY, BLOOM |
| CSS 3D | 4 | EVENT HORIZON, ZERO GRAVITY, INFINITE MUSEUM, PAPER FOLD |
| CSS only | 11 | ECHO, LIQUID ARCHIVE, SOFT MATTER, RETRO TERMINAL, KINETIC TYPE, DEPTH MAP, TESSELLATE, GLASS MORPHISM, CIPHER, SPECTRUM, NEON DISTRICT (partial) |
| Mixed (CSS + Canvas) | 5 | CHRONOS, GRID CITY, WAVEFORM, ORBITAL, VINYL |

## Findings and recommendations

| ID | Finding | Priority | Recommendation |
|---|---|---|---|
| PX-35 | All 36 experiences are prompt-only. The header comment promises "live demos" for the flagship 9, but none exist on the candidate | P1 (copy) / P3 (demos) | **P1 copy**: change the header to "the 9 flagship blueprints" and add "Live demos are planned" to the 2050 landing page. **P3**: build 2–3 flagship demos (AETHER, ECHO, KINETIC TYPE recommended as they span WebGL, CSS and typography) as proof of concept |
| PX-19 | Experience rows lack thumbnails or concept labels | P2 | Show the existing SVG concept preview from `c2050.js` or a "Concept" badge on each row |
| NEW | The "Compile prompt" button label is opaque to non-technical users | P2 | Rename to "Get build prompt" with a sub-line "Copy this prompt into your AI coding tool" |
| NEW | No connection from 2050 to the Prompts library or Platform guides | P2 | After compiling, show "Use this prompt in Cursor, Windsurf or Claude" with a link to the matching Learn lesson |
| NEW | Customization options (Framework, Styling, Navigation, Hero layout, Footer, Palette, Site name) work but produce no visual preview of the changes | P2 | Show a live-updated concept SVG or colour swatch as the user changes options |

## Acceptance criteria for functional 2050 demos (PX-35, P3)

See `CODELY_ACCEPTANCE_CRITERIA.md` §5 for the full acceptance criteria for interactive demonstration functionality.
