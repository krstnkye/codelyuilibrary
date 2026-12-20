# Codely cross-browser compatibility

Evidence checkpoint: `9cc93dc39f4a90b2b9398845d816ee56ddb7eea2`. Production remains HOLD.

| Environment | Evidence | Status | Limitation |
|---|---|---|---|
| Windows Chrome | Maintained authenticated E2E and prior adapted suite | Supported engineering target | Exact-candidate independent rerun required |
| Windows Edge | Prior 21/21 adapted suite in `CODELY_BROWSER_VALIDATION_REPORT.md` | Supported engineering target | Historical evidence; rerun current SHA |
| Firefox desktop | No current exact-candidate run | UNTESTED | Do not claim support yet |
| Safari macOS/iOS | No current run | UNTESTED | Requires real Apple browser/device evidence |
| Android Chrome | Responsive emulation only | UNTESTED ON DEVICE | Emulation is not device acceptance |
| iOS Safari | Responsive emulation only | UNTESTED ON DEVICE | Requires touch, viewport and keyboard checks |

Required viewport matrix: 390, 768, 1024, 1280, 1440 and 1920 px; 100%, 125% and 150% zoom where supported; dark, midnight and light themes; normal and reduced motion. Validate navigation, authentication, component preview, customization, clipboard/download, dialogs, Creator export and account state.

Reproduce the supported Windows runs:

```powershell
$env:CHROME_PATH = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
npm run e2e
node qa/agent03/browser.cjs
$env:CHROME_PATH = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
node qa/agent03/browser.cjs
```

The preview must remain `sandbox="allow-scripts"` without `allow-same-origin`. Browser flags that disable site isolation are not accepted evidence.
