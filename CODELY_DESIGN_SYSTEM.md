# Codely design system

Source of truth: the semantic tokens at the top of `platform.css` (`--c-*`, `--sp-*`, `--radius-*`, ...). This document records them and the rules for using them.

## Brand identity

| Element | Value |
|---|---|
| Name | Codely — The Creative Development Platform for the AI Era |
| Founder | Kristine Danan |
| Taglines | "Built by a creator, for creators." · "Build the unbelievable. Without the complexity." · "Dream it. Design it. Vibe code it. Build it." |
| Mascot | Robot mascot with ten named states (welcome, thinking, happy, etc.), rendered by `CX.mascot()`. Canonical asset: `mascot.webp` (login page). Also featured on About page with ambient glow showcase. |
| Founder portrait | `codely-brand/founder-portrait.webp` (437 x 600, EXIF-stripped). Shown on About page; **not committed to git** pending founder publication approval. |

## Tokens

| Group | Tokens |
|---|---|
| Brand | `--c-primary #B9F36B` (lime), `--c-secondary #A78BFA` (violet), `--c-bg #151719` (charcoal), `--c-text #F5F5F0` (off-white) |
| Surfaces | `--c-bg-2 #1A1D20`, `--c-surface #22272B`, `--c-surface-2 #2B3136`, `--c-elevated #30373D`; borders `--c-border #343A3F`, `--c-border-strong #454C53` |
| Text | `--c-text`, `--c-muted #A3AAB0`, `--c-subtle #899198` |
| Status | success `#86EFAC`, warning `#F5C76B`, error `#FF8A8A`, info `#7DD3FC`; a11y severities critical/serious/moderate/minor |
| Type | UI Inter, display Space Grotesk, code JetBrains Mono; sizes 12, 13, 15, 18, 22, 30, clamp(34–56) |
| Spacing | 4, 8, 12, 16, 20, 24, 32, 40, 48, 64 (`--sp-1`…`--sp-16`) |
| Radius | 8, 12, 16, 24, pill |
| Shadow | sm, md, lg, focus (3 px lime ring) |
| Motion | 80, 150, 220, 360 ms; standard, out, in easings |
| Breakpoints | 480, 768, 1024, 1280, 1536 (app shell also uses 560, 900, 1080) |
| Layers | sticky 30, sidebar 40, dropdown 60, drawer 70, modal 80, palette 85, toast 95, tooltip 100 |

Themes: dark (default), midnight, light; each remaps the semantic tokens only.

## Component standards

### Global header

- Burger toggle, search bar (flex, min 220 px above 560 px), preferences icon (sliders SVG, aria-label), account chip (first name, truncated at 160 px), theme toggle, AI Studio button.
- Search icon and Ctrl+K badge sit inside the search bar; no overlap at any width.
- Top nav links appear only when sidebar is hidden (above 1080 px with collapsed sidebar).
- Admin console and sign-out icons use consistent stroke-width 1.5 SVGs at 18 px.

### Sidebar

- Task groups: DISCOVER (home, components, sections, templates, animations, prompts), CREATE (playground, ai, brand-kits), CHECK & FIX (a11y, checkfix), WORKSPACE (dashboard, projects, collections, favorites, recent, account, settings), LEARN (learn).
- Collapsible secondary groups (Platform guides, More tools) with `<details>` + animated chevron.
- Duotone nav icons: lime path `.a` + violet path `.b` at 18 px viewBox.
- Active state: `.nl.on` with `aria-current="page"`; group containing the active item opens automatically.

### Buttons

- Primary: `.btn.pri` — lime background, charcoal text. One per view.
- Secondary: `.btn` — transparent, border, text color.
- Small: `.btn.sm` — reduced padding, 13 px font.
- All buttons: `<button type="button">`. Navigation uses `<a>`.
- Icon-only: must have `aria-label` and a tooltip.
- Toggle: use `aria-pressed`.
- Disabled: `opacity: 0.5; pointer-events: none`.

### Inputs

- Text inputs: `.inp` — border, 12 px border-radius, `--c-bg` background, focus ring.
- Selects: same styling as inputs, with custom dropdown arrow.
- Code editors: `.code` — monospace, dark background `#0d0f11`, visible border, min-height 180 px (380 px for single full-code), `spellcheck="false"`, associated `<label>`.
- Color inputs: `.colorin` — small square, paired with hex text input.

### Cards

- `.cx-card` — surface background, border, 16 px radius, 20 px padding.
- Recipe cards: preview iframe + title + category badge + action buttons.
- Feature cards: icon/heading/description stack.

### Dropdowns and dialogs

- Dropdowns: z-index 60, surface background, border, 12 px radius, shadow-md.
- Modals: z-index 80, centered, backdrop overlay, 24 px radius, escape to close.
- Drawers: z-index 70, slide from edge, backdrop overlay.

