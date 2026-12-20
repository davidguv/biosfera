import {randomGenerator,mixSeed} from './planet-genome.js';
export async function createPlanetEngine(bytes){
 const {instance,module}=await WebAssembly.instantiate(bytes,{}),k=instance.exports;
 const floats=(ptr,length)=>new Float32Array(k.memory.buffer,ptr,length),rgba=(ptr,length)=>new Uint8Array(k.memory.buffer,ptr,length).slice();
 function angles(width,height,first){const c=floats(k.ptr(first),width),s=floats(k.ptr(first+1),width),y=floats(k.ptr(first+2),height),q=floats(k.ptr(first+3),height);for(let x=0;x<width;x++){const a=x/(width-1)*Math.PI*2;c[x]=Math.cos(a);s[x]=Math.sin(a);}for(let row=0;row<height;row++){const a=(row/(height-1)-.5)*Math.PI;y[row]=Math.sin(a);q[row]=Math.cos(a);}}
 return {imports:WebAssembly.Module.imports(module),async generate(genome,width,{cancelled=()=>false,onProgress=()=>{},yieldControl=()=>new Promise(r=>setTimeout(r,6)),budgetMs=8}={}){
  const start=performance.now();let slice=performance.now(),cpuMs=0;
  async function cooperate(progress){if(cancelled())throw Error('cancelled');onProgress(progress);if(performance.now()-slice>=budgetMs){cpuMs+=performance.now()-slice;await yieldControl();slice=performance.now();if(cancelled())throw Error('cancelled');}}
  if(!k.init(genome.seed,width))throw Error('Texture allocation failed');const height=width/2,n=Math.min(width,2048),nh=n/2,cw=Math.min(width,1024),ch=cw/2;
  const p=floats(k.params_ptr(),64);p.fill(0);p.set([genome.family,genome.frequency,genome.warp,genome.ridge,genome.relief,genome.humidity,genome.temperature,genome.clouds,genome.oceanCoverage,genome.jets,genome.plates.length,genome.stormsList.length,0,0,genome.atmosphere,genome.roughness]);p.set(genome.land,16);p.set(genome.ocean,20);p.set(genome.gas?genome.land.map(v=>.45+v*.55):genome.high,24);p.set(genome.accent,28);
  floats(k.plates_ptr(),256).fill(0);floats(k.plates_ptr(),256).set(genome.plates.flat());floats(k.storms_ptr(),96).fill(0);floats(k.storms_ptr(),96).set(genome.stormsList.flat());
  angles(width,height,7);angles(n,nh,11);angles(cw,ch,15);
  for(let y=0;y<nh;y+=8){k.terrain_rows(y,8);await cooperate(.3*y/nh);}
  if(!genome.gas)for(let pass=0;pass<3;pass++){for(let y=0;y<nh;y+=16){k.erode_rows(y,16);await cooperate(.3+.10*(pass+y/nh)/3);}k.erode_commit();}
  const random=randomGenerator(mixSeed(genome.seed^0x7a92b35d));
  for(let i=0;i<genome.craters;i++){
   const cy=random()*1.94-.97,lon=random()*Math.PI*2,u=lon/(Math.PI*2),v=Math.asin(cy)/Math.PI+.5,q=Math.sqrt(1-cy*cy),radius=.002+random()**3*.14,depth=.015+Math.sqrt(radius)*.11;
   k.crater(q*Math.cos(lon),cy,q*Math.sin(lon),u,v,radius,depth,.2+random()*.8);if(!(i%16))await cooperate(.4+.1*i/Math.max(1,genome.craters));
  }
  k.stitch();
  if(genome.oceanCoverage>0||genome.hot){const h=floats(k.ptr(19),n*nh),values=[];for(let i=0;i<h.length;i+=Math.max(1,Math.floor(h.length/8192)))values.push(h[i]);values.sort((a,b)=>a-b);const coverage=genome.hot?(genome.family===15?.32:genome.family===13?.045:.008):genome.oceanCoverage;p[13]=values[Math.floor(values.length*coverage)];}
  for(let y=0;y<nh;y+=8){k.material_rows(y,8);await cooperate(.5+.1*y/nh);}
  for(let y=0;y<height;y+=8){k.color_rows(y,8);await cooperate(.6+.3*y/height);}
  for(let y=0;y<ch;y+=8){k.cloud_rows(y,8);await cooperate(.9+.1*y/ch);}
  cpuMs+=performance.now()-slice;
  return {width,height,pw:n,ph:nh,cw,ch,pixels:rgba(k.ptr(0),width*height*4),packed:rgba(k.ptr(1),n*nh*4),normals:rgba(k.ptr(2),n*nh*4),clouds:rgba(k.ptr(3),cw*ch*4),backend:'wasm',cpuMs,wallMs:performance.now()-start,genome:{seed:genome.seed,key:genome.key,family:genome.family,familyName:genome.familyName,oceanCoverage:genome.oceanCoverage,craters:genome.craters,plates:genome.plates.length}};
 }};
}
