# Codely unified stabilization integration rehearsal

Status: preparation only. No candidate merge or production deployment is authorized by this document.

## Verified source checkpoints

| Source | Checkpoint | Availability | Use |
|---|---|---|---|
| Historical unified rehearsal | `dc02ee12b2b912077fc94329bee3f2bbcf663f48` | local worktree | comparison baseline only |
| Claude Phase 11 stabilization | `ba0fc13592f4e7c0d96832685a21f7c29de2aeb5` | local and remote | quality/stabilization evidence |
| Claude creative source | `f42384222eb8a431d0ad1638ffd524f123278492` | local and remote | accepted Creator/component source base |
| Reported isolated QA candidate | `023c676268a47f74252f0afe86bbd8eaf8f8cc53` | unavailable after fetch | blocker; do not infer contents |
| Founder master | `296e24bcec66c8cd5afaffc54622d158524a9c1e` | local and remote | stable founder application, not an integration scratch branch |

## Assembly rules

1. Create a new isolated worktree from the authorized rehearsal base.
2. Record every imported source commit and compare overlapping paths before cherry-picking.
3. Import accepted security/authentication changes first, then shared application repairs, then component repair selections.
4. Regenerate runtime and Knowledge artifacts from recipe sources; never combine generated outputs from competing trees.
5. Preserve explicit blockers when a handoff or exact commit is unavailable.
6. Use only synthetic rehearsal data and an isolated PostgreSQL database. Never point rehearsal commands at the founder data directory.

## Required gates

- Inventory: exactly 2,186 unique component IDs, every recipe wired once, generated registry/runtime/Knowledge sets reconciled.
- Authentication: registration/login/session expiry/revocation, interrupted sign-out, new-tab and restart concealment, account isolation.
- PostgreSQL: schema readiness, two full application instances, revision conflicts, outage/recovery, backup/restore, no JSON fallback.
- Search/fonts: held-out relevance, compatibility filters, 270-family catalog, preview/export font parity, private upload contracts clearly separated.
- Creative interoperability: Creator, Studio, Playground, AI Studio, component customization, preview/export parity, canonical project data.
- Offline: honest availability, account-scoped drafts, reconnection conflict handling; no offline hosted-AI claims.
- Accessibility/motion: keyboard, reduced motion, screen-reader semantics, known review metadata retained until individually resolved.
- Performance/Windows/beginner usability: standard Chromium security settings, 360px and desktop layouts, Windows path/startup checks, task-oriented founder walkthrough.
- Audio: automated coverage may run; owner listening acceptance remains blocked until explicitly approved.

## Handoff

After all required source checkpoints are physically available and the candidate passes the gates, publish the isolated candidate commit and give the exact SHA to Agent 03. Main, founder master, frozen beta, Render, and public hosting remain unchanged.
