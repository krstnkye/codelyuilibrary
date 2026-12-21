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

## Integrated candidate evidence

Tested application checkpoint: `55b821e246340e97e2b2281317a7a50521d85c01`.

- Inventory: 2,186 component IDs across 57 categories; repository and Knowledge checks report zero errors. The 937 component review warnings remain visible and are not represented as acceptance.
- Full local verification: lint passes 522 files and 2,186 recipes; unit tests 250/250; every maintained Chromium browser check passes.
- Independent direct browser gates: 4/4 PASS, including 320/360/390px Admin Console containment, legacy preview CSP, account/pricing labeling and customized HTML/CSS/Tailwind ZIP parity.
- Independently maintained beta runtime scenarios: 7/7 PASS with disposable synthetic data and beta inactive outside the test process.
- Independent workflow gates: 7/7 PASS. Canonical component routes, Creator visibility in Projects/Dashboard, private planning objectives, clean recovery state, compiled README, standalone HTTP rendering and current WordPress help were verified on the exact checkpoint.
- Controlled Windows performance probe: warm Home readiness 393–419 ms, 4,869,852 decoded JavaScript bytes, 122 resources and no browser errors. User timing samples were 106–259 ms for the component grid, 146–181 ms for search, 74–89 ms for component preview and 838–861 ms for deterministic demo AI. These local results are not directly interchangeable with Cloud timings.

## Remaining release work

- The 4.87 MB eager JavaScript payload remains an optimization target; no threshold was weakened and no unvalidated loader rewrite was introduced.
- The recovered audio implementation `61dc65111d76bb1da8dfb76980aaa862c3b10af2` is available but not ancestral to this candidate. It overlaps shared application files and requires selective review plus owner listening approval before integration.
- Remote GitHub Actions must pass on the published candidate. Codex 03 must independently accept the exact integrated revision before any controlled-beta decision.
- Beta remains inactive and public production remains HOLD.

These results are engineering evidence, not independent release acceptance or founder approval.
