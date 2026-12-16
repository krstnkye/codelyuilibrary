# Codely founder data environment

## Verified recovery status

On 2026-12-13 the founder selected the privately identified Account A and authenticated through the normal administrator form with the existing password. The restricted recovery copy recorded the successful login. The account UUID fingerprint, scrypt hash, administrator role, active status and profile remained unchanged. The original account file and verified private backup remained byte-identical.

No email, UUID, password hash, token or account record is stored in this repository.

## Environment separation

| Environment | Purpose | Data location policy |
|---|---|---|
| `founder` | Founder’s durable local development account | Stable external restricted directory with a verified marker |
| `recovery` | Temporary authentication/recovery checks | Separate restricted copy with a recovery marker |
| `synthetic` / `test` | Automated and founder demo testing | Dedicated synthetic/test directories only |
| `development` | Legacy local development | Explicit local JSON behavior; never presented as founder data |

Founder mode refuses paths containing test, synthetic or temporary directory segments. It requires `.codely-environment.json` containing version 1, environment `founder`, and the one-way 12-character fingerprint of the confirmed account UUID. The marker contains no email, UUID or credential.

## Startup

Store the external path in the current Windows user environment as `CODELY_FOUNDER_DATA_DIR`, or pass it explicitly:

```powershell
powershell -ExecutionPolicy Bypass -File .\tools\start-founder.ps1 -DataDir "D:\private\codely-founder-data"
```

The script verifies Node, Git commit, marker, account file, safe path and port 8080 before setting `CODELY_DATA_ENVIRONMENT=founder`. It never initializes, resets or migrates data. Source updates and ZIP extraction cannot overwrite the external directory.

Settings displays the safe active environment label returned by the authenticated server. The server also logs the label at startup without printing the data path or account identity.

The validated local checkpoint restarted twice—once directly and once through `tools/start-founder.ps1`. Both starts reported `Founder development`, retained the confirmed account fingerprint and active administrator role, and left the original discovery store and verified backup unchanged. Because sessions are intentionally process-local in the current JSON architecture, a restart requires normal sign-in again; it does not remove the account.

## Backup and update rules

- Keep the original discovery source and verified backup unchanged.
- Back up the external founder directory before source upgrades or migration dry-runs.
- Update source and data independently; never package `.data`, `.env` or the external founder directory.
- A server restart ends in-memory sessions, so normal sign-in is required again, but the account remains in the external store.
- Local JSON stabilization is single-device persistence, not shared PostgreSQL or cross-device synchronization.
