const fs = require('node:fs');
const { chromium } = require(process.cwd() + '/node_modules/playwright');
const { setTimeout: delay } = require('node:timers/promises');
const dataDir = fs.mkdtempSync('/dev/shm/codely-pr9-data-');
process.env.CODELY_DATA_DIR = dataDir;
const { server } = require(process.cwd() + '/serve.js');
const { createStore, createAccount } = require(process.cwd() + '/server/auth.js');
let failed = 0;
function check(condition, label) {
  console.log((condition ? 'PASS ' : 'FAIL ') + label);
  if (!condition) failed++;
}
const json = (route, body, status = 200) => route.fulfill({ json: body, status });
const sse = (route, ...events) => route.fulfill({ contentType:'text/event-stream', body: events.map(e => 'data: ' + JSON.stringify(e) + '\r\n\r\n').join('') });
(async () => {
  await createAccount(createStore(dataDir + '/accounts.json'), 'qa@example.test', 'correct horse battery staple', 'user');
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = 'http://127.0.0.1:' + server.address().port + '/';
  const browser = await chromium.launch({executablePath:process.env.CHROME_PATH});
  try {
    const page = await browser.newPage({viewport:{width:1440,height:900}, reducedMotion:'reduce'});
    page.setDefaultTimeout(25000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.route('**/*', route => route.request().url().startsWith(base) ? route.continue() : route.abort());
    await page.addInitScript(() => { if (window === top) localStorage.setItem('codely-intro-seen','true'); });
    await page.goto(base+'#home', {waitUntil:'domcontentloaded'});
    await page.fill('#au-email', 'qa@example.test');
    await page.fill('#au-pass', 'correct horse battery staple');
    await page.click('button[type=submit]');
    await page.locator('#cx-acct').waitFor();
    await page.waitForFunction(() => window.CX && CX.reg && CX.reg.list.length > 0);
    const routes = await page.evaluate(() => {
      const paths = [...document.querySelectorAll('.sb a.nl[href^="#"]')].map(a=>a.getAttribute('href').slice(1));
      const registered = Object.keys(CX.views);
      const fixtures = {component:'component/neon-glow-button', share:'share/invalid', creator:null, configurator:null};
      return [...new Set([...paths,...registered,'search'].map(path=>Object.hasOwn(fixtures,path)?fixtures[path]:path))]
        .filter(path=>path && !/^(admin|account|login|signup|set-password|error|404)(\/|$)/.test(path)).sort();
    });
    let attempted=0;
    const localFailures=[];
    page.on('response', response=>{if(response.url().startsWith(base)&&response.status()>=400)localFailures.push(response.status()+' '+new URL(response.url()).pathname);});
    for (const width of [1440,360]) {
      await page.setViewportSize({ width, height:900 });
      for (const route of routes) {
        const before=localFailures.length;
        const errorStart=errors.length;
        await page.evaluate(() => {document.querySelector('#app').dataset.qaPending='yes';});
        await page.goto(base+'#'+route, {waitUntil:'domcontentloaded'});
        await page.waitForFunction(() => document.querySelector('#app').children.length > 0);
        await page.waitForTimeout(120);
        const result=await page.evaluate(()=>({heads:[...document.querySelectorAll('#app h1')].map(h=>h.textContent.trim()), overflow: document.documentElement.scrollWidth-document.documentElement.clientWidth, content:document.querySelector('#app').textContent.trim().length,boundary:!!document.querySelector('#app .cx-404')}));
        check(result.heads.length===1 && result.overflow<=1 && result.content>0 && !result.boundary && errors.length===errorStart && localFailures.length===before, width+' '+route+' '+JSON.stringify({...result,errors:errors.slice(errorStart),requests:localFailures.slice(before)}));
        attempted++;
      }
    }
    console.log('Route samples '+attempted+' over '+routes.length+' routes');
  } finally {
    await browser.close();
    server.close();
    fs.rmSync(dataDir,{recursive:true,force:true});
  }
  process.exitCode=failed?1:0;
})().catch(err=>{console.error(err);server.close();process.exitCode=1;});
