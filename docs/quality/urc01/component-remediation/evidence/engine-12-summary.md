# Automated quality run

Source revision `fd218a95a05fb20946545964bfc59623906977fe` (claude/claude02-component-quality-remediation). Generated 2026-12-21T09:01:46.934Z.

**Automated-only evidence.** These results do not accept or certify any component and do not count toward the independent QA ledger.

Components: 12 completed of 12 selected (inventory 2186). Overall: 11 pass, 1 with at least one failing check, 0 skipped, 0 untested.

| # | Check | Pass | Fail | Skipped | Untested |
|---|---|---|---|---|---|
| 1 | Component ID uniqueness and consistency (`id-unique`) | 12 | 0 | 0 | 0 |
| 2 | Preview renders without load failure (`preview-render`) | 12 | 0 | 0 | 0 |
| 3 | Preview is not zero-width or zero-height (`nonzero-size`) | 12 | 0 | 0 | 0 |
| 4 | No horizontal overflow (`no-h-overflow`) | 12 | 0 | 0 | 0 |
| 5 | CSS present, balanced and fully parsed (`css-valid`) | 12 | 0 | 0 | 0 |
| 6 | No JavaScript runtime or console errors (`js-runtime`) | 12 | 0 | 0 | 0 |
| 7 | HTML structure is valid (`html-valid`) | 12 | 0 | 0 | 0 |
| 8 | Interactive elements have accessible names (`accessible-names`) | 12 | 0 | 0 | 0 |
| 9 | No obvious contrast violations (`contrast`) | 8 | 1 | 3 | 0 |
| 10 | Motion stops under prefers-reduced-motion (`reduced-motion`) | 1 | 0 | 11 | 0 |
| 11 | Copied code equals the code shown (`clipboard`) | 12 | 0 | 0 | 0 |
| 12 | Standalone HTML export works outside Codely (`standalone-export`) | 12 | 0 | 0 | 0 |
| 13 | Customized CSS in the ZIP matches the customization (`zip-parity`) | 12 | 0 | 0 | 0 |
| 14 | No missing asset references (`asset-refs`) | 12 | 0 | 0 | 0 |
| 15 | Every customization control changes the output (`controls`) | 12 | 0 | 0 | 0 |
| 16 | Component fingerprint unchanged since baseline (`fingerprint`) | 0 | 0 | 12 | 0 |

## Failures

### inline-date-picker (calendar)

- **contrast**: button "10" 1.89:1; button "11" 1.89:1; button "12" 1.89:1; button "13" 1.89:1; button "14" 1.89:1
- evidence: evidence/inline-date-picker/preview-1024.png
- reproduce: `node tools/quality/engine.js --ids inline-date-picker --viewports 320,360,390,768,1024,1440`

