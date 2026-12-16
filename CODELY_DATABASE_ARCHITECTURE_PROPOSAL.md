# Codely centralized database architecture proposal

Date: 2026-12-12
Status: proposal only; no database has been provisioned or connected

## Recommendation

Keep the current vanilla browser application, Node server, authenticated API routes and canonical project format. Replace the three JSON repositories and process-memory shared state behind provider-independent server repositories. PostgreSQL is the recommended authoritative store. A managed PostgreSQL provider such as Supabase is a suitable candidate after founder approval, but the application must use a normal pooled, TLS server connection and must not expose a service-role credential to the browser.

This is an adapter migration, not a rewrite. Existing JSON repositories remain the import source and a local compatibility option during isolated development only. When a database environment is configured but unavailable, the server must fail clearly; it must not silently fall back to a separate JSON account store.

## Service boundaries

- `IdentityRepository`: users, profiles, roles, account status and password credentials.
- `SessionRepository`: hashed sessions, expiry, revocation and authorized-device metadata.
- `ProjectRepository`: canonical documents, current revision, immutable revisions and duplication.
- `WorkspaceRepository`: client workspaces, brands, briefs, preview grants, feedback and approvals.
- `PersonalizationRepository`: favorites, collections, recent resources and selected settings.
- `AssetRepository`: private object metadata, ownership, hashes and project/brand relationships.
- `AIRepository`: conversations, generations, consented context and durable usage reservations.
- `AuditRepository`: security-sensitive and administrative events.

HTTP handlers continue to derive the account from the validated session. Repository methods accept that account identity explicitly and never trust an owner ID supplied by the browser.

## Proposed schema

All identifiers are UUIDs unless an existing stable resource identifier is being referenced. Timestamps are UTC. JSONB is limited to canonical documents or versioned metadata whose schema is validated in application code.

| Area | Tables and key constraints |
|---|---|
| Identity | `users(id, email unique, password_hash, role, status, session_version, created_at, updated_at)`, `user_profiles(user_id unique references users, display_name, avatar_asset_id, preferences_version)`, `sessions(id, user_id, token_hash unique, expires_at, revoked_at, last_seen_at, device_label)` |
| Projects | `projects(id, owner_id, workspace_id nullable, name, type, schema_version, current_revision, document jsonb, brain jsonb, archived_at, updated_at)`, unique `(owner_id,id)`; `project_revisions(project_id, revision, document jsonb, brain jsonb, created_by, created_at, label)`, primary key `(project_id,revision)` |
| Personalization | `favorites(user_id, resource_id, created_at)` primary key `(user_id,resource_id)`; `collections(id, owner_id, name, created_at)`; `collection_items(collection_id, resource_id, position)`; `user_settings(user_id, key, value jsonb, updated_at)` |
| Brands and assets | `brand_profiles(id, owner_id, workspace_id nullable, name, tokens jsonb, guidance jsonb, revision)`; `assets(id, owner_id, storage_key unique, sha256, mime_type, byte_size, original_name, status, created_at)`; join tables for project and brand use |
| Professional records | `client_workspaces`, `creative_briefs`, `workspace_project_refs`, `preview_grants` (token hash only), `feedback`, `approvals`, and append-only `workspace_audit_events`, preserving current IDs and revision references |
| AI | `ai_conversations(id, owner_id, project_id nullable, title, retention_state)`, `ai_messages`, `ai_generations`, `ai_usage_ledger` (append-only provider/request outcome), `ai_allowance_buckets(scope_type, scope_id, period_start, reserved, consumed, revision)` |
| Operations | `schema_migrations(version, checksum, applied_at)`, `idempotency_keys(owner_id, operation, key, result_ref, expires_at)`, `admin_audit_events` |

High-use indexes include normalized user email, active session token hash and expiry, project owner/update time, project revision, workspace owner, asset owner/hash, favorites by user, AI ledger owner/time and grants by token hash/expiry.

## Concurrency and transactions

Project changes use compare-and-swap semantics inside a transaction:

1. Validate the canonical document and expected revision.
2. Update `projects` only where `current_revision = expected_revision`.
3. If no row updates, return a structured conflict without altering data.
4. Insert the immutable revision and related audit event in the same transaction.

AI allowances use atomic reservations and idempotency keys, then finalize consumed usage or release the reservation. Migrations take a PostgreSQL advisory lock and verify recorded checksums. Normal startup checks schema compatibility but never performs a destructive reset.

## Isolation and security

- Database credentials remain server-side in environment configuration.
- Use TLS, pooling, a restricted application role and a separate migration role.
- Every private query includes the authenticated owner or workspace membership predicate.
- PostgreSQL row-level security may be added as defense in depth, not as a substitute for server authorization.
- Password hashes remain one-way. Existing compatible scrypt strings can be preserved and upgraded only after a successful sign-in under an approved policy.
- Session tokens and preview tokens are stored only as cryptographic hashes.
- Sensitive fields are excluded from logs and administrative responses.

## Shared private assets

Use an S3-compatible private bucket or Supabase Storage after approval. The database stores the object key, owner, checksum, validated MIME type, size and relationships. Uploads use server authorization and bounded file validation. Reads use authenticated proxying or short-lived scoped URLs. Original filenames never become trusted object paths.

## Portability

The proposal works with local Windows Node development, Linux Node hosting, a Hostinger VPS or compatible managed Node service. Production would place Node behind an HTTPS reverse proxy and use environment-configured origins, including the future `https://codely.socialsbytine.com`. No DNS, hosting or provider configuration is part of this milestone.

## Initial capacity requirements

For an isolated private-beta starting point, plan for one supported Node 20 process with approximately 1 vCPU and 1 GB memory, a small managed PostgreSQL database with pooled TLS connections, private object storage, daily database backups and application logs with redaction. Actual capacity and cost require measured project, asset and AI usage; this document does not select or purchase a plan.

## Implementation phases after approval

1. Add repository interfaces, environment/schema guards and isolated PostgreSQL tests.
2. Implement migrations and PostgreSQL adapters while retaining existing HTTP contracts.
3. Add private asset storage and account-scoped personalization.
4. Run a sanitized migration dry-run against backups.
5. Obtain explicit approval, migrate founder development data and validate two physical devices.
6. Prepare staging and production only after separate release approval.
