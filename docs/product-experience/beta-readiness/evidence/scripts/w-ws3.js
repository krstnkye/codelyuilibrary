const L=require('./lib.js');const {execSync}=require('child_process');
(async()=>{const o='/home/user/ev/ws';const {b,p,errs,main,ctrls,shot}=await L.start(o);const log=console.log;p.on('dialog',async d=>{log('NATIVE',d.type(),JSON.stringify(d.message()));await d.accept('Client dashboard')});
await p.goto('http://127.0.0.1:8080/#component/dashboard-sidebar-layout');await p.waitForTimeout(2000);
await p.click('button:has-text("Add to project")');await p.waitForTimeout(500);await p.click('[role=menu] >> text=New project');await p.waitForTimeout(1000);
const inp=await p.$('[role=dialog] input:visible, dialog[open] input');if(inp){await inp.fill('Client dashboard');await inp.press('Enter');await p.waitForTimeout(1000);}
for (const s of ['connected-app-card']){await p.goto('http://127.0.0.1:8080/#component/'+s);await p.waitForTimeout(1500);const a=await p.$('button:has-text("Add to project")');if(a){await a.click();await p.waitForTimeout(400);await p.click('[role=menu] >> text=Client dashboard').catch(e=>log('no menu item',s));await p.waitForTimeout(500);}else log('no add btn',s);}
await p.goto('http://127.0.0.1:8080/#projects');await p.waitForTimeout(1200);
await p.click('a:has-text("Client dashboard")');await p.waitForTimeout(1800);log('HASH',await p.evaluate(()=>location.hash));await shot('05-project-detail');await p.screenshot({path:o+'/05b-full.png',fullPage:true});
log('PROJECT',(await main()).slice(0,2000));log('PCTRLS',JSON.stringify(await ctrls()).slice(0,1800));
const ex=await p.$('button:has-text("Export"), button:has-text("Download")');if(ex){const [d]=await Promise.all([p.waitForEvent('download',{timeout:10000}).catch(()=>null),ex.click()]);await p.waitForTimeout(1200);if(d){await d.saveAs(o+'/proj.zip');log(execSync('cd '+o+' && rm -rf pz && mkdir pz && cd pz && unzip -q ../proj.zip && find . -type f | head -40; cat $(find . -iname "readme*"|head -1) | head -40').toString());}else{await shot('06-export');log('export ui',(await main()).slice(0,800));}}
log('ERRS',errs);await b.close();})();
