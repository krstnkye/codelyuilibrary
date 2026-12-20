# Codex 03 independent acceptance handoff

Target contribution: `codex/beta-readiness-evidence`, based on `9cc93dc39f4a90b2b9398845d816ee56ddb7eea2`. Automated results supplied by Codex 02 are not independent acceptance.

## Required independent checks

```powershell
npm ci
npm test
npm run lint
npm run check
$env:CHROME_PATH = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
npm run e2e
npm run e2e:auth
npm run e2e:quality
node --test qa/agent03/contracts.cjs qa/agent03/http.cjs
node qa/agent03/browser.cjs
```

Repeat applicable browser checks with Edge. Separately classify Firefox, Safari and real mobile as passed, failed, blocked or untested; emulation must not be reported as real-device acceptance.

Priorities: modal focus/iframe Escape, format tabs, command menu, font selector at 390 px, account focus contrast, normal/reduced motion, the three repaired canonical IDs, 84-ID motion matrix, customization/export/ZIP parity, account isolation, offline/conflict recovery, and complete Discover -> Customize -> Save -> Reopen -> Export journey.

Report every intended assertion, including checks blocked after a prerequisite fails. Preserve the 937 warning inventory and all prior independent evidence.

Current independent-retest trigger: on base `9cc93dc`, `e2e:auth` prints 23 passes, then times out because the visible retry control is detached during activation; 10 subsequent assertions do not execute. After Codex 01 integrates the idempotent retry-control repair, rerun all 34 auth assertions at least twice and report any conditional omissions as blocked.
