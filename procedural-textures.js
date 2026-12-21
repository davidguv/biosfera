import * as THREE from 'three';
import {assertRGBABytes,FLAT_NORMAL_RGBA} from './texture-data.js';
import SurfaceWorker from './surface-worker.js?worker&inline';
import {planetGenome} from './planet-genome.js';
const entries=new Map(),waiting=new Set();let worker=null,current=null,primary=null,nextId=1,previewBurst=0;
const metrics={backend:'wasm-worker',completed:0,cancelled:0,cpuMs:0,wallMs:0};
let anisotropy=4,maxSize=4096;
export function configureProcedural(renderer){anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());maxSize=Math.min(innerWidth<700?2048:4096,renderer.capabilities.maxTextureSize);}
function texture(data,w=1,h=1,srgb=false){const t=new THREE.DataTexture(assertRGBABytes(data,w,h),w,h,THREE.RGBAFormat);t.colorSpace=srgb?THREE.SRGBColorSpace:THREE.NoColorSpace;t.wrapS=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=anisotropy;t.needsUpdate=true;return t;}
function set(t,data,w,h){assertRGBABytes(data,w,h);t.dispose();t.image={data,width:w,height:h};t.needsUpdate=true;}
function apply(entry,result){set(entry.color,result.pixels,result.width,result.height);set(entry.relief,result.packed,result.pw,result.ph);set(entry.normal,result.normals,result.pw,result.ph);set(entry.cloudPack.color,result.clouds,result.cw,result.ch);entry.width=result.width;entry.height=result.height;entry.progress=1;entry.cpuMs=result.cpuMs;entry.wallMs=result.wallMs;if(result.width===128)entry.base=result;}
function nextWidth(entry){return [128,512,1024,2048,4096].find(w=>w>entry.width&&w<=entry.wanted)||0;}
function pump(){if(current)return;
 const list=[...waiting].filter(e=>nextWidth(e));waiting.clear();for(const e of list)waiting.add(e);if(!list.length)return;
 list.sort((a,b)=>{const score=e=>e===primary?(nextWidth(e)<=1024||previewBurst>=8?-10:0):nextWidth(e)===128?-5:1;return score(a)-score(b);});
 const entry=list[0],width=nextWidth(entry),id=nextId++;waiting.delete(entry);current={entry,width,id};entry.progress=0;
 worker??=new SurfaceWorker();worker.onmessage=({data})=>{
  if(!current||data.id!==current.id)return;if(data.progress!==undefined){entry.progress=data.progress;return;}
  const job=current;current=null;
  if(data.error){job.entry.error=data.error;}else if(job.width<=job.entry.wanted){apply(job.entry,data);metrics.completed++;metrics.cpuMs=data.cpuMs;metrics.wallMs=data.wallMs;if(job.entry!==primary&&job.width===128)previewBurst++;else if(job.entry===primary&&job.width>1024)previewBurst=0;}
  if(nextWidth(job.entry))waiting.add(job.entry);
  // Free the large WASM arena after a hero map; the GPU retains only its output.
  if(job.width>=2048&&(!nextWidth(job.entry)||job.width>=maxSize)){worker.terminate();worker=null;}
  pump();
 };
 worker.onerror=event=>{if(current)current.entry.error=event.message||'WASM generator failed';current=null;worker?.terminate();worker=null;pump();};
 worker.postMessage({id,key:entry.key,genome:entry.genome,width});
}
export function proceduralSurface(body,kind){const genome=planetGenome(body,kind);let entry=entries.get(genome.key);if(entry){if(!entry.error&&nextWidth(entry)){waiting.add(entry);pump();}return entry;}
 entry={key:genome.key,genome,type:kind,source:'Generador procedural WASM',library:false,width:1,height:1,wanted:128,requested:128,progress:0,color:texture(new Uint8Array([...genome.land.map(v=>v*255),255]),1,1,true),relief:texture(new Uint8Array([128,230,0,255])),normal:texture(FLAT_NORMAL_RGBA.slice()),cloudPack:{library:false,color:texture(new Uint8Array([245,248,255,0]),1,1,true)}};
 entries.set(entry.key,entry);waiting.add(entry);pump();return entry;
}
export function setProceduralPrimary(entry,target=maxSize){
 if(primary&&primary!==entry){primary.wanted=primary.requested=128;waiting.delete(primary);if(primary.base&&primary.width>128)apply(primary,primary.base);
  if(current?.entry===primary&&current.width>128){worker.terminate();worker=null;metrics.cancelled++;current=null;}
 }
 primary=entry||null;if(primary){primary.wanted=primary.requested=Math.min(target,maxSize);if(nextWidth(primary))waiting.add(primary);}pump();
}
export function retainProceduralPacks(keys){const live=new Set(keys);for(const entry of waiting)if(!live.has(entry.key))waiting.delete(entry);if(current&&!live.has(current.entry.key)){worker?.postMessage({action:'cancel'});current=null;metrics.cancelled++;}for(const [key,entry]of entries){if(entries.size<=300)break;if(live.has(key)||entry===primary||entry===current?.entry)continue;entry.color.dispose();entry.relief.dispose();entry.normal.dispose();entry.cloudPack.color.dispose();entry.base=null;entries.delete(key);}pump();}
export function proceduralDiagnostics(){return {...metrics,cached:entries.size,queued:waiting.size,active:current?{key:current.entry.key,width:current.width,progress:current.entry.progress}:null,primary:primary?.key||null};}
