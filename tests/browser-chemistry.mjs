import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--enable-unsafe-swiftshader']});
const results=[];
try{
 for(const url of [process.env.BIOSFERA_URL||'http://127.0.0.1:5173/','file://'+process.cwd()+'/JUGAR.html']){
  const page=await browser.newPage({viewport:{width:1440,height:1000}}),errors=[],sockets=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});page.on('websocket',s=>sockets.push(s.url()));
  if(url.startsWith('http'))await page.route('http://127.0.0.1:5173/**',async route=>{const u=new URL(route.request().url());u.search='';await route.continue({url:u.href});});
  await page.goto(url);await page.waitForFunction(()=>window.biosfera,{},{timeout:20000});
  assert.equal(await page.locator('#periodic-elements button').count(),118);assert.equal(await page.locator('#periodic-elements button[aria-pressed]').count(),118);
  assert.equal(await page.evaluate(()=>getComputedStyle(document.documentElement).backgroundColor),'rgb(8, 14, 26)');assert.ok(await page.locator('#scene canvas').isVisible());
  await page.locator('#presets').click();await page.locator('[data-preset=solar]').click();await page.locator('#pause').click();
  assert.ok((await page.locator('#habitable-candidates button').first().textContent()).includes('Tierra'));
  await page.locator('#habitable-candidates button').first().click();assert.ok((await page.locator('#inspection-data').textContent()).includes('no probabilidad'));
  await page.locator('#composition-preset').selectOption('metal');await page.locator('#radius').fill('2.5');await page.locator('#amount').fill('1');
  const count=await page.evaluate(()=>window.biosfera.snapshot().bodies.length);
  await page.locator('[data-percent=Fe]').fill('90');await page.locator('[data-add=asteroids]').click();assert.equal(await page.evaluate(()=>window.biosfera.snapshot().bodies.length),count);
  await page.locator('#composition-normalize').click();await page.locator('[data-add=asteroids]').click();
  let s=await page.evaluate(()=>window.biosfera.snapshot());assert.equal(s.bodies.length,count+24);assert.ok(s.bodies.at(-1).composition.Fe>85);assert.ok(Math.abs(Object.values(s.bodies.at(-1).composition).reduce((a,b)=>a+b)-100)<1e-8);
  await page.locator('#composition-preset').selectOption('metal');for(const symbol of ['Fe','Ni','S'])await page.locator(`[data-remove=${symbol}]`).click();await page.locator('[data-element=C]').click();await page.locator('[data-percent=C]').fill('100');
  await page.locator('#radius').fill('1');await page.locator('[data-add=planet]').click();s=await page.evaluate(()=>window.biosfera.snapshot());const p=s.bodies.at(-1);assert.deepEqual(p.composition,{C:100});
  await page.locator('#body-search').fill(p.name);await page.locator(`#body-list [data-body="${p.id}"]`).click();assert.ok((await page.locator('#inspection-data').textContent()).includes('100.00%'));
  await page.locator('[data-inspect=follow]').click();await page.waitForFunction(()=>window.biosfera.snapshot().selectedTexture?.width>=512,{},{timeout:60000});
  assert.equal((await page.evaluate(()=>window.biosfera.snapshot())).selectedTexture.family,'Carbonáceo');
  await page.locator('#save').click();await page.locator('#load').click();s=await page.evaluate(()=>window.biosfera.snapshot());assert.deepEqual(s.bodies.find(b=>b.id===p.id).composition,{C:100});
  await page.locator('#pause').click();await page.waitForFunction(()=>window.biosfera.performance().physics.completed>1,{},{timeout:20000});assert.ok(page.workers().length>=1);assert.equal((await page.evaluate(()=>window.biosfera.performance())).physics.backend,'wasm-worker');
  if(url.startsWith('http')){await page.screenshot({path:'tests/chemistry-desktop.png'});await page.setViewportSize({width:390,height:844});await page.locator('#matter-toggle').click();await page.screenshot({path:'tests/chemistry-mobile.png'});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);}
  assert.equal(sockets.length,0);assert.deepEqual(errors,[]);results.push({mode:url.startsWith('http')?'production HTTP with query stripping':'standalone file://',elements:118,controls:'validated',proceduralWorker:'Carbonáceo >=512px',physicsWorker:'wasm-worker',saveLoad:'chemistry preserved',errors:0});await page.close();
 }
 console.log(JSON.stringify(results,null,2));
}finally{await browser.close();}
