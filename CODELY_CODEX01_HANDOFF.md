# Claude 02 → Codex 01 handoff (integration, release, auth, founder data)

1. **Integrate** `055bda6` from `claude/claude02-product-experience` (base 9cc93dc) after Codex 03 acceptance. It touches four shared files with no auth, data or CSP changes. Docs and evidence are additive (`CODELY_*` product-experience docs, `docs/product-experience/`). Do not merge the branch wholesale over newer register facts. Cherry-pick.
2. **Pricing removal (PX-01, P1):** the founder rule is “no pricing page; subscription-only; no Free/Pro/Team tiers”. `#pricing` and the homepage teaser are still live on 9cc93dc. The ready patch is `claude/remove-pricing-page` 33614d2 (`handoff/pricing-removal/`). Coordinate with Codex 02 for the homepage teaser and card badge.
3. **Licence wording** (“free to use in personal and commercial projects”, export README and FAQ) needs founder or legal confirmation before beta expansion.
4. **Admin landing (requirement 1.4):** verified behaviour = `#home` after admin sign-in. The source line `platform/account.js:297` still says `#admin`, so ask Codex 02 to make it explicit. No auth architecture change.
5. **30-day beta:** product plan and tester materials are ready (`CODELY_30_DAY_BETA_EXPERIENCE_PLAN.md`, guide, templates). Nothing was changed in beta access, records, expiry or the frozen beta. The founder must authorize first.
6. Release stays **HOLD**. Claude 02’s product readiness = “ready for controlled beta, subject to technical and independent acceptance”.
