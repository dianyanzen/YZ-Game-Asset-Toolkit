const FOLDER='YZ-Creator-Studio';
const MARKERS=[['project.godot','file','Godot'],['package.json','file','JavaScript / web'],['Assets','directory','Unity candidate'],['GameMaker','directory','GameMaker candidate']];
async function exists(parent,name,kind){
  try { await (kind==='file'?parent.getFileHandle(name):parent.getDirectoryHandle(name)); return true; }
  catch(e){ if(e.name==='NotFoundError'||e.name==='TypeMismatchError')return false; throw e; }
}
async function occupied(parent,name){
  return await exists(parent,name,'directory')||await exists(parent,name,'file');
}
async function inspectProject(root){
  if(!root||root.kind!=='directory')throw Error('Choose a project folder.');
  const hints=[];
  for(const [name,kind,label] of MARKERS)if(await exists(root,name,kind))hints.push(label);
  return {folder:root.name,hints,blocked:await occupied(root,FOLDER),files:['index.html','project.json','START-HERE.txt']};
}
function installFiles(studio,hints){
  return [['index.html',studio],['project.json',JSON.stringify({schema:1,mode:'offline',export:'manual',detected:hints},null,2)+'\n'],['START-HERE.txt','Open index.html in a compatible browser. Buka index.html di browser. Create or import sprites, then export the ZIP. Extract assets manually into your game folder. No existing game files should be edited.\n']];
}
async function installProject(root,studio){
  if(typeof studio!=='string'||!studio.startsWith('<!doctype html>'))throw Error('Studio package is invalid.');
  const plan=await inspectProject(root);
  if(plan.blocked)throw Error('YZ-Creator-Studio already exists. Nothing overwritten.');
  // The browser File System Access API has no exclusive mkdir primitive.
  // Check again immediately before creation; do not use a concurrently modified project.
  if(await occupied(root,FOLDER))throw Error('Destination already exists.');
  const target=await root.getDirectoryHandle(FOLDER,{create:true});
  for await(const item of target.values())throw Error('Destination is not empty. Nothing overwritten.');
  for(const [name,content] of installFiles(studio,plan.hints)){
    if(await occupied(target,name))throw Error('Destination changed; installation stopped.');
    const file=await target.getFileHandle(name,{create:true});
    const writable=await file.createWritable();
    try{await writable.write(content);await writable.close();}
    catch(e){try{await writable.abort();}catch{}throw e;}
  }
  return plan;
}

export {inspectProject,installProject,installFiles};
