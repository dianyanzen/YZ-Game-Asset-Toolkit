const panel=document.createElement('section');
panel.id='creator-project';panel.style.margin='16px 0';
panel.innerHTML='<h2>Project & assets</h2><p>Build a list of assets, then create all the animations and sprite sheets together. Everything stays on your device.</p><label>Project name <input id="yzTitle" maxlength="80" value="My dream game"></label><button id="yzExample">Try the farm example</button><button id="yzNew">New project</button><button id="yzSave">Save project</button><label>Open project <input id="yzFile" type="file" accept=".json,application/json"></label><button id="yzOpen">Open file</button><h3>Your assets</h3><div id="yzAssets"></div><details open><summary>Add or edit an asset</summary><label>Asset ID <input id="yzId" value="coin" maxlength="40"></label><label>Asset type <select id="yzRecipe"><option value="coin">Coin</option><option value="tree">Tree</option><option value="crop">Crop</option><option value="crystal">Crystal</option></select></label><label>Color <input id="yzColor" type="color" value="#e6b840"></label><label>Size (pixels) <input id="yzSize" type="number" min="16" max="128" value="64"></label><label>Frame <input id="yzFrames" type="number" min="1" max="16" value="8"></label><label>FPS <input id="yzFps" type="number" min="1" max="30" value="8"></label><button id="yzAdd">Add asset</button><button id="yzReplace" disabled>Save asset changes</button><button id="yzRemove" disabled>Remove selected asset</button></details><h3>Create assets automatically</h3><p id="yzPlan"></p><button id="yzRun" disabled>Create & download all assets</button><button id="yzCancel" disabled>Cancel</button><button id="yzEdit" disabled>Edit in Animation</button><progress id="yzProgress" value="0" max="1" style="width:100%;display:block"></progress><p id="yzMessage" role="status" aria-live="polite">Try the farm example or add your own asset.</p><small>A recipe project saves asset settings, not your pixel edits. Save edited animations separately. Create up to 8 assets at a time. Your game files are not changed.</small>';
document.querySelector('main').before(panel);
const q=id=>panel.querySelector('#'+id);
let project=newProject(),selected=null,working=false,cancel=false;
function msg(text){q('yzMessage').textContent=text;}
function readInt(id){return q(id).valueAsNumber;}
function syncTitle(){project=validateProject({...project,title:q('yzTitle').value});}
function assetInput(){return {id:q('yzId').value.trim(),recipe:q('yzRecipe').value,color:q('yzColor').value,size:readInt('yzSize'),frames:readInt('yzFrames'),fps:readInt('yzFps')};}
function choose(asset){selected=asset.id;q('yzId').value=asset.id;q('yzRecipe').value=asset.recipe;q('yzColor').value=asset.color;q('yzSize').value=asset.size;q('yzFrames').value=asset.frames;q('yzFps').value=asset.fps;render();}
function render(){
 const list=q('yzAssets');list.replaceChildren();
 for(const a of project.assets){
  const button=document.createElement('button');button.type='button';button.textContent=(selected===a.id?'✓ ':'')+a.id+' · '+a.recipe+' · '+a.frames+' frames';button.disabled=working;button.setAttribute('aria-pressed',String(selected===a.id));button.onclick=()=>choose(a);list.append(button);
 }
 if(!project.assets.length)list.textContent='No assets yet.';
 q('yzPlan').textContent=project.assets.length+' assets · '+makePlan(project).length+' steps: create → check → pack.';
 for(const id of ['yzTitle','yzExample','yzNew','yzSave','yzFile','yzOpen','yzId','yzRecipe','yzColor','yzSize','yzFrames','yzFps','yzAdd','yzReplace','yzRemove','yzRun','yzEdit'])q(id).disabled=working;
 q('yzAdd').disabled=working||project.assets.length>=LIMITS.assets;
 for(const id of ['yzReplace','yzRemove','yzEdit'])q(id).disabled=working||!selected;
 q('yzRun').disabled=working||!project.assets.length;q('yzCancel').disabled=!working;
}
function safely(fn){return async()=>{if(working)return;try{await fn();}catch(e){msg('Could not continue: '+e.message);}finally{render();}};}
function setProject(p){project=validateProject(p);selected=null;q('yzTitle').value=project.title;q('yzProgress').value=0;render();}
function confirmReplace(){return !project.assets.length||window.confirm('Replace this project? Save your current work first if you want to keep it.');}
q('yzExample').onclick=safely(()=>{if(confirmReplace()){setProject(exampleProject());msg('The example is ready. Create the assets or design a map next.');}});
q('yzNew').onclick=safely(()=>{if(confirmReplace()){setProject(newProject());msg('Your new project is ready.');}});
q('yzAdd').onclick=safely(()=>{syncTitle();const a=assetInput();project=validateProject({...project,assets:[...project.assets,a]});choose(project.assets.at(-1));msg('Asset added.');});
q('yzReplace').onclick=safely(()=>{syncTitle();const a=assetInput();project=validateProject({...project,assets:project.assets.map(x=>x.id===selected?a:x)});choose(a);msg('Asset settings saved.');});
q('yzRemove').onclick=safely(()=>{syncTitle();project=validateProject({...project,assets:project.assets.filter(x=>x.id!==selected)});selected=null;msg('Asset removed from this project. Your game files are unchanged.');});
q('yzSave').onclick=safely(()=>{syncTitle();download(new Blob([JSON.stringify(project,null,2)],{type:'application/json'}),'creator-project.yz.json');msg('Project downloaded. Keep this file to reopen your work.');});
q('yzOpen').onclick=safely(async()=>{const f=q('yzFile').files[0];if(!f||f.size>LIMITS.projectBytes)throw Error('Choose a recipe project JSON file up to 32 KiB.');working=true;render();let p;try{p=validateProject(JSON.parse(await f.text()));}finally{working=false;}if(confirmReplace()){setProject(p);msg('Project opened.');}});
function generatedFrames(a){
 return Array.from({length:a.frames},(_,i)=>{const c=canvas(a.size,a.size),g=c.getContext('2d');g.imageSmoothingEnabled=false;for(const r of recipeFrame(a,i)){g.fillStyle=r.fill;g.fillRect(r.x,r.y,r.w,r.h);}return c;});
}
function verifyFrames(a,images){
 if(images.length!==a.frames)throw Error('Missing frames');
 for(const c of images){
  if(c.width!==a.size||c.height!==a.size)throw Error('Invalid frame size');
  const pixels=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let visible=false;
  for(let i=3;i<pixels.length;i+=4)if(pixels[i]){visible=true;break;}
  if(!visible)throw Error('Transparent frame');
 }
 return images;
}
function packAtlas(a,images){
 const columns=Math.min(8,a.frames),rows=Math.ceil(a.frames/columns),c=canvas(columns*a.size,rows*a.size),g=c.getContext('2d');
 images.forEach((f,i)=>g.drawImage(f,(i%columns)*a.size,Math.floor(i/columns)*a.size));
 const meta={schema:1,id:a.id,width:a.size,height:a.size,frames:a.frames,fps:a.fps,source:'procedural',atlas:{file:'atlas.png',columns,rows,order:'row-major'}};
 return new Promise((resolve,reject)=>c.toBlob(blob=>blob?resolve({blob,meta}):reject(Error('PNG encoding failed')),'image/png'));
}
const yieldUI=()=>new Promise(resolve=>setTimeout(resolve,0));
q('yzEdit').onclick=safely(()=>{const a=project.assets.find(a=>a.id===selected);if(!a||busy)throw Error('Wait for the current animation task to finish.');if(frames.length&&!window.confirm('Replace the current animation? Save it first if you want to keep it.'))return;const images=verifyFrames(a,generatedFrames(a));commit(images,'procedural');$('fps').value=a.fps;backupSoon();if(typeof window.yzNavigate==='function')window.yzNavigate('animation');else document.querySelector('main').scrollIntoView({behavior:'smooth'});msg('Asset opened in Animation. Save pixel edits separately.');});
q('yzRun').onclick=safely(async()=>{
 syncTitle();working=true;cancel=false;render();
 const progress=q('yzProgress');progress.max=makePlan(project).length;progress.value=0;
 try{
  const result=await runWorkflow(project,{
   generate:async a=>{await yieldUI();return generatedFrames(a);},
   validate:async(a,images)=>{await yieldUI();return verifyFrames(a,images);},
   atlas:async(a,images)=>{await yieldUI();return packAtlas(a,images);}
  },{cancelled:()=>cancel,onStep:s=>{if(s.status==='done')progress.value++;msg(s.assetId+' — '+s.action+' · '+s.status);}});
  if(result.status!=='done'||cancel){msg(result.status==='failed'?'Stopped at '+result.assetId+' / '+result.action+'. No ZIP was downloaded.':'Cancelled. Your project is still open.');return;}
  const entries=[['creator-project.yz.json',new Blob([JSON.stringify(project,null,2)])],['START-HERE.txt',new Blob(['Every asset folder contains atlas.png and metadata.json. Import manually into your game. Reopen creator-project.yz.json in Project Studio to regenerate recipes. No engine files are changed.\n'])]];
  for(const item of result.completed){entries.push([item.assetId+'/atlas.png',item.output.blob],[item.assetId+'/metadata.json',new Blob([JSON.stringify(item.output.meta,null,2)])]);}
  msg('Packing your files…');await yieldUI();if(cancel){msg('Cancelled. No ZIP was downloaded.');return;}
  const bundle=await zipStore(entries);if(cancel){msg('Cancelled. No ZIP was downloaded.');return;}download(bundle,'YZ-project-assets.zip');msg('Done: '+result.completed.length+' assets checked and packed in one ZIP.');
 }finally{working=false;render();}
});
q('yzCancel').onclick=()=>{cancel=true;msg('Finishing the current step before cancelling…');};
render();

