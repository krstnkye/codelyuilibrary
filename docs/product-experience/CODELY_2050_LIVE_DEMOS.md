# Codely 2050 live demos (Claude 02, 2026-12-21)

Branch `claude/claude02-creative-implementation`, based on `claude/claude02-innovation-roadmap-v2` (`d9fcbcf`, on the accepted URC-01 candidate `d9b59e2`). Status: **Experimental, gate-validated**; independent acceptance by Agent 03 pending. Nothing here touches `index.html`, `app.js`, the shell, navigation, server routes, beta files or pricing.

## What was unfinished

Codely 2050 shipped a complete live-demo pipeline (`codely2050/kit.js`, `CodelyC2050.prepareDemo/splitDemo/liveConfig`, the `demo` status and its validator) but **no demo files**: all 36 experiences were prompt-only. The Studio view at `#create/2050` was also partly nonfunctional on the candidate:

| Control | Defect on `d9b59e2` | Now |
|---|---|---|
| Compile prompt | `CX.codeViewer()` returns an element; nothing was shown | Opens the prompt in a dialog with copy and download |
| Export | `ST.exportDialog(name, items)` wrong signature, threw on click | Prompt, blueprint and config files; standalone demo HTML; Open in Playground |
| Save to vault | `ST.saveDesign(name, cfg)` wrong signature: saved a 2050 config as a Background | Customisation is remembered per experience in Studio prefs (`codely-studio-v1` → `prefs['c2050-custom']`), with Reset |
| Recommend | `C.recommend(pool, unis, brief)` arguments swapped, `CX.dialog` called with positional args | "Similar experiences" ranks the other 35 from the selected one; clicking one opens it |
| Live demo HTML (export) | `C.prepareDemo(exp, uni, cfg)` wrong signature | Kit and customisation inlined; no sandbox bridge in the file |
| Palette inputs | Changes list never refreshed | Live: colours, site name, motion and quality reach the running demo |
| Layout | `.cx-st-wrap` had no CSS: panels stacked full width | Three panels at ≥1100px; stage, customiser, list stacked below |

The nine flagship demos from the December 9 line (project files `handoff/patches-latest/0009`, `0011`) were reviewed and **not ported**: they predate the kit, contain bracketed placeholder copy, and the WebGL ones draw nothing under reduced motion.

## The three demos

| Demo | Concept | Interaction | Motion and sound safety |
|---|---|---|---|
| `echo` | A website you can hear: a 4×16 sequencer whose beat drives the headline's variable-font weight, width and baseline | Toggle steps (mouse, touch, arrow keys + Space), presets, BPM 60–180, volume, mute | Sound is synthesised with Web Audio (no files); nothing plays until Play; Escape, tab hide and leaving stop it; reduced motion keeps the grid and drops the type pulse |
| `monolith` | The page is a sundial: scroll moves the sun across a desert slab from dawn to night | Scroll, or the Time slider (keyboard), with "Follow scroll" | Canvas 2D, redrawn only when the time changes; reduced motion shows golden hour; quote reveal is skippable |
| `chronos` | The page redesigns itself across five typographic eras | Era navigator, Swiss 12-column grid toggle, variable-weight lab with a live clamp() readout | Colours interpolate only in a short band; ink switches at the midpoint so text never sits on a muddy middle; reduced motion snaps at section boundaries |

Monolith uses Canvas 2D rather than the raymarched WebGL the blueprint describes; that is stated in the blueprint's `demo.notes` and shown in Studio.

## Gates and tests

- `node tools/c2050-demo-check.js` (browser, Codely sandbox CSP, opaque origin): loads, network (fonts only), pauseControl, liveConfig, names, cleanup, mobile360, reducedMotion, plus audioControls for Echo. All three: 100% of gates. The blueprint `review.score` is that share, not a quality rating.
- `node --test tests/c2050-demos.test.js`: 5 tests (validator with file checks, honest review records, kit contract, ES5, no autoplay/placeholder/pricing, export split, Echo audio rules).
- `CHROME_PATH=... node tests/e2e-c2050.js`: 28 checks of the Studio flow (sandbox attribute, no sound before Play, pause/reduced reach the demo, live colour and name, export download contents, similar, persistence and reset, prompt-only labelling, full-size dialog, iframe teardown on route change, no page errors).
- Regression: `npm test` 270/270, `npm run lint`, `npm run check` (0 errors), `npm run e2e:studio` all pass.

## /tmp portability issue (resolved)

