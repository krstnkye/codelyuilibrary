# Component certification expansion

Tested revision `d9b59e2195649b9cc027289cb2eb7336ae009466`. All runs used a clean detached checkout, synthetic accounts and local Chromium. Controlled beta remains **NOT READY** and public production remains **HOLD**. The [release gates](../CONTROLLED_BETA_GATES.md) track founder-localhost confirmation, the authorized environment preflight, direct-file evidence where applicable, and founder approval.

## Selection and evidence

The deterministic [batch plan](evidence/d9b59e2/expansion/batch-plan.json) pins each selected ID and fingerprint to the existing quality register. The 57-category batch selected one component per category, with 16 advanced and 41 standard components. It included 31 recipes with missing selectors, 54 with source-detected controls and three without, 33 interaction candidates, 22 visual-effects candidates, and two with a Tailwind declaration.

The disjoint 72-ID risk batch included 54 advanced recipes, 60 interaction candidates, 16 missing selectors, two recipes without detected controls, and five Tailwind variants. Category caps kept the sample spread across 31 categories. Both batches exclude the 12 prior pilot IDs on this revision. The [joined result](evidence/d9b59e2/expansion/results.json) checks the exact revision, fingerprint, planned IDs, viewport profiles and source evidence hashes.

| Batch | Automated outcome | Preview, clipboard and ZIP parity | Controls |
| --- | --- | --- | --- |
| 57 categories | 54 passed selected checks, 3 flagged | 57/57 passed each in scope | 54 passed source-to-output checks, 3 had no applicable control |
| 72 risk-ranked IDs | 65 passed selected checks, 7 flagged | 72/72 passed each in scope | 70 passed source-to-output checks, 2 had no applicable control |

Combined coverage added **129 distinct IDs**. With the earlier 12, this program has **141 distinct browser-tested IDs** at this exact revision. The risk run's 320/390/1440px profile omitted the engine's 1024px accessibility trigger. A separate 1024px pass completed names and contrast for the same 72 fingerprints. The joined report uses those results. Three risk flags were overflow in Payment Method Selector, API Keys Manager and Video Speed Control Bar. Four were contrast flags in Two-Step Opt-In Popup, Live Chat Widget Launcher, Date Range Picker and Month Event Calendar. Review the active state of the calendar and date controls before treating those contrast measurements as user-facing defects. The reported keyboard and framework findings below are separate from the engine's counts.

## Targeted acceptance

- **Nine UI downloads** passed archive integrity and standalone HTTP load and visible-content checks at 390px and 1440px. Overflow is reported separately. The artifacts are linked by SHA-256 to the framework results. All nine React exports bundled and rendered in React 18. Seven of nine TSX exports passed strict TypeScript 5 checking, bundled and rendered. Sign-in Card and Magic Link Login failed strict TSX because numeric JSX props were emitted as strings, respectively `minLength="8"` and `tabIndex="-1"`. The four applicable Tailwind exports compiled with Tailwind 3.4 and rendered. Next.js and Systeme evidence covers archive structure. Native platform runtime acceptance and direct-file support remain open. [Framework results](evidence/d9b59e2/expansion/framework/report.json)
- **Functionality and accessibility** have direct evidence for a subset. Searchable FAQ filtering, keyboard focus and answer expansion passed. The no-results suggestion updated its query and visible state by keyboard. Expandable Details Card opened and closed, while the toggle lacked an exposed expanded state. Chip Tag Creator supported keyboard add/remove, while its remove control exposed only “✕”. Full Screen Image Overlay stayed visible after Escape and Close, both in preview and in standalone HTML. Sign-in Card password reveal/hide passed. Its inline validation passed on the standalone HTTP export and did not run inside the script-only preview sandbox. Preserve preview sandbox constraints. [Interaction evidence](evidence/d9b59e2/expansion/workflows/http-browser-sample.json) · [Paired follow-up](evidence/d9b59e2/expansion/paired/http-browser-sample.json)

