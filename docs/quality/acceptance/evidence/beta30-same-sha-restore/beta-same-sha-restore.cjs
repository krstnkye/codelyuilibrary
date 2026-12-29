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
async function main() {
  const {execFileSync}=require('node:child_process');
  assert.equal(execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),'c33604a6ccd0025806b481eef6cc2f1472ff31a0');
  assert.ok(!fs.existsSync(path.join(root,'.env')));
  const first='tester01='+await hashPassword(code1);
  const second='tester02='+await hashPassword(code2);
  betaEnv.CODELY_BETA_INVITES=first+';'+second;
  at(start);
  const owner=client(), withdrawn=client();
  let service=await boot();
  check((await login(owner,service,'tester01',code1)).status===200,'active synthetic account signs in');
  check((await login(withdrawn,service,'tester02',code2)).status===200,'second synthetic invite has a prior session');
  check((await owner(service,'/api/auth/profile',{avatar})).status===200,'profile saved');
  const project=await owner(service,'/api/projects',{project:{name:'Restore probe',pages:[{id:'home',name:'Home',slug:'/',blocks:[]}]}});
  check(project.status===201,'project saved');
  await stop(service);
  service=await boot({CODELY_BETA_INVITES:first});
  await stop(service);
  const disabled=account(dir,'tester02');
  check(disabled.disabled===true && disabled.betaInviteRevoked===true,'source snapshot includes revoked account');
  const archive=path.join(lab,'codely-beta-archive');
  const restored=path.join(lab,'codely-beta-restored');
  fs.cpSync(dir,archive,{recursive:true});
  fs.cpSync(archive,restored,{recursive:true});
  const appFiles=['.codely-environment.json','accounts.json','projects.json'];
  const before=appFiles.map(file=>fs.readFileSync(path.join(archive,file)));
  check(appFiles.every((file,i)=>fs.readFileSync(path.join(restored,file)).equals(before[i])),'quiescent archive and restore files byte-match before restart');
  service=await boot({CODELY_DATA_DIR:restored,CODELY_BETA_INVITES:first});
  check((await owner(service,'/api/auth/session')).json.user===null,'prior cookie requires reauthentication after restore');
  check((await login(owner,service,'tester01',code1)).status===200,'active invite reauthenticates in restored store');
  check(account(restored,'tester01').avatar===avatar,'restored profile survives');
  check((await owner(service,'/api/projects/'+project.json.project.id)).json.project?.project?.name==='Restore probe','restored project reopens with its saved content');
  const restoredDisabled=account(restored,'tester02');
  check(restoredDisabled.id===disabled.id && restoredDisabled.sessionVersion===disabled.sessionVersion && restoredDisabled.disabled===true,'same-SHA restore preserves revoked record and version');
  check((await withdrawn(service,'/api/auth/session')).json.user===null,'revoked account prior cookie remains invalid');
  check([401,403].includes((await login(withdrawn,service,'tester02',code2)).status),'withdrawn invitation stays refused');
  await stop(service);
  check(appFiles.every((file,i)=>fs.readFileSync(path.join(archive,file)).equals(before[i])),'archive remains unchanged after restored service writes');
  console.log('Summary '+pass+' passed, '+failures+' failed.');
}
main().catch(error=>{console.error(error.message);process.exitCode=1;}).finally(async()=>{
  for(const child of services) await stop({child});
  fs.rmSync(lab,{recursive:true,force:true});
  if(!failures) return;
  process.exitCode=1;
});
