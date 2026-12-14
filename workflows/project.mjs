const RECIPES=['coin','tree','crop','crystal'];
const LIMITS=Object.freeze({assets:8,frames:16,minSize:16,maxSize:128,title:80,projectBytes:32768});
function validateProject(input){
 if(!input||input.format!=='yz-creator-project'||input.version!==1||typeof input.title!=='string'||!input.title.trim()||input.title.length>LIMITS.title||!Array.isArray(input.assets)||input.assets.length>LIMITS.assets)throw Error('Invalid creator project');
 const seen=new Set();
 const assets=input.assets.map(a=>{
  if(!a||typeof a.id!=='string'||!/^[a-z][a-z0-9_-]{0,39}$/.test(a.id)||seen.has(a.id)||!RECIPES.includes(a.recipe)||!Number.isInteger(a.size)||a.size<LIMITS.minSize||a.size>LIMITS.maxSize||!Number.isInteger(a.frames)||a.frames<1||a.frames>LIMITS.frames||!Number.isInteger(a.fps)||a.fps<1||a.fps>30||typeof a.color!=='string'||!/^#[0-9a-f]{6}$/i.test(a.color))throw Error('Invalid or duplicate asset recipe');
  seen.add(a.id);
  return {id:a.id,recipe:a.recipe,size:a.size,frames:a.frames,fps:a.fps,color:a.color.toLowerCase()};
 });
 return {format:'yz-creator-project',version:1,title:input.title.trim(),assets};
}
function newProject(title='My dream game'){
 return validateProject({format:'yz-creator-project',version:1,title,assets:[]});
}
function exampleProject(){
 return validateProject({format:'yz-creator-project',version:1,title:'My first farm',assets:[
 {id:'coin',recipe:'coin',size:64,frames:8,fps:8,color:'#e6b840'},
 {id:'tree',recipe:'tree',size:64,frames:8,fps:6,color:'#478f4e'},
 {id:'crop',recipe:'crop',size:64,frames:8,fps:6,color:'#70ba43'}]});
}
function makePlan(project){
 const p=validateProject(project);
 return p.assets.flatMap(a=>['generate','validate','atlas'].map(action=>({assetId:a.id,action})));
}
function recipeFrame(asset,index){
 const a=validateProject({format:'yz-creator-project',version:1,title:'Recipe',assets:[asset]}).assets[0];
 if(!Number.isInteger(index)||index<0||index>=a.frames)throw Error('Invalid frame');
 const phase=Math.sin(index/a.frames*Math.PI*2),v=a.size/32,rects=[];
 function r(x,y,w,h,fill){const left=Math.round(x*v),top=Math.round(y*v),right=Math.round((x+w)*v),bottom=Math.round((y+h)*v);rects.push({x:left,y:top,w:right-left,h:bottom-top,fill});}
 const c=a.color,shift=Math.round(phase*2);
 if(a.recipe==='coin'){
  const w=Math.max(4,Math.round(8+4*Math.cos(index/a.frames*Math.PI*2)));
  r(16-w,8,w*2,16,'#805325');r(16-w+1,9,w*2-2,14,c);r(15,11,2,10,'#fff0aa');
 }else if(a.recipe==='tree'){
  r(14,17,4,12,'#754f32');r(7+shift,9,18,12,c);r(10+shift,5,12,8,c);r(5+shift,13,6,7,c);r(22+shift,12,5,7,c);r(10+shift,8,5,3,'#a3cf76');
 }else if(a.recipe==='crop'){
  r(6,25,20,3,'#754f32');r(15,12,2,14,'#557d31');r(8+shift,13,8,5,c);r(17+shift,9,7,5,c);r(13,5+shift,6,8,'#f2c850');
 }else{
  const y=8+shift;r(13,y,6,17,c);r(10,y+4,12,9,c);r(14,y+2,2,12,'#dffaff');r(19,y+7,3,6,'#43658f');
 }
 return rects;
}
async function runWorkflow(project,handlers,{cancelled=()=>false,onStep=()=>{}}={}){
 const p=validateProject(project);
 if(!p.assets.length)throw Error('Add at least one asset');
 for(const name of ['generate','validate','atlas'])if(typeof handlers?.[name]!=='function')throw Error('Workflow handler missing');
 const completed=[];
 for(const asset of p.assets){
  let value;
  for(const action of ['generate','validate','atlas']){
   if(cancelled())return {status:'cancelled',completed};
   onStep({assetId:asset.id,action,status:'running'});
   try{
    value=await handlers[action](asset,value);
    if(value==null||value===false)throw Error('Step returned no valid result');
   }catch{
    onStep({assetId:asset.id,action,status:'failed'});
    return {status:'failed',assetId:asset.id,action,completed};
   }
   if(cancelled())return {status:'cancelled',completed};
   onStep({assetId:asset.id,action,status:'done'});
  }
  completed.push({assetId:asset.id,output:value});
 }
 return {status:'done',completed};
}

export {RECIPES,LIMITS,validateProject,newProject,exampleProject,makePlan,recipeFrame,runWorkflow};
