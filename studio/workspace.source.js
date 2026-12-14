const WORKSPACES=[
 {id:'start',label:'Home',panels:['welcome','sprite-lab','animation-history'],help:'Create a sample animation or start a game project.'},
 {id:'project',label:'Project & assets',panels:['creator-project'],help:'Choose assets, customize them and make sprite sheets.'},
 {id:'world',label:'World & game',panels:['world-workspace'],help:'Arrange objects, check your map and play your game.'},
 {id:'animation',label:'Animation',panels:['sprite-lab','animation-history'],help:'Create, import, preview and save animation frames.'},
 {id:'pixel',label:'Pixel editor',panels:['sprite-lab','pixel-studio','animation-history'],help:'Select a frame, draw your changes and save the animation.'},
 {id:'export',label:'Export',panels:['sprite-lab','engine-export'],help:'Download your animation or files for a game engine.'},
 {id:'settings',label:'AI & settings',panels:['engine-export','provider-catalog'],help:'Explore optional tools and adjust device recommendations.'}
];
const ALL_PANELS=[...new Set(WORKSPACES.flatMap(w=>w.panels))];
WORKSPACES.push({id:'all',label:'All tools',panels:ALL_PANELS,help:'Browse all available tools in one view.'});
function workspaceFor(id){return WORKSPACES.find(w=>w.id===id)||WORKSPACES[0];}

