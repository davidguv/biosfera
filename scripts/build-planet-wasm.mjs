import {spawnSync} from 'node:child_process';
import {existsSync,mkdirSync,createReadStream,createWriteStream} from 'node:fs';
import {createZstdDecompress} from 'node:zlib';import {pipeline} from 'node:stream/promises';import {createHash} from 'node:crypto';
const root=new URL('../',import.meta.url),tool=process.env.WASM_CLANG?new URL('file://'+process.env.WASM_CLANG):new URL('.toolchain/emscripten-6.0.9-linux-x64-tools/bin/clang',root);
if(!existsSync(tool)){
 mkdirSync(new URL('.toolchain/',root),{recursive:true});const input=new URL('node_modules/@lasm/emscripten-linux-x64/emscripten-6.0.9-linux-x64-tools.tar.zst',root);
 const hash=createHash('sha256');for await(const chunk of createReadStream(input))hash.update(chunk);if(hash.digest('hex')!=='e3f417bc9d5525c303a35fe8c4ab2d6229f8b45a44f2edd40b3c191fb0e67de7')throw Error('Compiler archive checksum mismatch');
 await pipeline(createReadStream(input),createZstdDecompress(),createWriteStream(new URL('.toolchain/tools.tar',root)));
 const tar=spawnSync('tar',['-xf',new URL('.toolchain/tools.tar',root).pathname,'-C',new URL('.toolchain/',root).pathname],{stdio:'inherit'});if(tar.status)process.exit(tar.status);
}
const physics=process.argv.includes('--physics'),sky=process.argv.includes('--sky');
const result=spawnSync(tool.pathname,['--target=wasm32','-O3',...(physics?['-ffp-contract=off']:['-ffast-math']),'-nostdlib','-fno-builtin','-Wl,--no-entry','-Wl,--export-memory',...(sky?['-Wl,--initial-memory=16777216','-Wl,--max-memory=16777216']:physics?['-Wl,--initial-memory=8388608','-Wl,--max-memory=8388608']:['-Wl,--initial-memory=262144','-Wl,--max-memory=201326592']),'-Wl,-z,stack-size=131072',new URL(sky?'native/space-kernel.c':physics?'native/gravity-kernel.c':'native/planet-kernel.c',root).pathname,'-o',new URL(sky?'space-kernel.wasm':physics?'gravity-kernel.wasm':'planet-kernel.wasm',root).pathname],{stdio:'inherit'});process.exit(result.status??1);
