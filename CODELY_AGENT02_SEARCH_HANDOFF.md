# Agent 02 search handoff

Use `qa/agent03/search-gold.json` and `qa/agent03/search-score.cjs`. Current scorer results are train precision@5 0.775 and held-out precision@5 0.400; top-result highly-relevant rates are 0.188 and 0.333. These are provisional because only 19 queries have objective constraints and 88 require curator judgment.

Prioritize honest no-match handling and platform/framework filtering. Current no-match examples return unrelated components. Add curator labels without tuning against the held-out split.
