function validateMetadata(m){
  if(!m||m.schema!==1||typeof m.id!=='string'||!/^[a-z0-9_-]{1,48}$/.test(m.id))throw Error('Invalid sprite metadata');
  for(const [k,max] of [['width',512],['height',512],['frames',64],['fps',60]])if(!Number.isInteger(m[k])||m[k]<1||m[k]>max)throw Error('Invalid '+k);
  const a=m.atlas;
  if(!a||a.file!=='atlas.png'||a.order!=='row-major'||!Number.isInteger(a.columns)||a.columns<1||a.columns>8||a.columns>m.frames||a.rows!==Math.ceil(m.frames/a.columns))throw Error('Invalid atlas layout');
  return {id:m.id,width:m.width,height:m.height,frames:m.frames,fps:m.fps,columns:a.columns,rows:a.rows};
}
function regions(m){
  const v=validateMetadata(m);
  return Array.from({length:v.frames},(_,i)=>({index:i,x:(i%v.columns)*v.width,y:Math.floor(i/v.columns)*v.height,width:v.width,height:v.height}));
}
function phaserConfig(m,atlasUrl='atlas.png'){
  const v=validateMetadata(m);
  if(typeof atlasUrl!=='string'||!atlasUrl||atlasUrl.length>512)throw Error('Invalid atlas URL');
  return {textureKey:v.id,animationKey:v.id+'_loop',atlasUrl,frameConfig:{frameWidth:v.width,frameHeight:v.height},animation:{key:v.id+'_loop',frames:regions(m).map(r=>({key:v.id,frame:r.index})),frameRate:v.fps,repeat:-1}};
}
function godotResource(m,resourcePath){
  const v=validateMetadata(m);
  if(typeof resourcePath!=='string'||!/^res:\/\/(?:[a-zA-Z0-9_-]+\/)*atlas\.png$/.test(resourcePath)||resourcePath.length>240)throw Error('Use a safe res:// path ending in atlas.png');
  const r=regions(m),lines=['[gd_resource type="SpriteFrames" load_steps='+ (r.length+2)+' format=3]','','[ext_resource type="Texture2D" path="'+resourcePath+'" id="1_atlas"]',''];
  for(const f of r)lines.push('[sub_resource type="AtlasTexture" id="frame_'+f.index+'"]','atlas = ExtResource("1_atlas")','region = Rect2('+[f.x,f.y,f.width,f.height].join(', ')+')','');
  lines.push('[resource]','animations = [{','"frames": [');
  for(const f of r)lines.push('{"duration": 1.0, "texture": SubResource("frame_'+f.index+'")}'+(f.index===r.length-1?'':','));
  lines.push('],','"loop": true,','"name": &"'+v.id+'",','"speed": '+v.fps+'.0','}]','');
  return lines.join('\n');
}
function unityRegions(m){
  const v=validateMetadata(m);
  return {name:v.id,fps:v.fps,textureWidth:v.columns*v.width,textureHeight:v.rows*v.height,frames:regions(m).map(r=>({name:v.id+'_'+r.index,x:r.x,y:v.rows*v.height-r.y-r.height,width:r.width,height:r.height}))};
}

export {validateMetadata,regions,phaserConfig,godotResource,unityRegions};
