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
    }
  ];
})(typeof window !== 'undefined' ? window : this);
