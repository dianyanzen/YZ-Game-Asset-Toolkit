import {readFileSync,writeFileSync} from 'node:fs';
function buildInstaller(template,core,studio){return template.replace('/*__CORE__*/',()=>core).replace('/*__STUDIO__*/',()=>JSON.stringify(studio).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029'));}
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const core=read('./core.mjs').replace(/\nexport \{inspectProject,installProject,installFiles\};\n$/,'\n');
const html=buildInstaller(read('./template.html'),core,read('../studio/index.html'));
writeFileSync(new URL('./index.html',import.meta.url),html);