The real narrow detail preview reproduced **68 px** of horizontal overflow for Mega Menu at a 320px outer viewport with a 270px iframe. Maintenance Mode Page overflowed the iframe by **8 px** at a 390px outer viewport with a 340px iframe. Annual Billing Toggle changed checked state with Space, and Chromium exposed an unnamed checkbox in all three tested interaction profiles. These are separate from the isolated engine results. [Narrow detail evidence](evidence/d9b59e2/expansion/narrow/http-browser-sample.json)

Route framework converter and shared behavior issues to Codex 02. Coordinate with Claude 02 on intended visual and component behaviors. Record fresh exact-SHA verification when those owners publish repairs. Screen-reader behavior and broader manual functional acceptance remain open. **Zero new fully certified components** were awarded.

## Reproduce

Use the [certification program](README.md) setup with Node 22+, locked candidate dependencies, Chromium and `jq`. Start in the QA checkout. Use a clean candidate worktree and evidence directories outside it.

```bash
qa=$PWD
candidate=/absolute/path/to/isolated-candidate
sha=d9b59e2195649b9cc027289cb2eb7336ae009466
out=/absolute/path/to/fresh-evidence
base="$qa/docs/quality/urc01/component-certification/evidence/d9b59e2/quality-register.json"
evidence="$qa/docs/quality/urc01/component-certification/evidence/d9b59e2/expansion"
mkdir -p "$out"
node qa/urc01/component-batch-plan.cjs "$candidate" "$sha" "$base" "$out/batch-plan.json"
checks=id-unique,preview-render,nonzero-size,no-h-overflow,css-valid,js-runtime,html-valid,accessible-names,contrast,reduced-motion,clipboard,zip-parity,asset-refs,controls
for phase in representative risk; do
  ids=$(jq -r --arg phase "$phase" '.[$phase].selection|map(.id)|join(",")' "$out/batch-plan.json")
  widths=$(jq -r --arg phase "$phase" '.[$phase].viewports|map(tostring)|join(",")' "$out/batch-plan.json")
  (
    cd "$candidate"
    CODELY_BETA=0 CODELY_AI_PROVIDER=none CODELY_DATA_ENVIRONMENT=synthetic \
      node tools/quality/engine.js --ids "$ids" --viewports "$widths" --checks "$checks" --workers 1 --out "$out/$phase"
  )
done
risk_ids=$(jq -r '.risk.selection|map(.id)|join(",")' "$out/batch-plan.json")
(
  cd "$candidate"
  CODELY_BETA=0 CODELY_AI_PROVIDER=none CODELY_DATA_ENVIRONMENT=synthetic \
    node tools/quality/engine.js --ids "$risk_ids" --viewports 1024 --checks accessible-names,contrast --workers 1 --out "$out/risk-a11y"
)
sample=expandable-details-card,searchable-faq-section,chip-tag-creator-input,sign-in-card,no-search-results-state,full-screen-image-overlay,receipt-confirmation-slip,magic-link-login,analytics-stat-dashboard
node qa/urc01/component-browser-sample.cjs "$candidate" "$sha" "$out/workflows" "$sample" --interactions --preserve-archives
node qa/urc01/component-browser-sample.cjs "$candidate" "$sha" "$out/paired" sign-in-card,chip-tag-creator-input,full-screen-image-overlay --interactions
node qa/urc01/component-browser-sample.cjs "$candidate" "$sha" "$out/narrow" mega-menu,maintenance-mode-page,annual-billing-toggle --narrow --interactions
mkdir -p "$out/toolchain" "$out/framework"
cp "$evidence/framework/"package*.json "$out/toolchain/"
npm ci --prefix "$out/toolchain" --ignore-scripts --no-audit --no-fund
node qa/urc01/component-framework-exports.cjs "$candidate" "$sha" "$out/workflows/http-browser-sample.json" "$out/toolchain" "$out/framework/report.json"
node qa/urc01/component-batch-results.cjs "$out/batch-plan.json" "$base" "$out" "$out/results.json"
```

The framework command emits a report and exits nonzero when it reproduces a build or runtime failure. Continue to the result join once that evidence is present. Verify committed files with `sha256sum -c SHA256SUMS` from the expansion evidence folder. Native engine reports and screenshots are preserved. Duplicate checkpoints and the download cache remain in the isolated workspace.