### Tooltips

- z-index 100, charcoal background, off-white text, 8 px radius, 12 px font, max-width 240 px.
- Triggered by hover/focus, appear after 200 ms delay.

### Empty states

- Dashed border, muted text, 13.5 px font, 18 px padding, 12 px radius.
- Content: what this area is, why it is empty, one primary action.
- Never show fake counts or placeholder data.

### Loading states

- Skeleton placeholders: surface-colored rectangles with subtle pulse animation.
- Inline spinners: 16 px circle, `--c-primary` stroke, 600 ms rotation.
- Respect reduced-motion: replace animation with static indicator.

### Error states

- Status color `#FF8A8A`, bordered container, error icon + message + recovery action.
- Toast errors: 4-second auto-dismiss, top-right position, z-index 95.

### Preview panels

- Sandboxed iframes for recipe previews; `allow-scripts` only, no `allow-same-origin`.
- Sticky positioning on wide screens (top: 88 px), static below 1080 px.
- Results panel: `aria-live="polite"`, heading, empty state placeholder.

### Tables

- Full-width, border-collapse, alternating row backgrounds.
- Admin tables: sortable headers, pagination controls, responsive scroll at narrow widths.

### Account interfaces

- Account chip: first name, truncated, avatar initial circle.
- Sign-out: icon + text, bottom of sidebar.
- Member view: account details, subscription status.
- Admin view: member management, search, pagination, role badges.

## Responsive layout

| Breakpoint | Layout changes |
|---|---|
| ≤ 480 px | Single column, full-width cards, stacked inputs |
| ≤ 700 px | About page: single column grids; mascot showcase stacks vertically; founder portrait centers; creator recovery stacks |
| ≤ 768 px | Sidebar hidden by default; mobile header |
| ≤ 900 px | Mobile-only elements hidden |
| ≤ 1080 px | Tool work areas stack vertically; results panel not sticky |
| ≤ 1280 px | Featured grid: 2 columns |
| > 1080 px | Top nav hidden when sidebar visible |

Test at: 320, 360, 390, 768, 1024, 1280, 1440, 1920 px + zoom 100–200%.

## Light and dark modes

- Dark (default): `--c-bg #151719`, `--c-text #F5F5F0`
- Light: remapped semantic tokens; lime remains primary
- Midnight: deeper dark variant
- Toggle via header theme button; persisted in localStorage
- All UI must be tested in both themes; recipe previews inherit the page theme

## Keyboard interaction

- Tab order follows visual layout; skip link to main content.
- Arrow keys for tab bars (Check & Fix tabs), dropdown navigation, sidebar groups.
- Escape closes modals, drawers, dropdowns.
- Enter/Space activates buttons; Enter submits where applicable.
- Focus-visible: 2 px `--c-primary` outline, 2 px offset.

## Motion

Follow the motion standard in `CODELY_COMPONENT_QUALITY_STANDARD.md`. Platform UI respects both `prefers-reduced-motion: reduce` and `html[data-motion=reduce]`.

- Transitions: 80–360 ms durations, ease-out for enters, ease-in for exits.
- Reduced-motion: all `transition-duration` and `animation-duration` set to 0.01 ms.
- Essential feedback (focus rings, state changes) preserved under reduced motion.
- Decorative motion (parallax, continuous rotation, hover lifts) removed under reduced motion.

## Rules

1. Use semantic tokens, never raw hex, in platform UI. Component recipes are the exception because they must work when copied out.
2. Lime is for the single primary action per view and for "on" states. Violet is for AI and secondary emphasis. Do not use both as fills in the same control group.
3. One `<h1>` per page. Eyebrows (small labels above headings) at most once per section; avoid stacking eyebrow + icon + badge.
4. Icon-only buttons need `aria-label` and a tooltip; sidebar icons must be unique per destination.
5. Buttons are `<button type="button">`; navigation is `<a href="#route">`. Toggle buttons use `aria-pressed`.
6. Editors (code inputs) have a visible border, at least 180 px height (380 px for single full-code inputs), `spellcheck="false"` and a label element.
7. Results panels sit beside inputs on wide screens and below them under 1080 px, with an empty state that says what will appear.
8. Empty states: what this is, why it is empty, one primary action. Never fake counts.
9. Data-scope labels: "On this device", "In your account", "Demo", "Unavailable". Every number shown must have one.
10. Header: burger, search (≥ 220 px above 560 px), optional top links only when the sidebar is hidden, preferences, account (first name), theme, AI Studio.
11. Sidebar: task groups (Discover, Create, Check & Fix, Workspace, Learn) and collapsible secondary groups; the group holding the active page opens automatically.
12. Never display fake functionality, mock results, or decorative forms that don't submit.
13. Distinguish available, experimental and future functionality with status badges.
