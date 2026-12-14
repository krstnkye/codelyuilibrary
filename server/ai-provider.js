/* Codely AI (server side only).
   AI Studio prompts and result handling, plus the entry point for the Ask Codely AI agent.
   The model is reached through the provider registry in server/ai/ (Gemini, Claude,
   OpenAI-compatible: OpenAI, DeepSeek, Ollama), chosen in .env, so it can be swapped without
   changing this file. API keys are read from the environment and never leave the server.
   Studio output is constrained to RESULT_SCHEMA (JSON) and validated again before it is
   returned to the browser. Hosted usage is counted per UTC day and capped for both the
   signed-in account and the server. The JSON application keeps process-local development
   counters; PostgreSQL acceptance injects a durable usage repository. */
'use strict';
const path = require('path');
const crypto = require('crypto');
const CodelyAI = require(path.join(__dirname, '..', 'core', 'ai.js'));
const Agent = require(path.join(__dirname, 'ai', 'agent.js'));
const Modes = require(path.join(__dirname, 'ai', 'modes.js'));
const { createKnowledge } = require(path.join(__dirname, 'knowledge', 'core.js'));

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

function requestError(message) { const e = new Error(message); e.status = 400; return e; }
function resultError(message) { const e = new Error(message); e.status = 502; return e; }
function outputHash(value) { return crypto.createHash('sha256').update(JSON.stringify(value)).digest('hex').slice(0, 16); }
function groundInput(mode, input, k) {
  input = input || {};
  if (!input.componentId) {
    if (input.resourceKey) throw requestError('resourceKey requires a selected componentId.');
    return { input: input, component: null };
  }
  if (mode === 'generate' || mode === 'page') throw requestError('This AI Studio mode does not accept an anchored component.');
  const id = String(input.componentId);
  if (!/^[a-z0-9-]{2,120}$/.test(id)) throw requestError('componentId is invalid.');
  const component = k.byId[id], key = 'component:' + id, resource = k.resourceByKey[key];
  if (!component || !resource || resource.status !== 'published') throw requestError('The selected component is not an approved published Codely resource.');
  if (input.resourceKey && input.resourceKey !== key) throw requestError('The selected component and resourceKey do not match.');
  const framework = mode === 'convert' ? input.target : input.framework;
  if (framework && component.frameworks.indexOf(framework) === -1) throw requestError('The selected component does not support the requested ' + framework + ' output.');
  const source = k.sources[id];
  const clean = Object.assign({}, input, { componentId: id, resourceKey: key, name: component.name, html: source.html, css: source.css, js: source.js });
  delete clean.source;
  return { input: clean, component: component, resource: resource };
}
function attachProvenance(result, grounding) {
  delete result.source;
  (result.variants || []).forEach(function (variant) { delete variant.source; });
  if (!grounding.component) return result;
  const component = grounding.component;
  function sourceFor(code, variant) {
    return { resourceKey: 'component:' + component.id, componentId: component.id, variant: variant, grounding: 'approved-registry-source', implementationHash: component.hash, outputHash: outputHash(code) };
  }
  result.source = sourceFor({ code: result.code, files: result.files }, 'default');
  (result.variants || []).forEach(function (variant, index) { variant.source = sourceFor(variant.code, 'generated-' + (index + 1)); });
  return result;
}
function validateCompatibility(mode, input, grounding, result) {
  const requested = mode === 'convert' ? input.target : mode === 'generate' ? input.framework : '';
  if (requested && result.framework !== requested) throw resultError('The AI result claimed ' + result.framework + ' but the request requires ' + requested + '.');
  if (grounding.component && (mode === 'remix' || mode === 'brand')) {
    const approved = grounding.component.dependencies;
    const unsupported = result.dependencies.filter(function (dependency) { return approved.indexOf(dependency) === -1; });
    if (unsupported.length) throw resultError('The AI result introduced unsupported dependencies for the selected component: ' + unsupported.join(', ') + '.');
  }
}

/* createProvider(opts)
   - opts.env: settings object (normally process.env); the registry picks the provider.
   - opts.fetch: fetch to use for HTTP providers (tests).
   - opts.root: folder to build Codely Knowledge Core from (default: this repository).
   - opts.knowledge: a ready knowledge object {get()} (tests).
   - Legacy form {apiKey, model, client}: Anthropic with that key or fake client (tests). */
