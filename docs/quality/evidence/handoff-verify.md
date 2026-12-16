# Handoff verification report

Generated 2026-12-16T10:03:11.044Z by `tools/quality/handoff-verify.js`.

## Checksum manifests

**~\OneDrive\CODELY_HANDOFFS\CODEX_03\agent03-continued-7f98f67\SHA256SUMS.txt**

| File | Status |
|---|---|
| agent03-continued-7f98f67.bundle | match |
| patches/0001-qa-agent03-mobile-panel-acceptance-tests-and-recipe-.patch | match |
| patches/0002-qa-agent03-component-level-reconciliation-of-recipes.patch | match |
| CONTINUED_ACCEPTANCE_REPORT.md | match |
| TRANSFER.md | match |

## Verified-archive records

| File | Status |
|---|---|
| CLAUDE_02\CODELY_CLAUDE02_HANDOFF_2186_1f5f364.zip | match |
| CLAUDE_02\CODELY_CLAUDE02_HANDOFF_2186_1f5f364.zip | match |
| BRAND_ASSETS\Codely_Brand_Board.png | match |
| BRAND_ASSETS\Codely_Brand_Board.pdf | match |

## Bundles

| Bundle | Heads | Prereqs | Rehearsal | Commits |
|---|---|---|---|---|
| ~\OneDrive\CODELY_HANDOFFS\CODEX_02\Codely_Agent02_Combined_544b6fa.bundle | refs/heads/codex/handoff-agent03-544b6fa=544b6fa | 0 | pass | 183 |
| ~\OneDrive\CODELY_HANDOFFS\CODEX_03\agent03-continued-7f98f67\agent03-continued-7f98f67.bundle | refs/heads/qa/agent03-continued-acceptance=7f98f67 | 1 | pass | 278 |
| ~\OneDrive\Documents\Director\CODELY_HANDOFFS\CLAUDE_01\codely-agent01-branch.bundle | refs/heads/claude/agent01-creative-studio-2186-integration=f423842 | 0 | pass | 204 |
| ~\OneDrive\CODELY_HANDOFFS\CLAUDE_02\CODELY_CLAUDE02_HANDOFF_2186_1f5f364.zip!CODELY_CLAUDE02_HANDOFF_2200\bundle\codely-claude-2200-full.bundle | refs/heads/claude/strict-product-audit=1f5f364 | 0 | pass | 195 |
| ~\OneDrive\CODELY_HANDOFFS\CLAUDE_02\CODELY_CLAUDE02_HANDOFF_2186_1f5f364.zip!CODELY_CLAUDE02_HANDOFF_2200\bundle\codely-claude-2200.bundle | refs/heads/claude/strict-product-audit=1f5f364 | 1 | pass | 317 |

## Patch series replay

**~\OneDrive\CODELY_HANDOFFS\CODEX_03\agent03-continued-7f98f67\patches**: pass

| Patch | From | Result |
|---|---|---|
| 0001-qa-agent03-mobile-panel-acceptance-tests-and-recipe-.patch | e0ccf58a0f | tree-match |
| 0002-qa-agent03-component-level-reconciliation-of-recipes.patch | 7f98f67ab7 | tree-match |

**~\OneDrive\Documents\Director\CODELY_HANDOFFS\CLAUDE_01\patches**: pass

| Patch | From | Result |
|---|---|---|
| 0001-Fix-F49-continuous-refresh-loop-and-F50-unauthorized.patch | 8568e6b405 | tree-match |
| 0002-fix-studio-drawer-focus-management-Escape-dismissal-.patch | e7954f92d2 | tree-match |
| 0003-fix-auth-interrupted-sign-out-regression-dev-startup.patch | 64391effd9 | tree-match |
| 0004-fix-audio-wire-motion-play-motion-stop-cues-to-Motio.patch | 35d2b7cb9e | tree-match |
| 0005-fix-auth-F31-all-roles-land-on-homepage-after-sign-i.patch | 13318ad81f | tree-match |
| 0006-fix-auth-remove-Force-Leave-security-regression.patch | 943f130a4e | tree-match |
| 0007-fix-creator-preserve-motion-settings-when-changing-d.patch | f42384222e | tree-match |

**~\OneDrive\CODELY_HANDOFFS\CLAUDE_02\CODELY_CLAUDE02_HANDOFF_2186_1f5f364.zip!CODELY_CLAUDE02_HANDOFF_2200\patches**: pass

