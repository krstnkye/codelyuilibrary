# Milestone 3.6B migration readiness

**Current decision:** not ready for founder data migration.

## Ready

- Target architecture and v1 schema are reviewable.
- Existing scrypt format and stable account UUIDs have a preservation path.
- JSON remains an explicit compatibility/migration source.
- Identity confirmation, backup, dry-run, conflict and rollback procedures are documented.

## Blocked

- Founder has not privately confirmed the canonical account/store.
- No PostgreSQL runtime or approved provider is available.
- Remaining repositories and HTTP integration are incomplete.
- No synthetic import tool, live schema execution, RLS test, cross-instance test or restore drill has passed.
- Private object storage is not selected or implemented.

## Approval gates

1. Approve an isolated PostgreSQL test environment.
2. Review schema, RLS and repository contracts.
3. Complete all repositories and two-instance synthetic acceptance.
4. Approve an encrypted private backup location and identity confirmation.
5. Run a non-mutating dry-run and review counts/conflicts.
6. Separately approve real import and later physical-device acceptance.
