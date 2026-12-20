import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
import {Universe,lifetime} from '../simulation.js';
import {ensureMotion} from '../gravity.js';
const base=process.env.BIOSFERA_URL||'http://127.0.0.1:5173/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:1440,height:1000}}),errors=[],sockets=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});page.on('websocket',s=>sockets.push(s.url()));
 if(base.startsWith('http'))await page.route(base+'**',async route=>{const url=new URL(route.request().url());url.search='';await route.continue({url:url.href});});
 await page.goto(base);await page.waitForFunction(()=>window.biosfera);
 const snap=()=>page.evaluate(()=>window.biosfera.snapshot());
 const preset=async id=>{await page.locator('#presets').click();await page.locator(`[data-preset=${id}]`).click();};
 await preset('massloss');await page.locator('#pause').click();let initial=await snap();assert.equal(initial.evolve,true);assert.ok(initial.star.mass>.99);const id=initial.bodies[0].id,a=initial.orbits.find(o=>o.id===id).a;
 await page.locator('.stellar-details summary').click();assert.ok(await page.locator('#star-wind').isVisible());assert.match(await page.locator('#star-mass').textContent(),/M☉/);
 await page.locator('#speed').fill('4');await page.locator('#pause').click();
 await page.waitForFunction(()=>window.biosfera.snapshot().star.name==='Enana blanca',{},{timeout:45000});
 await page.locator('#pause').click();const after=await snap(),orbit=after.orbits.find(o=>o.id===id);assert.ok(after.star.mass<.51&&after.star.mass>.50);assert.ok(orbit.a/a>1.97&&orbit.a/a<2.01);assert.ok(Math.abs(orbit.e-.12)<.002);assert.ok(after.physics.completed>initial.physics.completed);await page.screenshot({path:'tests/stellar-remnant-v08.png'});
 assert.ok(Math.abs(await page.evaluate(()=>window.biosfera.physicalDiagnostics().massBalanceError))<1e-10);
 await page.locator('#save').click();await preset('solar');await page.locator('#load').click();assert.equal((await snap()).star.name,'Enana blanca');
 await page.locator('#evolution').click();if((await snap()).paused)await page.locator('#pause').click();const fixed=await snap();await page.waitForTimeout(500);const observed=await snap();assert.equal(observed.age,fixed.age);assert.ok(observed.orbitYears>fixed.orbitYears);
 // Reproduce fast stellar mass ejection through the real worker and save loader.
 const sn=new Universe(4);sn.age=lifetime(8)*1.1-.000001;sn.evolve=true;sn.systemName='Prueba supernova';sn.addBody(1,100,{e:0,phase:0,inc:0,node:0});sn.input=sn.totalMass();ensureMotion(sn);
 await page.evaluate(data=>localStorage.setItem('biosfera-v1',JSON.stringify({universe:data,born:true,birth:8,speed:1,visualYears:0})),sn.toJSON());await page.locator('#load').click();
 await page.waitForFunction(()=>window.biosfera.snapshot().star.name==='Estrella de neutrones',{},{timeout:15000});const ns=await snap();assert.equal(ns.star.mass,1.4);assert.equal(ns.orbits[0].bound,false);
 await preset('alpha');await page.waitForFunction(()=>window.biosfera.snapshot().companions.every(c=>c.motion));assert.ok((await snap()).companions.length===2);assert.match(await page.locator('#body-list').textContent(),/gravedad activa/);
 assert.ok(await page.locator('#scene canvas').isVisible());assert.equal(sockets.length,0);assert.deepEqual(errors,[]);
 await page.screenshot({path:'tests/physics-v08.png'});
 console.log(JSON.stringify({pass:true,mode:base.startsWith('file')?'file':'HTTP query-stripped',whiteDwarfMass:after.star.mass,orbitalExpansion:orbit.a/a,eccentricity:orbit.e,supernovaUnbound:!ns.orbits[0].bound,worker:after.physics.backend,errors,sockets}));
}finally{await browser.close();}
