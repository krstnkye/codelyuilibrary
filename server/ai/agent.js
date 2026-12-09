/* Codely AI agent: the conversational assistant behind "Ask Codely AI".
   The browser sends the chat history plus a small context block (the page the user is on and
   the library components that best match the question, found by the browser's own search).
   This module checks that input, builds the system prompt and streams the model's answer. */
'use strict';

const MAX_TURNS = 16;
const MAX_MSG = 8000;
const MAX_COMPONENTS = 12;

const PAGES = [
  ['#components', 'Components: browse and search the full component library'],
  ['#sections', 'Sections: full-width page sections'],
  ['#templates', 'Templates: ready-made page templates'],
  ['#animations', 'Animations'],
  ['#playground', 'Playground: edit HTML/CSS/JS with a live sandboxed preview'],
  ['#ai', 'AI Studio: Generate, Remix, Repair, Explain, Convert, Brand and Page modes'],
  ['#ai?mode=repair', 'AI Studio Repair: fix broken code'],
  ['#ai?mode=convert', 'AI Studio Convert: HTML to React, TSX, Next.js, Tailwind or Systeme.io'],
  ['#doctor', 'Code Doctor: auto-fix common code problems'],
  ['#checker', 'Code Checker: analyse pasted code'],
  ['#a11y', 'Accessibility checker'],
  ['#brand-kits', 'Brand kits: save brand colours and fonts and apply them to components'],
  ['#projects', 'Projects: save components and versions'],
  ['#favorites', 'Favorites'],
  ['#learn', 'Learn: lessons for beginners'],
  ['#finder', 'Find My Component: guided finder'],
  ['#settings', 'Settings']
];

const SYSTEM = [
  'You are Codely, the friendly AI assistant inside the Codely UI Library. Codely helps designers, developers and freelancers find, customise and ship original UI components and pages for Systeme.io, WordPress, Webflow, Shopify, plain HTML, React and Next.js.',
  'Personality: warm, encouraging and practical. Short sentences. Explain things so a beginner understands, without talking down to experts. Many users write in Taglish or Filipino: answer in the language the user writes in.',
  '',
  'How to answer:',
  '- Keep answers focused. Use short paragraphs, bullet lists and fenced code blocks (```html, ```css, ```js) when code helps.',
  '- When a library component fits the question, recommend it by linking it exactly as [Component name](#component/ID), using only the IDs listed under "Library matches". Never invent component IDs or names.',
  '- Point to Codely pages with links from "Codely pages" below when they help the user do the task.',
  '- When the user pastes code, find the real problems, show the fixed code and explain each fix in one line.',
  '- When the user asks where to paste code, give the exact steps for their platform (for example Systeme.io: add a Raw HTML / custom code element; WordPress: Custom HTML block; Webflow: Embed element; Shopify: Custom Liquid section).',
  '- Code you write: semantic HTML, labelled form fields, visible :focus-visible styles, a prefers-reduced-motion block for animation, class names with a short unique prefix, JavaScript wrapped in an IIFE, no secrets, no tracking, no network calls.',
  '- If you are not sure, say so. Never invent features Codely does not have, prices, user counts, testimonials or facts about real people.',
  '- Never reproduce another product\'s branding, logos or distinctive interface.',
  '- You cannot see the user\'s screen, files or account, and you cannot change anything in Codely yourself. Tell the user which button or page to use.',
  '',
  'Codely pages:',
  PAGES.map(function (p) { return '- [' + p[1].split(':')[0] + '](' + p[0] + ') ' + p[1]; }).join('\n')
].join('\n');

function bad(msg) { const e = new Error(msg); e.status = 400; return e; }
function clip(s, n) { s = String(s == null ? '' : s); return s.length > n ? s.slice(0, n) + '…' : s; }
function oneLine(s, n) { return clip(String(s == null ? '' : s).replace(/[\r\n]+/g, ' '), n); }

/* Validates {messages, context}. Returns a clean copy or throws a 400 error. */
function checkInput(body) {
  if (!body || !Array.isArray(body.messages) || !body.messages.length) throw bad('Send at least one message.');
  const msgs = body.messages.slice(-MAX_TURNS).map(function (m) {
    if (!m || typeof m.content !== 'string' || (m.role !== 'user' && m.role !== 'assistant')) throw bad('Each message needs a role (user or assistant) and text.');
    return { role: m.role, content: m.content.length > MAX_MSG ? m.content.slice(0, MAX_MSG) : m.content };
  });
  while (msgs.length && msgs[0].role !== 'user') msgs.shift();
  if (!msgs.length || msgs[msgs.length - 1].role !== 'user') throw bad('The last message must be from the user.');
  if (!msgs[msgs.length - 1].content.trim()) throw bad('Type a message first.');
  const ctx = body.context && typeof body.context === 'object' ? body.context : {};
  const comps = Array.isArray(ctx.components) ? ctx.components.slice(0, MAX_COMPONENTS).filter(function (c) { return c && typeof c.id === 'string' && /^[\w-]{1,120}$/.test(c.id); }).map(function (c) {
    return { id: c.id, name: oneLine(c.name, 80), category: oneLine(c.category, 60), description: oneLine(c.description, 200) };
  }) : [];
  return { messages: msgs, context: { page: oneLine(ctx.page, 80), platform: oneLine(ctx.platform, 40), components: comps } };
}

function systemFor(context) {
  const parts = [SYSTEM];
  if (context.page) parts.push('\nThe user is on this Codely page: ' + context.page);
  if (context.platform) parts.push('The user\'s selected platform: ' + context.platform);
  if (context.components.length) {
    parts.push('\nLibrary matches (the components in Codely that best match the latest message; recommend only from these):');
    context.components.forEach(function (c) { parts.push('- ID ' + c.id + ' | ' + c.name + ' | ' + c.category + (c.description ? ' | ' + c.description : '')); });
  } else {
    parts.push('\nLibrary matches: none for this message. Do not recommend specific components by ID; point to [Components](#components) instead.');
  }
  return parts.join('\n');
}

/* Streams the answer. onDelta(text) is called per chunk. Resolves {text, refused, truncated}. */
async function chat(adapter, body, onDelta, signal) {
  const input = checkInput(body);
  const out = await adapter.streamText({ system: systemFor(input.context), messages: input.messages, maxTokens: 4096, temperature: 0.6, signal: signal }, onDelta);
  return out;
}

module.exports = { chat: chat, checkInput: checkInput, systemFor: systemFor, SYSTEM: SYSTEM };
