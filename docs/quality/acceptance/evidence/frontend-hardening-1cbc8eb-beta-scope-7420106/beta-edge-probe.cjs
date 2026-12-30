'use strict';
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn, execFileSync } = require('node:child_process');
const { once } = require('node:events');
const assert = require('node:assert/strict');
const { hashPassword } = require(process.cwd() + '/server/auth.js');
const node = process.execPath;
const root = process.cwd();
const clockBootstrap = path.join(__dirname, 'clock.cjs');
const lab = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-beta-qa-'));
const dir = path.join(lab, 'codely-beta-main');
const clock = path.join(lab, 'clock');
const start = '2030-01-01T00:00:00.000Z';
const seven = '2030-01-08T00:00:00.000Z';
const thirty = '2030-01-31T00:00:00.000Z';
const form = 'https://example.invalid/synthetic-feedback';
const code1 = 'synthetic-cedar-987654';
const code2 = 'synthetic-maple-987654';
const services = new Set();
const childEnv = {PATH:process.env.PATH, HOME:process.env.HOME, TMPDIR:os.tmpdir(), QA_CLOCK_FILE:clock};
const betaEnv = {
  CODELY_BETA:'1', HOST:'127.0.0.1', CODELY_BETA_START:start, CODELY_BETA_END:thirty,
  CODELY_BETA_MAX_DAYS:'30', CODELY_DATA_DIR:dir, CODELY_DATA_ENVIRONMENT:'synthetic',
  CODELY_AI_PROVIDER:'none', CODELY_ALLOW_SIGNUP:'0', CODELY_COOKIE_SECURE:'0', CODELY_BETA_FEEDBACK_URL:form
};
let pass=0;
let failures=0;
function check(condition, text) {
  if (condition) pass++; else failures++;
  console.log((condition ? 'PASS ' : 'FAIL ') + text);
}
function at(value) {
  fs.writeFileSync(clock + '.next', String(typeof value === 'number' ? value : Date.parse(value)));
  fs.renameSync(clock + '.next', clock);
}
async function boot(overrides={}, cwd=root) {
  const cmd = "const {server}=require('./serve.js');server.listen(0,'127.0.0.1',()=>console.log('QA_PORT='+server.address().port))";
  const child = spawn(node, ['--require',clockBootstrap,'-e',cmd], {cwd,env:{...childEnv,...betaEnv,...overrides},stdio:['ignore','pipe','pipe']});
  services.add(child);
  let data='';
  const port = await new Promise((resolve,reject) => {
    let output = '';
    child.stderr.on('data',chunk=>{data+=chunk;});
    child.stdout.on('data',chunk=>{
      output+=chunk;
      const match=output.match(/QA_PORT=(\d+)/);
      if (match) resolve(match[1]);
    });
    child.once('exit',code=>reject(new Error('Startup exited '+code+': '+(data.split('\n').find(s=>s.startsWith('Error:')) || data.slice(0,200)))));
    child.once('error',reject);
  });
  return {child,url:'http://127.0.0.1:'+port};
}
async function stop(service) {
  const {child}=service;
  if (child.exitCode===null && child.signalCode===null) {
    const exited=once(child,'exit');
    child.kill('SIGTERM');
    await exited;
  }
  services.delete(child);
}
function client() {
  const jar = new Map();
  let csrf='';
  return async (service,route,payload)=>{
    const headers={cookie:[...jar].map(([key,value])=>key+'='+value).join('; ')};
    if (payload!==undefined) Object.assign(headers,{'content-type':'application/json',origin:service.url,'x-csrf-token':csrf});
    const response=await fetch(service.url+route,{headers,method:payload===undefined?'GET':'POST',body:payload===undefined?undefined:JSON.stringify(payload)});
    for(const cookie of response.headers.getSetCookie()) {
      const kv=cookie.split(';')[0], split=kv.indexOf('='), name=kv.slice(0,split), value=kv.slice(split+1);
      if(value) jar.set(name,value); else jar.delete(name);
    }
    const text=await response.text();
    const json=response.headers.get('content-type')?.includes('application/json') ? JSON.parse(text) : {};
    if(json.csrfToken) csrf=json.csrfToken;
    return {status:response.status,text,json};
  };
}
async function login(c,s,id,password) {
  await c(s,'/api/auth/session');
  return c(s,'/api/auth/login',{email:id+'@beta.codely',password});
}
const accounts = location => JSON.parse(fs.readFileSync(path.join(location,'accounts.json'),'utf8')).users;
const account = (location,id) => accounts(location).find(u=>u.email===id+'@beta.codely');

