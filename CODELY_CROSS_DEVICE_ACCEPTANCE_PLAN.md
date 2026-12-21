# Codely cross-device acceptance plan

Date: 2026-12-12
Status: planned; no physical-device or centralized-database acceptance has been run

## Preconditions

- Approved PostgreSQL and private asset test environments, with no founder/customer data.
- Two independently configured local application instances at the same validated source commit.
- Independent browser contexts and synthetic accounts.
- Compatible schema version, migration checksums and a verified backup.
- Network interruption and conflict test controls.

## Automated two-instance acceptance

Run two Node processes against the same isolated database and object store. Use independent cookie jars/browser contexts.

1. Register a synthetic account on instance A and sign into it on instance B.
2. Update a profile on A and verify the confirmed value on B after refresh/invalidation.
3. Create a project on A, retrieve it on B and compare canonical document and revision.
4. Save revision N+1 on B; attempt a stale revision-N write on A and require a structured conflict with both drafts recoverable.
5. Add favorites and collection items independently; verify idempotent merged server state.
6. Upload a validated synthetic asset on A and retrieve it through authorized access on B; reject a different account.
7. Record AI usage simultaneously on both instances and verify that a shared allowance cannot be exceeded.
8. Repeat idempotent requests and verify no duplicate records.
9. Restart both servers and verify durable identity, project, revision, personalization, asset metadata and usage records.
10. Stop database connectivity. Require a visible unavailable/unsynchronized state, preserve an account-scoped draft and prevent a false success response.
11. Restore connectivity and explicitly reconcile the draft against the current revision.
12. Sign out/switch accounts and verify cached private data is cleared or quarantined.

## Migration and recovery acceptance

- Apply migrations twice: the second run must be a no-op with matching checksums.
- Reject an application revision that cannot safely read the current schema.
- Back up the isolated database and object metadata, make known changes, restore into a new isolated target and compare counts/checksums.
- Verify tests refuse any database without the test environment marker.

## Physical PC/laptop acceptance after approval

This is a separate non-destructive founder test and must not be claimed from simulated instances:

1. Install the same approved Git commit with `npm ci` on both devices.
2. Configure both with the same approved founder-development database and asset store using local secrets.
3. Confirm the preserved founder identity on each device.
4. Create a named test project on the PC and continue it on the laptop.
5. Verify profile, favorites, collections and one non-sensitive test asset.
6. Exercise a deliberate stale edit and confirm no silent overwrite.
7. Restart both applications and repeat retrieval.
8. Remove the named test records through authorized product controls after evidence is recorded.

## Evidence and pass criteria

Record source commit, schema version, migration checksums, anonymized test IDs, request outcomes, revision transitions and backup/restore checksums. Do not capture credentials, token values, hashes or private content. Every required workflow must be server-confirmed from both instances; browser-local presence alone is not a pass.

## Current blockers

- No centralized database or private object store has been approved or provisioned.
- The canonical founder account store has not been confirmed.
- Browser-local exports from all used PC and laptop profiles have not been collected.
- Physical PC/laptop acceptance requires founder participation after the isolated implementation passes.
