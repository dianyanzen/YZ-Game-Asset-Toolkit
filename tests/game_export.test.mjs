import * as api from '../workflows/project.mjs';
import {readFileSync} from 'node:fs';
function checks(api){
 const sample=api.sampleWorld(api.exampleProject()),report=api.analyzeWorld(sample);
 let blocked={...api.exampleProject(),world:api.makeWorld(4,4)};
 blocked=api.setTile(blocked,1,'place','tree');blocked=api.setTile(blocked,4,'place','tree');blocked=api.setTile(blocked,5,'place','coin');
 const html=api.buildGameHtml({...sample,title:'</script><script>alert(1)</script>'});
 const reject=f=>{try{f();return false;}catch{return true;}};
 return [
 ['sample is completable',report.completable&&report.collectibles===5],
 ['blocked route detected',api.analyzeWorld(blocked).unreachable[0]===5&&!api.analyzeWorld(blocked).completable],
 ['impossible game export blocked',reject(()=>api.buildGameHtml(blocked))],
 ['title cannot inject script',(html.match(/<\/script>/gi)||[]).length===1&&!html.includes('<script>alert(1)')],
 ['standalone CSP',html.includes("connect-src 'none'")],
 ['export script compiles',(()=>{try{Function(html.match(/<script>([\s\S]*?)<\/script>/)[1]);return true;}catch{return false;}})()],
 ['empty world supported',api.analyzeWorld({...sample,world:api.makeWorld()}).completable],
 ['sample export deterministic',api.buildGameHtml(sample)===api.buildGameHtml(sample)]
 ].map(([name,pass])=>({name,pass}));
}
const results=checks(api);for(const r of results)console.log(r.pass?'PASS':'FAIL',r.name);if(results.some(r=>!r.pass))process.exitCode=1;
const sample=JSON.parse(readFileSync(new URL('../examples/collect-explore.yz.json',import.meta.url),'utf8'));
if(api.buildGameHtml(sample)!==readFileSync(new URL('../examples/collect-explore.html',import.meta.url),'utf8'))throw Error('Sample export drift');
const license=readFileSync(new URL('../LICENSE',import.meta.url),'utf8');
const notice='<!doctype html>\n<!--\nThis notice applies to the YZ Game Asset Toolkit software, not user projects, assets or third-party inputs.\n\n'+license+'-->\n';
const studio=readFileSync(new URL('../studio/index.html',import.meta.url),'utf8');
const start=studio.indexOf('const GAME_RUNTIME_NOTICE=');
const end=studio.indexOf("const panel=document.createElement('section');",start);
if(start<0||end<=start)throw Error('Embedded workflow not found');
const browserExport=Function('project',studio.slice(start,end)+'\nreturn buildGameHtml(project);');
for(const p of [sample,{...sample,title:'Creator-owned game'},{...sample,title:'</script><script>alert(1)</script>'}]){
 const exported=api.buildGameHtml(p);
 if(!exported.startsWith(notice)||browserExport(p)!==exported)throw Error('Standalone game notice or embedded runtime drift');
}
console.log('PASS game export, example, and browser workflow preserve exact toolkit MIT notice');
