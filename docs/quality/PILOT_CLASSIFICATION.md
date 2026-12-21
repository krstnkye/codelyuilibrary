# Pilot classification (120-component sample)

Automated evidence only. This is not independent acceptance and does not count toward Codex 03's ledger, which stays frozen at 1,349 attempted and 837 untouched. Awaiting Codex 03 review.

## Runs
- **v1**: commit 70c0f90, 99 pass / 21 fail. Evidence in `work/quality/pilot-120-v1`.
- **v3**: run started at b2585c2 and was hard-killed after 8 components, which proved resume works. It resumed and finished, then everything was rerun at 62e2702/51dad9f with `--resume --rerun-failed`, so every earlier attempt stays in `results.jsonl` and in the contract report. Result: 97 pass / 23 fail. The contract report `component-quality-report-v1.json` has 0 schema and 0 semantic errors.
- Selection: `--sample 120` is a deterministic spread over the registry. Viewports are 320, 360, 390, 768, 1024 and 1440, plus the standalone export at 390 and 1440.

## Totals by class
- application-defect: 19
- manual-review: 2
- harness-defect: 4

All 21 failures from v1 are classified. v3 adds 4 components that fail only in the standalone export (SYS-01). The harness defects found in v1 have been fixed in the engine.

## Findings

| Component ID | Fingerprint | Check | v1 → v3 | Failing viewports | Measurement | Class | Cause |
|---|---|---|---|---|---|---|---|
| `boxed-countdown-to-date` | `64ac4c47b740c759` | no-h-overflow | fail → fail | 320, export-390 | 320px: scrollWidth 323 > 320 (div.cl-cdbox→323, div→323) | **application-defect** | 3px overflow at 320 in preview; also overflows the standalone export at 390 (relies on the preview's box-sizing reset) |
| `frosted-glass-plan-card` | `e445e717bcf80197` | no-h-overflow | fail → fail | 320, 360, export-390 | 320px: scrollWidth 350 > 320 (div.cl-glc-bg→350) | **application-defect** | Decorative background layer .cl-glc-bg extends to 350px at 320/360 and is not clipped, creating horizontal scroll |
| `morphing-blob-duo` | `da8b2efea4be805e` | no-h-overflow | fail → fail | 320 | 320px: scrollWidth 337 > 320 (i→337) | **application-defect** | Decorative blob <i> reaches 337px at 320 without overflow clipping |
| `big-text-ticker` | `2e402bc6468adbc1` | no-h-overflow | fail → fail | 320, 360, 390, 768, 1024, 1440 | 320px: scrollWidth 322 > 320 (div.cl-btt→322) | **application-defect** | 2px overflow at every width; ticker root needs overflow clipping |
| `printable-invoice` | `bdb27a37b5e91a53` | no-h-overflow | fail → fail | 320 | 320px: scrollWidth 334 > 320 (table→334, thead→334, tr→334) | **application-defect** | Invoice table is 334px at 320 with no responsive wrapper (print layout is unaffected) |
| `business-card-layout` | `a6d05479003da7b1` | no-h-overflow | fail → fail | 320, 360, 390 | 320px: scrollWidth 448 > 320 (div.cl-bizcard→448, div.cl-bizcard-back→448, div.cl-bizcard-logo→361) | **application-defect** | Two fixed 280px cards side by side: 448px at 320, 118px over at 390. Candidate repair on claude/phase11-candidate-repairs |
| `quick-product-preview` | `174ec0fe96996cfb` | no-h-overflow | fail → fail | 320 | 320px: scrollWidth 328 > 320 (div.cl-quickview→328) | **application-defect** | .cl-quickview is 328px at 320 |
| `glass-navigation-pill` | `047492186d94c2a5` | no-h-overflow | fail → fail | 320 | 320px: scrollWidth 332 > 320 (nav.cl-glassnav→332, a.cl-glassnav-link→325) | **application-defect** | Nav pill 332px at 320; links do not wrap or scroll |
| `email-subscription-footer` | `48377508d8de0108` | no-h-overflow | fail → fail | 320, 360 | 320px: scrollWidth 343 > 320 (footer.cl-footsub→343) | **application-defect** | Footer 343px at 320, 360 also overflows |
| `gradient-headline-hero` | `c5c5d5c6e5e5ec2e` | no-h-overflow | fail → fail | 320 | 320px: scrollWidth 324 > 320 (div.cl-gradhero→324) | **application-defect** | Hero 324px at 320 |
| `fading-quote-carousel` | `a292cf6418505fcb` | no-h-overflow | pass → fail | export-390 | standalone export 390px: scrollWidth 444 > 390 (section.cl-tsl→444, div.cl-tsl-track→413, blockquote.on→413) | **application-defect** | Standalone export only (444px at 390): relies on the preview sandbox's global *{box-sizing:border-box}, which the export does not ship. Systemic pattern SYS-01 |
| `vertical-timeline` | `592ec978896f71da` | no-h-overflow | pass → fail | export-390 | standalone export 390px: scrollWidth 412 > 390 (ol.cl-vtl→412, li→412, h4→412) | **application-defect** | Standalone export only (412px at 390); SYS-01 |
| `sign-in-card` | `310c509ec7225f78` | no-h-overflow | pass → fail | export-390 | standalone export 390px: scrollWidth 440 > 390 (form.cl9-signin→440, h2→411, p.cl9-signin-sub→411) | **application-defect** | Standalone export only: width:min(380px,100%) + 28px padding is content-box in the export (438px), border-box in the preview (342px); SYS-01 |
| `empty-inbox-state` | `a4b58408092bee0d` | no-h-overflow | pass → fail | export-390 | standalone export 390px: scrollWidth 440 > 390 (section.cl9-empty→440, p→411) | **application-defect** | Standalone export only (440px at 390); SYS-01 |
| `click-to-open-modal` | `9aaa401ca2dbd1d4` | contrast | fail → fail |  | button.cl-modal-open "Open Offer" 1.3:1 | **application-defect** | White 'Open Offer' label on lime button, 1.3:1 (screenshot confirmed) |
| `centered-simple-footer` | `d5d05bbc00b6c0c4` | contrast | fail → fail |  | small "© 2026 YourBrand. All rights reserved." 2.37:1 | **application-defect** | Copyright small text 2.37:1 |
| `inline-date-picker` | `f79ba7c10de3112f` | contrast | fail → fail |  | button "10" 1.89:1 | **manual-review** | Day '10' at 1.89:1 may be an out-of-month or disabled day; WCAG 1.4.3 exempts inactive components. Needs a person to confirm intent |
| `logo-marquee` | `b33c37516860bb65` | contrast | fail → fail |  | div.logo "React" 2.63:1 | **manual-review** | Text 'React' at 2.63:1 is a logotype placeholder; logotypes are exempt from 1.4.3 but placeholder text may be read as content |
| `css-masonry-columns` | `dd5e6ebf6f78dd81` | zip-parity | fail → fail |  | customized: customized value #3D8BFF (accent) not found in the html export files | **harness-defect** | Accent exists only as rgba(185,243,107,a); the swap writes rgba(61,139,255,a) but the engine searched for '#3D8BFF'. Engine fixed to accept rgb() forms |
| `animated-topography-lines` | `bfe62cdd1655a38f` | zip-parity | fail → fail |  | customized: customized value #3D8BFF (accent) not found in the html export files | **harness-defect** | Same as css-masonry-columns (rgba-only accent) |
| `mini-sparkline-stat` | `32bceb7dff68e5e6` | zip-parity | fail → pass |  | customized value #3D8BFF (accent) not found in html/style.css | **harness-defect** | v1 only searched style.css; accent lives in HTML/JS. Fixed before v3 (passes) |
| `stacked-bar-chart` | `277766dea87cd0bf` | zip-parity | fail → pass |  | customized value #3D8BFF (accent) not found in html/style.css | **harness-defect** | As mini-sparkline-stat; passes in v3 |
| `typewriter-text-effect` | `7da4106531a657ff` | controls | fail → fail |  | anim-delay (0→3) has no effect on the code | **application-defect** | Recipe has no main selector (s); CodelyCustomize still offers anim-delay/anim-play, which cannot apply. Shared-subsystem defect: owner Codex 02 (core/customize.js), recipe owner Codex 03. SYS-03 |
| `floating-orbs-animation` | `98ea6e239f74db8d` | controls | fail → fail |  | anim-delay (0→3) has no effect on the code | **application-defect** | As typewriter-text-effect (no selector; motion controls do nothing). SYS-03 |
| `notification-settings-row` | `874545386d03151c` | accessible-names | fail → fail |  | 1 unnamed: checkbox | **application-defect** | Toggle checkbox has no accessible name (AX tree) |

## Systemic patterns
- **SYS-01: preview/export parity.** The preview sandbox injects `*{box-sizing:border-box;margin:0}`. Components whose padded widths depend on that reset fit in the preview, but their standalone exports overflow at 390px (sign-in-card goes from 342px to 438px). There are two possible fixes: per-recipe `box-sizing:border-box` (recipe owner Codex 03), or adding the reset to exported `style.css` (export owner Codex 02). This needs an owner decision because the second option changes every export.
- **SYS-02: narrow-viewport overflow at 320/360.** Most of these are decorative layers that aren't clipped or fixed-width rows. They are per-recipe repairs.
- **SYS-03: motion controls without a selector.** `CodelyCustomize` offers anim-delay and anim-play for recipes without `s`, and those controls cannot apply. Owner: Codex 02 (`core/customize.js`). Either hide the controls when there is no selector, or add selectors to the recipes.
- **Cross-system ID mismatch.** For 3 components, the app's `rid()` keeps a leading dash: `-as-featured-in-strip`, `-sound-on-vsl-banner`, `-or-text-divider`. The registry slug does not. Owner: Codex 02. IDs were not changed.

## Reproduce
```
node tools/quality/engine.js --ids <id> --workers 1 --out work/quality/repro-<id>
```
Each record in `results.jsonl` carries its exact `reproduce` command. Screenshots are under `work/quality/pilot-120-v3/evidence/<id>/`.
