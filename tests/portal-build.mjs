import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:1440,height:1000}}),errors=[],sockets=[],requests=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});page.on('websocket',s=>sockets.push(s.url()));page.on('request',r=>requests.push(r.url()));
 // Reproduce a proxy that drops query strings: production must not depend on them.
 await page.route('http://127.0.0.1:5173/**',async route=>{const url=new URL(route.request().url());url.search='';await route.continue({url:url.href});});
 const response=await page.goto(process.env.BIOSFERA_URL||'http://127.0.0.1:5173/');const html=await response.text();assert.ok(!html.includes('/@vite/client'));assert.ok(!html.includes('src="/main.js"'));
 await page.waitForFunction(()=>window.biosfera,{},{timeout:20000});assert.equal(await page.evaluate(()=>getComputedStyle(document.documentElement).backgroundColor),'rgb(8, 14, 26)');
 assert.ok(await page.locator('#scene canvas').isVisible());assert.ok(await page.locator('#presets').isVisible());
 await page.locator('#presets').click();await page.locator('[data-preset=solar]').click();await page.locator('#body-search').fill('Tierra');await page.locator('#body-list [data-body]').click();await page.locator('[data-inspect=follow]').click();
 await page.waitForFunction(()=>window.biosfera.snapshot().selectedTexture?.width===4096,{},{timeout:90000});await page.waitForTimeout(1000);
 const state=await page.evaluate(()=>window.biosfera.snapshot());assert.equal(state.bodies.length,8);assert.ok(state.orbitYears>0);assert.ok(page.workers().length>=1);assert.equal(state.physics.backend,'wasm-worker');
 const mass=state.mass,moons=state.moons.length,jobs=state.physics.completed;await page.locator('[data-inspect=moon]').click();await page.waitForFunction(j=>window.biosfera.performance().physics.completed>j+2,jobs,{timeout:10000});const updated=await page.evaluate(()=>window.biosfera.snapshot());assert.equal(updated.moons.length,moons+1);assert.ok(Math.abs(updated.mass-mass)<1e-8);
 assert.equal(sockets.length,0);assert.ok(!requests.some(url=>url.includes('?worker')||url.includes('/@vite/')));assert.deepEqual(errors,[]);
 await page.screenshot({path:'tests/portal-production.png'});console.log('PASS portal production: query stripping tolerated, WebGL scene/CSS/4K worker/gravity loaded, no HMR or WebSocket, no browser errors.');
}finally{await browser.close();}
