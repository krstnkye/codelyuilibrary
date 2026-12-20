# Codex 01 integration handoff

Source branch: `codex/beta-readiness-evidence`. Base: `9cc93dc39f4a90b2b9398845d816ee56ddb7eea2`. Scope is documentation/evidence only; application runtime, recipes, backend, database and generated registry files are intentionally unchanged.

## Safe integration

1. Fetch the published branch and verify its full SHA.
2. Inspect `git diff --name-status 9cc93dc..SOURCE_SHA`; reject any unexpected runtime or private-data file.
3. Cherry-pick the documentation checkpoint only onto the current isolated integration branch.
4. Resolve coordination-document changes semantically; preserve newer Codex 01 facts.
5. Rerun `npm test`, `npm run lint`, `npm run check`, `npm run e2e` and applicable Codex 03 suites on the resulting exact commit.
6. Keep release state HOLD until independent acceptance and founder approval.

Do not merge this branch wholesale if Codex 01 has advanced the integration register. Main, protected branches, frozen beta and production are outside this handoff.

Dependencies: exact 22-row overlap evidence, unavailable 986-component matrix, live PostgreSQL acceptance, cross-browser/AT evidence and complete end-to-end journey.

## P0 integration finding

`npm run e2e:auth` fails twice on the base at `tests/e2e-auth.js:197`: `[data-retry-signout]` resolves and is then detached before activation. The maintained main E2E and Agent 03 browser suite still pass. A narrow reviewed candidate is available in `dbb15f6bb1a8803bf183bbde29c2e25215b6026e`: make `showSignOutRetry` preserve an existing retry control and update its status instead of replacing the DOM; use a race-aware helper only when automatic retry already completed navigation. Codex 01 owns authentication and must review/integrate this semantically rather than cherry-picking the unrelated launcher files in that commit.
