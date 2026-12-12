# Agent 03 independent acceptance gates

These are executable Node/Playwright tests using existing dependencies. They assert required behavior and intentionally fail on unresolved production gaps. They are not skipped, TODO-marked or assertions inverted to make broken behavior green. They live outside Node's automatic `*.test.js` discovery so the historical 99-case baseline stays independently measurable. A green `npm test` alone does not close this checkpoint.

From the repository root:

```sh
mkdir -p work/agent03
node --test qa/agent03/contracts.cjs qa/agent03/http.cjs
node qa/agent03/browser.cjs
```

The browser script starts an ephemeral localhost server, disables hosted AI, creates temporary synthetic Alice/Bob accounts, downloads and parses real ZIPs, and removes its temporary account database on exit. It records results in `work/agent03/`. It does not modify production data or deploy. HTTP tests adapt the supplied Batch 2 two-session test instead of inventing another framework. Contract tests use synthetic provider responses; cancellation tests distinguish signal forwarding from late-tool dispatch prevention.

Browser gates use the current actual controls. Each intended requirement is recorded as passed, failed or blocked, so a failed setup cannot silently remove dependent checks from the totals. The AI Studio journey selects an approved compatible resource, verifies motion and provenance, applies a real customization, inspects both preview sandboxes and compares the downloaded source with the preview. Creator gates use isolated synthetic accounts and preserve local drafts while exercising account uploads, conflicts, retrieval, switching and ZIP inspection.

Limitations: no hosted provider evaluation, full theme/mobile matrix, real interrupted-write account-switch browser case, external-network exfiltration probe, or independent React/Next build is claimed. The late save/account switch is a deterministic transport test; delayed GET/account switch also uses real Chromium sessions. Creator now exposes the canonical compiler and measured Quality review; framework adapters beyond the verified standalone HTML export remain unavailable. Do not equate these boundaries with verified exploitability.

On Windows, use the Playwright-managed Chromium installed by this repository; do not copy Linux-specific executable paths. Results are written to `work/agent03/` and are intentionally excluded from Git.
