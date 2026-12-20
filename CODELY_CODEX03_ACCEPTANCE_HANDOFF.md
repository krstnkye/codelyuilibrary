
## Claude 02 product-experience acceptance requests (2026-12-20)

Branch `claude/claude02-product-experience` @ `055bda6` on `9cc93dc`. Please independently verify:
1. **PX-22** Floating Ask AI label contrast ≥ 4.5:1 in Light, Dark and Midnight (before: dark ink on a dark pill in Light).
2. **PX-15** At 320/360/390 the FAB is icon-only (≈48×48), keeps the accessible name “Ask Codely AI”, and opens and closes the chat with focus return (existing e2e).
3. **PX-23** AI Studio mode tiles and Dashboard stat icons render at 20–22 px at 320–1920. The AI Studio form is visible without four screens of scrolling at 390.
4. No regression: lint, check, `npm test`, `npm run e2e`, `e2e:auth` (with the dbb15f6 retry fix where applicable).
5. Product register items marked ROUTED need acceptance once Codex 02 implements them. Each row in `CODELY_PRODUCT_IMPROVEMENT_REGISTER.md` has acceptance criteria.
Claude 02 evidence: `docs/product-experience/evidence/` (screenshots, JSON, scripts) with `SHA256SUMS`. All Claude 02 walkthroughs are heuristic. No human-participant data exists.
