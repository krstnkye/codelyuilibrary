# Six recipe conflicts: first findings (Agent 03, 2026-12-15)

Checkpoint a4bfb67 / qa/agent03-integration-readiness is NOT present on this PC or on origin. Per AGENTS.md, its QA repairs are a documented blocker and were not recreated.

Two lines diverge from merge base e55e877 in recipes-1, 2, 4, 5, 6, 8:

- Codex/QA line (a1abbac, base of Claude 01's 2186 branch 607da7f): only ba8772c "reduced-motion behaviour for six flagged components" touches recipes-1 (and recipes-7).
- Claude 02 line (1f5f364 = 87eaf95 = beta/private-preview-7day): 9e8fa9a (same six-component reduced-motion fix, different form), 1e8d20b (scoped reduced-motion fallbacks, 268 components), 21dd929 (390px overflow, 56 components), ec1c424 + c4a3eb8 (accessibility pass), 104fb2a (remaining reduced-motion records).

Only recipes-1 is changed on both sides (ba8772c vs 9e8fa9a: the same six components fixed twice). recipes-2/4/5/6/8 change on the Claude 02 side only, so they should apply cleanly at component level onto 607da7f.

Claude 01's 607da7f does not change recipes-1..8 versus a1abbac, so reconciliation does not touch Claude 01's work.

Next: component-level 3-way diff per ID for recipes-1 (choose one reduced-motion form per component), import the Claude 02 component edits for the other five files, rerun component validate/audit and keep the 2,186 count.
