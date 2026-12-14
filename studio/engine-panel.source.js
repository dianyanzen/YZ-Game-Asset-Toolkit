// User-facing optional engine exports and approximate hardware advice.
const box=document.createElement('section');
box.style.marginTop='16px';
box.innerHTML='<h2>Game-ready export / Ekspor ke game</h2><p>Download an atlas and engine-specific helper files in one ZIP. No engine files are changed automatically.</p><label>Game engine <select id="exportEngine"><option value="phaser">Phaser</option><option value="godot">Godot 4</option><option value="unity">Unity (frame data)</option></select></label><label id="godotPathLabel" hidden>Godot atlas path <input id="godotPath" value="res://assets/yz/atlas.png" maxlength="240"></label><button id="engineZip" disabled>Export engine ZIP / Unduh ZIP</button><p><small>Preview format: actual engine integration has not yet been verified. Follow the instructions in the ZIP.</small></p><h2>Device / Perangkat</h2><p id="hardwareSummary"></p><button id="applyProfile">Apply suggested settings / Gunakan rekomendasi</button><small> Estimates from browser-reported CPU and memory; GPU acceleration is not enabled by this page.</small>';
document.querySelector('main').after(box);
const engine=box.querySelector('#exportEngine'),exportButton=box.querySelector('#engineZip'),pathLabel=box.querySelector('#godotPathLabel');
engine.onchange=()=>{pathLabel.hidden=engine.value!=='godot';};
const oldControls=controls;controls=function(){oldControls();exportButton.disabled=busy||!frames.length;box.querySelector('#applyProfile').disabled=busy;};
const suggested=profileHardware({cores:navigator.hardwareConcurrency,ramGiB:navigator.deviceMemory,gpuVerified:false});
box.querySelector('#hardwareSummary').textContent='Recommended profile: '+suggested.profile+' · '+(suggested.cores??'unknown')+' logical CPU threads · '+(suggested.ramGiB??'unknown')+' GB reported RAM. Suggested preview '+suggested.previewSize+' px, up to '+suggested.maxSuggestedFrames+' frames. This is advice, not a performance guarantee.';
box.querySelector('#applyProfile').onclick=()=>{if(busy)return;$('size').value=suggested.previewSize;$('count').value=Math.min(8,suggested.maxSuggestedFrames);status('Recommended settings applied for your next generated animation. Existing frames are unchanged.');};
exportButton.onclick=guarded(async()=>{
 stop();const m=metadata(),target=engine.value;
 const c=canvas(m.atlas.columns*m.width,m.atlas.rows*m.height),g=c.getContext('2d');
 frames.forEach((f,i)=>g.drawImage(f,(i%m.atlas.columns)*m.width,Math.floor(i/m.atlas.columns)*m.height));
 const png=await new Promise(resolve=>c.toBlob(resolve,'image/png'));if(!png)throw Error('Atlas export failed');
 const entries=[['atlas.png',png],['metadata.json',new Blob([JSON.stringify(m,null,2)])]];
 let help='Experimental export. Review the actual atlas in your engine. Keep the original project file separately.\n';
 if(target==='phaser'){
   const config=phaserConfig(m);
   entries.push(['phaser-config.json',new Blob([JSON.stringify(config,null,2)])]);
   help+='Load phaser-config.json in your project. In preload use scene.load.spritesheet(config.textureKey, config.atlasUrl, config.frameConfig). In create use scene.anims.create(config.animation); play config.animationKey. Set the atlas URL to your actual asset location. Use unique keys per asset.\n';
 }else if(target==='godot'){
   const path=box.querySelector('#godotPath').value;
   entries.push(['animation.tres',new Blob([godotResource(m,path)])]);
   help+='Copy atlas.png into your Godot project at '+path+'. Copy animation.tres into your project. After import, assign the SpriteFrames resource to AnimatedSprite2D and select '+m.id+'. The atlas must have its original dimensions.\n';
 }else if(target==='unity'){
   entries.push(['unity-frames.json',new Blob([JSON.stringify(unityRegions(m),null,2)])]);
   help+='Use frame rectangles from unity-frames.json (bottom-left origin). Texture import and animation setup remain manual. The unpublished Unity helper is not bundled here.\n';
 }else throw Error('Unknown engine');
 entries.push(['START-HERE.txt',new Blob([help])]);
 download(await zipStore(entries),'YZ-'+target+'-assets.zip');status('Engine export ZIP created. Read START-HERE.txt before importing.');
});
controls();
