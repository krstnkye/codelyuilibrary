# Export customization correction: integration package for Codex 02

Status: **candidate**. It passed Codex 03's sampled independent export checks and is awaiting Codex 02's integration. Codex 02 owns `core/customize.js` (OWN-008).

## What was wrong

`CodelyCustomize.apply()` handled the `accent` and `ink` controls by swapping colors only when the value differed from the default. When the value matched the default, control fell through to the generic branch, which appends `selector { <key>: <value> }`. As a result, every default preview, clipboard copy, CSS download and ZIP for an affected component carried invalid CSS such as `.btn { accent:#B9F36B; }` and `.btn { ink:#151719; }`. Browsers ignore these declarations, but they are invalid CSS shipped in every export, and they made customized and default exports differ from the source.

## The fix

Commit **e4118566125bb867b15fdaffdd3bb9dffba6048b** on `claude/phase11-integration-quality`, file `core/customize.js` only. The `accent` and `ink` cases are now terminal branches. A default value is a no-op, and a changed value swaps the hex and `rgba()` forms exactly as before. No other control's behavior changes.

## Affected components

**1,791 of 2,186** components expose an accent or ink control: 1,673 accent, 974 ink, 856 both. `affected-components.json` lists every canonical ID with its category and controls, generated from the loaded recipes.

## Regression coverage (`tests/customize-defaults.test.js`)

The test depends only on `tests/helpers.js` (already on `origin/main`) and `core/customize.js`, `core/convert.js` and `core/zip.js`. It no longer needs the quality tooling (`tools/quality/lib/inventory.js`).

| Test | Export path covered |
|---|---|
| default clipboard/preview: all 2,186 components | Default values leave HTML and CSS byte-identical, with no `accent:`/`ink:` declarations |
| standalone CSS download | `CodelyConvert.build('html')` `style.css` contains the unchanged component CSS |
| baseline ZIP | `CodelyZip.create` output, unzipped, carries the unchanged CSS |
| customized clipboard, preview/export consistency, customized ZIP | Accent is swapped to `#3D8BFF` and ink to `#000`. No rules are removed. Preview CSS equals export `style.css`, and the ZIP equals the download |
| hex and rgba swap | `rgba(185,243,107,a)` becomes `rgba(61,139,255,a)` |
| existing valid customization | Other color controls still change CSS and keep every rule |

Evidence that the tests catch the defect: against the pre-fix `core/customize.js` (f423842), 4 of 7 tests fail. With e411856 applied, 7 of 7 pass. The only normalization is that exports replace the in-app `{{IMG}}` placeholder with `https://example.com/your-image.jpg`, which is intended behavior.

Engine evidence: the 120-component browser pilot used real UI clipboard copies, viewer downloads, and default and customized ZIPs. It found no invalid accent/ink CSS after the fix, and the earlier false "controls drop CSS rules" failure cleared.

## How to integrate

1. On the frontend integration branch, run `git am 0001-*.patch 0002-*.patch` from this folder (or cherry-pick e411856 and the test commit).
2. Run `node --test tests/customize-defaults.test.js` and expect 7 of 7 to pass.
3. Run `npm run check` and `npm test`.

Rollback: `git revert <commit>`. The change is confined to the two `accent`/`ink` branches in `apply()`.
