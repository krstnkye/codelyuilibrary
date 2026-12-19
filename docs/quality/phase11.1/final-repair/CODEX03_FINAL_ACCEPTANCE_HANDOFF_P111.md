# Codex 03: independent acceptance request, Phase 11.1 final repair

**Target:** tag `phase11.1-final-repair` on `claude/phase11.1-gallery-engine` (repair commit 39b2a9b, print-title port feb4e50). Your previous partial acceptance was at 98961e8.
**Status:** AWAITING INDEPENDENT ACCEPTANCE. My automated results are not acceptance.

## Please verify
1. **Six gallery failures** (leaderboard-table, threaded-comment-section, agenda-list-view, rich-profile-hover-card, certificate-of-completion, underline-tab-nav). Use your own 278px card / 320px app conditions, then check the detail frame (~270), the enlarged preview at app 320 (228px frame) and the standalone export. Expected: 0px everywhere. My numbers are in `FINAL_REPAIR_P111.md` §1.
2. **Not clipped or hidden.** Every row and tab is visible and readable at 228–278px. The tabs wrap below about 220px on purpose. The hover card opens centred over the sentence. Nothing uses `overflow:hidden`.
3. **user-menu-dropdown.** Repeat your resize test with the menu open. Expected: no overflow at any moment, including during the resize. Classification and evidence are in §2. To see the defect, run 98961e8 the same way (about 11px for about 60ms).
4. **Collapsible Print Preview.** Print titles as accepted at 529eb9c: each title printed once, before its body and on the same page, in the preview, export and ZIP. `node tools/quality/probes/print-acceptance.js . <out>`.
5. **Your 75 passing checks** should still pass. No ID got worse in my 81-ID gallery run, and geometry at ≥320px did not change for the 10 IDs measured.
6. **Extra, please decide:** social-post-card and emoji-feedback-form were repaired as the same class of defect (not on your list). Accept or reject them separately.

## How to reproduce my measurements
```
node tools/quality/probes/frame-sweep.js . sweep.json --ids <ids>                # card + 200–1440 frames
node tools/quality/probes/expanded-preview.js . ex.json --ids <ids> --widths 320,390 --presets ",Mobile"
node tools/quality/probes/resize-timing.js . rt.json --ids user-menu-dropdown --trigger ".cl-umenu>button" --widths 1280,390,320
node tools/quality/probes/contexts.js . ctx.json --ids <ids> --widths 228,268,270,278,320,390,768,1440
```
Chrome at `C:/Program Files/Google/Chrome/Application/chrome.exe` (Playwright falls back to bundled Chromium). Evidence JSON and screenshots: `final-repair/evidence/`.

## Invariants
2,186 IDs and 57 categories, the same sets as 98961e8. Customisation schema unchanged for all changed IDs. `core/` untouched. Not merged, not deployed.
