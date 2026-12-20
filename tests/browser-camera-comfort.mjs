import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:1440,height:1000}}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const preset=async p=>{await p.locator('#presets').click();await p.locator('[data-preset=solar]').click();};
 await page.goto(process.env.BIOSFERA_URL||'http://127.0.0.1:5173/biosfera/');await page.waitForFunction(()=>window.biosfera);await preset(page);await page.locator('#pause').click();
 const initial=await page.evaluate(()=>window.biosfera.snapshot());assert.equal(await page.locator('#camera-comfort').inputValue(),'cinematic');await page.locator('#camera-comfort').selectOption('slow');await page.locator('#auto-camera').click();
 const samples=await page.evaluate(()=>new Promise(resolve=>{const out=[];function collect(){const s=window.biosfera.snapshot();out.push({position:s.camera,target:s.target,time:s.cinema.elapsed,up:s.cameraUp,fov:s.cameraFov,elevation:s.cinema.elevation});if(s.cinema.elapsed<18)requestAnimationFrame(collect);else resolve(out);}requestAnimationFrame(collect);}));
 let peakPan=0;const forward=s=>{const d=s.target.map((x,j)=>x-s.position[j]),n=Math.hypot(...d);return d.map(x=>x/n);};
 for(let i=1;i<samples.length;i++){const a=samples[i-1],b=samples[i],dt=b.time-a.time;if(dt<=0)continue;const A=forward(a),B=forward(b),degrees=Math.acos(Math.max(-1,Math.min(1,A.reduce((s,v,j)=>s+v*B[j],0))))*180/Math.PI;peakPan=Math.max(peakPan,degrees/dt);}
 assert.ok(peakPan<=.92,`actual camera turn ${peakPan} deg/s`);assert.ok(samples.every(s=>s.fov===42));assert.ok(samples.every(s=>s.up.join(',')==='0,1,0'));assert.ok(Math.abs(samples.at(-1).position[1]-initial.camera[1])>.1);
 await page.screenshot({path:'tests/auto-comfort-desktop.png'});
 await page.locator('#camera-comfort').selectOption('fixed');const frozen=await page.evaluate(()=>window.biosfera.snapshot());await page.waitForTimeout(500);assert.deepEqual((await page.evaluate(()=>window.biosfera.snapshot())).camera,frozen.camera);
 await page.locator('#camera-comfort').selectOption('slow');await page.waitForTimeout(300);const resumed=await page.evaluate(()=>window.biosfera.snapshot());assert.ok(Math.hypot(...resumed.camera.map((v,i)=>v-frozen.camera[i]))<.02);
 assert.equal(resumed.orbitYears,initial.orbitYears);assert.equal(resumed.orbitRate,initial.orbitRate);
 await page.locator('#help').click();const modal=await page.evaluate(()=>window.biosfera.snapshot());await page.waitForTimeout(300);assert.equal((await page.evaluate(()=>window.biosfera.snapshot())).cinema.elapsed,modal.cinema.elapsed);await page.locator('#understood').click();await page.keyboard.press('Escape');assert.equal((await page.evaluate(()=>window.biosfera.snapshot())).cinema.enabled,false);
 await page.setViewportSize({width:390,height:844});await page.locator('#camera-comfort').scrollIntoViewIfNeeded();await page.locator('#camera-comfort').selectOption('fixed');await page.locator('#auto-camera').scrollIntoViewIfNeeded();await page.locator('#auto-camera').click();assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);await page.screenshot({path:'tests/auto-comfort-mobile.png'});await page.locator('#stop-auto').click();
 await page.reload();await page.waitForFunction(()=>window.biosfera);assert.equal(await page.locator('#camera-comfort').inputValue(),'fixed');assert.deepEqual(errors,[]);await page.close();
 const context=await browser.newContext({reducedMotion:'reduce'}),offline=await context.newPage();await offline.goto('file://'+process.cwd()+'/JUGAR.html');await offline.waitForFunction(()=>window.biosfera);await preset(offline);assert.equal(await offline.locator('#camera-comfort').inputValue(),'fixed');await offline.locator('#auto-camera').click();const A=await offline.evaluate(()=>window.biosfera.snapshot());await offline.waitForTimeout(400);const B=await offline.evaluate(()=>window.biosfera.snapshot());assert.deepEqual(A.camera,B.camera);await context.close();
 const report={samples:samples.length,actualPeakPanDegreesPerSecond:peakPan,verticalMotionObserved:true,fixedViewExact:true,slowResume:true,fovStable:true,worldUpStable:true,physicsUnchanged:true,dialogPause:true,manualExit:true,mobile:true,preferencePersists:true,reducedMotionDefaultsToFixed:true,standalone:true,errors:0};writeFileSync('tests/browser-camera-comfort-results.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));
}finally{await browser.close();}
