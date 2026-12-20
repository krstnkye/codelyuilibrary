# Codely component explorer and customization UX (Workstream 6)

Revision `9cc93dc`. Sample: Highlighted Pricing Card (`#component/highlighted-pricing-card`), plus gallery-wide observation. Customization architecture belongs to Codex 02 and is not redesigned here.

| Question a user must be able to answer | Answer today | Gap / ID |
|---|---|---|
| What can be customized? | Grouped panel: Colours, Typography (Font), Spacing (Padding), Shape (Radius, Border width, Shadow), Motion where CSS animation exists | Unnamed colours show as hex (PX-10) |
| What cannot? | Not stated | One line (PX-26) |
| Which changes affect the preview? | All. The preview updates live, including the enlarged preview | Good |
| Which changes affect exports? | All formats except Tailwind (verified: `ff3366` present in html/react/tsx/next/systeme, absent from tailwind) | PX-11 |
| How to restore defaults? | Reset button in the panel header. Verified byte-identical restore | Good |
| How to get the final customized code? | ZIP (all formats) or Copy of the **active** tab | PX-02 |
| Variants vs brand kit | “Default / Electric blue / Violet / Cyan” plus “Set an active brand kit to get a variant in your brand” | Good, concise |
| JS-timer resources | No motion controls and no explanation | PX-12 (proposed copy in register) |

Gallery cards: live previews, name, one-line description, category, difficulty and Featured/Tailwind badges, favorite and quick preview on hover. Clear and consistent.
Enlarged preview: titled “Preview of <name>”, viewport and theme switches, close button, Esc. Codex 03 records that focus escapes to the background iframe at 390/1440 (Codex 02 owns).
Code tabs: format tabs plus file tabs (`index.html`, `style.css`) and File/Copy actions. Codex 03 records missing tab–panel relationships (Codex 02).

Proposed microcopy (Codex 02 to place; Claude 02 owns the wording):
- Under the Customize heading: “Changes update the preview and every download. Edit text and layout in Playground.”
- On the Copy button after a change: tooltip “Copies the selected file”. Add a primary “Copy all files”.
- Tailwind tab: “Uses the original design values. Your colour and spacing changes aren’t applied here.”
- JS-timer resources: “This component’s timing is set in its script, so speed controls don’t apply.”
