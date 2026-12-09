/* Codely AI provider adapter: Google Gemini (REST generateContent / streamGenerateContent).
   No SDK, no extra dependency: it uses the global fetch in Node 20+.
   The API key is sent in the x-goog-api-key header from the server only. */
'use strict';
const util = require('./util.js');

const BASE = 'https://generativelanguage.googleapis.com/v1beta/models/';
const DEFAULT_MODEL = 'gemini-3.5-flash-lite';
const BLOCKED = ['SAFETY', 'RECITATION', 'BLOCKLIST', 'PROHIBITED_CONTENT', 'SPII', 'LANGUAGE', 'IMAGE_SAFETY'];

/* Neutral messages -> Gemini contents. */
function toContents(messages) {
  return messages.map(function (m) {
    if (m.role === 'tool') return { role: 'user', parts: m.results.map(function (r) { const fr = { name: r.name, response: { result: r.content } }; if (r.id && !/^call_/.test(r.id)) fr.id = r.id; return { functionResponse: fr }; }) };
    if (m.role === 'assistant') return { role: 'model', parts: m.raw && m.raw.gemini ? m.raw.gemini : [{ text: String(m.content || '') }] };
    return { role: 'user', parts: [{ text: String(m.content) }] };
  });
}
/* Gemini function parameters use an OpenAPI subset: drop keywords it may not accept. */
function cleanSchema(s) {
  if (!s || typeof s !== 'object') return s;
  const out = {};
  Object.keys(s).forEach(function (k) {
    if (k === 'maxLength' || k === 'additionalProperties') return;
    if (k === 'properties') { out.properties = {}; Object.keys(s.properties).forEach(function (p) { out.properties[p] = cleanSchema(s.properties[p]); }); return; }
    out[k] = k === 'items' ? cleanSchema(s[k]) : s[k];
  });
  return out;
}
function toolsFor(decls) {
  if (!decls || !decls.length) return undefined;
  return [{ functionDeclarations: decls.map(function (d) {
    const f = { name: d.name, description: d.description };
    if (d.parameters && d.parameters.properties && Object.keys(d.parameters.properties).length) f.parameters = cleanSchema(d.parameters);
    return f;
  }) }];
}

async function readError(res) {
  let detail = '';
  try { const j = await res.json(); detail = (j && j.error && j.error.message) || ''; } catch (e) { /* ignore */ }
  if ((res.status === 400 && /API key/i.test(detail)) || res.status === 401 || res.status === 403) return util.httpError('The Gemini API key was rejected. Check GEMINI_API_KEY in .env.', 401);
  if (res.status === 404) return util.httpError('Gemini model not found. Check CODELY_AI_MODEL in .env.', 502);
  if (res.status === 429) return util.httpError('The Gemini quota or rate limit was reached. Wait a moment and try again.', 429);
  return util.httpError('Gemini request failed (' + res.status + ')' + (detail ? ': ' + detail.slice(0, 200) : '') + '.', 502);
}

function usageOf(u) {
  if (!u) return null;
  return { inputTokens: u.promptTokenCount || 0, outputTokens: (u.candidatesTokenCount || 0) + (u.thoughtsTokenCount || 0) };
}

function createGemini(opts) {
  const apiKey = opts.apiKey;
  const model = opts.model || DEFAULT_MODEL;
  const doFetch = opts.fetch || (typeof fetch === 'function' ? fetch : null);
  const timeoutMs = opts.timeoutMs || 60000;
  function headers() { return { 'content-type': 'application/json', 'x-goog-api-key': apiKey }; }
  function body(req, json) {
    const gen = { maxOutputTokens: req.maxTokens || 8192 };
    if (typeof req.temperature === 'number') gen.temperature = req.temperature;
    if (json) { gen.responseMimeType = 'application/json'; gen.responseJsonSchema = req.schema; }
    if (opts.thinking) gen.thinkingConfig = { thinkingLevel: opts.thinking };
    const b = { systemInstruction: { parts: [{ text: req.system }] }, contents: toContents(req.messages), generationConfig: gen };
    const tools = toolsFor(req.tools); if (tools) b.tools = tools;
    return JSON.stringify(b);
  }
  async function call(url, req, json) {
    if (!doFetch) throw util.httpError('This Node version has no fetch. Use Node 20 or newer.', 503);
    const t = util.withTimeout(req.signal, req.timeoutMs || timeoutMs);
    try {
      const res = await doFetch(url, { method: 'POST', headers: headers(), body: body(req, json), signal: t.signal });
      if (!res.ok) throw await readError(res);
      return { res: res, t: t };
    } catch (e) { t.done(); throw util.timeoutAware(e, t, req.signal); }
  }

  /* One model turn, streamed. Text chunks go to onDelta. Returns
     {text, toolCalls:[{id,name,args}], raw, refused, truncated, usage}. */
  async function turn(req, onDelta) {
    const c = await call(BASE + encodeURIComponent(model) + ':streamGenerateContent?alt=sse', req, false);
    const parts = []; let text = '', refused = false, finish = '', usage = null;
    try {
      await util.readSSE(c.res.body, function (data) {
        let j; try { j = JSON.parse(data); } catch (e) { return; }
        if (j.promptFeedback && j.promptFeedback.blockReason) refused = true;
        if (j.usageMetadata) usage = usageOf(j.usageMetadata);
        const cand = j.candidates && j.candidates[0];
        if (!cand) return;
        if (cand.finishReason) { finish = cand.finishReason; if (BLOCKED.indexOf(finish) !== -1) refused = true; }
        ((cand.content && cand.content.parts) || []).forEach(function (p) {
          parts.push(p);
          if (typeof p.text === 'string' && !p.thought) { text += p.text; if (onDelta && p.text) onDelta(p.text); }
        });
      });
    } catch (e) { throw util.timeoutAware(e, c.t, req.signal); } finally { c.t.done(); }
    const toolCalls = parts.filter(function (p) { return p.functionCall; }).map(function (p, i) { return { id: p.functionCall.id || ('call_' + i), name: p.functionCall.name, args: p.functionCall.args || {} }; });
    return { text: text, toolCalls: toolCalls, raw: { gemini: parts }, refused: refused, truncated: finish === 'MAX_TOKENS', usage: usage };
  }

  return {
    id: 'gemini', name: 'Google Gemini', model: model,
    capabilities: { stream: true, tools: true, json: true },
    turn: turn,
    streamText: function (req, onDelta) { return turn(Object.assign({}, req, { tools: null }), onDelta); },
    /* One JSON object that follows req.schema. Returns {refused, text, truncated, usage}. */
    generateJSON: async function (req) {
      const c = await call(BASE + encodeURIComponent(model) + ':generateContent', req, true);
      let j;
      try { j = await c.res.json(); } catch (e) { throw util.timeoutAware(e, c.t, req.signal); } finally { c.t.done(); }
      const refusedPrompt = !!(j.promptFeedback && j.promptFeedback.blockReason);
      const cand = j.candidates && j.candidates[0];
      const parts = (cand && cand.content && cand.content.parts) || [];
      const text = parts.filter(function (p) { return typeof p.text === 'string' && !p.thought; }).map(function (p) { return p.text; }).join('');
      return { refused: refusedPrompt || (cand && BLOCKED.indexOf(cand.finishReason) !== -1) || false, text: text, truncated: !!(cand && cand.finishReason === 'MAX_TOKENS'), usage: usageOf(j.usageMetadata) };
    }
  };
}

module.exports = { createGemini: createGemini, DEFAULT_MODEL: DEFAULT_MODEL, toContents: toContents, cleanSchema: cleanSchema };
