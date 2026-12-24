import {catalog} from '../providers/catalog.mjs';
import {filterProviders} from '../providers/view.mjs';
const checks=[filterProviders(catalog,'all','all','').length===21,filterProviders(catalog,'all','offline','').every(p=>p.kind==='local'),filterProviders(catalog,'text.plan','all','gemini').length===1,filterProviders(catalog,'unknown','all','').length===0,filterProviders(catalog,'all','all','GROQ')[0].id==='groq',filterProviders(catalog,'all','all','').filter(p=>p.status.startsWith('Available')).length===1];
if(checks.some(x=>!x))throw Error('Provider view test failed');
console.log('6/6 PASS');
