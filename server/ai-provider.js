/* Codely AI provider (server side only).
   Calls Claude through the official Anthropic SDK. The API key is read from the environment
   (ANTHROPIC_API_KEY, set in .env) and never leaves the server.
   Output is constrained with structured outputs (JSON schema) and validated again before it
   is returned to the browser. */
'use strict';
const path = require('path');
const CodelyAI = require(path.join(__dirname, '..', 'core', 'ai.js'));
const Agent = require(path.join(__dirname, 'ai', 'agent.js'));

const { selectAdapter } = require(path.join(__dirname, 'ai', 'index.js'));
const DEFAULT_MODEL = require(path.join(__dirname, 'ai', 'providers', 'anthropic.js')).DEFAULT_MODEL;
const MODES = CodelyAI.MODES;
const MAX_SOURCE = 60000;

const SYSTEM = [
  'You are Codely, the coding assistant inside the Codely UI Library, a tool for designers, developers and freelancers who build websites and funnels (Systeme.io, WordPress, Webflow, Shopify, React, Next.js).',
  'You write original, production-ready UI code. Never reproduce another product\'s branding, copy, logos or distinctive interface.',
  'Rules for every component you write:',
  '- Semantic HTML first: real buttons and links, labelled form fields, one logical heading order, alt text on meaningful images.',
  '- Visible :focus-visible styles, colour contrast of at least 4.5:1 for body text, and a prefers-reduced-motion block for any animation.',
  '- Prefix every class with a short unique prefix such as "cg-" so the code can be pasted next to other code without clashes.',
  '- Wrap JavaScript in an IIFE, query elements inside the component, and do not make network requests, use eval, or read cookies or storage.',
  '- Never include API keys, secrets or tracking scripts. Use {{IMG}} as the src for placeholder images.',
  '- Keep "code" as plain HTML, CSS and JavaScript (the live preview runs it). Put framework-specific files (React, TSX, Next.js, Tailwind) in "files" with relative paths.',
  'If the request is too vague to build something useful, return empty code, explain what you need in "summary", and include the warning "needs-input".',
  'Respond only with the JSON object described by the schema.'
].join('\n');

function clip(s, n) { s = String(s || ''); return s.length > n ? s.slice(0, n) : s; }
function codeBlock(input) {
  const parts = [];
  if (input.name) parts.push('Component name: ' + clip(input.name, 120));
  if (input.html) parts.push('HTML:\n```html\n' + clip(input.html, MAX_SOURCE) + '\n```');
  if (input.css) parts.push('CSS:\n```css\n' + clip(input.css, MAX_SOURCE) + '\n```');
  if (input.js) parts.push('JavaScript:\n```js\n' + clip(input.js, MAX_SOURCE) + '\n```');
  if (input.source) parts.push('Code:\n```\n' + clip(input.source, MAX_SOURCE) + '\n```');
  return parts.join('\n\n');
}

