# Codely database compatibility report

Application candidate: `9cc93dc39f4a90b2b9398845d816ee56ddb7eea2`. PostgreSQL reference implementation: `ffd0fbcd5df634cec871e01f761316cc4cd81bf3` on `codex/milestone-3-6b-postgres-completion`.

| Mode | Status | Data scope | Release disposition |
|---|---|---|---|
| JSON/local development | Implemented | Server-local accounts/sessions plus browser-local workspace data | Development/founder review only; not cross-device production persistence |
| Project Core API/contracts | Implemented foundation | Account-scoped canonical projects and revisions | Requires exact integrated environment acceptance |
| PostgreSQL | Separate completion branch; not activated here | Accounts, sessions, projects, usage and related persistence contracts | BLOCKED from release pending live two-instance, TLS, outage and restore evidence |
| Private assets | Contract/foundation only in this candidate | Owned asset metadata and storage adapter | Not production accepted |

Required acceptance: pinned dependency installation, least-privilege RLS, two app instances sharing records, revision conflict behavior, account/session restart and revocation, atomic usage reservation, fail-closed outage behavior, idempotent migration and application-level backup restore. Never silently fall back from PostgreSQL to JSON.

Reproduction references are in `CODELY_POSTGRESQL_REMEDIATION_HANDOFF.md`, `CODELY_DATABASE_ARCHITECTURE_PROPOSAL.md`, `CODELY_DATA_MIGRATION_PLAN.md` and `server/persistence/`. No live database was provisioned or founder data migrated in this workstream.
