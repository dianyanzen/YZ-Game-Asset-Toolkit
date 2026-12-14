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

export {WORKSPACES,ALL_PANELS,workspaceFor};
