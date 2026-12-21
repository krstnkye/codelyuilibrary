# Codely founder homepage restoration report

Status: validated contribution; production remains HOLD.

## Source and scope

- Task branch: `codex/founder-homepage-restoration`
- Application base: `9cc93dc39f4a90b2b9398845d816ee56ddb7eea2`
- Canonical protocol merge: `f31e527` from `origin/main`, integrated without replacing the richer unified-app instructions.
- Claude 02 audit: runtime fix `055bda6`; audit/evidence `0c1d0da741bbb1120891b0464f99dc6821acf263`.
- Component inventory preserved: 2,186 IDs in 57 categories.

## Root cause and repair

The topbar already began at viewport `y=0`; no empty header node or duplicate topbar was present. The apparent upper gap came from the homepage page gutter plus `.cx-hero` desktop padding of `clamp(28px,6vw,72px)`. The repair retains the founder-approved layout and changes only that spacing to `clamp(16px,3vw,40px)`. No negative margin or scroll-position workaround is used.

The mobile sidebar now reports its real expanded state, closes with Escape, and restores focus to the hamburger. Member and administrator sign-in still open `#home` with the sidebar closed; the administrator console remains available only when explicitly selected.

## Product corrections included

- Removed the unapproved product pricing teaser, route links, tier page, and per-resource “Free” badge. Legacy `#pricing` redirects to Account.
- Replaced unverified export licence promises with a review-required notice.
- Added one clipboard action that copies every file for the selected format, including customized HTML/CSS/JavaScript.
- Disclosed that the existing Tailwind source retains its original design values rather than pretending visual customization parity.
- Standardized the two AI surfaces: **AI Studio** for generation/remix and **Ask Codely** for the helper chat.
- Preserved Claude 02's validated light-theme FAB, mobile FAB, and icon sizing fixes.

## Visual evidence

Historical baseline images are in `docs/product-experience/evidence/03-member-home-1440.png`, `04-admin-home-1440.png`, `05-admin-console-explicit-1440.png`, and `07-member-home-390.png`.

New synthetic-account captures are in `docs/homepage-restoration/evidence/`; integrity hashes are in its `SHA256SUMS`. The focused harness is `npm run e2e:home` (`CODELY_CAPTURE_HOME=1` refreshes evidence).

## Security-boundary dependency

Signed-out users still receive the dedicated authentication shell. This is required by the current members-only server contract in `AGENTS.md` and `serve.js`: recipes, application scripts, and APIs are not public. Making the same full application homepage public requires a Codex 01-owned public-shell/auth-boundary contract and independent security acceptance. This contribution does not weaken that boundary or duplicate the homepage.

## Verification

- `npm run lint`: 523 files / 2,186 recipes passed.
- `npm run check`: registry 2,186 / 57, repository errors 0; Knowledge 2,418 approved resources, errors/warnings 0.
- `npm run e2e`: all maintained browser checks passed.
- `npm run e2e:home`: all focused homepage checks passed at 320, 360, 390, 768, 1024, 1280, 1440, and 1920 px; dark, midnight, and light themes passed.
- `node --test tests/core.test.js`: 17/17 passed after export/licence regression coverage.

Browser results are Chromium emulation on Windows, not physical-device acceptance. No screen-reader acceptance is claimed.

## Integration handoff

Codex 01 should cherry-pick the final contribution commit from this branch, retain the generated Knowledge files with the pricing-page removal, and rerun `npm run verify`, `npm run e2e`, and `npm run e2e:home`. Codex 03 should independently inspect the evidence hashes, repeat the eight-width harness, validate copy-all clipboard content after a color customization, and confirm the signed-out security boundary remains intact.
