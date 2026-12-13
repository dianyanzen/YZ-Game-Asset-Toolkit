import {planJob} from '../providers/policy.mjs';
import {catalog} from '../providers/catalog.mjs';
function runTests(planJob,catalog) {
 const now=1000, op="text.plan", base={mode:"zero-cost",operation:op,allowedProviders:["gemini","groq","ollama"],networkConsent:["gemini"],containsPrivate:false,budgetMicros:0};
 const ready={adapterReady:true,hardwareReady:true,licenseReviewed:true,operations:[op],networkRequired:false};
 const quote={operation:op,expiresAt:2000,accountVerified:true,currency:"USD",maxMicros:0,freeOnly:true,providerEnforced:true};
 const cloud={...ready,networkRequired:true,quote};
 const run=(req={},rt={gemini:cloud})=>planJob({...base,...req},rt,catalog,now);
 const reason=(r,id="gemini")=>r.results.find(x=>x.id===id).reason;
 const cases=[
 ["uninstalled adapters blocked",()=>run({},{}).recommended===null],
 ["free verified quote allowed",()=>run().recommended==="gemini"],
 ["offline rejects cloud",()=>reason(run({mode:"offline"}))==="offline-mode"],
 ["explicit network consent",()=>reason(run({networkConsent:[]}))==="network-consent-required"],
 ["unknown data classification is private",()=>reason(run({containsPrivate:undefined}))==="data-transfer-consent-required"],
 ["private transfer requires consent",()=>reason(run({containsPrivate:true}))==="data-transfer-consent-required"],
 ["private transfer opt-in",()=>run({containsPrivate:true,privateConsent:["gemini"]}).recommended==="gemini"],
 ["expired quote",()=>reason(run({}, {gemini:{...cloud,quote:{...quote,expiresAt:1000}}}))==="verified-current-price-required"],
 ["wrong operation quote",()=>reason(run({}, {gemini:{...cloud,quote:{...quote,operation:"image.generate"}}}))==="verified-current-price-required"],
 ["unverified account",()=>reason(run({}, {gemini:{...cloud,quote:{...quote,accountVerified:false}}}))==="verified-current-price-required"],
 ["provider cap required",()=>reason(run({}, {gemini:{...cloud,quote:{...quote,providerEnforced:false}}}))==="provider-spend-cap-unverified"],
 ["zero mode rejects paid",()=>reason(run({}, {gemini:{...cloud,quote:{...quote,maxMicros:1,freeOnly:false}}}))==="not-confirmed-free"],
 ["zero price must be free only",()=>reason(run({}, {gemini:{...cloud,quote:{...quote,freeOnly:false}}}))==="not-confirmed-free"],
 ["paid budget enforced",()=>reason(run({mode:"paid",budgetMicros:5},{gemini:{...cloud,quote:{...quote,maxMicros:6}}}))==="over-budget"],
 ["paid consent required",()=>reason(run({mode:"paid",budgetMicros:10},{gemini:{...cloud,quote:{...quote,maxMicros:6}}}))==="paid-consent-required"],
 ["paid explicit consent",()=>run({mode:"paid",budgetMicros:10,paidConsent:["gemini"]},{gemini:{...cloud,quote:{...quote,maxMicros:6}}}).recommended==="gemini"],
 ["hardware must be ready",()=>reason(run({}, {gemini:{...cloud,hardwareReady:false}}))==="adapter-or-hardware-unavailable"],
 ["license required",()=>reason(run({}, {gemini:{...cloud,licenseReviewed:false}}))==="license-review-required"],
 ["local preferred",()=>run({}, {gemini:cloud,ollama:ready}).recommended==="ollama"],
 ["local network not assumed",()=>reason(run({}, {ollama:{...ready,networkRequired:true}}),"ollama")==="local-runtime-not-offline"],
 ["no provider selected",()=>run({allowedProviders:[]}).recommended===null],
 ["no dispatch",()=>run().dispatch===false],
 ["no unapproved fallback",()=>run({}, {groq:cloud}).recommended===null],
 ["unknown operation",()=>run({operation:"not.real"}).recommended===null],
 ["invalid budget rejected",()=>{try{run({budgetMicros:-1});return false;}catch{return true;}}],
 ["no inherited runtime state",()=>run({},Object.create({gemini:cloud})).recommended===null],
 ["built-in sprite path",()=>planJob({mode:"offline",operation:"sprite.generate",allowedProviders:["procedural"]},{procedural:{...ready,operations:["sprite.generate"]}},catalog,now).recommended==="procedural"]
 ];
 return cases.map(([name,fn])=>({name,pass:fn()===true}));
}
const results=runTests(planJob,catalog);
for(const r of results) console.log((r.pass?'PASS ':'FAIL ')+r.name);
if(results.some(r=>!r.pass)) process.exitCode=1;
else console.log(results.length+'/'+results.length+' PASS');
