# Codely founder data migration plan

Date: 2026-12-12
Status: design and dry-run plan only; migration is not authorized

## Milestone 3.6B implementation boundary

The PostgreSQL v1 target schema now exists at `migrations/postgres/001_codely_foundation.sql`, with provider-independent contracts in `server/persistence/`. It has not been run against PostgreSQL and is not connected to the founder-facing server. No source records were read, copied or modified during this implementation.

Before any dry-run, the founder must privately confirm the canonical account store and the intended account by masked email plus stable UUID. Administrator status, display name and synthetic testing accounts are insufficient evidence. The confirmation record stays outside Git and contains no hash or token.

## Safety principles

- Never request, reveal or export plaintext passwords.
- Never mutate the source JSON files or browser storage during discovery.
- Treat account UUIDs, not display names, as identity. A normalized email conflict requires founder review.
- Exclude synthetic `.test` users and agent fixtures from founder data.
- Make imports idempotent and transactional. A retry must not create duplicate users, projects or assets.
- Do not migrate live sessions. Require a fresh sign-in after cutover.

## Private backup procedure

1. Stop writes to the selected source installation for the short backup window.
2. Copy the selected `CODELY_DATA_DIR` and explicit browser workspace exports from every authorized browser profile on both devices to an encrypted private location outside Git.
3. Record file size, modification time and SHA-256 in a private inventory without placing account content in source control.
4. Create a database snapshot immediately before import.
5. Verify that both the source backup and empty-target snapshot can be read before continuing.

The current inspection did not create such a backup because the founder has not yet confirmed the canonical account store or authorized a migration.

## Dry-run

The dry-run uses an isolated database and read-only copies:

1. Parse every source with fail-closed validation.
2. Classify records as founder candidate, other real account, synthetic fixture, browser-local workspace or unsupported.
3. Produce counts and validation errors, never sensitive values.
4. Build a conflict matrix for duplicate UUID, normalized email, resource ID, project ID and asset checksum.
5. Validate all canonical project documents and revision sequences.
6. Decode asset data URLs only in private temporary storage; validate signature, MIME, size and checksum.
7. Import to staging tables, run referential-integrity checks, then roll back the dry-run transaction.
8. Compare source and target counts by record type and ownership.

## Identity and password handling

Existing UUIDs and compatible scrypt password strings can be copied unchanged into the restricted credential field. They must never appear in reports. On a future successful login, an approved policy may transparently rehash to a stronger current parameter set.

If a hash is unsupported or corrupt, retain the account UUID, email, role, ownership and status, mark credentials as recovery-required, revoke sessions and use an authorized account-recovery flow. Do not create a replacement founder account and do not infer identity from a display name.

## Record mapping

- Accounts/profile fields map to `users` and `user_profiles` with the same UUID.
- Confirmed account project records map to `projects` and ordered `project_revisions`.
- Browser-only Creator drafts are imported additively after the signed-in owner confirms each import. Conflicts become named recoverable drafts; they never overwrite a confirmed newer revision.
- Favorites, collections and Brand Kits are attached to the confirmed account only after explicit browser export/import consent.
- Brand logos and avatars become validated private asset objects; database records preserve ownership and relationships.
- Client workspace records preserve IDs, project revision references, grant expiry and audit ordering.
- AI process counters are not migrated as durable usage. Any future ledger begins at an explicitly recorded cutover time.
- Sessions, rate-limit buckets, generated caches and temporary files are not migrated.

## Transactional import and duplicate prevention

Each import receives a unique migration ID and source-file checksum. The migration ledger rejects a second successful import with the same pair. Records are staged, validated and committed in dependency order in one controlled transaction or in resumable, independently atomic batches for assets. Unique constraints protect UUIDs, normalized emails and object keys.

An email conflict between different UUIDs is a hard stop for founder review. Matching display names are never merged. A matching asset checksum may reuse encrypted object bytes only when both ownership and intended relationship are valid.

## Rollback

Before cutover, preserve the encrypted source backup and target snapshot. If validation or acceptance fails, disable writes to the target, capture the error report, restore the target snapshot, revert the application database configuration and leave the original sources unchanged. Rollback never deletes the backup. Re-running requires a new migration ID after the cause is resolved.

## Post-migration acceptance

- Founder signs in with the preserved identity and correct role.
- A second authorized device sees the same profile, projects, favorites, collections and approved assets.
- Project revisions and ownership counts match the private migration report.
- A stale edit receives a conflict and cannot overwrite newer work.
- Cross-account access attempts return no private record.
- Server restart preserves accounts, sessions according to policy, projects and usage records.
- Private assets require authorization and expired URLs stop working.
- Backup restoration succeeds in an isolated environment.
- Synthetic users and agent fixtures are absent.

Founder approval is required after the dry-run report and again immediately before any real import or cutover.

## Tooling still required before a dry-run

- Read-only JSON/browser export parsers with fail-closed schema reports.
- An encrypted backup destination chosen by the founder.
- A migration ledger keyed by source checksum and migration ID.
- A staging importer that preserves UUIDs and scrypt strings inside one transaction.
- Count, ownership, revision and referential-integrity reconciliation reports.
- A separately tested rollback and isolated restore command.

None of these should accept the real founder data until code review, isolated synthetic tests and explicit approval are complete.
