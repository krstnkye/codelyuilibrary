# Independent beta infrastructure acceptance

## Decision

**Accepted for isolated, single-process infrastructure at `b5ad3e8aa39175e673e88fc6126be33a44b7a572`.** Hosted beta activation and URC-01 acceptance are separate gates. Controlled beta remains **NOT READY** and public production stays **HOLD**. No real invitations, founder data, live provider, feedback submission or deployment was used.

GitHub main and the clean Cloud main both matched the full SHA. The infrastructure implementation `fffb21b223c740ae093c410d2267df2f226fca25` is a Git ancestor. GitHub Actions [run 50635471899](https://github.com/krstnkye/codelyuilibrary/actions/runs/50635471899) passed Linux, Windows and Chromium on the exact SHA. Founder localhost and hosted TLS were outside the verified scope.

## Acceptance matrix delta

| Gate | Result at the exact main SHA | Independent evidence |
| --- | --- | --- |
| Integration and GitHub validation | PASS | Fetched branch SHA, validated ancestry and matched the completed GitHub Actions run. |
| Invitation-only access and closed public registration | PASS | Actual `serve.js` returned 404 on public registration and 401 for uninvited sign-in and anonymous projects. Signup was false and public client preview returned 404. |
| Invitation expiration and first password replacement | PASS | At the invitation deadline an unused code returned 401. A valid invitation session was refused access to projects until password replacement. The old code no longer signed in. |
| Server-enforced beta deadline | PASS | At the standard deadline an activated tester without an extension returned 403 while an extended tester retained access. At the last authorized deadline a previously active authenticated client received 410. The ended home page and inactive health response agreed. |
| Authorized tester extensions and restart | PASS | An extension applied through the isolated process configuration on restart. The tester retained the same identity and private password. The old in-memory session stopped working. Existing tests also cover out-of-bounds extension validation and claimed-profile preservation. |
| Tester administration and session revocation | PASS | Anonymous admin listing returned 401, and a signed-in tester received 403. A synthetic administrator could list, disable and enable a tester. Disable revoked the existing session. Enable did not restore that session. Maintained contracts cover reset and removed-invitation revocation. Commercial member creation remained closed. |
| Isolated storage and founder-data protection | PASS within fixture scope | Startup refused the founder-marked synthetic lookalike directory without creating accounts or other files. No real founder path was examined. The unrelated synthetic account store stayed byte-identical. |
| Credentials and environment | PASS within local scope | Config refused synthetic stand-ins for AI, database, payments and founder path settings, signup enabled, and an HTTP feedback URL. The public beta config contained only expected metadata, and demo AI stayed disconnected. Session cookies had HttpOnly and SameSite=Strict on loopback. Hosted Secure cookies require HTTPS acceptance. |
| Safe activation and deactivation | PASS for documented workflow | Test activation required the synthetic purpose marker and administrator. We stopped the disposable server, started a separate explicit ordinary store with beta disabled, signup closed and demo AI, and confirmed that beta and ordinary account files were untouched. This is an operational sequence, not evidence that toggling a flag is a data migration or a cleanup procedure. |
| Feedback configuration | PASS | Chromium showed the private-method fallback with no link when unconfigured. With synthetic HTTPS config it displayed the exact link with new-tab isolation. Ended HTML included the link. No external request or submission was made. The configured URL is public-facing and requires owner approval. |
| Sync compatibility | PASS in Cloud | Clean checkout SHA matched GitHub. The maintained workflow's isolated verify path was exercised with an inherited beta flag and disposable data-path sentinel. The workflow used its own temporary store and left the sentinel untouched. No preview was started on the Cloud-reserved port 8080. |
| Tester expiry wording | OPEN, P2 | At a tester's standard expiration while another extension keeps beta open, access is correctly denied with 403. The response tells the tester to renew a paid subscription. Use beta expiration and administrator contact language before sending invitations. Route the backend wording to Codex 01 and retest visible messaging with Codex 02. |
| Hosted activation and URC-01 | BLOCKED | No exact URC-01 implementation SHA was published at intake. Re-run the expanded matrix against the delivered revision. Hosted HTTPS, approved feedback/privacy handling and backup/restore remain separate operational checks. |

## Reproduce

- On a clean exact checkout with locked dependencies, run `node --test tests/beta.test.js`. All seven maintained contract tests passed locally.
- From the independent QA branch run `node qa/urc01/beta-runtime.cjs <checkout> <full-sha> <report.json>`. Provide Chromium through `CHROME_PATH` or Playwright installation. This runs the actual app server with ephemeral loopback listeners, generated credentials, synthetic account stores, and an isolated clock for expiration boundaries. It deletes its stores at completion. The [runtime evidence](evidence/beta-runtime-b5ad3e8-final.json) records seven independent scenario groups and the wording finding.
- Use `npm run verify` for repository validation plus its isolated HTTP health gate. Keep the beta/local mode distinction as defined in the [operations runbook](../../beta/BETA_OPERATIONS.md). To grant URC-01 acceptance, rerun these checks on the exact integrated SHA, alongside the [full URC-01 gate handoff](README.md).
