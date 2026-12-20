# Flagship Starter Kit Strategy

A starter kit is a complete, runnable project skeleton: pages, tokens, components, states, accessibility, setup and agent instructions. It is not a colour preset (see PW-05) and not a single page.

## Principles

- Few and excellent. Each kit fills a gap that Creator kits do not cover.
- Built on tokens; components read only from tokens.
- Every state is real: loading, empty, error and success are reachable and reviewable.
- Honest behaviour: no simulated submissions, sample data labelled as sample.
- Zero dependencies and zero external requests unless the kit's purpose requires them, documented in `kit.json`.
- Accepted only with evidence: `tests/starter-kits.test.js`, the portability check (320/390/1440px) and an interaction script.

## Shipped: SaaS app shell (`starter-kits/saas-app-shell/`)

Covers SaaS application and Startup MVP scenarios, where Creator only covers marketing pages.

| Includes | Detail |
| --- | --- |
| Pages | Dashboard (stats + approval queue), Settings, Sign-in |
| Tokens | Light and dark themes in `assets/tokens.css`; theme saved per browser and applied before paint |
| States | Loading skeleton with `aria-busy`, ready, empty, error with retry; reviewable via `?state=` |
| Interaction | Bulk select with indeterminate state, filter, mobile disclosure menu with Escape and focus handling |
| Forms | Inline validation, focus to first error, honest "nothing was sent" sign-in, settings saved to localStorage |
| Accessibility | Skip link, landmarks, single h1, labels, caption, live regions, visible focus, reduced motion |
| Docs | README (run, works vs needs backend, customise, a11y, security), AGENTS.md (rules + React/Next porting), kit.json |

Evidence: 4/4 static tests, 9/9 plain-host render checks, 13/13 interaction checks, screenshots in `evidence/starter-kit/`.

## Proposed next kits (need founder approval)

| Kit | Why | Reuses |
| --- | --- | --- |
| Service business with booking | Most common freelancer client; Creator covers only partially | Creator architecture kit pages, calendar + forms + maps categories |
| E-commerce catalog | Largest gap (no Creator kit) | ecommerce (62), empty, search, pagination categories |
| Course platform shell (later) | Education has no starting point | progress, video, tabs, auth |

## Acceptance gate for any kit

1. `kit.json` valid, scenarios exist in `Blueprint.SCENARIOS`.
2. Static tests pass (structure, labels, local references, no secrets, no external URLs, reduced motion).
3. Portability check passes at 320/390/1440px.
4. A kit-specific interaction script passes.
5. Independent review by Codex 03 before it is listed in the product.
