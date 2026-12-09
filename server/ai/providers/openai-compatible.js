/* Codely AI provider adapter: any OpenAI-compatible Chat Completions API.
   Covers OpenAI, DeepSeek and local models served by Ollama (and other compatible servers).
   Settings come from the registry (server/ai/index.js): baseUrl, apiKey (optional for Ollama), model.
   Streaming (SSE), function/tool calling, JSON output and usage are supported where the server supports them. */
'use strict';
const util = require('./util.js');

function toMessages(system, messages) {
  const out = [{ role: 'system', content: system }];
  messages.forEach(function (m) {
    if (m.role === 'tool') { m.results.forEach(function (r) { out.push({ role: 'tool', tool_call_id: r.id, content: JSON.stringify(r.content) }); }); return; }
    if (m.role === 'assistant') { out.push(m.raw && m.raw.openai ? m.raw.openai : { role: 'assistant', content: String(m.content || '') }); return; }
    out.push({ role: 'user', content: String(m.content) });
  });
  return out;
}

function createOpenAICompatible(opts) {
  const id = opts.id || 'openai';
  const name = opts.name || 'OpenAI-compatible';
  const model = opts.model;
  const base = String(opts.baseUrl || '').replace(/\/+$/, '');
  const doFetch = opts.fetch || (typeof fetch === 'function' ? fetch : null);
  const timeoutMs = opts.timeoutMs || 60000;
  if (!model) throw util.httpError('Set CODELY_AI_MODEL in .env to the ' + name + ' model you want to use.', 503);
  if (!base) throw util.httpError('No base URL for ' + name + '.', 503);
  function headers() { const h = { 'content-type': 'application/json' }; if (opts.apiKey) h.authorization = 'Bearer ' + opts.apiKey; return h; }
  async function post(payload, req) {
    if (!doFetch) throw util.httpError('This Node version has no fetch. Use Node 20 or newer.', 503);
    const t = util.withTimeout(req.signal, req.timeoutMs || timeoutMs);
    try {
      const res = await doFetch(base + '/chat/completions', { method: 'POST', headers: headers(), body: JSON.stringify(payload), signal: t.signal });
      if (!res.ok) {
        let detail = ''; try { const j = await res.json(); detail = (j && j.error && (j.error.message || j.error)) || ''; } catch (e) { /* ignore */ }
        if (res.status === 401 || res.status === 403) throw util.httpError(name + ' rejected the API key. Check it in .env.', 401);
        if (res.status === 404) throw util.httpError(name + ' model or endpoint not found. Check CODELY_AI_MODEL and the base URL.', 502);
        if (res.status === 429) throw util.httpError(name + ' quota or rate limit reached. Wait a moment and try again.', 429);
        throw util.httpError(name + ' request failed (' + res.status + ')' + (detail ? ': ' + String(detail).slice(0, 200) : '') + '.', 502);
      }
      return { res: res, t: t };
    } catch (e) {
      t.done();
      if (e && e.cause && e.cause.code === 'ECONNREFUSED') throw util.httpError(name + ' is not reachable at ' + base + '. Is it running?', 503);
      throw util.timeoutAware(e, t, req.signal);
    }
  }
  function usageOf(u) { return u ? { inputTokens: u.prompt_tokens || 0, outputTokens: u.completion_tokens || 0 } : null; }

  async function turn(req, onDelta) {
    const payload = { model: model, messages: toMessages(req.system, req.messages), stream: true, max_tokens: req.maxTokens || 4096 };
    if (opts.streamUsage !== false) payload.stream_options = { include_usage: true };
    if (typeof req.temperature === 'number') payload.temperature = req.temperature;
    if (req.tools && req.tools.length) payload.tools = req.tools.map(function (t) { return { type: 'function', function: { name: t.name, description: t.description, parameters: t.parameters } }; });
    const c = await post(payload, req);
    let text = '', finish = '', usage = null; const calls = [];
    try {
      await util.readSSE(c.res.body, function (data) {
        let j; try { j = JSON.parse(data); } catch (e) { return; }
        if (j.usage) usage = usageOf(j.usage);
        const ch = j.choices && j.choices[0]; if (!ch) return;
        if (ch.finish_reason) finish = ch.finish_reason;
        const d = ch.delta || {};
        if (typeof d.content === 'string' && d.content) { text += d.content; if (onDelta) onDelta(d.content); }
        (d.tool_calls || []).forEach(function (tc) {
          const i = tc.index || 0; const cur = calls[i] || (calls[i] = { id: '', name: '', args: '' });
          if (tc.id) cur.id = tc.id; if (tc.function && tc.function.name) cur.name += tc.function.name; if (tc.function && tc.function.arguments) cur.args += tc.function.arguments;
        });
      });
    } catch (e) { throw util.timeoutAware(e, c.t, req.signal); } finally { c.t.done(); }
    const toolCalls = calls.filter(Boolean).map(function (x, i) { let a = {}; try { a = x.args ? JSON.parse(x.args) : {}; } catch (e) { a = x.args; } return { id: x.id || ('call_' + i), name: x.name, args: a }; });
    const raw = { role: 'assistant', content: text || null };
    if (toolCalls.length) raw.tool_calls = toolCalls.map(function (t) { return { id: t.id, type: 'function', function: { name: t.name, arguments: typeof t.args === 'string' ? t.args : JSON.stringify(t.args) } }; });
    return { text: text, toolCalls: toolCalls, raw: { openai: raw }, refused: finish === 'content_filter', truncated: finish === 'length', usage: usage };
  }

  return {
    id: id, name: name, model: model,
    capabilities: { stream: true, tools: true, json: true },
    turn: turn,
    streamText: function (req, onDelta) { return turn(Object.assign({}, req, { tools: null }), onDelta); },
    generateJSON: async function (req) {
      const payload = { model: model, messages: toMessages(req.system + '\nReturn only one JSON object that matches this JSON schema:\n' + JSON.stringify(req.schema), req.messages), max_tokens: req.maxTokens || 16000 };
      payload.response_format = opts.strictJson ? { type: 'json_schema', json_schema: { name: 'codely_result', schema: req.schema } } : { type: 'json_object' };
      const c = await post(payload, req);
      let j; try { j = await c.res.json(); } catch (e) { throw util.timeoutAware(e, c.t, req.signal); } finally { c.t.done(); }
      const ch = j.choices && j.choices[0];
      return { refused: !!(ch && ch.finish_reason === 'content_filter'), text: (ch && ch.message && ch.message.content) || '', truncated: !!(ch && ch.finish_reason === 'length'), usage: usageOf(j.usage) };
    }
  };
}

module.exports = { createOpenAICompatible: createOpenAICompatible };
