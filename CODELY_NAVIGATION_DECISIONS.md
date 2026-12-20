# Codely navigation decisions

Owner: Claude 02 (Product Experience and Beta Readiness Lead). Status: **proposal for founder review**. Production remains **HOLD**.

Four proposed consolidations require a founder decision because they affect brand identity or remove a named destination from the primary navigation. Each section presents the current state, the proposed change, advantages, disadvantages and a recommendation.

Companion: [Product experience architecture](CODELY_PRODUCT_EXPERIENCE_ARCHITECTURE.md) §4 · [Proposed 17-item navigation](CODELY_NAVIGATION_STRUCTURE.md).

---

## Decision 1: Merge Codely Studio + Unified Studio → Studio

### Current state

Two sidebar entries lead to two different landing pages for the same set of creative tools:

| Entry | Route | What it shows |
|---|---|---|
| **Codely Studio** | `#create/studio` | Grid of tool cards: Gradient Maker, Background Maker, Motion Studio, Motion Director, Codely 2050, Design Atlas, Reference Studio, Workflow Packs |
| **Unified Studio** | `#create/unified` | Same tools plus a "My designs" vault browser (saved gradients, backgrounds, tokens). Different copy: "Your unified creative workspace" |

Both open the same tools when a card is clicked. The only capability unique to Unified Studio is the vault browser.

### Proposed consolidation

Keep one entry: **Studio** at `#create/studio`. Incorporate the vault browser ("My designs") from Unified Studio into it. Redirect `#create/unified` to `#create/studio`.

### Advantages

- Eliminates the most visible duplication in the sidebar (two entries side by side that do the same thing)
- "Studio" is shorter, clearer and matches the tool names (Gradient Maker, Background Maker)
- The vault browser becomes discoverable inside Studio rather than hidden behind a second, identically-named landing

### Disadvantages

- "Unified Studio" may carry brand meaning the founder intended (the name suggests a deliberate unification of tools)
- If Unified Studio was planned as a progressive replacement, removing it prematurely could disrupt a rollout

### Recommendation

**Merge.** The vault browser is a feature, not a product. One landing page with the tools and a "My designs" tab is clearer than two landing pages.

---

## Decision 2: Merge Motion Studio + Motion Director → Motion (tabs)

### Current state

Two sidebar entries for motion-related tools:

| Entry | Route | What it shows |
|---|---|---|
| **Motion Studio** | `#create/motion` | Animation presets, timeline editor, easing curves |
| **Motion Director** | `#create/director` | Motion "personality" profiles (Calm, Energetic, Playful, etc.) and per-component motion rules |

Both share the page header and visual language. Motion Director extends Motion Studio by adding higher-level motion planning.

### Proposed consolidation

One entry: **Motion** at `#create/motion` with two tabs: "Presets & timeline" (current Motion Studio) and "Personality profiles" (current Motion Director). Redirect `#create/director` to `#create/motion?tab=profiles`.

### Advantages

