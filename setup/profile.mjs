function profileHardware(facts){
 const cores=Number.isInteger(facts?.cores)&&facts.cores>0?Math.min(facts.cores,128):null;
 const ramGiB=typeof facts?.ramGiB==='number'&&Number.isFinite(facts.ramGiB)&&facts.ramGiB>0?facts.ramGiB:null;
 const available=typeof facts?.availableGiB==='number'&&Number.isFinite(facts.availableGiB)&&facts.availableGiB>=0?facts.availableGiB:null;
 const gpu=facts?.gpuVerified===true;
 const level=cores===null||ramGiB===null||ramGiB<6||cores<4||(available!==null&&available<2)?'lite':ramGiB<12||cores<8||(available!==null&&available<4)?'standard':'advanced';
 const ceilings={lite:[1,64,16],standard:[2,128,32],advanced:[4,256,64]}[level];
 const workers=Math.max(1,Math.min(ceilings[0],Math.floor((cores??2)/2)));
 return {profile:level,cores,ramGiB,availableGiB:available,workers,previewSize:ceilings[1],maxSuggestedFrames:ceilings[2],gpuAvailable:gpu,execution:'cpu',memoryUnknown:ramGiB===null,estimated:true};
}
const components=[
 {id:'studio',name:'Creator Studio',required:true,kind:'built-in',source:null},
 {id:'blender',name:'Blender',required:false,kind:'optional',source:'https://www.blender.org/download/'},
 {id:'ollama',name:'Ollama',required:false,kind:'optional',source:'https://ollama.com/download'},
 {id:'rust',name:'Rust',required:false,kind:'developer',source:'https://www.rust-lang.org/tools/install'}
];
function dependencyPlan(requested,inventory,approvedPackages){
 if(!Array.isArray(requested)||requested.some(id=>!components.some(c=>c.id===id)))throw Error('Unknown dependency');
 return components.filter(c=>c.required||requested.includes(c.id)).map(c=>{
   const state=inventory?.[c.id];
   if(c.id==='studio'||(state?.verified===true&&state?.compatible===true))return {id:c.id,status:'ready',action:'none'};
   const pkg=approvedPackages?.[c.id];
   // Metadata alone does not authorize download or execute code.
   const reviewed=Boolean(pkg&&pkg.reviewed===true&&typeof pkg.version==='string'&&pkg.version.length>0&&/^[a-f0-9]{64}$/.test(pkg.sha256??'')&&pkg.platform===state?.platform&&state?.platform&&pkg.licenseApproved===true);
   return {id:c.id,status:reviewed?'reviewed-package-candidate':'needs-review',action:'manual-official-download',source:c.source,autoExecute:false};
 });
}

export {profileHardware,dependencyPlan,components};
