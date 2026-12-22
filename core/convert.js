/* Codely — code converters and export builders
   HTML/CSS/JS recipe -> React (JSX), TypeScript React, Next.js, Systeme.io snippet, standalone HTML.
   Pure string functions so they run in the browser and in Node tests. */
(function (root, factory) {
  var m = factory();
  if (typeof module === 'object' && module.exports) module.exports = m;
  else root.CodelyConvert = m;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var VOID = { area: 1, base: 1, br: 1, col: 1, embed: 1, hr: 1, img: 1, input: 1, link: 1, meta: 1, source: 1, track: 1, wbr: 1, param: 1 };
  var INLINE = { a: 1, b: 1, strong: 1, em: 1, i: 1, span: 1, code: 1, small: 1, label: 1, button: 1, img: 1, input: 1, svg: 1, kbd: 1, mark: 1, sup: 1, sub: 1, abbr: 1 };
  var ATTR = {
    'class': 'className', 'for': 'htmlFor', tabindex: 'tabIndex', readonly: 'readOnly', maxlength: 'maxLength', minlength: 'minLength',
    colspan: 'colSpan', rowspan: 'rowSpan', autocomplete: 'autoComplete', autofocus: 'autoFocus', autoplay: 'autoPlay',
    playsinline: 'playsInline', frameborder: 'frameBorder', allowfullscreen: 'allowFullScreen', crossorigin: 'crossOrigin',
    srcset: 'srcSet', enctype: 'encType', contenteditable: 'contentEditable', spellcheck: 'spellCheck', novalidate: 'noValidate',
    datetime: 'dateTime', inputmode: 'inputMode', enterkeyhint: 'enterKeyHint', accesskey: 'accessKey', referrerpolicy: 'referrerPolicy',
    viewbox: 'viewBox', preserveaspectratio: 'preserveAspectRatio', charset: 'charSet', formaction: 'formAction', usemap: 'useMap',
    cellpadding: 'cellPadding', cellspacing: 'cellSpacing', 'http-equiv': 'httpEquiv', popovertarget: 'popoverTarget',
    'xlink:href': 'xlinkHref', 'xmlns:xlink': 'xmlnsXlink', 'xml:space': 'xmlSpace', allowtransparency: 'allowTransparency',
    gradientunits: 'gradientUnits', gradienttransform: 'gradientTransform', patternunits: 'patternUnits', stddeviation: 'stdDeviation'
  };

  function camel(s) { return s.replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); }); }
  function pascal(name) {
    var p = String(name).replace(/[^A-Za-z0-9]+/g, ' ').trim().split(/\s+/).map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1); }).join('');
    if (!p) p = 'Component';
    if (/^[0-9]/.test(p)) p = 'C' + p;
    return p;
  }
  function kebab(name) { return String(name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'component'; }

  function splitDecls(s) {
    var out = [], cur = '', depth = 0, q = '';
    for (var i = 0; i < s.length; i++) {
      var c = s[i];
      if (q) { cur += c; if (c === q) q = ''; continue; }
      if (c === '"' || c === "'") { q = c; cur += c; continue; }
      if (c === '(') depth++;
      if (c === ')') depth--;
      if (c === ';' && depth === 0) { out.push(cur); cur = ''; continue; }
      cur += c;
    }
    if (cur.trim()) out.push(cur);
    return out;
  }
  function styleToObject(s) {
    var parts = splitDecls(s).map(function (d) {
      var i = d.indexOf(':');
      if (i < 0) return null;
      var prop = d.slice(0, i).trim(), val = d.slice(i + 1).trim();
      if (!prop) return null;
      var key;
      if (prop.indexOf('--') === 0) key = JSON.stringify(prop);
      else {
        key = camel(prop.toLowerCase());
        if (/^-ms-/.test(prop)) key = 'ms' + camel(prop.slice(3)).replace(/^./, function (c) { return c.toUpperCase(); });
        else if (/^-/.test(prop)) key = camel(prop.slice(1)).replace(/^./, function (c) { return c.toUpperCase(); });
      }
      return key + ': ' + JSON.stringify(val);
    }).filter(Boolean);
    return '{{ ' + parts.join(', ') + ' }}';
  }

  function convertAttrs(tag, attrStr, warnings) {
    var out = [], re = /([^\s"'>\/=]+)(?:\s*=\s*("([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g, m;
    var hasValue = /^(input|textarea|select)$/.test(tag);
    while ((m = re.exec(attrStr))) {
      var name = m[1], raw = m[2] !== undefined, val = m[3] !== undefined ? m[3] : m[4] !== undefined ? m[4] : m[5];
      var lower = name.toLowerCase();
      if (/^on[a-z]+$/.test(lower)) { warnings.push('Removed inline ' + lower + ' handler on <' + tag + '>; add it as a React event prop.'); continue; }
      var jsx;
      if (lower === 'style' && raw) { out.push('style=' + styleToObject(val)); continue; }
      if (lower === 'checked' && hasValue) jsx = 'defaultChecked';
      else if (lower === 'value' && hasValue) jsx = 'defaultValue';
      else if (ATTR[lower]) jsx = ATTR[lower];
      else if (/^(aria|data)-/.test(lower)) jsx = lower;
      else if (lower.indexOf('-') > 0) jsx = camel(lower);
      else jsx = name;
      if (!raw) { out.push(jsx); continue; }
      if (val.indexOf('"') !== -1 || /[{}]/.test(val) && false) out.push(jsx + '={' + JSON.stringify(val) + '}');
      else out.push(jsx + '="' + val + '"');
    }
    return out.length ? ' ' + out.join(' ') : '';
  }

  function escText(t) { return t.replace(/[{}]/g, function (c) { return "{'" + c + "'}"; }).replace(/>/g, '&gt;'); }

  /* HTML string -> JSX string. Returns {jsx, warnings}. */
  function htmlToJsx(html) {
    var warnings = [], out = '', i = 0, stack = [];
    var re = /<!--([\s\S]*?)-->|<\/([a-zA-Z][\w:-]*)\s*>|<([a-zA-Z][\w:-]*)((?:\s+[^\s"'>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)\s*(\/?)>/g;
    var m, lastWasInlineClose = false;
    html = String(html || '').replace(/<script[\s\S]*?<\/script>/gi, function () { warnings.push('Removed a <script> tag from the markup; behaviour lives in the component effect.'); return ''; })
      .replace(/<style[\s\S]*?<\/style>/gi, function () { warnings.push('Moved an inline <style> block out of the markup.'); return ''; });
    var rawUntil = null;
    while ((m = re.exec(html))) {
      var text = html.slice(i, m.index);
      i = re.lastIndex;
      if (rawUntil) {
        if (m[2] && m[2].toLowerCase() === rawUntil.tag) {
          var content = rawUntil.buf + text;
          if (rawUntil.tag === 'textarea') out = out.replace(/>$/, ' defaultValue={' + JSON.stringify(content) + '} />');
          else out += '{' + JSON.stringify(content) + '}</' + rawUntil.tag + '>';
          rawUntil = null; stack.pop(); lastWasInlineClose = false;
        } else rawUntil.buf += text + m[0];
        continue;
      }
      if (text) {
        if (/^\s*$/.test(text)) { if (/\n/.test(text) && lastWasInlineClose && (m[3] && INLINE[m[3].toLowerCase()])) out += "{' '}"; out += text.indexOf('\n') !== -1 ? '\n' : text; }
        else out += escText(text);
      }
      lastWasInlineClose = false;
      if (m[1] !== undefined) { out += '{/*' + m[1].replace(/\*\//g, '* /') + '*/}'; continue; }
      if (m[2]) {
        var ct = m[2].toLowerCase();
        if (VOID[ct]) continue;
        out += '</' + (ct === m[2].toLowerCase() && /^[a-z]/.test(m[2]) ? m[2] : m[2]) + '>';
        stack.pop();
        lastWasInlineClose = !!INLINE[ct];
        continue;
      }
      var tag = m[3], low = tag.toLowerCase(), selfClose = m[5] === '/' || VOID[low];
      var attrs = convertAttrs(low, m[4] || '', warnings);
      if (selfClose) { out += '<' + tag + attrs + ' />'; lastWasInlineClose = !!INLINE[low]; continue; }
      if (low === 'textarea' || low === 'pre') {
        out += '<' + tag + attrs + '>';
        stack.push(low);
        rawUntil = { tag: low, buf: '' };
        continue;
      }
      out += '<' + tag + attrs + '>';
      stack.push(low);
    }
    var rest = html.slice(i);
    if (rest.trim()) out += escText(rest);
    if (stack.length) warnings.push('Unclosed tags in source: ' + stack.join(', ') + '. Check the markup.');
    return { jsx: out.trim(), warnings: warnings };
  }

  function indent(s, n) { var p = new Array(n + 1).join(' '); return s.split('\n').map(function (l) { return l ? p + l : l; }).join('\n'); }

  function placeholderImg(s) { return String(s || '').replace(/\{\{IMG\}\}/g, 'https://example.com/your-image.jpg'); }

  var RUNTIME = {
    html: { directFile: true, http: true, environment: 'browser', launch: 'Open index.html directly, or serve the folder with a static HTTP server.', requirements: [], notes: ['External images or fonts still require network access unless they are downloaded into the export.'] },
    react: { directFile: false, http: true, environment: 'React application', launch: 'Add the files to a React project, install the listed dependencies, then use that project\'s development or production server.', requirements: ['React build toolchain'], notes: ['The exported JSX is source code, not a directly executable HTML document.'] },
    tsx: { directFile: false, http: true, environment: 'TypeScript React application', launch: 'Add the files to a TypeScript React project, install the listed dependencies, then use that project\'s development or production server.', requirements: ['React build toolchain', 'TypeScript compiler'], notes: ['The exported TSX is source code, not a directly executable HTML document.'] },
    next: { directFile: false, http: true, environment: 'Next.js App Router application', launch: 'Add the files to a Next.js App Router project and run npm run dev or a production build/server.', requirements: ['Node.js', 'Next.js build and server'], notes: ['Next.js routes and server/client component compilation cannot run from file://.'] },
    systeme: { directFile: false, http: false, environment: 'Systeme.io Raw HTML element', launch: 'Paste the complete block into a Systeme.io Raw HTML element and inspect its live preview or published page.', requirements: ['Systeme.io page editor'], notes: ['This is an embeddable fragment, not a complete standalone document.'] },
    tailwind: { directFile: false, http: true, environment: 'Tailwind CSS project', launch: 'Add the markup to a template scanned by a configured Tailwind build, compile the CSS, then use the project\'s normal local server.', requirements: ['Tailwind CSS build toolchain'], notes: ['The export does not include a generated Tailwind stylesheet or CDN runtime.'] }
  };
  function runtime(format) {
    var value = RUNTIME[format];
    if (!value) throw new Error('Unknown export runtime: ' + format);
    return { directFile: value.directFile, http: value.http, environment: value.environment, launch: value.launch, requirements: value.requirements.slice(), notes: value.notes.slice() };
  }
  function validateRuntime(result) {
    var findings = [], value = result && result.runtime, files = result && Array.isArray(result.files) ? result.files : [];
    if (!value || typeof value.directFile !== 'boolean' || typeof value.http !== 'boolean') findings.push('Missing direct-file or HTTP compatibility declaration.');
    if (!value || !value.environment || !value.launch || !Array.isArray(value.requirements) || !Array.isArray(value.notes)) findings.push('Incomplete runtime requirements.');
    if (value && value.directFile && !files.some(function (file) { return file.path === 'index.html'; })) findings.push('Direct-file support requires an index.html entry point.');
    if (value && value.directFile && result.dependencies && result.dependencies.length) findings.push('Direct-file support cannot require package dependencies.');
    return { ok: findings.length === 0, findings: findings };
  }

  /* code = {name, html, css, js}. Images are replaced with a placeholder URL. */
  function prep(code) {
    return { name: code.name || 'Component', html: placeholderImg(code.html), css: placeholderImg(code.css), js: placeholderImg(code.js), tailwind: code.tailwind || '' };
  }

  function toReact(code) {
    var c = prep(code), P = pascal(c.name), conv = htmlToJsx(c.html), files = [];
    var body = conv.jsx || '<div />';
    var src = '';
    if (c.js.trim()) {
      src = 'import { useEffect, useRef } from "react";\n' + (c.css.trim() ? 'import "./' + P + '.css";\n' : '') +
        '\nexport default function ' + P + '() {\n  const rootRef = useRef(null);\n\n  useEffect(() => {\n    const root = rootRef.current;\n' +
        '    // Run once per mounted element (also safe under React StrictMode).\n    if (!root || root.dataset.codelyReady) return;\n    root.dataset.codelyReady = "1";\n\n' +
        indent(c.js.trim(), 4) + '\n  }, []);\n\n  return (\n    <div ref={rootRef} style={{ display: "contents" }}>\n' + indent(body, 6) + '\n    </div>\n  );\n}\n';
    } else {
      src = (c.css.trim() ? 'import "./' + P + '.css";\n\n' : '') + 'export default function ' + P + '() {\n  return (\n    <>\n' + indent(body, 6) + '\n    </>\n  );\n}\n';
    }
    files.push({ path: P + '.jsx', content: src });
    if (c.css.trim()) files.push({ path: P + '.css', content: c.css.trim() + '\n' });
    return {
      format: 'react', label: 'React', files: files, warnings: conv.warnings, runtime: runtime('react'),
      dependencies: ['react@>=18', 'react-dom@>=18'],
      install: 'npm install react react-dom',
      placement: 'Copy ' + files.map(function (f) { return f.path; }).join(' and ') + ' into src/components/.',
      usage: 'import ' + P + ' from "./components/' + P + '";\n\nexport default function App() {\n  return <' + P + ' />;\n}',
      limitations: (c.js.trim() ? ['The behaviour is the original vanilla JS run inside useEffect. It queries the DOM by class name, so render one instance per page or scope the selectors.'] : [])
        .concat(['The CSS is global (not CSS Modules). Class names are prefixed to avoid clashes.'])
    };
  }

  function toTSX(code, opts) {
    var c = prep(code), P = pascal(c.name), conv = htmlToJsx(c.html), files = [], body = conv.jsx || '<div />';
    var client = opts && opts.client ? '"use client";\n\n' : '';
    var src;
    if (c.js.trim()) {
      src = client + 'import { useEffect, useRef } from "react";\nimport { init } from "./' + P + '.behavior";\n' + (c.css.trim() ? 'import "./' + P + '.css";\n' : '') +
        '\nexport default function ' + P + '(): JSX.Element {\n  const rootRef = useRef<HTMLDivElement>(null);\n\n  useEffect(() => {\n    const root = rootRef.current;\n' +
        '    if (!root || root.dataset.codelyReady) return;\n    root.dataset.codelyReady = "1";\n    init(root);\n  }, []);\n\n  return (\n    <div ref={rootRef} style={{ display: "contents" }}>\n' +
        indent(body, 6) + '\n    </div>\n  );\n}\n';
      files.push({ path: P + '.tsx', content: src });
      files.push({ path: P + '.behavior.ts', content: '// @ts-nocheck\n// Behaviour ported verbatim from the vanilla JS version. Type checking is relaxed in this\n// file only, so the strictly typed component above stays clean. Tighten types as you edit.\nexport function init(root: HTMLElement): void {\n  void root;\n' + indent(c.js.trim(), 2) + '\n}\n' });
    } else {
      src = client + (c.css.trim() ? 'import "./' + P + '.css";\n\n' : '') + 'export default function ' + P + '(): JSX.Element {\n  return (\n    <>\n' + indent(body, 6) + '\n    </>\n  );\n}\n';
      files.push({ path: P + '.tsx', content: src });
    }
    if (c.css.trim()) files.push({ path: P + '.css', content: c.css.trim() + '\n' });
    return {
      format: 'tsx', label: 'TypeScript React', files: files, warnings: conv.warnings, runtime: runtime('tsx'),
      dependencies: ['react@>=18', 'react-dom@>=18', 'typescript@>=5', '@types/react@>=18'],
      install: 'npm install react react-dom && npm install -D typescript @types/react @types/react-dom',
      placement: 'Copy ' + files.map(function (f) { return f.path; }).join(', ') + ' into src/components/.',
      usage: 'import ' + P + ' from "./components/' + P + '";\n\nexport default function App() {\n  return <' + P + ' />;\n}',
      limitations: c.js.trim() ? ['The behaviour file uses // @ts-nocheck because it is a direct port of untyped DOM code.'] : []
    };
  }

  function toNext(code) {
    var c = prep(code), P = pascal(c.name), slug = kebab(c.name);
    var t = toTSX(code, { client: !!c.js.trim() });
    var files = t.files.map(function (f) { return { path: 'components/' + f.path, content: f.content }; });
    files.push({ path: 'app/' + slug + '/page.tsx', content: 'import ' + P + ' from "@/components/' + P + '";\n\nexport const metadata = { title: "' + c.name.replace(/"/g, '\\"') + '" };\n\nexport default function Page() {\n  return (\n    <main>\n      <' + P + ' />\n    </main>\n  );\n}\n' });
    return {
      format: 'next', label: 'Next.js', files: files, warnings: t.warnings, runtime: runtime('next'),
      dependencies: ['next@>=14', 'react@>=18', 'react-dom@>=18'],
      install: 'npx create-next-app@latest my-app --ts --app   # skip if you already have a Next.js app',
      placement: 'Put the component files in components/ and the example route in app/' + slug + '/page.tsx (App Router). The "@/" import alias is the create-next-app default.',
      usage: 'Visit /' + slug + ' after running npm run dev.',
      limitations: (c.js.trim() ? ['Marked "use client" because it runs browser JavaScript.'] : ['Renders as a Server Component (no client JavaScript).']).concat(t.limitations)
    };
  }

  function allInOne(c, fmt) {
    var out = '';
    if (c.html.trim()) out += c.html.trim() + '\n\n';
    if (c.css.trim()) out += '<style>\n' + (fmt && fmt.css ? fmt.css(c.css) : c.css.trim()) + '\n</style>\n\n';
    if (c.js.trim()) out += '<script>\n(function () {\n  function init() {\n' + indent(fmt && fmt.js ? fmt.js(c.js) : c.js.trim(), 4) + '\n  }\n  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);\n  else init();\n})();\n</script>\n';
    return out.trim() + '\n';
  }

  function toSysteme(code, fmt) {
    var c = prep(code);
    var content = '<!-- Codely: ' + c.name + ' (Systeme.io)\n     Paste this whole block into a "Raw HTML" element on your page.\n     Everything (HTML, CSS and JS) is in one block, so nothing goes in the page header. -->\n' + allInOne(c, fmt);
    return {
      format: 'systeme', label: 'Systeme.io', files: [{ path: kebab(c.name) + '.systeme.html', content: content }], warnings: [], runtime: runtime('systeme'),
      dependencies: [], install: 'No install. Works in any Systeme.io funnel or website page.',
      placement: 'Systeme.io editor > add a "Raw HTML" element > paste the block > Save.',
      usage: 'Preview the page in Systeme.io; the element renders where you placed the Raw HTML block.',
      limitations: ['The editor canvas may not run scripts; check the live preview or published page.', 'Class names are global on the page, so avoid pasting the same component twice if it uses JavaScript.']
    };
  }

  function toHtml(code, fmt) {
    var c = prep(code);
    return {
      format: 'html', label: 'HTML/CSS/JS', files: [
        { path: 'index.html', content: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>' + c.name + '</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n' + indent(c.html.trim(), 2) + '\n' + (c.js.trim() ? '  <script src="script.js"></script>\n' : '') + '</body>\n</html>\n' },
        { path: 'style.css', content: (fmt && fmt.css ? fmt.css(c.css) : c.css.trim()) + '\n' }
      ].concat(c.js.trim() ? [{ path: 'script.js', content: '(function () {\n' + indent(fmt && fmt.js ? fmt.js(c.js) : c.js.trim(), 2) + '\n})();\n' }] : []),
      warnings: [], dependencies: [], runtime: runtime('html'), install: 'No install. Open index.html in a browser.',
      placement: 'Put the HTML where the element should appear, the CSS in your stylesheet (or a <style> tag in <head>) and the JS before </body>.',
      usage: 'Open index.html, or paste the snippet into any page builder that accepts custom HTML.',
      limitations: []
    };
  }

  function toTailwind(code) {
    var c = prep(code);
    if (!c.tailwind.trim()) return null;
    var files = [{ path: kebab(c.name) + '.tailwind.html', content: c.tailwind.trim() + '\n' }];
    if (c.js.trim()) files.push({ path: kebab(c.name) + '.js', content: '(function () {\n' + indent(c.js.trim(), 2) + '\n})();\n' });
    return {
      format: 'tailwind', label: 'Tailwind CSS', files: files, warnings: [], runtime: runtime('tailwind'),
      dependencies: ['tailwindcss@>=3.4'], install: 'npm install -D tailwindcss   # then follow tailwindcss.com/docs/installation for your build tool',
      placement: 'Paste the markup into a template that your Tailwind build scans (content paths in tailwind.config).',
      usage: 'Works as plain HTML or inside JSX (rename class to className).',
      limitations: ['Uses Tailwind default theme classes plus a few arbitrary values like bg-[#B9F36B].', 'Colour substitutions are preserved when the Tailwind source contains the matching design value. Selector-scoped typography, spacing, shape and motion overrides are not converted to utility classes.']
    };
  }

  function formats(rec) {
    var f = ['html', 'react', 'tsx', 'next', 'systeme'];
    if (rec && rec.code && rec.code.tailwind) f.splice(4, 0, 'tailwind');
    return f;
  }
  function build(format, code, fmt) {
    if (format === 'html') return toHtml(code, fmt);
    if (format === 'react') return toReact(code);
    if (format === 'tsx') return toTSX(code);
    if (format === 'next') return toNext(code);
    if (format === 'systeme') return toSysteme(code, fmt);
    if (format === 'tailwind') return toTailwind(code);
    throw new Error('Unknown format: ' + format);
  }

  /* README that ships with every export (deps, install, placement, usage, limitations, a11y). */
  function readme(name, results, a11y) {
    var s = '# ' + name + '\n\nExported from Codely UI Library. Original code by the Codely Team. Licence terms are not included in this archive; confirm permitted use with the project owner before publishing or distributing it.\n';
    results.forEach(function (r) {
      if (!r) return;
      s += '\n## ' + r.label + '\n\n**Files:** ' + r.files.map(function (f) { return '`' + f.path + '`'; }).join(', ') + '\n\n';
      s += '**Dependencies:** ' + (r.dependencies.length ? r.dependencies.join(', ') : 'none') + '\n\n';
      s += '**Runtime compatibility:** Direct file: ' + (r.runtime && r.runtime.directFile ? 'supported' : 'not supported') + '; HTTP: ' + (r.runtime && r.runtime.http ? 'supported' : 'not applicable') + '; environment: ' + (r.runtime ? r.runtime.environment : 'not declared') + '.\n\n';
      if (r.runtime) s += '**Launch:** ' + r.runtime.launch + '\n\n' + (r.runtime.requirements.length ? '**Runtime requirements:** ' + r.runtime.requirements.join(', ') + '\n\n' : '') + (r.runtime.notes.length ? '**Runtime notes:**\n' + r.runtime.notes.map(function (l) { return '- ' + l; }).join('\n') + '\n\n' : '');
      s += '**Install:**\n\n```bash\n' + r.install + '\n```\n\n**Where the files go:** ' + r.placement + '\n\n**Usage:**\n\n```\n' + r.usage + '\n```\n';
      if (r.limitations.length) s += '\n**Limitations:**\n' + r.limitations.map(function (l) { return '- ' + l; }).join('\n') + '\n';
      if (r.warnings.length) s += '\n**Conversion notes:**\n' + r.warnings.map(function (l) { return '- ' + l; }).join('\n') + '\n';
    });
    if (a11y && a11y.length) s += '\n## Accessibility notes\n\n' + a11y.map(function (l) { return '- ' + l; }).join('\n') + '\n\nAutomated checks catch only part of accessibility. Test with a keyboard and a screen reader before shipping.\n';
    return s;
  }

  return { htmlToJsx: htmlToJsx, styleToObject: styleToObject, pascal: pascal, kebab: kebab, formats: formats, build: build, allInOne: allInOne, readme: readme, runtime: runtime, validateRuntime: validateRuntime,
    toReact: toReact, toTSX: toTSX, toNext: toNext, toSysteme: toSysteme, toHtml: toHtml, toTailwind: toTailwind };
});
