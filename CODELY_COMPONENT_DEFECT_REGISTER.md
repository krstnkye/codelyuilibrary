# Codely Component Defect Register

Source checkpoint: Claude recovery branch `codex/recovery-claude02-2200` at `ec1c42486ec4e08047c0fed8fb14615946bf930e`. This is an incremental development checkpoint, not a production-readiness declaration.

| Finding | Current evidence | Status / owner |
|---|---|---|
| Near-duplicate recipes | 39 token-Jaccard candidate pairs at threshold 0.72 | Open; Claude Design reviews or rewrites. Do not delete automatically. |
| Serious accessibility findings | 254 at `d5d9501`, reduced to 25 at `ec1c424` | Open for the 25 named recipes in the handoff validation summary; independent QA required after remediation. |
| Mobile horizontal overflow | 56 at 390px before `21dd929`; latest fresh-page audit reports 0 at 390px and 0 at 1024px | Corrected in recovery source; must be retested after combined integration. |
| JavaScript runtime errors | Old shared-page probe reported 16 contaminated results; fresh isolated-page audit reports 0 | Treat fresh isolated audit as current evidence; rerun after integration. |
| JavaScript motion review | 40 JS-motion records lack completed reduced-motion evidence | Open; source-level review required. |
| Component-factory review warnings | 950 warnings in local `npm run check` output while repository errors remain 0 | Open classification work; do not suppress merely to reach zero. |
| Copy/export round trip | Not checked for every recipe | Open release gate. |

The founder portrait remains outside Git. The recovered 2,200 components are preserved source, not all production-ready resources.

## Superseding Claude checkpoint `1f5f364`

The latest authorized handoff is preserved on `codex/recovery-claude02-2186-1f5f364`. Its validated runtime inventory contains 2,186 recipes; 14 trivial duplicates are held back with source retained in the Claude handoff history.

| Finding | Latest evidence | Status / owner |
|---|---|---|
| Serious accessibility findings | Four: Typewriter Headline, Typewriter Heading, Slide-out Drawer and Milestone Progress Track. The handoff identifies these as static audit limitations caused by JS-filled accessible labels, `inert`, or adjacent labels. | Requires independent browser and screen-reader verification; do not suppress the audit without evidence. |
| Mobile horizontal overflow | Latest handoff reports 0 at 390px and 0 at 1024px in isolated recipe rendering. | Corrected in Claude source; retest in the combined application. |
| Reduced motion | Latest handoff reports 0 records without a fallback and 83/83 verifier checks. Combined focused checks for the six previously failing resources pass 6/6. | Source correction integrated for the six accepted cases; remaining recipes 1–22 require semantic reconciliation before claiming full combined parity. |
| Component-factory review warnings | 937 warnings on the combined 2,186-recipe integration while repository errors remain 0. | Open classification and remediation; not a release pass. |
| Copy/export and assistive-technology validation | Per-recipe copy/export round trips and screen-reader output remain untested. | Open release gate for representative and high-risk resources. |

The personal founder portrait, credentials and private account data remain excluded from Git.
