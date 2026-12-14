const ENDPOINTS={ollama:'http://127.0.0.1:11434/api/chat',gemini:'https://generativelanguage.googleapis.com/v1beta/models/'};
function prepareTextRequest(job,proof,secret){
 if(!job||!['ollama','gemini'].includes(job.provider)||!['text.plan','text.dialogue','code.assist'].includes(job.operation))throw Error('Unsupported text job');
 if(!proof||proof.provider!==job.provider||proof.operation!==job.operation||proof.model!==job.model||proof.approved!==true)throw Error('Verified approval required');
 if(typeof job.model!=='string'||!/^[a-zA-Z0-9_.:-]{1,100}$/.test(job.model)||typeof job.prompt!=='string'||!job.prompt.trim()||job.prompt.length>16000||!Number.isInteger(job.maxTokens)||job.maxTokens<1||job.maxTokens>2048)throw Error('Invalid job input');
 if(job.provider==='ollama'){
  if(proof.localModelVerified!==true||proof.cloudDisabled!==true||proof.egressBlocked!==true||/:cloud$/i.test(job.model))throw Error('Verified offline model and runtime required');
  return {url:ENDPOINTS.ollama,headers:{'Content-Type':'application/json'},body:{model:job.model,messages:[{role:'user',content:job.prompt}],stream:false,options:{num_predict:job.maxTokens}},provider:'ollama'};
 }
 if(!['zero-cost','paid'].includes(job.mode)||proof.networkConsent!==true||proof.transferConsent!==true||proof.providerEnforced!==true||proof.quoteFresh!==true||!Number.isSafeInteger(proof.maxMicros)||proof.maxMicros<0)throw Error('Verified network, data and spending consent required');
 if(!Number.isSafeInteger(job.budgetMicros)||job.budgetMicros<0||proof.maxMicros>job.budgetMicros||(job.mode==='zero-cost'&&(proof.maxMicros!==0||proof.freeOnly!==true))||(proof.maxMicros>0&&proof.paidConsent!==true))throw Error('Cost not approved');
 if(typeof secret!=='string'||secret.length<8||secret.length>512||/[\r\n]/.test(secret))throw Error('Credential unavailable');
 if(!/^[a-zA-Z0-9_.-]+$/.test(job.model))throw Error('Invalid cloud model');
 return {url:ENDPOINTS.gemini+job.model+':generateContent',headers:{'Content-Type':'application/json','x-goog-api-key':secret},body:{contents:[{parts:[{text:job.prompt}]}],generationConfig:{maxOutputTokens:job.maxTokens}},provider:'gemini'};
}
function parseTextResponse(provider,response){
 if(!response||typeof response!=='object')throw Error('Invalid provider result');
 let text;
 if(provider==='ollama'){
  if(response.done!==true)throw Error('Incomplete local result');
  text=response.message?.content;
 }else if(provider==='gemini'){
  const candidate=response.candidates?.[0];
  if(candidate?.finishReason!=='STOP'&&candidate?.finishReason!=='MAX_TOKENS')throw Error('No completed text result');
  text=candidate.content?.parts?.filter(p=>typeof p.text==='string'&&p.thought!==true).map(p=>p.text).join('');
 }else throw Error('Unsupported provider');
 if(typeof text!=='string'||!text.trim()||text.length>65536)throw Error('Empty or excessive provider result');
 return {provider,text};
}
async function executeText(job,proof,secret,transport){
 // This is an adapter pilot. Trusted caller must derive proof from verified policy/account
 // and bind it to this job; never accept proof from a user/project JSON file.
 if(typeof transport!=='function')throw Error('Reviewed transport required');
 const request=prepareTextRequest(job,proof,secret);
 let result;
 try{result=await transport(request);}catch{throw Error('Provider request failed; no automatic retry');}
 return parseTextResponse(request.provider,result);
}

export {prepareTextRequest,parseTextResponse,executeText};
