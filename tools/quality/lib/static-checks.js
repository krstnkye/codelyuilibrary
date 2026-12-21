'use strict';
/*
 * Static (no browser) checks for the Automated Quality Engine:
 *   htmlLint   - check 7: unbalanced/stray tags, duplicate ids, nested interactive
 *   cssStatic  - check 5: unbalanced braces/comments/strings, empty CSS for a selector
 *   assetRefs  - check 14: url()/src/href references that cannot resolve offline
 * Each returns { status: 'pass'|'fail'|'skipped', problems: [...] }.
 * These are deliberately conservative: they only fail on things that are
 * definitely wrong, so a failure is worth a human look.
 */

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
/* Elements whose end tag the HTML parser may legitimately imply. */
const OPTIONAL_END = new Set(['p', 'li', 'dt', 'dd', 'option', 'optgroup', 'tr', 'td', 'th', 'thead', 'tbody', 'tfoot', 'colgroup', 'rt', 'rp', 'caption', 'html', 'head', 'body']);
const RAW = new Set(['script', 'style', 'textarea', 'title']);
const INTERACTIVE = new Set(['a', 'button']);

function stripComments(html) { return html.replace(/<!--[\s\S]*?-->/g, ''); }

function htmlLint(html) {
  const problems = [];
  if (!html || !String(html).trim()) return { status: 'skipped', problems: ['no HTML'] };
  const src = stripComments(String(html));
  const stack = [];
  const ids = new Map();
  const re = /<\/?([a-zA-Z][a-zA-Z0-9-]*)((?:\s+[^\s"'>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)\s*(\/?)>/g;
  let m;
  while ((m = re.exec(src))) {
    const raw = m[0], tag = m[1].toLowerCase(), attrs = m[2] || '';
    const closing = raw[1] === '/';
    if (!closing) {
      const idm = attrs.match(/\sid\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
      if (idm) { const id = idm[1] || idm[2] || idm[3]; if (!/\$\{|\{\{/.test(id)) ids.set(id, (ids.get(id) || 0) + 1); }
      if (INTERACTIVE.has(tag) && stack.some((t) => INTERACTIVE.has(t))) problems.push(`<${tag}> nested inside interactive <${stack.filter((t) => INTERACTIVE.has(t)).pop()}>`);
      if (VOID.has(tag) || m[3] === '/') continue;
      if (RAW.has(tag)) {
        const end = src.toLowerCase().indexOf('</' + tag, re.lastIndex);
        if (end === -1) { problems.push(`<${tag}> is never closed`); break; }
        re.lastIndex = end;
        stack.push(tag);
        continue;
      }
      if (tag === 'p' && stack[stack.length - 1] === 'p') stack.pop();
      stack.push(tag);
    } else {
      if (VOID.has(tag)) { problems.push(`stray end tag </${tag}> for a void element`); continue; }
      const at = stack.lastIndexOf(tag);
      if (at === -1) { problems.push(`stray end tag </${tag}>`); continue; }
      const skipped = stack.splice(at).slice(1).filter((t) => !OPTIONAL_END.has(t));
      for (const t of skipped) problems.push(`<${t}> is not closed before </${tag}>`);
    }
  }
  for (const t of stack) if (!OPTIONAL_END.has(t)) problems.push(`<${t}> is never closed`);
  for (const [id, n] of ids) if (n > 1) problems.push(`duplicate id="${id}" (${n}×)`);
  return { status: problems.length ? 'fail' : 'pass', problems: [...new Set(problems)].slice(0, 20) };
}

function cssStatic(css, selector, other) {
  const problems = [];
  if (!css || !String(css).trim()) return { status: 'skipped', problems: ['no CSS'] };
  const s = String(css);
  let depth = 0, quote = null, comment = false, paren = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s[i], n = s[i + 1];
    if (comment) { if (c === '*' && n === '/') { comment = false; i++; } continue; }
    if (quote) { if (c === '\\') { i++; continue; } if (c === quote) quote = null; else if (c === '\n') { problems.push('unterminated string'); quote = null; } continue; }
    if (c === '/' && n === '*') { comment = true; i++; continue; }
    if (c === '"' || c === "'") { quote = c; continue; }
    if (c === '(') paren++;
    else if (c === ')') paren--;
    else if (c === '{') depth++;
    else if (c === '}') { depth--; if (depth < 0) { problems.push('unexpected "}"'); depth = 0; } }
  }
  if (comment) problems.push('unterminated comment');
  if (depth > 0) problems.push(`${depth} unclosed "{"`);
  if (paren !== 0) problems.push('unbalanced parentheses');
  if (/\{\{(?!IMG\}\})[^}]*\}\}/.test(s)) problems.push('unreplaced template token ' + s.match(/\{\{(?!IMG\}\})[^}]*\}\}/)[0]);
  if (/:\s*(undefined|NaN|null)\s*[;}]/.test(s)) problems.push('declaration value is undefined/NaN/null');
  if (selector && !/^\s*$/.test(selector)) {
    const first = selector.split(/[\s,>+~:]/).filter(Boolean)[0];
    /* JS-only components may style nothing; fail only if the selector is used nowhere. */
    if (first && /^[.#]/.test(first) && s.indexOf(first) === -1 && String(other || '').indexOf(first.slice(1)) === -1) problems.push(`main selector ${first} is not used by the CSS, HTML or JS`);
  }
  return { status: problems.length ? 'fail' : 'pass', problems };
}

function assetRefs(code) {
  const problems = [];
  const refs = [];
  const all = [code.html || '', code.css || '', typeof code.js === 'string' ? code.js : ''];
  const push = (u, where) => { if (u) refs.push({ u: u.trim().replace(/^['"]|['"]$/g, ''), where }); };
  for (const m of all[1].matchAll(/url\(\s*([^)]+?)\s*\)/g)) push(m[1], 'css url()');
  for (const m of all[0].matchAll(/\s(?:src|href|poster|data-src)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) push(m[1] || m[2], 'html attribute');
  for (const m of all[0].matchAll(/srcset\s*=\s*"([^"]*)"/gi)) for (const part of m[1].split(',')) push(part.trim().split(/\s+/)[0], 'srcset');
  for (const m of all[0].matchAll(/url\(\s*([^)]+?)\s*\)/g)) push(m[1], 'inline style url()');
  for (const r of refs) {
    const u = r.u;
    if (!u || u === '#' || /^#/.test(u) || /^(data:|blob:|about:|mailto:|tel:|javascript:)/i.test(u)) continue;
    if (/\{\{IMG\}\}/.test(u)) continue; /* replaced by the app (placeholder) and by export (example URL) */
    if (/\$\{|\{\{/.test(u)) continue; /* built at runtime by the component's JS */
    if (/^https?:\/\//i.test(u)) { if (!/^https:/i.test(u)) problems.push(`insecure http reference ${u} (${r.where})`); else problems.push(`external dependency ${u} (${r.where})`); continue; }
    if (/^\/\//.test(u)) { problems.push(`protocol-relative external reference ${u}`); continue; }
    problems.push(`relative asset ${u} (${r.where}) is not shipped with the component`);
  }
  /* External https references are allowed (fonts, CDN demos) but reported; only
     relative or insecure references fail, because they break in any export. */
  const hard = problems.filter((p) => !/^external dependency/.test(p));
  return { status: hard.length ? 'fail' : 'pass', problems, external: problems.filter((p) => /^external dependency/.test(p)).length };
}

module.exports = { htmlLint, cssStatic, assetRefs };
