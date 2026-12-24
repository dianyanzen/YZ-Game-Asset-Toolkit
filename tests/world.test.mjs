import * as api from '../workflows/project.mjs';
function worldSuite(api){
 let p={...api.exampleProject(),world:api.makeWorld(4,4)};
 p=api.setTile(p,1,'place','tree');p=api.setTile(p,4,'place','coin');p=api.setTile(p,5,'place','crop');
 const state=api.newGame(p),down=api.movePlayer(p,state,'down'),right=api.movePlayer(p,down,'right');
 const rejects=f=>{try{f();return false;}catch{return true;}};
 return [
 ['empty map dimensions',p.world.tiles.length===16],
 ['start protected',rejects(()=>api.setTile(p,0,'place','coin'))],
 ['no start on asset',rejects(()=>api.setTile(p,1,'start'))],
 ['block tree',api.movePlayer(p,state,'right')===state],
 ['block map edge',api.movePlayer(p,state,'up')===state],
 ['coin collect',down.collected===1&&down.position===4&&down.tiles[4]===null],
 ['immutable state',state.tiles[4]==='coin'&&state.collected===0],
 ['finish objective',right.won&&right.collected===2],
 ['no moves after win',api.movePlayer(p,right,'down')===right],
 ['erase and set start',api.setTile(api.setTile(p,1,'erase'),1,'start').world.start===1],
 ['unknown reference rejected',rejects(()=>api.setTile(p,2,'place','unknown'))],
 ['delete in-use asset blocked',rejects(()=>api.validateProject({...p,assets:p.assets.filter(a=>a.id!=='tree')}))],
 ['malformed map blocked',rejects(()=>api.validateProject({...p,world:{...p.world,width:200}}))],
 ['roundtrip world',JSON.stringify(api.validateProject(JSON.parse(JSON.stringify(p))))===JSON.stringify(p)],
 ['legacy recipe project still valid',api.validateProject(api.exampleProject()).assets.length===3],
 ['invalid direction blocked',rejects(()=>api.movePlayer(p,state,'constructor'))],
 ['no-collectible sandbox not won',!api.movePlayer({...p,world:api.makeWorld(4,4)},api.newGame({...p,world:api.makeWorld(4,4)}),'down').won]
 ].map(([name,pass])=>({name,pass}));
}
const results=worldSuite(api);for(const r of results)console.log(r.pass?'PASS':'FAIL',r.name);if(results.some(r=>!r.pass))process.exitCode=1;
