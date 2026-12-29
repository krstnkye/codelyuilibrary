'use strict';
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn, spawnSync } = require('node:child_process');
const { once } = require('node:events');
const assert = require('node:assert/strict');
const { hashPassword } = require(process.cwd() + '/server/auth.js');
const node = process.execPath;
const root = process.cwd();
const frozen = path.resolve(process.argv[2]);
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
const code3 = 'synthetic-birch-987654';
const avatar = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aS6gAAAAASUVORK5CYII=';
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
async function refused(label,overrides,expected) {
  try { await stop(await boot(overrides)); check(false,label); }
  catch(error) { check(expected.test(error.message),label); }
}
async function main(){
  assert.equal(require('node:child_process').execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),'c33604a6ccd0025806b481eef6cc2f1472ff31a0');
  assert.ok(!fs.existsSync(path.join(root,'.env')) && !fs.existsSync(path.join(frozen,'.env')));
  const h1=await hashPassword(code1), h2=await hashPassword(code2), h3=await hashPassword(code3);
  const first='tester01='+h1, second='tester02='+h2;
  betaEnv.CODELY_BETA_INVITES=first+';'+second;
  at(Date.parse(start)-1);
  let service=await boot({CODELY_BETA_END:seven,CODELY_BETA_MAX_DAYS:'7'});
  const guest=client();
  check((await guest(service,'/')).status===403,'before seven-day start: 403');
  at(start);
  check((await guest(service,'/')).status===200,'exact start: sign-in opens');
  const preflight=spawnSync(node,['--require',clockBootstrap,'tools/beta-preflight.js',service.url],{
    env:{...childEnv,BETA_TEST_EMAIL:'tester01@beta.codely',BETA_TEST_CODE:code1},encoding:'utf8',timeout:20000});
  console.log(preflight.stdout.trim());
  check(preflight.status===0,'maintained synthetic seven-day preflight exits 0');
  at(Date.parse(seven)-1);
  check((await guest(service,'/')).status===200,'one millisecond before seven-day cutoff: open');
  at(seven);
  check((await guest(service,'/')).status===410,'exact seven-day global cutoff: 410');
  await stop(service);

  at(start);
  await refused('reject 30 days plus 1 ms',{CODELY_BETA_END:'2030-01-31T00:00:00.001Z'},/at most 30 days/);
  await refused('reject non-Z offset',{CODELY_BETA_START:'2030-01-01T00:00:00+00:00'},/ISO UTC/);
  await refused('reject calendar rollover',{CODELY_BETA_END:'2030-02-30T00:00:00Z'},/real UTC/);
  await refused('reject extension beyond 30 days',{CODELY_BETA_EXTENSIONS:'tester01=2030-01-31T00:00:00.001Z'},/maximum window/);
  await refused('reject incompatible data mode',{CODELY_DATA_ENVIRONMENT:'founder'},/synthetic/);
  await refused('reject configured live provider',{CODELY_AI_PROVIDER:'gemini'},/demo AI only/);
  await refused('reject open registration setting',{CODELY_ALLOW_SIGNUP:'1'},/invitation only/);
  const other=path.join(lab,'codely-beta-foreign-fixture');
  fs.mkdirSync(other);
  const sentinel=path.join(other,'unrelated-fixture.txt');
  fs.writeFileSync(sentinel,'preserve synthetic marker');
  await refused('reject a nonempty unmarked store',{CODELY_DATA_DIR:other},/no verified beta marker/);
  fs.writeFileSync(path.join(other,'.codely-environment.json'),JSON.stringify({environment:'founder',purpose:'fixture'}));
  await refused('reject a synthetic fixture labeled founder',{CODELY_DATA_DIR:other},/not a verified beta store/);
  check(fs.readFileSync(sentinel,'utf8')==='preserve synthetic marker' && !fs.existsSync(path.join(other,'accounts.json')),'refused stores preserve their fixture data');

  service=await boot({CODELY_BETA_EXTENSIONS:'tester02='+seven});
  const a=client(), b=client();
  check((await login(a,service,'tester01',code1)).status===200,'invited synthetic tester signs in for 30-day window');
  check((await login(client(),service,'tester99','invalid-fixture-code-9876')).status===401,'uninvited tester refused');
  check((await a(service,'/api/auth/register',{})).status===404,'public registration closed');
  check((await a(service,'/api/admin/users')).status===404,'beta member admin route closed');
  check((await a(service,'/api/ai/status')).json.configured===false,'AI stays unconfigured for paid providers');
  const valid=await a(service,'/api/ai/chat',{messages:[{role:'user',content:'How many components are there?'}]});
  check(valid.status===200 && /Codely registry/.test(valid.text),'registry answer completes without a provider');
  check((await a(service,'/api/auth/profile',{avatar})).status===200,'synthetic profile fixture saved');
  const project=await a(service,'/api/projects',{project:{name:'Beta QA project',pages:[{id:'home',name:'Home',slug:'/',blocks:[]}]}});
  check(project.status===201,'synthetic project saved');
  const workspace=await a(service,'/api/client-workspaces',{workspace:{name:'Beta QA workspace',organizationName:'Synthetic QA'}});
  check(workspace.status===201,'synthetic workspace saved');
  check((await login(b,service,'tester02',code2)).status===200,'shorter individual invite opens');
  check((await b(service,'/api/projects/'+project.json.project.id)).status===404,'project remains owner-bound');
  at(seven);
  check((await b(service,'/api/auth/session')).json.user===null,'individual expiration invalidates session at exact boundary');
  check((await login(a,service,'tester01',code1)).status===200 && (await a(service,'/app.js')).status===200,'30-day member can authenticate after shorter tester expires');
  const saved=account(dir,'tester01');
  await stop(service);
  let stopped=false;
  try { await guest(service,'/healthz'); } catch { stopped=true; }
  check(stopped,'emergency stop closes the local listener without deleting state');
  service=await boot();
  const oldSession=await a(service,'/api/auth/session');
  check(oldSession.json.user===null,'old in-memory session is lost on process restart');
  const restored=account(dir,'tester01');
  check(['id','hash','avatar','sessionVersion'].every(key=>restored[key]===saved[key]),'restart preserves account identity, invitation hash, profile and session version');
  check((await login(a,service,'tester01',code1)).status===200,'member signs in again after restart');
  check((await a(service,'/api/projects/'+project.json.project.id)).status===200,'project persists after real process restart');
  check((await a(service,'/api/client-workspaces/'+workspace.json.workspace.id)).status===200,'workspace persists after real process restart');
  check((await guest(service,'/beta/config.json')).json.feedbackUrl===form,'configured feedback link survives; no form submission performed');

  const b2=client();
  check((await login(b2,service,'tester02',code2)).status===200,'second tester holds a live session before revocation');
  const prior=account(dir,'tester02');
  await stop(service);
  service=await boot({CODELY_BETA_INVITES:first});
  const revoked=account(dir,'tester02');
  check(revoked.disabled && revoked.betaInviteRevoked && revoked.id===prior.id && revoked.sessionVersion===prior.sessionVersion+1,'invitation removal keeps record and increments session version');
  check((await b2(service,'/api/auth/session')).json.user===null,'issued session cannot reopen after removal and restart');
  check([401,403].includes((await login(b2,service,'tester02',code2)).status),'revoked tester cannot sign in');
  await stop(service);

  const rollbackDir=path.join(lab,'codely-beta-rollback-copy');
  fs.cpSync(dir,rollbackDir,{recursive:true});
  check(accounts(rollbackDir).length===2,'rollback uses a separate verified synthetic copy');
  const rollback=await boot({CODELY_DATA_DIR:rollbackDir,CODELY_BETA_INVITES:first,CODELY_BETA_END:seven,CODELY_BETA_MAX_DAYS:'7'},frozen);
  check((await guest(rollback,'/')).status===410,'frozen rollback honours expired seven-day window on its isolated copy');
  const rollbackUsers=accounts(rollbackDir);
  console.log('OBS rollback account rows '+rollbackUsers.length+' from 2; profile retained '+(rollbackUsers[0].avatar===avatar)+'; source copy unaffected '+(accounts(dir).length===2));
  check(rollbackUsers.length===2 && rollbackUsers[0].avatar===avatar,'frozen runtime preserves all newer account rows and profile on in-place rollback');
  await stop(rollback);

  service=await boot({CODELY_BETA_INVITES:first+';tester02='+h3});
  check((await b2(service,'/api/auth/session')).json.user===null,'previous tester cookie stays invalid after reinvitation');
  check([401,403].includes((await login(client(),service,'tester02',code2)).status),'previous invite credential remains invalid after reinvitation');
  check((await login(client(),service,'tester02',code3)).status===200,'fresh synthetic reinvitation works');
  at(Date.parse(thirty)-1);
  check((await guest(service,'/')).status===200,'one millisecond before 30-day global end: sign-in page available');
  at(thirty);
  const ended=await guest(service,'/');
  check(ended.status===410 && ended.text.includes(form),'exact 30-day end returns 410 and last-feedback link');
  check((await a(service,'/api/projects')).status===410,'protected API closes at exact 30-day end');
  check(fs.existsSync(path.join(dir,'projects.json')) && accounts(dir).length===2,'termination retains records for authorized archival');
  await stop(service);
  at(start);
  const lossDir=path.join(lab,'codely-beta-fresh-filesystem');
  const loss=await boot({CODELY_DATA_DIR:lossDir,CODELY_BETA_INVITES:first});
  const fresh=client();
  check((await login(fresh,loss,'tester01',code1)).status===200,'configuration seeds the still-listed invitation on a fresh filesystem');
  check(accounts(lossDir).length===1 && !account(lossDir,'tester02'),'fresh filesystem loses prior participant records');
  check((await fresh(loss,'/api/projects')).json.projects?.length===0,'fresh filesystem loses server project records');
  check(!account(lossDir,'tester01').avatar && (await fresh(loss,'/api/client-workspaces')).json.workspaces?.length===0,'fresh filesystem loses profile edits and workspace records');
  check((await guest(loss,'/beta/config.json')).json.feedbackUrl===form,'configured external feedback URL survives fresh filesystem; submissions remain external');
  await stop(loss);
  console.log('Summary '+pass+' passed, '+failures+' failed. Session restart and rollback observations recorded above.');
}
main().catch(error=>{console.error(error.message);process.exitCode=1;}).finally(async()=>{
  for(const child of services) await stop({child});
  fs.rmSync(lab,{recursive:true,force:true});
  if(!failures) return;
  process.exitCode=1;
});
