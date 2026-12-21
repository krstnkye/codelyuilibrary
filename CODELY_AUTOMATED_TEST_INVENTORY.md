# Automated test inventory

| Capability | Existing evidence | Permanent command / owner |
|---|---|---|
| Unit/core/server | Node test suite | `npm test` / Codex 1 |
| API contracts and HTTP | Agent 03 contracts | `node --test qa/agent03/contracts.cjs qa/agent03/http.cjs` / Agent 03 |
| Browser acceptance | Maintained and adapted Playwright suites | `npm run e2e`, `node qa/agent03/browser.cjs` / Codex 2 + Agent 03 |
| Registry/Knowledge | Existing check plus structural gate | `npm run check`, `node qa/agent03/registry-gates.cjs` |
| Route smoke | New reusable audit | `QA_BASE_URL=http://127.0.0.1:8080 node qa/agent03/route-audit.cjs` |
| Database | Foundation tests plus disposable integration probes | Tier D; Agent 01 |
| Search | New 107-query fixture; expected relevance requires curator labels | `qa/agent03/search-benchmark.json` / Codex 2 |
| Accessibility | Browser focus/motion assertions and manual WCAG checklist | Tier C/E |
| Visual/performance | Baseline plans; no fabricated metrics | Tier E |

Coverage gaps remain explicitly tracked in `CODELY_FOUNDER_REQUIREMENT_MATRIX.md`.
