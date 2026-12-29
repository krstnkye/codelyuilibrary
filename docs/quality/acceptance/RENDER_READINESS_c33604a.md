# Render infrastructure readiness

**BLOCKED for activation.** The reviewed source and locally tested application is `c33604a6ccd0025806b481eef6cc2f1472ff31a0`. Live Render SHA and configuration are **NOT TESTED**. No authorized service access was available for the live restart and retention drill. No service was provisioned, accessed, restarted, reconfigured or deployed. [Pinned blueprint](https://github.com/krstnkye/codelyuilibrary/blob/c33604a6ccd0025806b481eef6cc2f1472ff31a0/render.yaml)

## Evidence and actual commands

- `git show c33604a6ccd0025806b481eef6cc2f1472ff31a0:render.yaml` and inspection of `serve.js`, `server/beta.js`, `server/auth.js`, `server/projects.js` and `server/client-workspaces.js` traced the source configuration and state.
- `curl -fLsS --max-time 15 https://render.com/docs/free` retrieved Render’s public documentation. It says Free web services lose local file changes on redeploy, restart and spin-down and require a paid persistent disk to preserve local changes. The blueprint uses `plan: free`, `CODELY_DATA_DIR=/tmp/codely-beta` and `autoDeploy: false`. These are source settings. [Render Free limitations](https://render.com/docs/free#local-files-lost-on-redeploy)
- From the pinned candidate checkout, the independent `node "$QA_EVIDENCE/beta-lifecycle.cjs" "$FROZEN_CHECKOUT"` probe restarted a loopback process first with the same synthetic directory and then with a new empty directory. That establishes local behavior under a preserved or lost directory. The actual Render service was outside the test. [Lifecycle output](evidence/beta30-c33604a/lifecycle.txt)

| State | Same-directory local restart | Empty-filesystem simulation and Render implication |
| --- | --- | --- |
| Invitations | The configured roster seeds on boot. Existing active account IDs and hashes persisted. | The current environment invite list can seed a fresh roster. Old record state cannot be rebuilt from that list. |
| Revocation | Removing an invite retained the disabled tester record and advanced its session version. | A removed invite stays absent if the new service retains the updated configuration. The prior disabled record, its metadata and its session-version history disappear with the directory. |
| Account state | Synthetic profile and account fields persisted. | Profile edits and record history were lost. Browser-local settings have a different lifetime from these server files. |
| Sessions | Existing cookie was signed out after restart. Reauthentication worked. | Sessions are process-local. A durable disk alone would not preserve them. |
| Projects and workspaces | Owner-scoped records remained readable after sign-in again. | The new directory had no saved server project or workspace records. |
| Participant feedback | The configured external feedback URL persisted. | The URL comes from configuration. Actual submissions, access, backup, retention and erasure are controlled by the form provider and were not verified. Client-preview feedback endpoints are separate from the beta feedback form. |

## Findings and required remediation

- **High, persistence.** Reject an ephemeral Free filesystem for a retention-dependent beta. Codex 01 and the Render service owner should provision an approved durable, isolated store and prove backup and restore on synthetic data. Confirm the service’s running revision, auto-deploy policy, HTTPS, secret scope, health and logging before activation.
- **High, rollback.** The frozen seven-day process overwrote account state when booted against a disposable copy of the 30-day store. Codex 01 should provide and rehearse a rollback procedure that protects the newer store, preserves revocations and avoids reopening expired access. Keep traffic disabled during the drill.
- **Medium, session continuity.** Codex 01 should either obtain explicit acceptance of reauthentication after every process restart or provide an approved durable session mechanism with revocation tests.
- **Open, external feedback.** The beta and feedback owners should verify retention and export using a synthetic submission in the authorized form. No form submission was made during this review.

Production and beta activation stay **HOLD**. [30-day application report](BETA_30_DAY_APPLICATION_ACCEPTANCE_c33604a.md)
