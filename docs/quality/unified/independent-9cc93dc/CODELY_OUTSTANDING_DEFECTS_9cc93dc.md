# Remaining defects and dispositions at 9cc93dc

| Owner | Finding | Status | Evidence |
| --- | --- | --- | --- |
| Codex 02 | Canonical rid() absent for as-featured-in-strip, sound-on-vsl-banner and or-text-divider | FAIL | rid-source-check.json, exports.json |
| Codex 02 | Detail Font at 390px fails keyboard selection and Escape after Reset | FAIL | controls/followup.json |
| Codex 02 | Modal Tab loses focus to background detail iframe at 390/1440; Escape in actual enlarged iframe passes | FAIL | controls/followup.json |
| Codex 02 | Missing panel relationships, stale empty command selection, missing live empty status, faint account-menu focus, rotating reduced-motion spinner | FAIL | controls/followup.json, shared/shared-a11y.json |
| Claude 01 | Event Countdown Card, Organizational Chart Row, Four-Column Footer with Newsletter overflow | FAIL | issue-surfaces.jsonl and three screenshots |
| Claude 01 | Sliding Underline Nav and Integrations Orbit retain overflow signals | FAIL | surfaces.jsonl |
| Claude 01 | Searchable Dropdown and Click Popover do not dismiss via Escape in isolated recipe probe | FAIL | targeted-keyboard.json |
| Claude 01 | Logo Marquee duplicates, Logo Strip disclosure contrast, residual DNA Helix and Square Grid motion, missing Infinite Scroll busy status | OPEN, prior evidence applies | inventory.json fingerprint comparison and preintegration manual evidence |
| Claude 01 | Numbered Step Card low contrast | PASS in focused follow-up | numbered/manual.json, 3.47:1 for large numeral |
| Codex 01 + Codex 02 | Search workload under concurrent unit suite | FAIL under parallel load; focused pass | npm-test.log, search.log, search-times.jsonl |
| Codex 02 | Animated Submit Button conditional trigger | PARTIAL | 0 comparable animations in bulk run; isolated test 3/3 |
| Metadata review | 937 selectors undocumented | OPEN review queue | registry-audit.log; zero registry errors |

Unsupported JS timing cases remain not applicable to CSS control scoring. Assistive technology and remaining interoperability cases remain unverified. No release waiver is implied.
