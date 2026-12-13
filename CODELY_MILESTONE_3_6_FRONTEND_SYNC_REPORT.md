# Milestone 3.6 frontend sync foundation

Updated: 2026-12-13  
Branch: `codex/agent02-milestone-3-6-frontend-sync-foundation`  
Contract base: `8deae09de648729bdc1f63e6183f07cb13b742a5`  
Unified-master ancestor: `e55e8772dd36bd4d4875f174720656a4109bf15c`

## Implemented

- `core/persistence-ui.js` consumes the finalized Project Core vocabulary without owning storage, transport or endpoints.
- Project states distinguish device-local, unsaved, saving, server-confirmed revision, offline/unconfirmed, revision conflict, session expired, account changed, delayed and failed.
- Save confirmation is bounded by request ID, immutable account ID and local revision. A local edit invalidates an in-flight confirmation.
- Creator displays the truthful state through an accessible live status, preserves refresh recovery, and retains both existing conflict recovery choices.
- Reusable helpers provide account-isolated in-memory caches, private-asset upload state and strict parsing of server-confirmed account statistics.

## Intentionally unavailable

- PostgreSQL is not connected to the founder application. The existing explicit JSON compatibility project routes remain authoritative.
- No private-asset or account-statistics endpoint is published. Their frontend state helpers are tested, but no operational UI or success claim is shown.
- No automatic retry, background autosync, database migration, service provisioning or founder-data change is included.
- Global header/search and broader navigation visuals remain Claude Design-owned work.

## Validation

- `npm test`: 139/139 passed.
- `npm run lint`: 291 files and 809 recipes passed.
- `npm run check`: 809 components, 57 chunks and 953 approved resources; zero registry or Knowledge errors/warnings.
- `npm run e2e`: complete authenticated maintained suite passed with no console errors.
- `node --test qa/agent03/contracts.cjs qa/agent03/http.cjs`: 29/29 passed.
- `node qa/agent03/browser.cjs`: 21/21 passed; zero failed, blocked or untested.

## Integration

Agent 01 should review/cherry-pick the contribution commits onto a fresh integration branch, retain the script order (`core/project-sync.js` before `core/persistence-ui.js` before `platform/creator.js`), and rerun all gates. Agent 03 should independently repeat account switch, stale-write, conflict and local-recovery acceptance. Do not activate PostgreSQL or migrate real records as part of this frontend integration.
