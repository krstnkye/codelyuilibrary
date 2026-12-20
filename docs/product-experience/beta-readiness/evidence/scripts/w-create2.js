const L=require('./lib.js');
(async()=>{const o='/home/user/ev/create';const {b,p,errs,main,ctrls,shot}=await L.start(o);
await p.goto('http://127.0.0.1:8080/#create');await p.waitForTimeout(1500);
await p.click('text=Use this kit');await p.waitForTimeout(800);
await p.fill('#cr-project-name','Acme Analytics site');await p.fill('#cr-business','Acme');await p.fill('#cr-objective','Get demo bookings');
const t0=Date.now();await p.click('text=Open editable preview');await p.waitForTimeout(3000);
console.log('HASH',await p.evaluate(()=>location.hash),'ms',Date.now()-t0);await shot('02-editor');await p.screenshot({path:o+'/02-editor-full.png',fullPage:true});
console.log((await main()).slice(0,3000));console.log('CTRLS',JSON.stringify(await ctrls()));
// try export
const ex=await p.$('button:has-text("Export"), button:has-text("Download"), a:has-text("Download")');console.log('export btn',ex?await ex.innerText():null);
if(ex){const [d]=await Promise.all([p.waitForEvent('download',{timeout:8000}).catch(()=>null),ex.click()]);await p.waitForTimeout(1500);console.log('download',d?d.suggestedFilename():'none');if(d)await d.saveAs(o+'/'+d.suggestedFilename());await shot('03-after-export');console.log((await main()).slice(0,800));}
console.log('ERRS',errs);await b.close();})();
