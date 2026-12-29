const fs = require('node:fs');
const { chromium } = require(process.cwd() + '/node_modules/playwright');
const { setTimeout: delay } = require('node:timers/promises');
const dataDir = fs.mkdtempSync('/dev/shm/codely-pr9-data-');
Object.assign(process.env, {
  CODELY_DATA_DIR: dataDir, CODELY_DATA_ENVIRONMENT: 'synthetic',
  CODELY_AI_PROVIDER: 'none', CODELY_BETA: '0'
});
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
    const context = await browser.newContext({viewport:{width:1440,height:900}, reducedMotion:'reduce'});
    const page = await context.newPage();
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
    console.log('Loopback ' + base + ' PID ' + process.pid);
    const session = await page.request.get(base + 'api/auth/session');
    check(session.ok() && Boolean((await session.json()).user), 'synthetic authenticated session');
    const api = request => page.request.post(base + 'api/ai/chat', {data: request});
    for (const messages of [[], [{role:'user',content:' '}], [{role:'other',content:'x'}],
      [{role:'user',content:25}], [{role:'user',content:'question'},{role:'assistant',content:'answer'}]]) {
      const response = await api({messages});
      check(response.status() === 400, 'actual endpoint rejects schema-invalid fixture ' + JSON.stringify(messages));
    }
    const instant = await api({messages:[{role:'user',content:'How many components are there?'}]});
    const instantText = await instant.text();
    check(instant.ok() && /2186/.test(instantText) && /"t":"done"/.test(instantText), 'actual endpoint streams a valid request without a provider');
    const { checkInput } = require(process.cwd() + '/server/ai/agent.js');
    const status = {configured:true,provider:'QA fixture',features:{chat:true},usage:{}};
    const captured=[], counts=new Map(), deferred=new Map();
    let releaseStatus;
    await page.route('**/api/ai/status', async route => {
      if (releaseStatus) await releaseStatus.promise;
      await json(route,status).catch(()=>{});
    });
    await page.route('**/api/ai/chat', async route => {
      const body=route.request().postDataJSON();
      const messages=body.messages;
      const last=messages.at(-1);
      captured.push({messages,last});
      try { checkInput(body); } catch(error) { return json(route,{error:error.message},error.status); }
      const text=last.content;
      const count=(counts.get(text)||0)+1;
      counts.set(text,count);
      if ((text==='History A' && count===1) || (text==='Repeat A' && count<=2) ||
        (['Other failure','Race A','Cancel A','Reset A'].includes(text) && count===1)) {
        return sse(route,{t:'delta',text:'partial '+text});
      }
      if (text==='Cancel A' && count===2 || text==='Reset A') {
        const hold=deferred.get(text);
        await hold.promise;
      }
      if (text==='Race A' && count===2 && deferred.has(text)) await deferred.get(text).promise;
      return sse(route,{t:'delta',text:'answer '+text},{t:'done',provider:'QA fixture'}).catch(()=>{});
    });
    const hold = () => {
      let release;
      const promise = new Promise(resolve => {release = resolve;});
      return {promise,release};
    };
    const waitFor = async predicate => {
      for (let attempt=0; attempt < 80; attempt++) {
        if (await predicate()) return true;
        await delay(100);
      }
      return false;
    };
    page.setDefaultTimeout(12000);
    const open = () => page.evaluate(()=>window.CodelyChat.open());
    const send = async text => {await page.fill('#chin',text);await page.click('#ch-send');};
    const answer = text => page.locator('#chb .agent-body').getByText('answer '+text,{exact:true});
    const activeRetries = page.locator('#chb [data-agent-retry]:enabled');
    const readyRetry = () => waitFor(()=>activeRetries.count().then(n=>n>0));
    const fresh = () => page.locator('#chat-new').click();
    await open();
    await send('History A');
    check(await readyRetry(),'historical failure offers retry');
    await send('History B');
    check(await waitFor(()=>answer('History B').count()),'intervening answer completes');
    await activeRetries.first().click();
    check(await waitFor(()=>answer('History A').count()),'historical retry completes');
    check(await answer('History B').count()===1,'intervening answer preserved once');
    await send('History C');
    await waitFor(()=>answer('History C').count());
    const history=captured.at(-1).messages;
    check(JSON.stringify(history.map(m=>m.content))===JSON.stringify(['History B','answer History B','History A','answer History A','History C']),'next request retains complete subsequent conversation in order');
    await page.locator('#chat-close').click();
    await open();
    check(await answer('History B').count()===1,'close and reopen retains transcript');
    await page.goto(base+'#components');
    check(await answer('History B').count()===1,'hash navigation retains transcript');
    await page.reload({waitUntil:'domcontentloaded'});
    await page.locator('#cx-acct').waitFor();
    await open();
    check(await answer('History B').count()===1,'authenticated same-tab reload restores transcript');
    await fresh();
    await send('Repeat A');
    await readyRetry();
    await activeRetries.first().focus();
    await page.keyboard.press('Enter');
    await readyRetry();
    await activeRetries.first().click();
    check(await waitFor(()=>answer('Repeat A').count()) && counts.get('Repeat A')===3,'keyboard activation and repeated retries preserve the selected prompt');
    await send('Other failure');
    await readyRetry();
    await activeRetries.first().evaluate(button=>{button.click();button.click();});
    check(await waitFor(()=>answer('Other failure').count()) && counts.get('Other failure')===2,'rapid repeat dispatches one request');
    for (const what of ['Cancel A','Reset A']) {
      await fresh();
      const pending=hold();
      deferred.set(what,pending);
      await send(what);
      await readyRetry();
      await activeRetries.first().click();
      await waitFor(()=>counts.get(what)===2);
      if (what==='Cancel A') {
        await page.locator('#chb [data-agent-stop]').last().click();
        check(await waitFor(()=>page.locator('#chb').getByText('(Stopped.)',{exact:true}).count()),'Stop cancels the historical retry');
        check(await readyRetry(),'stopped prompt remains retryable');
        await activeRetries.first().click();
        check(await waitFor(()=>answer(what).count()) && counts.get(what)===3,'stopped attempt can succeed when retried again');
        await send('After cancellation');
        await waitFor(()=>answer('After cancellation').count());
        check(captured.at(-1).messages.every(m=>m.role!=='assistant'||!m.content.includes('Stopped.')),'canceled output excluded from next request');
      } else {
        await fresh();
        await send('After reset');
        await waitFor(()=>answer('After reset').count());
        check(captured.at(-1).messages.length===1,'new chat discards old request history');
      }
      pending.release();
      await delay(150);
      check(await answer(what).count()===(what==='Cancel A'?1:0),'late '+what+' completion is ignored');
    }
    for (const waitForStatus of [true,false]) {
      await fresh();
      counts.delete('Race A');
      counts.delete('Race B');
      const before=captured.length;
      await send('Race A');
      await readyRetry();
      if (waitForStatus) {releaseStatus=hold();await open();}
      else deferred.set('Race A',hold());
      await activeRetries.first().click();
      if (!waitForStatus) await waitFor(()=>counts.get('Race A')===2);
      await page.fill('#chin','Race B');
      check(await page.locator('#ch-send').isDisabled(),'single-flight disables send during '+(waitForStatus?'status lookup':'stream'));
      await page.locator('#ch-send').evaluate(button => button.click());
      if (releaseStatus) {releaseStatus.release();releaseStatus=null;}
      if (deferred.has('Race A')) {deferred.get('Race A').release();deferred.delete('Race A');}
      await waitFor(()=>answer('Race A').count());
      check(captured.length===before+2 && captured.at(-1).last.content==='Race A','overlap only dispatches the original attempt and its retry');
      check(await page.inputValue('#chin')==='Race B','draft of later send is retained');
      await page.click('#ch-send');
      check(await waitFor(()=>answer('Race B').count()) && counts.get('Race B')===1,'later send succeeds once the retry completes');
    }
  } finally {
    await browser.close();
    server.close();
    fs.rmSync(dataDir,{recursive:true,force:true});
  }
  process.exitCode=failed?1:0;
})().catch(err=>{console.error(err);server.close();process.exitCode=1;});
