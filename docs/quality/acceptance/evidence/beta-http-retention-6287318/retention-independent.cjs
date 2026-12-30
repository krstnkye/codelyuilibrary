'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn, spawnSync, execFileSync } = require('node:child_process');
const { once } = require('node:events');
const root = process.cwd();
const frozen = process.argv[2];
const sha = '6287318ff359ccd8856b3cffb8e0bb2ec10f19f8';
assert.equal(execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),sha);
assert.equal(execFileSync('git',['-C',frozen,'rev-parse','HEAD'],{encoding:'utf8'}).trim(),'adbbfdc7a5b5c47e5dce41cbd477d128757775a8');
assert.ok(!fs.existsSync(path.join(root,'.env')));
const { hashPassword } = require(root+'/server/auth');
const { manifestFor } = require(root+'/tools/data-recovery');
const lab = fs.mkdtempSync(path.join(os.tmpdir(),'codely-beta-independent-'));
const dir = path.join(lab,'codely-beta-current');
const clock = path.join(lab,'clock');
const env = {
  PATH:process.env.PATH, HOME:process.env.HOME, TMPDIR:os.tmpdir(), HOST:'127.0.0.1', PORT:'0',
  CODELY_DATA_DIR: dir, CODELY_BETA:'1', CODELY_BETA_MAX_DAYS:'30', CODELY_DATA_ENVIRONMENT:'synthetic',
  CODELY_ALLOW_SIGNUP:'0', CODELY_COOKIE_SECURE:'0', CODELY_AI_PROVIDER:'none',
  CODELY_BETA_START:'2031-01-01T00:00:00Z', CODELY_BETA_END:'2031-01-31T00:00:00Z',
  CODELY_BETA_EXTENSIONS:'tester03=2031-01-04T00:00:00Z', CODELY_BETA_FEEDBACK_URL:'https://example.invalid/beta-feedback',
  QA_CLOCK_FILE:clock
};
const pass = message => console.log('PASS '+message);
const finding = message => console.log('FINDING '+message);
const date = value => fs.writeFileSync(clock,String(Date.parse(value)));
const files = location => manifestFor(location).files;
const active = new Set();
function run(args, options={}) {
  return spawnSync(args[0],args.slice(1),{cwd:root,env:{...env,...options.env},encoding:'utf8',timeout:12000,...(options.cwd?{cwd:options.cwd}:{})});
}
function gate(location, overrides={}) {
  return run([process.execPath,'tools/beta-start-gate.js'],{env:{CODELY_DATA_DIR:location,...overrides}});
}
function operation(action,...args) {
  const result=run([process.execPath,'tools/beta-recovery.js',action,...args]);
  console.log('CLI '+action+' exit='+result.status+' '+(result.stdout||result.stderr).trim());
  return result;
}
async function start(location=dir, overrides={}, failSession=false) {
  const injection=failSession?"const fs=require('node:fs');const original=fs.renameSync;fs.renameSync=(a,b)=>{if(String(b).endsWith('/beta-sessions.json'))throw new Error('synthetic session replacement failure');return original(a,b);};":"";
  const code=injection+"const {server}=require('./serve');server.listen(0,'127.0.0.1',()=>console.log('PORT='+server.address().port));";
  const config={...env,CODELY_DATA_DIR:location,...overrides};
  const check=gate(location,overrides);
  assert.equal(check.status,0,check.stderr);
  const child=spawn(process.execPath,['--require',path.join(__dirname,'clock.cjs'),'-e',code],{cwd:root,env:config,stdio:['ignore','pipe','pipe']});
  active.add(child);
  let output='';
  child.stderr.on('data',b=>output+=b);
  const port=await new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>reject(Error('startup timeout')),12000);
    child.stdout.on('data',b=>{output+=b;const m=output.match(/PORT=(\d+)/);if(m){clearTimeout(timer);resolve(m[1]);}});
    child.once('exit',n=>{clearTimeout(timer);reject(Error('early exit '+n+' '+output.slice(-140)));});
  });
  return {child, base:'http://127.0.0.1:'+port};
}
async function stop(instance) {
  if(!instance)return;
  const child=instance.child;
  if(child.exitCode===null&&child.signalCode===null){const done=once(child,'exit');child.kill();await done;}
  active.delete(child);
}
function client() {
  const cookies=new Map();let csrf='';
  return async function(service,route,body) {
    const headers={cookie:[...cookies].map(pair=>pair.join('=')).join('; ')};
    if(body!==undefined)Object.assign(headers,{origin:service.base,'content-type':'application/json','x-csrf-token':csrf});
    const res=await fetch(service.base+route,{headers,method:body===undefined?'GET':'POST',body:body===undefined?undefined:JSON.stringify(body),signal:AbortSignal.timeout(6000)});
    for(const field of res.headers.getSetCookie()){
      const pair=field.split(';')[0], idx=pair.indexOf('=');
      if(pair.slice(idx+1))cookies.set(pair.slice(0,idx),pair.slice(idx+1));
      else cookies.delete(pair.slice(0,idx));
    }
    const out=res.headers.get('content-type')?.includes('json')?await res.json():await res.text();
    if(out?.csrfToken)csrf=out.csrfToken;
    return {status:res.status,out};
  };
}
const pwd='synthetic-fixture-password-6287';
async function login(session,service,id) {
  assert.equal((await session(service,'/api/auth/session')).status,200);
  return session(service,'/api/auth/login',{email:id+'@beta.codely',password:pwd});
}
function account(location,id) {
  return JSON.parse(fs.readFileSync(path.join(location,'accounts.json'),'utf8')).users.find(u=>u.email===id+'@beta.codely');
}
(async()=>{
  const hash=await hashPassword(pwd);
  env.CODELY_BETA_INVITES=['tester01','tester02','tester03'].map(id=>id+'='+hash).join(';');
  const withdrawn={CODELY_BETA_INVITES:['tester01','tester03'].map(id=>id+'='+hash).join(';')};
  date('2031-01-02T00:00:00Z');
  const owner=client(), second=client(), short=client();
  let service=await start();
  const sign=await login(owner,service,'tester01');
  assert.equal(sign.status,200,JSON.stringify(sign.out));
  assert.equal((await login(second,service,'tester02')).status,200);
  assert.equal((await login(short,service,'tester03')).status,200);
  assert.equal((await owner(service,'/api/ai/status')).out.configured,false);
  assert.equal((await owner(service,'/api/auth/register',{})).status,404);
  assert.equal((await owner(service,'/api/client-preview/fixture')).status,404);
  const betaSettings=await owner(service,'/beta/config.json');
  console.log('OBS feedback configuration uses an external synthetic destination; no submission attempted. Configuration probe status '+betaSettings.status);
  const profile='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/uLcAAAAASUVORK5CYII=';
  assert.equal((await owner(service,'/api/auth/profile',{avatar:profile})).status,200);
  const draft={name:'QA original site',pages:[{id:'home',name:'Home',slug:'/',blocks:[]}]};
  const made=await owner(service,'/api/projects',{project:draft});
  assert.equal(made.status,201);
  const purl='/api/projects/'+made.out.project.id;
  const save=await owner(service,purl+'/save',{baseRevision:1,project:{...draft,name:'QA second revision'}});
  assert.equal(save.status,200); assert.equal(save.out.project.revision,2);
  const madeW=await owner(service,'/api/client-workspaces',{workspace:{name:'Synthetic workspace',organizationName:'QA organization'}});
  assert.equal(madeW.status,201);
  const wurl='/api/client-workspaces/'+madeW.out.workspace.id;
  const link=await owner(service,wurl+'/projects',{baseRevision:madeW.out.workspace.revision,projectId:made.out.project.id,projectRevision:2});
  assert.equal(link.status,200);const linkedRevision=link.out.workspace.revision;
  assert.equal((await second(service,purl)).status,404);
  assert.equal((await second(service,wurl)).status,404);
  const pre=account(dir,'tester02');
  const oldBackup=path.join(lab,'early-backup');
  const oldRestore=path.join(lab,'codely-beta-early-restore');
  await stop(service);
  assert.equal(operation('backup',dir,oldBackup).status,0);
  assert.equal(operation('verify',oldBackup).status,0);
  assert.equal(operation('restore',oldBackup,oldRestore).status,0);
  assert.equal(operation('rollback-check',dir,oldRestore).status,0);
  const originalBackup=files(oldBackup);
  const interrupted=path.join(lab,'codely-beta-interrupted');
  const restoreFailure=run([process.execPath,'-e',String.raw`
    const fs=require('node:fs');
    const copy=fs.copyFileSync;
    let calls=0;
    fs.copyFileSync=function(...args){
      if(++calls===2)throw Error('synthetic interrupted copy');
      return copy(...args);
    };
    require('./tools/beta-recovery').restoreBeta(process.argv[1],process.argv[2]);
  `,oldBackup,interrupted]);
  assert.equal(restoreFailure.status,1);
  assert.match(restoreFailure.stderr,/synthetic interrupted copy/);
  assert.ok(!fs.existsSync(interrupted)&&!fs.readdirSync(lab).some(n=>n.startsWith('codely-beta-interrupted.partial')));
  assert.deepEqual(files(oldBackup),originalBackup);
  assert.equal(operation('restore',oldBackup,interrupted).status,0);
  assert.deepEqual(files(interrupted),originalBackup);
  pass('injected restore copy failure removes partial target, preserves backup, and allows verified retry');
  service=await start(oldRestore);
  const restored=await owner(service,purl);
  assert.equal(restored.status,200);assert.equal(restored.out.project.revision,2);
  assert.equal(restored.out.project.project.name,'QA second revision');
  assert.deepEqual((await owner(service,purl+'/history')).out.revisions.map(h=>h.revision),[2,1]);
  const w=await owner(service,wurl);assert.equal(w.out.workspace.revision,linkedRevision);
  assert.equal(w.out.workspace.workspace.projectRefs[0].projectRevision,2);
  assert.equal((await owner(service,'/api/auth/session')).out.user.avatar,profile);
  assert.equal((await second(service,wurl)).status,404);
  assert.equal((await second(service,purl)).status,404);
  await stop(service);
  assert.deepEqual(files(oldBackup),originalBackup);
  pass('verified backup, matching rollback check and restored HTTP session, project history, linked workspace, profile and ownership');

  service=await start(dir,withdrawn);
  assert.equal((await second(service,purl)).status,401);
  assert.notEqual((await login(client(),service,'tester02')).status,200);
  assert.equal(account(dir,'tester02').id,pre.id);
  assert.equal(account(dir,'tester02').sessionVersion,pre.sessionVersion+1);
  assert.equal(account(dir,'tester02').betaInviteRevoked,true);
  const saveAfter=await owner(service,purl+'/save',{baseRevision:2,project:{...draft,name:'QA later revision'}});
  assert.equal(saveAfter.status,200);assert.equal(saveAfter.out.project.revision,3);
  await stop(service);
  const currentBefore=files(dir), olderBefore=files(oldRestore);
  assert.notEqual(operation('rollback-check',dir,oldRestore).status,0);
  assert.deepEqual(files(dir),currentBefore);assert.deepEqual(files(oldRestore),olderBefore);
  pass('stale rollback refuses later project revision and revocation without changing either store');
  const latest=path.join(lab,'late-backup'), safe=path.join(lab,'codely-beta-safe');
  assert.equal(operation('backup',dir,latest).status,0);
  assert.equal(operation('restore',latest,safe).status,0);
  assert.equal(operation('rollback-check',dir,safe).status,0);

  const guardBefore=files(safe);
  assert.ok(!fs.existsSync(path.join(frozen,'tools/beta-start-gate.js')));
  const frozenGate=run(['sh','-c','node tools/beta-start-gate.js && node serve.js'],{cwd:frozen,env:{CODELY_DATA_DIR:safe}});
  assert.equal(frozenGate.status,1);assert.match(frozenGate.stderr,/Cannot find module/);
  assert.deepEqual(files(safe),guardBefore);
  assert.notEqual(gate(safe,{RENDER:'true',CODELY_BETA_DURABLE_STORE_APPROVED:'1'}).status,0);
  assert.deepEqual(files(safe),guardBefore);
  pass('pinned command refuses frozen checkout before server invocation and simulated Render rejects temporary storage');
  const marker=path.join(safe,'.codely-environment.json');
  const originalMarker=fs.readFileSync(marker);
  fs.writeFileSync(marker,JSON.stringify({...JSON.parse(originalMarker),betaStoreVersion:99}));
  const incompatibleBefore=files(safe);
  assert.notEqual(gate(safe).status,0);
  assert.deepEqual(files(safe),incompatibleBefore);
  fs.writeFileSync(marker,originalMarker);
  pass('launch gate refuses incompatible store marker without mutation');

  service=await start(safe,withdrawn);
  assert.equal((await second(service,purl)).status,401);
  assert.equal((await owner(service,purl)).out.project.revision,3);
  assert.equal(account(safe,'tester02').betaInviteRevoked,true);
  await stop(service);
  service=await start(safe);
  assert.equal((await second(service,purl)).status,401);
  const renewed=client();
  assert.equal((await login(renewed,service,'tester02')).status,200);
  assert.equal((await renewed(service,purl)).status,404);
  pass('restored withdrawal persists, authorized reinvitation retains ownership and does not revive previous cookie');
  date('2031-01-04T00:00:00Z');
  assert.equal((await short(service,purl)).status,401);
  const expired=await login(client(),service,'tester03');
  assert.equal(expired.status,403); assert.equal(expired.out.code,'beta_access_ended');
  assert.ok(!/pay|renew|subscription/i.test(expired.out.error));
  assert.equal((await login(owner,service,'tester01')).status,200);
  assert.equal((await owner(service,purl)).status,200);
  pass('exact individual cutoff rejects old cookie and returns beta-specific noncommercial copy');
  await stop(service);

  const accountCopy=path.join(lab,'codely-beta-accounts-format');
  fs.cpSync(safe,accountCopy,{recursive:true});
  const accountFile=path.join(accountCopy,'accounts.json');
  fs.writeFileSync(accountFile,JSON.stringify({version:99,records:[account(safe,'tester01')]}));
  const invalidAccounts=fs.readFileSync(accountFile);
  try {
    service=await start(accountCopy);
    if(!fs.readFileSync(accountFile).equals(invalidAccounts)){
      const previouslySaved=account(safe,'tester01');
      const afterReset=account(accountCopy,'tester01');
      assert.ok(previouslySaved.avatar===profile && afterReset.avatar!==profile);
      finding('incompatible accounts envelope was replaced during startup and restarted account lost its saved profile photo');
    }
    else pass('incompatible accounts bytes preserved');
  } catch(e) {
    assert.ok(fs.readFileSync(accountFile).equals(invalidAccounts));
    pass('startup refused incompatible accounts without overwrite');
  } finally {await stop(service);}

  const badSessionCopy=path.join(lab,'codely-beta-bad-session');
  fs.cpSync(safe,badSessionCopy,{recursive:true});
  fs.writeFileSync(path.join(badSessionCopy,'beta-sessions.json'),'{"version":99,"sessions":[]}');
  const badSessionBefore=files(badSessionCopy);
  const refused=run(['sh','-c','node tools/beta-start-gate.js && node serve.js'],{env:{CODELY_DATA_DIR:badSessionCopy}});
  assert.equal(refused.status,1);
  assert.match(refused.stderr,/Invalid beta session store/);
  assert.deepEqual(files(badSessionCopy),badSessionBefore);
  pass('actual launch command rejects incompatible session envelope before writes');

  const sessionFile=path.join(safe,'beta-sessions.json');
  const beforeFault=fs.readFileSync(sessionFile);
  service=await start(safe,{},true);
  const exited=once(service.child,'exit');
  try {
    const bad=await owner(service,purl);
    console.log('OBS session-store replacement fault HTTP '+bad.status);
  } catch {
    const [status]=await exited;
    assert.notEqual(status,0);
    finding('session-store replacement fault terminated the process and dropped the authenticated request');
  }
  assert.ok(fs.readFileSync(sessionFile).equals(beforeFault));
  await stop(service);
  service=await start(safe);
  assert.equal((await owner(service,purl)).out.project.revision,3);
  pass('normal same-revision restart after session write fault recovers committed session and project');
  date('2031-01-31T00:00:00Z');
  assert.equal((await owner(service,purl)).status,410);
  await stop(service);
  pass('exact global cutoff ends restored service access');
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(async()=>{
  for(const child of active)await stop({child});
  fs.rmSync(lab,{recursive:true,force:true});
});
