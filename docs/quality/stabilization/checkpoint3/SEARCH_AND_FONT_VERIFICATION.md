# Search Performance and Font Integration Verification

## Search

The two existing budgets in `tests/core.test.js` were preserved exactly:

- Build 2,000 synthetic records in less than 1,500 ms.
- Execute 50 searches in less than 750 ms.

Seven fresh executions on the Agent 02 Windows worktree measured:

- Registry build: 8.99–17.52 ms.
- 50 searches: 190.94–221.79 ms.
- Per-search average: 3.82–4.44 ms.

Actual 2,186-component initialization measured 112.72 ms for the registry and 537.28 ms for Knowledge initialization. Exact ID, component name, category, tag, fuzzy, partial and honest no-match queries returned expected behavior. A first cold fuzzy query may initialize its index (observed 6.728 ms); cached queries remained below the established search budget. No timeout or threshold was increased.

## Fonts

Verified:

- Shared font family selection changes actual generated CSS.
- Only the selected family is loaded into preview/export source.
- Preview computed typography matches the selected family.
- Native select state, enhanced selector trigger and generated code stay synchronized.
- Trigger and listbox expose `Family`, rather than only the selected value.
- Arrow/Enter selection and Escape dismissal work at 390 px.
- Escape restores trigger focus.
- Reset, fallback, theme compatibility and Brand Kit application continue through existing tests.

Custom font upload remains dependent on the authorized private-asset backend contract; no simulated upload was added.

