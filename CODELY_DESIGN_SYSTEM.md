# Codely design system

Source of truth: the semantic tokens at the top of `platform.css` (`--c-*`, `--sp-*`, `--radius-*`, ...). This document records them and the rules for using them. No token values were changed in this batch.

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

## Motion

Follow the motion standard in `CODELY_COMPONENT_QUALITY_STANDARD.md`. Platform UI respects both `prefers-reduced-motion: reduce` and `html[data-motion=reduce]`.
