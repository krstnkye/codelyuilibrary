# Milestone 3.6B validation report

## Environment

- Windows local development
- `psql`: unavailable
- Docker: unavailable
- Podman: unavailable
- PostgreSQL execution: blocked

## Executed validation

Focused Node tests validate explicit driver selection, no silent fallback, test-target authorization, repository shape, UUID rejection, explicit legacy migration sources, transactional project save SQL, stale revision conflict, schema compatibility and required migration/RLS controls.

- `npm test`: 132/132 passed.
- `npm run lint`: 287 files and 809 recipes passed.
- `npm run check`: 809 components, 57 chunks, 300 reduced-motion recipes and 953 approved Knowledge resources; zero registry or Knowledge errors/warnings.
- `node --test qa/agent03/contracts.cjs qa/agent03/http.cjs`: 29/29 passed.
- `node qa/agent03/browser.cjs`: 21/21 passed.
- `npm run e2e`: passed using the existing installed Playwright dependency from the unified master installation. The isolated worktree itself has no `node_modules`, as expected.

Live PostgreSQL, two-instance, physical PC/laptop, backup/restore and private asset tests are pending by design.

## Security interpretation

Static SQL and mock-client tests prove contract shape and transaction intent. They do not prove PostgreSQL syntax in the target provider, RLS/grant effectiveness, serializable concurrency, TLS, pooling or operational durability. Those are Milestone 3.6B acceptance blockers.
