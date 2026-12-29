const fs = require('node:fs');
const { chromium } = require(process.cwd()+'/node_modules/playwright');
const { setTimeout: delay } = require('node:timers/promises');
const dataDir = fs.mkdtempSync('/dev/shm/codely-pr9-data-');
process.env.CODELY_DATA_DIR = dataDir;
const { server } = require(process.cwd()+'/serve.js');
const { createStore, createAccount } = require(process.cwd()+'/server/auth.js');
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

    await page.goto(base+'#showcase',{waitUntil:'domcontentloaded'});
    for (const width of [1440,360]) {
      await page.setViewportSize({width,height:900});
      await page.locator('#app h1').first().waitFor({state:'attached'});
      await page.waitForTimeout(400);
      const count = await page.getByRole('heading',{level:1}).count();
      const dom = await page.locator('#app h1').allTextContents();
      console.log(JSON.stringify({width, accessibleLevel1:count, dom}));
    }
  } finally {
    await browser.close();
    server.close();
    fs.rmSync(dataDir,{recursive:true,force:true});
  }
  process.exitCode=failed?1:0;
})().catch(err=>{console.error(err);server.close();process.exitCode=1;});
