#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
COMPOSE_FILE="$ROOT/qa/postgres/docker-compose.yml"
BACKUP_FILE="${CODELY_QA_BACKUP_FILE:-${TMPDIR:-/tmp}/codely-qa-backup.sql}"

docker compose -f "$COMPOSE_FILE" exec -T db pg_dump -U codely_app -d codely_test --no-owner --no-privileges > "$BACKUP_FILE"
docker compose -f "$COMPOSE_FILE" exec -T db psql -U codely_app -d codely_test -v ON_ERROR_STOP=1 -c 'DROP DATABASE IF EXISTS codely_restore' >/dev/null
docker compose -f "$COMPOSE_FILE" exec -T db psql -U codely_app -d codely_test -v ON_ERROR_STOP=1 -c 'CREATE DATABASE codely_restore OWNER codely_app' >/dev/null
docker compose -f "$COMPOSE_FILE" exec -T db psql -U codely_app -d codely_restore -v ON_ERROR_STOP=1 < "$BACKUP_FILE" >/dev/null
COUNT="$(docker compose -f "$COMPOSE_FILE" exec -T db psql -At -U codely_app -d codely_restore -c 'SELECT count(*) FROM codely_accounts')"
[[ "$COUNT" =~ ^[0-9]+$ ]] || { echo "Restore verification failed: invalid account count" >&2; exit 1; }
echo "Backup and restore passed; restored account rows: $COUNT"
