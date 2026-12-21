# Automated quality run

Source revision `d9b59e2195649b9cc027289cb2eb7336ae009466` (HEAD). Generated 2026-12-21T08:27:11.638Z.

**Automated-only evidence.** These results do not accept or certify any component and do not count toward the independent QA ledger.

Components: 12 completed of 12 selected (inventory 2186). Overall: 5 pass, 7 with at least one failing check, 0 skipped, 0 untested.

| # | Check | Pass | Fail | Skipped | Untested |
|---|---|---|---|---|---|
| 1 | Component ID uniqueness and consistency (`id-unique`) | 12 | 0 | 0 | 0 |
| 2 | Preview renders without load failure (`preview-render`) | 12 | 0 | 0 | 0 |
| 3 | Preview is not zero-width or zero-height (`nonzero-size`) | 11 | 1 | 0 | 0 |
| 4 | No horizontal overflow (`no-h-overflow`) | 8 | 4 | 0 | 0 |
| 5 | CSS present, balanced and fully parsed (`css-valid`) | 12 | 0 | 0 | 0 |
| 6 | No JavaScript runtime or console errors (`js-runtime`) | 12 | 0 | 0 | 0 |
| 7 | HTML structure is valid (`html-valid`) | 12 | 0 | 0 | 0 |
| 8 | Interactive elements have accessible names (`accessible-names`) | 12 | 0 | 0 | 0 |
| 9 | No obvious contrast violations (`contrast`) | 7 | 2 | 3 | 0 |
| 10 | Motion stops under prefers-reduced-motion (`reduced-motion`) | 1 | 0 | 11 | 0 |
| 11 | Copied code equals the code shown (`clipboard`) | 12 | 0 | 0 | 0 |
| 12 | Standalone HTML export works outside Codely (`standalone-export`) | 0 | 0 | 12 | 0 |
| 13 | Customized CSS in the ZIP matches the customization (`zip-parity`) | 12 | 0 | 0 | 0 |
| 14 | No missing asset references (`asset-refs`) | 12 | 0 | 0 | 0 |
| 15 | Every customization control changes the output (`controls`) | 11 | 0 | 1 | 0 |
| 16 | Component fingerprint unchanged since baseline (`fingerprint`) | 0 | 0 | 12 | 0 |

## Failures

### frosted-glass-plan-card (glass)

- **no-h-overflow**: 320px: scrollWidth 350 > 320 (div.cl-glc-bg→350); 360px: scrollWidth 370 > 360 (div.cl-glc-bg→370)
- evidence: evidence/frosted-glass-plan-card/preview-320.png, evidence/frosted-glass-plan-card/preview-360.png
- reproduce: `node tools/quality/engine.js --ids frosted-glass-plan-card --viewports 320,360,390,768,1024,1440`

### inline-date-picker (calendar)

- **contrast**: button "10" 1.89:1; button "11" 1.89:1; button "12" 1.89:1; button "13" 1.89:1; button "14" 1.89:1
- evidence: evidence/inline-date-picker/preview-1024.png
- reproduce: `node tools/quality/engine.js --ids inline-date-picker --viewports 320,360,390,768,1024,1440`

### metric-dashboard-row (tables)

- **no-h-overflow**: 320px: scrollWidth 332 > 320 (span.ch.down→332)
- evidence: evidence/metric-dashboard-row/preview-320.png
- reproduce: `node tools/quality/engine.js --ids metric-dashboard-row --viewports 320,360,390,768,1024,1440`

### definition-tooltip (tooltips)

- **no-h-overflow**: 320px: scrollWidth 357 > 320 (span#df-1→357)
- evidence: evidence/definition-tooltip/preview-320.png
- reproduce: `node tools/quality/engine.js --ids definition-tooltip --viewports 320,360,390,768,1024,1440`

### dot-grid-pattern-background (backgrounds)

- **nonzero-size**: 320px: nothing visible (root {"el":"div.cl-dotbg","w":0,"h":200}); 360px: nothing visible (root {"el":"div.cl-dotbg","w":0,"h":200}); 390px: nothing visible (root {"el":"div.cl-dotbg","w":0,"h":200}); 768px: nothing visible (root {"el":"div.cl-dotbg","w":0,"h":200}); 1024px: nothing visible (root {"el":"div.cl-dotbg","w":0,"h":200}); 1440px: nothing visible (root {"el":"div.cl-dotbg","w":0,"h":200})
- evidence: evidence/dot-grid-pattern-background/preview-320.png, evidence/dot-grid-pattern-background/preview-360.png, evidence/dot-grid-pattern-background/preview-390.png, evidence/dot-grid-pattern-background/preview-768.png, evidence/dot-grid-pattern-background/preview-1024.png, evidence/dot-grid-pattern-background/preview-1440.png
- reproduce: `node tools/quality/engine.js --ids dot-grid-pattern-background --viewports 320,360,390,768,1024,1440`

### six-digit-verification-entry (auth)

- **no-h-overflow**: 320px: scrollWidth 350 > 320 (div.cl-2fa→350); 360px: scrollWidth 370 > 360 (div.cl-2fa→370)
- evidence: evidence/six-digit-verification-entry/preview-320.png, evidence/six-digit-verification-entry/preview-360.png
- reproduce: `node tools/quality/engine.js --ids six-digit-verification-entry --viewports 320,360,390,768,1024,1440`

### social-share-row (social)

- **contrast**: button.cl-sharerow-btn "𝕏" 2.83:1
- evidence: evidence/social-share-row/preview-1024.png
- reproduce: `node tools/quality/engine.js --ids social-share-row --viewports 320,360,390,768,1024,1440`
