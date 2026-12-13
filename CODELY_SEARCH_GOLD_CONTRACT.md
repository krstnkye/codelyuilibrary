# Search gold-standard contract

`qa/agent03/search-gold.cjs` derives expectations from the actual component registry and writes `qa/agent03/search-gold.json`. It does not author guessed component IDs. Each query records functionality, resource type, framework/platform constraints, acceptable IDs, highly relevant IDs, unacceptable rules, no-match expectation, ambiguity, and a deterministic held-out flag.

`qa/agent03/search-score.cjs` reports precision@5, highly-relevant top-result rate, compatibility, and no-match handling separately for train and held-out queries. Human-judgment rows are excluded from numerical acceptance until a curator labels them. A release requires the held-out set to be labeled independently and no-match queries to return an honest empty state rather than unrelated components.
