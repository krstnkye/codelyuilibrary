const L=require('./lib.js');const {execSync}=require('child_process');
(async()=>{const o='/home/user/ev/create';const {b,p,errs,main,ctrls,shot}=await L.start(o);
await p.goto('http://127.0.0.1:8080/#create');await p.waitForTimeout(1500);
await p.click('main button:text-is("Funnels")');await p.waitForTimeout(500);await p.click('main button:visible:has-text("Use this kit") >> nth=0');await p.waitForTimeout(800);
await p.fill('#cr-project-name','Launch test');await p.fill('#cr-business','Acme');await p.fill('#cr-objective','Collect waitlist signups');
await p.click('text=Open editable preview');await p.waitForTimeout(3000);await shot('10-funnel-editor');
await p.click('button:has-text("Professional")');await p.waitForTimeout(800);await shot('11-professional');console.log('PRO CTRLS',JSON.stringify(await ctrls()).slice(0,1500));
await p.click('button:has-text("Export")');await p.waitForTimeout(1500);
const [d]=await Promise.all([p.waitForEvent('download',{timeout:15000}).catch(e=>null),p.click('text=Download compiled package')]);
console.log('download',d?d.suggestedFilename():'none');if(d){await d.saveAs(o+'/pkg.zip');console.log(execSync('cd '+o+' && rm -rf pkg && mkdir pkg && cd pkg && unzip -q ../pkg.zip && find . -type f | head -30 && head -40 DESIGN.md 2>/dev/null; ls').toString());}
await p.click('button:has-text("Create account copy")').catch(()=>{});await p.waitForTimeout(1500);await shot('12-account-copy');console.log('after acct copy', (await p.evaluate(()=>[...document.querySelectorAll('[role=status],.toast,[class*=toast]')].map(e=>e.innerText).join('|'))));
console.log('ERRS',errs);await b.close();})();
