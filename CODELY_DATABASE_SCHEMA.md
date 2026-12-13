# Codely PostgreSQL schema v2

**Migrations:** `migrations/postgres/001_codely_foundation.sql`, `migrations/postgres/002_auth_compatibility.sql`
**Execution status:** structurally tested only; not executed against PostgreSQL in this environment.

## Tables

| Table | Purpose | Principal isolation/consistency rule |
|---|---|---|
| `codely_schema_migrations` | Applied schema versions | Version is unique and startup-checked |
| `codely_accounts` | Identity, existing scrypt hash, role and access state | Normalized unique email; UUID identity |
| `codely_sessions` | Durable hashed sessions | SHA-256 token only; account FK; expiry/revocation |
| `codely_auth_throttle` | Durable login lock state | Opaque scope hash; no raw email/IP required |
| `codely_account_settings` | Account preferences | One revisioned record per account |
| `codely_projects` | Canonical current project | Owner FK; JSON document; monotonic revision |
| `codely_project_revisions` | Immutable prior project state | `(project_id, revision)` primary key |
| `codely_favorites` | Saved resource IDs | Account/resource composite key |
| `codely_collections` / `codely_collection_items` | Account collections | Account owner and stable resource IDs |
| `codely_brand_profiles` | Reusable Brand DNA | Account owner and revision |
| `codely_assets` | Private object metadata | Owner, optional project, checksum, soft deletion |
| `codely_ai_usage_ledger` | Durable reservation/commit/release records | Unique account/request; append-oriented status |
| `codely_idempotency` | Retry safety | Account/operation/key primary key and request hash |

## Project update invariant

Saving a project starts a transaction, locks the owner-scoped project, compares `baseRevision`, stores the previous document as an immutable revision, and updates only when the revision still matches. A mismatch returns `409 revision_conflict` with the current revision; it never writes the stale document.

## Security

Private owner-scoped tables include owner indexes and RLS policies using a transaction-local `codely.account_id`. The application must still include owner IDs in every query, and repositories set the context inside the same transaction. Pre-authentication lookup tables (`codely_accounts`, `codely_sessions`, `codely_auth_throttle`) instead require a dedicated least-privilege server authentication role because account identity is not known before a session token or login is resolved. Environment provisioning—not browser code—grants these roles. RLS effectiveness, grants and connection-role separation require live PostgreSQL tests before integration.

## Password and session compatibility

`password_hash` preserves the existing `scrypt$N$r$p$salt$key` value without conversion. Plaintext passwords are never migrated. Session tokens are newly issued; only SHA-256 token hashes are stored. Existing process-local sessions are deliberately not migrated.

Schema v2 permits a null password hash for pending access requests and preserves payment confirmation, approval attribution and temporary-password expiry. The account repository retains existing UUIDs and scrypt strings. The session repository persists only SHA-256 token/CSRF hashes with expiry, revocation and `session_version`; the throttle repository stores only opaque SHA-256 scopes and updates lock state transactionally.

`migrations/postgres/manifest.json` is the release authority for ordered version, name, file and normalized SHA-256. Readiness compares the complete applied database history with that manifest; missing, renamed, modified or unknown records fail with `schema_migration_mismatch` even when the maximum version matches.

## Planned follow-up migrations

Additional schema versions require a validated use case. Likely later additions include client-workspace records, AI conversations, asset renditions and audit events. Documentation-only future modules are not represented as working product features.
