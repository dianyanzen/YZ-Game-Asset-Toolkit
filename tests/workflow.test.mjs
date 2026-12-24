import * as api from '../workflows/project.mjs';
async function suite(api){
 const p=api.exampleProject(),log=[];
 const reject=f=>{try{f();return false;}catch{return true;}};
 const cases=[
 ['empty project',api.newProject().assets.length===0],
 ['example project',p.assets.length===3],
 ['portable roundtrip',JSON.stringify(api.validateProject(JSON.parse(JSON.stringify(p))))===JSON.stringify(p)],
 ['plan steps',api.makePlan(p).length===9],
 ['duplicate id rejected',reject(()=>api.validateProject({...p,assets:[p.assets[0],p.assets[0]]}))],
 ['unsafe id rejected',reject(()=>api.validateProject({...p,assets:[{...p.assets[0],id:'../x'}]}))],
 ['unknown recipe rejected',reject(()=>api.validateProject({...p,assets:[{...p.assets[0],recipe:'script'}]}))],
 ['frame budget',reject(()=>api.validateProject({...p,assets:[{...p.assets[0],frames:17}]}))],
 ['size budget',reject(()=>api.validateProject({...p,assets:[{...p.assets[0],size:129}]}))],
 ['asset budget',reject(()=>api.validateProject({...p,assets:Array.from({length:9},(_,i)=>({...p.assets[0],id:'a'+i}))}))],
 ['bad color rejected',reject(()=>api.validateProject({...p,assets:[{...p.assets[0],color:'url(test)'}]}))],
 ['unknown project fields discarded',!('apiKey' in api.validateProject({...p,apiKey:'fake'}))],
 ['invalid index rejected',reject(()=>api.recipeFrame(p.assets[0],8))],
 ['deterministic recipe',JSON.stringify(api.recipeFrame(p.assets[0],2))===JSON.stringify(api.recipeFrame(p.assets[0],2))],
 ['recipes stay in bounds',api.RECIPES.every(recipe=>[16,64,128].every(size=>Array.from({length:16},(_,i)=>api.recipeFrame({...p.assets[0],recipe,size,frames:16},i)).flat().every(r=>r.x>=0&&r.y>=0&&r.w>0&&r.h>0&&r.x+r.w<=size&&r.y+r.h<=size)))],
 ];
 const h={generate:async a=>{log.push(a.id+':generate');return a.id},validate:async(a,v)=>{log.push(a.id+':validate');return v},atlas:async(a,v)=>{log.push(a.id+':atlas');return {id:v}}};
 const good=await api.runWorkflow(p,h);cases.push(['sequential full workflow',good.status==='done'&&good.completed.length===3&&log.join('|')===api.makePlan(p).map(x=>x.assetId+':'+x.action).join('|')]);
 const fail=await api.runWorkflow(p,{...h,validate:async()=>false});cases.push(['failure stops export',fail.status==='failed'&&fail.action==='validate'&&fail.completed.length===0]);
 let stop=false;const cancelled=await api.runWorkflow(p,{...h,generate:async a=>{stop=true;return a.id}},{cancelled:()=>stop});cases.push(['cancel before next step',cancelled.status==='cancelled'&&cancelled.completed.length===0]);
 let emptyRejected=false;try{await api.runWorkflow(api.newProject(),h)}catch{emptyRejected=true}cases.push(['empty workflow rejected',emptyRejected]);
 return cases.map(([name,pass])=>({name,pass}));
}
const results=await suite(api);for(const r of results)console.log(r.pass?'PASS':'FAIL',r.name);if(results.some(r=>!r.pass))process.exitCode=1;
