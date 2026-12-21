/* Codely Prompts — original, reusable instructions for AI tools, written by the Codely Team.
   Format: {id, title, category, use, summary, tags:[], variables:[{key, label, example}], prompt, related:[componentIds]}
   Variables appear in the prompt as {{key}}. core/prompts.js fills them in (browser and server).
   Only reviewed prompts belong here: Codely AI drafts never become official prompts automatically. */
(function (root) {
  root.CODELY_PROMPTS = [
    {
      id: 'ui-component-from-brief', title: 'Build one UI component from a short brief', category: 'Components', use: 'Any AI coding tool',
      summary: 'Turns a one-line idea into a single accessible, responsive component with separate HTML, CSS and JavaScript.',
      tags: ['component', 'html', 'css', 'accessible'],
      variables: [{ key: 'component', label: 'Component', example: 'pricing card with a monthly/yearly toggle' }, { key: 'style', label: 'Visual style', example: 'dark glassmorphism with a lime accent' }, { key: 'platform', label: 'Where it will be pasted', example: 'Systeme.io Raw HTML block' }],
      prompt: 'Build a {{component}} as one self-contained UI component.\nStyle: {{style}}.\nIt will be pasted into: {{platform}}.\n\nRequirements:\n- Give three separate code blocks: HTML, CSS, JavaScript (omit JavaScript if not needed).\n- Prefix every class with a short unique prefix so it cannot clash with the page.\n- Use semantic HTML, visible focus styles, labels for every control and a colour contrast of at least 4.5:1 for text.\n- Make it responsive down to 360px wide and respect prefers-reduced-motion.\n- No external libraries, fonts or images unless I ask.\n- After the code, list in one line each: what to customise and where to paste each part.',
      related: ['glass-pricing-card', 'neon-glow-button']
    },
    {
      id: 'landing-page-outline', title: 'Plan a landing page section by section', category: 'Pages', use: 'ChatGPT, Claude, Gemini',
      summary: 'Gets a clear section order and copy goals for a landing page before any code is written.',
      tags: ['landing page', 'structure', 'conversion', 'plan'],
      variables: [{ key: 'offer', label: 'What you sell', example: 'an online course on budgeting for freelancers' }, { key: 'audience', label: 'Audience', example: 'Filipino freelancers aged 22 to 35' }, { key: 'goal', label: 'Main action', example: 'join the waitlist' }],
      prompt: 'I am building a landing page for {{offer}}. The audience is {{audience}}. The one action I want visitors to take is: {{goal}}.\n\nPlan the page section by section. For each section give:\n1. Section name (for example hero, problem, features, proof, pricing, FAQ, final call to action)\n2. The single job of that section in one sentence\n3. A headline draft and a one-line supporting text\n4. The kind of UI component that fits (card grid, accordion, comparison table and so on)\n\nKeep it to at most 8 sections. Do not invent testimonials, numbers or client names: mark where real proof must go.',
      related: []
    },
    {
      id: 'restyle-existing-component', title: 'Restyle a component without breaking it', category: 'Components', use: 'Any AI coding tool',
      summary: 'Changes the look of code you already have while keeping its structure, behaviour and accessibility.',
      tags: ['restyle', 'theme', 'css', 'remix'],
      variables: [{ key: 'direction', label: 'New look', example: 'soft pastel, rounded, friendly' }, { key: 'keep', label: 'Must stay the same', example: 'the HTML structure and the class names' }],
      prompt: 'Restyle the component below. New visual direction: {{direction}}.\nKeep exactly the same: {{keep}}, all behaviour, all accessibility attributes and the focus styles.\nChange only CSS (and inline SVG colours if needed). Return the full new CSS, then a short list of what changed.\n\n[paste your HTML, CSS and JavaScript here]',
      related: []
    },
    {
      id: 'focused-website-change', title: 'Make one focused website change', category: 'Code review', use: 'Any AI coding tool',
      summary: 'Creates a bounded modification brief that preserves the rest of an existing website.',
      tags: ['existing website', 'targeted edit', 'preserve', 'implementation'],
      variables: [{ key: 'change', label: 'Requested change', example: 'replace the hero headline and make the primary action clearer' }, { key: 'target', label: 'Exact target', example: 'the homepage hero only' }, { key: 'preserve', label: 'What must stay unchanged', example: 'navigation, forms, analytics, responsive layout and all other pages' }],
      prompt: 'Modify this existing website with one bounded change: {{change}}.\nTarget only: {{target}}.\nPreserve: {{preserve}}.\n\nInspect the current implementation before editing. Reuse its components and design tokens. Do not rewrite unrelated files, replace working infrastructure or change content outside the target. Show a concise proposed-change summary, then the exact implementation. Finish with focused tests for the changed behavior and a list of files touched.\n\n[paste or attach the relevant current files here]',
      related: []
    },
    {
      id: 'continue-unfinished-project', title: 'Continue an unfinished development project', category: 'Code review', use: 'Claude Code, ChatGPT Codex, Cursor, Gemini CLI, Windsurf or another coding agent',
      summary: 'Produces a safe continuation brief grounded in the current repository state and documented constraints.',
      tags: ['continuation', 'handoff', 'existing project', 'checkpoint'],
      variables: [{ key: 'outcome', label: 'Next required outcome', example: 'finish the responsive project editor and verify export' }, { key: 'checkpoint', label: 'Known checkpoint', example: 'the latest committed branch and progress document' }, { key: 'constraints', label: 'Important constraints', example: 'preserve existing schemas, do not deploy, and avoid unrelated redesigns' }],
      prompt: 'Continue the existing project toward this outcome: {{outcome}}.\nStart from: {{checkpoint}}.\nConstraints: {{constraints}}.\n\nBefore editing, inspect Git status, repository instructions, current tests, progress notes and the files directly involved. Identify completed work and do not repeat it. Preserve uncommitted and unrelated changes. Implement the smallest coherent next batch, run focused tests plus the relevant integration checks, then report: files changed, test evidence, remaining blockers and the exact continuation point. Do not claim integrations or deployment that were not verified.',
      related: []
    },
    {
      id: 'fix-broken-code', title: 'Find and fix what is broken', category: 'Code review', use: 'Any AI coding tool',
      summary: 'A careful debugging prompt that asks for the cause of each bug before the fix.',
      tags: ['debug', 'fix', 'error', 'bug'],
      variables: [{ key: 'symptom', label: 'What goes wrong', example: 'the menu does not open on mobile' }, { key: 'where', label: 'Where it runs', example: 'WordPress Custom HTML block, Chrome on Android' }],
      prompt: 'This code has a problem: {{symptom}}. It runs in: {{where}}.\n\nPlease:\n1. List each real problem you find with its cause in one sentence.\n2. Give the corrected code in full, changing only what is needed.\n3. Tell me how to check that the fix works.\nDo not rewrite parts that already work and do not add new features.\n\n[paste your code here]',
      related: []
    },
    {
      id: 'accessibility-review', title: 'Accessibility review with priorities', category: 'Code review', use: 'Any AI coding tool',
      summary: 'Reviews code against common WCAG problems and orders the fixes by impact.',
      tags: ['accessibility', 'a11y', 'wcag', 'review'],
      variables: [{ key: 'component', label: 'What the code is', example: 'a signup form with three fields' }],
      prompt: 'Review this {{component}} for accessibility.\nCheck: labels and names, keyboard use and focus order, visible focus, colour contrast, headings and landmarks, ARIA used correctly (or not needed), motion and prefers-reduced-motion, error messages.\n\nGive a list ordered from most to least important. For each item: the problem, who it affects, and the exact code change. End with what must still be tested by hand with a keyboard and a screen reader.\n\n[paste your code here]',
      related: []
    },
    {
      id: 'convert-to-react', title: 'Convert HTML/CSS/JS to a React component', category: 'Code conversion', use: 'Any AI coding tool',
      summary: 'Converts plain code into a clean React (or TypeScript React) component with state instead of DOM queries.',
      tags: ['react', 'tsx', 'convert', 'jsx'],
      variables: [{ key: 'language', label: 'Target', example: 'TypeScript React' }, { key: 'styling', label: 'Styling approach', example: 'a CSS module' }],
      prompt: 'Convert the code below into one {{language}} function component.\n- Replace querySelector and event listeners with React state, refs and props.\n- Styling: {{styling}}. Keep the same look.\n- Keep every accessibility attribute; use htmlFor and className.\n- Expose the texts and colours a user would change as props with sensible defaults.\n- Return the component file and the style file, then one example of how to use it.\n\n[paste your HTML, CSS and JavaScript here]',
      related: []
    },
    {
      id: 'tailwind-version', title: 'Rewrite a component with Tailwind CSS', category: 'Code conversion', use: 'Any AI coding tool',
      summary: 'Rebuilds a component using Tailwind utility classes while keeping the same design.',
      tags: ['tailwind', 'convert', 'utility css'],
      variables: [{ key: 'version', label: 'Tailwind version', example: 'Tailwind CSS v4' }],
      prompt: 'Rewrite this component with {{version}} utility classes only. Keep the same layout, colours (use arbitrary values where the palette has no match), spacing and states (hover, focus-visible, disabled). Add motion-reduce: variants for any animation. Return only the HTML, then list any custom CSS that could not be expressed as utilities.\n\n[paste your code here]',
      related: []
    },
    {
      id: 'color-palette', title: 'Create an accessible colour palette', category: 'Design', use: 'ChatGPT, Claude, Gemini',
      summary: 'Produces a small, named colour palette with contrast notes, ready to paste as CSS variables.',
      tags: ['color', 'palette', 'brand', 'contrast', 'design'],
      variables: [{ key: 'brand', label: 'Brand or project', example: 'a calm meditation app' }, { key: 'mood', label: 'Mood', example: 'calm, trustworthy, a little playful' }, { key: 'mode', label: 'Light or dark', example: 'dark' }],
      prompt: 'Create a colour palette for {{brand}}. Mood: {{mood}}. Main theme: {{mode}}.\nGive: background, surface, border, text, muted text, primary, primary text, accent, success, warning and danger, as hex values and as CSS custom properties in :root.\nFor each text/background pair state the contrast ratio and whether it passes WCAG AA. Explain the choice of primary colour in one sentence.',
      related: []
    },
    {
      id: 'font-pairing', title: 'Pick a font pairing and type scale', category: 'Design', use: 'ChatGPT, Claude, Gemini',
      summary: 'Suggests free font pairings and a responsive type scale in CSS.',
      tags: ['typography', 'font', 'type scale', 'design'],
      variables: [{ key: 'project', label: 'Project', example: 'a portfolio for a wedding photographer' }, { key: 'feel', label: 'Feel', example: 'elegant but easy to read' }],
      prompt: 'Suggest three font pairings (heading + body) for {{project}} that feel {{feel}}. Use only fonts that are free for commercial use and say where each is available.\nFor the best pairing, give a responsive type scale as CSS (clamp() values for h1 to h4, body and small text), recommended line heights and the font-weight to use for each level.',
      related: []
    },
    {
      id: 'microcopy-buttons', title: 'Write clear button and form microcopy', category: 'Copywriting', use: 'ChatGPT, Claude, Gemini',
      summary: 'Writes labels, helper texts and error messages that are short, specific and friendly.',
      tags: ['copy', 'microcopy', 'forms', 'buttons', 'ux writing'],
      variables: [{ key: 'flow', label: 'The flow', example: 'creating an account for an online shop' }, { key: 'tone', label: 'Tone', example: 'friendly and direct' }],
      prompt: 'Write the microcopy for {{flow}}. Tone: {{tone}}.\nInclude: button labels (verbs, at most 3 words), field labels, helper texts, three likely error messages with how to fix them, a success message and an empty state.\nAvoid jargon and blame ("invalid", "illegal"). Present it as a table: element, text, note.',
      related: []
    },
    {
      id: 'hero-headlines', title: 'Hero headline options', category: 'Copywriting', use: 'ChatGPT, Claude, Gemini',
      summary: 'Ten headline and subheadline pairs for a hero section, grouped by angle.',
      tags: ['headline', 'hero', 'copy', 'landing page'],
      variables: [{ key: 'offer', label: 'Offer', example: 'a website template shop for coaches' }, { key: 'audience', label: 'Audience', example: 'life and business coaches starting online' }],
      prompt: 'Write 10 hero headline + subheadline pairs for {{offer}}, aimed at {{audience}}.\nGroup them by angle: outcome, pain, speed, identity, curiosity (two each). Headlines at most 9 words, subheadlines at most 20 words. No invented numbers, awards or customer names. Mark the two you think are strongest and say why in one line each.',
      related: []
    },
    {
      id: 'animation-concept', title: 'Design a tasteful UI animation', category: 'Motion', use: 'Any AI coding tool',
      summary: 'Gets a motion concept with timings, easing and reduced-motion handling, then the CSS.',
      tags: ['animation', 'motion', 'transition', 'css'],
      variables: [{ key: 'element', label: 'What moves', example: 'cards appearing as the user scrolls' }, { key: 'feel', label: 'Feel', example: 'smooth and subtle, not bouncy' }],
      prompt: 'Design an animation for {{element}}. It should feel {{feel}}.\nFirst describe the motion in 3 to 5 steps with durations (ms) and easing curves. Then write it with CSS (and minimal JavaScript only if needed, such as IntersectionObserver). Animate only transform and opacity. Include a prefers-reduced-motion rule that removes the movement but keeps the content visible.',
      related: []
    },
    {
      id: 'systeme-section', title: 'Make a section that works in Systeme.io', category: 'Platforms', use: 'Any AI coding tool',
      summary: 'Builds a section that survives Systeme.io Raw HTML blocks: scoped styles, no clashes, mobile-ready.',
      tags: ['systeme.io', 'raw html', 'section', 'funnel'],
      variables: [{ key: 'section', label: 'Section', example: 'a 3-step "how it works" section' }, { key: 'colors', label: 'Brand colours', example: '#0F172A background, #22C55E accent' }],
      prompt: 'Build {{section}} for a Systeme.io funnel page, to paste into one Raw HTML element.\nBrand colours: {{colors}}.\n- Put the CSS in a <style> tag and the JavaScript (if any) in a <script> tag in the same snippet.\n- Scope every selector under one unique wrapper class so it cannot clash with Systeme.io styles.\n- Use full width with an inner max-width container, and make it work on mobile (360px).\n- No external files. Keep the whole snippet under 15,000 characters.',
      related: []
    },
    {
      id: 'wordpress-block', title: 'Make a WordPress-safe custom HTML block', category: 'Platforms', use: 'Any AI coding tool',
      summary: 'Writes a component that works in a WordPress Custom HTML block, including when themes strip scripts.',
      tags: ['wordpress', 'custom html', 'block'],
      variables: [{ key: 'component', label: 'Component', example: 'an FAQ accordion' }],
      prompt: 'Write {{component}} for a WordPress Custom HTML block.\n- Scope all CSS under one unique wrapper class.\n- Prefer HTML/CSS-only behaviour (details/summary, :checked) so it still works if the theme strips <script>.\n- If JavaScript is needed, give it separately and explain how to add it with the theme footer scripts setting.\n- Do not rely on jQuery.',
      related: ['faq-accordion']
    },
    {
      id: 'product-mockup-image', title: 'Describe a clean product mockup image', category: 'Images', use: 'Image generators',
      summary: 'An image prompt for a simple device mockup that shows your design, with layout and lighting spelled out.',
      tags: ['image', 'mockup', 'device', 'hero image'],
      variables: [{ key: 'device', label: 'Device', example: 'a laptop at a slight angle' }, { key: 'screen', label: 'What is on the screen', example: 'a dark dashboard with lime charts' }, { key: 'setting', label: 'Background', example: 'a soft gradient studio background, violet to black' }],
      prompt: 'A clean, realistic product mockup of {{device}}, showing {{screen}} on the screen. Setting: {{setting}}. Soft studio lighting, gentle reflections, shallow depth of field, centred composition with empty space on the left for a headline. No text, no logos, no people, no watermarks. Wide 16:9 format.',
      related: []
    },
    {
      id: 'review-my-page', title: 'Get an honest review of a page design', category: 'Design', use: 'ChatGPT, Claude, Gemini (with a screenshot)',
      summary: 'Asks for specific, prioritised feedback on a page instead of general praise.',
      tags: ['review', 'feedback', 'design', 'ux'],
      variables: [{ key: 'page', label: 'The page', example: 'my sales page for a cooking class' }, { key: 'goal', label: 'Its goal', example: 'get people to book a seat' }],
      prompt: 'Review {{page}} (screenshot attached). Its goal is to {{goal}}.\nBe specific and honest. Give the 5 most important improvements, ordered by impact, each with: what you see, why it hurts the goal, and the exact change. Then list what already works well in at most three bullets. Cover hierarchy, clarity of the call to action, readability, spacing, trust and mobile layout.',
      related: []
    },
    {
      id: 'responsive-navigation', title: 'Build accessible responsive navigation', category: 'Components', use: 'Any AI coding tool',
      summary: 'Creates navigation that works with a keyboard, screen reader, touch and small screens without relying on a framework.',
      tags: ['navigation', 'responsive', 'accessibility', 'menu'],
      variables: [{ key: 'nav_type', label: 'Navigation type', example: 'a product header with logo, five links and one call to action' }, { key: 'platform', label: 'Where it will run', example: 'a plain HTML marketing site' }],
      prompt: 'Build {{nav_type}} for {{platform}}.\nReturn separate HTML, CSS and JavaScript blocks. Use a real nav landmark, a labelled menu button with aria-expanded and aria-controls, logical tab order, Escape to close, focus-visible styles and a 44px minimum touch target. Keep the current page visible with aria-current. Prevent layout overflow at 360px and close the mobile menu after a link is chosen. Include a prefers-reduced-motion fallback. Use no framework or external dependency.',
      related: []
    },
    {
      id: 'accessible-form-from-fields', title: 'Build an accessible form from a field list', category: 'Components', use: 'Any AI coding tool',
      summary: 'Turns a list of fields into a usable form with clear validation, recovery and success states.',
      tags: ['form', 'validation', 'accessibility', 'states'],
      variables: [{ key: 'goal', label: 'Form goal', example: 'request a project estimate' }, { key: 'fields', label: 'Fields needed', example: 'name, email, project type, budget range and message' }, { key: 'platform', label: 'Platform', example: 'a WordPress Custom HTML block' }],
      prompt: 'Build a form whose goal is to {{goal}} with these fields: {{fields}}. It will run in {{platform}}.\nUse visible labels, correct input types and autocomplete values, helpful descriptions and one clear submit button. Show inline errors next to their fields, move focus to an error summary after a failed submit, preserve entered values and provide a clear success state. Do not claim that data was sent unless a real endpoint is provided. Return scoped HTML, CSS and minimal JavaScript, responsive to 360px.',
      related: []
    },
    {
      id: 'dashboard-widget-from-data', title: 'Design a dashboard widget around a decision', category: 'Components', use: 'ChatGPT, Claude, Gemini',
      summary: 'Produces a focused dashboard widget that helps someone decide or act instead of displaying decorative metrics.',
      tags: ['dashboard', 'data', 'chart', 'decision'],
      variables: [{ key: 'data', label: 'Available data', example: 'weekly signups, trial conversions and cancellations' }, { key: 'decision', label: 'Decision it supports', example: 'which onboarding step needs attention' }],
      prompt: 'Design one dashboard widget using {{data}} to help a user decide {{decision}}.\nDefine the primary question, the minimum data needed, the best display (number, table or chart) and one useful action. Include loading, empty, stale-data and error states. Explain the accessible text alternative for any chart and how keyboard users reach details. Do not invent sample performance numbers; label any illustrative values clearly. End with a compact HTML structure and the data shape it expects.',
      related: []
    },
    {
      id: 'page-wireframe-from-content', title: 'Turn real content into a page wireframe', category: 'Pages', use: 'ChatGPT, Claude, Gemini',
      summary: 'Organises supplied content into a responsive page without inventing proof, claims or extra sections.',
      tags: ['wireframe', 'content', 'information architecture', 'page'],
      variables: [{ key: 'page', label: 'Page type', example: 'a service page for brand identity design' }, { key: 'audience', label: 'Audience', example: 'small business owners preparing to launch' }, { key: 'content', label: 'Content you already have', example: 'service overview, process, deliverables, timeline, price range and contact link' }],
      prompt: 'Create a low-fidelity content wireframe for {{page}}, for {{audience}}. Use only this supplied content: {{content}}.\nOrder the sections by the questions a visitor needs answered. For each section give its purpose, heading, content blocks and mobile stacking order. Identify missing information as a question for me instead of inventing it. Include one primary action, useful landmarks, a logical heading hierarchy and the empty/error states for any dynamic block.',
      related: []
    },
    {
      id: 'onboarding-flow-plan', title: 'Plan a short onboarding flow', category: 'Pages', use: 'ChatGPT, Claude, Gemini',
      summary: 'Designs a focused first-run journey that gets users to one meaningful success without unnecessary steps.',
      tags: ['onboarding', 'activation', 'flow', 'ux'],
      variables: [{ key: 'product', label: 'Product', example: 'a website component library for freelancers' }, { key: 'user', label: 'New user', example: 'a designer who knows basic HTML' }, { key: 'success', label: 'First meaningful success', example: 'copying and customizing a component that works on their site' }],
      prompt: 'Plan onboarding for {{product}}. The new user is {{user}} and their first meaningful success is {{success}}.\nUse at most 4 steps. For each step give the user goal, screen content, primary action, what can be skipped and how progress is saved. Include first-run, returning, no-data, error and completion states. Ask only for information required for the first success; defer preferences that can be learned later. Finish with one measurable activation event.',
      related: []
    },
    {
      id: 'feature-state-inventory', title: 'Design loading, empty, error and success states', category: 'Pages', use: 'ChatGPT, Claude, Gemini',
      summary: 'Fills the overlooked states of a feature with useful copy, recovery actions and accessible behaviour.',
      tags: ['empty state', 'error state', 'loading', 'success', 'ux'],
      variables: [{ key: 'feature', label: 'Feature', example: 'a saved component collection' }, { key: 'context', label: 'User context', example: 'a first-time user building a client landing page' }],
      prompt: 'Design the complete state inventory for {{feature}} in this context: {{context}}.\nCover first use, empty, loading, partial data, offline, permission denied, validation error, server error, success and destructive-action confirmation. For each state give: what happened, the exact user-facing copy, primary recovery action, secondary action and accessibility behaviour for focus or live announcements. Keep the tone direct and never blame the user. Do not show a success state unless the action is confirmed.',
      related: []
    },
    {
      id: 'frontend-performance-review', title: 'Review frontend performance by impact', category: 'Code review', use: 'Any AI coding tool',
      summary: 'Finds measurable slow paths and separates real user-impact problems from speculative micro-optimisations.',
      tags: ['performance', 'web vitals', 'review', 'speed'],
      variables: [{ key: 'page', label: 'Page or feature', example: 'a component gallery with hundreds of live previews' }, { key: 'symptom', label: 'Observed problem', example: 'scrolling becomes slow and the first load takes several seconds' }],
      prompt: 'Review the code for {{page}}. Observed problem: {{symptom}}.\nRank findings by likely user impact. For each finding give the concrete cause, how to measure it, the smallest fix and the trade-off. Check render-blocking assets, repeated DOM work, unbounded listeners or memory, large images, layout shifts, unnecessary animation and work done for off-screen content. Do not suggest a framework migration or caching layer without evidence. End with a before/after measurement checklist.\n\n[paste code and any performance measurements here]',
      related: []
    },
    {
      id: 'client-security-review', title: 'Check client code for practical security risks', category: 'Code review', use: 'Any AI coding tool',
      summary: 'Reviews browser code for data exposure and injection risks while keeping security claims appropriately limited.',
      tags: ['security', 'xss', 'privacy', 'review'],
      variables: [{ key: 'feature', label: 'Feature', example: 'a form that previews user-entered HTML' }, { key: 'platform', label: 'Runtime', example: 'a static site with a small Node server' }],
      prompt: 'Review this {{feature}} running on {{platform}} for practical security and privacy risks.\nTrace untrusted input from entry to output. Check HTML injection, unsafe innerHTML, URL handling, secrets in client code, storage of personal data, cross-origin requests, sandbox boundaries, form submission and overly broad permissions. For each confirmed issue give an example input that triggers it, the smallest fix and a test. Separate browser-side fixes from protections that require a server. Do not call the code secure based only on this review.\n\n[paste the relevant code here]',
      related: []
    },
    {
      id: 'responsive-edge-case-review', title: 'Find responsive layout edge cases', category: 'Code review', use: 'Any AI coding tool',
      summary: 'Checks a layout against narrow screens, zoom, long content and interaction states—not only standard device widths.',
      tags: ['responsive', 'mobile', 'overflow', 'review'],
      variables: [{ key: 'layout', label: 'Layout', example: 'a pricing comparison with four plans' }, { key: 'devices', label: 'Priority devices', example: 'mobile from 320px, tablet and desktop' }],
      prompt: 'Review this {{layout}} for responsive behaviour on {{devices}}.\nCheck 200% browser zoom, 320px width, long headings, translated text, empty values, large text settings, landscape mobile, touch targets, sticky elements, tables and horizontal overflow. List only reproducible issues. For each: the failing condition, why it fails and the smallest CSS or markup change. Preserve content order and keyboard access. End with a viewport and content test matrix.\n\n[paste HTML and CSS here]',
      related: []
    },
    {
      id: 'convert-to-vanilla', title: 'Convert a component to dependency-free HTML', category: 'Code conversion', use: 'Any AI coding tool',
      summary: 'Turns framework code into portable HTML, scoped CSS and plain JavaScript without losing behaviour.',
      tags: ['vanilla js', 'html', 'convert', 'portable'],
      variables: [{ key: 'source', label: 'Source framework', example: 'React with Tailwind CSS' }, { key: 'constraints', label: 'Target constraints', example: 'one embeddable snippet with no build step' }],
      prompt: 'Convert this component from {{source}} to plain semantic HTML, scoped CSS and ES5-style JavaScript. Target constraints: {{constraints}}.\nPreserve behaviour, responsive layout, keyboard use, focus styles and reduced-motion handling. Replace framework state with a small IIFE and data attributes. Do not add dependencies, global variables or inline event handlers. Return the complete code and a short mapping from the original concepts to the vanilla version.\n\n[paste source code here]',
      related: []
    },
    {
      id: 'convert-to-web-component', title: 'Package a component as a Web Component', category: 'Code conversion', use: 'Any AI coding tool',
      summary: 'Wraps portable UI in a custom element with documented attributes, events and accessible defaults.',
      tags: ['web component', 'custom element', 'convert', 'javascript'],
      variables: [{ key: 'component', label: 'Component', example: 'a dismissible announcement banner' }, { key: 'support', label: 'Browser support', example: 'current Chrome, Edge, Firefox and Safari' }],
      prompt: 'Convert the supplied {{component}} into one dependency-free Web Component for {{support}}.\nUse a unique hyphenated element name. Document its attributes, properties, slots, CSS custom properties and custom events. Keep meaningful content available before upgrade, preserve labels and keyboard behaviour, and avoid hiding user content in closed shadow DOM. Return the JavaScript module, usage example and a no-JavaScript fallback.\n\n[paste the current component here]',
      related: []
    },
    {
      id: 'design-system-tokens', title: 'Create a small design-token foundation', category: 'Design', use: 'ChatGPT, Claude, Gemini',
      summary: 'Creates a practical token set for colour, type, spacing, radius and elevation without building an oversized design system.',
      tags: ['design system', 'tokens', 'css variables', 'brand'],
      variables: [{ key: 'product', label: 'Product', example: 'a friendly project-management tool for small teams' }, { key: 'mood', label: 'Visual direction', example: 'clear, optimistic and calm' }, { key: 'mode', label: 'Theme', example: 'light with an optional dark theme' }],
      prompt: 'Create the smallest useful design-token foundation for {{product}}. Direction: {{mood}}. Theme: {{mode}}.\nProvide CSS custom properties for semantic colours, type scale, spacing, radii, borders, focus ring and three elevation levels. Use role names such as --color-surface instead of colour names. Show accessible foreground/background pairs with contrast notes and include hover, focus, disabled, success, warning and danger states. End with one button and one card example using only the tokens.',
      related: []
    },
    {
      id: 'responsive-layout-plan', title: 'Plan a responsive layout before styling', category: 'Design', use: 'ChatGPT, Claude, Gemini',
      summary: 'Defines content priority and layout behaviour across widths before visual polish begins.',
      tags: ['layout', 'responsive', 'mobile first', 'design'],
      variables: [{ key: 'page', label: 'Page', example: 'an analytics dashboard with filters, charts and a data table' }, { key: 'priority', label: 'Most important task', example: 'spot a change and inspect the affected records' }],
      prompt: 'Plan the responsive layout for {{page}}. The most important user task is to {{priority}}.\nStart with the 320px content order, then describe changes at content-driven breakpoints rather than named devices. Define which controls wrap, collapse or become scrollable; never hide required information. Include keyboard order, sticky behaviour, table handling, long-content cases and touch targets. Finish with a concise CSS Grid/Flexbox structure and suggested max-widths.',
      related: []
    },
    {
      id: 'usability-heuristic-review', title: 'Run a task-focused usability review', category: 'Design', use: 'ChatGPT, Claude, Gemini (with screenshots)',
      summary: 'Reviews a real user flow for clarity, feedback, recovery and unnecessary effort.',
      tags: ['usability', 'heuristics', 'ux review', 'flow'],
      variables: [{ key: 'flow', label: 'Flow', example: 'finding a component, customizing it and copying the code' }, { key: 'goal', label: 'User goal', example: 'publish a working section without reading documentation' }],
      prompt: 'Review the attached screens for this flow: {{flow}}. The user goal is to {{goal}}.\nWalk through the flow step by step. Find issues in visibility of status, match with user language, control and undo, consistency, error prevention, recognition over recall, efficiency and recovery. Rank at most 7 findings by impact. For each give the exact screen evidence, affected user, recommended change and a way to verify the improvement. Do not invent behaviour that is not visible; list questions where evidence is missing.',
      related: []
    },
    {
      id: 'state-microcopy-set', title: 'Write error, empty and success messages', category: 'Copywriting', use: 'ChatGPT, Claude, Gemini',
      summary: 'Creates concise state messages that explain what happened and what the user can do next.',
      tags: ['microcopy', 'errors', 'empty state', 'success'],
      variables: [{ key: 'feature', label: 'Feature', example: 'importing a component ZIP file' }, { key: 'tone', label: 'Tone', example: 'calm, capable and direct' }],
      prompt: 'Write state microcopy for {{feature}} in a {{tone}} tone.\nCover: first-use empty, no search results, loading, validation error, offline, permission denied, partial success, complete success and unexpected failure. For each provide a short heading, one sentence of explanation, primary action label and optional secondary action. Name the problem and recovery without blame or vague phrases such as "Something went wrong". Do not promise completion unless it is confirmed.',
      related: []
    },
    {
      id: 'faq-from-verified-facts', title: 'Turn verified facts into a useful FAQ', category: 'Copywriting', use: 'ChatGPT, Claude, Gemini',
      summary: 'Builds concise questions and answers from supplied facts without inventing policies, guarantees or proof.',
      tags: ['faq', 'copy', 'trust', 'content'],
      variables: [{ key: 'offer', label: 'Offer', example: 'a downloadable website template pack' }, { key: 'audience', label: 'Audience', example: 'freelancers building client sites' }, { key: 'facts', label: 'Verified facts', example: 'includes 12 templates; HTML and CSS; updates for one year; email support; no refunds after download' }],
      prompt: 'Write an FAQ for {{offer}}, for {{audience}}, using only these verified facts: {{facts}}.\nCreate 8 to 12 questions ordered by purchase importance. Answers should be 1 to 3 sentences, direct and easy to scan. Cover fit, requirements, delivery, support, updates and limitations only when the supplied facts support them. If an important answer is missing, write "Information needed:" followed by the question instead of inventing a policy or guarantee.',
      related: []
    },
    {
      id: 'simplify-technical-copy', title: 'Rewrite technical copy in plain language', category: 'Copywriting', use: 'ChatGPT, Claude, Gemini',
      summary: 'Makes instructions easier to understand while preserving technical accuracy and necessary terms.',
      tags: ['plain language', 'documentation', 'rewrite', 'clarity'],
      variables: [{ key: 'audience', label: 'Audience', example: 'designers who know basic HTML but not JavaScript' }, { key: 'tone', label: 'Tone', example: 'helpful and professional' }],
      prompt: 'Rewrite the text below for {{audience}} in a {{tone}} tone.\nPreserve every fact, warning, requirement, command and code identifier. Use short sentences, active voice, descriptive headings and numbered steps when order matters. Define necessary technical terms the first time. Do not replace precise instructions with vague summaries. Return: revised copy, then a short list of any ambiguity or missing information that prevented a confident rewrite.\n\n[paste the original text here]',
      related: []
    },
    {
      id: 'interaction-feedback-motion', title: 'Add motion that explains an interaction', category: 'Motion', use: 'Any AI coding tool',
      summary: 'Uses motion to show cause, state and continuity while keeping the interface usable without animation.',
      tags: ['interaction', 'feedback', 'motion', 'accessibility'],
      variables: [{ key: 'action', label: 'User action', example: 'saving a component to a collection' }, { key: 'feel', label: 'Desired feel', example: 'quick, precise and reassuring' }],
      prompt: 'Design motion feedback for this action: {{action}}. It should feel {{feel}}.\nExplain what changes immediately, what confirms completion and what happens on failure. Use one purposeful motion sequence with duration and easing; content must be visible and usable before animation. Provide CSS and minimal JavaScript, plus a prefers-reduced-motion version that communicates the same state without movement. Avoid looping, pulsing and decorative delay.',
      related: []
    },
    {
      id: 'scroll-section-storyboard', title: 'Storyboard one scroll-led section', category: 'Motion', use: 'Any AI coding tool',
      summary: 'Plans a scroll effect around content comprehension, performance and a complete static fallback.',
      tags: ['scroll', 'storyboard', 'animation', 'performance'],
      variables: [{ key: 'section', label: 'Section content', example: 'three steps showing how a design becomes production code' }, { key: 'goal', label: 'Communication goal', example: 'make the sequence easy to understand without slowing reading' }],
      prompt: 'Storyboard one scroll-led section about {{section}}. Its communication goal is to {{goal}}.\nGive the default static layout first, then at most 4 scroll states with trigger, visual change and content emphasis. Keep text readable throughout, avoid scroll hijacking and make progress reversible when scrolling up. Use IntersectionObserver or CSS scroll-driven animation with a supported fallback. Include reduced-motion, keyboard, mobile and low-performance behaviour.',
      related: []
    },
    {
      id: 'webflow-embed', title: 'Prepare a component for Webflow Embed', category: 'Platforms', use: 'Any AI coding tool',
      summary: 'Creates scoped code for a Webflow Embed while preserving editor-friendly content and responsive behaviour.',
      tags: ['webflow', 'embed', 'html', 'platform'],
      variables: [{ key: 'component', label: 'Component', example: 'a filterable portfolio grid' }],
      prompt: 'Build {{component}} for one Webflow Embed element.\nReturn a single snippet with scoped HTML, a <style> block and minimal JavaScript. Prefix every class and query only inside the wrapper. Do not depend on Webflow internal class names, jQuery or editor-only APIs. Keep important text editable in the HTML, support 360px width, keyboard use and reduced motion. Explain any setup Webflow must provide, such as CMS data attributes, without pretending static embed code can access unavailable CMS data.',
      related: []
    },
    {
      id: 'shopify-theme-section', title: 'Plan a Shopify theme section', category: 'Platforms', use: 'Any AI coding tool',
      summary: 'Produces a merchant-editable Shopify section with safe defaults, responsive output and clear schema settings.',
      tags: ['shopify', 'liquid', 'theme section', 'ecommerce'],
      variables: [{ key: 'section', label: 'Section', example: 'a featured collection with promotional copy' }, { key: 'theme', label: 'Theme context', example: 'Online Store 2.0 theme with no external JavaScript library' }],
      prompt: 'Create a Shopify Liquid section for {{section}} in this context: {{theme}}.\nProvide the .liquid file with semantic markup, scoped CSS and the {% schema %} settings merchants actually need. Use Shopify image_url and image_tag where appropriate, responsive image sizes, block limits and helpful defaults. Include empty-state editor guidance without fake products or reviews. Keep JavaScript optional and isolated to this section. List the file location and how to add it in the theme editor.',
      related: []
    },
    {
      id: 'wix-custom-element', title: 'Adapt a component for Wix', category: 'Platforms', use: 'Any AI coding tool',
      summary: 'Chooses an honest Wix integration path and separates embeddable UI from features that require Velo.',
      tags: ['wix', 'velo', 'embed', 'platform'],
      variables: [{ key: 'component', label: 'Component', example: 'an interactive pricing calculator' }],
      prompt: 'Adapt {{component}} for Wix.\nFirst choose the simplest valid path: an HTML Embed for self-contained presentation, or a Custom Element with Velo when page data or Wix APIs are required. Explain the choice. Return scoped code, responsive sizing instructions, accessible labels and keyboard behaviour. If Velo is needed, separate browser code from page code and name the data passed between them. Do not claim an embed can access Wix page data unless the integration explicitly sends it.',
      related: []
    },
    {
      id: 'accessible-image-brief', title: 'Write an image brief with accessible fallback', category: 'Images', use: 'Image generators',
      summary: 'Creates a purposeful image prompt plus alt text guidance and a layout-safe fallback.',
      tags: ['image prompt', 'alt text', 'accessibility', 'art direction'],
      variables: [{ key: 'subject', label: 'Subject', example: 'a freelancer arranging reusable interface blocks on a large screen' }, { key: 'context', label: 'Where it appears', example: 'the right side of a product landing-page hero' }, { key: 'space', label: 'Layout space', example: 'open negative space on the left for the headline' }],
      prompt: 'Create an image-generation brief for {{subject}}. It appears in {{context}} and needs {{space}}.\nSpecify composition, camera or viewpoint, lighting, material, colour direction, background, aspect ratio and what must not appear. Avoid logos, readable generated text and misleading UI details. Then write: (1) concise alt text if the image communicates meaning, (2) an empty alt recommendation if it is decorative, and (3) a CSS fallback background colour that keeps overlaid text readable.',
      related: []
    },
    {
      id: 'image-variation-set', title: 'Create a consistent image variation set', category: 'Images', use: 'Image generators',
      summary: 'Generates a coordinated set of visuals with controlled variation instead of unrelated one-off images.',
      tags: ['image set', 'art direction', 'campaign', 'consistency'],
      variables: [{ key: 'subject', label: 'Core subject', example: 'modular website sections represented as physical tiles' }, { key: 'brand', label: 'Brand direction', example: 'premium charcoal, lime and violet with soft studio light' }, { key: 'formats', label: 'Required formats', example: '16:9 hero, 4:5 social post and 1:1 thumbnail' }],
      prompt: 'Plan a consistent image set around {{subject}} with this brand direction: {{brand}}. Required formats: {{formats}}.\nDefine the visual constants shared by every image: palette, lighting, material, lens, background and level of detail. Then write 5 distinct prompts that vary composition or use case while preserving those constants. For each, state crop-safe areas and the intended format. No logos, watermarks, fake interface text or invented people presented as real customers.',
      related: []
    },
    {
      id: 'gradient-hero-system', title: 'Design a gradient system for a hero section', category: 'Creative Studio', use: 'Codely Gradient Maker or any AI tool',
      summary: 'Creates a cohesive set of gradient tokens for a hero section: primary gradient, hover state, text overlay and fallback solid.',
      tags: ['gradient', 'hero', 'design system', 'creative studio'],
      variables: [{ key: 'brand_colors', label: 'Brand colours', example: '#B9F36B lime, #A78BFA violet, #151719 charcoal' }, { key: 'mood', label: 'Visual mood', example: 'energetic, modern, slightly futuristic' }, { key: 'section', label: 'Where it goes', example: 'above-the-fold hero with a headline and CTA button' }],
      prompt: 'Design a gradient system for {{section}} using these brand colours: {{brand_colors}}. The mood is {{mood}}.\n\nProvide:\n1. Primary gradient (CSS linear-gradient or radial-gradient) for the hero background\n2. A subtle hover/active variant with 10-15% shift\n3. A text-overlay gradient (transparent to background) for readability over images\n4. A fallback solid colour for email clients and older browsers\n5. A mesh gradient concept using the same palette (describe colour stops and positions)\n\nFor each, give the exact CSS. Ensure text on the gradient meets WCAG AA contrast (4.5:1 minimum). Note which Codely Gradient Maker preset is closest. Keep all gradients consistent so they look like one design system.',
      related: []
    },
    {
      id: 'background-layer-recipe', title: 'Build a layered background composition', category: 'Creative Studio', use: 'Codely Background Maker or any AI tool',
      summary: 'Creates a multi-layer background recipe combining patterns, particles, gradients and interactive effects.',
      tags: ['background', 'layers', 'particles', 'pattern', 'creative studio'],
      variables: [{ key: 'style', label: 'Visual style', example: 'dark cosmic with floating particles and a subtle grid' }, { key: 'section_type', label: 'Section type', example: 'full-screen landing hero' }, { key: 'performance', label: 'Performance target', example: 'must run smoothly on mobile, no WebGL required' }],
      prompt: 'Design a layered background for a {{section_type}} in this style: {{style}}. Performance: {{performance}}.\n\nCompose 3 to 5 layers from bottom to top:\n- For each layer: name the generator type (gradient, pattern, particles, grid, noise, aurora, starfield, dots, waves, etc.)\n- Give exact parameters: colours, opacity, blend mode, speed (if animated), density, size\n- Explain how the layers interact visually\n- Note which layers are static vs animated\n- Respect prefers-reduced-motion: describe what each animated layer does when motion is off\n\nAfter the layer stack, give the equivalent CSS for a no-JavaScript fallback. Mention which Codely Background Maker generators match each layer.',
      related: []
    },
    {
      id: 'motion-entrance-choreography', title: 'Choreograph entrance animations for a page', category: 'Creative Studio', use: 'Codely Motion Studio or any AI tool',
      summary: 'Plans staggered entrance animations for a complete page section with timing, easing and reduced-motion alternatives.',
      tags: ['motion', 'animation', 'entrance', 'choreography', 'creative studio'],
      variables: [{ key: 'elements', label: 'Elements to animate', example: 'badge, headline, paragraph, two buttons, feature cards grid' }, { key: 'personality', label: 'Motion personality', example: 'confident and snappy, not playful' }, { key: 'duration_budget', label: 'Total duration budget', example: 'all entrances complete within 1.2 seconds' }],
      prompt: 'Choreograph entrance animations for these elements: {{elements}}. Motion personality: {{personality}}. Time budget: {{duration_budget}}.\n\nFor each element:\n1. Animation type (fade, slide, scale, blur, clip, or combination)\n2. Direction and distance (e.g. slide up 24px)\n3. Duration in ms\n4. Delay from page load in ms\n5. Easing function (use named curves: ease-out-expo, ease-out-cubic, spring, etc.)\n6. The CSS @keyframes or Web Animations API code\n\nRules:\n- Stagger related elements 60-120ms apart\n- Never animate width, height or layout properties\n- Give a prefers-reduced-motion alternative (opacity fade only, 200ms, no transform)\n- Note which Codely Motion Studio presets are closest\n- End with a timing diagram showing all elements on a timeline.',
      related: []
    },
    {
      id: 'motion-system-profile', title: 'Create a motion design system profile', category: 'Creative Studio', use: 'Codely Motion Director or any AI tool',
      summary: 'Defines a complete motion language for a project: entrance, exit, hover, scroll, page transitions and tokens.',
      tags: ['motion system', 'design system', 'tokens', 'transitions', 'creative studio'],
      variables: [{ key: 'brand', label: 'Brand or project', example: 'a premium SaaS dashboard for finance teams' }, { key: 'personality', label: 'Motion personality', example: 'professional, precise, calm with subtle delight moments' }, { key: 'framework', label: 'Target framework', example: 'React with CSS modules' }],
      prompt: 'Create a complete motion design system profile for {{brand}}. Personality: {{personality}}. Target: {{framework}}.\n\nDefine these token categories:\n1. Durations: instant, fast, normal, slow, deliberate (in ms)\n2. Easings: default, enter, exit, bounce (as cubic-bezier values)\n3. Entrance presets: fade, slide-up, scale, blur-in (CSS + JS)\n4. Exit presets: matching exits for each entrance\n5. Hover effects: subtle, moderate, expressive\n6. Scroll-triggered reveals: threshold, stagger, parallax intensity\n7. Page transitions: cross-fade, slide, morph (View Transitions API)\n8. Loading states: skeleton shimmer, spinner, progress\n\nFor each category, give the CSS custom properties and a one-line usage guide. Include a @media (prefers-reduced-motion: reduce) override that respects the user while keeping the interface informative. Note which Codely Motion Director profile (Minimal, Subtle, Balanced, Expressive, Dynamic, Cinematic, Experimental) is closest.',
      related: []
    },
    {
      id: 'experience-blueprint-brief', title: 'Write an immersive web experience brief', category: 'Creative Studio', use: 'Codely 2050 or any AI tool',
      summary: 'Structures a creative brief for an immersive web experience: concept, technology, sections, palette and performance plan.',
      tags: ['2050', 'immersive', 'experience', 'brief', 'creative studio'],
      variables: [{ key: 'concept', label: 'Experience concept', example: 'an interactive portfolio that feels like exploring a physical gallery' }, { key: 'technology', label: 'Technology comfort', example: 'CSS 3D transforms and Canvas 2D, no WebGL' }, { key: 'audience', label: 'Audience', example: 'creative directors reviewing work on desktop and tablet' }],
      prompt: 'Write a creative brief for this immersive web experience: {{concept}}. Technology: {{technology}}. Audience: {{audience}}.\n\nStructure the brief as:\n1. Concept summary (2-3 sentences, the feeling not just the feature)\n2. Design universe (which Codely 2050 universe fits: Cinematic Realities, Spatial Futures, Synthetic Life, Liquid Dimensions, Cosmic Architecture, Post-Digital Editorial, Machine Intelligence, Beyond Minimalism, Digital Dreamscapes, or Future Nostalgia)\n3. Core sections (3-6 sections with name, description, primary interaction)\n4. Colour palette: 5 hex values with roles (background, primary, accent, text, highlight)\n5. Typography: heading and body font pairing with reasoning\n6. Technology plan: which APIs and techniques for each section\n7. Performance budget: target load time, largest contentful paint, total JS size\n8. Accessibility: keyboard navigation plan, reduced-motion alternatives, screen-reader landmarks\n9. Progressive enhancement: what works without JavaScript\n\nMention the closest Codely 2050 experience blueprint for reference.',
      related: []
    },
    {
      id: 'design-token-audit', title: 'Audit and improve a design token set', category: 'Creative Studio', use: 'Codely Design Atlas or any AI tool',
      summary: 'Reviews an existing design token set for consistency, accessibility, naming and coverage, then suggests improvements.',
      tags: ['design tokens', 'audit', 'accessibility', 'design system', 'creative studio'],
      variables: [{ key: 'tokens', label: 'Current tokens', example: '--primary: #3B82F6; --bg: #0B1220; --text: #F4F1EA; --radius: 8px' }, { key: 'product', label: 'Product type', example: 'a developer documentation site' }, { key: 'issues', label: 'Known issues', example: 'text is hard to read on some surfaces, too many one-off colours' }],
      prompt: 'Audit this design token set for {{product}}: {{tokens}}. Known issues: {{issues}}.\n\nCheck:\n1. Colour contrast: test every foreground/background pair against WCAG AA and AAA\n2. Naming: are tokens semantic (--color-text-primary) or presentational (--blue-500)? Recommend the better pattern\n3. Scale consistency: are spacing, radius and type sizes on a consistent scale?\n4. Coverage gaps: which common tokens are missing (focus ring, disabled state, border, shadow, overlay)?\n5. Dark/light: can the set support a theme switch? What needs to change?\n\nFor each issue, state the problem, the fix, and the new token value. End with the complete improved token set as CSS custom properties and as a JSON object for Codely Design Atlas import.',
      related: []
    },
    {
      id: 'scroll-storytelling-plan', title: 'Plan a scroll-driven storytelling page', category: 'Creative Studio', use: 'Codely Motion Studio + 2050 or any AI tool',
      summary: 'Maps a narrative to scroll-triggered sections with parallax, reveals, sticky elements and progress indicators.',
      tags: ['scroll', 'storytelling', 'parallax', 'narrative', 'creative studio'],
      variables: [{ key: 'story', label: 'The story or message', example: 'how a coffee bean travels from farm to cup' }, { key: 'sections', label: 'Number of sections', example: '5 to 7 sections' }, { key: 'style', label: 'Visual style', example: 'warm editorial photography with minimal typography' }],
      prompt: 'Plan a scroll-driven storytelling page for: {{story}}. Sections: {{sections}}. Style: {{style}}.\n\nFor each section:\n1. Scroll position (0% to 100% of page)\n2. Content: headline, body text, visual element\n3. Scroll trigger: what animates in and at what scroll percentage\n4. Parallax layers: which elements move at different speeds (and their rates)\n5. Sticky elements: what pins and for how long\n6. Transition to next section: how one section flows into the next\n\nAlso provide:\n- A progress indicator design (scroll bar, dots, or chapter titles)\n- Performance plan: intersection observer thresholds, will-change hints, image loading strategy\n- Reduced-motion version: how the same story reads without animation\n- CSS scroll-timeline code for the primary scroll-linked animation\n- Note which Codely Motion Studio presets and 2050 universe fit.',
      related: []
    }
  ];
})(typeof window !== 'undefined' ? window : this);
