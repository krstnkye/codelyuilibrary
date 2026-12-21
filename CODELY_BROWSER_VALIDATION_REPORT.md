# Codely browser validation report

Date: 2026-12-13

## Environment

- Windows desktop test host
- Playwright `1.66.0`
- Google Chrome `159.0.8154.58`
- Microsoft Edge `159.0.4402.55`
- Site isolation: enabled through each browser's standard Playwright launch configuration
- Production browser flags required by Codely: none

## Investigation

The prior independent harness created its synthetic component-preview page as an unassigned `about:blank` document and immediately attached an opaque-origin sandboxed `srcdoc` iframe. Current Windows Chromium could terminate that browser process in `site_instance_impl` before assertions ran. Passing `--disable-site-isolation-trials` avoided the engine path, but was not accepted as equivalent security evidence and is no longer used.

The harness now navigates the synthetic parent page to the local authenticated Codely server before replacing its content, giving Chromium a normal HTTP SiteInstance. It then waits for the actual iframe body before inspecting motion or visibility. The child remains `sandbox="allow-scripts"` without `allow-same-origin`; no product sandbox, CSP, assertion or browser security setting was weakened.

## Results with standard security settings

| Browser / suite | Result |
|---|---|
| Chrome, Agent 03 adapted suite, run 1 | 21/21 passed |
| Chrome, Agent 03 adapted suite, run 2 | 21/21 passed |
| Edge, Agent 03 adapted suite | 21/21 passed |
| Chrome, maintained authenticated E2E | Passed with no console errors |

The suites cover normal animation progression, emulated reduced motion, component/AI Studio/Creator preview behavior, downloaded export parity, opaque-origin preview isolation, account isolation and Creator conflict recovery.

## Reproduction

```powershell
$env:CHROME_PATH = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
node qa/agent03/browser.cjs
npm run e2e
```

Use the Edge executable as `CHROME_PATH` for the secondary run. Do not add `--disable-site-isolation-trials`; it is neither an application dependency nor part of the accepted validation path.

## Remaining gate

Agent 03 must independently reproduce the published master commit. This local investigation verifies supported browsers on one Windows host; it is not a complete public browser/device matrix.
