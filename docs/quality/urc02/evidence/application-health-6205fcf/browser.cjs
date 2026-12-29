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
    for (const width of [1440,360]) {
      await page.setViewportSize({width,height:900});
      for (const [route, name] of [['search',/Search/i],['share/invalid',/Share link/i],['create/atlas',/Atlas/i],['create/reference',/Reference/i],['create/motion',/Motion/i],['create/director',/Director/i]]) {
        await page.goto(base+'#'+route, {waitUntil:'domcontentloaded'});
        const heading = page.getByRole('heading', {level:1, name});
        await heading.first().waitFor({state:'attached', timeout:12000}).catch(()=>{});
        const ax = await page.locator('#app').ariaSnapshot();
        const counts = await page.evaluate(() => [document.querySelectorAll('#app h1').length, document.documentElement.scrollWidth, document.documentElement.clientWidth]);
        check(counts[0]===1 && counts[1]<=counts[2]+1 && await heading.count()===1 && /heading.*level=1/.test(ax), width+' '+route+' single accessible L1 heading and no overflow '+JSON.stringify(counts));
      }
    }
    await page.setViewportSize({width:1440,height:900});
    await page.goto(base+'#components?q=Systeme.io', {waitUntil:'domcontentloaded'});
    const cards=page.locator('[data-results] .cx-comp');
    await cards.first().waitFor();
    const firstPage=await cards.count(), count=await page.locator('[data-count]').textContent();
    while (await cards.count() <= 100) await page.getByRole('button',{name:/Load more/}).click();
    const links = await cards.locator('h3 a').evaluateAll(nodes=>nodes.map(a=>a.getAttribute('href')));
    check(firstPage>0 && firstPage<=100 && /^2186 components/.test(count) && links.length>100 && new Set(links).size===links.length, 'catalog pagination and distinct destinations '+JSON.stringify({firstPage,count,rendered:links.length}));
    check(await page.locator('[data-g=""] span').textContent()==='2186', 'catalog category All shows full match count');
    await page.reload({waitUntil:'domcontentloaded'});
    await cards.first().waitFor();
    check(await cards.count()===links.length, 'catalog query and page depth restored on reload');
    await page.getByRole('button',{name:'List view'}).click();
    check(await page.locator('[data-results].list').count()===1,'catalog switches to list layout');
    const status={configured:true,provider:'QA fixture',features:{chat:true},usage:{},modes:[{id:'prompter',name:'Prompter'}]};
    const chatRequests=[];
    let deny=false, attempts=new Map(), pending=false, release;
    let held = new Promise(resolve=>{release=resolve;});
    await page.route('**/api/ai/status', route=>json(route, deny?{error:'Sign-in required'}:status, deny?403:200));
    await page.route('**/api/ai/chat', async route=>{
      const messages=route.request().postDataJSON().messages;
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
    await send('Denied request');
    check(await wait(page.getByRole('alert').filter({hasText:'QA account is denied'})), 'HTTP 403 exposed as an access alert');
    await send('Please cancel');
    await page.getByRole('button',{name:'Stop'}).click();
    check(await wait(contains('(Stopped.)')),'Stop cancels the active request');
    pending=false;
    await send('Pending old request');
    for(let n=0; !pending && n<50; n++) await delay(100);
    await page.locator('#chat-new').click();
    release();
    await send('Fresh request');
    check(pending && await wait(contains('QA answer for Fresh request')) && !(await page.locator('#chb').textContent()).includes('QA old answer'), 'new chat clears pending previous response');
    await send('Source request');
    const source=page.locator('#chb .agent-card').getByRole('link',{name:'Neon Glow Button'});
    check(await wait(source) && await source.getAttribute('href')==='#component/neon-glow-button','source card exposes approved component link');
    await source.click();
    check(await wait(page.getByRole('heading',{level:1,name:'Neon Glow Button'})),'source link opens the component page');
    deny=true;
    await open();
    check(await wait(page.locator('#chat .live').filter({hasText:'Sign-in required'})), 'status permission error updates signed-in UI label');
    await send('Blocked at status');
    check(await wait(page.getByRole('alert').filter({hasText:'Check your account access'})) && !attempts.has('Blocked at status'),'status denial blocks sending a chat request');
    check(errors.length===0,'no uncaught browser errors '+JSON.stringify(errors));
  } finally {
    await browser.close();
    server.close();
    fs.rmSync(dataDir,{recursive:true,force:true});
  }
  process.exitCode=failed?1:0;
})().catch(err=>{console.error(err);server.close();process.exitCode=1;});
