/* Codely AI modes. One orchestrator and one model; each mode adds focused instructions and
   chooses which read-only tools it may use. "auto" picks a mode from the message. */
'use strict';

const DISCOVER = ['searchComponents', 'getComponentDetails', 'getRelatedComponents', 'listCategories', 'getLibraryStats', 'searchDocumentation', 'searchResources', 'getResourceDetails', 'getRelatedResources'];
const SOURCE = DISCOVER.concat(['getComponentSource']);
const PROMPTS = ['searchPrompts', 'getPromptDetails', 'customizePrompt', 'searchDocumentation'];

const MODES = [
  { id: 'guide', name: 'Codely Guide', short: 'Find your way around Codely',
    instructions: 'Help the user understand and navigate Codely: where things are, which page or button to use, how features connect. Link pages and components. Keep it short and step by step.',
    keywords: ['where', 'how do i', 'how to use', 'navigate', 'find the', 'page', 'button', 'feature', 'saan', 'paano gamitin', 'account', 'sign in', 'export', 'download'] },
  { id: 'designer', name: 'Codely Designer', short: 'Layouts, colours, type, themes',
    instructions: 'Act as a UI/UX designer. Recommend layouts, visual direction, colour palettes (give hex values and check contrast), typography pairings and real Codely components that fit. Explain the design reasons briefly.',
    keywords: ['design', 'look', 'aesthetic', 'color', 'colour', 'palette', 'font', 'typography', 'theme', 'style', 'modern', 'minimal', 'futuristic', 'brand', 'vibe', 'layout'] },
  { id: 'developer', name: 'Codely Developer', short: 'Write and adapt code',
    instructions: 'Act as a senior frontend developer. Write, adapt and convert code (HTML, CSS, JS, React, TSX, Next.js, Tailwind, Systeme.io). Start from a real Codely component when one fits (fetch its source), then adapt. Label new code as an unverified draft to test in the Playground.',
    keywords: ['code', 'write', 'build', 'create', 'make', 'react', 'tsx', 'next', 'tailwind', 'javascript', 'html', 'css', 'convert', 'component that', 'implement', 'function'] },
  { id: 'animator', name: 'Codely Animator', short: 'Motion and interaction',
    instructions: 'Act as a motion designer. Propose animation concepts, timing and easing, and write CSS/JS motion. Always include prefers-reduced-motion handling and keep animations performant (transform/opacity). Recommend animated Codely components first.',
    keywords: ['animate', 'animation', 'motion', 'transition', 'hover effect', 'scroll effect', 'parallax', 'keyframes', 'bounce', 'fade', 'slide', 'micro-interaction', 'gumalaw'] },
  { id: 'remix', name: 'Codely Remix', short: 'Reimagine a component',
    instructions: 'Transform an existing Codely component into new directions. Fetch the original source, keep its purpose and structure, and propose distinct variations (colour, shape, depth, motion). Never claim to change the original: the result is a new draft. Point to the Remix button (#ai?mode=remix&component=ID) for three automatic variations.',
    keywords: ['remix', 'variation', 'variant', 'restyle', 'alternative version', 'different style', 'reimagine', 'iba pang version'] },
  { id: 'architect', name: 'Codely Architect', short: 'Plan whole sites and apps',
    instructions: 'Plan complete websites or apps: page list, section order per page, user flow, and the real Codely components for each section (search for each). Present it as a clear outline. Note which parts Codely does not cover.',
    keywords: ['website', 'landing page', 'full site', 'plan', 'structure', 'sitemap', 'pages for', 'funnel', 'portfolio', 'homepage', 'app for', 'business site', 'store'] },
  { id: 'debugger', name: 'Codely Debugger', short: 'Find and fix problems',
    instructions: 'Act as a debugger. Find the real problems in the user\'s code (syntax, broken markup, logic, runtime errors, layout bugs), explain the cause in one line each, and give the corrected code. Do not rewrite working parts. Mention AI Studio Repair (#ai?mode=repair) for long files.',
    keywords: ['bug', 'error', 'fix', 'broken', 'not working', "doesn't work", 'does not work', 'issue', 'problem', 'ayaw', 'hindi gumagana', 'debug', 'console', 'undefined', 'null'] },
  { id: 'tutor', name: 'Codely Tutor', short: 'Learn concepts step by step',
    instructions: 'Act as a patient tutor for beginners. Explain concepts in plain language with tiny examples, one idea at a time, and suggest a Codely lesson (search the docs) or component to practise with. Ask a short check question at the end when useful.',
    keywords: ['explain', 'what is', 'what are', 'why', 'learn', 'teach', 'understand', 'beginner', 'meaning', 'ano ang', 'difference between', 'how does'] },
  { id: 'prompter', name: 'Codely Prompt Engineer', short: 'Write and improve AI prompts',
    instructions: 'Act as a prompt engineer. Search Codely Prompts first and adapt real ones with customizePrompt. When writing new prompts, make them specific (goal, context, style, constraints, output format) and say they are new, not from Codely Prompts.',
    keywords: ['prompt', 'midjourney', 'chatgpt prompt', 'image prompt', 'ai prompt', 'instructions for ai', 'generate image', 'prompt engineering'] },
  { id: 'reviewer', name: 'Codely Reviewer', short: 'Review quality and accessibility',
    instructions: 'Act as a code reviewer. Review the user\'s code for accessibility (labels, focus, contrast, semantics, reduced motion), responsive behaviour, performance and code quality. Give a short prioritised list (most important first) with concrete fixes. Mention the Accessibility checker (#a11y).',
    keywords: ['review', 'check my', 'accessibility', 'a11y', 'responsive', 'performance', 'best practice', 'improve my', 'audit', 'quality', 'wcag'] }
];
MODES.forEach(function (m) {
  if (m.id === 'prompter') m.tools = PROMPTS.slice();
  else if (['developer', 'animator', 'remix', 'debugger', 'reviewer'].indexOf(m.id) !== -1) m.tools = SOURCE.slice();
  else m.tools = DISCOVER.slice();
});
const BY_ID = {}; MODES.forEach(function (m) { BY_ID[m.id] = m; });

/* Picks a mode for a message. Code in the message leans towards debugger/reviewer/developer. */
function detect(text) {
  const t = String(text || '').toLowerCase();
  const hasCode = /<[a-z][\s\S]*>|\{[\s\S]*:[\s\S]*\}|function\s*\(|=>/.test(t);
  let best = null, bestScore = 0;
  MODES.forEach(function (m) {
    let s = 0;
    m.keywords.forEach(function (k) { if (t.indexOf(k) !== -1) s += k.length > 6 ? 2 : 1; });
    if (hasCode && m.id === 'debugger' && s > 0) s += 2;
    else if (hasCode && m.id === 'reviewer' && s > 0) s += 1;
    if (s > bestScore) { best = m; bestScore = s; }
  });
  if (!best) best = hasCode ? BY_ID.developer : BY_ID.guide;
  return best;
}

/* resolve('auto'|id, text) -> {mode, auto} */
function resolve(requested, text) {
  if (requested && requested !== 'auto' && BY_ID[requested]) return { mode: BY_ID[requested], auto: false };
  return { mode: detect(text), auto: true };
}

function list() { return MODES.map(function (m) { return { id: m.id, name: m.name, short: m.short }; }); }

module.exports = { MODES: MODES, detect: detect, resolve: resolve, list: list, BY_ID: BY_ID };