`tests/data-environment.test.js` created its founder fixture inside the checkout, and founder mode refuses any path with a `tmp`, `temp`, `test(s)` or `synthetic` segment by design, so a checkout under `/tmp` or `%TEMP%` failed that test. Two fixes were made in parallel: `2862c03` (creative branch) skipped the test there; `66651f4` (Genome v2) moves the fixture to the home folder and skips only when both the checkout and home are guarded. The reconciled branch keeps the `66651f4` version because it keeps the coverage. The server rule is unchanged.

## Integration notes (for Agent 02 / Agent 03)

1. Files: `codely2050/demos/*.html` (new), `codely2050/src/experiences-flagship.js` (3 records), `platform/studio-2050.js` (rewritten, same route and tool registration), `platform-studio.css` (appended block), `tools/c2050-demo-check.js`, `tests/c2050-demos.test.js`, `tests/e2e-c2050.js`, `tests/data-environment.test.js`.
2. No new script tags; demos are fetched on demand from `codely2050/demos/` (members-only static path, already deployed by `vercel.json`).
3. Suggested `package.json` script (shared file, not edited here): `"e2e:c2050": "node tests/e2e-c2050.js"`.
4. Promote a demo from `demo` to `validated` only after Agent 03 accepts it; the validator then requires every gate to be `pass`.
5. N1 (one Studio entry) is unaffected: `#create/2050` keeps its route; the new `?x=<id>` deep link is additive.

## Classification of all 36 experiences

| Experience | Class | Rendering | Interactivity |
|---|---|---|---|
| aether | Prompt-only blueprint + generated concept SVG | webgl | interactive |
| monolith | Interactive live demo (export-ready HTML) | webgl | ambient |
| event-horizon | Prompt-only blueprint + generated concept SVG | webgl | interactive |
| bioform | Prompt-only blueprint + generated concept SVG | canvas2d | playable |
| neural-bloom | Prompt-only blueprint + generated concept SVG | canvas2d | ambient |
| zero-gravity | Prompt-only blueprint + generated concept SVG | css3d | playable |
| echo | Interactive live demo (export-ready HTML) | webaudio | playable |
| chronos | Interactive live demo (export-ready HTML) | css | interactive |
| liquid-archive | Prompt-only blueprint + generated concept SVG | css | interactive |
| chroma-2050 | Prompt-only blueprint + generated concept SVG | webgl | playable |
| infinite-museum | Prompt-only blueprint + generated concept SVG | css3d | interactive |
| prismatic | Prompt-only blueprint + generated concept SVG | webgl | ambient |
| soft-matter | Prompt-only blueprint + generated concept SVG | css | interactive |
| signal | Prompt-only blueprint + generated concept SVG | canvas2d | interactive |
| aurora | Prompt-only blueprint + generated concept SVG | webgl | ambient |
| terraform | Prompt-only blueprint + generated concept SVG | webgl | playable |
| paper-fold | Prompt-only blueprint + generated concept SVG | css3d | ambient |
| grid-city | Prompt-only blueprint + generated concept SVG | css3d | interactive |
| waveform | Prompt-only blueprint + generated concept SVG | svg | ambient |
| herbarium | Prompt-only blueprint + generated concept SVG | canvas2d | ambient |
| retro-terminal | Prompt-only blueprint + generated concept SVG | css | playable |
| crystal | Prompt-only blueprint + generated concept SVG | webgl | ambient |
| membrane | Prompt-only blueprint + generated concept SVG | webgl | playable |
| kinetic-type | Prompt-only blueprint + generated concept SVG | css | ambient |
| depth-map | Prompt-only blueprint + generated concept SVG | css | interactive |
| orbital | Prompt-only blueprint + generated concept SVG | css, canvas2d | interactive |
| ink-wash | Prompt-only blueprint + generated concept SVG | canvas2d | ambient |
| neon-district | Prompt-only blueprint + generated concept SVG | css | playable |
| tessellate | Prompt-only blueprint + generated concept SVG | css | ambient |
| sound-garden | Prompt-only blueprint + generated concept SVG | svg, webaudio | playable |
| glass-morphism | Prompt-only blueprint + generated concept SVG | css | ambient |
| vinyl | Prompt-only blueprint + generated concept SVG | css | interactive |
| topology | Prompt-only blueprint + generated concept SVG | svg | playable |
| bloom | Prompt-only blueprint + generated concept SVG | svg | ambient |
| cipher | Prompt-only blueprint + generated concept SVG | css | ambient |
| spectrum | Prompt-only blueprint + generated concept SVG | css | ambient |
