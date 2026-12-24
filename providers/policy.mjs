// Pure decision function. Runtime facts must come from trusted adapters, never project JSON.
// USD micro-units: 1 USD = 1,000,000 micros. This planner never dispatches requests.
export function planJob(request, runtime, catalog, now) {
  const validModes=["offline","zero-cost","paid"];
  if (!request || typeof request.operation!=="string" || !validModes.includes(request.mode) || !Number.isSafeInteger(now) || now<0) throw Error("Invalid request or clock");
  const allowed=Array.isArray(request.allowedProviders)?request.allowedProviders:[];
  const network=Array.isArray(request.networkConsent)?request.networkConsent:[];
  const privateConsent=Array.isArray(request.privateConsent)?request.privateConsent:[];
  const paidConsent=Array.isArray(request.paidConsent)?request.paidConsent:[];
  const budget=request.budgetMicros??0;
  if(!Number.isSafeInteger(budget)||budget<0)throw Error("Invalid budget");
  const results=[];
  for(const provider of catalog){
    const state=Object.hasOwn(runtime,provider.id)?runtime[provider.id]:null;
    let reason=null;
    if(!provider.ops.includes(request.operation)) reason="unsupported-operation";
    else if(!allowed.includes(provider.id)) reason="not-selected";
    else if(!state||state.adapterReady!==true||state.hardwareReady!==true||!Array.isArray(state.operations)||!state.operations.includes(request.operation)) reason="adapter-or-hardware-unavailable";
    else if(state.licenseReviewed!==true) reason="license-review-required";
    else if(provider.kind==="local"){
      if(state.networkRequired!==false) reason="local-runtime-not-offline";
    } else if(provider.kind==="cloud"){
      const q=state.quote;
      if(request.mode==="offline") reason="offline-mode";
      else if(!network.includes(provider.id)) reason="network-consent-required";
      else if(request.containsPrivate!==false&&!privateConsent.includes(provider.id)) reason="data-transfer-consent-required";
      else if(!q||q.operation!==request.operation||!Number.isSafeInteger(q.expiresAt)||q.expiresAt<=now||q.accountVerified!==true||q.currency!=="USD"||!Number.isSafeInteger(q.maxMicros)||q.maxMicros<0) reason="verified-current-price-required";
      else if(q.providerEnforced!==true) reason="provider-spend-cap-unverified";
      else if(request.mode==="zero-cost"&&(q.maxMicros!==0||q.freeOnly!==true)) reason="not-confirmed-free";
      else if(q.maxMicros>budget) reason="over-budget";
      else if(q.maxMicros>0&&!paidConsent.includes(provider.id)) reason="paid-consent-required";
    } else reason="unknown-provider-kind";
    results.push({id:provider.id,eligible:reason===null,reason});
  }
  // Local is preferred; cloud fallback is only presented, never dispatched.
  const eligible=results.filter(r=>r.eligible).sort((a,b)=>Number(catalog.find(p=>p.id===a.id).kind==="cloud")-Number(catalog.find(p=>p.id===b.id).kind==="cloud"));
  return {operation:request.operation,mode:request.mode,recommended:eligible[0]?.id??null,eligible:eligible.map(x=>x.id),results,dispatch:false};
}
