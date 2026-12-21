import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {assertRGBABytes,FLAT_NORMAL_RGBA} from '../texture-data.js';
test('flat normal placeholder provides all RGBA channels for WebGL uploads',()=>{
 assert.deepEqual([...FLAT_NORMAL_RGBA],[128,128,255,255]);assert.equal(assertRGBABytes(FLAT_NORMAL_RGBA,1,1),FLAT_NORMAL_RGBA);
 const source=readFileSync(new URL('../procedural-textures.js',import.meta.url),'utf8');assert.match(source,/normal:texture\(FLAT_NORMAL_RGBA.slice\(\)\)/);
});
test('reject truncated, wrong-type or invalid-dimension RGBA buffers before GPU upload',()=>{
 for(const [data,w,h] of [[new Uint8Array(3),1,1],[new Uint8Array(15),2,2],[new Float32Array(4),1,1],[new Uint8Array(0),0,1]])assert.throws(()=>assertRGBABytes(data,w,h),RangeError);
 assert.equal(assertRGBABytes(new Uint8Array(128*64*4),128,64).byteLength,128*64*4);
});