/* Builds the user message for a mode. Throws on invalid input (the server turns it into a 400). */
function buildPrompt(mode, input) {
  input = input || {};
  if (MODES.indexOf(mode) === -1) throw new Error('Unknown mode.');
  const hasCode = !!(input.html || input.css || input.js || input.source);
  switch (mode) {
    case 'generate':
      if (!input.prompt || String(input.prompt).trim().length < 4) throw new Error('Describe the component you want.');
      return 'Create a new UI component.\nRequest: ' + clip(input.prompt, 2000) + '\nPreferred output format: ' + (input.framework || 'html') + '. Always fill "code" with the plain HTML/CSS/JS version; if the format is not html, also add the converted files to "files" and set "framework".';
    case 'remix':
      if (!hasCode) throw new Error('Send the component to remix.');
      return 'Create three distinct variations of this component. Keep its purpose, structure and behaviour; change visual style (colour, shape, depth, motion). Put the first variation in "code" and all three in "variants" with short descriptive titles.\n\n' + codeBlock(input);
    case 'repair':
      if (!hasCode) throw new Error('Send the code to repair.');
      return 'Find and fix the bugs in this code: syntax errors, broken markup, accessibility problems and runtime errors. Keep the intent and design. Put the fixed code in "code" (or in "files" if it is React), and list every change in "explanation" (heading = what changed, body = why).\n\n' + codeBlock(input);
    case 'explain':
      if (!hasCode) throw new Error('Send the code to explain.');
      return 'Explain this code to a designer who knows a little HTML. Use "explanation" with one entry per meaningful part (structure, styling, behaviour, accessibility, how to customise). Return the original code unchanged in "code".\n\n' + codeBlock(input);
    case 'convert': {
      const target = input.target || 'react';
      if (['react', 'tsx', 'next', 'systeme', 'tailwind', 'html'].indexOf(target) === -1) throw new Error('Unknown target format.');
      if (!hasCode) throw new Error('Send the code to convert.');
      return 'Convert this component to ' + target + '. Put the converted files in "files" with relative paths, set "framework" to "' + target + '", list install steps in "install" and dependencies in "dependencies". Keep a plain HTML/CSS/JS equivalent in "code" for the preview.\n\n' + codeBlock(input);
    }
    case 'brand': {
      if (!hasCode) throw new Error('Send the component to restyle.');
      if (!input.kit || typeof input.kit !== 'object') throw new Error('Choose a brand kit.');
      const kit = { name: clip(input.kit.name, 80), colors: input.kit.colors || {}, fonts: input.kit.fonts || {}, radius: input.kit.radius, spacing: input.kit.spacing, shadow: input.kit.shadow, mode: input.kit.mode };
      return 'Restyle this component with the brand kit below. Change only visual tokens (colours, fonts, radius, spacing, shadow), keep structure and behaviour, and keep text readable (report any contrast problems in "accessibility").\nBrand kit: ' + JSON.stringify(kit) + '\n\n' + codeBlock(input);
    }
    case 'page':
      if (!input.prompt || String(input.prompt).trim().length < 4) throw new Error('Describe the page you want.');
      return 'Create a complete, responsive landing page as one HTML/CSS/JS bundle with these sections where they fit the request: navigation, hero, features, social proof (use clearly marked placeholder quotes, never invented real people or numbers), pricing, FAQ, footer.\nRequest: ' + clip(input.prompt, 2000);
  }
  throw new Error('Unknown mode.');
}

/* createProvider(opts)
   - opts.env: settings object (normally process.env); the registry picks Gemini or Claude.
   - opts.fetch: fetch to use for Gemini (tests).
   - Legacy form {apiKey, model, client}: Anthropic with that key or fake client (tests). */
function createProvider(opts) {
  opts = opts || {};
  let env = opts.env;
  if (!env) env = { CODELY_AI_PROVIDER: opts.apiKey || opts.client ? 'anthropic' : '', ANTHROPIC_API_KEY: opts.apiKey, CODELY_AI_MODEL: opts.model };
  const picked = selectAdapter(env, { fetch: opts.fetch, anthropicClient: opts.client });
  const adapter = picked.adapter;
  function notConfigured() { const e = new Error('No AI provider is configured. ' + (picked.reason || '')); e.status = 503; return e; }
  return {
    adapter: adapter,
    status: function () {
      if (adapter) return { configured: true, provider: adapter.name, providerId: adapter.id, model: adapter.model, features: { studio: true, chat: true, stream: true } };
      return { configured: false, reason: picked.reason };
    },
    run: async function (mode, input, signal) {
      if (!adapter) throw notConfigured();
      const prompt = buildPrompt(mode, input);
      const out = await adapter.generateJSON({ system: SYSTEM, messages: [{ role: 'user', content: prompt }], schema: CodelyAI.RESULT_SCHEMA, maxTokens: 32000, signal: signal });
      if (out.refused) {
        const r = CodelyAI.emptyResult('Request declined');
        r.summary = 'The AI model declined this request. Try rephrasing it as a UI component or page.';
        r.warnings = ['needs-input'];
        return r;
      }
      if (out.truncated) { const e = new Error('The result was too long and got cut off. Ask for a smaller component.'); e.status = 502; throw e; }
      let result;
      try { result = JSON.parse(stripFence(out.text)); } catch (e) { const er = new Error('The AI returned a result Codely could not read. Please try again.'); er.status = 502; throw er; }
      const v = CodelyAI.validate(result);
      if (!v.ok) { const er = new Error('The AI result failed validation: ' + v.errors.slice(0, 3).join('; ')); er.status = 502; throw er; }
      return result;
    },
    chat: async function (body, onDelta, signal) {
      if (!adapter) throw notConfigured();
      return Agent.chat(adapter, body, onDelta, signal);
    }
  };
}
/* Some models wrap JSON in a markdown fence even in JSON mode. */
function stripFence(t) { const m = /^\s*```(?:json)?\s*([\s\S]*?)\s*```\s*$/.exec(t || ''); return m ? m[1] : t; }

module.exports = { createProvider: createProvider, buildPrompt: buildPrompt, SYSTEM: SYSTEM, DEFAULT_MODEL: DEFAULT_MODEL };
