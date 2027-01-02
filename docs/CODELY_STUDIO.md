# Codely Studio

*Your imagination. Your canvas. Your code.*

Codely Studio is the visual design area of Codely. It has two working tools, the **Gradient Maker** and the **Background Maker**, plus a hub and a private vault. Both tools run entirely in the browser: no AI API, account or server is needed. Saved designs stay in the user's browser and are **not** official Codely components.

| Route | What it is |
|---|---|
| `#create/studio` | Hub: tagline, the two tools, gradient and background starting points |
| `#create/gradient` | Gradient Maker (`?tab=presets\|generate\|image`) |
| `#create/background` | Background Maker (`?tab=layers\|add\|presets`, `?preset=<id>`) |
| `#create/saved` | My designs vault (`?kind=gradient\|background`) |

`#studio` remains the Mascot Studio (legacy route), which is why Studio uses `#create/…`. `#create` itself is the Website & Funnel Creator; the Studio hub lives at `#create/studio`.

## Files

| File | Role |
|---|---|
| `core/color.js` | `CodelyColor`: parse and format HEX, RGB, HSL, HSV, OKLCH and OKLAB with alpha; contrast and WCAG grade; mixing in sRGB, HSL, OKLab and OKLCH; harmonies; seeded RNG (`rng`, `hashSeed`, `newSeed`); random palettes; k-means palette extraction (image to gradient). |
| `core/paint.js` | `CodelyPaint`: a shared paint model (linear, radial, conic, svg, image) that becomes CSS (`toCSS`) or is drawn on a canvas (`render`). Image exports use this, so they match the preview. |
| `core/gradient.js` | `CodelyGradient`: gradient model, `normalize` (validation), `build` (CSS, keyframes, reduced motion, pointer and scroll JS), `exports` (CSS, one-line background, vars, text, border, HTML page, SVG, React, Tailwind, JSON), generators (`generate`, `style`, `variations`, `fromPalette`) and `presetToConfig`. |
| `core/bg-engines.js` | `CodelyBgEngines`: 11 canvas engines (particles, rain, waves, stars, trails, ripples, grid, noise, flow, blobs, mesh) and the `kit` that handles DPR, resizing, pausing when hidden or off-screen, reduced motion and the pointer. Engines are exported with `fn.toString()`, so they must stay self-contained. |
| `core/background.js` | `CodelyBackground`: the control schema (`CTRL`, `GROUPS`), **83 generators** (`GENS`, `BY`) in 6 categories, validation (`normalize`, `LIMITS`), the compositor `build()` (one source of truth for preview and export), `mount()` (live preview), `exports()`, `raster()` (PNG, JPEG and WebP), the randomizers (`randomizeLayer` with locks and `randomStack`), `presetToConfig` and `toGradient`. |
| `content/gradient-presets.js` | 217 gradient presets in 25 collections, in a compact string format. |
| `content/background-presets.js` | 53 multi-layer background presets in the 15 required collections. |
| `platform/studio-tools.js` | `CX.studio` shared services: tool registry, storage, undo history, validated import, colour picker, image export panel, export dialog, contrast checker, offline "Describe it" parser, overlays, apply-to-component, Factory draft. Also the `#create/studio` hub and the `#create/saved` vault. |
| `platform/studio-gradient.js` | The Gradient Maker view. |
| `platform/studio-background.js` | The Background Maker view. |
| `platform-studio.css` | Studio styles. Classes start with `cx-st-` (`cx-cpk-` for the colour picker, `cx-ov-` for content overlays). |
| `tests/studio.test.js`, `tests/e2e-studio.js` | Unit tests and browser checks. |

The script order in `index.html` is: core modules, then `core/color.js`, `paint.js`, `gradient.js`, `bg-engines.js`, `background.js`, then the two preset files, then the platform views, then `platform/studio-tools.js`, `studio-gradient.js` and `studio-background.js`.

## Data model

**Gradient** (`CodelyGradient.normalize`):

```js
{ v: 1, name, type: 'linear'|'radial'|'conic'|'mesh', repeat, repeatSize, angle, cx, cy,
  shape: 'ellipse'|'circle', size, interp: 'srgb'|'hsl'|'oklab'|'oklch',
  stops: [{ c: '#RRGGBB', a: 0..1, p: 0..100, lock }],            // 2 to 16
  mesh: { base, mode: 'css'|'canvas', blur, points: [{ x, y, c, a, r, lock }] },  // 2 to 12
  noise: 0..100, grain, anim: { kind, dur, ease, dir, amount } }
```

Interpolation other than sRGB is baked into extra sRGB stops, so the output works in every browser. A CSS mesh is labelled as layered radial gradients. Only `mesh.mode: 'canvas'` performs true point-to-point blending (IDW in OKLab), and it needs the exported script.

**Background** (`CodelyBackground.normalize`):

```js
{ v: 1, name, bg: '#RRGGBB', w, h,
  layers: [{ id, gen, name, visible, locked, opacity, blend, o: { ...generator options } }],  // bottom to top
  fx: { vignette, brightness, contrast, saturate, intensity } }
```

The limits are 10 layers, 3 canvas layers, and image layers up to 1.5 MB as PNG, JPEG, WebP or GIF data URLs only (no SVG, because SVG can carry scripts).

**Saved data**: localStorage key `codely-studio-v1` holds `{ designs, favs, recents, colors: { history, favs }, drafts, prefs }`. Every saved design has one of the kinds `gradient`, `background`, `motion`, `director`, `2050` or `atlas`; `ST.saveDesign(kind, config, name, id)` refuses any other kind and returns the stored design, or `null` when nothing was stored, so show success only for a returned design. Tools without an inline name field save through `ST.saveDialog`. A config file exported from Studio looks like `{ codelyStudio: 1, kind, exportedAt, config }`.

