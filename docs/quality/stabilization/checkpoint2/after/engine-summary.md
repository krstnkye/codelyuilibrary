# Automated quality run

Source revision `ede92214082d18b9e7ef2265cffc3bca43ab0fc3` (claude/phase11-stabilization), recipes have uncommitted changes. Generated 2026-12-17T14:21:37.305Z.

**Automated-only evidence.** These results do not accept or certify any component and do not count toward the independent QA ledger.

Components: 10 completed of 10 selected (inventory 2186). Overall: 8 pass, 2 with at least one failing check, 0 skipped, 0 untested.

| # | Check | Pass | Fail | Skipped | Untested |
|---|---|---|---|---|---|
| 1 | Component ID uniqueness and consistency (`id-unique`) | 10 | 0 | 0 | 0 |
| 2 | Preview renders without load failure (`preview-render`) | 10 | 0 | 0 | 0 |
| 3 | Preview is not zero-width or zero-height (`nonzero-size`) | 10 | 0 | 0 | 0 |
| 4 | No horizontal overflow (`no-h-overflow`) | 10 | 0 | 0 | 0 |
| 5 | CSS present, balanced and fully parsed (`css-valid`) | 10 | 0 | 0 | 0 |
| 6 | No JavaScript runtime or console errors (`js-runtime`) | 10 | 0 | 0 | 0 |
| 7 | HTML structure is valid (`html-valid`) | 10 | 0 | 0 | 0 |
| 8 | Interactive elements have accessible names (`accessible-names`) | 10 | 0 | 0 | 0 |
| 9 | No obvious contrast violations (`contrast`) | 6 | 1 | 3 | 0 |
| 10 | Motion stops under prefers-reduced-motion (`reduced-motion`) | 2 | 0 | 8 | 0 |
| 11 | Copied code equals the code shown (`clipboard`) | 10 | 0 | 0 | 0 |
| 12 | Standalone HTML export works outside Codely (`standalone-export`) | 10 | 0 | 0 | 0 |
| 13 | Customized CSS in the ZIP matches the customization (`zip-parity`) | 10 | 0 | 0 | 0 |
| 14 | No missing asset references (`asset-refs`) | 10 | 0 | 0 | 0 |
| 15 | Every customization control changes the output (`controls`) | 9 | 1 | 0 | 0 |
| 16 | Component fingerprint unchanged since baseline (`fingerprint`) | 0 | 0 | 10 | 0 |

## Failures

### inline-date-picker (calendar)

- **contrast**: button "10" 1.89:1; button "11" 1.89:1; button "12" 1.89:1; button "13" 1.89:1; button "14" 1.89:1
- evidence: evidence/inline-date-picker/preview-1024.png
- reproduce: `node tools/quality/engine.js --ids inline-date-picker --viewports 320,360,390,768,1024,1440`

### floating-orbs-animation (decor)

- **controls**: anim-delay (0→3) has no effect on the code; anim-play (running→paused) has no effect on the code
- reproduce: `node tools/quality/engine.js --ids floating-orbs-animation --viewports 320,360,390,768,1024,1440`

