import {readFileSync} from 'node:fs';
import * as core from '../installer/core.mjs';
async function runTests(core,studio,html){
 function err(name){const e=new Error(name);e.name=name;return e;}
 class Dir{
  constructor(name){this.kind='directory';this.name=name;this.items=new Map();}
  async getDirectoryHandle(name,opt={}){let x=this.items.get(name);if(!x&&opt.create){x=new Dir(name);this.items.set(name,x);}if(!x)throw err('NotFoundError');if(x.kind!=='directory')throw err('TypeMismatchError');return x;}
  async getFileHandle(name,opt={}){let x=this.items.get(name);if(!x&&opt.create){x={kind:'file',text:'',async createWritable(){return {write:async v=>{x.pending=v;},close:async()=>{x.text=x.pending;},abort:async()=>{delete x.pending;}};}};this.items.set(name,x);}if(!x)throw err('NotFoundError');if(x.kind!=='file')throw err('TypeMismatchError');return x;}
  async *values(){yield* this.items.values();}
 }
 const assert=(v,m)=>{if(!v)throw Error(m);};
 const rejects=async f=>{try{await f();return false;}catch{return true;}};
 const results=[];
 const test=async(name,fn)=>{try{await fn();results.push({name,pass:true});}catch(e){results.push({name,pass:false,error:e.message});}};
 const root=new Dir('My Game');
 const manifest=await root.getFileHandle('package.json',{create:true});manifest.text='original';
 await root.getDirectoryHandle('Assets',{create:true});
 await test('read-only detection',async()=>{const p=await core.inspectProject(root);assert(p.hints.join('|')==='JavaScript / web|Unity candidate','hints');assert(root.items.size===2&&!p.blocked,'mutation');});
 await test('install only three files',async()=>{await core.installProject(root,studio);const d=await root.getDirectoryHandle('YZ-Creator-Studio');assert(d.items.size===3,'file count');assert(d.items.get('index.html').text===studio,'source parity');assert(manifest.text==='original','manifest overwritten');assert(JSON.parse(d.items.get('project.json').text).mode==='offline','mode');});
 await test('repeat blocked',async()=>{const d=await root.getDirectoryHandle('YZ-Creator-Studio');d.items.get('index.html').text='custom';assert(await rejects(()=>core.installProject(root,studio)),'overwrite accepted');assert(d.items.get('index.html').text==='custom','overwrite');});
 await test('file collision blocked',async()=>{const r=new Dir('test');const f=await r.getFileHandle('YZ-Creator-Studio',{create:true});f.text='keep';assert((await core.inspectProject(r)).blocked,'not blocked');assert(await rejects(()=>core.installProject(r,studio)),'installed');assert(f.text==='keep','overwritten');});
 await test('permission denial fails closed',async()=>{const r=new Dir('test');r.getFileHandle=async()=>{throw err('NotAllowedError');};assert(await rejects(()=>core.installProject(r,studio)),'accepted');assert(r.items.size===0,'created');});
 await test('unknown engine accepted',async()=>{const r=new Dir('test');assert((await core.inspectProject(r)).hints.length===0,'false hint');await core.installProject(r,studio);assert(r.items.size===1,'extra files');});
 await test('invalid package rejected before writes',async()=>{const r=new Dir('test');assert(await rejects(()=>core.installProject(r,'wrong')),'accepted');assert(r.items.size===0,'created');});
 await test('concurrent nonempty target blocked',async()=>{const r=new Dir('test');const orig=r.getDirectoryHandle.bind(r);r.getDirectoryHandle=async(name,opt)=>{const d=await orig(name,opt);if(name==='YZ-Creator-Studio'&&opt?.create){const f=await d.getFileHandle('existing.txt',{create:true});f.text='keep';}return d;};assert(await rejects(()=>core.installProject(r,studio)),'accepted');const d=await orig('YZ-Creator-Studio');assert(d.items.size===1&&d.items.get('existing.txt').text==='keep','modified');});
 await test('embedded exact Studio and no literal nested script close',async()=>{const m=html.match(/const STUDIO=(.*);\nconst \$/);assert(m&&JSON.parse(m[1])===studio,'embedded mismatch');assert((html.match(/<\/script>/gi)||[]).length===1,'nested closing tag');});
 return results;
}
const studio=readFileSync(new URL('../studio/index.html',import.meta.url),'utf8');
const html=readFileSync(new URL('../installer/index.html',import.meta.url),'utf8');
const template=readFileSync(new URL('../installer/template.html',import.meta.url),'utf8');
const license=readFileSync(new URL('../LICENSE',import.meta.url),'utf8');
const notice='<!doctype html>\n<!--\nThis notice applies to the YZ Game Asset Toolkit software, not user projects, assets or third-party inputs.\n\n'+license+'-->\n';
if(!studio.startsWith(notice)||!html.startsWith(notice)||!template.startsWith(notice))throw Error('Standalone MIT notice missing or differs from LICENSE');
const source=readFileSync(new URL('../installer/core.mjs',import.meta.url),'utf8').replace(/\nexport \{inspectProject,installProject,installFiles\};\n$/,'');
const rebuilt=template.replace('/*__CORE__*/',()=>source).replace('/*__STUDIO__*/',()=>JSON.stringify(studio).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029'));
if(rebuilt!==html)throw Error('Generated installer is stale. Run npm run build:installer.');
console.log('PASS Studio, installer, and template exact standalone MIT notices');
const results=await runTests(core,studio,html);
for(const r of results)console.log(r.pass?'PASS':'FAIL',r.name,r.error??'');
if(results.some(r=>!r.pass))process.exitCode=1;
