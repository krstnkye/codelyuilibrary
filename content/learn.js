/* Codely Learning Center — original lessons by the Codely Team.
   Format: {slug, title, level, minutes, summary, related:[componentIds], sections:[{h, p:[], list:[], tip, code:{html,css,js} | {jsx,file}}]}
   Inline markup in text: `code` and **bold** only. */
window.CODELY_LESSONS = [
  {
    slug: 'paste-into-a-page-builder', title: 'Paste a component into any page builder', level: 'Beginner', minutes: 4,
    summary: 'Where HTML, CSS and JavaScript go in Systeme.io, WordPress, Webflow and similar builders, and how to avoid the common mistakes.',
    related: ['neon-glow-button', 'faq-accordion'],
    sections: [
      { h: 'Three parts, one block', p: ['Every Codely component has up to three parts: **HTML** (the structure), **CSS** (the look) and **JavaScript** (the behaviour). Most builders have a "Custom code" or "Raw HTML" block. The simplest way is to paste all three into one block.', 'Use **Copy all** in the Playground: it wraps the CSS in `<style>` and the JavaScript in `<script>` so the result can be pasted as one piece.'] },
      { h: 'Builder by builder', list: ['**Systeme.io:** add a "Raw HTML" element and paste. Use the Systeme.io export for a version that avoids class clashes.', '**WordPress:** use a "Custom HTML" block. Some themes strip `<script>`; if so, add the JavaScript through your theme\'s footer scripts setting.', '**Webflow:** use an "Embed" element. Embeds are limited to 50,000 characters.', '**Wix, Squarespace, Shopify:** use the "Embed code" or "Custom liquid" section. Wix runs embeds in an iframe, so full-width sections may need a fixed height.'] },
      { h: 'A minimal example', p: ['This button works in any builder because it uses one unique class and no outside files.'], code: { html: '<a class="cl-learn-btn" href="#signup">Get the free guide</a>', css: '.cl-learn-btn {\n  display: inline-block;\n  padding: 14px 24px;\n  border-radius: 10px;\n  background: #B9F36B;\n  color: #151719;\n  font: 600 16px/1 system-ui, sans-serif;\n  text-decoration: none;\n}\n.cl-learn-btn:focus-visible { outline: 3px solid #A78BFA; outline-offset: 3px; }' } },
      { tip: 'If the component looks unstyled after pasting, the builder probably removed the `<style>` tag. Put the CSS in the page or site "custom CSS" setting instead.' }
    ]
  },
  {
    slug: 'semantic-html', title: 'Semantic HTML: pick the right element', level: 'Beginner', minutes: 6,
    summary: 'Buttons, links, headings and landmarks do a lot of accessibility work for free. Here is how to choose them.',
    related: ['sign-in-card', 'sticky-blur-navbar'],
    sections: [
      { h: 'Button or link?', p: ['A **link** (`<a href>`) takes you somewhere. A **button** (`<button>`) does something on the current page. A `<div onclick>` does neither properly: it cannot be focused with the keyboard and screen readers do not announce it as clickable.'] },
      { h: 'Headings are an outline', p: ['Use one `<h1>` per page, then `<h2>` for sections and `<h3>` inside them. Do not skip levels to get a smaller font: change the size with CSS instead.'] },
      { h: 'Landmarks', list: ['`<header>` and `<footer>` for the page or a section', '`<nav>` for groups of links, with an `aria-label` if there is more than one', '`<main>` once per page for the primary content', '`<section>` with a heading, `<aside>` for related content'] },
      { h: 'Before and after', p: ['The first version looks the same but is invisible to keyboard users. The second works everywhere.'], code: { html: '<!-- Avoid -->\n<div class="cl-learn-card" onclick="alert(\'Saved\')">Save</div>\n\n<!-- Prefer -->\n<button class="cl-learn-card" type="button">Save</button>', css: '.cl-learn-card {\n  padding: 10px 18px;\n  margin: 6px;\n  border: 1px solid #343A3F;\n  border-radius: 10px;\n  background: #22272B;\n  color: #F5F5F0;\n  font: 500 15px system-ui;\n  cursor: pointer;\n}' } }
    ]
  },
  {
    slug: 'responsive-layouts', title: 'Responsive layouts with Grid and Flexbox', level: 'Beginner', minutes: 7,
    summary: 'Build layouts that adapt to any screen without a pile of media queries.',
    related: ['bento-feature-grid', 'bento-stats-mosaic'],
    sections: [
      { h: 'Flexbox for one direction', p: ['Use Flexbox when items flow in a row **or** a column: nav bars, button groups, a card\'s header. `gap` spaces items without margins, and `flex-wrap: wrap` lets them move to the next line on small screens.'] },
      { h: 'Grid for two directions', p: ['Grid places items in rows **and** columns. The pattern below creates as many columns as fit, each at least 220px wide, with no media queries at all.'], code: { html: '<div class="cl-learn-grid">\n  <div>One</div><div>Two</div><div>Three</div><div>Four</div><div>Five</div>\n</div>', css: '.cl-learn-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));\n  gap: 16px;\n  width: min(900px, 100%);\n  padding: 16px;\n}\n.cl-learn-grid > div {\n  padding: 28px;\n  border-radius: 16px;\n  background: #22272B;\n  border: 1px solid #343A3F;\n  color: #F5F5F0;\n  font: 600 18px system-ui;\n}' } },
      { tip: 'Test with the device buttons above any Codely preview: 360px (small phone), 768px (tablet) and 1280px (laptop) catch most layout problems.' }
    ]
  },
  {
    slug: 'color-contrast', title: 'Colour contrast that passes WCAG', level: 'Beginner', minutes: 5,
    summary: 'What the 4.5:1 and 3:1 ratios mean, and quick ways to fix text that is hard to read.',
    related: ['neon-glow-button'],
    sections: [
      { h: 'The numbers', list: ['**4.5:1** for normal body text (WCAG AA)', '**3:1** for large text (24px, or 19px bold) and for icons and input borders', '**7:1** for the stricter AAA level'] },
      { h: 'Fixing low contrast', p: ['Darken the background or lighten the text until the ratio passes. Grey text on a coloured background is the most common failure. Text on images and gradients needs a solid or semi-transparent layer behind it.', 'The Brand Kits page checks your colour pairs automatically, and the accessibility check flags failing text in any component.'] },
      { h: 'Readable on bright accents', p: ['Bright accents like lime need **dark** text. The example uses near-black on lime, which is about 15:1.'], code: { html: '<p class="cl-learn-pill">Ready to launch</p>', css: '.cl-learn-pill {\n  padding: 8px 16px;\n  border-radius: 999px;\n  background: #B9F36B;\n  color: #151719;\n  font: 600 15px system-ui;\n}' } }
    ]
  },
  {
    slug: 'accessible-forms', title: 'Accessible forms', level: 'Intermediate', minutes: 8,
    summary: 'Labels, errors, autocomplete and focus: the details that make forms usable for everyone.',
    related: ['sign-in-card', 'sign-up-with-password-strength', 'two-factor-code-input'],
    sections: [
      { h: 'Every field needs a label', p: ['A placeholder is not a label: it disappears when you type and is often too light to read. Connect a visible `<label for>` to the input\'s `id`.'] },
      { h: 'Errors people can find', list: ['Show the error text next to the field and connect it with `aria-describedby`', 'Set `aria-invalid="true"` on the field', 'Move focus to the first invalid field when the form is submitted', 'Say what to do, not just what is wrong: "Enter an email like name@example.com"'] },
      { h: 'Help the browser help you', p: ['`autocomplete="email"`, `autocomplete="current-password"` and `inputmode="numeric"` let browsers and password managers fill fields and show the right keyboard on phones.'], code: { html: '<form class="cl-learn-form" novalidate>\n  <label for="lf-email">Email</label>\n  <input id="lf-email" type="email" autocomplete="email" aria-describedby="lf-err" required>\n  <p id="lf-err" class="err" hidden>Enter an email like name@example.com</p>\n  <button type="submit">Subscribe</button>\n</form>', css: '.cl-learn-form { display: grid; gap: 8px; width: min(320px, 90vw); font: 15px system-ui; color: #F5F5F0; }\n.cl-learn-form input { padding: 10px 12px; border-radius: 10px; border: 1px solid #5b636a; background: #151719; color: inherit; }\n.cl-learn-form input[aria-invalid=true] { border-color: #FF7777; }\n.cl-learn-form .err { color: #FF7777; margin: 0; font-size: 13px; }\n.cl-learn-form button { padding: 11px; border: 0; border-radius: 10px; background: #B9F36B; color: #151719; font-weight: 600; }', js: "var f = document.querySelector('.cl-learn-form'), i = f.querySelector('input'), e = f.querySelector('.err');\nf.addEventListener('submit', function (ev) {\n  ev.preventDefault();\n  var bad = !i.checkValidity();\n  i.setAttribute('aria-invalid', String(bad));\n  e.hidden = !bad;\n  if (bad) i.focus();\n});" } }
    ]
  },
  {
    slug: 'keyboard-and-focus', title: 'Keyboard navigation and focus styles', level: 'Intermediate', minutes: 6,
    summary: 'Make every interaction reachable with Tab, Enter, Space and Escape, and always show where focus is.',
    related: ['plus-minus-accordion', 'split-action-button'],
    sections: [
      { h: 'Never remove the outline without a replacement', p: ['`outline: none` on its own hides focus from keyboard users. Use `:focus-visible` to show a clear ring only when the keyboard is in use.'], code: { html: '<button class="cl-learn-focus" type="button">Tab to me</button>', css: '.cl-learn-focus {\n  padding: 12px 20px;\n  border: 1px solid #343A3F;\n  border-radius: 10px;\n  background: #22272B;\n  color: #F5F5F0;\n  font: 600 15px system-ui;\n}\n.cl-learn-focus:focus { outline: none; }\n.cl-learn-focus:focus-visible {\n  outline: 3px solid #A78BFA;\n  outline-offset: 3px;\n}' } },
      { h: 'Expected keys', list: ['**Tab / Shift+Tab** move between controls', '**Enter** activates links and buttons; **Space** activates buttons and checkboxes', '**Escape** closes menus, dialogs and popovers and returns focus to what opened them', '**Arrow keys** move inside tabs, menus and radio groups'] },
      { tip: 'Unplug your mouse for five minutes and try to use your page. Anything you cannot reach is a bug.' }
    ]
  },
  {
    slug: 'reduced-motion', title: 'Animation and reduced motion', level: 'Intermediate', minutes: 5,
    summary: 'Animate with transform and opacity, keep it short, and respect people who ask for less motion.',
    related: ['orbit-dots-loader'],
    sections: [
      { h: 'Cheap properties', p: ['`transform` and `opacity` animate smoothly because the browser does not need to recalculate layout. Animating `width`, `top` or `margin` can stutter on slower phones.'] },
      { h: 'prefers-reduced-motion', p: ['Some people get dizzy or nauseous from motion and turn on "reduce motion" in their system settings. Wrap decorative animation in a media query so it stops for them.'], code: { html: '<div class="cl-learn-float" aria-hidden="true"></div>', css: '.cl-learn-float {\n  width: 64px; height: 64px;\n  border-radius: 16px;\n  background: linear-gradient(135deg, #B9F36B, #A78BFA);\n  animation: cl-learn-bob 2.4s ease-in-out infinite;\n}\n@keyframes cl-learn-bob {\n  50% { transform: translateY(-14px) rotate(6deg); }\n}\n@media (prefers-reduced-motion: reduce) {\n  .cl-learn-float { animation: none; }\n}' } },
      { tip: 'Codely components already include this media query. Check the Accessibility check if you write your own animation.' }
    ]
  },
  {
    slug: 'design-tokens', title: 'Design tokens and brand kits', level: 'Intermediate', minutes: 6,
    summary: 'Store colours, fonts, radius and spacing once as CSS variables, then use them everywhere.',
    related: [],
    sections: [
      { h: 'What a token is', p: ['A design token is a named value: `--color-primary: #3B82F6`. Components use the name instead of the raw value, so changing the brand means changing one line.'] },
      { h: 'Using tokens', code: { html: '<div class="cl-learn-tok">\n  <h3>Starter plan</h3>\n  <p>Everything you need to launch.</p>\n  <button type="button">Choose plan</button>\n</div>', css: ':root {\n  --color-primary: #3B82F6;\n  --color-surface: #131C2E;\n  --color-text: #F4F1EA;\n  --radius-md: 12px;\n}\n.cl-learn-tok {\n  padding: 24px;\n  border-radius: calc(var(--radius-md) * 1.5);\n  background: var(--color-surface);\n  color: var(--color-text);\n  font-family: system-ui;\n}\n.cl-learn-tok button {\n  padding: 10px 18px;\n  border: 0;\n  border-radius: var(--radius-md);\n  background: var(--color-primary);\n  color: #fff;\n  font-weight: 600;\n}' } },
      { tip: 'Create a brand kit on the Brand Kits page and export it as CSS variables, JSON or a Tailwind config.' }
    ]
  },
  {
    slug: 'html-to-react', title: 'From HTML to React', level: 'Intermediate', minutes: 7,
    summary: 'What changes when an HTML component becomes a React component, and how Codely\'s converter handles it.',
    related: ['sign-in-card'],
    sections: [
      { h: 'Attribute names', list: ['`class` becomes `className`, `for` becomes `htmlFor`', 'Inline `style="color: red"` becomes `style={{ color: \'red\' }}`', 'Every tag must close: `<img>` becomes `<img />`', '`onclick="..."` strings are not allowed; use `onClick={handler}`'] },
      { h: 'Behaviour belongs in effects', p: ['Code that runs `document.querySelector` must wait until the component is on the page. Codely puts it in a `useEffect` with a ref, and guards against running twice in React Strict Mode.'], code: { jsx: "import { useEffect, useRef } from 'react';\n\nexport default function Counter() {\n  const ref = useRef(null);\n  useEffect(() => {\n    const btn = ref.current;\n    let n = 0;\n    const onClick = () => { btn.textContent = 'Clicked ' + (++n); };\n    btn.addEventListener('click', onClick);\n    return () => btn.removeEventListener('click', onClick);\n  }, []);\n  return <button ref={ref} type=\"button\" className=\"counter\">Click me</button>;\n}", file: 'Counter.jsx' } },
      { tip: 'For new React code, prefer React state over DOM queries. The converter keeps the original script so behaviour matches exactly.' }
    ]
  },
  {
    slug: 'nextjs-client-components', title: 'Next.js App Router and "use client"', level: 'Advanced', minutes: 6,
    summary: 'Why interactive components need "use client" in the App Router, and where to put CSS.',
    related: [],
    sections: [
      { h: 'Server by default', p: ['In the App Router every component is a **Server Component** unless the file starts with `"use client"`. Server Components cannot use `useEffect`, `useState` or browser APIs.', 'Codely adds `"use client"` only when a component has JavaScript, so static components stay server-rendered.'] },
      { h: 'CSS', p: ['Codely exports each component\'s styles as a plain `.css` file next to the component, imported by the component itself. Next.js allows this for files under `components/`. Class names are prefixed (for example `cl9-`) so they do not clash with your own styles.'] },
      { h: 'Images', p: ['Codely previews use placeholder images. Replace them with your own and consider `next/image` for automatic sizing and lazy loading.'] }
    ]
  },
  {
    slug: 'safe-ai-code', title: 'Using AI-generated code safely', level: 'Advanced', minutes: 6,
    summary: 'A checklist for reviewing code from any AI tool before it reaches real users.',
    related: [],
    sections: [
      { h: 'Treat it like a pull request', list: ['Read every line. AI can invent APIs, classes or packages that do not exist.', 'Never paste API keys into client-side code. Keys belong on a server, in environment variables.', 'Check new dependencies exist and are maintained before installing them.', 'Watch for `innerHTML` with user input, `eval`, and inline event handlers built from strings.'] },
      { h: 'Test it in isolation', p: ['Codely runs every preview in a sandboxed iframe with no access to your cookies, storage or Codely data, and blocks network requests from preview code. Use the preview to see errors before the code ever touches your site.'] },
      { h: 'Check accessibility', p: ['Run the Accessibility check on every AI result. Missing labels, low contrast and skipped headings are the most common problems in generated UI.'] }
    ]
  }
];
