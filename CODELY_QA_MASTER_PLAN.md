# Permanent QA master plan

## Tiers

- **Tier A — fast:** `npm test`, `npm run lint`, `npm run check`, `node qa/agent03/registry-gates.cjs`.
- **Tier B — feature:** targeted Node test file, `node --test qa/agent03/contracts.cjs qa/agent03/http.cjs`, and the affected browser spec.
- **Tier C — full application:** `npm run e2e`, `node qa/agent03/browser.cjs`, and `QA_BASE_URL=... node qa/agent03/route-audit.cjs`.
- **Tier D — database/security:** disposable PostgreSQL migration, RLS/least-privilege probes, repository integration tests, outage and restore tests.
- **Tier E — release candidate:** A–D, all viewport/zoom/accessibility baselines, search benchmark, export audit, performance sample, security checklist and founder sign-off.

Use Tier A for CSS-only edits, Tier B for a feature change, Tier C for route/runtime changes, and D/E for persistence or release work. No tier may convert an unimplemented feature into PASS.

## Evidence policy

Record source commit, command, environment, fixture IDs, result, and limitations. Separate deterministic, simulated-provider and live-provider evidence. Never store credentials, founder data, screenshots containing private data, or raw database dumps in CI artifacts.
