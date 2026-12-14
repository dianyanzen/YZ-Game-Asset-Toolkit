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
