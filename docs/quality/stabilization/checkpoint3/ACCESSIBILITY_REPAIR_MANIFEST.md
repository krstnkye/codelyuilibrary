# Accessibility Repair Manifest and Independent Acceptance

## Repaired shared behavior

1. Enlarged preview dialog: initial focus, modal containment, inert background, accessible name, Escape dismissal, opener restoration, and safe token-authenticated iframe Escape forwarding.
2. Code tabs: named tablists, selected state, `aria-controls`/`aria-labelledby` relationships, roving `tabindex`, arrow/Home/End operation and selected-source export parity.
3. Command menu: valid active-option references, clearing on empty/changed results, live result announcements, bounded keyboard behavior and focus restoration.
4. Account menu: three-pixel, theme-specific high-contrast focus rings; keyboard navigation and Escape restoration preserved.
5. Reduced motion: generated CSS motion stays suppressed/reduced; authentication loading is static while the visible submission message remains.

## Codex 01 integration

Base the integration on a descendant of `529eb9cc226c0a1e09bf996c5c92e4b74429e4f1`. Cherry-pick in this order:

1. `a4d090f06dde7671ca5bb1d6158dda81250a28d6`
2. `caa3631dfcb21854e8b020793e1da7b3230bd305`
3. `9fa0da897e2064e0715f5a23762791dbdeeb57ed`
4. `55c31468cdfce0275c0b3a767e9976b1413fcfd4`
5. `22b9164e21d2233df745a1236f295b37fe24a3a0`
6. `cd9f20f9c28ef1e3d5d1c5f30fcd19d25ee9dc8d`
7. `7493c7a7e0497c74664b94d32b137cb307d14a9c`
8. The following documentation commit.

Resolve semantically if Codex 01 has newer `platform/shell.js`, `platform.css`, `auth/auth.css` or `tests/e2e.js`. Do not replace its durable sign-out implementation. After integration, run `npm test`, `npm run lint`, `npm run check`, `npm run e2e`, the 84-ID motion runner and the three-ID Quality Engine selection.

## Codex 03 independent acceptance

- Confirm the remote contribution branch and commit hashes.
- Rerun the exact three IDs through preview/customization/copy/standalone/ZIP gates.
- Run all 84 motion IDs twice with normal and reduced motion; verify observable timing, not source patterns.
- At 390 and 1440 px, attempt to focus content behind the enlarged preview, then send Escape from inside its sandboxed iframe.
- Exercise format/file tabs by keyboard and compare visible source with clipboard, file download and ZIP output.
- Change command-menu results from populated to empty and confirm the active descendant disappears.
- Measure account-menu focus contrast in dark, midnight and light themes.
- Emulate reduced motion during a delayed sign-in and confirm the static indicator plus readable status.

## Known limitations

- No real screen reader was used.
- The 937 component-factory review warnings remain open and visible.
- Four JavaScript timer components require a future motion-control contract for direct timing adjustments.
- Production remains HOLD until independent acceptance and Codex 01 integration.

