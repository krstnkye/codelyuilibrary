/* Codely AI agent: browser client.
   - status(): asks the local server whether an AI provider is connected (cached)
   - context(): finds the library components that best match a message, using the
     browser's own registry search, so the model only recommends real components
   - stream(): POSTs the chat to /api/ai/chat and reads the Server-Sent Events
   - markdown(): turns the model's markdown into safe HTML (everything is escaped first;
     links are allowed only to Codely routes (#...) and https pages)
   No API keys ever live here. UMD so the pure parts can be unit-tested in Node. */
(function (root, factory) {
  var m = factory();
  if (typeof module === 'object' && module.exports) module.exports = m;
  else root.CodelyAgent = m;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var ENDPOINT = 'api/ai/chat';
  var statusP = null;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  function status(fresh) {
    if (statusP && !fresh) return statusP;
    if (typeof fetch === 'undefined') return Promise.resolve({ connected: false });
    statusP = fetch('api/ai/status', { headers: { accept: 'application/json' } })
      .then(function (r) { return r.ok ? r.json() : { configured: false }; })
      .then(function (s) { return s && s.configured && (!s.features || s.features.chat) ? { connected: true, provider: s.provider, model: s.model } : { connected: false, reason: s && s.reason }; })
      .catch(function () { return { connected: false, reason: 'No AI server is running.' }; });
    return statusP;
  }

  /* reg: CodelyRegistry.build() result; Registry: the CodelyRegistry module. */
  function context(msg, reg, Registry, extra) {
    var out = { page: (extra && extra.page) || '', platform: (extra && extra.platform) || '', components: [] };
    if (!reg || !Registry || !Registry.query) return out;
    var words = String(msg || '').toLowerCase().replace(/<[^>]*>/g, ' ').replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/)
      .filter(function (w) { return w.length > 2 && STOP.indexOf(w) === -1; }).slice(0, 12);
    if (!words.length) return out;
    var seen = {}, hits = [];
    function add(list) { list.forEach(function (r) { if (!seen[r.id] && hits.length < 10) { seen[r.id] = 1; hits.push(r); } }); }
    add(Registry.query(reg, { q: words.join(' ') }).slice(0, 10));
    if (hits.length < 6) words.forEach(function (w) { add(Registry.query(reg, { q: w }).slice(0, 3)); });
    out.components = hits.map(function (r) { return { id: r.id, name: r.name, category: r.categoryName || r.category, description: r.description || '' }; });
    return out;
  }
  var STOP = ['the', 'and', 'for', 'you', 'can', 'how', 'what', 'with', 'this', 'that', 'want', 'need', 'make', 'help', 'please', 'paano', 'yung', 'ang', 'mga', 'para', 'gusto', 'ako', 'ko', 'mo', 'naman', 'lang', 'show', 'give', 'find', 'some', 'have', 'does', 'any', 'one', 'use', 'get', 'are', 'there', 'codely'];

  /* stream(messages, ctx, {onDelta, signal}) -> Promise<{text, refused, truncated, provider}> */
  function stream(messages, ctx, opts) {
    opts = opts || {};
    return fetch(ENDPOINT, { method: 'POST', headers: { 'content-type': 'application/json', accept: 'text/event-stream' }, body: JSON.stringify({ messages: messages, context: ctx || {} }), signal: opts.signal })
      .then(function (r) {
        var type = r.headers.get('content-type') || '';
        if (!r.ok || type.indexOf('text/event-stream') === -1) {
          return r.json().catch(function () { return {}; }).then(function (j) { throw new Error((j && j.error) || 'AI request failed (' + r.status + ')'); });
        }
        var reader = r.body.getReader(), dec = new TextDecoder(), buf = '', full = '', done = null, err = null;
        function handle(ev) {
          var data = ev.split(/\r?\n/).filter(function (l) { return l.indexOf('data:') === 0; }).map(function (l) { return l.slice(5).trim(); }).join('');
          if (!data) return;
          var j; try { j = JSON.parse(data); } catch (e) { return; }
          if (j.t === 'delta' && typeof j.text === 'string') { full += j.text; if (opts.onDelta) opts.onDelta(j.text, full); }
          else if (j.t === 'done') done = j;
          else if (j.t === 'error') err = new Error(j.error || 'The AI stopped with an error.');
        }
        function pump() {
          return reader.read().then(function (x) {
            if (x.value) buf += dec.decode(x.value, { stream: true });
            var i;
            while ((i = buf.indexOf('\n\n')) !== -1) { handle(buf.slice(0, i)); buf = buf.slice(i + 2); }
            if (!x.done) return pump();
            if (buf.trim()) handle(buf);
            if (err) { err.partial = full; throw err; }
            return { text: full, refused: !!(done && done.refused), truncated: !!(done && done.truncated), provider: done && done.provider };
          });
        }
        return pump();
      });
  }

  /* ---------- safe markdown ---------- */
  function safeHref(h) {
    h = String(h || '').trim();
    if (/^#[\w\-/?=&.%]*$/.test(h)) return h;
    if (/^https:\/\/[^\s"'<>]+$/i.test(h)) return h;
    return null;
  }
  function inline(s) {
    var codes = [];
    s = s.replace(/`([^`\n]+)`/g, function (m, c) { codes.push('<code>' + esc(c) + '</code>'); return '\u0000' + (codes.length - 1) + '\u0000'; });
    var links = [];
    s = s.replace(/\[([^\]\n]{1,200})\]\(([^)\s]{1,400})\)/g, function (m, t, h) {
      var href = safeHref(h);
      var html = href ? '<a href="' + esc(href) + '"' + (href.charAt(0) === '#' ? ' data-agent-link' : ' target="_blank" rel="noopener noreferrer"') + '>' + esc(t) + '</a>' : esc(t);
      links.push(html); return '\u0001' + (links.length - 1) + '\u0001';
    });
    s = esc(s)
      .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,!?:;]|$)/g, '$1<em>$2</em>');
    s = s.replace(/\u0001(\d+)\u0001/g, function (m, i) { return links[+i]; }).replace(/\u0000(\d+)\u0000/g, function (m, i) { return codes[+i]; });
    return s;
  }
  function markdown(src) {
    var lines = String(src || '').replace(/\r\n/g, '\n').split('\n'), out = [], i = 0, para = [], list = null;
    function flushPara() { if (para.length) { out.push('<p>' + para.map(inline).join('<br>') + '</p>'); para = []; } }
    function flushList() { if (list) { out.push('<' + list.tag + '>' + list.items.map(function (x) { return '<li>' + inline(x) + '</li>'; }).join('') + '</' + list.tag + '>'); list = null; } }
    while (i < lines.length) {
      var line = lines[i], m;
      if ((m = /^\s*```\s*([\w+-]*)\s*$/.exec(line))) {
        flushPara(); flushList();
        var lang = m[1] || '', code = []; i++;
        while (i < lines.length && !/^\s*```\s*$/.test(lines[i])) { code.push(lines[i]); i++; }
        i++;
        out.push('<div class="agent-code"><div class="agent-code-h"><span>' + esc(lang || 'code') + '</span><button type="button" class="agent-copy" data-agent-copy>Copy</button></div><pre><code>' + esc(code.join('\n')) + '</code></pre></div>');
        continue;
      }
      if ((m = /^\s*(#{1,4})\s+(.+)$/.exec(line))) { flushPara(); flushList(); out.push('<p class="agent-h"><strong>' + inline(m[2]) + '</strong></p>'); i++; continue; }
      if ((m = /^\s*[-*•]\s+(.+)$/.exec(line))) { flushPara(); if (!list || list.tag !== 'ul') { flushList(); list = { tag: 'ul', items: [] }; } list.items.push(m[1]); i++; continue; }
      if ((m = /^\s*\d+[.)]\s+(.+)$/.exec(line))) { flushPara(); if (!list || list.tag !== 'ol') { flushList(); list = { tag: 'ol', items: [] }; } list.items.push(m[1]); i++; continue; }
      if (!line.trim()) { flushPara(); flushList(); i++; continue; }
      flushList(); para.push(line); i++;
    }
    flushPara(); flushList();
    return out.join('');
  }

  return { status: status, context: context, stream: stream, markdown: markdown, safeHref: safeHref, esc: esc };
});
