# URC-01 controlled-beta decision gates

The independently verified baseline is `d9b59e2195649b9cc027289cb2eb7336ae009466`. Current recommendation is **NOT READY** to open controlled-beta access. Public production remains **HOLD**. The prior [technical acceptance and raw evidence](INDEPENDENT_URC01_d9b59e2.md) apply to this exact revision. The [controlled-beta runbook](https://github.com/krstnkye/codelyuilibrary/blob/1713057d0ebdba45fae09ada563a1d9bf8dcfa2f/docs/quality/recovery-inventory/CONTROLLED_BETA_RUNBOOK.md) governs preflight and rollback.

GitHub main now has the exact independently verified application SHA. Post-integration CI passed on Linux, Windows and Chromium. Integration preflight, Windows loopback rehearsal, founder-session verification and intended-host preflight have separate evidence. See the [integration acceptance](../urc02/ACCEPTANCE.md) for the exact revisions and results.

## Mandatory release gates

| Gate | Status at the baseline | Release rationale and evidence needed |
| --- | --- | --- |
| Exact source and CI | PASS | The published SHA, generated inventory and exact-SHA Linux, Windows and Chromium CI agree. This ties the technical results to the candidate. |
| Essential beta workflows and access controls | PASS in isolated QA | Synthetic invite, closed registration, expiry, revocation, role and storage tests passed. Representative preview, customization, clipboard, ZIP and standalone-over-HTTP workflows passed. A failure in a supported core workflow or a confirmed privacy, accessibility, data integrity or access-control blocker remains a release blocker. |
| Founder-localhost verification | Windows synthetic loopback PASS (reported), founder session PENDING | Capture the observed full local HEAD, freshly fetched intended SHA, worktree status, loopback URL and port, proof that the listener serves that checkout, and a signed-out session health result. Record beta/data mode and browser version without sharing paths to private stores, cookies or account records. Cloud evidence cannot establish what the founder's machine is serving. |
| Standalone export in the announced beta workflow | HTTP PASS, one component UI download PASS offline (reported), multipage direct-file FAIL | The Windows check covers a customized Ripple Click Button ZIP. Multipage links require HTTP in the checked fixture. If the founder expressly approves and communicates an HTTP-only scope for multipage exports before invitations, the supported HTTP workflow can satisfy that part of the gate. An offline multipage scope requires a fix and retest of the actual UI download. The reviewed evidence contains no founder scope decision. |
| Authorized environment preflight and founder decision | PENDING | Before opening access, require an isolated preflight representative of the intended host, with exact running revision, secure session/invite settings, synthetic storage and restart evidence, and a recorded rollback target. Founder approval is required to open access. Existing Cloud fixtures establish application behavior without establishing host configuration or authorization to launch. |

## Reported Windows localhost evidence

The [initial Windows evidence](https://github.com/krstnkye/codelyuilibrary/pull/4#issuecomment-8058932555) records a clean OneDrive checkout matching freshly fetched main at `d9b59e2195649b9cc027289cb2eb7336ae009466`. The [follow-up](https://github.com/krstnkye/codelyuilibrary/pull/4#issuecomment-8058956116) records a temporary synthetic listener on `127.0.0.1:8080`. Chromium 160.0.8195.19 showed the login field, root returned HTTP 200, the signed-out session returned a null user, and the protected recipe script returned HTTP 401. The listener closed after the check. This is owner-posted Windows evidence reviewed in Cloud. Founder-session authentication, persistent synchronization and intended-host checks remain open.

The authenticated UI download of Ripple Click Button preserved Accent `#3456ab` and produced one ripple with zero errors when opened offline from disk. All 14 ZIP entries passed CRC validation. ZIP SHA-256 `a72ac34187e58a1bd4e17d5b1eaa997975b7cfc53eabd43a3c656e3e00acea5b`. A separate compiler-generated multipage ZIP rendered its entry page from disk, but the root-relative `/contact/` link resolved outside the extraction directory and the contact form was unavailable. ZIP SHA-256 `c75ee835273b6aff93cadd0ac23765be7e4e28ae44da121d4cee028e9ddb8c6a`. These outcomes apply to their named fixtures.

## Component quality follow-up

The [component certification program and pilot](component-certification/README.md) preserve the warning classifications and new runtime findings. Promote a finding to the release gates when the verified impact matches the announced beta scope.

Full manual assessment of all 2,186 components, triage of the 937 metadata review warnings, the unfinished 159-component stabilization sweep, and broader browser, assistive-technology and performance coverage stay in the QA backlog. Registry identity and representative browser workflows have evidence. These broader activities expand coverage and help prioritize the warnings. Escalate individual confirmed failures into the mandatory gates when they compromise a supported beta workflow, safe access, data integrity or usable accessibility. Preserve individual findings and do not represent untested behavior as passing.

## Codex 01 evidence handoff

Use a disposable profile and synthetic data on the authorized founder computer. For the export, save one representative customized fixture through the UI and record the source revision, export kind and archive/file SHA-256. Extract it into a temporary folder and open the exported entry point directly in the supported browser. Record render, preserved customization, interaction and asset or console failures, then retry with the browser offline if offline use is part of the announced workflow. Keep the existing HTTP and direct-file outcomes separate. Report a browser-policy block as such. Keep screenshots and logs free of founder data and credentials. Attach the redacted localhost and export results to [Draft PR #4](https://github.com/krstnkye/codelyuilibrary/pull/4).

## Release revision changes

Record the exact integrated or deployed candidate SHA before using these results. For a documentation-only or byte-identical application change, verify the Git diff and release inputs, retain applicable prior results, and verify the new SHA's CI and startup identity. When executable code, generated artifacts, dependencies or deployment configuration change, test impacted gates and shared dependencies on a clean checkout of the exact release SHA, with synthetic data. Rerun the maintained suites where the change affects shared behavior. Preserve the verified baseline and full history. Issue a final recommendation after the mandatory evidence is available.
