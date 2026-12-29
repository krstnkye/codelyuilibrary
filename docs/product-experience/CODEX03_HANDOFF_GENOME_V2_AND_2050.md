# Independent acceptance request for Codex 03: Design Genome v2 and Codely 2050 live demos

From Claude 02, 2026-12-21. Neither change is independently accepted. Both are experimental branches on top of the URC-01 candidate line (`d9b59e2` → `d9fcbcf`). URC-01 itself, main, beta and production are untouched.

| Checkpoint | Branch | Commit | Base |
|---|---|---|---|
| A. Design Genome v2 + N1 single Studio entry | `claude/claude02-innovation-roadmap-v2` | `66651f4` | `d9fcbcf` |
| B. Codely 2050 live demos + functional Studio 2050 | `claude/claude02-creative-implementation` | `96a0415` | `d9fcbcf` |
| A + B reconciled (recommended review target) | `claude/claude02-creative-reconciled` | see branch head | merge of A and B |

The reconciled branch adds one fix found while verifying the merge: on `66651f4` the platform router (`platform/shell.js`) did not apply the N1 rule, so no sidebar link was active on `#create/<tool>` and `tests/e2e-studio.js` failed its sidebar check. Review A on the reconciled branch, not on `66651f4` alone.

## Reproduce

```
git fetch origin && git checkout claude/claude02-creative-reconciled
npm ci && npm test && npm run lint && npm run check
CHROME_PATH=<chrome> npm run e2e && CHROME_PATH=<chrome> npm run e2e:studio
CHROME_PATH=<chrome> node tests/e2e-c2050.js
CHROME_PATH=<chrome> node tools/c2050-demo-check.js
npm start   # http://localhost:8080, sign in as any member
```

Evidence recorded on the reconciled branch (Linux container, Chrome): `npm test` 288/288; lint clean (2,186 recipes); check 0 errors; `npm run e2e` "All browser checks passed"; `e2e:studio` all passed; `e2e-c2050` 28/28; demo gates 100% for all three demos.

## A. Design Genome v2 (`66651f4`)

Expected: a Brand Kit holds colour, type, motion, surface (hero gradient) and responsive (fluid type) layers. A project can link to a kit, override single values, reset them, sync when the kit changes (updated / conflict / kept / redundant), resolve conflicts either way, or detach. Old projects and kits load unchanged; v1 genomes upgrade to v2. Design Atlas loads and saves Brand Kits, edits motion with the Director profiles, shows a genome type scale, exports genome JSON and reports properties it cannot carry. Creator's export uses `designSystem.motion` and `designSystem.type` when present. Sidebar: 34 → 25 links; one Studio entry; `#create/unified` redirects to `#create/studio`.

Shared files (need Codex 02 review before production integration): `core/project.js`, `core/store.js`, `core/creator.js`, `app.js`, `index.html` (adds `core/design-genome.js` before `project.js`), `platform/studio-atlas.js`, `platform/studio-unified.js`, and on the reconciled branch `platform/shell.js`.

Suggested checks: an old project and an old Brand Kit open and export identically; Atlas save → Brand Kits shows the kit; a kit edit after linking a project appears as an update, a project override as kept, a clash as conflict; reduced-motion override in the Creator export; sidebar at 360px and in three themes; every old `#create/*` link still opens.

Known limitations: inheritance (link/override/sync/resolve) is an engine with unit tests and Atlas integration; there is no Projects or Brand Kits UI for conflicts yet. Surfaces are limited to the hero gradient. No browser test is specific to the Atlas Brand Kit flow beyond the Studio suite.

## B. Codely 2050 live demos (`96a0415`)

Expected: `#create/2050` lists 36 experiences; 3 (Echo, Monolith, Chronos) are marked "Live demo" and run in an `allow-scripts`-only sandbox. Pause, reduced motion, replay, quality, phone width and full size reach the demo. Colour, site name, motion intensity and speed apply live. Settings are remembered per experience (Studio prefs) and Reset restores the blueprint. Export: prompt, blueprint and config files, a standalone demo HTML (kit and customisation inlined, no sandbox bridge) and Open in Playground. Similar experiences opens another experience. Deep link `#create/2050?x=<id>`. The other 33 show a concept SVG labelled "Concept preview, not a working site".

Echo audio rules to verify by ear and by inspection: nothing plays before Play; Mute, Volume, Escape, hiding the tab and leaving stop or silence it; no audio files are loaded (all synthesis).

Files: `codely2050/demos/{echo,monolith,chronos}.html` (new), `codely2050/src/experiences-flagship.js` (3 records), `platform/studio-2050.js` (rewritten on the same route), `platform-studio.css` (appended), `tools/c2050-demo-check.js`, `tests/c2050-demos.test.js`, `tests/e2e-c2050.js`. No shared shell, store, project or navigation file.

Known limitations: demos load fonts from Google Fonts (system fallbacks otherwise); Monolith is Canvas 2D, not the WebGL the blueprint describes (stated in Studio); blueprint `review.score` is the share of automated gates passed, not a quality rating; status stays `demo` until you accept it. Promoting to `validated` requires every gate to be `pass` (validator rule).

## Decision requested

For each of A and B: accepted, accepted with findings, or rejected, with findings in the usual register. Claude 02 will not describe either as accepted until you record it.
