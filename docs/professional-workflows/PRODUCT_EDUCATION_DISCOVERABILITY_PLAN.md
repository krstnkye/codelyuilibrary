# Product Education and Discoverability Plan

Builds on the earlier onboarding plan (`CODELY_ONBOARDING_PLAN.md`, branch claude/claude02-beta-readiness). No new tours; teach through the work itself.

## Principles

- One question first: "What are you making?" Scenario choice routes to Creator, a starter kit or the library.
- Teach at the moment of need: help text sits beside the control it explains.
- Every empty state offers one next action.
- Errors say what happened, what was kept, and what to do.

## Changes, in priority order

| # | Change | Where | Owner |
| --- | --- | --- | --- |
| D1 | Scenario picker on Create with honest fit labels (strong / partial / marketing-only) from `Blueprint.readinessMatrix()` | Create | Codex 02 |
| D2 | Replace "Objective" in Creator setup with "One line visitors will read" (fixes PW-01 at the source) | Creator setup | Codex 02 |
| D3 | Export dialog explains each file in one line and offers the continuation package | Export | Codex 02 |
| D4 | Component pages show maturity level and "used in" blueprint sections | Component detail | Codex 02 + Claude 01 |
| D5 | Search ranks by tags and selector metadata; fix PW-07 first or search cannot improve | Registry | Claude 01 |
| D6 | Three worked examples: Lead funnel (Creator only), SaaS (Creator + shell kit), Portfolio, each with its blueprint, export and screenshots | Learn | Claude 02 (content ready from this branch's probe) |
| D7 | Ask Codely answers from current UI and the user's blueprint; it labels automated checks as automated | AI | Codex 01 |

## Measures

Time from first visit to first export; share of exports that include the continuation package; share of searches with a click; number of empty states without a next action (target zero).