// Small no-code collect/explore template sharing the recipe project.
const worldBox=document.createElement('div');
worldBox.innerHTML='<h3>World & game</h3><p>Click tiles to build a small game world. Trees block movement; other objects can be collected.</p><button id="yzMapNew">Create empty map</button><button id="yzMapSample">Try an example map</button><label>Map tool <select id="yzMapTool"><option value="place">Place object</option><option value="erase">Erase object</option><option value="start">Set player start</option></select></label><label>Object to place <select id="yzMapAsset"></select></label><p id="yzMapReport" role="status"></p><div id="yzMapGrid" style="display:grid;gap:3px;max-width:520px"></div><button id="yzGamePlay">Play test</button><button id="yzGameExport">Download playable game</button><canvas id="yzGameCanvas" tabindex="0" hidden aria-label="Game preview" style="width:min(100%,480px);height:auto;aspect-ratio:auto;object-fit:contain"></canvas><p id="yzGameStatus" role="status"></p><div id="yzGameControls" hidden><button data-move="up">↑ Up</button><button data-move="left">← Left</button><button data-move="down">↓ Down</button><button data-move="right">→ Right</button></div><small>The downloaded HTML game works offline. This template supports collecting and exploring; custom rules, quests, physics and engine scene export are not available yet.</small>';
panel.append(worldBox);
const wq=id=>worldBox.querySelector('#'+id);
let game=null;
function gameRefresh(){
 if(!game)return;
 drawGame(wq('yzGameCanvas'),project,game);
 wq('yzGameStatus').textContent=game.won?'You collected every item!':'Collected: '+game.collected+' / '+game.total+(game.total===0?' · Explore mode':'');
}
function resetPreview(){
 game=null;wq('yzGameCanvas').hidden=true;wq('yzGameControls').hidden=true;wq('yzGameStatus').textContent='';
}
const priorRender=render;
render=function(){
 priorRender();
 const select=wq('yzMapAsset'),old=select.value;select.replaceChildren();
 for(const asset of project.assets){const opt=document.createElement('option');opt.value=asset.id;opt.textContent=asset.id;select.append(opt);}
 if(project.assets.some(a=>a.id===old))select.value=old;
 const grid=wq('yzMapGrid');grid.replaceChildren();
 if(project.world){
  grid.style.gridTemplateColumns='repeat('+project.world.width+',minmax(0,1fr))';
  project.world.tiles.forEach((id,i)=>{
   const b=document.createElement('button');b.type='button';b.style.cssText='margin:0;padding:4px;min-height:40px;min-width:0;overflow:hidden;text-overflow:ellipsis;background:'+(i===project.world.start?'#ffc775':id?'#8de0b1':'#354650')+';color:'+(id||i===project.world.start?'#10251d':'#edf3f6');
   b.textContent=i===project.world.start?'P':id||'·';b.title='Tile '+i+': '+(i===project.world.start?'Player':id||'Empty');b.setAttribute('aria-label',b.title);b.disabled=working;b.onclick=safely(()=>{syncTitle();project=setTile(project,i,wq('yzMapTool').value,select.value);resetPreview();msg('Map updated.');});grid.append(b);
  });
 }else grid.textContent='No map yet.';
 for(const id of ['yzMapNew','yzMapSample','yzMapTool','yzMapAsset','yzGamePlay','yzGameExport'])wq(id).disabled=working;
 const report=project.world?analyzeWorld(project):null;
 wq('yzMapReport').textContent=report?(report.completable?'All items can be reached: '+report.collectibles+' items.':'Some items are blocked. Clear a path to tiles '+report.unreachable.join(', ')+'.'):'Create a map to check whether every item can be reached.';
 wq('yzGamePlay').disabled=working||!project.world;wq('yzGameExport').disabled=working||!report?.completable;
};
const priorSetProject=setProject;setProject=function(p){resetPreview();priorSetProject(p);};
for(const id of ['yzAdd','yzReplace','yzRemove']){const handler=q(id).onclick;q(id).onclick=async()=>{if(working)return;resetPreview();await handler();};}
function canReplaceMap(){return !project.world||window.confirm('Replace the current map?');}
wq('yzMapNew').onclick=safely(()=>{syncTitle();if(canReplaceMap()){project=validateProject({...project,world:makeWorld()});resetPreview();msg('Empty map created.');}});
wq('yzMapSample').onclick=safely(()=>{
 syncTitle();if(!project.assets.length)throw Error('Add an asset or try the farm example first.');
 if(!canReplaceMap())return;
 project=sampleWorld(project);resetPreview();msg('Example map created. Play test it or download the game.');
});
wq('yzGamePlay').onclick=safely(()=>{syncTitle();game=newGame(project);wq('yzGameCanvas').hidden=false;wq('yzGameControls').hidden=false;gameRefresh();});
for(const b of wq('yzGameControls').querySelectorAll('button'))b.onclick=()=>{if(working||!game)return;try{game=movePlayer(project,game,b.dataset.move);gameRefresh();}catch(e){msg('Play test stopped: '+e.message);resetPreview();}};
wq('yzGameCanvas').addEventListener('keydown',e=>{if(working||!game)return;const d={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'}[e.key];if(d){e.preventDefault();game=movePlayer(project,game,d);gameRefresh();}});
wq('yzGameExport').onclick=safely(()=>{
 syncTitle();const p=validateProject(project);if(!p.world)throw Error('Create a map first.');
 const html=buildGameHtml(p);
 download(new Blob([html],{type:'text/html'}),'YZ-playable-game.html');msg('Game downloaded. Open the HTML file in your browser to play offline.');
});
render();
