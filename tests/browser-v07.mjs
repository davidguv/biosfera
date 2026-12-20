import {chromium} from '@playwright/test';import assert from 'node:assert/strict';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:1440,height:1000}}),errors=[],sockets=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});page.on('websocket',s=>sockets.push(s.url()));
 await page.goto(process.env.BIOSFERA_URL||'http://127.0.0.1:5173');await page.waitForFunction(()=>window.biosfera);
 const snap=()=>page.evaluate(()=>window.biosfera.snapshot());
 await page.locator('#presets').click();await page.locator('[data-preset=gallery]').click();await page.locator('#pause').click();
 await page.waitForFunction(()=>window.biosfera.performance().textures.completed>=8,{},{timeout:20000});
 for(const name of (process.env.BIOSFERA_SMOKE?['Continental']:['Continental','Hielo fracturado','Gigante tormentoso'])){
  await page.locator('#body-search').fill(name);await page.locator('#body-list [data-body]').first().click();await page.locator('[data-inspect=follow]').click();
  await page.waitForFunction(()=>{const t=window.biosfera.snapshot().selectedTexture;return t?.source==='Generador procedural WASM'&&t.width>=(t.family==='Continental'?4096:2048)&&!t.error;},{},{timeout:90000});await page.waitForTimeout(1200);let u=await snap();assert.ok(u.selectedTexture.round);assert.ok(u.selectedTexture.segments>=96);await page.screenshot({path:'tests/generated-'+name.split(' ')[0]+'.png'});
  if(name==='Continental'){
   const seed=u.selectedTexture.seed,key=u.selectedTexture.key,body=u.bodies.find(b=>b.id===u.selected),mass=u.mass;
   await page.locator('[data-inspect=regenerate]').click();await page.waitForFunction(key=>{const t=window.biosfera.snapshot().selectedTexture;return t&&t.key!==key&&t.width>=1024;},key,{timeout:60000});u=await snap();assert.notEqual(u.selectedTexture.seed,seed);assert.equal(u.mass,mass);const b=u.bodies.find(b=>b.id===u.selected);assert.deepEqual(b.motion,body.motion);
   // Stop follow, then manually zoom: geometry must stay smooth without follow mode.
   await page.locator('#stop-follow').click();await page.mouse.move(800,500);await page.mouse.wheel(0,-450);await page.waitForTimeout(800);u=await snap();assert.equal(u.following,null);assert.ok(u.selectedTexture.segments>=96);await page.screenshot({path:'tests/manual-round-v07.png'});
  }else await page.locator('#stop-follow').click();
 }
 await page.locator('#save').click();const saved=await snap();await page.locator('#presets').click();await page.locator('[data-preset=solar]').click();await page.locator('#load').click();await page.waitForTimeout(300);const restored=await snap();assert.deepEqual(restored.bodies.map(b=>b.appearanceSeed),saved.bodies.map(b=>b.appearanceSeed));
 assert.equal(sockets.length,0);assert.deepEqual(errors,[]);console.log(`PASS procedural textures (${process.env.BIOSFERA_SMOKE?'1 family smoke':'3 families'}): WASM generation, persistent seeds, regeneration preserves mass/motion, manual zoom spherical, no HMR/errors.`);
}finally{await browser.close();}
