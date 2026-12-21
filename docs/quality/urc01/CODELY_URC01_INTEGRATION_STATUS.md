# URC-01 integration status

Release state: **controlled beta not activated; public production HOLD**.

## Baseline and independent gates

- Accepted main baseline: `b5ad3e8aa39175e673e88fc6126be33a44b7a572`.
- Independent QA sources: `2c1be3b6bc7dcede0da64b3e7f1f914b8100bfac` and `408896e18e653186f7c5da2de2e22a7d131e1ebf`.
- Historical failed workflow: [run 50631912524](https://github.com/krstnkye/codelyuilibrary/actions/runs/50631912524), one `validate` job. Repository verification passed; maintained browser acceptance failed.

## Reproduced baseline

The unchanged main-derived QA checkpoint reproduced:

- Admin mobile document overflow: FAIL (`scrollWidth` 844 at 320/360px during the main-margin transition; 762 at 390px).
- Preview CSP after iframe readiness: PASS.
- Pricing/navigation branding: FAIL (two pricing links, legacy pricing heading and Free badge).
- Customized copy and ZIP parity: FAIL (clipboard and Tailwind source lost the selected accent; HTML/CSS preserved it).

## Focused remediation evidence

After the first focused batch, the independent browser gate reports:

- Admin mobile at 320/360/390px: PASS, document width equals viewport and search/pager overflow equals zero.
- Preview CSP: PASS with opaque `sandbox="allow-scripts"` and restrictive CSP.
- Pricing/navigation branding: PASS.
- Customized clipboard, HTML/CSS ZIP and Tailwind ZIP: PASS for `#ff3366`.
- Core tests: 18/18 PASS.
- Beta contract tests: 7/7 PASS; beta expiration copy contains no payment, pricing, upgrade, subscription or renewal instruction.

These are engineering results, not independent release acceptance. The integrated 2,186-ID inventory, seven workflow evidence gates, full regression matrix, exact remote CI and Codex 03 acceptance remain open.
