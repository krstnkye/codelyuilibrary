# Agent 03 continued acceptance: checkpoint report (2026-12-15)

Branch `qa/agent03-continued-acceptance` (local), based on Claude 01's pushed `607da7f`
(`origin/claude/agent01-creative-studio-2186-integration`). Claude 01's checkout, `main`, founder master,
the frozen beta branch and Render were not touched.

## Blocker carried forward

Checkpoint `a4bfb67e9322f810aa656516e2642164d97e2eb3` (`qa/agent03-integration-readiness`) is not present on
this PC (all clones, worktrees and bundles searched) or on `origin`. Its QA repairs (the 83-recipe misleading
control repairs, the 291-ID acceptance record, the selector classification counts) could not be preserved
or replayed here. Per AGENTS.md they were not recreated. When the bundle arrives, rerun
`recipe-reconcile.cjs` with `--ours=<that commit>` to get the real QA-vs-creative overlap.

## Priority 1: six recipe conflicts

Merge base of the two lines: `e55e877`.

| Side | Commit | What touched recipes 1/2/4/5/6/8 |
|---|---|---|
| Codex / QA integration line (under Claude 01) | `a1abbac` → `607da7f` | `ba8772c` reduced motion for six flagged components (4 of them in recipes-1, 2 in recipes-7) |
| Claude 02 repair line (= `87eaf95` = beta) | `1f5f364` | `9e8fa9a` same six components; `1e8d20b` reduced-motion fallbacks; `21dd929` 390px overflow; `ec1c424`, `c4a3eb8` accessibility; `104fb2a` remaining reduced-motion records |

Component-level result (`recipe-reconcile.cjs`, full table in `RECIPE_RECONCILIATION.md`, fingerprints in
`evidence/recipe-reconcile.json`):

| File | Components | Changed | Identical on both sides | Claude 02 only | Real conflicts |
|---|---|---|---|---|---|
| recipes-1.js | 66 | 27 | 4 | 23 | 0 |
| recipes-2.js | 54 | 31 | 0 | 31 | 0 |
| recipes-4.js | 8 | 6 | 0 | 6 | 0 |
| recipes-5.js | 33 | 13 | 0 | 13 | 0 |
| recipes-6.js | 32 | 19 | 0 | 19 | 0 |
| recipes-8.js | 47 | 15 | 0 | 15 | 0 |

The only component overlap is the four reduced-motion fixes that both agents made with byte-identical results
(`neon-glow-button`, `magnetic-button`, `hover-zoom-frame`, `clip-reveal-on-scroll`). No component was
changed differently by both sides, and no component was added or removed. Recommended combined
implementation: take Claude 02's component bodies for the 107 Claude-02-only components and keep the
four shared ones. The merged files are byte-identical to Claude 02's versions.

The candidate applies this to the six files only, regenerates `data/knowledge-index.json`, and keeps 2,186
components (57 categories, 53 files). Retest set: 107 component IDs, listed in
`evidence/retest-607da7f-to-candidate.json` with the parts that changed (css/js/html).

Additional finding: Claude 02's line also has 183 component repairs in 16 other recipe files
(3, 7, 9 to 22) that are not on Claude 01's line. They are also conflict-free at component level
(`evidence/recipe-reconcile-other-files.md`). Not applied: outside the six-file scope, and a4bfb67 may
already carry them.

Required regression tests for the reconciliation: `npm run lint`, `npm run check` (2,186 components,
knowledge index in sync), `node qa/agent03/reduced-motion-audit.cjs`, `node qa/agent03/registry-gates.cjs`,
`npm test`, `npm run e2e`, a preview/customize/export pass over the 107 retest IDs.

## Priority 2: creative mobile acceptance

`creative-mobile-acceptance.cjs`: 45 checks at 320px and 390px plus a desktop guard, for Motion Studio
(presets) and Motion Director (profiles): toggle presence, size, aria-expanded/aria-controls, keyboard open,
focus into panel, Escape close with focus return, keyboard and tap selection, selection kept after reopen and
reload, live preview, Play, export button and dialog fit, no horizontal overflow, no page errors.

| Checkpoint | Result | Failing |
|---|---|---|
| `607da7f` | 37/45 | no preset/profile toggle at 320 and 390 (panel is `display:none` below 700px) |
| `77c4f90` (Claude 01's newest push) | 37/45 | same; the mobile fix is not in yet |

Preview, export button, export dialog width, overflow and desktop panels pass. Rerun on the corrected checkpoint:
`CHROME_PATH=... node qa/agent03/creative-mobile-acceptance.cjs --json=out.json`

## Priority 3: fingerprints

`component-fingerprints.cjs` writes a manifest of all 2,186 loaded components (sha256 over every recipe field after
`recipe-accessibility.js`, plus html/css/js/meta part hashes) and diffs two manifests into a retest list.
Manifests: `evidence/fingerprints-607da7f.json`, `evidence/fingerprints-candidate.json`.

## Priority 5: classic search

Measured with `classic-search-scale.cjs` (8 queries, 1440px and 390px). Ranking is fast (3 to 114 ms) but the
view built all 100 cards in one go:

| | Render time | Longest main-thread task | Cards built |
|---|---|---|---|
| Before | 1,153 to 1,746 ms | 975 to 1,389 ms | 100 |
| After | 252 to 484 ms | 208 to 409 ms | 24 (+24 per "Show more") |

Also, the ranker caps results at 100 and the page said "100 results". The repair (`app.js` `renderSearch` only)
renders 24 cards in ranked order with a "Show N more" button and a polite live status, moves focus to the
first new card, loads previews for appended cards, and labels capped lists "Top 100 matches". Regression
test `classic-search-bounded.cjs`: 14/14 pass (order kept, no loss or duplicates when fully expanded, exact
name still first, empty state unchanged).

## Not done in this checkpoint

- Priority 4 selector/customization classification: the 926/5/6 counts come from a4bfb67 and cannot be
  reproduced or continued without it.
- Priority 3 acceptance batches beyond fingerprints (the 291-ID record is in a4bfb67).

## Release gates (all still blocking master consolidation)

Creative mobile defects (open, confirmed on 77c4f90) · six recipe conflicts (resolved here against the Codex line;
still to be checked against a4bfb67) · production-compatible Pricing removal · security regression concerns ·
paid-account authorization · durable persistence · outstanding founder corrections · independent acceptance of
the combined candidate.

## Candidate validation results

`npm run lint` 2,186 recipes pass · `npm run check` pass · `npm run e2e:studio` all pass · classic-search-bounded 14/14 ·
`npm run e2e` 1 failure, "legacy previews use the sandbox document (CSP)", which fails identically on unmodified
`607da7f` (pre-existing, not caused by this candidate) · `npm test`: the two timing-budget tests
(registry 2,000-record budget, knowledge build/search) fail intermittently on this PC; the registry budget also
fails on unmodified `607da7f`, and the knowledge one passed 3/3 reruns on both. Raw output in `evidence/`.
