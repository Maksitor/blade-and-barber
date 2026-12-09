import {cp,mkdir,rm,readFile,writeFile} from 'node:fs/promises';
const root=new URL('../',import.meta.url), output=new URL('static-export/',root);
await rm(output,{recursive:true,force:true});await mkdir(output,{recursive:true});
for(const file of ['index.html','images','src'])await cp(new URL(file,root),new URL(file,output),{recursive:true});
// Source preview does not require Vite's raw SVG imports. The HTML includes icon fallbacks.
await rm(new URL('src/js/icons.js',output));
const entry=new URL('src/js/main.js',output);
await writeFile(entry,(await readFile(entry,'utf8')).replace("if(import.meta.env?.BASE_URL!==undefined){import('./icons.js').catch(()=>{});}",''));
console.log('Static export created in static-export/. Serve with an HTTP server.');
