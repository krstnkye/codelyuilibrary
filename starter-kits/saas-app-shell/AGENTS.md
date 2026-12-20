# Continuing this starter kit (for coding agents and developers)

Provider-neutral instructions. Read `README.md` first.

## Architecture

- Static pages share `assets/tokens.css` → `assets/kit.css` → `assets/kit.js`.
- `kit.js` is one IIFE; each feature checks for its markup (`[data-approvals]`, `form[data-validate]`, `[data-menu-toggle]`, `[data-theme-toggle]`) and does nothing if absent.
- Dashboard states are elements with `data-state="loading|ready|empty|error"`; `show(name)` toggles `hidden`. Keep this contract when connecting an API.

## Rules

1. Change tokens before component CSS. Never hard-code colours in components.
2. Keep one `h1` per page, the skip link, landmarks and `aria-*` attributes when editing markup.
3. Never show success for an action the backend has not confirmed. Replace the "this browser only" toasts with real results, and keep error paths.
4. Put credentials in environment configuration on the server. Never in this folder, never in client JavaScript.
5. Keep every new animation inside the existing `prefers-reduced-motion` rule or add your own.
6. Replace fictional sample data; do not invent customer names or metrics.

## Porting to React or Next.js

- One component per section: `Sidebar`, `Topbar`, `StatCards`, `ApprovalQueue`, `SettingsForm`, `SignInForm`.
- Import `tokens.css` and `kit.css` globally; keep class names.
- Replace `data-state` toggling with a `status` state variable (`'loading' | 'ready' | 'empty' | 'error'`).
- Move the theme script into the document head (Next.js: a small `beforeInteractive` script) to avoid a theme flash.

## Verify before handing back

```bash
node tools/professional-workflows/portability-check.js starter-kits/saas-app-shell   # from the Codely repo
```

Or, outside Codely: serve the folder, open each page at 320, 390 and 1440px, check the console is empty, there is no horizontal scroll, and the `?state=` views render.
