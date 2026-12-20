# Creative Innovation Roadmap — workflow delta

The canonical creative roadmap is [docs/product-experience/INNOVATION_ROADMAP.md](https://github.com/krstnkye/codelyuilibrary/blob/claude/claude02-innovation-roadmap/docs/product-experience/INNOVATION_ROADMAP.md) on `claude/claude02-innovation-roadmap` (8f4fce3: Design Genome G1, motion M1/M2, Studio merge S1/S2, Codely 2050 F1). This file does not repeat it. It adds only the items that professional workflows need, so that the blueprint can recommend creative sections that actually ship.

Rule for every item: practical use, configurable through tokens (the Design Genome motion/type layers, not a new token system), reduced-motion and low-power fallbacks, lazy loading, and a demo that passes Portability P2.

| ID | Item | Practical use | Builds on | Done when |
| --- | --- | --- | --- | --- |
| W1 | **Exportable Codely 2050 starter kit**: one flagship blueprint built as a real site with a static fallback page | Immersive launch page users can ship (closes PW-11) | F1, Flagship Starter Kit gate | P2 with and without WebGL; under 200 KB JS before the scene loads; reduced-motion shows full content statically |
| W2 | **Interactive product demonstration section** for Creator: keyboard-operable step-through of a product UI | SaaS, product launch, startup MVP scenarios | Creator block contract, Genome motion tokens | Works without JS as a static sequence; blueprint section kind `product-demo` added only when shipped |
| W3 | **Data storytelling section**: chart with a table twin and a generated text summary | Corporate, SaaS, education | charts (30) + tables (35) categories | Table alternative always present; numbers come from user data, never invented |
| W4 | **Motion tokens in starter kits**: kits read `--motion-*` from the Genome CSS output | Kits and Creator exports move the same way | G1 `toCSS()` | SaaS app shell switched to Genome variables with no visual regression |

Ordering: W4 first (cheap, proves the Genome contract in a kit), then W2, W1, W3. All after URC-01 except W4, which touches only `starter-kits/`.

