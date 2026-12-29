'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const { pathToFileURL, fileURLToPath } = require('node:url');
const root = process.cwd();
const Convert = require(root + '/core/convert.js');
const Compiler = require(root + '/core/project-compiler.js');
const Example = require(root + '/examples/platform-engine-example.js');
const { chromium } = require(root + '/node_modules/playwright');

function extract(destination, files) {
  for (const {path: relative, content} of files) {
    const target = path.resolve(destination, relative);
    assert.ok(target.startsWith(destination + path.sep));
    fs.mkdirSync(path.dirname(target), {recursive:true});
    fs.writeFileSync(target, content);
  }
}
async function main() {
  const work = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-export-fixture-'));
  const component = path.join(work,'component');
  const site = path.join(work,'site');
  const result = Convert.build('html',{
    name:'Independent flexible fixture',
    html:'<button class="qa">Ready</button>',
    css:'.qa{background:#3456ab}',
    js:'document.querySelector(".qa").onclick = function () { this.textContent = "Activated"; };'
  });
  extract(component, result.files);
  const compiled = Compiler.compile(Example.websiteProject(), Example.registry());
  extract(site, compiled.files);
  let postCount = 0;
  const origin = http.createServer((request,response) => {
    if (request.method === 'POST') postCount++;
    const route = new URL(request.url,'http://localhost').pathname;
    const isComponent=route.startsWith('/component/');
    const folder=isComponent ? component : site;
    const relative=isComponent ? route.slice('/component'.length) : route;
    const target = path.resolve(folder, '.' + relative + (relative.endsWith('/') ? 'index.html' : ''));
    if (!target.startsWith(folder + path.sep) || !fs.existsSync(target) || !fs.statSync(target).isFile()) {
      response.writeHead(404).end();
      return;
    }
    const mime = {'.html':'text/html','.css':'text/css','.js':'application/javascript'};
    response.writeHead(200, {'content-type':mime[path.extname(target)] || 'application/octet-stream'});
    fs.createReadStream(target).pipe(response);
  });
  let browser;
  try {
    await new Promise(resolve=>origin.listen(0,'127.0.0.1',resolve));
    const base = 'http://127.0.0.1:' + origin.address().port;
    browser = await chromium.launch({executablePath:process.env.CHROME_PATH});
    const errors=[];
    async function openPage() {
      const target=await browser.newPage();
      target.on('pageerror', error=>errors.push(error.message));
      await target.route('**/*', route => {
        const url = new URL(route.request().url());
        return url.origin === base || ['file:','data:','blob:'].includes(url.protocol) ? route.continue() : route.abort();
      });
      return target;
    }
    let page=await openPage();
    let blocked=false;
    async function verifyButton() {
      const button=page.getByRole('button',{name:'Ready'});
      assert.equal(await button.evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(52, 86, 171)');
      await button.click();
      await page.getByRole('button',{name:'Activated'}).waitFor();
    }
    try {
      await page.goto(pathToFileURL(path.join(component,'index.html')).href);
      await verifyButton();
      console.log('PASS component file URL preserves CSS and interaction with network blocked');
    } catch (error) {
      if (!String(error.message).includes('ERR_BLOCKED_BY_ADMINISTRATOR')) throw error;
      blocked=true;
      console.log('BLOCKED component file URL: managed Chromium reports ERR_BLOCKED_BY_ADMINISTRATOR');
      await page.close();
      page=await openPage();
    }
    assert.equal((await page.goto(base+'/component/')).status(),200);
    await verifyButton();
    console.log('PASS component HTML preserves CSS and interaction over loopback HTTP');
    const fileTarget=new URL('/contact/',pathToFileURL(path.join(site,'index.html')));
    assert.ok(!fileURLToPath(fileTarget).startsWith(site + path.sep));
    assert.equal(compiled.manifest.runtime.directFile,false);
    console.log('PASS multipage manifest and URL resolution agree on HTTP-only navigation');
    if (blocked) console.log('BLOCKED multipage direct-file browser exercise; path resolution was inspected without opening the file');
    assert.equal((await page.goto(base+'/')).status(),200);
    await page.getByRole('heading',{level:1}).first().waitFor();
    await Promise.all([page.waitForURL(base+'/contact/'),page.locator('a[href="/contact/"]').first().click()]);
    await page.locator('form').waitFor();
    console.log('PASS extracted multipage site serves home and Contact over loopback HTTP');
    await page.fill('input[name="name"]','Synthetic Tester');
    await page.fill('input[name="email"]','qa@example.test');
    await page.fill('textarea[name="message"]','Synthetic form fixture');
    await page.locator('button[type="submit"]').click();
    assert.match(await page.locator('.sb-form-status').textContent(),/not configured/i);
    assert.equal(postCount,0);
    console.log('PASS display-only form discloses lack of submission and sends no POST');
    assert.deepEqual(errors,[]);
    console.log('PASS zero uncaught browser page errors in the offline-controlled fixtures');
  } finally {
    if (browser) await browser.close();
    if (origin.listening) await new Promise(resolve=>origin.close(resolve));
    fs.rmSync(work,{recursive:true,force:true});
  }
}
main().catch(error=>{console.error(error);process.exitCode=1;});
