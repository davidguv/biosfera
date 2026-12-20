import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
import {Universe} from '../simulation.js';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:1440,height:1000}}),errors=[],sockets=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});page.on('websocket',s=>sockets.push(s.url()));
 await page.route('http://127.0.0.1:5173/**',async route=>{const url=new URL(route.request().url());url.search='';await route.continue({url:url.href});});
 await page.goto(process.env.BIOSFERA_URL||'http://127.0.0.1:5173/');await page.waitForFunction(()=>window.biosfera);
 const snap=()=>page.evaluate(()=>window.biosfera.snapshot());
 const preset=async id=>{await page.locator('#presets').click();await page.locator(`[data-preset=${id}]`).click();};
 async function follow(name,key,width){await page.locator('#body-search').fill(name);await page.locator('#body-list [data-body]').first().click();await page.locator('[data-inspect=follow]').click();await page.waitForFunction(({key,width})=>{const t=window.biosfera.snapshot().selectedTexture;return t?.key===key&&t.width===width&&!t.error;},{key,width},{timeout:20000});await page.waitForTimeout(1000);}
 await preset('solar');await follow('Tierra','earth',4096);await page.screenshot({path:'tests/earth-library-v06.png'});await page.locator('#stop-follow').click();
 await follow('Luna','moon',4096);await page.screenshot({path:'tests/moon-library-v06.png'});await page.locator('#stop-follow').click();
 await follow('Júpiter','jupiter',2048);await page.screenshot({path:'tests/jupiter-library-v06.png'});await page.locator('#stop-follow').click();
 // Massive blue star with close but physically safe orbits (previously inside its visible mesh).
 const u=new Universe(5);u.age=3;u.evolve=false;u.systemName='Fotosfera y órbitas cercanas';
 for(let i=0;i<16;i++)u.addBody(1,.065+i*.065,{name:'Mundo '+i,isPlanet:true,e:.04,inc:.03,phase:i*.7,node:0});u.input=u.totalMass();
 const inside=u.addBody(.1,2,{name:'Impacto estelar',motion:{x:.001,y:0,z:0,vx:0,vy:0,vz:0}});u.input=u.totalMass();
 await page.evaluate(data=>localStorage.setItem('biosfera-v1',JSON.stringify({universe:data,born:true,birth:8,speed:1,visualYears:0})),u.toJSON());await page.locator('#body-search').fill('');await page.locator('#load').click();
 await page.waitForFunction(()=>!window.biosfera.snapshot().bodies.some(b=>b.name==='Impacto estelar'),{},{timeout:10000});await page.waitForTimeout(800);
 for(let sample=0;sample<6;sample++){
  const state=await snap(),R=state.starLayout.visualRadius;
  for(const p of state.layout)if(p.position&&p.visible)assert.ok(Math.hypot(...p.position)-p.radius>=R-1e-5,'body outside visible photosphere');
  const geometry=await page.evaluate(()=>window.biosfera.geometry());
  for(const line of geometry.orbitSegments)for(let k=0;k+5<line.length;k+=6){const a=line.slice(k,k+3),b=line.slice(k+3,k+6),v=b.map((x,j)=>x-a[j]),vv=v.reduce((s,x)=>s+x*x,0),t=vv?Math.max(0,Math.min(1,-a.reduce((s,x,j)=>s+x*v[j],0)/vv)):0;assert.ok(Math.hypot(...a.map((x,j)=>x+v[j]*t))>=R-1e-4,'orbit segment outside photosphere');}
  await page.waitForTimeout(100);
 }
 await page.screenshot({path:'tests/star-clearance-v06.png'});const state=await snap();assert.ok(Math.abs(state.mass-state.input)<1e-8);assert.ok(state.lost===undefined||state.lost>=.1);
 assert.equal(sockets.length,0);assert.deepEqual(errors,[]);console.log('PASS 0.6: authored 4K Earth/Moon and 2K Jupiter, real texture loads, close massive-star orbits outside photosphere, physical absorption, no HMR/errors.');
}finally{await browser.close();}
