# Component Factory handoff (Claude 2)

The existing factory (`tools/component-factory.js`, `tools/lib/registry.js`) stays the only registry. This batch adds three batch-QA scripts that read it; none writes registry data.

| Script | What it checks | Run |
|---|---|---|
| `tools/batch-qa/a11y-audit.js` | Runs `core/a11y.js` on each recipe in headless Chrome; reports critical/serious findings | `CHROME_PATH=... BATCH_FILES='^recipes-37\.js$' node tools/batch-qa/a11y-audit.js new` (`old`/`all` also work) |
| `tools/batch-qa/near-duplicates-and-render.js` | Normalized-source bigram similarity vs the whole library (threshold `TH`, default 0.72), page errors, empty renders, overflow at 1024 px | `BATCH_FILES=... TH=0.72 node tools/batch-qa/near-duplicates-and-render.js` |
| `tools/batch-qa/verify-reduced-motion.js` | Normal vs reduced context: durations > 1 ms under reduce, visible element count | `node tools/batch-qa/verify-reduced-motion.js ids.json` where the file is `{"fixed":["id",...]}` |

Outputs go to `/tmp` (or `OUT=`). Playwright is the existing dev dependency.

## Adding a batch

1. Create `recipes-N.js` (next free number), add its `<script>` after the last recipes file in `index.html` (before `recipe-accessibility.js`).
2. Follow `CODELY_COMPONENT_QUALITY_STANDARD.md`.
3. `npm run lint && npm run components:validate && npm run components:audit && npm test`.
4. Run the three scripts above plus Agent 03's `registry-gates.cjs`, `reduced-motion-audit.cjs`.
5. Remove or fix every failing item; record held-back items in `factory/batches/<name>.json`.
6. `npm run components:export && npm run knowledge:sync && npm run check`.
7. One commit per batch, with counts. Update `CODELY_COMPONENT_EXPANSION_PROGRESS.md`.

## Batch records

- `factory/batches/claude-recovery-23-36.json`: 429 candidates, 280 approved, 149 held with reasons.
- `factory/batches/reduced-motion-css-fallbacks.json`: 268 ids given scoped fallbacks and how they were verified.
