# Codely accessibility acceptance matrix

Checkpoint under review: `9cc93dc39f4a90b2b9398845d816ee56ddb7eea2` (`codex/unified-rehearsal-next`).  Prepared on branch `codex/beta-readiness-evidence`.  Release state: **HOLD**.

Automated and browser-emulated evidence is engineering evidence only. It is not a WCAG conformance claim and does not replace screen-reader, zoom, device or founder acceptance.

## Workstream 1 disposition

| ID | Requirement | Current disposition | Source / raw evidence | Independent acceptance still required |
|---|---|---|---|---|
| A11Y-001 | Unique component IDs and valid registry | PASS (automated) | `tests/registry.test.js`; `npm run check`; 2,186 IDs / 57 categories | Codex 03 reruns on the integration SHA |
| A11Y-002 | Preview sandbox remains opaque and isolated | PASS (automated/browser) | `core/sandbox.js`, `tests/e2e.js`, `CODELY_BROWSER_VALIDATION_REPORT.md` | Cross-browser rerun on exact candidate; security review |
| A11Y-003 | Enlarged preview initial focus, containment, Escape and restoration | PASS (maintained browser evidence) | `platform/shell.js`; `tests/e2e.js`; repair source `55c31468cdfce0275c0b3a767e9976b1413fcfd4` represented in rehearsal | Codex 03 repeats 390 px and 1440 px, including Escape from iframe |
| A11Y-004 | Code/file format tabs expose tab-panel relationships and keyboard operation | PASS (automated/browser) | `platform/library.js`; `tests/e2e.js`; repair source `22b9164e21d2233df745a1236f295b37fe24a3a0` | Independent clipboard/download/ZIP parity rerun |
| A11Y-005 | Command menu clears stale `aria-activedescendant` | PASS (browser evidence) | `platform/shell.js`; repair source `cd9f20f9c28ef1e3d5d1c5f30fcd19d25ee9dc8d` | Empty results, rapid updates and focus restoration rerun |
| A11Y-006 | Font listbox has name, trigger context and mobile keyboard support | PASS (browser evidence) | `core/fonts.js`, `platform/workspace.js`; repair source `9fa0da897e2064e0715f5a23762791dbdeeb57ed` | Screen-reader output and real mobile browser remain untested |
| A11Y-007 | Account-menu keyboard focus is visibly distinguishable | PASS (measured harness) | `platform.css`; dark 11.04:1, midnight 14.02:1, light 17.97:1 in `docs/quality/stabilization/checkpoint3/ACCESSIBILITY_REPAIR_MANIFEST.md` | Independent visual check at browser zoom and Windows high contrast |
| A11Y-008 | Reduced-motion preference suppresses non-essential motion without hiding content | PASS for maintained shared paths | `core/customize.js`, authentication CSS, recipe fallbacks, `tests/customize-defaults.test.js` | Representative real-browser and assistive-tech review; four JS-only timer controls remain unsupported by contract |
| A11Y-009 | Sign-in loading state remains understandable with reduced motion | PASS (source/browser regression) | `auth/` styles and maintained browser suite; text status remains while spinner becomes static | Codex 03 repeats with emulated reduced motion |
| A11Y-010 | Component-level accessible-name/label/heading checks | PARTIAL | `core/a11y.js`, `tools/quality/engine.js`; repository check has zero errors | Four historical audit-limitation cases and representative screen-reader output require manual verification |
| A11Y-011 | 200% zoom/reflow and pointer targets | NOT ACCEPTED | No complete exact-candidate evidence | Manual review across the six supported widths and three themes |
| A11Y-012 | Screen-reader announcements and reading order | UNTESTED | No actual NVDA/JAWS/VoiceOver run is recorded | Codex 03 or qualified human tester must run AT acceptance |

## Reproduction

```powershell
git checkout --detach 9cc93dc39f4a90b2b9398845d816ee56ddb7eea2
npm ci
npm test
npm run lint
npm run check
$env:CHROME_PATH = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
npm run e2e
npm run e2e:quality
```

Use Edge by changing `CHROME_PATH`; do not add site-isolation-disabling flags. Record OS, browser build, viewport, zoom, theme, motion preference and any assistive technology. Raw historical evidence is under `docs/quality/stabilization/`, `CODELY_ACCESSIBILITY_ACCEPTANCE.md`, `CODELY_BROWSER_VALIDATION_REPORT.md` and `CODELY_COMPONENT_DEFECT_REGISTER.md`.

## Acceptance rule

Workstream 1 is **engineering-complete but independently unaccepted**. Production remains HOLD until A11Y-010 through A11Y-012 receive explicit dispositions and Codex 03 validates the integrated commit.
