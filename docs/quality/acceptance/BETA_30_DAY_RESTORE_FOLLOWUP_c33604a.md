# 30-day beta same-revision restore follow-up

**Full lifecycle remains REJECTED. Render remains BLOCKED.** The 30-day remote head is still `c33604a6ccd0025806b481eef6cc2f1472ff31a0`. The frozen seven-day ref is still `adbbfdc7a5b5c47e5dce41cbd477d128757775a8`. This follow-up tested restoring a quiescent synthetic store on the same 30-day revision. It leaves the previous restart-session and frozen-rollback findings in effect. [Application verdict](BETA_30_DAY_APPLICATION_ACCEPTANCE_c33604a.md) · [Render readiness](RENDER_READINESS_c33604a.md)

From a clean detached 30-day checkout, ran `env -i PATH="$PATH" HOME="$HOME" TMPDIR=/dev/shm node "$QA_EVIDENCE/beta-same-sha-restore.cjs"`. The fixture used loopback child processes, a controlled clock, synthetic invites and no hosted provider. All **14/14** assertions passed. The process closed before the archive copy. The marker, accounts, and projects matched byte for byte before the restore process started. The active tester could sign in again, reopen the saved project, and recover the profile. The revoked record and its session version survived, its prior cookie and invitation remained invalid, and the archive stayed unchanged. The active tester’s prior cookie also required reauthentication.

Codex 01 can use this as evidence for a same-SHA local restore procedure. The rejected seven-day in-place rollback still needs a separate revocation-preserving procedure. Persistent or explicitly accepted restart session behavior, an authorized Render retention drill, external-feedback retention evidence, and founder approval remain open. Beta activation stays **HOLD**.

[Checksummed restore evidence](evidence/beta30-same-sha-restore/SHA256SUMS)
