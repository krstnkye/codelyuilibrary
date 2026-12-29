const fs = require('node:fs');
const { chromium } = require(process.cwd() + '/node_modules/playwright');
const { setTimeout: delay } = require('node:timers/promises');
const dataDir = fs.mkdtempSync(require('node:path').join(require('node:os').tmpdir(), 'codely-retry-'));
process.env.CODELY_DATA_ENVIRONMENT = 'synthetic';
process.env.CODELY_BETA = '0';
process.env.CODELY_AI_PROVIDER = 'none';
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
    const status={configured:true,provider:'QA fixture',features:{chat:true},usage:{},modes:[{id:'prompter',name:'Prompter'}]};
    const { checkInput } = require(process.cwd() + '/server/ai/agent.js');
    const chatRequests=[];
    let deny=false, attempts=new Map(), pending=false, release;
    let held = new Promise(resolve=>{release=resolve;});
    await page.route('**/api/ai/status', route=>json(route, deny?{error:'Sign-in required'}:status, deny?403:200));
    await page.route('**/api/ai/chat', async route=>{
      const body=route.request().postDataJSON();
      const messages=body.messages;
      try { checkInput(body); } catch(error) {
        console.log('Observed final turn '+JSON.stringify(messages.at(-1)));
        console.log('Server input validator '+error.status+' '+error.message);
        return json(route,{error:error.message},error.status);
      }
      const message=messages.at(-1).content;
      chatRequests.push(message);
      attempts.set(message,(attempts.get(message)||0)+1);
      if(message==='Denied request') return json(route,{error:'QA account is denied'},403);
      if(message==='Retry this request' && attempts.get(message)===1) return sse(route,{t:'delta',text:'QA incomplete only'});
      if(message==='Pending old request' || message==='Please cancel') {
        pending=true;
        await held;
      }
      if(message==='Source request') return sse(route,{t:'delta',text:'QA identified a known component'},{t:'sources',components:[{id:'neon-glow-button',name:'Neon Glow Button'}]},{t:'done'});
      return sse(route,{t:'progress',message:'QA progress'},{t:'delta',text: message==='Pending old request'?'QA old answer':'QA answer for '+message},{t:'done',provider:'QA fixture'});
    });
    const open = () => page.evaluate(() => window.CodelyChat.open());
    const send = async message => {await page.fill('#chin',message); await page.click('#ch-send');};
    const contains = text => page.locator('#chb').getByText(text,{exact:false});
    const wait = async locator => locator.first().waitFor({timeout:8000}).then(()=>true,()=>false);
    await open();
    await send('Retry this request');
    check(await wait(contains('The connection ended before the answer was complete')) && await contains('QA incomplete only').count()===0,'interrupted CRLF stream presents retry and excludes partial answer');
    await send('Different request');
    check(await wait(contains('QA answer for Different request')),'complete CRLF response renders');
    await page.getByRole('button',{name:'Try again'}).click();
    check(await wait(contains('QA answer for Retry this request')) && attempts.get('Retry this request')===2,'retry sends original request after another chat message');
    console.log('Observed synthetic request prompts through retry '+JSON.stringify(chatRequests));
  } finally {
    await browser.close();
    server.close();
    fs.rmSync(dataDir,{recursive:true,force:true});
  }
  process.exitCode=failed?1:0;
})().catch(err=>{console.error(err);server.close();process.exitCode=1;});
