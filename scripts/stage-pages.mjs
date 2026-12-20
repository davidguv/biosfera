import {cpSync,writeFileSync} from 'node:fs';
// Clean only Vite's output (via its build); preserve existing docs files by default.
cpSync(new URL('../dist/', import.meta.url), new URL('../docs/', import.meta.url), {recursive:true});
writeFileSync(new URL('../docs/.nojekyll', import.meta.url), '');
console.log('docs/ preparado: revisa los cambios y haz commit/push a main para publicar.');
