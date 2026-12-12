# Codely Active Repository QA Report

Repository: `https://github.com/krstnkye/codelyuilibrary.git`

Branch: `agent03/active-qa`

Commit under test: `57a988776a9027488a6d2b6a6ab907df1c02c542`

## Executed baseline

- `npm test`: 118/118 passed.
- `npm run lint`: passed; 225 JavaScript files and 809 recipes.
- `npm run check`: passed; 809 components, 57 categories, 42 prompts, 83 docs, 949 approved resources, 0 validation errors, 4 warnings.
- `CHROME_PATH=/usr/bin/chromium npm run e2e`: passed; all browser checks passed with no console errors.
- Migrated `node --test qa/agent03/contracts.cjs qa/agent03/http.cjs`: 27/29 passed. Two genuine contract failures remain: late cancellation still dispatched four tools, and empty claimed registry provenance was accepted.
- Migrated `CHROME_PATH=/usr/bin/chromium node qa/agent03/browser.cjs`: harness executed, but its Creator/AI Studio selectors are not yet adapted to the active frontend; 1 check passed and 10 checks failed or blocked at selector/contract boundaries. These are not reported as active product regressions while the active `npm run e2e` remains green.

The browser run required the system Chromium executable because the Playwright-managed binary was not installed in the clone.

## Resource audit

The repository check validates generated runtime records, categories, chunks, component registry IDs, source references, and Knowledge Core metadata. The verified runtime is 809 components across 57 categories and 57 chunks. Approved resources are 949, with 42 prompts and 83 documentation records. The check reported four non-fatal warnings; no validation errors occurred.

## Current limitations

- Hosted-provider behavior was not evaluated with a live API key.
- AI allowance counters are development safeguards, not durable billing infrastructure.
- Full WCAG 2.2 AA and real-world performance profiling are not established by the automated suite.
- External-platform project adapters and hosted forms/leads remain incomplete.
- Creator account-sync UI and some client workspace UI remain follow-on integration work.
