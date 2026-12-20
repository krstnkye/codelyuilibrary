# Ledgerline — project blueprint

> Planning document. Nothing here is implemented until the checklist item is built and its acceptance criteria pass. Do not publish this text on the website.

**Scenario:** SaaS application and dashboard  
**Framework:** Static HTML/CSS/JS (Codely Creator compiles multi-page static sites today.)  
**Codely coverage:** Codely Creator can produce 9 of 17 planned sections with the signal-saas kit; the rest come from library components or new code.

## Idea

Expense approvals for small finance teams, without spreadsheets.

## Objectives

- INTERNAL-PLAN: 200 beta sign-ups in 60 days
- Reduce approval time

## Target audience

- Finance leads at 10-50 person companies
- Approvers who use a phone

## Sitemap and page hierarchy

### Marketing home `/`

Explain value and convert to sign-up

| Section | Built by Creator | Recommended components |
| --- | --- | --- |
| navigation | yes | `minimal-sidebar` (M2), `transparent-navbar` (M2) |
| hero | yes | `minimal-serif-editorial-hero` (M2), `grid-spotlight-hero` (M2) |
| feature-rail | yes | `bento-grid-with-live-widgets` (M2), `asymmetric-three-tile-bento` (M2) |
| pricing | yes | `plan-comparison-slider-cards` (M2), `old-way-vs-new-way-cards` (M2) |
| faq | yes | `faq-with-contact-card-sidebar` (M2), `still-have-questions-cta` (M2) |
| cta | yes | `soft-bounce-button` (M2), `feature-accordion-with-image-swap` (M2) |
| footer | yes | `logo-and-newsletter-footer` (M2), `four-column-footer-with-newsletter` (M1) |

### Dashboard `/app/`

Show account state at a glance

| Section | Built by Creator | Recommended components |
| --- | --- | --- |
| navigation | yes | `minimal-sidebar` (M2), `transparent-navbar` (M2) |
| dashboard | no | `mini-progress-stat-tiles` (M2), `usage-quota-meters` (M2) |
| data-table | no | `bulk-select-table` (M2), `slash-breadcrumb` (M2) |
| empty-state | no | `all-caught-up-notifications-state` (M2), `empty-inbox-zero` (M1) |
| error-state | no | `500-server-error-with-retry` (M2), `rate-limit-warning` (M1) |

### Onboarding `/app/onboarding/`

Reach first value quickly

| Section | Built by Creator | Recommended components |
| --- | --- | --- |
| onboarding | no | `feature-tour-spotlight` (M2), `onboarding-checklist-widget` (M2) |
| progress | yes | `animated-progress-bar` (M2), `gradient-goal-thermometer` (M2) |

### Settings `/app/settings/`

Manage account and preferences

| Section | Built by Creator | Recommended components |
| --- | --- | --- |
| settings | no | `plan-selection-card` (M2), `plan-feature-toggle-cards` (M2) |

### Sign in `/sign-in/`

Authenticate

| Section | Built by Creator | Recommended components |
| --- | --- | --- |
| auth | no | `magic-link-login` (M2), `multi-step-signup-flow` (M2) |
| error-state | no | `500-server-error-with-retry` (M2), `rate-limit-warning` (M1) |

## Features and delivery status

| Feature | Status | Note |
| --- | --- | --- |
| Marketing pages | Codely Creator builds and exports this today |  |
| Dashboard, tables, stats and charts UI | Available as Codely library components to copy or export individually |  |
| Authentication and sessions | Needs an external service or backend that the user connects |  |
| Application data, API and permissions | Needs implementation by a developer or coding agent |  |
| Loading, empty and error states | Available as Codely library components to copy or export individually |  |
| Approval queue with bulk approve | Needs implementation by a developer or coding agent | Requested in the brief; not matched to an existing Codely capability. |

## User journeys

- Visitor reads marketing page, signs up, completes onboarding, lands on dashboard
- Member returns, signs in, reviews dashboard, changes a setting

## Design direction

- Map brand colours to tokens (--color-background, --color-surface, --color-text, --color-accent) and check contrast before use.
- Restrained motion, generous spacing, one accent colour.
- Use at most two type families plus a monospace for code.

## Responsive behaviour

- Design mobile first at 360px; verify 390, 768, 1024 and 1440px.
- No horizontal scrolling at 320px.
- Touch targets at least 44 by 44px.
- Navigation collapses to an accessible disclosure menu below 768px.

## Data requirements

- Account, workspace and domain records defined by the product
- Usage metrics for the dashboard

## Integrations

- Auth provider — Configure in the deployment environment. Never commit keys to the repository or the export.
- Database/API — Configure in the deployment environment. Never commit keys to the repository or the export.
- Email — Configure in the deployment environment. Never commit keys to the repository or the export.
- Error monitoring — Configure in the deployment environment. Never commit keys to the repository or the export.

## Accessibility

- WCAG 2.2 AA target: one h1 per page, landmarks, labelled form fields, visible focus.
- Colour contrast 4.5:1 for body text, 3:1 for large text and UI.
- Every animation honours prefers-reduced-motion.
- Images carry meaningful alt text or are marked decorative.
- Automated checks do not replace a manual keyboard and screen reader pass.

## Implementation sequence

1. **S1 Confirm brief, objectives and content inventory**
1. **S2 Set up project and design tokens**
1. **S3 Generate base pages with Codely Creator (signal-saas) and export**
1. **S4 Fill remaining sections from recommended library components**
1. **S5.1 Implement: Application data, API and permissions**
1. **S5.2 Implement: Approval queue with bulk approve**
1. **S6.1 Connect: Authentication and sessions**
1. **S7 Accessibility, responsive and performance pass**
1. **S8 Handover**

## Testing

- npm-free static check: every page has lang, viewport, title and one h1.
- Keyboard-only pass through every journey.
- Viewport sweep 320-1440px with no horizontal overflow.
- Forms: client validation messages, and no simulated success without a configured endpoint.
- Reduced-motion pass with the OS setting enabled.
- Lighthouse or equivalent run recorded with date and device; treat as indicative.

## Export and continuation

- Create the project from the signal-saas kit, customise in Creator, then Export to get a static site ZIP (pages, assets, design tokens, DESIGN.md, DEPENDENCIES.md, blueprint.json).
- Hand AGENTS.md, BLUEPRINT.md and IMPLEMENTATION_CHECKLIST.md to any coding agent. They are provider-neutral.
