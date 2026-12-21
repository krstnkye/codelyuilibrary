# Codely search performance investigation

Candidate: `codex/unified-rehearsal-next`, 2,186 component IDs. Budgets and assertions are unchanged.

## Reproduction

Full `npm test` result: 229/231. Under parallel suite load:

- Knowledge search: 100 searches completed in about 516 ms, narrowly exceeding the strict `< 5 ms` average assertion.
- Synthetic registry search: 50 searches took 918 ms, exceeding the 750 ms budget.

Three focused executions of the same two tests passed without modifying timeouts or limits:

| Run | Knowledge performance test | Synthetic registry test |
|---|---:|---:|
| 1 | 296.8 ms | 595.3 ms |
| 2 | 286.0 ms | 582.1 ms |
| 3 | 284.9 ms | 609.5 ms |

## Classification

- Search algorithm: not ruled out, but no deterministic focused failure reproduced.
- Index initialization: outside the timed knowledge-search loop; not the immediate assertion cause.
- Inventory size: relevant (2,186 real records and a 2,000-record synthetic benchmark), already represented by the tests.
- Rendering: not involved; both failures are Node-only search tests.
- Environment variance/contention: confirmed correlation. The failures occur during the parallel full suite and pass consistently when focused.

The current shared ranker performs richer intent analysis and scoring. Codex 02 owns that shared search implementation. The next action is profiler evidence under full-suite concurrency, followed by an algorithm/index optimization if the hot path is confirmed. Do not raise budgets, serialize the entire suite, skip assertions or increase timeouts as a substitute.