| Patch | From | Result |
|---|---|---|
| 0001-fix-header-search-overlap-grouped-sidebar-with-My-Ac.patch | 002c28d0f8 | tree-match |
| 0002-fix-reduced-motion-behaviour-for-six-flagged-compone.patch | 9e8fa9aa8e | tree-match |
| 0003-feat-nine-hand-picked-featured-resources-on-the-home.patch | 33ae00e929 | tree-match |
| 0004-feat-add-280-validated-components-recovered-from-the.patch | f28aaf0224 | tree-match |
| 0005-fix-scoped-reduced-motion-fallbacks-for-268-CSS-moti.patch | 1e8d20bf33 | tree-match |
| 0006-docs-strict-product-audit-IA-review-panel-score-reme.patch | d5214bbd35 | tree-match |
| 0007-feat-merge-Code-Checker-and-Code-Doctor-into-one-tab.patch | 62b532af10 | tree-match |
| 0008-docs-update-IA-review-remediation-plan-and-founder-m.patch | 51c9b6bf29 | tree-match |
| 0009-feat-complete-About-page-brand-identity-tagline-cred.patch | 7ff3a958c5 | tree-match |
| 0010-docs-expand-design-system-with-complete-component-st.patch | c50eb75dcb | tree-match |
| 0011-feat-integrate-official-mascot-showcase-and-founder-.patch | 23bc9e9054 | tree-match |
| 0012-docs-record-About-page-portrait-mascot-commit-in-fee.patch | d7380920e5 | tree-match |
| 0013-feat-add-38-new-components-across-19-categories-batc.patch | b531b5e05c | tree-match |
| 0014-feat-add-39-components-across-20-categories-batch-16.patch | 6302b27b33 | tree-match |
| 0015-feat-add-38-components-across-28-categories-batch-17.patch | 56e478c0d0 | tree-match |
| 0016-feat-add-46-components-reaching-1-250-checkpoint-bat.patch | 1b92ef16a7 | tree-match |
| 0017-docs-update-feedback-matrix-1-250-component-checkpoi.patch | 990bcb3029 | tree-match |
| 0018-fix-graceful-fallback-when-founder-portrait-image-is.patch | 27f5a61953 | tree-match |
| 0019-docs-pre-limit-checkpoint-update-handoff-and-feedbac.patch | 4e606b51c3 | tree-match |
| 0020-fix-branded-Admin-Console-and-Sign-Out-icons-admin-t.patch | f0dcfe511d | tree-match |
| 0021-feat-add-88-components-across-33-categories-batch-19.patch | 73f731a127 | tree-match |
| 0022-feat-add-76-components-across-44-categories-batch-20.patch | c32c8615e2 | tree-match |
| 0023-feat-add-80-components-across-30-categories-batch-21.patch | 1d3c75e9fd | tree-match |
| 0024-feat-add-58-components-across-40-categories-batch-22.patch | bc9f0729c5 | tree-match |
| 0025-feat-add-90-components-across-42-categories-batch-23.patch | 6bdba603a0 | tree-match |
| 0026-feat-add-63-components-across-30-categories-batch-24.patch | d76982b2bc | tree-match |
| 0027-feat-add-89-components-batch-25-1800-total.patch | f78b7b9fbd | tree-match |
| 0028-feat-add-200-components-reaching-2-000-total-batches.patch | 3ff036244b | tree-match |
| 0029-feat-add-200-components-reaching-2-200-total-batches.patch | d5d9501ac5 | tree-match |
| 0030-fix-mobile-overflow-at-390px-for-56-components-fresh.patch | 21dd929f5a | tree-match |
| 0031-fix-accessibility-pass-on-all-2-200-components-254-2.patch | ec1c42486e | tree-match |
| 0032-fix-last-accessibility-findings-hold-back-14-trivial.patch | c4a3eb86c3 | tree-match |
| 0033-fix-reduced-motion-for-the-remaining-motion-records-.patch | 104fb2a5b7 | tree-match |
| 0034-fix-load-recipes-37.53-in-the-app-members-saw-1-089-.patch | 44fb71e52c | tree-match |
| 0035-feat-dashboard-continue-card-and-compact-stats-playg.patch | 68778a196a | tree-match |
| 0036-feat-Brand-Kits-get-eight-original-presets-that-open.patch | 4e50c88f53 | tree-match |
| 0037-feat-accessibility-check-workspace-Mascot-Studio-sta.patch | c6ed5af6a6 | tree-match |
| 0038-fix-two-small-overflow-fixes-handoff-design-system-f.patch | 87eaf957b6 | tree-match |
| 0039-fix-About-Promise-contrast-ecosystem-grid-app-wide-c.patch | 1f5f3648ba | tree-match |

## Zip archives

- ~\OneDrive\CODELY_HANDOFFS\CLAUDE_02\CODELY_CLAUDE02_HANDOFF_2186_1f5f364.zip: readable, 79 entries, 39 patches, bundles: CODELY_CLAUDE02_HANDOFF_2200/bundle/codely-claude-2200-full.bundle, CODELY_CLAUDE02_HANDOFF_2200/bundle/codely-claude-2200.bundle
- ~\OneDrive\Documents\CODELY_HANDOFFS\CLAUDE_02\CODELY_CLAUDE02_HANDOFF_2186_1f5f364.zip: readable, 79 entries, 39 patches, bundles: CODELY_CLAUDE02_HANDOFF_2200/bundle/codely-claude-2200-full.bundle, CODELY_CLAUDE02_HANDOFF_2200/bundle/codely-claude-2200.bundle

## Duplicates

- 1b6f03b1aab18f22: ~\OneDrive\CODELY_HANDOFFS\CLAUDE_02\CODELY_CLAUDE02_HANDOFF_2186_1f5f364.zip = ~\OneDrive\Documents\CODELY_HANDOFFS\CLAUDE_02\CODELY_CLAUDE02_HANDOFF_2186_1f5f364.zip

## Findings

- expected file 01-tooltip-organic.patch (6b6b393c0a27) not found
- requested commit 005a4ba65f3c8c3281c7e8e39c804aa1f565691f is not in any local handoff bundle
- requested commit 14b277b3a118756f70c07e7438c659e2836dad18 is not in any local handoff bundle
- requested commit b7402ce15b3a2dc0e6bba078c25c6f9dd5462cae is not in any local handoff bundle
