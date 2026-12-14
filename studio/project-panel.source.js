const panel=document.createElement('section');
panel.id='creator-project';panel.style.margin='16px 0';
panel.innerHTML='<h2>Project Studio / Proyek game</h2><p>Buat daftar aset, lalu hasilkan semua animasi dan atlas sekaligus. Semua proses lokal.</p><label>Nama proyek / Project name <input id="yzTitle" maxlength="80" value="My dream game"></label><button id="yzExample">Muat contoh pertanian</button><button id="yzNew">Proyek baru</button><button id="yzSave">Simpan proyek</button><label>Buka proyek <input id="yzFile" type="file" accept=".json,application/json"></label><button id="yzOpen">Buka file</button><h3>Daftar aset / Asset list</h3><div id="yzAssets"></div><details open><summary>Tambah atau ubah aset / Add or edit</summary><label>Nama aset <input id="yzId" value="coin" maxlength="40"></label><label>Jenis aset <select id="yzRecipe"><option value="coin">Koin / Coin</option><option value="tree">Pohon / Tree</option><option value="crop">Tanaman / Crop</option><option value="crystal">Kristal / Crystal</option></select></label><label>Warna <input id="yzColor" type="color" value="#e6b840"></label><label>Ukuran <input id="yzSize" type="number" min="16" max="128" value="64"></label><label>Frame <input id="yzFrames" type="number" min="1" max="16" value="8"></label><label>FPS <input id="yzFps" type="number" min="1" max="30" value="8"></label><button id="yzAdd">Tambah aset</button><button id="yzReplace" disabled>Simpan perubahan aset</button><button id="yzRemove" disabled>Hapus aset terpilih</button></details><h3>Workflow otomatis</h3><p id="yzPlan"></p><button id="yzRun" disabled>Jalankan dan unduh semua aset</button><button id="yzCancel" disabled>Batalkan</button><button id="yzEdit" disabled>Buka aset di Sprite Lab</button><progress id="yzProgress" value="0" max="1" style="width:100%;display:block"></progress><p id="yzMessage" role="status" aria-live="polite">Mulai dengan contoh pertanian atau tambahkan aset.</p><small>Proyek resep menyimpan parameter, bukan perubahan piksel di Sprite Lab. Simpan file animasi Sprite Lab secara terpisah. Maksimal 8 aset per batch; tidak ada perubahan otomatis ke proyek game Anda.</small>';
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
 if(!project.assets.length)list.textContent='Belum ada aset.';
 q('yzPlan').textContent=project.assets.length+' aset · '+makePlan(project).length+' langkah: buat → validasi → atlas.';
 for(const id of ['yzTitle','yzExample','yzNew','yzSave','yzFile','yzOpen','yzId','yzRecipe','yzColor','yzSize','yzFrames','yzFps','yzAdd','yzReplace','yzRemove','yzRun','yzEdit'])q(id).disabled=working;
 q('yzAdd').disabled=working||project.assets.length>=LIMITS.assets;
 for(const id of ['yzReplace','yzRemove','yzEdit'])q(id).disabled=working||!selected;
 q('yzRun').disabled=working||!project.assets.length;q('yzCancel').disabled=!working;
}
function safely(fn){return async()=>{if(working)return;try{await fn();}catch(e){msg('Tidak dapat melanjutkan: '+e.message);}finally{render();}};}
function setProject(p){project=validateProject(p);selected=null;q('yzTitle').value=project.title;q('yzProgress').value=0;render();}
function confirmReplace(){return !project.assets.length||window.confirm('Ganti daftar resep saat ini? Simpan proyek terlebih dahulu jika diperlukan.');}
q('yzExample').onclick=safely(()=>{if(confirmReplace()){setProject(exampleProject());msg('Contoh siap. Klik Jalankan dan unduh semua aset.');}});
q('yzNew').onclick=safely(()=>{if(confirmReplace()){setProject(newProject());msg('Proyek kosong siap.');}});
q('yzAdd').onclick=safely(()=>{syncTitle();const a=assetInput();project=validateProject({...project,assets:[...project.assets,a]});choose(project.assets.at(-1));msg('Aset ditambahkan.');});
q('yzReplace').onclick=safely(()=>{syncTitle();const a=assetInput();project=validateProject({...project,assets:project.assets.map(x=>x.id===selected?a:x)});choose(a);msg('Resep aset diperbarui.');});
q('yzRemove').onclick=safely(()=>{syncTitle();project=validateProject({...project,assets:project.assets.filter(x=>x.id!==selected)});selected=null;msg('Resep aset dihapus. File game tidak diubah.');});
q('yzSave').onclick=safely(()=>{syncTitle();download(new Blob([JSON.stringify(project,null,2)],{type:'application/json'}),'creator-project.yz.json');msg('Proyek resep disimpan.');});
q('yzOpen').onclick=safely(async()=>{const f=q('yzFile').files[0];if(!f||f.size>LIMITS.projectBytes)throw Error('Pilih file proyek JSON yang valid (maksimum 32 KiB).');const p=validateProject(JSON.parse(await f.text()));if(confirmReplace()){setProject(p);msg('Proyek dibuka kembali.');}});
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
q('yzEdit').onclick=safely(()=>{const a=project.assets.find(a=>a.id===selected);if(!a||busy)throw Error('Sprite Lab sedang digunakan.');if(frames.length&&!window.confirm('Ganti animasi aktif di Sprite Lab? Simpan animasi lama terlebih dahulu jika diperlukan.'))return;const images=verifyFrames(a,generatedFrames(a));commit(images,'procedural');$('fps').value=a.fps;backupSoon();document.querySelector('main').scrollIntoView({behavior:'smooth'});msg('Aset dibuka di Sprite Lab. Perubahan piksel disimpan terpisah.');});
q('yzRun').onclick=safely(async()=>{
 syncTitle();working=true;cancel=false;render();
 const progress=q('yzProgress');progress.max=makePlan(project).length;progress.value=0;
 try{
  const result=await runWorkflow(project,{
   generate:async a=>{await yieldUI();return generatedFrames(a);},
   validate:async(a,images)=>{await yieldUI();return verifyFrames(a,images);},
   atlas:async(a,images)=>{await yieldUI();return packAtlas(a,images);}
  },{cancelled:()=>cancel,onStep:s=>{if(s.status==='done')progress.value++;msg(s.assetId+' — '+s.action+' · '+s.status);}});
  if(result.status!=='done'||cancel){msg(result.status==='failed'?'Workflow berhenti di '+result.assetId+' / '+result.action+'. Tidak ada ZIP yang dibuat.':'Dibatalkan. Proyek resep tetap tersimpan di memori.');return;}
  const entries=[['creator-project.yz.json',new Blob([JSON.stringify(project,null,2)])],['START-HERE.txt',new Blob(['Every asset folder contains atlas.png and metadata.json. Import manually into your game. Reopen creator-project.yz.json in Project Studio to regenerate recipes. No engine files are changed.\n'])]];
  for(const item of result.completed){entries.push([item.assetId+'/atlas.png',item.output.blob],[item.assetId+'/metadata.json',new Blob([JSON.stringify(item.output.meta,null,2)])]);}
  msg('Mengemas ZIP...');await yieldUI();if(cancel){msg('Dibatalkan. Tidak ada ZIP yang dibuat.');return;}
  const bundle=await zipStore(entries);if(cancel){msg('Dibatalkan. Tidak ada ZIP yang dibuat.');return;}download(bundle,'YZ-project-assets.zip');msg('Selesai: '+result.completed.length+' aset tervalidasi dalam satu ZIP.');
 }finally{working=false;render();}
});
q('yzCancel').onclick=()=>{cancel=true;msg('Membatalkan setelah langkah aktif...');};
render();