## Adding things

- **A background generator**: add `gen({ id, name, cat, desc, method, anim, inter, perf, ctrls, def, render })` in `core/background.js`.
  - `ctrls` must list only the controls that change the output. The UI shows exactly these, grouped by `CTRL[k].g`.
  - Every control needs a default in `def`.
  - `render(o)` returns `{ fill, paints, el, anim, drift, engine, eo, follow, scroll }`.
  - Run `npm test`. It checks clean CSS, runnable JS, reduced motion and no animation faster than 0.5 s.
- **A canvas engine**: add it to `core/bg-engines.js` with the signature `engine(canvas, opts, kit) -> stop`.
  - Keep it self-contained (no outer variables), because it is serialized into exports.
  - Respect `K.still`, and keep the particle count bounded.
- **A preset**:
  - Gradients: add a line to `content/gradient-presets.js`.
  - Backgrounds: add `{ id, n, col, bg, l: [[gen, opts, opacity, blend, name]], fx }` to `content/background-presets.js`.
  - Ids must be unique. The tests validate every preset.
- **A future tool** (Palette, Shadow, Pattern, SVG Shape, Animation, Typography, Border, Bento, Design Token or CSS Effects maker):
  1. Put the model in `core/<tool>.js` (UMD, unit-tested) and the view in `platform/studio-<tool>.js` (`V['create/<tool>']`).
  2. Call `CX.studio.registerTool({ id, name, route, desc, icon })`. The hub lists only registered tools, so **do not register a tool until it works**. There are no placeholder pages.
  3. Reuse `CX.studio` for storage, history, the colour picker, the export dialog, the image panel, contrast and import.
  4. Add the route to `PAGES` in `platform/shell.js` and to `server/knowledge/pages.js`, then add tests.

## Integrations

- **Gradient to Background**: "Use as a background" opens Background Maker with a gradient layer. "Edit in Gradient Maker" on a gradient layer opens the Gradient Maker with an **Apply to background** button that writes the gradient back into that layer.
- **Background to Gradient**: "Extract the gradient" (`CodelyBackground.toGradient`).
- **Playground**: "Open in Playground" uses `CX.openInPlayground`.
- **Codely components**: "Apply to a Codely component" lists components that use the lime accent. It replaces the lime fills with the gradient and opens the result in the Playground. The component itself is never modified.
- **Codely AI**: "Ask Codely AI" opens the chat with a prompt.
  - A real model answers only when a provider is connected (`CodelyAgent.status()`). Otherwise the user is told the offline helper is answering.
  - "Describe it" is a keyword matcher and is labelled "not AI".
- **Component Factory**: "Factory draft (.json)" downloads a `status: "draft"` file for maintainers. Drafts go in `factory/drafts` and are never counted as components.
- **Knowledge Core**: `server/knowledge/core.js` adds `kind: 'studio'` docs. These cover the overview, each tool, the generator categories and each preset collection, built from the Studio files in an isolated `vm` context. Run `npm run knowledge:sync` after changing presets or generators.
- **Mascot**: shows `thinking` on generate, `coding` on export, `celebrate` on save or copy (rate-limited by the shell), `explain` on content previews and `confused` on failed imports. It follows the shell's reduced-motion handling.

## Safety and accessibility

- Imported configs are parsed as JSON (2 MB maximum) and passed through `normalize`. Unknown generators and options are dropped, names have `<` and `>` removed, and image sources must be raster data URLs. Nothing imported is ever executed.
- Generated runtime JS comes only from Codely's own engines. The preview runs the same validated configs and never evaluates exported code strings.
- The image exports are capped:
  - Each side can be at most 7680 px.
  - The total can be at most about 8.7 MP (4K).
  - Errors are shown in the dialog.
- There is no video or GIF export because no encoder is implemented. Animated designs export their first frame as an image.
- Animations:
  - They are at least 0.5 s long (enforced by tests).
  - There is no strobing.
  - Exports include `prefers-reduced-motion` rules.
  - Canvas engines draw a still frame for reduced motion and pause when hidden or off-screen.
- The contrast checker rasterizes the real background behind the text area and reports the lowest and average contrast ratio. It warns that animated backgrounds change over time.
- Every control has a label. Toggles use `aria-pressed`, and the stop and point handles are keyboard-operable (arrow keys, Shift for bigger steps, Delete, Enter).
- Keyboard shortcuts are listed under More, then Keyboard shortcuts:

  | Keys | Action |
  |---|---|
  | Ctrl+Z | Undo |
  | Ctrl+Shift+Z or Ctrl+Y | Redo |
  | Ctrl+S | Save |
  | R | Randomize |
  | E | Export |
  | F | Fullscreen |
  | A | Add a stop (Gradient Maker) |
  | P | Play or pause (Background Maker) |
  | H | Hide or show the selected layer (Background Maker) |
  | Alt+↑ / Alt+↓ | Move the selected layer (Background Maker) |
  | Delete | Delete the selected layer (Background Maker) |

## Checks

```bash
npm run lint
npm test                 # includes tests/studio.test.js
npm run e2e
npm run e2e:studio       # Studio browser checks
npm run check            # includes the ecosystem check (7 products, including studio)
```

## Known limits and next steps

- There is no video or GIF export (it would need a real encoder such as WebCodecs plus a muxer).
- Thumbnails are still renders. Canvas generators draw one frame and CSS animations are stopped.
- The CSS mesh is an approximation. Use canvas mode for true blending.
- Future makers (see the list above) are documented here only. None of them has a page yet.
