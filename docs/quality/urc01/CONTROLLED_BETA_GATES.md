# URC-01 controlled-beta decision gates

The independently verified baseline is `d9b59e2195649b9cc027289cb2eb7336ae009466`. Current recommendation is **NOT READY** to open controlled-beta access. Public production remains **HOLD**. The prior [technical acceptance and raw evidence](INDEPENDENT_URC01_d9b59e2.md) apply to this exact revision. The [controlled-beta runbook](https://github.com/krstnkye/codelyuilibrary/blob/1713057d0ebdba45fae09ada563a1d9bf8dcfa2f/docs/quality/recovery-inventory/CONTROLLED_BETA_RUNBOOK.md) governs preflight and rollback.

GitHub main now has the exact independently verified application SHA. Post-integration CI passed on Linux, Windows and Chromium. Codex 01’s preflight integrity and redacted synthetic Windows signed-out evidence are recorded separately from founder-localhost and intended-host verification. See the [integration acceptance](../urc02/ACCEPTANCE.md) for the exact revisions and results.

## Mandatory release gates

| Gate | Status at the baseline | Release rationale and evidence needed |
| --- | --- | --- |
| Exact source and CI | PASS | The published SHA, generated inventory and exact-SHA Linux, Windows and Chromium CI agree. This ties the technical results to the candidate. |
| Essential beta workflows and access controls | PASS in isolated QA | Synthetic invite, closed registration, expiry, revocation, role and storage tests passed. Representative preview, customization, clipboard, ZIP and standalone-over-HTTP workflows passed. A failure in a supported core workflow or a confirmed privacy, accessibility, data integrity or access-control blocker remains a release blocker. |
| Founder-localhost verification | PENDING, Codex 01 | Capture the observed full local HEAD, freshly fetched intended SHA, worktree status, loopback URL and port, proof that the listener serves that checkout, and a signed-out session health result. Record beta/data mode and browser version without sharing paths to private stores, cookies or account records. Cloud evidence cannot establish what the founder's machine is serving. |
| Standalone export in the announced beta workflow | HTTP PASS, direct-file PENDING | Confirm the actual download opens from disk on an authorized supported founder browser if opening directly or offline is part of the beta. Cloud Chromium blocked `file://`; the same exact revision passed the separate standalone HTTP check. If the founder expressly approves and communicates an HTTP-only workflow before invitations, the supported HTTP export path is the gate and direct-file support remains outside that beta scope. No scope change is currently recorded. |
| Authorized environment preflight and founder decision | PENDING | Before opening access, require an isolated preflight representative of the intended host, with exact running revision, secure session/invite settings, synthetic storage and restart evidence, and a recorded rollback target. Founder approval is required to open access. Existing Cloud fixtures establish application behavior without establishing host configuration or authorization to launch. |

## Reported Windows localhost evidence

Codex 02 reported a clean checkout at the exact baseline, a matching published branch, a running Windows loopback application on port 8080, root HTTP 200 and isolated synthetic storage. This is a reported startup smoke on the founder machine. The independent Cloud agent cannot observe that machine. Codex 01's redacted process-to-revision confirmation, signed-out session check and direct-file result remain pending. Founder account synchronization has not been verified.

## Component quality follow-up

The [component certification program and pilot](component-certification/README.md) preserve the warning classifications and new runtime findings. Promote a finding to the release gates when the verified impact matches the announced beta scope.

Full manual assessment of all 2,186 components, triage of the 937 metadata review warnings, the unfinished 159-component stabilization sweep, and broader browser, assistive-technology and performance coverage stay in the QA backlog. Registry identity and representative browser workflows have evidence. These broader activities expand coverage and help prioritize the warnings. Escalate individual confirmed failures into the mandatory gates when they compromise a supported beta workflow, safe access, data integrity or usable accessibility. Preserve individual findings and do not represent untested behavior as passing.

## Codex 01 evidence handoff

Use a disposable profile and synthetic data on the authorized founder computer. For the export, save one representative customized fixture through the UI and record the source revision, export kind and archive/file SHA-256. Extract it into a temporary folder and open the exported entry point directly in the supported browser. Record render, preserved customization, interaction and asset or console failures, then retry with the browser offline if offline use is part of the announced workflow. Keep the existing HTTP and direct-file outcomes separate. Report a browser-policy block as such. Keep screenshots and logs free of founder data and credentials. Attach the redacted localhost and export results to [Draft PR #4](https://github.com/krstnkye/codelyuilibrary/pull/4).

## Release revision changes

Record the exact integrated or deployed candidate SHA before using these results. For a documentation-only or byte-identical application change, verify the Git diff and release inputs, retain applicable prior results, and verify the new SHA's CI and startup identity. When executable code, generated artifacts, dependencies or deployment configuration change, test impacted gates and shared dependencies on a clean checkout of the exact release SHA, with synthetic data. Rerun the maintained suites where the change affects shared behavior. Preserve the verified baseline and full history. Issue a final recommendation after the mandatory evidence is available.
