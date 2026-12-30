'use strict';
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const root=process.cwd();
const SHA='9c5a25bbd8643b21f017707802c4087f1ddf99f0';
assert.equal(execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),SHA);
const { chromium }=require(root+'/node_modules/playwright');
const { buildDoc, SANDBOX }=require(root+'/core/sandbox');
const { source }=require(root+'/data/component-registry.json').components.find(c=>c.id==='delivery-radius-selector');
const { doc }=buildDoc({html:source.html,css:source.css,js:source.javascript});
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
  console.log('OBS browser '+browser.version());
  try {
    for(const reducedMotion of ['no-preference','reduce']){
      for(const width of [320,390]){
        const page=await browser.newPage({reducedMotion,viewport:{width,height:760}});
        await page.route('**/*',route=>route.request().url()==='http://127.0.0.1/'
          ?route.fulfill({contentType:'text/html',body:`<iframe sandbox="${SANDBOX}" style="border:0;width:calc(100vw - 20px);height:710px"></iframe>`})
          :route.abort());
        await page.goto('http://127.0.0.1/');
        const iframe=page.locator('iframe');
        await iframe.evaluate((element,html)=>new Promise(resolve=>{element.onload=resolve;element.srcdoc=html;}),doc);
        const frame=iframe.contentFrame();
        const slider=frame.getByRole('slider',{name:/Delivery radius/});
        await slider.focus();
        assert.equal(await slider.inputValue(),'5');
        const snapshot=()=>frame.locator('.cle-radius').evaluate(root=>{
          const map=root.querySelector('.map'), circle=map.querySelector('.c'), range=root.querySelector('input');
          const bbox=map.getBoundingClientRect();
          const rendered=parseFloat(getComputedStyle(circle).width)/2;
          const natural=Number(range.value)/15*.65*bbox.width;
          const dots=[...map.querySelectorAll('i')];
          const classify=radius=>dots.map(dot=>{
            const r=dot.getBoundingClientRect();
            return Math.hypot(r.left+r.width/2-(bbox.left+bbox.width/2),r.top+r.height/2-(bbox.top+bbox.height/2))<=radius;
          });
          return {
            value:Number(range.value), text:root.querySelector('.v').innerText, status:root.querySelector('[role=status]').innerText,
            count:Number(root.querySelector('.n').innerText), active:dots.map(dot=>dot.classList.contains('in')),
            expected:classify(natural), renderedCoverage:classify(rendered), rendered, natural,
            motion:getComputedStyle(circle).transitionDuration,
            runningWidths:circle.getAnimations().filter(a=>a.transitionProperty==='width').length,
            focus:document.activeElement===range, overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth
          };
        });
        for(const [key,value] of [['Home',1],['ArrowRight',2],['ArrowRight',3],['End',15],['ArrowLeft',14],['Home',1]]){
          await slider.press(key);
          const observed=await snapshot();
          assert.equal(observed.value,value);
          assert.equal(observed.text,value+' km');
          assert.equal(observed.status,`${observed.expected.filter(Boolean).length} neighbourhoods covered · Delivery fee $${((150+value*40)/100).toFixed(2)}`);
          assert.deepEqual(observed.active,observed.expected);
          assert.equal(observed.count,observed.expected.filter(Boolean).length);
          assert.ok(observed.focus&&!observed.overflow);
          if(reducedMotion==='reduce'){
            assert.equal(observed.motion,'0s');
            assert.equal(observed.runningWidths,0);
            assert.ok(Math.abs(observed.rendered-observed.natural)<.1);
            assert.deepEqual(observed.renderedCoverage,observed.active);
          } else {
            assert.equal(observed.motion,'0.2s');
            await frame.locator('.map .c').evaluate(el=>Promise.allSettled(el.getAnimations().map(a=>a.finished)));
          }
          console.log('PASS '+JSON.stringify({reducedMotion,width,key,value,coverage:observed.count,status:observed.status,circleWidth:2*observed.rendered,widthDuration:observed.motion}));
        }
        await page.close();
      }
    }
  } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
