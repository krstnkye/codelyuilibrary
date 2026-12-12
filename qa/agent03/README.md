# Agent 03 independent acceptance gates

These are executable Node/Playwright tests using existing dependencies. They assert required behavior and intentionally fail on unresolved production gaps. They are not skipped, TODO-marked or assertions inverted to make broken behavior green. They live outside Node's automatic `*.test.js` discovery so the historical 99-case baseline stays independently measurable. A green `npm test` alone does not close this checkpoint.

From the repository root:

```sh
mkdir -p work/agent03
node --test qa/agent03/contracts.cjs qa/agent03/http.cjs
node qa/agent03/browser.cjs
```

The browser script starts an ephemeral localhost server, disables hosted AI, creates temporary synthetic Alice/Bob accounts, downloads and parses real ZIPs, and removes its temporary account database on exit. It records results in `work/agent03/`. It does not modify production data or deploy. HTTP tests adapt the supplied Batch 2 two-session test instead of inventing another framework. Contract tests use synthetic provider responses; cancellation tests distinguish signal forwarding from late-tool dispatch prevention.

Browser gates use the current actual controls. The explicit resource-selection gate expects an accessible resource/implementation selection control; none exists today. Once Agent 02 implements one, adapt its interaction to the agreed contract and make it drive generation. Until then the full hero journey is blocked even though later independent steps run against a demo result. Motion, customization, attribution, findings, isolation and downloaded source are tested separately so one failure does not hide the others.

Limitations: no hosted provider evaluation, full theme/mobile matrix, real interrupted-write account-switch browser case, external-network exfiltration probe, or independent React/Next build is claimed. The late save/account switch is a deterministic transport test; delayed GET/account switch also uses real Chromium sessions. Canonical compiler/Quality engines retain their existing fixture tests; the Creator UI integration gate is red. Do not equate these boundaries with verified exploitability.

Active-repository migration note: the HTTP suite currently passes 27/29. The remaining failures are late cancellation dispatch and empty claimed provenance. The browser harness has been copied unchanged for intent preservation, but its older Creator/AI Studio selectors do not yet map one-to-one to the active frontend; use `npm run e2e` as the current maintained browser baseline until those selectors are adapted by Agent 02.
