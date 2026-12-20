import {readFileSync,writeFileSync} from 'node:fs';
let html=readFileSync(new URL('../dist/index.html',import.meta.url),'utf8');
html=html.replace(/<script type="module" crossorigin src="([^"]+)"><\/script>/,(_,path)=>{
 let js=readFileSync(new URL('../dist'+path,import.meta.url),'utf8').replace(/<\/script/gi,'<\\/script');
 // Embed local library and deep-sky images as well: file:// needs no HTTP server or network.
 for(const path of new Set(js.match(/\/assets\/[A-Za-z0-9._-]+\.webp/g)||[])){const data=readFileSync(new URL('../dist'+path,import.meta.url));js=js.split(path).join('data:image/webp;base64,'+data.toString('base64'));}
 return '<script type="module">'+js+'</script>';
});
html=html.replace(/<link rel="stylesheet" crossorigin href="([^"]+)">/,(_,path)=>'<style>'+readFileSync(new URL('../dist'+path,import.meta.url),'utf8')+'</style>');
// Function replacements intentionally avoid interpreting JS replacement patterns ($&, etc.).
writeFileSync(new URL('../JUGAR.html',import.meta.url),html);
console.log('JUGAR.html generado: sin CDN ni servidor obligatorio.');