- Reduces sidebar items by one
- Makes the relationship between presets and profiles obvious (they are two levels of the same concept)
- Matches how other tools work (Gradient Maker doesn't have a separate "Gradient Director")

### Disadvantages

- "Motion Director" is a distinctive name that positions the feature as a planning tool rather than a preset picker
- Users who bookmarked `#create/director` need a redirect (not a problem technically, but the URL changes)

### Recommendation

**Merge.** The personality profiles are a view of motion presets, not a separate product. The redirect preserves access.

---

## Decision 3: Merge Brand Kits + Design Atlas → Brand kits (with Atlas as the editor)

### Current state

Two related but disconnected token systems:

| Entry | Route | What it stores | How it exports |
|---|---|---|---|
| **Brand Kits** | `#brand-kits` (Workspace section) | Named palettes, type stacks, border radius, shadows. Applied to component previews via Customize | JSON export in Settings |
| **Design Atlas** | `#create/atlas` (Create section) | Palette, type, spacing, radius, shadow, contrast. Live preview. Exports CSS/JSON tokens | Separate export; no connection to Brand Kits |

A member who builds tokens in Design Atlas cannot apply them to Brand Kits, and vice versa. The name "Design Atlas" suggests an inspiration library (mapping the design landscape), but the actual tool is a token builder.

### Proposed consolidation

Keep **Brand kits** at `#brand-kits` as the primary workspace for tokens. Rename Design Atlas to **Design tokens** and make it the editor view: "Save" in Design tokens writes a brand kit. Redirect `#create/atlas` to `#brand-kits?edit=new`.

### Advantages

- Ends the split storage problem: one place to find, edit and apply tokens
- "Design tokens" describes the tool accurately; "Atlas" does not
- Brand kits gain a visual builder that Design Atlas already has, without building new UI

### Disadvantages

- "Design Atlas" is a brand name from the master spec. Renaming it may conflict with the full-platform vision if Atlas was meant to become an inspiration library later
- Existing saved Atlas tokens would need a migration path to the Brand Kits format (or a compatibility layer)
- Codex 01 (storage) and Codex 02 (UI) both need to coordinate

### Recommendation

**Merge, with a staged approach.** Phase 1 (P1): rename Design Atlas to "Design tokens" in the navigation. Phase 2 (P2): wire "Save" to create a brand kit. The underlying data can stay separate until a shared token format is agreed. If the founder wants to preserve "Atlas" as a name for a future inspiration library, the token builder should simply be renamed now.

---

## Decision 4: Move Classic (Code Library, Explorer, Reference Studio, Recently Used) under More tools

### Current state

Four sidebar entries in the "Classic" group duplicate the Components view:

| Entry | Route | What it does | Unique capability |
|---|---|---|---|
| **Code Library** | `#library` | Paginated list of components (older UI: "Page 1 of 92", Back button) | None (subset of Components) |
| **Explorer** | `#explore` | Visual browse by category (older UI) | None (category filter exists in Components) |
| **Reference Studio** | `#create/reference` | Full-width category browser (flatter legacy look) | None |
| **Recently Used** | `#recent` | Components the user has opened | Unique filter (can be a sort in Components) |

**Find My Component** (`#finder`) is also in this group and has one unique capability: a 5-question wizard that narrows down the right component.

### Proposed consolidation

Move all five entries out of the primary sidebar and into a **More tools** disclosure at the bottom. Promote the "Help me choose" wizard (from Find My Component) as an inline option within Components. Add a "Recently used" sort/filter to Components. No routes are deleted; all hashes keep working.

### Advantages

- Removes 5 entries from the sidebar (the largest single reduction)
- Preserves the Classic experience for members who prefer it (accessible under More tools)
- The wizard and recently-used filter are surfaced where they matter most (inside Components)

### Disadvantages

- Long-time members who navigate by Code Library or Explorer daily will need to find them under More tools
- "Classic" is a brand memory; hiding it may feel like abandoning early adopters
- The transition needs clear signposting ("Looking for Code Library? It's under More tools")

### Recommendation

**Move to More tools.** The Classic views add no capability that Components lacks, and they consume 5 of the 44 sidebar slots. A toast or one-time redirect notice ("Code Library has moved to More tools") addresses the transition. The founder should confirm that this doesn't conflict with the brand identity of the Classic experience.

---

## Summary of decisions needed

| # | Merge | Recommendation | Founder sign-off needed? |
|---|---|---|---|
| 1 | Studio + Unified Studio → **Studio** | Merge | Yes (brand naming) |
| 2 | Motion Studio + Motion Director → **Motion** (tabs) | Merge | Yes (product naming) |
| 3 | Brand Kits + Design Atlas → **Brand kits** + "Design tokens" editor | Merge (staged) | Yes (Atlas is in the master spec) |
| 4 | Classic group → **More tools** | Move | Yes (brand memory) |
