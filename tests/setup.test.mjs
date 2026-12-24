import * as api from '../setup/profile.mjs';
function tests(api){
 const a=api.profileHardware({cores:2,ramGiB:4}),b=api.profileHardware({cores:4,ramGiB:8}),c=api.profileHardware({cores:32,ramGiB:64,gpuVerified:true}),d=api.profileHardware({cores:32,ramGiB:64,availableGiB:1});
 const plan=api.dependencyPlan(['blender'],{},{}),ready=api.dependencyPlan(['blender'],{blender:{verified:true,compatible:true}},{});
 return [['lite limits',a.profile==='lite'&&a.workers===1],['standard limits',b.profile==='standard'&&b.workers===2],['GPU not automatic',c.gpuAvailable&&c.execution==='cpu'],['low available memory',d.profile==='lite'],['unknown conservative',api.profileHardware({}).profile==='lite'],['bounded high core',c.workers===4],['core always ready',plan[0].status==='ready'],['no unreviewed execution',plan[1].status==='needs-review'&&plan[1].autoExecute===false],['existing reviewed install',ready[1].status==='ready'],['license gate',api.dependencyPlan(['blender'],{blender:{platform:'win32'}},{blender:{reviewed:true,version:'x',sha256:'a'.repeat(64),platform:'win32'}})[1].status==='needs-review'],['invalid input',(()=>{try{api.dependencyPlan(['bad'],{},{});return false;}catch{return true;}})()]].map(([name,pass])=>({name,pass}));
}
const results=tests(api);for(const r of results)console.log(r.pass?'PASS':'FAIL',r.name);if(results.some(r=>!r.pass))process.exitCode=1;