// Small no-code collect/explore template sharing the recipe project.
const worldBox=document.createElement('div');
worldBox.innerHTML='<h3>World Studio / Peta permainan</h3><p>Susun peta dengan klik kotak. Pohon adalah penghalang; aset lainnya dapat dikumpulkan. Ini template permainan sederhana.</p><button id="yzMapNew">Buat peta kosong</button><button id="yzMapSample">Isi contoh</button><label>Alat peta <select id="yzMapTool"><option value="place">Letakkan aset</option><option value="erase">Hapus objek</option><option value="start">Posisi awal pemain</option></select></label><label>Aset peta <select id="yzMapAsset"></select></label><div id="yzMapGrid" style="display:grid;gap:3px;max-width:520px"></div><button id="yzGamePlay">Mulai uji permainan</button><button id="yzGameExport">Unduh game HTML</button><canvas id="yzGameCanvas" hidden aria-label="Preview permainan" style="width:min(100%,480px);height:auto;aspect-ratio:auto;object-fit:contain"></canvas><p id="yzGameStatus" role="status"></p><div id="yzGameControls" hidden><button data-move="up">↑ Atas</button><button data-move="left">← Kiri</button><button data-move="down">↓ Bawah</button><button data-move="right">→ Kanan</button></div><small>Game HTML berdiri sendiri dan bisa dimainkan offline. Template ini belum mendukung quest, logika kustom, physics, atau ekspor scene ke engine.</small>';
panel.append(worldBox);
const wq=id=>worldBox.querySelector('#'+id);
let game=null;
function gameRefresh(){
 if(!game)return;
 drawGame(wq('yzGameCanvas'),project,game);
 wq('yzGameStatus').textContent=game.won?'Selesai! Semua item dikumpulkan.':'Item: '+game.collected+' / '+game.total+(game.total===0?' · Mode eksplorasi':'');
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
   b.textContent=i===project.world.start?'P':id||'·';b.title='Tile '+i+': '+(i===project.world.start?'Player':id||'Empty');b.setAttribute('aria-label',b.title);b.disabled=working;b.onclick=safely(()=>{syncTitle();project=setTile(project,i,wq('yzMapTool').value,select.value);resetPreview();msg('Peta diperbarui.');});grid.append(b);
  });
 }else grid.textContent='Belum ada peta.';
 for(const id of ['yzMapNew','yzMapSample','yzMapTool','yzMapAsset','yzGamePlay','yzGameExport'])wq(id).disabled=working;
 wq('yzGamePlay').disabled=working||!project.world;wq('yzGameExport').disabled=working||!project.world;
};
const priorSetProject=setProject;setProject=function(p){resetPreview();priorSetProject(p);};
for(const id of ['yzAdd','yzReplace','yzRemove']){const handler=q(id).onclick;q(id).onclick=async()=>{if(working)return;resetPreview();await handler();};}
function canReplaceMap(){return !project.world||window.confirm('Ganti peta saat ini?');}
wq('yzMapNew').onclick=safely(()=>{syncTitle();if(canReplaceMap()){project=validateProject({...project,world:makeWorld()});resetPreview();msg('Peta kosong dibuat.');}});
wq('yzMapSample').onclick=safely(()=>{
 syncTitle();if(!project.assets.length)throw Error('Tambahkan aset terlebih dahulu atau muat contoh pertanian.');
 if(!canReplaceMap())return;
 let p=validateProject({...project,world:makeWorld()});const tree=p.assets.find(a=>a.recipe==='tree'),items=p.assets.filter(a=>a.recipe!=='tree');
 if(tree)for(const i of [10,11,18,29])p=setTile(p,i,'place',tree.id);
 if(items.length)for(const [j,i] of [3,14,25,37,46].entries())p=setTile(p,i,'place',items[j%items.length].id);
 project=p;resetPreview();msg('Peta contoh dibuat. Mulai uji permainan atau unduh HTML.');
});
wq('yzGamePlay').onclick=safely(()=>{syncTitle();game=newGame(project);wq('yzGameCanvas').hidden=false;wq('yzGameControls').hidden=false;gameRefresh();});
for(const b of wq('yzGameControls').querySelectorAll('button'))b.onclick=()=>{if(working||!game)return;try{game=movePlayer(project,game,b.dataset.move);gameRefresh();}catch(e){msg('Uji permainan berhenti: '+e.message);resetPreview();}};
wq('yzGameExport').onclick=safely(()=>{
 syncTitle();const p=validateProject(project);if(!p.world)throw Error('Buat peta terlebih dahulu');
 // Only reviewed built-in functions and validated JSON are embedded, never user scripts.
 const data=JSON.stringify(p).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');
 const code=[validateProject,validateWorld,recipeFrame,newGame,movePlayer,drawGame].map(f=>f.toString()).join('\n');
 const constants='const RECIPES='+JSON.stringify(RECIPES)+';const LIMITS='+JSON.stringify(LIMITS)+';';
 const runtime="const p="+data+";let state=newGame(p);document.getElementById('title').textContent=p.title;const canvas=document.getElementById('game');function refresh(){drawGame(canvas,p,state);document.getElementById('message').textContent=state.won?'All items collected!':'Collected '+state.collected+' / '+state.total;}for(const b of document.querySelectorAll('[data-move]'))b.onclick=()=>{state=movePlayer(p,state,b.dataset.move);refresh();};document.getElementById('restart').onclick=()=>{state=newGame(p);refresh();};refresh();";
 const html='<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; connect-src \'none\'; base-uri \'none\'"><title>YZ Game</title><style>body{font:16px system-ui;background:#101820;color:#edf3f6;max-width:720px;margin:auto;padding:20px}canvas{display:block;max-width:100%;height:auto;image-rendering:pixelated}button{font:inherit;padding:12px;margin:4px;background:#8de0b1;border:0;border-radius:6px}</style><h1 id="title"></h1><p>Collect items. Trees block movement. Use the buttons to move.</p><canvas id="game" aria-label="Game world"></canvas><p id="message" role="status"></p><button data-move="up">Up</button><button data-move="left">Left</button><button data-move="down">Down</button><button data-move="right">Right</button><button id="restart">Restart</button><scr'+'ipt>'+constants+code+'\n'+runtime+'</scr'+'ipt></html>';
 download(new Blob([html],{type:'text/html'}),'YZ-playable-game.html');msg('Game HTML siap diunduh dan dimainkan secara offline.');
});
render();
