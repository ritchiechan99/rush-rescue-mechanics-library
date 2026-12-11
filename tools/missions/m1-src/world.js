// ------------------------------------------------------------------ world
// Laid out from the Mission 1 level design board (ld-m1-map, Figma "M1 map"): the board is drawn at an angle, this is the same plan seen from straight above
// Ritchie (11 Dec): a smaller map. The plan below is drawn at full size and scaled by K; droids, people and their speeds keep their size
const K=.72;
const SC=o=>{const r={...o};for(const k of["x","y","w","h","rx","ry","x0","y0","x1","y1"])if(r[k]!=null)r[k]*=K;return r};
const AREAS0=[{id:1,x:330,y:40,w:1420,h:1200},{id:1,x:0,y:440,w:330,h:800}];
const AREAS=AREAS0.map(SC);
const DOORS=[];
// the queue zone: between the building, the A&E wing and the line of metal barricades
const PEN0={x0:345,y0:470,x1:1180,y1:300},PEN=SC(PEN0);
const lineY0=x=>PEN0.y0+(x-PEN0.x0)*(PEN0.y1-PEN0.y0)/(PEN0.x1-PEN0.x0);
const lineY=x=>PEN.y0+(x-PEN.x0)*(PEN.y1-PEN.y0)/(PEN.x1-PEN.x0);
const inQueue=(x,y)=>x>330*K&&x<1182*K&&y>40*K&&y<lineY(Math.max(PEN.x0,x));
const POND0={x:1150,y:1065,rx:170,ry:92},POND=SC(POND0);
const LOOP0={x:860,y:705,rx:275,ry:180},LOOP=SC(LOOP0);
const DOOR0={x:215,y:450},DOOR=SC(DOOR0);
const QX=y=>Math.min(1150,345+(470-y-35)*835/170);
const QLANES0=[95,165,235,305,375].map(y=>({y,x0:368,x1:QX(y)}));
// queue ropes between the lanes, with a gap at the turn (alternating ends)
const QROPES0=[[130,"l"],[200,"r"],[270,"l"],[340,"r"]].map(([y,gap])=>{const x1=Math.min(1150,345+(470-y-18)*835/170);return gap==="l"?{y,x0:420,x1}:{y,x0:355,x1:x1-55}});
const inEll=(x,y,e)=>((x-e.x)/e.rx)**2+((y-e.y)/e.ry)**2<1;
const DASH=false;
const C={holdCheck:.45,speed:150,R:14,dash:3,dashT:.18,dashCD:1.1,carry:.7,push:{light:.75,medium:.5,heavy:.25},
 view:260,camView:460,aura:130,settle:2.5,drain:12,recharge:9,pickR:46,
 clock:300,crowdSwitch:12,sibSpeed:75,npcR:11};
let S;
function newState(){return scaleState(newState0())}
function scaleState(s){
 const m=o=>{if(!o)return;for(const k of["x","y","w","h","hx","hy","r"])if(typeof o[k]==="number")o[k]*=K;if(o.home){o.home.x*=K;o.home.y*=K}};
 s.obs.forEach(m);s.crowd.forEach(m);s.vic.forEach(m);s.zones.forEach(m);s.nuis.forEach(m);m(s.heath);m(s.nurse);s.P.x*=K;s.P.y*=K;return s}
