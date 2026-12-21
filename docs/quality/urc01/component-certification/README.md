# Codely component quality certification

See the [57-category and risk-batch expansion](EXPANSION.md) for the latest independent component evidence.

## Baseline and results

Tested `d9b59e2195649b9cc027289cb2eb7336ae009466` in a clean checkout with synthetic accounts. Public production remains **HOLD**. The [beta decision gates](../CONTROLLED_BETA_GATES.md) govern launch independently of certification.

- **2,186 registered IDs, 57 categories, 53 recipe files, zero factory errors.** The canonical [quality register](evidence/d9b59e2/quality-register.json) records category, recipe location, fingerprint, source checks, warning classifications, and compatible browser evidence for each ID. All 606 JS-bearing recipes parsed in the source check. Dependency arrays and framework labels are declarations. No platform build is implied.
- **937 warnings across 937 IDs.** All are missing selector metadata. In 926 cases the component already exposes source-detected controls and one root candidate was inferred. Five have a candidate and zero current controls in the source analysis. Six lack an unambiguous inferred root. Severity is based on the review implication. The register gives a per-ID recipe reference, candidate and existing/scoped controls, plus remediation, owner and impact rules by classification. The heuristic chooses candidates for review. Owners must confirm intended controls and never bulk-write inferred selectors.
- **12-component automated browser pilot across 12 categories and six widths.** Five passed all selected checks and seven had flags. All 12 rendered a preview document and passed clipboard and ZIP parity in the selected checks. Dot Grid rendered an empty preview area despite a loaded document. The Phase 11 report passed both schema and semantic validation. The [finding register](evidence/d9b59e2/findings.json) distinguishes rechecked user-facing findings, an inactive-control contrast heuristic and open verification.
- **Six real UI ZIP downloads rendered standalone over HTTP at 390 and 1440px.** Every archive passed CRC and provided a setup README. Four supported accent overrides retained the selected value in HTML/CSS. The single sampled Tailwind ZIP with a supported accent also retained it. React, TSX, Next and Systeme artifacts were present in the ZIPs. Their respective toolchains were outside this run. The prior direct-file check remains blocked by managed Chromium policy.
- **Zero fully certified IDs.** This batch establishes source-wide classification and a smaller body of reproducible runtime evidence. It does not replace the historical independent QA ledger.

## Evidence and certification states

| State | Evidence required |
| --- | --- |
| Registered | Source, generated metadata and category agree and the recipe is loaded by the app. |
| Preview verified | The applicable gallery, detail or enlarged surface shows visible content where intended. Record the exact surface, iframe width, theme, sandbox and console state. Empty decorative previews require human intent review. |
| Functionality verified | Applicable pointer and keyboard flows work with meaningful state changes, including reset, reopen and cleanup where supported. |
| Customization verified | A real control changes the intended property in the preview, persists where supported and matches the resulting code. Unsupported controls must have a recorded reason. |
| Export verified | The actual UI copy/download matches expected HTML, CSS or JS and the selected customization. Render the extracted standalone bundle over HTTP. For supported formats and profiles, test Tailwind with the intended runtime/config and build React, TSX or Next in a pinned isolated host. Verify Systeme paste instructions with an authorized test surface when available. Document missing external dependencies and the limits of direct-file rendering. |
| Accessibility reviewed | Record actual keyboard order, visible focus, accessible names, state and announcements, contrast, reduced motion and applicable assistive technology. Separate observations from heuristic flags and record unavailable AT. |
| Fully certified within scope | Every applicable required status above has passing evidence for the named revision, fingerprint, viewport/theme/browser profile and surfaces. The evidence includes manual review, a disposition for every blocker, and independent sign-off. |
| Known limitations / Requires remediation | Record ID, exact revision, scope, reproduction, impact and owner. An untested, unsupported, skipped or blocked observation cannot improve certification status. |

The machine register emits `registered` and `automated-evidence-only` from source and engine evidence. A matching revision, recipe fingerprint and category are required before evidence joins. The status stays below manual certification. Use the [Phase 11 reporting contract](../../../../qa/agent03/component-quality-report-v1.schema.json) for native engine runs. Keep the canonical register developer-only. Linked JSON, summaries and screenshots cover triage without a new dashboard or public badges.

Verify the [evidence checksum manifest](evidence/d9b59e2/SHA256SUMS) before comparing reports.

## Reproduce and expand

Use Node 22+, locked candidate dependencies, a clean isolated checkout with no local `.env`, and Playwright Chromium. Explicitly set the full candidate SHA. Use a short temporary path and evidence folders outside the tested checkout. Initial runs use one worker. Never run against the founder device or external service unless specifically authorized for that environment.

```bash
qa=$PWD
candidate=/absolute/path/to/isolated-candidate
sha=d9b59e2195649b9cc027289cb2eb7336ae009466
evidence=/absolute/path/to/fresh-evidence
ids=soft-bounce-button,highlighted-pricing-card,inline-date-picker,social-share-row,collapsible-print-preview,image-carousel-slide,definition-tooltip,dot-grid-pattern-background,six-digit-verification-entry,user-menu-dropdown,metric-dashboard-row,frosted-glass-plan-card
checks=id-unique,preview-render,nonzero-size,no-h-overflow,css-valid,js-runtime,html-valid,accessible-names,contrast,reduced-motion,clipboard,zip-parity,asset-refs,controls
mkdir -p "$evidence"
(
  cd "$candidate"
  test "$(git rev-parse HEAD)" = "$sha"
  test -z "$(git status --porcelain)"
  test ! -f .env
  npm ci --ignore-scripts
  CODELY_BETA=0 CODELY_AI_PROVIDER=none CODELY_DATA_ENVIRONMENT=synthetic \
    node tools/quality/engine.js --ids "$ids" --checks "$checks" --workers 1 --out "$evidence/engine"
)
sample=highlighted-pricing-card,inline-date-picker,definition-tooltip,soft-bounce-button,social-share-row,dot-grid-pattern-background
node "$qa/qa/urc01/component-browser-sample.cjs" "$candidate" "$sha" "$evidence/http" "$sample"
node "$qa/qa/urc01/component-browser-sample.cjs" "$candidate" "$sha" "$evidence/creative" - --creative
node "$qa/qa/urc01/component-certification.cjs" "$candidate" "$sha" "$evidence/quality-register.json" \
  "$evidence/engine/report.json" - "$evidence/http/http-browser-sample.json"
```

