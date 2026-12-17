# Automated quality run

Source revision `c6e493a66c857ec679c41f4ba17645dc190a288d` (HEAD), recipes have uncommitted changes. Generated 2026-12-17T05:57:00.787Z.

**Automated-only evidence.** These results do not accept or certify any component and do not count toward the independent QA ledger.

Components: 24 completed of 24 selected (inventory 2186). Overall: 23 pass, 1 with at least one failing check, 0 skipped, 0 untested.

| # | Check | Pass | Fail | Skipped | Untested |
|---|---|---|---|---|---|
| 1 | Component ID uniqueness and consistency (`id-unique`) | 24 | 0 | 0 | 0 |
| 2 | Preview renders without load failure (`preview-render`) | 24 | 0 | 0 | 0 |
| 3 | Preview is not zero-width or zero-height (`nonzero-size`) | 24 | 0 | 0 | 0 |
| 4 | No horizontal overflow (`no-h-overflow`) | 24 | 0 | 0 | 0 |
| 5 | CSS present, balanced and fully parsed (`css-valid`) | 24 | 0 | 0 | 0 |
| 6 | No JavaScript runtime or console errors (`js-runtime`) | 24 | 0 | 0 | 0 |
| 7 | HTML structure is valid (`html-valid`) | 24 | 0 | 0 | 0 |
| 8 | Interactive elements have accessible names (`accessible-names`) | 23 | 1 | 0 | 0 |
| 9 | No obvious contrast violations (`contrast`) | 16 | 0 | 8 | 0 |
| 10 | Motion stops under prefers-reduced-motion (`reduced-motion`) | 2 | 0 | 22 | 0 |
| 11 | Copied code equals the code shown (`clipboard`) | 24 | 0 | 0 | 0 |
| 12 | Standalone HTML export works outside Codely (`standalone-export`) | 24 | 0 | 0 | 0 |
| 13 | Customized CSS in the ZIP matches the customization (`zip-parity`) | 24 | 0 | 0 | 0 |
| 14 | No missing asset references (`asset-refs`) | 24 | 0 | 0 | 0 |
| 15 | Every customization control changes the output (`controls`) | 24 | 0 | 0 | 0 |
| 16 | Component fingerprint unchanged since baseline (`fingerprint`) | 0 | 0 | 24 | 0 |

## Failures

### searchable-dropdown (navigation)

- **accessible-names**: 1 unnamed: listbox
- reproduce: `node tools/quality/engine.js --ids searchable-dropdown --viewports 320,360,390,768,1024,1440`

