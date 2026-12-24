// Pure policy; no driver installation or GPU runtime calls.
export function selectCompute(devices,requested='CPU',approved=false){
 const backends=['CUDA','OPTIX','HIP','ONEAPI','METAL'];
 if(requested==='CPU')return {backend:'CPU',deviceIds:[],fallback:false};
 if(!backends.includes(requested))throw Error('Unsupported compute backend');
 if(!approved)return {backend:'CPU',deviceIds:[],fallback:true,reason:'GPU not approved'};
 const ids=[...new Set((Array.isArray(devices)?devices:[]).filter(d=>d&&d.backend===requested&&d.verified===true&&typeof d.id==='string'&&d.id.length>0).map(d=>d.id))];
 return ids.length?{backend:requested,deviceIds:ids.slice(0,4),fallback:false}:{backend:'CPU',deviceIds:[],fallback:true,reason:'No verified compatible GPU'};
}
