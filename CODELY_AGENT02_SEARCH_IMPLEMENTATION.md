# Agent 02 Search Intelligence Implementation

## Checkpoint

- Base: `26168025c28d502016a3475324048921d1786c50` from `codex/codely-master-recovery`.
- Agent 03 evaluation source: `8beb9c3940b849101257cb38baf375e8f3461eb9`.
- Frontend Sync Foundation remains preserved at `1c8cf18d9c7707f35d3f1430580dcf5bbfd75a04`; its integrated equivalents are present in the base.
- Contribution branch: `codex/agent02-search-intelligence`.

## Implemented behavior

- One deterministic intent/ranking module is shared by browser discovery and server Knowledge Core retrieval.
- Natural-language framework extraction supports HTML, React, TypeScript React, Next.js, Tailwind and Systeme.io using the registry's existing compatibility metadata.
- Weighted name, category, group, tag and description matching includes bounded typo tolerance, synonyms and Taglish terms.
- Explicit motion, dependency-free and compatibility requirements constrain results rather than merely changing labels.
- Queries without a sufficiently grounded match return no result. Partial matches are displayed separately as related alternatives.
- Homepage descriptions now search the approved registry before offering AI generation.
- Find My Component asks for the target implementation and strictly requires reviewed Tailwind source when Tailwind is selected.
- The server uses its inverted index as a candidate stage and the shared reranker as the final stage, keeping repeated search below the existing 5 ms test budget.

## Measurement

Agent 03's original scorer is unchanged.

| Metric | Baseline | This contribution |
| --- | ---: | ---: |
| Training precision@5 | 77.5% | 77.5% |
| Held-out precision@5 | 40.0% | 100.0% |
| Training top highly relevant | 18.8% | 18.8% |
| Held-out top highly relevant | 33.3% | 66.7% |
| Training compatibility | 87.5% | 87.5% |
| Held-out compatibility | 66.7% | 100.0% |
| Verified no-match handling | 0% | 100% |

The original aggregate divides precision and compatibility by no-match rows, so training precision and compatibility cannot exceed 87.5%. Query `q-107` has no acceptable or highly relevant IDs, which reduces the maximum training precision to 81.25%. The held-out top-result aggregate includes a row with no highly relevant IDs, so it cannot exceed 66.7%. These fixtures were not changed.

For diagnostic clarity only, excluding no-match rows and invalid empty-label rows yields 95.4% training precision, 100% held-out precision, and 100% compatibility. Rows with a non-empty highly-relevant set yield 33.3% training and 100% held-out top-result accuracy. Agent 03 should independently curate the remaining semantic judgments before setting a release threshold.

## Validation and integration

- `npm test`: 142/142 passed.
- `npm run lint`: 306 files and 809 recipes passed.
- `npm run check`: 809 components, 57 chunks and 953 resources; zero errors or warnings.
- Focused search tests: 6/6 passed, including 2,200-record performance.
- Maintained browser checks cover natural-language ranking, honest no-match alternatives, Finder compatibility and homepage discovery. One pre-existing 360 px admin search/pager overflow assertion remains outside this contribution's files and scope.

Agent 01 can integrate this branch after Agent 03 reruns `node qa/agent03/search-score.cjs` without regenerating or editing the gold fixture. After integration, run `npm test`, `npm run lint`, `npm run check`, and `npm run e2e` on the exact merge commit.
