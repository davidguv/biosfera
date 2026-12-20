import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {Universe,createPreset} from '../simulation.js';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:1280,height:900}}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await page.goto(process.env.BIOSFERA_URL||'http://127.0.0.1:5173');await page.waitForFunction(()=>window.biosfera);
 const snap=()=>page.evaluate(()=>window.biosfera.snapshot());
 const preset=async id=>{await page.locator('#presets').click();await page.locator(`[data-preset=${id}]`).click();};
 await preset('encounter');await page.waitForFunction(()=>window.biosfera.performance().physics.completed>3,{},{timeout:20000});
 let u=await snap();assert.equal(u.physics.backend,'wasm-worker');assert.ok(page.workers().length>=1);
 const id=u.bodies.find(b=>b.name==='Viajero').id,initial=u.orbits.find(b=>b.id===id).e;
 await page.waitForFunction(({id,initial})=>{const b=window.biosfera.snapshot().orbits.find(b=>b.id===id);return b&&Math.abs(b.e-initial)>.002;},{id,initial},{timeout:10000});
 // Deliberately pause with a job possibly in flight. Its result must not apply.
 await page.locator('#pause').click();u=await snap();await page.waitForTimeout(300);const paused=await snap();assert.equal(paused.orbitYears,u.orbitYears);assert.equal(paused.age,u.age);
 await page.locator('#pause').click();await page.locator('#save').click();await preset('solar');await page.locator('#load').click();await page.waitForTimeout(250);assert.equal((await snap()).system,'Encuentro gravitatorio');
 await preset('solar');await page.locator('#radius').fill('4');await page.locator('[data-add=planet]').click();await page.waitForTimeout(500);u=await snap();assert.equal(u.bodies.filter(b=>b.isPlanet).length,9);assert.ok(Math.abs(u.mass-u.input)<1e-8);
 // Repeated preset switches must not be overwritten by a previous worker reply.
 await preset('trappist');await preset('alpha');await preset('solar');await page.waitForTimeout(300);assert.equal((await snap()).system,'Sistema Solar');
 // Dense workload: all bodies still feel mutual gravity, but drawing stays separate.
 const dense=new Universe(2);dense.evolve=false;dense.systemName='Prueba de carga · 216';let seed=7;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return(seed>>>0)/4294967296;};
 for(let i=0;i<216;i++)dense.addBody(.005,1+i*.025,{phase:rand()*Math.PI*2,e:.01,inc:rand()*.02,node:0});dense.input=dense.totalMass();
 await page.evaluate(data=>localStorage.setItem('biosfera-v1',JSON.stringify({universe:data,born:true,birth:8,speed:1,visualYears:0})),dense.toJSON());await page.locator('#load').click();
 await page.waitForFunction(()=>window.biosfera.performance().bodies===216,{},{timeout:5000});await page.waitForTimeout(1500);
 const samples=[];for(let i=0;i<12;i++){samples.push(await page.evaluate(()=>window.biosfera.performance()));await page.waitForTimeout(100);}
 assert.ok(samples.every(s=>s.physics.queued<=1));assert.ok(samples.at(-1).physics.completed>samples[0].physics.completed);assert.ok(samples.at(-1).render.frames>samples[0].render.frames);
 const start=performance.now();await page.locator('#physics-profile').selectOption('eco');const inputMs=performance.now()-start;await page.waitForTimeout(250);assert.equal((await snap()).physics.profile,'eco');
 const pauseStart=performance.now();await page.locator('#pause').click();const pauseInputMs=performance.now()-pauseStart;assert.ok(inputMs<2000&&pauseInputMs<2000);
 u=await snap();await page.waitForTimeout(250);assert.equal((await snap()).orbitYears,u.orbitYears);assert.equal(u.bodies.length,216);
 const mean=key=>samples.reduce((n,s)=>n+(s.physics[key]||0),0)/samples.length;
 const frameSamples=samples.at(-1).render.samples.slice().sort((a,b)=>a-b),results={bodies:216,physicsBackend:u.physics.backend,kernelMemoryBytes:u.physics.kernelBytes,gravityMs:mean('gravityMs'),evolutionMs:mean('evolutionMs'),restoreMs:mean('restoreMs'),graphics:samples.at(-1).graphics,completedJobs:samples.at(-1).physics.completed-samples[0].physics.completed,renderFrames:samples.at(-1).render.frames-samples[0].render.frames,observedMaxQueue:Math.max(...samples.map(s=>s.physics.queued)),medianMainFrameMs:frameSamples[Math.floor(frameSamples.length/2)],p95MainFrameMs:frameSamples[Math.floor(frameSamples.length*.95)],meanWorkerComputeMs:samples.reduce((n,s)=>n+s.physics.computeMs,0)/samples.length,inputMs,pauseInputMs};
 writeFileSync('tests/browser-wasm-performance-results.json',JSON.stringify(results,null,2)+'\n');await page.screenshot({path:'tests/performance-v05.png'});
 assert.deepEqual(errors,[]);console.log('PASS async physics: live perturbation, 216 bodies, bounded queue, pause, input edits, presets, persistence and no browser errors.');console.log(JSON.stringify(results));
}finally{await browser.close();}