function createProvider(opts) {
  opts = opts || {};
  let env = opts.env;
  if (!env) env = { CODELY_AI_PROVIDER: opts.apiKey || opts.client ? 'anthropic' : '', ANTHROPIC_API_KEY: opts.apiKey, CODELY_AI_MODEL: opts.model };
  const picked = selectAdapter(env, { fetch: opts.fetch, anthropicClient: opts.client });
  const adapter = picked.adapter;
  const knowledge = opts.knowledge || createKnowledge(opts.root || path.join(__dirname, '..'));
  const usageRepository = opts.usageRepository || null;
  const idempotencyRepository = opts.idempotencyRepository || null;
  function positiveInt(value, fallback) { const n = Number(value); return Number.isSafeInteger(n) && n > 0 ? n : fallback; }
  function enabled(value) { return value == null || !/^(0|false|off|no)$/i.test(String(value).trim()); }
  function emptyUsage() { return { requests: 0, succeeded: 0, failed: 0, cancelled: 0, inputTokens: 0, outputTokens: 0, instant: 0 }; }
  const dailyCap = positiveInt(env.CODELY_AI_DAILY_REQUESTS, 500);
  const accountCap = positiveInt(env.CODELY_AI_ACCOUNT_DAILY_REQUESTS, 20);
  const reservationTimeoutMs = Math.max(60000, Math.min(86400000, positiveInt(env.CODELY_AI_RESERVATION_TIMEOUT_MS, 15 * 60000)));
  const idempotencyTtlMs = Math.max(60000, Math.min(7 * 86400000, positiveInt(env.CODELY_AI_IDEMPOTENCY_TTL_MS, 86400000)));
  const enforceLimits = enabled(env.CODELY_AI_ENFORCE_LIMITS);
  const accounts = new Map();
  const usage = Object.assign({ day: '' }, emptyUsage());
  function today() {
    const d = new Date().toISOString().slice(0, 10);
    if (usage.day !== d) { Object.assign(usage, emptyUsage(), { day: d }); accounts.clear(); }
    return usage;
  }
  function accountUsage(accountId) {
    today();
    if (!accountId) return null;
    if (!accounts.has(accountId)) accounts.set(accountId, emptyUsage());
    return accounts.get(accountId);
  }
  /* Synchronous reservation happens before provider I/O, so concurrent requests cannot pass
     the same remaining slot in this Node process. */
  function reserveLocal(accountId) {
    const u = today(), a = accountUsage(accountId);
    if (enforceLimits && u.requests >= dailyCap) { const e = new Error('Codely AI reached the daily request limit on this server (' + dailyCap + '). It resets at midnight UTC.'); e.status = 429; throw e; }
    if (enforceLimits && a && a.requests >= accountCap) { const e = new Error('Your Codely AI daily request limit is reached. It resets at midnight UTC.'); e.status = 429; throw e; }
    u.requests++;
    if (a) a.requests++;
    return { day: u.day, account: a, done: false };
  }
  function finishLocal(reservation, outcome, tokens) {
    if (!reservation || reservation.done || today().day !== reservation.day) return;
    reservation.done = true;
    const targets = reservation.account ? [usage, reservation.account] : [usage];
    targets.forEach(function (u) {
      if (outcome === 'cancelled') u.cancelled++;
      else if (outcome === 'failed') u.failed++;
      else u.succeeded++;
      if (tokens) {
        u.inputTokens += Number.isFinite(tokens.inputTokens) && tokens.inputTokens > 0 ? tokens.inputTokens : 0;
        u.outputTokens += Number.isFinite(tokens.outputTokens) && tokens.outputTokens > 0 ? tokens.outputTokens : 0;
      }
    });
  }
  function cancelled(signal) { if (signal && signal.aborted) { const e = new Error('The AI request was cancelled.'); e.name = 'AbortError'; e.status = 499; throw e; } }
  function notConfigured() { const e = new Error('No AI provider is configured. ' + (picked.reason || '')); e.status = 503; return e; }
  function requestHash(operation, value) { return crypto.createHash('sha256').update(JSON.stringify({ operation: operation, value: value })).digest('hex'); }
  function conflict(message, code) { const e = new Error(message); e.status = 409; e.code = code; return e; }
  async function claimHosted(accountId, operation, requestId, value) {
    if (!idempotencyRepository) return { state: 'disabled', requestId: requestId || crypto.randomUUID(), recovered: false };
    if (!accountId) { const e = new Error('An authenticated account is required for hosted AI.'); e.status = 401; throw e; }
    const id = requestId || crypto.randomUUID();
    const claim = await idempotencyRepository.claim(accountId, operation, id, requestHash(operation, value), new Date(Date.now() + idempotencyTtlMs).toISOString());
    if (claim.state === 'processing') throw conflict('This AI request is already being processed.', 'ai_request_in_progress');
    if (claim.state === 'ambiguous') throw conflict('This AI request may already have reached the provider. Codely will not dispatch it again automatically.', 'ai_request_ambiguous');
    if (claim.state === 'failed') throw conflict('This AI request previously failed and will not be dispatched again with the same request identifier.', 'ai_request_failed');
    return Object.assign({ requestId: id }, claim);
  }
  async function reconcileReplay(accountId, requestId) {
    if (usageRepository) await usageRepository.commit(accountId, requestId, { provider: adapter && adapter.id, model: adapter && adapter.model, providerMetadata: { recovery: 'stored-result-replay' } });
  }
  async function markDispatched(accountId, operation, requestId) {
    if (idempotencyRepository && !await idempotencyRepository.markDispatched(accountId, operation, requestId)) { const e = new Error('The AI request dispatch could not be recorded safely.'); e.status = 503; e.code = 'ai_dispatch_not_recorded'; throw e; }
  }
  async function storeResult(accountId, operation, requestId, body) {
    if (idempotencyRepository && !await idempotencyRepository.complete(accountId, operation, requestId, 200, body)) { const e = new Error('The AI result could not be stored safely for recovery.'); e.status = 503; e.code = 'ai_result_not_stored'; throw e; }
  }
  async function storeFailure(accountId, operation, requestId, error) {
    if (!idempotencyRepository) return;
    await idempotencyRepository.fail(accountId, operation, requestId, Number(error && error.status) || 502, { error: 'AI request did not complete.', code: error && error.code || 'ai_request_failed' });
  }
  async function reserveHosted(accountId, surface, requestId, recoverDuplicate) {
    if (!usageRepository) return reserveLocal(accountId);
    if (!accountId) { const e = new Error('An authenticated account is required for hosted AI.'); e.status = 401; throw e; }
    const id = requestId || crypto.randomUUID();
    const result = await usageRepository.reserve(accountId, { requestId: id, surface: surface, requestUnits: 1, accountDailyLimit: enforceLimits ? accountCap : 1000000, serverDailyLimit: enforceLimits ? dailyCap : 1000000, abandonBefore: new Date(Date.now() - reservationTimeoutMs).toISOString(), recoverDuplicate: recoverDuplicate === true });
    if (!result.accepted) { const e = new Error(result.reason === 'server_limit' ? 'Codely AI reached the daily server allowance. It resets at midnight UTC.' : 'Your Codely AI daily allowance is reached. It resets at midnight UTC.'); e.status = 429; e.code = result.reason; throw e; }
    if (result.duplicate) { const e = new Error('This AI request was already accepted. Use a new request identifier instead of dispatching it twice.'); e.status = 409; e.code = 'duplicate_ai_request'; throw e; }
    return { durable: true, accountId: accountId, requestId: id, done: false, duplicate: !!result.duplicate };
  }
  async function finishHosted(reservation, outcome, tokens) {
    if (!reservation || reservation.done) return;
    if (!reservation.durable) return finishLocal(reservation, outcome, tokens);
    reservation.done = true;
    if (outcome === 'succeeded') await usageRepository.commit(reservation.accountId, reservation.requestId, { provider: adapter && adapter.id, model: adapter && adapter.model, providerMetadata: { inputTokens: tokens && tokens.inputTokens || 0, outputTokens: tokens && tokens.outputTokens || 0 } });
    else await usageRepository.release(reservation.accountId, reservation.requestId, outcome === 'failed');
  }
  function statusView(accountId) {
    const u = today(), a = accountUsage(accountId), view = a || u;
    const base = { modes: Modes.list(), usage: { day: u.day, requests: usageRepository ? null : view.requests, succeeded: usageRepository ? null : view.succeeded, failed: usageRepository ? null : view.failed, cancelled: usageRepository ? null : view.cancelled, dailyLimit: a ? accountCap : dailyCap, inputTokens: usageRepository ? null : view.inputTokens, outputTokens: usageRepository ? null : view.outputTokens, instantAnswers: view.instant, scope: a ? 'account' : 'server', enforced: enforceLimits, durable: !!usageRepository, resets: usageRepository ? 'midnight UTC' : 'process restart or midnight UTC', server: { requests: usageRepository ? null : u.requests, dailyLimit: dailyCap } } };
    if (adapter) return Object.assign({ configured: true, provider: adapter.name, providerId: adapter.id, model: adapter.model, features: { studio: true, chat: true, stream: true, tools: true, knowledge: true } }, base);
    return Object.assign({ configured: false, reason: picked.reason, features: { chat: false, instant: true, knowledge: true } }, base);
  }
  return {
    adapter: adapter,
    knowledge: knowledge,
    status: function (accountId) {
      return statusView(accountId);
    },
    statusAsync: async function (accountId) {
      const value = statusView(accountId);
      if (!usageRepository || !accountId) return value;
      const summary = await usageRepository.summary(accountId);
      value.usage.day = summary.day; value.usage.requests = summary.used; value.usage.reserved = summary.reserved; value.usage.succeeded = summary.committed; value.usage.committed = summary.committed;
      return value;
    },
    run: async function (mode, input, signal, accountId, requestId) {
      if (!adapter) throw notConfigured();
      const approved = knowledge.get(), grounding = groundInput(mode, input, approved);
      input = grounding.input;
      const prompt = buildPrompt(mode, input);
      cancelled(signal);
      const operation = 'ai:studio:' + mode;
      const claim = await claimHosted(accountId, operation, requestId, input);
      if (claim.state === 'replay') { await reconcileReplay(accountId, claim.requestId); return claim.responseBody && claim.responseBody.result; }
      let reservation, out, dispatched = false, resultStored = false;
      try {
        reservation = await reserveHosted(accountId, 'ai-studio', claim.requestId, claim.recovered);
        await markDispatched(accountId, operation, claim.requestId); dispatched = true;
        out = await adapter.generateJSON({ system: SYSTEM, messages: [{ role: 'user', content: prompt }], schema: CodelyAI.RESULT_SCHEMA, maxTokens: 32000, signal: signal });
        cancelled(signal);
        if (out.refused) {
          const r = CodelyAI.emptyResult('Request declined');
          r.summary = 'The AI model declined this request. Try rephrasing it as a UI component or page.';
          r.warnings = ['needs-input'];
          await storeResult(accountId, operation, claim.requestId, { result: r }); resultStored = true;
          await finishHosted(reservation, 'succeeded', out.usage);
          return r;
        }
        if (out.truncated) { const e = new Error('The result was too long and got cut off. Ask for a smaller component.'); e.status = 502; throw e; }
        let result;
        try { result = JSON.parse(stripFence(out.text)); } catch (e) { const er = new Error('The AI returned a result Codely could not read. Please try again.'); er.status = 502; throw er; }
        attachProvenance(result, grounding);
        validateCompatibility(mode, input, grounding, result);
        const v = CodelyAI.validate(result, approved);
        if (!v.ok) { const er = new Error('The AI result failed validation: ' + v.errors.slice(0, 3).join('; ')); er.status = 502; throw er; }
        await storeResult(accountId, operation, claim.requestId, { result: result }); resultStored = true;
        await finishHosted(reservation, 'succeeded', out.usage);
        return result;
      } catch (e) {
        if (!resultStored && (!dispatched || e.code !== 'ai_result_not_stored')) await storeFailure(accountId, operation, claim.requestId, e);
        if (!(dispatched && e.code === 'ai_result_not_stored')) await finishHosted(reservation, (signal && signal.aborted) || e.name === 'AbortError' ? 'cancelled' : 'failed', out && out.usage);
        throw e;
      }
    },
    /* emit(event) gets {t:'delta',text} / {t:'tool',...} / {t:'sources',...}. Instant answers work without a provider. */
    chat: async function (body, emit, signal, accountId, requestId) {
      const k = knowledge.get();
      const input = Agent.checkInput(body);
      const last = input.messages[input.messages.length - 1].content;
      if (Agent.instant(k, last)) { today().instant++; const a = accountUsage(accountId); if (a) a.instant++; return Agent.chat(null, k, body, emit, signal); }
      if (!adapter) throw notConfigured();
      cancelled(signal);
      const operation = 'ai:chat';
      const claim = await claimHosted(accountId, operation, requestId, input);
      if (claim.state === 'replay') { await reconcileReplay(accountId, claim.requestId); const saved = claim.responseBody || {}; (saved.events || []).forEach(emit); return saved.result; }
      let reservation, out, dispatched = false, resultStored = false;
      const events = [];
      function capture(event) { if (events.length < 512) events.push(JSON.parse(JSON.stringify(event))); emit(event); }
      try {
        reservation = await reserveHosted(accountId, 'ask-codely', claim.requestId, claim.recovered);
        await markDispatched(accountId, operation, claim.requestId); dispatched = true;
        out = await Agent.chat(adapter, k, body, capture, signal);
        cancelled(signal);
        await storeResult(accountId, operation, claim.requestId, { result: out, events: events }); resultStored = true;
        await finishHosted(reservation, 'succeeded', out.usage);
        return out;
      } catch (e) {
        if (!resultStored && (!dispatched || e.code !== 'ai_result_not_stored')) await storeFailure(accountId, operation, claim.requestId, e);
        if (!(dispatched && e.code === 'ai_result_not_stored')) await finishHosted(reservation, (signal && signal.aborted) || e.name === 'AbortError' ? 'cancelled' : 'failed', out && out.usage);
        throw e;
      }
    }
  };
}
/* Some models wrap JSON in a markdown fence even in JSON mode. */
function stripFence(t) { const m = /^\s*```(?:json)?\s*([\s\S]*?)\s*```\s*$/.exec(t || ''); return m ? m[1] : t; }

module.exports = { createProvider: createProvider, buildPrompt: buildPrompt, groundInput: groundInput, attachProvenance: attachProvenance, SYSTEM: SYSTEM, DEFAULT_MODEL: DEFAULT_MODEL };
