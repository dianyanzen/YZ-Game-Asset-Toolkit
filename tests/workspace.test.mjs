import * as api from '../studio/workspaces.mjs';
function testRoutes(api){
 const {WORKSPACES:w,ALL_PANELS:p,workspaceFor:get}=api;
 return [
 ['unique workspace IDs',new Set(w.map(r=>r.id)).size===w.length],
 ['home is default',get('unknown').id==='start'],
 ['home only relevant tools',get('start').panels.includes('welcome')&&!get('start').panels.includes('creator-project')&&!get('start').panels.includes('provider-catalog')],
 ['world independent of project view',get('world').panels.includes('world-workspace')&&!get('world').panels.includes('creator-project')],
 ['pixel keeps animation and history',get('pixel').panels.includes('pixel-studio')&&get('pixel').panels.includes('sprite-lab')&&get('pixel').panels.includes('animation-history')],
 ['export keeps frame controls',get('export').panels.includes('sprite-lab')&&get('export').panels.includes('engine-export')],
 ['settings includes provider catalog',get('settings').panels.includes('provider-catalog')],
 ['all tools complete',p.length===8&&get('all').panels.length===p.length&&p.every(id=>get('all').panels.includes(id))]
 ].map(([name,pass])=>({name,pass}));
}
const results=testRoutes(api);for(const r of results)console.log(r.pass?'PASS':'FAIL',r.name);if(results.some(r=>!r.pass))process.exitCode=1;
