# Codely persistence security model

## Current guarantees

The existing application uses scrypt password hashes, hash-only session token storage, HttpOnly SameSite cookies, CSRF validation, server-side owner checks and private `.data` files. The proposed PostgreSQL schema preserves the scrypt hash format and adds durable hashed sessions, authentication throttling, owner foreign keys, constraints and RLS defense in depth. Session/account lookup uses a dedicated authentication role because the owner is necessarily unknown before authentication; it is not exposed to general application or browser access.

## Required database controls

- TLS with certificate verification outside isolated local tests.
- Separate migration, application, read-only operations and backup roles.
- No browser database access or service-role credentials.
- Transaction-local owner context plus explicit owner predicates.
- Pool and statement limits, bounded inputs, UTC timestamps and request IDs.
- Secret redaction in logs; no SQL parameter values for credentials or private documents.
- Automated test refusal unless an isolated database is explicitly authorized.

## Assets

Private bytes use authenticated storage with opaque keys. Upload finalization validates signature, declared and detected MIME type, byte limit, safe original name and checksum. Access uses owner-authorized proxying or short-lived scoped URLs. Deletion records a tombstone before object lifecycle removal.

## Unvalidated requirements

Live grants/RLS, connection pooling, TLS, backup encryption, restore, multi-instance sessions, durable throttling and usage reservation concurrency have not been exercised because PostgreSQL is unavailable locally. These remain integration gates, not completed security claims.

## Founder identity

The discovered candidate store contains multiple active accounts. Administrator status does not prove founder identity. Confirmation must compare a masked email and existing account UUID with the founder privately, verify ownership of associated records, and record explicit approval before migration. Password hashes, tokens and private project contents never enter Git or chat reports.
