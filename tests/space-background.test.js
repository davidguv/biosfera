import {test} from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
test('prebaked spherical sky is local and its WASM source generates subtle seam-free pixels without imports',async()=>{
 const image=readFileSync(new URL('../assets/space/deep-sky.webp',import.meta.url));assert.equal(image.subarray(8,12).toString(),'WEBP');assert.ok(image.length<100000);
 const bytes=readFileSync(new URL('../space-kernel.wasm',import.meta.url)),{module,instance}=await WebAssembly.instantiate(bytes,{}),k=instance.exports;assert.deepEqual(WebAssembly.Module.imports(module),[]);const W=2048,H=1024,a=new Float32Array(k.memory.buffer,k.angles_ptr(),W*2+H*2);
 for(let x=0;x<W;x++){const t=x/(W-1)*Math.PI*2;a[x]=Math.cos(t);a[W+x]=Math.sin(t);}for(let y=0;y<H;y++){const t=(.5-y/(H-1))*Math.PI;a[W*2+y]=Math.cos(t);a[W*2+H+y]=Math.sin(t);}k.setup();let min=255,max=0;
 for(const y of [0,256,512,768,1023]){k.rows(y,1);const pixels=new Uint8Array(k.memory.buffer,k.pixels_ptr()+y*W*4,W*4);for(let i=0;i<W;i++){assert.equal(pixels[i*4+3],255);for(let c=0;c<3;c++){min=Math.min(min,pixels[i*4+c]);max=Math.max(max,pixels[i*4+c]);}}for(let c=0;c<3;c++)assert.ok(Math.abs(pixels[c]-pixels[(W-1)*4+c])<=1);}
 assert.ok(max-min>15);assert.ok(max<120);
});