function newState0(){
 const obs=[
  // the metal barricades around the queue (medium): the first one is the front entrance the nurse opens
  ...Array.from({length:14},(_,i)=>{const cx=PEN0.x0+30+i*61.5,cy=lineY0(cx);return {id:i?"pen"+i:"front",kind:"metal",pen:true,label:i?"Metal barricade (medium)":"Metal barricade at the front of the queue (medium)",x:cx-30,y:cy-13,w:60,h:26,push:"medium",col:"#F0A35E",tag:false}}),
  {id:"penE1",kind:"metal",pen:true,label:"Metal barricade (medium)",x:1180,y:40,w:26,h:82,push:"medium",col:"#F0A35E",tag:false},
  {id:"penE2",kind:"metal",pen:true,label:"Metal barricade (medium)",x:1180,y:200,w:26,h:84,push:"medium",col:"#F0A35E",tag:false},
  {id:"thirsty",kind:"patient",label:"Thirsty patient",x:1180,y:122,w:28,h:78,push:false,col:"#C9A227",gone:true,tag:false},
  {id:"fountain",kind:"fountain",label:"Catkoi fountain (fixed)",x:770,y:640,w:180,h:130,push:false,col:"#5BA8E0",tag:false},
  {id:"tent",kind:"tent",label:"Triage tent",x:1360,y:190,w:180,h:140,push:false,col:"#F4F4F4",tag:false},
  {id:"cooler",kind:"cooler",label:"Water cooler",x:110,y:900,w:60,h:60,push:false,col:"#3E8FD8",tag:false},
  {kind:"stretcher",label:"Ambulance stretcher (medium)",x:1080,y:505,w:70,h:30,push:"medium",col:"#6B7280"},
  {kind:"stretcher",label:"Ambulance stretcher (medium)",x:1270,y:890,w:70,h:30,push:"medium",col:"#6B7280"},
  {kind:"stretcher",label:"Ambulance stretcher (medium)",x:1560,y:610,w:70,h:30,push:"medium",col:"#6B7280"},
  {kind:"bench",label:"Outdoor bench",x:700,y:1205,w:90,h:24,push:false,col:"#8A6B4E"},
  {kind:"bench",label:"Outdoor bench",x:1460,y:1200,w:90,h:24,push:false,col:"#8A6B4E"},
  {kind:"bench",label:"Outdoor bench",x:1215,y:48,w:24,h:70,push:false,col:"#8A6B4E"},
  {kind:"tree",label:"Trees",x:0,y:440,w:110,h:420,push:false,col:"#6FA85A"},
  {kind:"tree",label:"Trees",x:0,y:1000,w:110,h:240,push:false,col:"#6FA85A"},
  {kind:"tree",label:"Trees",x:520,y:1060,w:110,h:100,push:false,col:"#6FA85A"},
  {kind:"tree",label:"Trees",x:820,y:1090,w:120,h:100,push:false,col:"#6FA85A"},
  {kind:"tree",label:"Trees",x:1640,y:300,w:110,h:130,push:false,col:"#6FA85A"},
  {kind:"tree",label:"Trees",x:1640,y:880,w:110,h:120,push:false,col:"#6FA85A"},
  {kind:"rock",label:"Boundary rocks",x:270,y:860,w:40,h:40,push:false,col:"#8C8F9C"},
  {kind:"rock",label:"Boundary rocks",x:360,y:960,w:40,h:40,push:false,col:"#8C8F9C"},
  {kind:"rock",label:"Boundary rocks",x:450,y:1060,w:40,h:40,push:false,col:"#8C8F9C"}];
 for(const o of obs)if(o.push)o.home={x:o.x,y:o.y,area:1};
 const V=(id,name,x,y,state,conds,extra)=>Object.assign({id,name,x,y,state,conds,treated:[],extracted:false,lost:false,tag:false,known:false,settle:0,clues:{},kind:"victim"},extra||{});
 // Ritchie (11 Dec): a cramped queue that starts in proper queue order: snaking lanes from the front barricade (bottom left) to the back entrance (top right)
 const crowd=[];QLANES0.forEach((L,li)=>{for(let x=L.x0;x<=L.x1;x+=38+Math.random()*6){const y=L.y+(Math.random()-.5)*8;if([[470,235],[725,95],[960,165]].some(v=>Math.hypot(v[0]-x,v[1]-y)<34))continue;crowd.push({x,y,hx:x,hy:y,ag:.12+Math.random()*.12,tx:null,ty:null,tag:false,label:"Crowd"})}});
 {let b=null,bd=1e9;for(const c of crowd){const d=Math.hypot(c.x-800,c.y-235);if(d<bd){bd=d;b=c}}b.ag=.85}
 return {
  t:0,time:0,clock:0,over:false,started:false,
  P:{x:300,y:770,vx:0,vy:0,face:{x:0,y:-1},dashT:0,dashCD:0,wl:0,carry:null,ext:false,cup:false,stun:0},
  d:"red",party:["red","cam"],D:{red:{hp:100,ab:100,on:false},cam:{hp:100,ab:100,on:false}},
  obs,crowd,crowdState:"queue",crowdMode:"scatter",crowdT:0,stunCD:0,pondT:0,
  vic:[
   V("v1","Lina",470,235,"normal",["bleeding"]),
   V("v2","Omar",725,95,"agitated",["head"]),
   V("v3","Wei",960,165,"unconscious",["fracture"])],
  zones:[
   {id:"ae",label:"A&E (urgent care)",x:330,y:610,r:100,area:1,ae:true,tag:true},
   {id:"tent",label:"Triage tent",x:1450,y:440,r:105,area:1,tag:false}],
  heath:{x:250,y:560,label:"Heath",tag:true},
  nurse:{x:DOOR0.x,y:DOOR0.y-20,state:"inside",wp:0,wait:0,tag:false,label:"Nurse"},
  sib:{a:Math.PI*.6,x:0,y:0,pause:0,state:"loop",tag:false,label:"Wheelchair siblings"},
  nuis:[[600,1310],[660,1335],[720,1310]].map(p=>({x:p[0],y:p[1],ag:1,annoy:0,state:"away",tag:false,label:"Nosy bystander"})),
  explored:{1:true},
  F:{firstPick:false,front:false,wasInQueue:false,locked:false,watered:false,escaped:false,half:false,late:false,ended:false},
  M:{mis:0,ko:0,minHp:100,maxWl:0,pondT:0,tentFirst:null,talkedNurse:false,tags:0,stuns:0,sibHits:0,wrongZone:0,water:false,pushedPen:false,kind:0,prag:0,chased:0,calmed:0,social:0,direct:0,treatInCrowd:0},
  shake:0,flash:0,parts:[],sprays:[],toastT:0,
  dlg:[],menu:null,mg:null};
}