// Focused workspaces preserve state while reducing visual clutter.
const main=document.querySelector('main');main.id='sprite-lab';
const engine=document.querySelector('#exportEngine')?.closest('section');if(engine)engine.id='engine-export';
const world=document.querySelector('#yzMapNew')?.parentElement,project=document.getElementById('creator-project');
if(world&&project){world.id='world-studio';const section=document.createElement('section');section.id='world-workspace';section.append(world);project.after(section);}
const welcome=document.getElementById('welcome');
const history=document.createElement('section');history.id='animation-history';
const historyTitle=document.createElement('h2');historyTitle.textContent='Animation history & recovery';history.append(historyTitle);
if(welcome){const help=welcome.querySelector('details');while(help?.nextSibling)history.append(help.nextSibling);main.after(history);}
const header=document.querySelector('header');
header.innerHTML='<div class="yz-brand"><span class="yz-mark" aria-hidden="true">YZ</span><div><div class="yz-eyebrow">CREATOR STUDIO</div><h1>Make your own game.</h1><p>Build assets, animate them and turn ideas into playable projects.</p></div></div><span class="yz-badge">Offline preview</span>';
document.title='YZ Creator Studio';
const nav=document.createElement('nav');nav.id='workspace-nav';nav.setAttribute('aria-label','Workspaces');
const explanation=document.createElement('p');explanation.id='workspace-description';explanation.setAttribute('role','status');
const buttons=new Map(),routeBox=document.createElement('div');routeBox.className='yz-route-box';routeBox.append(nav,explanation);header.after(routeBox);
function navigate(id,{scroll=true}={}){
 const r=workspaceFor(id);
 for(const panel of ALL_PANELS){const e=document.getElementById(panel);if(e)e.hidden=!r.panels.includes(panel);}
 for(const [key,b] of buttons)b.setAttribute('aria-pressed',String(key===r.id));
 explanation.textContent=r.help;
 if(scroll){const target=document.getElementById(r.id==='pixel'?'pixel-studio':r.id==='export'?'engine-export':r.panels[0]);target?.scrollIntoView({block:'start',behavior:'auto'});}
 return r.id;
}
for(const {id,label} of WORKSPACES){const b=document.createElement('button');b.type='button';b.textContent=label;b.dataset.workspace=id;b.setAttribute('aria-pressed','false');b.onclick=()=>navigate(id);buttons.set(id,b);nav.append(b);}
window.yzNavigate=navigate;
const intro=document.createElement('div');intro.className='yz-next';
intro.innerHTML='<div><h3>Build a small game</h3><p>Start with ready-made assets, then design a map and play it.</p><button type="button" id="startGame">Create a project</button></div><div><h3>Make art and animation</h3><p>Use your own images, or start with the sample above.</p><button type="button" id="startArt">Open animation tools</button></div>';
welcome?.append(intro);
intro.querySelector('#startGame').onclick=()=>navigate('project');intro.querySelector('#startArt').onclick=()=>navigate('animation');
if(project){const b=document.createElement('button');b.id='nextWorld';b.type='button';b.textContent='Open world editor';b.onclick=()=>navigate('world');project.append(b);}
if(world){const b=document.createElement('button');b.id='backAssets';b.type='button';b.textContent='Back to project assets';b.onclick=()=>navigate('project');world.prepend(b);}
const style=document.createElement('style');
style.textContent=':root{--surface:#192934;--line:#3e5360;--accent:#8de0b1;--muted:#bdcbd3}body{max-width:1180px}header{display:flex;justify-content:space-between;gap:16px;align-items:flex-start;padding:8px 0 18px}.yz-brand{display:flex;gap:14px;align-items:center}.yz-mark{display:grid;place-items:center;flex:0 0 54px;height:54px;border-radius:14px;background:var(--accent);color:#10251d;font-weight:800;font-size:1.2rem}.yz-eyebrow{font-size:.72rem;letter-spacing:.14em;font-weight:700;color:var(--accent)}header h1{font-size:clamp(1.65rem,4vw,2.5rem);line-height:1.16;margin:3px 0}header p{margin:5px 0}.yz-badge{font-size:.8rem;border:1px solid var(--line);padding:7px 10px;border-radius:999px;white-space:nowrap;color:var(--muted)}.yz-route-box{position:sticky;top:0;z-index:10;background:#101820;padding:8px 0 6px;margin-bottom:18px;border-bottom:1px solid var(--line)}#workspace-nav{display:flex;gap:6px;flex-wrap:wrap}#workspace-nav button{min-height:44px;margin:0;padding:9px 13px;background:#263942;color:#e8edf2;border:1px solid var(--line);font-size:.9rem}#workspace-nav button[aria-pressed=true]{background:var(--accent);color:#10251d;border-color:var(--accent)}#workspace-description{font-size:.9rem;margin:8px 0}section{border-color:var(--line);background:var(--surface);padding:clamp(14px,2.2vw,24px)}section h2{font-size:1.35rem;margin-top:0}section h3{font-size:1.07rem}#animation-history,#world-workspace{margin:16px 0}#welcome,#creator-project,#world-workspace,#sprite-lab,#pixel-studio,#engine-export,#provider-catalog,#animation-history{scroll-margin-top:155px}input[type=text],input:not([type]),input[type=search]{background:#101820;border:1px solid #617480;border-radius:8px;padding:10px;width:100%;color:inherit}select,input[type=number]{min-height:44px}button{border-radius:8px}button:disabled{opacity:.55}button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible,summary:focus-visible{outline:3px solid #ffc775;outline-offset:2px}.yz-next{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:18px}.yz-next>div{background:#101820;border:1px solid var(--line);padding:14px;border-radius:10px}.yz-next h3{margin:0}.yz-next p{margin:8px 0}#yzAssets button{background:#263942;color:#e8edf2;border:1px solid var(--line)}#yzAssets button[aria-pressed=true]{border-color:var(--accent);color:var(--accent)}#yzRun,#yzGameExport,#pxApply,#engineZip{background:#8de0b1;color:#10251d}#yzCancel,#pxDiscard,#yzRemove,#clearBackup,#backAssets{background:#293b46;color:#e8edf2;border:1px solid var(--line)}#yzMessage,#pxMessage,#status,#yzMapReport,#yzGameStatus{overflow-wrap:anywhere}#yzMapGrid{overflow-x:auto;grid-auto-rows:minmax(40px,auto)}@media(max-width:660px){header{flex-wrap:wrap}.yz-mark{flex-basis:44px;height:44px}.yz-badge{margin-left:58px}.yz-route-box{position:static}#workspace-nav button{padding:8px;font-size:.85rem}.yz-next{grid-template-columns:1fr}#welcome,#creator-project,#world-workspace,#sprite-lab,#pixel-studio,#engine-export,#provider-catalog,#animation-history{scroll-margin-top:12px}}';
document.head.append(style);
navigate('start',{scroll:false});
