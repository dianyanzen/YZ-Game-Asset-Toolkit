import * as api from '../adapters/sprite.mjs';
function runTests(api){
 const m={schema:1,id:'hero',width:32,height:16,frames:9,fps:12,atlas:{file:'atlas.png',order:'row-major',columns:8,rows:2}};
 const a=api.regions(m),p=api.phaserConfig(m),g=api.godotResource(m,'res://assets/atlas.png'),u=api.unityRegions(m);
 const reject=fn=>{try{fn();return false;}catch{return true;}};
 return [
 ['nine regions',a.length===9],
 ['row-major second row',a[8].x===0&&a[8].y===16],
 ['phaser excludes padding',p.animation.frames.length===9&&p.animation.frames[8].frame===8],
 ['phaser dimensions and fps',p.frameConfig.frameWidth===32&&p.frameConfig.frameHeight===16&&p.animation.frameRate===12],
 ['godot nine subresources',(g.match(/\[sub_resource/g)||[]).length===9],
 ['godot coordinates and loop',g.includes('Rect2(0, 16, 32, 16)')&&g.includes('"speed": 12.0')],
 ['unity bottom-left conversion',u.frames[0].y===16&&u.frames[8].y===0],
 ['unity sheet dims',u.textureWidth===256&&u.textureHeight===32],
 ['reject malformed layout',reject(()=>api.regions({...m,atlas:{...m.atlas,rows:1}}))],
 ['reject paths with traversal',reject(()=>api.godotResource(m,'res://../atlas.png'))],
 ['reject resource injection',reject(()=>api.godotResource(m,'res://x"\n/atlas.png'))],
 ['reject bad id',reject(()=>api.regions({...m,id:'../evil'}))],
 ['reject excessive count',reject(()=>api.regions({...m,frames:65}))]
 ].map(([name,pass])=>({name,pass}));
}
const results=runTests(api);for(const r of results)console.log(r.pass?'PASS':'FAIL',r.name);if(results.some(r=>!r.pass))process.exitCode=1;
