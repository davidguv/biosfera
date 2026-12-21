import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:1280,height:900}}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',m=>{if(m.type()==='error'||/WebGL.*(?:INVALID|too many errors)/i.test(m.text()))errors.push(m.text());});
 await page.addInitScript(()=>{
  window.testUploads={calls:0,errors:[]};
  const original=WebGL2RenderingContext.prototype.texSubImage2D;
  WebGL2RenderingContext.prototype.texSubImage2D=function(...args){
   const result=original.apply(this,args);window.testUploads.calls++;const code=this.getError();if(code!==this.NO_ERROR)window.testUploads.errors.push(code);return result;
  };
 });
 await page.goto(process.env.BIOSFERA_URL||'http://127.0.0.1:5173/biosfera/');
 await page.waitForFunction(()=>window.biosfera);
 assert.equal(await page.evaluate(()=>window.biosfera.snapshot().expandedContacts),true);
 assert.equal(await page.locator('#expanded-contacts').getAttribute('aria-pressed'),'true');
 await page.locator('#expanded-contacts').click();
 assert.equal(await page.evaluate(()=>window.biosfera.snapshot().expandedContacts),false);
 await page.locator('#expanded-contacts').click();
 await page.locator('#presets').click();await page.locator('[data-preset=collision]').click();
 await page.waitForFunction(()=>window.biosfera.snapshot().impactEffects.oldestVisible>.3,null,{timeout:45000});
 await page.evaluate(()=>document.getElementById('pause').click());
 const s=await page.evaluate(()=>window.biosfera.snapshot());
 assert.equal(s.expandedContacts,true);assert.match(await page.locator('#encounter-status').textContent(),/CONTACTOS AMPLIADOS/);assert.ok(s.contacts>0);assert.ok(s.impactEffects.active>0);assert.ok(s.impactEffects.particles>=320);assert.equal(s.physics.backend,'wasm-worker');
 await page.screenshot({path:'tests/impacts-particles.png'});
 // Exercise multiple procedural placeholder textures and impacts in the overview.
 await page.locator('#presets').click();await page.locator('[data-preset=nursery]').click();
 await page.locator('#orbital-speed').selectOption('1');await page.locator('#speed').fill('3');
 await page.waitForFunction(()=>window.biosfera.snapshot().impactEffects.oldestVisible>.3,null,{timeout:45000});
 await page.evaluate(()=>document.getElementById('pause').click());
 await page.screenshot({path:'tests/impacts-overview.png'});
 const uploads=await page.evaluate(()=>window.testUploads);assert.ok(uploads.calls>0);assert.deepEqual(uploads.errors,[]);
 await page.setViewportSize({width:390,height:844});
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 assert.deepEqual(errors,[]);
 console.log(JSON.stringify({expandedDefault:true,toggle:true,contacts:s.contacts,impacts:s.effectCount,particles:s.impactEffects.particles,wasm:true,mobile:true,uploads,errors}));
}finally{await browser.close();}
