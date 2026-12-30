# Codely beta participant lifecycle acceptance matrix

**Execution pending a published, reconciled repair SHA.** This matrix defines acceptance under CODELY-BETA-SCOPE-001. It records no pass on a future candidate. Comparison records remain pinned to their original SHAs. Production and beta activation remain **HOLD**. [Approved scope and engineering handoff](https://github.com/krstnkye/codelyuilibrary/blob/7420106bc8e7c48c67ca532fa1db8747fbb0bb57/docs/beta/FRONTEND_SCOPE_FOLLOWUP.md)

## Entry and evidence

- Codex 01 supplies the published backend repair SHA, migration and rollback contract, and selected reconciled beta SHA. Codex 02 supplies the published frontend repair SHA and supported participant workflows. Verify exact refs, ancestry, runtime and exact-SHA CI. Isolated component results can guide targeted regression. Full lifecycle acceptance requires the integrated revision.
- Use a clean isolated checkout, a controllable UTC clock and disposable synthetic accounts and storage. Include an unsigned visitor, an active owner, a second owner, an individually expiring tester and a tester to revoke. Start one continuous participant journey before opening and carry the same project, linked workspace, profile and access history through close. Use disposable copies for destructive simulations and backup drills. Run a seven-day and a thirty-day boundary contract and reject invalid or overlong windows.
- Start with synthetic HTTP and browser evidence. Use the supported application entry points. Record the exact SHA, environment, phase, browser, commands, UTC clock, expected and observed outcome, and evidence link for every row. Use `PASS`, `FAIL`, `BLOCKED`, `NOT TESTED` or `OUT OF SCOPE` per check. Store only redacted identifiers, status codes, manifests and hashes. Keep account details, cookies, invite material, private ZIPs and feedback payloads out of shared evidence.
- Treat an authorized Render drill as separate execution on a synthetic service, after local acceptance. Record the running SHA, process or deploy receipt, mount identity, backup, and phase-specific outcomes. Local restart, a hosted health check and a configuration screenshot each have a narrower evidentiary scope. This matrix authorizes no live operation. [Hosted verification gates](RENDER_HOSTED_RETENTION_GATES_96d0989.md)

## Before beta opens

| Check | Pass criteria and evidence | Local | Hosted |
| --- | --- | --- | --- |
| Signed-out access and premature access | At the instant before global opening, the signup, member UI, protected assets and data routes deny access as designed. No records or authenticated session are created. Retain route statuses and safe UI copy. At opening, eligibility changes only for configured active invitations. | Pending candidate | Blocked |
| Inactive or ineligible invitations and invalid credentials | Unissued, inactive, revoked or premature invitations cannot authenticate. One valid synthetic account with incorrect credentials receives a safe error and no usable session. Public signup and admin routes remain disabled for beta. Check the normal configured retry or rate behavior using the isolated fixture. | Pending candidate | Blocked |
| Startup and scope | Exact candidate is running with the intended synthetic store, securely scoped test settings, correct UTC window, demo provider and closed public registration. The intended host has approved durable storage and a pinned launch gate. | Pending candidate | Blocked |

## During beta

| Check | Pass criteria and evidence | Local | Hosted |
| --- | --- | --- | --- |
| Invitation activation and first sign-in | Eligible participants can use the issued invitation during the approved window. The UI correctly explains access. Account identity and intended role are retained. Other accounts cannot read the owner's private records. | Pending candidate | Blocked |
| Project and workspace creation | Create a project, a linked workspace and a synthetic profile edit through supported UI or account routes. Save distinct first and second revisions. Reopen in a fresh signed-in browser context. Verify the confirmed server revision, owner, workspace links and profile separately from device-local draft status. | Pending candidate | Blocked |
| Component discovery and customization | Use keyboard search to find a component, reach a named preview and change a visible value. Verify preview, copied CSS and downloaded source agree. Record focus, responsive layout and supported reduced-motion behavior. Check loaded iframe sandbox and CSP by waiting for its document and asserting both controls. | Pending candidate | Blocked |
| Studio and demo-only Ask Codely | Complete one declared Studio workflow and open its supported preview or handoff. Unsupported Studio or 2050 experiences stay experimental, isolated or excluded from beta claims. Ask Codely completes the demo workflow without enabling paid provider calls. Verify retry behavior if included in the reconciled beta. | Pending candidate | Blocked |
| Website export | From the saved project, download and verify the actual archive. Serve the sampled Signal SaaS export at a local HTTP origin and follow Home, Method, Pricing anchors and Contact. Verify nested assets, responsive navigation, the README, customized content and display-only forms. Review all public assets for private planning or credential-like content and preserve private metadata. Verify blocking behavior and retain legacy changed-objective, arbitrary-prose and false-positive cases. Direct-file operation is best effort with browser and route evidence. Other templates, frameworks and unverified browsers receive only their measured scope. | Pending candidate | Blocked for hosted participant flow |
| Feedback submission | The app identifies the external handoff and the form provides a confirmation. Submit one unique synthetic marker only in an authorized destination. Confirm receipt, access controls, export and retention through the authorized events. An intercepted link proves navigation only. | Stub verification pending candidate | Blocked pending authorized provider and host |

## During interruption and recovery

| Check | Pass criteria and evidence | Local | Hosted |
| --- | --- | --- | --- |
| Failed writes and incompatible formats | Exercise project and workspace failure, an incompatible account envelope with saved profile, and a session-store create or replace fault. Verify precise save/readiness status, preserved committed bytes, recovery of the intended profile and revision, controlled service availability and safe auth. Apply the detailed storage fault matrix. | Pending candidate | Blocked |
| Interrupted request and external dependency | Interrupt a save response in both pre-commit and ambiguous post-commit scenarios. Verify last confirmed revision, local draft recovery, and no automatic duplicate write. Simulate unavailable dependencies safely. The app reports unavailability, preserves data and keeps demo-only provider policy. Repeat privacy and workspace access assertions after recovery. | Pending candidate | Blocked |
| Restart and redeploy | Restart the local process and reopen with the approved session policy. On authorized Render, separately observe a real restart and redeploy on the exact mount, capture the running SHA and check project, workspace, profile, invitations, revocations and the intervening committed write. Verify fail-closed behavior for unavailable storage in a disposable copy. | Pending candidate | Blocked |
| Session expiry and invitation revocation | Use the same participants and their prior sessions. Verify access denial, the expected sign-in explanation, safe recovery for still-eligible participants, and persisted disabled state and session version after restart and restore. If authorized reinvitation is tested, fresh sign-in works while the old session stays invalid. | Pending candidate | Blocked |
| Backup, restoration and unsafe rollback | Quiesce writers and verify backup integrity, transfer and restore to a separate target. Demonstrate the prior fault outcomes are repaired. Confirm a compatible matching point restores intact, stale state or incompatible startup is refused before writes, and any approved older point has explicit reconciliation for later writes and revocations. Use the pinned launch guard and synthetic copies. | Pending candidate | Blocked |
| Feedback during disruption | Verify app messaging on unavailable feedback destination. Confirm the already submitted synthetic receipt survives the provider's applicable recovery or export process. Compare its retention independently of the app datastore. | Stub verification pending candidate | Blocked pending provider authorization |

[Detailed storage and auth fault criteria](BETA_RETENTION_FAULT_REACCEPTANCE.md) · [Verified export scope](EXPORT_SCOPE_VERIFICATION.md)

## End of beta

| Check | Pass criteria and evidence | Local | Hosted |
| --- | --- | --- | --- |
| Individual expiry | Compare just before, exactly at, and after the configured UTC cutoff. The affected participant's prior session and fresh login are denied with accurate beta-specific copy and no payment instruction. An eligible participant can still work. Retain statuses and published wording. | Pending candidate | Blocked |
| Global expiry and access closure | At the exact global end, test existing sessions, new sign-in, protected assets and data APIs. Access stays closed after restart or restore, including for previously revoked participants. Preserve a signed-out receipt and prove the approved operator path does not reopen ordinary participant access. | Pending candidate | Blocked |
| Authorized data export | Test the approved owner or operator export for the allowed records and the approved time of access. Verify identity, permitted contents, recipient boundary, completeness and exclusion of other accounts and private configuration from public exports. If participant export is pre-close only, test that flow and post-close denial. Keep the operator recovery export, public website ZIP and feedback export as distinct capabilities. | Pending candidate and approved policy | Blocked |
| Retention and cleanup | Verify the approved retention period, deletion or anonymization procedure, scope, responsible operator, backup expiry and feedback-provider treatment with synthetic fixtures. Use an approved clock or rehearsal where the policy permits. Record the evidence and any timed hold still pending. Confirm deletion is targeted and does not reactivate accounts, reopen sessions, or change records outside the authorized set. | Pending candidate and approved policy | Blocked |

## Outstanding founder decisions

1. Confirm the reconciled beta SHA and exactly which component, Studio, demo AI, export formats, templates and browser workflows will be announced. Approve the tester-facing local HTTP instructions and best-effort direct-file wording.
2. Confirm UTC start, individual windows, global cutoff, revocation and reinvitation rules, and the session-continuity or reauthentication contract after restart.
3. Approve durable hosting and budget, off-service encrypted backup ownership, acceptable downtime and recovery point, and the operator procedure for any later-write reconciliation.
4. Confirm the authorized feedback destination, access, retention, export and deletion policy, and permission for a synthetic proof.
5. Confirm participant versus operator data export before and after closure, authorized recipients, retention periods for active records and backups, cleanup responsibilities, and acceptable exceptions.
6. Separately authorize the synthetic hosted drill and any later activation. Record each decision, approver, exact SHA and its applicable environment.

## Separate release determinations

The original full beta lifecycle at `c33604a6ccd0025806b481eef6cc2f1472ff31a0` and local retention checkpoint `6287318ff359ccd8856b3cffb8e0bb2ec10f19f8` remain **REJECTED**. The URC-02 application acceptance and frontend conditional verdicts remain scoped to their own exact revisions. Render remains **BLOCKED**. The eventual lifecycle result must list the exact reconciled SHA, evidence and gaps for each row, and the separate hosted and founder decisions. **Production and beta activation remain HOLD.** [Retention checkpoint](BETA_HTTP_RETENTION_ACCEPTANCE_6287318.md) · [Frontend verification](FRONTEND_MOTION_PRIVACY_ACCEPTANCE_9c5a25b.md)
