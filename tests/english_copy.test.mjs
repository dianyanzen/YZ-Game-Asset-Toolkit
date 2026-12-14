// Guard against known legacy mixed-language copy. Not a general language detector.
import {readFileSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
const root=new URL('../',import.meta.url);
const files=['README.md','AGENTS.md','CONTRIBUTING.md','studio/index.html','studio/project-panel.source.js','studio/pixel-panel.source.js','studio/engine-panel.source.js','studio/workspace.source.js','installer/template.html','installer/core.mjs','installer/index.html','packaging/build_portable.py','examples/README.md','examples/collect-explore.html','studio/README.md'];
for(const name of readdirSync(new URL('docs/',root)))if(name.endsWith('.md'))files.push(join('docs',name).replace(/\\/g,'/'));
const legacy=/\b(?:bahasa indonesia|mulai di sini|coba contoh|unduh|pasang|pemasangan|pilih folder|peta|proyek|piksel|terapkan|simpan|draf|perangkat|aset|koneksi|bantuan|batalkan|tanpa|ekstrak|dapat|dibuka|ganti|penghapus|kursor|diekspor|terlebih|diperbarui|dibatalkan|selesai|pilihan|langkah|gunakan)\b/i;
const failures=[];
for(const path of files){
 const content=readFileSync(new URL(path,root),'utf8');
 for(const [i,line] of content.split('\n').entries())if(legacy.test(line))failures.push(path+':'+(i+1)+' '+line.match(legacy)[0]);
 if(path.endsWith('.html')&&/<html\s+lang="id"/i.test(content))failures.push(path+': default locale');
}
if(failures.length){console.error(failures.join('\n'));process.exitCode=1;}
else console.log('PASS: known legacy-language markers absent from '+files.length+' reviewed files');