async function main(){
  assert.equal(execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),'7420106bc8e7c48c67ca532fa1db8747fbb0bb57');
  assert.ok(!fs.existsSync(path.join(root,'.env')));
  const h1=await hashPassword(code1),h2=await hashPassword(code2);
  const first='tester01='+h1;
  betaEnv.CODELY_BETA_INVITES=first+';tester02='+h2;
  at(start);
  let service=await boot({CODELY_BETA_EXTENSIONS:'tester02='+seven});
  const c=client(),b=client();
  check((await login(c,service,'tester01',code1)).status===200,'synthetic invited member authenticates');
  check((await login(b,service,'tester02',code2)).status===200,'shorter synthetic invite authenticates');
  check((await c(service,'/api/auth/register',{})).status===404,'beta public registration blocked');
  const ai=await c(service,'/api/ai/status');
  check(ai.status===200&&ai.json.configured===false,'beta has no paid provider');
  check((await c(service,'/api/auth/session')).json.dataEnvironment.id==='synthetic','running data mode is synthetic');
  const {chromium}=require(root+'/node_modules/playwright');
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
  try{
    const context=await browser.newContext();
    let intercepted=0;
    await context.route('**/*',route=>{
      const url=route.request().url();
      if(url===form){intercepted++;return route.fulfill({body:'Synthetic intercept. No external feedback delivery.'});}
      return url.startsWith(service.url+'/')?route.continue():route.abort();
    });
    const page=await context.newPage();
    await page.goto(service.url+'/#home');
    await page.locator('dialog[open] [data-cb-ok]').click();
    await page.fill('#au-email','tester01@beta.codely');
    await page.fill('#au-pass',code1);
    await page.click('button[type=submit]');
    await page.locator('#cx-acct').waitFor({timeout:18000});
    await page.locator('[data-cb-about]').click();
    const link=page.locator('dialog[open]').getByRole('link',{name:/Give feedback/});
    await link.waitFor();
    check(await link.getAttribute('href')===form && await link.getAttribute('target')==='_blank' && /noopener/.test(await link.getAttribute('rel')) && /noreferrer/.test(await link.getAttribute('rel')),'feedback targets configured synthetic URL with opener and referrer isolation');
    const [popup]=await Promise.all([context.waitForEvent('page'),link.click()]);
    await popup.waitForLoadState();
    check(intercepted===1 && await popup.evaluate(()=>window.opener===null),'feedback opens isolated tab; navigation intercepted locally and no delivery attempted');
  }finally{await browser.close();}
  at(seven);
  const expiryBrowser=await chromium.launch({executablePath:process.env.CHROME_PATH});
  try {
    const page=await expiryBrowser.newPage();
    await page.route('**/*',route=>route.request().url().startsWith(service.url+'/')?route.continue():route.abort());
    await page.goto(service.url+'/#home');
    const modal=page.locator('dialog[open] [data-cb-ok]');
    if(await modal.isVisible())await modal.click();
    await page.fill('#au-email','tester02@beta.codely');
    await page.fill('#au-pass',code2);
    await page.click('button[type=submit]');
    const msg=page.getByText(/Your private beta invitation has expired/);
    await msg.waitFor({timeout:12000});
    check(await msg.isVisible() && !/subscription|renew/i.test(await msg.innerText()),'individual expiry UI has beta-specific copy and no payment instructions');
  } finally { await expiryBrowser.close(); }
  const expired=await login(b,service,'tester02',code2);
  check(expired.status===403,'individual exact cutoff rejects login');
  const renewal=JSON.stringify(expired.json);
  noteExpiry(renewal);
  check(expired.json.code==='renewal_required' && /subscription|renew/i.test(renewal),'raw API retains legacy renewal code/copy, separately from corrected UI');
  check((await login(c,service,'tester01',code1)).status===200,'active invite remains eligible at individual cutoff');
  const before=account(dir,'tester02');
  await stop(service);
  service=await boot({CODELY_BETA_INVITES:first});
  const withdrawn=account(dir,'tester02');
  check(withdrawn.disabled&&withdrawn.betaInviteRevoked&&withdrawn.id===before.id&&withdrawn.sessionVersion===before.sessionVersion+1,'restart with removed invite retains revoked account and bumps session version');
  check((await b(service,'/api/auth/session')).json.user===null,'previous tester cookie remains invalid');
  at(thirty);
  check((await c(service,'/api/auth/session')).status===410,'exact global end closes session endpoint');
  await stop(service);
  console.log('Summary '+pass+' passed, '+failures+' failed.');
}
function noteExpiry(value){console.log('OBS expired invitation response '+value);}
main().catch(error=>{console.error(error.message);process.exitCode=1;}).finally(async()=>{
  for(const child of services) await stop({child});
  fs.rmSync(lab,{recursive:true,force:true});
  if(!failures) return;
  process.exitCode=1;
});
