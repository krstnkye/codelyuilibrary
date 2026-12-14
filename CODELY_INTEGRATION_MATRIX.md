# Claude 2 integration matrix (on top of 544b6fa)

Base: `544b6fa98cf4e2d2eee00a4c539b6021ab1db5fd` (`codex/integration-claude02-components-2200`).
That checkpoint already has the 2,186-component inventory (recipes 23–53), the recipe wiring test, the six reduced-motion fixes and the 14-recipe holdback record. It had **none** of the Claude 2 interface work below.

Branch: `claude/ui-integration-544b6fa-features`. Every Claude 2 interface change since `8deae09` was re-applied on 544b6fa, conflicts with Agent 02 were resolved by hand (table at the end), and the result was split into the feature patches below. The tree after patch 11 is identical to the unsplit port (`claude/ui-integration-544b6fa-raw`).

Two patch sets ship in the handoff zip:
- `patches/sequential/`: apply in order with `git am`. Each later patch assumes the earlier ones.
- `patches/standalone/`: each applies directly to 544b6fa on its own, so features can be taken one at a time. Exception: Code Check & Fix needs Navigation first (both edit the same lines in `app.js`).

| # | Patch | Files | Standalone on 544b6fa | Depends on | Overlap with other agents |
|---|---|---|---|---|---|
| 01 | ui/navigation: header search width, grouped sidebar with My Account, branded Admin Console and Sign Out icons, admin table overflow | app.js, lab.js, platform/account.js, platform/shell.js, platform.css | yes | none | Agent 02: sidebar and closed-sidebar login (kept). Agent 01: `account.js` admin routes are untouched, only icons and the table wrapper change |
| 02 | ui/code-check-fix: one tabbed "Code Check & Fix" page over Code Checker and Agent 02's Code Doctor engine | app.js, platform.css | no | 01 | Agent 02 Code Doctor (`core/code-doctor.js`): engine, categories and "Other" field kept unchanged; only layout, scope text and a Copy button added |
| 03 | ui/homepage-featured: nine hand-picked featured resources (3 × 3) | platform/library.js, platform.css | yes | none | Agent 02 search intelligence: none (featured list only) |
| 04 | ui/about: mascot showcase, founder portrait layout gated by `FOUNDER_PORTRAIT_PUBLISHED = false`, brand philosophy, 8 values, founder story, Promise on lime in every theme, aligned ecosystem rows | platform/studio.js, platform.css | yes | none | none. Login mascot and logo untouched. New About copy still needs founder approval |
| 05 | ui/dashboard-playground: continue card, real device-local stats, Playground controls grouped and named by role | core/customize.js, platform/workspace.js, platform.css | yes | none | Agent 02 font catalogue in Playground: kept as is |
| 06 | ui/brand-kits: eight original presets with live previews that open the editor prefilled | platform/workspace.js, platform.css | yes | none | Agent 02 font catalogue in Brand Kit: kept; all 9 preset font families exist in the 270-family catalogue |
| 07 | ui/accessibility-check: side-by-side preview and results, tabbed editor, copyable Fix prompt | platform/workspace.js, platform.css | yes | none | Agent 02 accessibility guidance: kept |
| 08 | ui/mascot-studio: state names match the product, each state says where it is used | lab.js, lab.css | yes | none | Agent 02 added four pointing states and descriptions: kept, and both the description and the "where it is used" line are shown |
| 09 | design-system/theme-contrast: AA text in Dark, Midnight and Light | platform.css (tokens + overrides), platform/creator.js | yes | none | Changes `--c-on-primary` (Midnight), `--c-subtle` and `--c-warning` (Light). Any agent styling on these tokens gets the darker values |
| 10 | components/recipes-1-22: mobile, accessibility and reduced-motion fixes for recipes 1–22, data regenerated | recipes-1..22.js, data/, tests/e2e.js (metadata regex) | yes | none | Codex changed only recipes-1 and recipes-7 (the six motion fixes, identical to Claude's), so the 3-way merge is clean |
| 11 | docs-and-tools: Claude 2 design docs, audit records, factory batch records, batch-QA tools | CODELY_*.md, factory/batches/, tools/batch-qa/ | yes | none | `CODELY_TASK_OWNERSHIP.md`: one Claude 2 row added |

## Validation

- Full port (`-raw`, same tree as after patch 11): lint 2,186 recipes 0 errors; `node --test` 154/154; `npm run check` 0 errors 0 warnings; browser suite 172/172.
- Each standalone patch on bare 544b6fa: lint passes; `node --test` passes apart from `data-environment.test.js`, which also fails on bare 544b6fa when the checkout lives under `/tmp` (the founder-environment guard refuses temporary paths). It passes in a normal checkout.
- Browser suite on standalone patches 05, 06 and 07 alone on 544b6fa (the three that share `platform/workspace.js`): 172/172 each.

## Conflicts resolved by hand

| File | Agent 02 change kept | Claude 2 change kept |
|---|---|---|
| app.js (Code Doctor) | `CodelyCodeDoctor.analyze`, category list, "Other" description field | two-column workspace, scope text, empty state, Copy button, merge into the tabbed page |
| platform/workspace.js (Playground) | 270-family font search card | "Grouped by what they change" hint, grouped fieldsets |
| platform/workspace.js (Brand Kit) | `CodelyFonts` options and categories | preset-aware kit editor |
| lab.js (Mascot Studio) | 13 states including pointing-left/right/up/down, `#studio-description` (used by e2e) | title-cased names, "where it is used" line, unused-state marker. Correction: Waiting **is** used (default empty state and Accessibility Check manual-review result); the earlier "not used" label was wrong. Only Goodbye is unused |
| CODELY_TASK_OWNERSHIP.md | all Codex rows | Claude 2 row |

## Not included

- Agent 01's database foundation (`server/persistence/*`, migrations) is not part of this line and is not touched.
- No founder portrait file, credentials, account records or backups.
