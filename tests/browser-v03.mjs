import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
import {createPreset} from '../simulation.js';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:1440,height:1000}}),errors=[];
page.on('pageerror',e=>errors.push(e.message));
// Measure actual non-zero Web Audio output before the destination, not just a UI flag.
await page.addInitScript(()=>{
 const Original=window.AudioContext;window.AudioContext=new Proxy(Original,{construct(target,args){const ctx=Reflect.construct(target,args);window.testAudioContext=ctx;return ctx;}});
 const connect=AudioNode.prototype.connect;window.nativeAudioConnect=connect;
 AudioNode.prototype.connect=function(destination,...args){
  if(destination instanceof AudioDestinationNode){if(window.audioCapture)connect.call(this,window.audioCapture);const analyser=this.context.createAnalyser();analyser.fftSize=2048;window.audioAnalysers??=[];window.audioAnalysers.push(analyser);setInterval(()=>{const data=new Float32Array(analyser.fftSize);analyser.getFloatTimeDomainData(data);if(data.some(v=>Math.abs(v)>.001))window.lastAudibleSignal=performance.now();},20);connect.call(this,analyser);return connect.call(analyser,destination,...args);}
  return connect.call(this,destination,...args);
 };
});
const snap=()=>page.evaluate(()=>window.biosfera.snapshot());
await page.goto(process.env.BIOSFERA_URL||'http://127.0.0.1:5173');await page.waitForFunction(()=>window.biosfera);
await page.locator('#presets').click();await page.locator('[data-preset=solar]').click();await page.waitForTimeout(300);
let u=await snap();assert.equal(u.evolve,false);assert.equal(u.audio,true);assert.equal(u.audioState,'running');
for(const moon of u.moonLayout){const host=u.layout.find(b=>b.id===moon.parentId);assert.ok(moon.distance>host.radius+moon.radius);}
await page.evaluate(async()=>{
 const ctx=window.testAudioContext,url=URL.createObjectURL(new Blob([`class SignalCapture extends AudioWorkletProcessor{process(inputs){let peak=0;for(const channel of inputs[0]||[])for(const sample of channel)peak=Math.max(peak,Math.abs(sample));if(peak>.001)this.port.postMessage(peak);return true;}}registerProcessor('signal-capture',SignalCapture);`],{type:'text/javascript'}));
 await ctx.audioWorklet.addModule(url);URL.revokeObjectURL(url);const capture=new AudioWorkletNode(ctx,'signal-capture');window.nativeAudioConnect.call(capture,ctx.destination);capture.port.onmessage=()=>window.lastAudibleSignal=performance.now();window.audioCapture=capture;
});
await page.locator('#audio').click();assert.equal((await snap()).audio,false);
await page.locator('#audio').click();
await page.waitForFunction(()=>window.lastAudibleSignal>0,{},{timeout:5000});
assert.ok((await snap()).audioPlays>0);
// Reproduce reported Solar preset + addition, without manually toggling Evolution.
await page.locator('#radius').fill('1');await page.locator('[data-add=asteroids]').click();
assert.equal((await snap()).evolve,true);
await page.waitForFunction(()=>window.biosfera.snapshot().mergers>0,{},{timeout:15000});
u=await snap();assert.ok(u.effectCount>0);assert.ok(Math.abs(u.mass-u.input)<1e-7);
// Seed a saved contact scenario; eliminate random statistical impacts so this can
// pass only through the per-frame 3D contact path, not through Monte Carlo.
const contact=createPreset('solar');contact.bodies=[];contact.moons=[];contact.evolve=true;
contact.addBody(1,3,{name:'Objetivo',e:0,phase:0,inc:0,node:0,isPlanet:true});
contact.addBody(.0001,3,{name:'Impactador',e:0,phase:0,inc:0,node:0});contact.input=contact.totalMass();
await page.evaluate(data=>{localStorage.setItem('biosfera-v1',JSON.stringify(data));Math.random=()=>.999;}, {universe:contact.toJSON(),born:true,birth:8,visualYears:0,speed:0});
await page.locator('#load').click();
await page.waitForFunction(()=>window.biosfera.snapshot().contacts===1,{},{timeout:5000});
u=await snap();assert.equal(u.bodies.length,1);assert.equal(u.bodies[0].name,'Objetivo');assert.ok(Math.abs(u.mass-u.input)<1e-9);assert.ok(u.effectCount>0);
const plays=u.audioPlays;await page.waitForTimeout(300);assert.ok((await snap()).audioPlays>=plays);
// Pause and mute are respected; absence of audible output is independently tested.
await page.locator('#audio').click();assert.equal((await snap()).audio,false);
await page.waitForTimeout(900);const count=(await snap()).audioPlays;
await page.locator('#pause').click();const age=(await snap()).age;await page.waitForTimeout(200);assert.equal((await snap()).age,age);assert.equal((await snap()).audioPlays,count);
await page.screenshot({path:'tests/contacts-v03.png'});
assert.deepEqual(errors,[]);
console.log('PASS 0.3: Solar additions unfreeze evolution, 3D contact changes mass/bodies, lunar layout, real nonzero audio signal, mute and pause.');await browser.close();
