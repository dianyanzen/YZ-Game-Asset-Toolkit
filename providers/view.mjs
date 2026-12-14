export function filterProviders(catalog,operation,mode,query){
 const q=String(query??"").trim().toLowerCase();
 return catalog.filter(p=>(operation==="all"||p.ops.includes(operation))&&(mode!=="offline"||p.kind==="local")&&(!q||p.name.toLowerCase().includes(q)||p.id.includes(q))).map(p=>({name:p.name,id:p.id,kind:p.kind,status:p.status==="prototype"?"Available prototype in Sprite Lab":"Not connected — research candidate",ops:p.ops.join(", ")}));
}
