# Codely backup and recovery

**Status:** procedure design; no real-data backup or restoration has been executed.

## Before migration

With founder approval, stop writes briefly, copy the confirmed JSON source and separately exported browser records into encrypted private storage outside Git, and record only masked counts and SHA-256 values in the private migration log. Never back up live session tokens. Take an empty target snapshot before import.

## PostgreSQL and assets

- Use provider-native encrypted daily backups plus a periodic encrypted logical backup.
- Back up private object storage independently and retain its database manifest/checksums.
- Keep development, staging and production backup locations and keys separate.
- Use least-privilege backup credentials unavailable to the browser and application runtime.
- Define retention only after privacy and legal review; deletion workflows must cover primary and backup expiry.

## Restore drill

Restore into an isolated environment, apply no new writes to the source, verify migration version/checksums, record counts by owner and type, validate referential integrity, authenticate synthetic accounts, retrieve projects/assets, confirm a revision conflict, and run the full application suite. A backup is not considered ready until this drill succeeds.

## Rollback

Capture a target snapshot before cutover. If validation fails, disable target writes, preserve the error report, restore the snapshot, return the application to the prior explicit configuration and leave source records untouched. Do not silently fall back during a live request.
