# SaaS app shell — Codely starter kit

A signed-in application shell for SaaS products and MVPs: dashboard, approval queue, settings and sign-in. Plain HTML, CSS and JavaScript. No build step, no dependencies, no external requests.

Codely Creator already builds SaaS marketing pages. This kit covers the part it does not: the application behind the sign-in.

## Run it

The dashboard loads `data/approvals.json`, so serve the folder over HTTP (browsers block data loading from `file://`).

```bash
cd saas-app-shell
npx serve .            # or: python3 -m http.server 8000
```

Open the printed URL. To review the other states, add `?state=empty`, `?state=error` or `?state=slow`.

## What works and what does not

| Works in this kit | Needs your backend |
| --- | --- |
| Responsive shell with a keyboard-accessible mobile menu | Real authentication (the sign-in form validates, then says nothing was sent) |
| Light and dark themes, saved per browser | Saving approvals (bulk approve changes this browser's view only and says so) |
| Loading, ready, empty and error states with retry | Settings sync (settings save to `localStorage` only) |
| Inline form validation with accessible error messages | Notifications |

## Files

| File | Purpose |
| --- | --- |
| `assets/tokens.css` | Colours, type, spacing, radius, motion for light and dark themes. Change these first. |
| `assets/kit.css` | Layout and components. Uses tokens only. |
| `assets/theme.js` | Applies the saved theme before first paint. |
| `assets/kit.js` | Behaviour: theme toggle, mobile menu, data states, bulk select, forms. |
| `data/approvals.json` | Fictional sample data. Replace with your API. |
| `kit.json` | Machine-readable manifest. |
| `AGENTS.md` | Instructions for a coding agent or developer continuing the project. |

## Customise

1. Brand: edit `--color-accent`, `--color-accent-strong`, `--color-accent-soft` and `--color-on-accent` in both themes. Keep 4.5:1 contrast for text.
2. Type: change `--font-sans`. The kit loads no web fonts; add your own `@font-face` if needed.
3. Data: in `assets/kit.js`, replace the `fetch('data/approvals.json')` call with your endpoint. Keep the `show('loading' | 'ready' | 'empty' | 'error')` calls.
4. Remove the demo `?state=` controls and the notice paragraph in `index.html` once real data is connected.

## Accessibility

Built for keyboard and screen reader use: skip link, landmarks, one `h1` per page, labelled controls, a table caption, `aria-busy` while loading, an alert on errors, polite status messages, visible focus and reduced-motion support. These are design intentions checked by automated tests, not a certification. Run a manual keyboard and screen reader pass before launch.

## Browser support

Current Chrome, Edge, Firefox and Safari. Uses `fetch`, `URLSearchParams`, CSS custom properties and grid.

## Security

No credentials, keys or tracking are included. Add secrets only through your hosting environment, never in these files.
