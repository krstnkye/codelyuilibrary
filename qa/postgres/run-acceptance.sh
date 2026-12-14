#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
COMPOSE_FILE="$ROOT/qa/postgres/docker-compose.yml"
cd "$ROOT"
docker compose -f "$COMPOSE_FILE" up -d --wait
trap 'docker compose -f "$COMPOSE_FILE" down -v' EXIT
for migration in migrations/postgres/*.sql; do
  docker compose -f "$COMPOSE_FILE" exec -T db psql -v ON_ERROR_STOP=1 -U codely_app -d codely_test < "$migration" >/dev/null
done
docker compose -f "$COMPOSE_FILE" exec -T db psql -v ON_ERROR_STOP=1 -U codely_app -d codely_test < qa/postgres/fixtures/prepare-runtime.sql >/dev/null
docker compose -f "$COMPOSE_FILE" exec -T db psql -v ON_ERROR_STOP=1 -U codely_app -d codely_test < qa/postgres/fixtures/synthetic.sql >/dev/null
export DATABASE_ADMIN_URL='postgres://codely_app:qa-admin-pass@127.0.0.1:55432/codely_test'
export DATABASE_URL="$DATABASE_ADMIN_URL"
export DATABASE_RUNTIME_URL='postgres://codely_runtime:qa-runtime-pass@127.0.0.1:55432/codely_test'
export POSTGRES_ACCEPTANCE_REQUIRED=1
node --test qa/postgres/postgres.acceptance.test.js qa/postgres/missing-functionality.test.js
node --test qa/postgres/application-http.acceptance.test.cjs
bash qa/postgres/backup-restore.sh
