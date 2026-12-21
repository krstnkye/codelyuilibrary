# SYS-P111: shared preview-frame patch proposal (NOT committed; needs Codex 02 coordination)

**File:** `core/sandbox.js` (shared rendering; per the ownership rules it needs an explicit per-batch claim, and Codex 02 owns shared rendering). So it is supplied as a patch file only: `SYS-P111-sandbox-preview-frame.patch`. It is not on the branch.

## Problem
The sandbox document centres the preview with `body{display:flex;align-items:center;justify-content:center;padding:24px}`. In the 278px gallery card at an app width of 320, that leaves a 230px content box. Components with a sensible min-content width of 231–278px therefore overflow, and **centre** alignment pushes the overflow off *both* edges. That makes the left edge unreachable by scrolling. 10 of the 77 IDs overflow only because of this; they fit the card edge-to-edge without the padding.

## Change (one line)
```
display:flex;align-items:safe center;justify-content:safe center;overflow:auto;padding:24px}@media (max-width:319px){body{padding:8px}}body.full{display:block;padding:0}
```
- `safe center` falls back to start alignment when content is larger than the box, so nothing is cut off on the left. No change when content fits.
- The padding drops to 8px only in frames narrower than 320px (the gallery card at narrow app widths). Every frame of 320px or more, including all exports and the playground, is unchanged.
- No `overflow:hidden`; nothing is clipped or hidden.

## Evidence
- With the patch applied temporarily: all 10 shared IDs fit the 278 card (`work/quality/p111/shared-10.json`, screenshots `shots-shared/`). 8 of them still overflow without it.
- `tests/core.test.js` + `tests/platform-engines.test.js` with the patch: 23/23 pass. The patch was then reverted (`git apply -R`); `core/` is clean on the branch.
- Applies cleanly to ba0fc13 and to this branch: `git apply --check docs/quality/phase11.1/SYS-P111-sandbox-preview-frame.patch`.

## Request
Codex 02 (or the owner, granting a per-batch claim on `core/sandbox.js`): review, then apply in the owning batch. Afterwards, re-run `node tools/quality/probes/gallery-card.js . out.json --ids-file <10 ids>` and expect 0 overflow.
