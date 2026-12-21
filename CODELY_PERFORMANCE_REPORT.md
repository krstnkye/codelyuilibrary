# Active Performance Report

- Runtime registry: 809 components, 57 chunks, 359492-byte runtime index, no source bodies in the index.
- Synthetic component-factory performance coverage includes a 2,000-record registry/search budget.
- Full unit, repository, and browser suites complete within the current development environment.

No reproducible real-device load-time, memory, mobile frame-rate, or large-project editing measurements were captured in this checkpoint. `index.html` still eagerly loads the application’s primary recipe/runtime path; incremental startup remains an optimization task.

## 2,186-component rehearsal update

The isolated unified rehearsal preserves two valid performance failures during the parallel full test suite. Knowledge search narrowly exceeded its `< 5 ms` average target (about 516 ms for 100 searches), and the 2,000-record synthetic registry took 918 ms for 50 searches against a 750 ms budget. Three focused runs passed both assertions, with knowledge tests at 285–297 ms and registry tests at 582–609 ms. This is evidence of contention sensitivity, not permission to weaken the budgets. See `CODELY_SEARCH_PERFORMANCE_REPORT.md`.

The registry audit now loads 2,186 components and reports 937 warnings. All 937 are missing selector-documentation metadata; there are no exact-source-duplicate warnings and no component-level reduced-motion warnings from this validator. They remain an applicability/metadata review backlog rather than 937 confirmed visual defects.
