import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {textureChoice,cloudChoice,TEXTURE_CATALOG} from '../texture-catalog.js';
test('Solar System planets and the Moon use their actual authored maps, not random terrain',()=>{
 for(const [name,key]of Object.entries({'Tierra':'earth','Luna':'moon','Marte':'mars','Júpiter':'jupiter','Saturno':'saturn','Mercurio':'mercury'})){const choice=textureChoice({name,id:99},'rock');assert.equal(choice.key,key);assert.ok(choice.real);assert.equal(choice.source,'Solar System Scope');}
});
test('fictional worlds have stable, varied authored terrain and gas maps',()=>{
 for(const kind of ['rock','jupiter','earth']){const choices=new Set();for(let i=0;i<64;i++){const b={id:i,name:'Mundo '+i};const a=textureChoice(b,kind),again=textureChoice(b,kind);assert.equal(a.key,again.key);assert.ok(a.source);choices.add(a.key);}assert.ok(choices.size>=4,kind+' variety');}
 assert.equal(cloudChoice({name:'Tierra'}).key,'earth-clouds');
});
test('all local authored maps and material channels exist and are genuine WebP files',()=>{
 assert.equal(Object.keys(TEXTURE_CATALOG).length,31);
 for(const m of Object.values(TEXTURE_CATALOG)){assert.ok(m.width>=2000);for(const field of ['low','high','medium','reliefLow','reliefHigh','normalLow','normalHigh'])if(m[field]){const path=new URL('../assets/planet-library/'+m[field],import.meta.url);assert.ok(existsSync(path));assert.equal(readFileSync(path).subarray(8,12).toString(),'WEBP');}}
});
