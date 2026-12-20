// Legacy prototype retained for reference. Runtime uses planet-generator.js and native/planet-kernel.c.
import {SimplexNoise} from 'three/addons/math/SimplexNoise.js';
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*clamp(t));
function rng(seed){let s=(seed*1664525+1013904223)|0;return ()=>{s=(Math.imul(s,1664525)+1013904223)|0;return(s>>>0)/4294967296;};}
export function generateSurface(type,seed,width){
 const height=width/2,random=rng(seed+7),noise=new SimplexNoise({random}),N=(x,y,z)=>noise.noise3d(x,y,z),rocky=!['earth','jupiter','saturn','uranus','neptune','venus','cloud'].includes(type),gas=!rocky&&type!=='earth';
 const pixels=new Uint8ClampedArray(width*height*4),pw=width/2,ph=height/2,packed=new Uint8ClampedArray(pw*ph*4);
 const lonCos=new Float32Array(width),lonSin=new Float32Array(width);for(let x=0;x<width;x++){const lon=x/(width-1)*Math.PI*2;lonCos[x]=Math.cos(lon);lonSin[x]=Math.sin(lon);}
 for(let y=0;y<height;y++){
  const lat=(y/(height-1)-.5)*Math.PI,Y=Math.sin(lat),C=Math.cos(lat);
  for(let x=0;x<width;x++){
   const X=C*lonCos[x],Z=C*lonSin[x];
   const broad=N(X*2.1+2,Y*2.1,Z*2.1),mid=N(X*8.3,Y*8.3+3,Z*8.3),fine=N(X*39,Y*39,Z*39),grain=N(X*181,Y*181,Z*181);
   const terrain=broad*.65+mid*.23+fine*.09+grain*.03;
   let color,relief=.5,rough=.94,emission=0;
   if(type==='cloud'){color=[240,245,249];relief=.5;rough=1;}else if(type==='earth'){
    const land=broad+.19*mid+.035*fine,coast=.015,alt=Math.max(0,land-coast),mountain=(1-Math.abs(N(X*22,Y*22,Z*22)))*alt;
    if(land<coast){const shelf=clamp(1-(coast-land)*16);color=mix([6,22,57],[25,104,121],shelf*shelf);relief=.12;rough=.23;}
    else{const desert=clamp(1-Math.abs(Math.abs(Y)-.34)*6+mid*.5),high=clamp((alt-.22)*4),snow=clamp((Math.abs(Y)-.83+mid*.04)*16+mountain*high*2);color=mix([28+fine*12,68+fine*18,32+fine*8],[156,126,76],desert);color=mix(color,[115+fine*26,106+fine*22,89+fine*17],high);color=mix(color,[222,231,231],snow);relief=.2+alt*.55+mountain*.2;rough=.91;}
   }else if(gas){
    const lon=x/(width-1)*Math.PI*2,dx=Math.atan2(Math.sin(lon-2.8),Math.cos(lon-2.8)),dy=lat+.27,storm=Math.exp(-((dx/.27)**2+(dy/.11)**2));
    const shear=lat+.015*mid+.008*fine+storm*.07*Math.sin(dx*18),band=N(shear*24,seed*.15,0),filaments=N(X*20+Math.sin(lat*16)*2,Y*55,Z*20),v=clamp(.5+band*.5+filaments*.11+grain*.025);
    const palettes={jupiter:[[100,69,50],[226,205,172]],saturn:[[130,110,73],[235,216,169]],uranus:[[64,131,149],[153,208,211]],neptune:[[12,39,103],[70,125,199]],venus:[[157,111,58],[237,214,158]]};
    const [a,b]=palettes[type];color=mix(a,b,v);if(type==='jupiter')color=mix(color,[174+fine*24,86+fine*18,51+fine*12],storm*.85);if(type==='neptune')color=mix(color,[13,31,73],storm*.6);relief=.5;rough=.96;
   }else{
    const palettes={rock:[[57,49,42],[159,142,112]],crater:[[49,48,46],[174,169,157]],mars:[[94,41,23],[203,125,70]],ice:[[58,97,125],[198,224,234]],lava:[[18,15,16],[91,48,33]]};
    const [dark,light]=palettes[type]||palettes.rock;let v=clamp(.5+terrain*.85+fine*.06);color=mix(dark,light,v);relief=clamp(.5+terrain*.3+fine*.04);
    if(type==='mars'){const cap=clamp((Math.abs(Y)-.94+mid*.01)*40);color=mix(color,[218,214,193],cap);}
    if(type==='ice'){const crack=1-clamp(Math.abs(N(X*12+mid*.5,Y*12,Z*12))/.028);color=mix(color,[31,65,84],crack*.7);relief-=crack*.1;rough=.48;}
    if(type==='lava'){const lava=1-clamp(Math.abs(N(X*8+mid*.3,Y*8,Z*8))/.065);color=mix(color,[255,110+fine*25,12],lava);emission=lava;rough=.86;}
   }
   const k=(y*width+x)*4;pixels[k]=color[0]+grain*3;pixels[k+1]=color[1]+grain*3;pixels[k+2]=color[2]+grain*3;pixels[k+3]=type==='cloud'?clamp((broad*.8+mid*.4+fine*.12+.02)*3)*200:255;
   if(!(x%2)&&!(y%2)){const j=((y/2)*pw+x/2)*4;packed[j]=clamp(relief)*255;packed[j+1]=rough*255;packed[j+2]=emission*255;packed[j+3]=255;}
  }
 }
 // Spherical-coordinate crater stamps, wrapped across longitude. Separate relief
 // preserves the bowl/rim under moving light instead of painting a flat circle.
 if(rocky&&type!=='lava'&&typeof OffscreenCanvas!=='undefined'){
  const canvas=new OffscreenCanvas(width,height),ctx=canvas.getContext('2d');ctx.putImageData(new ImageData(pixels,width,height),0,0);
  const bump=new OffscreenCanvas(pw,ph),bc=bump.getContext('2d');bc.putImageData(new ImageData(packed,pw,ph),0,0);
  const r=rng(seed+71),count=type==='ice'?140:type==='mars'?500:1100;
  for(let i=0;i<count;i++){
   const u=r(),v=.04+r()*.92,size=.0006+Math.pow(r(),4)*.026,stretch=1/Math.max(.25,Math.cos((v-.5)*Math.PI));
   for(const wrap of [-1,0,1]){
    for(const [c,w,h,isBump]of [[ctx,width,height,false],[bc,pw,ph,true]]){
     c.save();c.translate((u+wrap)*w,v*h);c.scale(stretch,1);const radius=size*h,g=c.createRadialGradient(-radius*.12,-radius*.12,0,0,0,radius);
     if(isBump){g.addColorStop(0,'rgba(61,235,0,.92)');g.addColorStop(.63,'rgba(87,235,0,.72)');g.addColorStop(.82,'rgba(204,235,0,.9)');g.addColorStop(1,'rgba(128,235,0,0)');}
     else{g.addColorStop(0,'rgba(15,13,12,.32)');g.addColorStop(.64,'rgba(18,16,14,.2)');g.addColorStop(.82,'rgba(222,212,190,.22)');g.addColorStop(1,'rgba(130,123,112,0)');}
     c.fillStyle=g;c.beginPath();c.arc(0,0,radius,0,Math.PI*2);c.fill();c.restore();
    }
   }
  }
  pixels.set(ctx.getImageData(0,0,width,height).data);packed.set(bc.getImageData(0,0,pw,ph).data);
 }
 return {width,height,pixels,packed,pw,ph};
}
