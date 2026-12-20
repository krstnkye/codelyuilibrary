# Fern & Clay — project blueprint

> Planning document. Nothing here is implemented until the checklist item is built and its acceptance criteria pass. Do not publish this text on the website.

**Scenario:** E-commerce storefront  
**Framework:** Next.js (Library components export to Next.js; whole projects need an agent port.)  
**Codely coverage:** No Creator kit covers this scenario; build from library components and new code.

## Idea

Small-batch ceramics shop

## Objectives

- First 100 orders

## Target audience

- Gift buyers

## Sitemap and page hierarchy

### Home `/`

Show featured products and offers

| Section | Built by Creator | Recommended components |
| --- | --- | --- |
| navigation | yes | `minimal-sidebar` (M2), `transparent-navbar` (M2) |
| hero | yes | `minimal-serif-editorial-hero` (M2), `grid-spotlight-hero` (M2) |
| product-grid | no | `filterable-product-grid` (M2), `free-shipping-progress-bar` (M2) |
| testimonials | no | `case-study-metric-testimonial` (M2), `infinite-testimonial-marquee` (M2) |
| footer | yes | `income-disclaimer-footer` (M1), `cta-card-overlapping-footer` (M2) |

### Catalog `/shop/`

Browse and filter products

| Section | Built by Creator | Recommended components |
| --- | --- | --- |
| navigation | yes | `minimal-sidebar` (M2), `transparent-navbar` (M2) |
| search | no | `tag-token-search-input` (M2), `voice-search-field` (M2) |
| product-grid | no | `filterable-product-grid` (M2), `free-shipping-progress-bar` (M2) |
| pagination | no | `smart-ellipsis-pagination` (M2), `numbered-pagination-with-ellipsis` (M1) |
| empty-state | no | `empty-cart-state` (M2), `first-project-empty-state` (M2) |
| footer | yes | `income-disclaimer-footer` (M1), `cta-card-overlapping-footer` (M2) |

### Product detail `/product/`

Decide and add to cart

| Section | Built by Creator | Recommended components |
| --- | --- | --- |
| navigation | yes | `minimal-sidebar` (M2), `transparent-navbar` (M2) |
| product-detail | no | `filterable-product-grid` (M2), `free-shipping-progress-bar` (M2) |
| compare | no | `mobile-plan-comparison-switcher` (M2), `product-spec-compare-cards` (M2) |
| faq | yes | `faq-with-contact-card-sidebar` (M2), `glass-faq-cards` (M2) |
| footer | yes | `income-disclaimer-footer` (M1), `cta-card-overlapping-footer` (M2) |

### Cart `/cart/`

Review the order

| Section | Built by Creator | Recommended components |
| --- | --- | --- |
| navigation | yes | `minimal-sidebar` (M2), `transparent-navbar` (M2) |
| cart | no | `filterable-product-grid` (M2), `free-shipping-progress-bar` (M2) |
| empty-state | no | `empty-cart-state` (M2), `first-project-empty-state` (M2) |
| footer | yes | `income-disclaimer-footer` (M1), `cta-card-overlapping-footer` (M2) |

### Checkout `/checkout/`

Pay securely

| Section | Built by Creator | Recommended components |
| --- | --- | --- |
| checkout | no | `filterable-product-grid` (M2), `free-shipping-progress-bar` (M2) |
| error-state | no | `404-glitch-page` (M2), `404-page` (M2) |

## Features and delivery status

| Feature | Status | Note |
| --- | --- | --- |
| Product cards, cart and empty-cart UI | Available as Codely library components to copy or export individually |  |
| Product catalog data and filtering | Needs implementation by a developer or coding agent |  |
| Cart state and persistence | Needs implementation by a developer or coding agent |  |
| Payments and order processing | Needs an external service or backend that the user connects | Use a hosted commerce or payment provider; never handle card data in custom code. |
| Inventory, tax and shipping rules | Needs an external service or backend that the user connects |  |

## User journeys

- Shopper browses catalog, filters, opens product, adds to cart, checks out
- Returning shopper finds an empty cart state with a route back to the catalog

## Design direction

- No brand colours supplied: pick a Creator direction, then confirm with the client.
- Use at most two type families plus a monospace for code.

## Responsive behaviour

- Design mobile first at 360px; verify 390, 768, 1024 and 1440px.
- No horizontal scrolling at 320px.
- Touch targets at least 44 by 44px.
- Navigation collapses to an accessible disclosure menu below 768px.

## Data requirements

- Product catalog (id, title, price, variants, images, stock)
- Orders are owned by the commerce provider

## Integrations

- Commerce platform or payment provider — Configure in the deployment environment. Never commit keys to the repository or the export.
- Transactional email — Configure in the deployment environment. Never commit keys to the repository or the export.
- Analytics (with consent) — Configure in the deployment environment. Never commit keys to the repository or the export.

## Accessibility

- WCAG 2.2 AA target: one h1 per page, landmarks, labelled form fields, visible focus.
- Colour contrast 4.5:1 for body text, 3:1 for large text and UI.
- Every animation honours prefers-reduced-motion.
- Images carry meaningful alt text or are marked decorative.
- Automated checks do not replace a manual keyboard and screen reader pass.

## Implementation sequence

1. **S1 Confirm brief, objectives and content inventory**
1. **S2 Set up project and design tokens**
1. **S3 Build page shells from library components**
1. **S4 Fill remaining sections from recommended library components**
1. **S5.1 Implement: Product catalog data and filtering**
1. **S5.2 Implement: Cart state and persistence**
1. **S6.1 Connect: Payments and order processing**
1. **S6.2 Connect: Inventory, tax and shipping rules**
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

- Collect recommended components from the library (each exports HTML, React, Next.js and other formats) and assemble them in your codebase.
- Hand AGENTS.md, BLUEPRINT.md and IMPLEMENTATION_CHECKLIST.md to any coding agent. They are provider-neutral.
