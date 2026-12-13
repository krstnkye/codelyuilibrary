# Codely V1 Claude Design handoff

**Scope:** information architecture and visual consistency follow-up. This contribution deliberately does not perform a broad navigation redesign.

## Verified findings

| ID | Area | Current behavior | Recommended design task | Source boundary |
|---|---|---|---|---|
| CD-001 | Primary navigation | Discover, Build, Workspace, platform guides and classic tools compete at one level. | Prototype task-led groups: Discover, Create, Projects and Export; place classic/experimental tools behind All tools. | `app.js`, `platform/shell.js`; coordinate route changes with Agent 02. |
| CD-002 | Product naming | Studio, OS, Vibe and classic tools can imply broader capabilities than their current surfaces provide. | Pair each entry with availability/status language from the readiness matrix. | Copy/presentation only; do not alter backend capability flags. |
| CD-003 | Dashboard | Counts are genuine device-local values but previously lacked scope. | Retain the new “On this device” treatment; design account summaries only after Project Core is frozen. | `platform/workspace.js`; Agent 01 owns account summaries. |
| CD-004 | Onboarding | Boot sequence is branded but not a task-oriented first-run guide. | Create a dismissible, deep-link-safe start panel for Website, Funnel, Component and Existing project. | `lab.js`, shell; preserve reduced-motion and keyboard behavior. |
| CD-005 | Responsive hierarchy | Representative 360 px routes pass, but the long navigation and dense creator controls increase scanning cost. | Validate launch routes at 360/768/1280 px; collapse secondary controls without hiding primary actions. | Visual/layout changes only; preserve test IDs and route contracts. |
| CD-006 | Empty/loading/error states | Quality varies by module and centralized-data states do not yet exist. | Standardize title, explanation, action and scope label for device, account, offline, permission and unavailable states. | Use real state contracts; no decorative success/loading. |

## Existing visual system to preserve

- Lime `#B9F36B`, violet `#A78BFA`, charcoal `#151719`, off-white `#F5F5F0`.
- Existing `codely_` wordmark, official mascot and Space Grotesk headings.
- Dark, midnight and light themes; visible focus; reduced-motion behavior.
- Current `.btn`, `.cx-card`, `.cx-panel`, `.cx-stack`, `.cx-row`, badges, alerts and dialog primitives before introducing new patterns.

## Ownership boundaries

- Claude Design: information architecture, responsive hierarchy, onboarding presentation and state-system visual consistency.
- Agent 02: route wiring, real state rendering, keyboard/focus behavior and backend-to-UI integration.
- Agent 01: capability/session/project/storage contracts and authorization.
- Claude Creative: resource art direction, motion quality and creative-tool presets.
- Agent 03: independent navigation, responsive, keyboard and accessibility acceptance.

## Acceptance handoff

1. A new user can reach Component discovery, Website Creator, Funnel Creator and existing Projects in one clear action.
2. Platform links remain labeled as manual guides unless a verified native integration exists.
3. Device-local, account-backed, demo and unavailable data are visually distinct without fabricated values.
4. Mobile navigation opens/closes by keyboard, restores focus and does not obscure the active page.
5. No visual redesign changes persistence, compiler, authentication or API contracts.
