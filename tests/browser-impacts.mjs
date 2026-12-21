import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:1280,height:900}}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(process.env.BIOSFERA_URL||'http://127.0.0.1:5173/biosfera/');
 await page.waitForFunction(()=>window.biosfera);
 assert.equal(await page.evaluate(()=>window.biosfera.snapshot().expandedContacts),true);
 assert.equal(await page.locator('#expanded-contacts').getAttribute('aria-pressed'),'true');
 await page.locator('#expanded-contacts').click();
 assert.equal(await page.evaluate(()=>window.biosfera.snapshot().expandedContacts),false);
 await page.locator('#expanded-contacts').click();
 await page.locator('#presets').click();await page.locator('[data-preset=collision]').click();
 await page.waitForFunction(()=>window.biosfera.snapshot().effectCount>0,null,{timeout:45000});
 await page.evaluate(()=>document.getElementById('pause').click());
 const s=await page.evaluate(()=>window.biosfera.snapshot());
 assert.equal(s.expandedContacts,true);assert.match(await page.locator('#encounter-status').textContent(),/CONTACTOS AMPLIADOS/);assert.ok(s.contacts>0);assert.ok(s.impactEffects.active>0);assert.ok(s.impactEffects.particles>=320);assert.equal(s.physics.backend,'wasm-worker');
 await page.screenshot({path:'tests/impacts-particles.png'});
 await page.setViewportSize({width:390,height:844});
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 assert.deepEqual(errors,[]);
 console.log(JSON.stringify({expandedDefault:true,toggle:true,contacts:s.contacts,impacts:s.effectCount,particles:s.impactEffects.particles,wasm:true,mobile:true,errors}));
}finally{await browser.close();}
