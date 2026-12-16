# Search accuracy benchmark

`qa/agent03/search-benchmark.json` contains 107 queries spanning exact names, synonyms, spelling variants, natural-language requests, business types, aesthetics, frameworks, platforms, animation, accessibility, contradictions and no-match cases.

Before using it for a release decision, a curator must label expected top-five resources from the actual registry without changing implementation code. Record top-1 relevance, top-5 relevance, compatibility correctness, false positives, no-match quality and latency. Keep a held-out 20% split unavailable to implementation tuning. Do not invent expected components for no-match queries.
