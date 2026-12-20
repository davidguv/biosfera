import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:1440,height:1000}}),errors=[];
page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
await page.goto(process.env.BIOSFERA_URL||'http://127.0.0.1:5173');await page.waitForFunction(()=>window.biosfera);
const snap=()=>page.evaluate(()=>window.biosfera.snapshot());
async function preset(id){await page.locator('#presets').click();await page.locator(`[data-preset=${id}]`).click();await page.waitForTimeout(150);}
async function follow(name){await page.locator('#body-search').fill(name);await page.locator('#body-list [data-body]').first().click();await page.locator('[data-inspect=follow]').click();await page.waitForFunction(()=>window.biosfera.snapshot().selectedTexture?.width>=2000,{},{timeout:90000});await page.waitForTimeout(1300);}
await preset('solar');await follow('Tierra');let u=await snap();assert.equal(u.selectedTexture.width,4096);assert.ok(u.selectedTexture.relief>=2048);assert.ok(u.selectedTexture.clouds);await page.screenshot({path:'tests/earth-hd-v04.png'});
await page.locator('#stop-follow').click();await follow('Luna');await page.screenshot({path:'tests/moon-hd-v04.png'});
await page.locator('#stop-follow').click();await follow('Júpiter');await page.screenshot({path:'tests/jupiter-hd-v04.png'});
await page.locator('#stop-follow').click();await follow('Saturno');await page.screenshot({path:'tests/saturn-hd-v04.png'});
await page.locator('#stop-follow').click();await page.locator('#body-search').fill('');await preset('encounter');await page.locator('#orbital-speed').selectOption('0.15');
u=await snap();const id=u.bodies.find(b=>b.name==='Viajero').id,initial=u.orbits.find(b=>b.id===id).e;
await page.waitForFunction(({id,initial})=>{const s=window.biosfera.snapshot(),b=s.orbits.find(b=>b.id===id);return b&&Math.abs(b.e-initial)>.002;},{id,initial},{timeout:20000});
u=await snap();assert.equal(u.gravity,'velocity-verlet');assert.ok(u.orbitYears>0);await page.screenshot({path:'tests/gravity-v04.png'});
await page.locator('#pause').click();u=await snap();await page.waitForTimeout(300);assert.equal((await snap()).orbitYears,u.orbitYears);
await page.setViewportSize({width:390,height:844});await page.waitForTimeout(300);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);await page.screenshot({path:'tests/mobile-v04.png'});
assert.deepEqual(errors,[]);console.log('PASS 0.4: 4K colour/2K relief, independent clouds, moon/gas/rings rendering, live gravitational deflection, pause, mobile and no browser errors.');await browser.close();
