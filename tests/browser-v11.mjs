import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--enable-unsafe-swiftshader']});
const result={};
try{
 const page=await browser.newPage({viewport:{width:1440,height:1000}}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await page.goto(process.env.BIOSFERA_URL||'http://127.0.0.1:5173/biosfera/');await page.waitForFunction(()=>window.biosfera);
 const snapshot=()=>page.evaluate(()=>window.biosfera.snapshot());
 // Keep these encounter regressions in physical-contact mode despite the new demo default.
 assert.equal((await snapshot()).expandedContacts,true);await page.locator('#expanded-contacts').click();
 const preset=async id=>{await page.locator('#presets').click();await page.locator(`[data-preset=${id}]`).click();};
 await preset('slingshot');let s=await snapshot(),traveller=s.bodies.find(b=>b.name==='Viajero');assert.ok(s.orbits.find(b=>b.id===traveller.id).bound);
 await page.waitForFunction(id=>window.biosfera.snapshot().orbits.find(b=>b.id===id)?.bound===false,traveller.id,{timeout:45000});s=await snapshot();assert.equal(s.expandedContacts,false);assert.equal(s.bodies.length,2);assert.ok(Math.abs(s.mass-s.input)<1e-8);assert.equal(s.physics.backend,'wasm-worker');
 await page.screenshot({path:'tests/slingshot-v11.png'});result.slingshot={boundInitially:true,boundFinally:false,physicalClock:s.orbitYears};
 await preset('moonflyby');s=await snapshot();const moon=s.moons[0];assert.ok(moon.motion);
 await page.waitForFunction(id=>window.biosfera.snapshot().bodies.some(b=>b.id===id&&b.formerMoon),moon.id,{timeout:45000});s=await snapshot();assert.ok(Math.abs(s.mass-s.input)<1e-8);assert.equal(s.moons.length,0);assert.ok(s.bodies.find(b=>b.id===moon.id).motion);await page.screenshot({path:'tests/moon-flyby-v11.png'});result.satellite='released with mass/state preserved';
 await preset('collision');await page.waitForFunction(()=>window.biosfera.snapshot().contacts>0,{},{timeout:45000});s=await snapshot();assert.equal(s.bodies.length,1);assert.equal(s.expandedContacts,false);assert.ok(s.effectCount>0);await page.screenshot({path:'tests/contact-v11.png'});result.collision='physical merger and visible effect';
 await preset('solar');s=await snapshot();const initialRate=s.orbitRate;await page.locator('#auto-camera').click();
 await page.waitForFunction(()=>window.biosfera.snapshot().cinema.elapsed>.2);const first=await snapshot();
 const samples=await page.evaluate(()=>new Promise(resolve=>{const out=[];let frames=0;function frame(){const s=window.biosfera.snapshot();out.push({position:s.camera,target:s.target,time:s.cinema.elapsed});if(++frames<100)requestAnimationFrame(frame);else resolve(out);}requestAnimationFrame(frame);}));
 assert.ok(samples.every(s=>[...s.position,...s.target].every(Number.isFinite)));const last=samples.at(-1);assert.ok(Math.hypot(...last.position.map((v,i)=>v-first.camera[i]))>.01);assert.ok(Math.max(...samples.slice(1).map((s,i)=>Math.hypot(...s.position.map((v,j)=>v-samples[i].position[j]))))<5);
 assert.equal((await snapshot()).orbitRate,initialRate);await page.screenshot({path:'tests/auto-desktop-v11.png'});
 await page.locator('#help').click();const modal=await snapshot();await page.waitForTimeout(300);assert.equal((await snapshot()).cinema.elapsed,modal.cinema.elapsed);await page.locator('#understood').click();
 await page.keyboard.press('Escape');assert.equal((await snapshot()).cinema.enabled,false);assert.equal(await page.locator('#auto-camera').getAttribute('aria-pressed'),'false');
 await page.locator('#auto-camera').click();await page.mouse.move(760,550);await page.mouse.down();await page.mouse.move(790,565,{steps:5});await page.mouse.up();assert.equal((await snapshot()).cinema.enabled,false);
 await page.setViewportSize({width:390,height:844});await page.locator('#auto-camera').scrollIntoViewIfNeeded();await page.locator('#auto-camera').click();assert.equal((await snapshot()).cinema.enabled,true);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);await page.screenshot({path:'tests/auto-mobile-v11.png'});await page.locator('#stop-auto').click();
 result.auto={continuousSamples:samples.length,clockUnchanged:true,dialogPause:true,escape:true,manualGesture:true,mobile:true};assert.deepEqual(errors,[]);await page.close();
 const offline=await browser.newPage({viewport:{width:1280,height:900}}),offlineErrors=[];offline.on('pageerror',e=>offlineErrors.push(e.message));await offline.goto('file://'+process.cwd()+'/JUGAR.html');await offline.waitForFunction(()=>window.biosfera);await offline.locator('#presets').click();await offline.locator('[data-preset=solar]').click();await offline.locator('#auto-camera').click();await offline.waitForFunction(()=>window.biosfera.snapshot().cinema.elapsed>.2);assert.equal((await offline.evaluate(()=>window.biosfera.snapshot())).cinema.enabled,true);await offline.keyboard.press('Escape');assert.deepEqual(offlineErrors,[]);result.standalone=true;await offline.close();
 writeFileSync('tests/browser-v11-results.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));
}finally{await browser.close();}
