# Codely data backup and recovery

This procedure covers the current file-backed Codely data environment. It does not replace PostgreSQL backup procedures, synchronize devices, encrypt backups, or authorize access to founder/customer data.

## Safety model

- Every source, backup and restore path is explicit.
- Backup and restore destinations must not already exist.
- Private backups and restored data are refused inside the source repository.
- Symbolic links and non-regular filesystem entries are refused.
- Every copied file is recorded with its relative path, byte length and SHA-256 digest.
- Verification rejects missing, modified, duplicate, unsafe and unrecorded files.
- Restore writes to a temporary sibling and renames only after all files match the manifest.
- Existing data is never overwritten, merged or deleted.

The manifest protects against accidental corruption. It is not a cryptographic signature and does not prove who created a backup. Backups can contain password hashes, private projects, settings and assets. Keep them outside Git and automatic source synchronization, in an owner-approved encrypted location with restricted operating-system permissions.

## Backup

Create a new destination name under an existing private backup parent:

```powershell
npm run data:backup -- --data-dir "C:\private\codely-data" --output "D:\private-backups\codely-2026-12-21"
```

The command reports only file and byte counts. It does not print records, hashes, credentials or private content.

## Verify

```powershell
npm run data:verify -- --backup "D:\private-backups\codely-2026-12-21"
```

Run verification after copying a backup to another encrypted device and before any recovery rehearsal.

## Non-destructive restore rehearsal

Restore into a path that does not exist:

```powershell
npm run data:restore -- --backup "D:\private-backups\codely-2026-12-21" --target "C:\private\codely-restore-rehearsal"
```

Point an isolated Codely process at the restored path only after validating its environment marker and using a separate port/test context. Never replace the active data path during a rehearsal. Confirm account/project counts without printing identities or content, then remove the rehearsal copy through the owner-approved private-data procedure.

## PostgreSQL boundary

The experimental PostgreSQL branch has separate `pg_dump`/restore acceptance infrastructure. Do not use this JSON/file tool to represent a PostgreSQL backup. Before PostgreSQL activation, independently validate database dumps, object-storage backups, schema compatibility and transactional restore using synthetic data.
