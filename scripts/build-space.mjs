import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
const root=new URL('../',import.meta.url),bytes=readFileSync(new URL('../space-kernel.wasm',import.meta.url)),{instance}=await WebAssembly.instantiate(bytes,{}),k=instance.exports,W=2048,H=1024,angles=new Float32Array(k.memory.buffer,k.angles_ptr(),W*2+H*2);
for(let x=0;x<W;x++){const a=x/(W-1)*Math.PI*2;angles[x]=Math.cos(a);angles[W+x]=Math.sin(a);}
for(let y=0;y<H;y++){const a=(.5-y/(H-1))*Math.PI;angles[W*2+y]=Math.cos(a);angles[W*2+H+y]=Math.sin(a);}
k.setup();for(let y=0;y<H;y+=16)k.rows(y,16);
mkdirSync(new URL('../assets/space/',import.meta.url),{recursive:true});const rgba=new Uint8Array(k.memory.buffer,k.pixels_ptr(),W*H*4),raw=new URL('../assets/space/.generated.rgba',import.meta.url);writeFileSync(raw,rgba);
const result=spawnSync('python3',['-c',`from PIL import Image\nfrom pathlib import Path\np=Path('assets/space/.generated.rgba')\nImage.frombytes('RGBA',(2048,1024),p.read_bytes()).convert('RGB').save('assets/space/deep-sky.webp','WEBP',quality=92,method=6)\np.unlink()\n`],{cwd:root,stdio:'inherit'});if(result.status)throw Error('Sky encoding failed');console.log('Static deep-sky.webp generated from WASM; no runtime generation.');
