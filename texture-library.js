import * as THREE from 'three';
import {textureChoice,cloudChoice,TEXTURE_CATALOG} from './texture-catalog.js';
const urls=import.meta.glob(['./assets/planet-library/earth-*.webp','./assets/planet-library/moon-*.webp','./assets/planet-library/mars-*.webp','./assets/planet-library/mercury-*.webp','./assets/planet-library/venus-*.webp','./assets/planet-library/jupiter-*.webp','./assets/planet-library/saturn-*.webp','./assets/planet-library/uranus-*.webp','./assets/planet-library/neptune-*.webp','./assets/planet-library/sun-*.webp'],{eager:true,query:'?url',import:'default'}),cache=new Map(),loader=new THREE.TextureLoader();let anisotropy=4,maxSize=4096;
export function configureLibrary(renderer){anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());maxSize=Math.min(innerWidth<700?2048:4096,renderer.capabilities.maxTextureSize);}
function texture(rgb,alpha=255,color=false){const canvas=document.createElement('canvas');canvas.width=canvas.height=1;const ctx=canvas.getContext('2d');ctx.fillStyle=`rgba(${rgb.join(',')},${alpha/255})`;ctx.fillRect(0,0,1,1);const t=new THREE.CanvasTexture(canvas);t.colorSpace=color?THREE.SRGBColorSpace:THREE.NoColorSpace;t.wrapS=THREE.RepeatWrapping;t.anisotropy=anisotropy;return t;}
function image(file){const url=urls['./assets/planet-library/'+file];if(!url)return Promise.reject(new Error('Missing local texture '+file));return new Promise((resolve,reject)=>{loader.load(url,t=>{const img=t.image;t.dispose();resolve(img);},undefined,reject);});}
function updateTexture(t,img){t.dispose();t.image=img;t.needsUpdate=true;}
function apply(entry,images){updateTexture(entry.color,images.color);if(images.relief)updateTexture(entry.relief,images.relief);if(images.normal)updateTexture(entry.normal,images.normal);entry.width=images.color.width;entry.height=images.color.height;}
async function load(entry,high){
 const spec=entry.spec,target=high?Math.min(spec.width,maxSize):512;entry.requested=target;
 if(!high&&entry.base){entry.token++;apply(entry,entry.base);return;}if(high&&entry.width>=target)return;
 const token=++entry.token;
 try{
  const [color,relief,normal]=await Promise.all([image(high?(target<spec.width&&spec.medium?spec.medium:spec.high):spec.low),spec.reliefLow?image(high?(spec.reliefHigh||spec.reliefLow):spec.reliefLow):null,spec.normalLow?image(high?spec.normalHigh:spec.normalLow):null]);
  // The source is not upscaled. Small-screen uploads are capped by renderer.
  const images={color,relief,normal};if(!high)entry.base=images;
  if(token===entry.token)apply(entry,images);
 }catch(error){entry.error=String(error);if(entry.base&&entry.width<512)apply(entry,entry.base);}
}
function entryFor(spec){let entry=cache.get(spec.key);if(entry)return entry;entry={key:spec.key,type:spec.kind,source:spec.source,spec,library:true,width:1,height:1,requested:512,token:0,color:texture([115,112,105],spec.kind==='cloud'?0:255,true),relief:texture([128,230,0]),normal:spec.normalLow?texture([128,128,255]):null};cache.set(spec.key,entry);load(entry,false);return entry;}
export const librarySurface=(body,kind)=>entryFor(body.referenceTexture?TEXTURE_CATALOG[body.referenceTexture]:textureChoice(body,kind));
export const libraryCloud=body=>entryFor(cloudChoice(body));
export const solarTexture=()=>{const entry=entryFor(TEXTURE_CATALOG.sun);refineLibrary(entry);return entry.color;};
export function refineLibrary(entry){load(entry,true);}
export function downgradeLibrary(entry){load(entry,false);}
