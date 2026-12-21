'use strict';

const assert = require('node:assert/strict');
const { execFileSync, spawnSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');

const [checkout, sha, browserEvidence, toolchain, output] = process.argv.slice(2);
assert.ok(checkout && /^[a-f0-9]{40}$/.test(sha) && browserEvidence && toolchain && output,
  'Usage: node component-framework-exports.cjs <candidate> <SHA> <HTTP sample JSON> <toolchain dir> <report.json>');
const root = path.resolve(checkout);
const deps = path.resolve(toolchain, 'node_modules');
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
assert.equal(git('rev-parse', 'HEAD'), sha);
assert.equal(git('status', '--porcelain'), '');
const { chromium } = require(path.join(root, 'node_modules/playwright'));
const { readZip } = require(path.join(root, 'tools/quality/lib/zip-read.js'));
const { loadInventory } = require(path.join(root, 'tools/quality/lib/inventory.js'));
const { measureRender } = require(path.join(root, 'tools/quality/lib/page-probe.js'));
const esbuild = require(path.join(deps, 'esbuild'));
const postcss = require(path.join(deps, 'postcss'));
const tailwind = require(path.join(deps, 'tailwindcss'));
const inventory = new Map(loadInventory(root).components.map(component => [component.id, component]));
const evidenceBytes = fs.readFileSync(browserEvidence);
const input = JSON.parse(evidenceBytes);
assert.equal(input.revision, sha);
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-framework-'));
const report = {
  revision: sha, sourceEvidenceSha256: hash(evidenceBytes), lockSha256: hash(fs.readFileSync(path.join(toolchain, 'package-lock.json'))),
  toolchain: Object.fromEntries(['esbuild', 'react', 'react-dom', 'typescript', '@types/react', '@types/react-dom', 'tailwindcss']
    .map(name => [name, require(path.join(deps, name, 'package.json')).version])),
  browser: null, width: 390, rows: [],
};

let files = new Map();
const server = http.createServer((req, res) => {
  const key = new URL(req.url, 'http://127.0.0.1').pathname;
  const content = files.get(key);
  if (!content) { res.writeHead(404); return res.end(); }
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
  res.writeHead(200, { 'Content-Type': types[path.extname(key)] || 'application/octet-stream' });
  res.end(content);
});
const wrapper = content => '<!doctype html><meta name="viewport" content="width=device-width, initial-scale=1">' + content;

function selectEntries(entries, format) {
  return entries.flatMap(file => {
    const [component, folder, ...local] = file.path.split('/');
    assert.ok(/^[a-z0-9-]+$/.test(component), 'Unexpected archive directory');
    if (folder !== format) return [];
    assert.ok(local.length && local.every(part => /^[\w.-]+$/.test(part) && part !== '.' && part !== '..'), 'Unsafe archive path');
    return [{ name: local.join('/'), content: file.content }];
  });
}

async function reactFiles(dir, chunks, format, strict) {
  for (const file of chunks) {
    const destination = path.join(dir, file.name);
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.writeFileSync(destination, file.content);
  }
  const extension = format === 'react' ? 'jsx' : 'tsx';
  const component = chunks.find(file => file.name.endsWith('.' + extension));
  assert.ok(component, 'Export missing primary component source');
  const entry = 'entry.' + extension;
  const source = 'import { createRoot } from "react-dom/client";\n'
    + 'import Component from "./' + component.name + '";\n'
    + 'createRoot(document.getElementById("root")!).render(<Component />);';
  fs.writeFileSync(path.join(dir, entry), extension === 'jsx' ? source.replace(')!).render', ')).render') : source);
  if (strict) {
    fs.writeFileSync(path.join(dir, 'css.d.ts'), 'declare module "*.css";\n');
    const typecheck = spawnSync(process.execPath, [path.join(deps, 'typescript', 'lib', 'tsc.js'),
      '--noEmit', '--strict', '--jsx', 'react-jsx', '--module', 'ESNext', '--moduleResolution', 'bundler',
      '--target', 'ES2022', '--allowImportingTsExtensions', 'entry.tsx', 'css.d.ts'], { cwd: dir, encoding: 'utf8', timeout: 20000 });
    assert.equal(typecheck.status, 0, (typecheck.stdout || typecheck.stderr || 'typecheck timed out').replaceAll(dir, '<fixture>'));
  }
  const built = await esbuild.build({
    absWorkingDir: dir, entryPoints: [entry], bundle: true, jsx: 'automatic', write: false, outdir: 'dist',
    nodePaths: [deps], logLevel: 'silent', define: { 'process.env.NODE_ENV': '"production"' },
  });
  const assetFiles = new Map(built.outputFiles.map(file => ['/' + path.basename(file.path), Buffer.from(file.contents)]));
  const css = assetFiles.has('/entry.css') ? '<link rel="stylesheet" href="/entry.css">' : '';
  assetFiles.set('/index.html', wrapper(css + '<div id="root"></div><script defer src="/entry.js"></script>'));
  return assetFiles;
}

async function tailwindFiles(chunks) {
  const markup = chunks.find(file => file.name.endsWith('.tailwind.html'));
  assert.ok(markup, 'Tailwind markup missing');
  const html = markup.content.toString('utf8');
  const compiled = await postcss([tailwind({ content: [{ raw: html, extension: 'html' }] })])
    .process('@tailwind base; @tailwind components; @tailwind utilities;', { from: undefined });
  const style = compiled.css;
  assert.ok(style.length > 0);
  const script = chunks.find(file => file.name.endsWith('.js'));
  const assets = new Map([['/style.css', style]]);
  if (script) assets.set('/component.js', script.content);
  assets.set('/index.html', wrapper('<link rel="stylesheet" href="/style.css">' + html
    + (script ? '<script src="/component.js"></script>' : '')));
  return assets;
}

async function run() {
  const origin = await new Promise((resolve, reject) => {
    server.once('error', reject).listen(0, '127.0.0.1', () => resolve('http://127.0.0.1:' + server.address().port));
  });
  const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  report.browser = browser.version();
  try {
    for (const row of input.rows) {
      if (!row.export) continue;
      const component = inventory.get(row.id);
      assert.ok(component && component.fingerprint.sha256 === row.fingerprint);
      const archive = fs.readFileSync(path.join(path.dirname(browserEvidence), 'archives', row.id + '.zip'));
      assert.equal(hash(archive), row.export.archiveSha256);
      const entries = readZip(archive);
      assert.ok(entries.every(file => file.crcOk));
      for (const format of ['react', 'tsx', 'tailwind', 'next', 'systeme']) {
        const chunks = selectEntries(entries, format);
        const trial = { id: row.id, format, archiveSha256: hash(archive), files: chunks.map(file => file.name) };
        report.rows.push(trial);
        if (!chunks.length && format === 'tailwind') { trial.status = 'not-applicable'; continue; }
        if (['next', 'systeme'].includes(format)) { trial.status = 'archive-structure-only'; continue; }
        const dir = path.join(work, row.id + '-' + format);
        fs.mkdirSync(dir);
        fs.symlinkSync(deps, path.join(dir, 'node_modules'), 'junction');
        try {
          files = format === 'tailwind' ? await tailwindFiles(chunks) : await reactFiles(dir, chunks, format, format === 'tsx');
          trial.bundled = true;
        } catch (error) {
          trial.status = 'fail';
          trial.failure = String(error.message).replaceAll(work, '<fixture>').slice(0, 2500);
          continue;
        }
        const context = await browser.newContext({ viewport: { width: report.width, height: 860 } });
        try {
          const external = new Set();
          await context.route('**/*', route => {
            const url = new URL(route.request().url());
            if (url.origin === origin || ['data:', 'blob:', 'about:'].includes(url.protocol)) return route.continue();
            external.add(url.origin);
            return route.abort();
          });
          const page = await context.newPage();
          const errors = [];
          page.on('pageerror', error => errors.push(error.message));
          const response = await page.goto(origin + '/index.html', { waitUntil: 'load' });
          if (format !== 'tailwind') await page.locator('#root > *').first().waitFor({ state: 'attached', timeout: 3500 }).catch(() => {});
          await page.waitForTimeout(300);
          const measured = await page.evaluate(measureRender, {});
          trial.visibleArea = measured.maxVisibleArea;
          trial.overflowPx = Math.max(0, measured.scrollWidth - measured.vw);
          trial.pageErrors = errors;
          trial.blockedExternal = [...external].sort();
          trial.status = response.status() === 200 && trial.visibleArea && !errors.length ? 'pass' : 'fail';
        } finally { await context.close(); }
      }
    }
  } finally { await browser.close(); }
}

run().catch(error => { report.failure = error.message; process.exitCode = 1; })
  .finally(async () => {
    if (server.listening) await new Promise(resolve => server.close(resolve));
    fs.rmSync(work, { recursive: true, force: true });
    fs.writeFileSync(output, JSON.stringify(report, null, 2) + '\n');
    if (report.rows.some(row => row.status === 'fail')) process.exitCode = 1;
  });
