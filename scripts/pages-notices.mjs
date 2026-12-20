import {copyFileSync,readFileSync,writeFileSync} from 'node:fs';
copyFileSync(new URL('../THIRD_PARTY_LICENSES.txt', import.meta.url), new URL('../dist/THIRD_PARTY_LICENSES.txt', import.meta.url));
const {version}=JSON.parse(readFileSync(new URL('../package.json',import.meta.url)));
writeFileSync(new URL('../dist/build.json',import.meta.url),JSON.stringify({version,commit:process.env.GITHUB_SHA||'local',physics:'wasm-worker',surfaces:'wasm-worker'})+'\n');
