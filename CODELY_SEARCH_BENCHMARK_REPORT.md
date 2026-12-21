# Search benchmark execution

Fixture: `qa/agent03/search-benchmark.json` (107 queries). Results: `qa/agent03/search-benchmark-results.json`.

- Verified expected exact-name queries: 1
- Exact-name pass: 1/1
- Human relevance judgment required: 106/107
- Median component-search latency: 0.164 ms
- p95 latency: 1.076 ms
- Maximum observed latency: 4.005 ms

The benchmark does not fabricate expected resources. No-match queries currently return ordinary component results, so no-match quality is not accepted. Examples requiring Agent 02 review:

- `No match for quantum teleportation widget` returned music/calendar/widget components.
- `No match for unsupported framework xyz` returned account/security components.
- `Components suitable for a Systeme.io landing page` returned loading/page-transition components first; platform filtering was not part of the default query path.

Framework/platform filters work when passed to the search API, but the benchmark runner must be extended with curator labels and filter expectations before assigning relevance scores or declaring search acceptance.
