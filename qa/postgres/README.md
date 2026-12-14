# Codely isolated PostgreSQL QA

This is a QA-only harness. It does not modify production code, founder data, authoritative branches, or deployment infrastructure.

## Requirements

- Node.js 20+
- Docker Engine and Compose
- Repository dependency `pg` installed with `npm ci`

## One-command acceptance

From the repository root:

```text
npm ci --ignore-scripts
bash qa/postgres/run-acceptance.sh
```

The script starts disposable PostgreSQL 16, applies every migration in filename order, creates the synthetic non-owner role, seeds synthetic accounts, runs repository tests, **recreates the database and synthetic fixtures**, then runs the two-instance HTTP tests, performs a backup/restore drill, and removes the container and volume on exit. The phase reset is required because repository tests intentionally consume quota reservations.

## Manual execution

```text
docker compose -f qa/postgres/docker-compose.yml up -d --wait
for migration in migrations/postgres/*.sql; do
  docker compose -f qa/postgres/docker-compose.yml exec -T db psql -v ON_ERROR_STOP=1 -U codely_app -d codely_test < "$migration"
done
docker compose -f qa/postgres/docker-compose.yml exec -T db psql -U codely_app -d codely_test < qa/postgres/fixtures/prepare-runtime.sql
docker compose -f qa/postgres/docker-compose.yml exec -T db psql -U codely_app -d codely_test < qa/postgres/fixtures/synthetic.sql
DATABASE_ADMIN_URL=postgres://codely_app:qa-admin-pass@127.0.0.1:55432/codely_test \
DATABASE_URL=postgres://codely_app:qa-admin-pass@127.0.0.1:55432/codely_test \
DATABASE_RUNTIME_URL=postgres://codely_runtime:qa-runtime-pass@127.0.0.1:55432/codely_test \
POSTGRES_ACCEPTANCE_REQUIRED=1 \
node --test qa/postgres/postgres.acceptance.test.js qa/postgres/missing-functionality.test.js
node --test qa/postgres/application-http.acceptance.test.cjs
bash qa/postgres/backup-restore.sh
docker compose -f qa/postgres/docker-compose.yml down -v
```

Without `POSTGRES_ACCEPTANCE_REQUIRED=1`, missing database URLs produce explicit skipped tests, never false passes. With it set, missing configuration fails the run.

The application HTTP acceptance starts two independently listening Codely servers with separate pools and one disposable private-storage root, signs in normally, reuses a durable session across instances, performs project/personalization/Brand Profile/private-asset operations through HTTP, proves one concurrent stale project save fails, checks a second account cannot read private records or bytes, closes one instance, and verifies the session/project/asset survive a new instance. All records and bytes are synthetic and the test-only activation flags are mandatory.

## Agent 01 integration

Cherry-pick this QA contribution branch or copy only `qa/postgres/` into the target integration branch. Do not cherry-pick production implementation from this QA branch. Keep the TODO suite visible until each missing capability is implemented and independently accepted.