Set `CHROME_PATH` for a system browser or install the Playwright Chromium matching the candidate lockfile. Use `--batch`, `--category`, `--ids`, `--resume` and `--rerun-failed` on the maintained engine. Use a new run directory for a new revision. No historical result is overwritten. The register accepts a prior register in place of the dash to list changed, added and removed IDs and flag shared-runtime changes. An unchanged fingerprint alone cannot carry a browser result across revisions. Review shared entry points, CSS, export/runtime files and external dependencies against the actual Git diff. A shared export or preview change requires the dependency-scoped matrix even for untouched recipes.

The certification parser and evidence guard tests run through the existing `node --test` in `npm run verify`. Existing CI/browser requirements remain active. Run static registration on release candidates. Use bounded browser batches for changed resources and a diverse control sample for each affected shared surface, including warning/no-warning cases, JS/CSS, representative categories and complexity. Schedule comprehensive batches for release risk or meaningful shared dependency changes. No inventory-wide browser rerun is required for a documentation-only change.

## Visual and performance review

Visual review pairs 390px Light and Midnight with 1440px Dark for real detail previews. Capture screenshots, actual iframe content width, focus-state interaction where applicable, contrast and reduced-motion behavior. The separate browser pilot records 320, 360, 390, 768, 1024, and 1440px isolated profiles. Review broken layout, clipping, inaccessible controls, hidden states and broken interactions as reproducible findings. Record palette, stylistic cohesion and composition preferences as product feedback. Claude 02 reviews intended presentation and contributes gallery, theme and style expectations. Codex 02 owns shared app and export issues. Route recipe issues through Codex 02 until a specific owner is confirmed.

For component performance, three warm visits per ID measured the route-to-ready sandbox startup on one worker. The six per-ID medians ranged from **233 to 305 ms**. Component iframe probes recorded no decoded external resource bytes under a loopback-only policy and all preview frames detached on route exit. Google Fonts requests were blocked and recorded separately. Median 12-frame samples were about 16.6–16.7 ms. The Soft Bounce Button had an ongoing animation with normal preferences and none in the reduced-motion profile. Heap values are short Chromium process samples influenced by shared state. Frame detachment provides bounded cleanup evidence. It cannot determine long-session memory retention.

Initial investigation thresholds are **1,500 ms median warm startup**, **1 MB of decoded iframe resources**, and **34 ms median animation frame interval**. These round budgets flag visible startup delay, unusually heavy component dependencies and pacing slower than roughly 30 frames per second. They are pilot triage values, not production SLOs or substitutes for regression budgets. Compare using the same browser version, environment, network policy and profile. Record three runs and retain tails and raw values. Run longer mount/unmount repeats and stable heap sampling to diagnose retained resources. Distinguish blocked external assets from missing exported dependencies. [Creative timing](evidence/d9b59e2/creative/http-browser-sample.json) covered Unified Studio, Motion Studio and Motion Director at 1440px with no motion preference and 390px with reduced motion. Six profile medians ranged from **69 to 114 ms**. Sampled median frame intervals were 16.5–16.7 ms. Director reported 14 running animations in the normal profile and zero in the reduced profile. Motion Studio reported one finite running animation in each profile after Play. Whether the resulting movement is the intended reduced-motion alternative remains a manual acceptance question. The sampled Studio surfaces detached on navigation.

## Creative tool acceptance contracts

| Area | Independent evidence required |
| --- | --- |
| Unified Studio | Launch the intended modules using keyboard and pointer at mobile and desktop, restore focus, reopen saved work, and verify each visible route resolves. |
| Design Genome | Transfer a named input profile, change controls, regenerate deterministic tokens, save/reopen and compare the exported schema. Verify explicit consent for any optional AI-assisted operation. |
| Design Atlas | Test filter/search, category navigation, preview, inspect and transfer. Verify chosen reference, compatible token mapping and persistence after reopening. |
| Motion Director | Exercise profiles and timeline controls, numeric duration, edited keyframes, normal/reduced playback and standalone parity with documented CSS/JS/JSON. |
| Brand Kit interoperability | Apply the kit from Studio and Creator, verify font fallback and accessible token pairs, compare exports, and preserve existing settings after reload. |
| Codely 2050 | Compare generated preview with exported code across mobile and desktop; verify fallback and reduced-motion settings remain reproducible. |
| Professional starters | Create from a fixture, modify it, save/reopen and export; render and inspect setup docs. Verify planning data remains private and artifact instructions match the target platform. |
| Audio | Check defaults, mute, gain, category switches, expected UI cues, persistence and reduced-motion interaction. Actual listening approval and device playback/autoplay evidence are separate. |

Run these contracts against exact delivered revisions. The current measurements are a baseline for the existing routes. Design Genome, upcoming starter changes, and the separate audio candidate require implementation handoffs and fresh acceptance evidence.
