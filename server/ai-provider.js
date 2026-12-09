/* Codely AI provider (server side only).
   Calls Claude through the official Anthropic SDK. The API key is read from the environment
   (ANTHROPIC_API_KEY, set in .env) and never leaves the server.
   Output is constrained with structured outputs (JSON schema) and validated again before it
   is returned to the browser. */
'use strict';
const path = require('path');
const CodelyAI = require(path.join(__dirname, '..', 'core', 'ai.js'));

const DEFAULT_MODEL = 'claude-opus-5-5';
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

function textOf(message) {
  return (message.content || []).filter(function (b) { return b.type === 'text'; }).map(function (b) { return b.text; }).join('');
}

/* createProvider({apiKey, model, client}) - pass `client` in tests to avoid network calls. */
function createProvider(opts) {
  opts = opts || {};
  const model = opts.model || DEFAULT_MODEL;
  let client = opts.client || null;
  let loadError = null;
  if (!client && opts.apiKey) {
    try {
      const Anthropic = require('@anthropic-ai/sdk');
      const Ctor = Anthropic.default || Anthropic;
      client = new Ctor({ apiKey: opts.apiKey, maxRetries: 2, timeout: 120000 });
    } catch (e) {
      loadError = 'The @anthropic-ai/sdk package is not installed. Run "npm install" in the Codely folder.';
    }
  }
  const configured = !!client;
  return {
    status: function () {
      if (configured) return { configured: true, provider: 'Anthropic Claude', model: model };
      return { configured: false, reason: loadError || 'No ANTHROPIC_API_KEY is set on the server.' };
    },
    run: async function (mode, input, signal) {
      if (!configured) { const e = new Error(loadError || 'No AI provider is configured.'); e.status = 503; throw e; }
      const prompt = buildPrompt(mode, input);
      const stream = client.messages.stream({
        model: model,
        max_tokens: 32000,
        system: SYSTEM,
        messages: [{ role: 'user', content: prompt }],
        output_config: { effort: 'medium', format: { type: 'json_schema', schema: CodelyAI.RESULT_SCHEMA } }
      }, signal ? { signal: signal } : undefined);
      const message = await stream.finalMessage();
      if (message.stop_reason === 'refusal') {
        const r = CodelyAI.emptyResult('Request declined');
        r.summary = 'The AI model declined this request. Try rephrasing it as a UI component or page.';
        r.warnings = ['needs-input'];
        return r;
      }
      if (message.stop_reason === 'max_tokens') { const e = new Error('The result was too long and got cut off. Ask for a smaller component.'); e.status = 502; throw e; }
      let result;
      try { result = JSON.parse(textOf(message)); } catch (e) { const er = new Error('The AI returned a result Codely could not read. Please try again.'); er.status = 502; throw er; }
      const v = CodelyAI.validate(result);
      if (!v.ok) { const er = new Error('The AI result failed validation: ' + v.errors.slice(0, 3).join('; ')); er.status = 502; throw er; }
      return result;
    }
  };
}

module.exports = { createProvider: createProvider, buildPrompt: buildPrompt, SYSTEM: SYSTEM, DEFAULT_MODEL: DEFAULT_MODEL };
