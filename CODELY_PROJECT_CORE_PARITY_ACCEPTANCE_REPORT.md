# Project Core Parity Acceptance Addendum

Exact tested commit: `e23842257e6ee34082d46b3088ca79dc4221e15f`

The remote branch had a newer tip during evaluation; this report tests the requested commit object directly.

## Environment and commands

- Disposable Docker PostgreSQL 16.
- Node.js with `pg` 8.23.1.
- Synthetic Alice/Bob accounts only.

```text
npm ci --ignore-scripts
node --test tests/projects.test.js tests/persistence-foundation.test.js tests/platform-engines.test.js
bash qa/postgres/run-acceptance.sh
npm test
```

## Results

- Project/JSON/platform regression subset: **25/25 passed**.
- Full regression suite: **168 passed, 0 failed, 8 skipped, 11 TODO**.
- Existing PostgreSQL acceptance harness: **9 passed, 0 failed, 11 TODO**.
- Backup/restore: passed in the reusable harness.
- Dedicated live PostgreSQL Project Core lifecycle: **passed** across two independent pools.

The lifecycle sequence verified:

1. Create and save with revision advancement.
2. Historical revision retrieval.
3. Restoration of an earlier revision.
4. Duplication with a new project identity and revision 1.
5. Project Brain update, context generation and clearing.
6. Archive, archived listing behavior, blocked save, and unarchive.
7. Stale revision rejection after later changes.
8. Cross-account get/list isolation.

## Direct repository verdict

**PASS.** The PostgreSQL project repository now exposes the required Project Core methods and the live lifecycle behaved correctly with synthetic data and two pools. JSON compatibility also remains passing through the existing project-store tests.

## HTTP/application verdict

**PARTIAL / NOT ACCEPTED.** `server/projects.js` is async-compatible with repository methods, and the JSON HTTP regression remains covered. However, authenticated HTTP operation against a complete PostgreSQL application is not demonstrated: the existing acceptance suite still marks account HTTP wiring, application-wide PostgreSQL selection, two running instances, and other integration checks as TODO. The fail-closed activation guard must remain in place.

## Remaining gates

- Wire the complete repository set into authenticated application HTTP routes.
- Run the project lifecycle through PostgreSQL-backed HTTP with two application instances.
- Add live HTTP tests for Brain, history, restore, duplicate, archive and unarchive.
- Preserve the existing RLS, migration, outage and backup gates.

Founder PostgreSQL activation is not approved by this addendum.