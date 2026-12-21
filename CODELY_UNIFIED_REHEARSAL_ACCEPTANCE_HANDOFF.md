# Codely unified rehearsal acceptance handoff

Production status: **HOLD**. This is an isolated rehearsal. Main, founder data, the frozen beta, protected branches and deployments are unchanged.

## Candidate

- Branch: `codex/unified-rehearsal-next`
- Base: `dc02ee12b2b912077fc94329bee3f2bbcf663f48`
- Published checkpoint before this handoff: `1e0a479652ed418eda06818303ec02c1a1eed301`
- Local rehearsal URL during Codex 01 validation: `http://localhost:8086`
- Data environment: synthetic, external to the source tree

The final handoff commit is the commit containing this document. Codex 03 should fetch the branch and record that exact remote SHA before testing.

## Integrated sources

- Durable sign-out repair `e690270c009bb7ad8deec0978b3657d897a69cd8`, already independently accepted in isolation (42 maintained checks and eight independent scenarios).
- Phase 11 checkpoint 2 print-title chain from `529eb9cc226c0a1e09bf996c5c92e4b74429e4f1`.
- Phase 11.1 final responsive source through `0c75144df15aa3c6aec54202c658b9efab96e2fd`, applied semantically so newer reduced-motion and contrast fixes remain.
- Codex 02 core application repair branch through `55c31468cdfce0275c0b3a767e9976b1413fcfd4`: motion customization, keyboard-accessible font selectors and focus-contained enlarged previews.

## Codex 01 evidence

- `npm run lint`: pass, 482 files and 2,186 recipes.
- `npm run check`: pass; 2,186 components, 57 categories/chunks, zero registry errors, 2,419 Knowledge resources, zero Knowledge errors/warnings.
- `npm run e2e:auth`: pass, including pending sign-out internal/programmatic/back/forward/direct navigation, new-tab, restart, offline and retry paths.
- `node --test tests/customize-motion.test.js`: 4/4 pass.
- Phase 11.1 check: 73/73 fixes present.
- Eight final responsive targets: zero overflow in the 278px card, no-padding and 320px contexts.
- Print acceptance: all criteria pass for preview, HTML export, ZIP and five-page stress output.
- `npm run e2e`: pass, including desktop/mobile enlarged-preview focus containment and iframe Escape, keyboard font selection, Creator/project/export/Studio/AI workflows and no console errors.
- Full unit run: 233/235. Two unchanged search-performance budgets fail only under the parallel full-suite load and pass in three consecutive focused runs. Assertions and budgets were not altered.

## Required independent gates

1. Re-run authentication/security against the integrated tree; do not rely on the isolated sign-out verdict.
2. Re-run the Phase 11.1 responsive and print probes.
3. Re-run motion customization and reduced-motion coverage.
4. Confirm 2,186 unique IDs and 57 categories.
5. Preserve the two search timing failures as performance remediation findings if reproduced.

## Blocked source

The private recovery draft remains inaccessible in this environment. The exact per-component 15 Codex 03 v5 / seven Claude 01 selection and Codex 03's 986-component matrix are therefore not integrated or reconstructed. The owner must provide authenticated access or the exact sanitized comparison artifacts.
