// ------------------------------------------------------------------ world
// Laid out from the Mission 2 level design board (ld-m2-map, Figma "M2 map"). The board is drawn at an angle; this is the same plan seen from straight above,
// turned so the river runs left to right: the near bank (ambulance, crowd) at the bottom, the far bank behind high walls at the top, upstream on the left.
const BANK={x:120,y:1010,w:1580,h:420};
const WATER={x:120,y:330,w:1580,h:660};
const SLOPE={x:1050,y:975,w:600,h:50};
const DECK={x:380,y:440,w:480,h:460};
const RAMP={x:440,y:880,w:240,h:150};
const OPENZ={x:846,y:740,w:44,h:80};
const AREAS=[{id:1,...BANK},{id:2,...WATER},{id:1,...SLOPE},{id:3,...DECK},{id:3,...RAMP}];
const DOORS=[];
const inEll=(x,y,e)=>((x-e.x)/e.rx)**2+((y-e.y)/e.ry)**2<1;
const DASH=false;
const C={holdCheck:.45,speed:150,R:14,dash:3,dashT:.18,dashCD:1.1,carry:.7,push:{light:.75,medium:.5,heavy:.25},
 view:260,camView:460,aura:130,settle:2.5,drain:12,crabDrain:7,recharge:9,pickR:46,
 tiltAt:60,tiltFull:90,current:70,currentMoving:18,vicDrift:30,drown:30,debrisSpeed:45,crowdSwitch:12,npcR:11,clock:300};
let S;
function newState(){
 const R_=(kind,label,x,y,w,h,col)=>({kind,label,x,y,w,h,push:false,col});
 const obs=[
  // railings (fixed): along both sides of the deck and the ramp; the east railing has the opening
  R_("rail","Bridge railing",372,440,14,460,"#9AA3AD"),
  R_("rail","Bridge railing",852,440,14,300,"#9AA3AD"),
  R_("rail","Bridge railing",852,820,14,80,"#9AA3AD"),
  R_("rail","Bridge railing",380,896,60,10,"#9AA3AD"),R_("rail","Bridge railing",680,896,180,10,"#9AA3AD"),
  R_("rail","Ramp railing",440,906,10,104,"#9AA3AD"),R_("rail","Ramp railing",670,906,10,104,"#9AA3AD"),
  // broken pillars at the near end of the bridge (fixed), and the pillar chunks that split the deck into two paths
  R_("pillar","Broken pillar",386,850,52,46,"#7A5C44"),R_("pillar","Broken pillar",802,850,52,46,"#7A5C44"),
  R_("chunk","Broken pillar chunks (fixed)",590,720,60,120,"#8C8F9C"),
  // the left path: medium storage chests in front of a heavy mobile stall (the bottleneck)
  {id:"chestA",kind:"chest",label:"Storage chest (medium)",x:392,y:800,w:96,h:48,push:"medium",col:"#B07A47",tag:false},
  {id:"chestB",kind:"chest",label:"Storage chest (medium)",x:494,y:800,w:92,h:48,push:"medium",col:"#B07A47",tag:false},
  {id:"stallL",kind:"stall",label:"Mobile stall (heavy)",x:440,y:728,w:100,h:62,push:"heavy",col:"#E9A23B",tag:false},
  // the right path: light cargo the trishaw was carrying, then the overturned trishaw
  ...[[660,840],[712,852],[770,838],[690,790],[752,786],[810,800]].map((p,i)=>({id:"cargo"+i,kind:"cargo",label:"Cargo & goods (light)",x:p[0],y:p[1],w:34,h:30,push:"light",col:"#D7B98E",tag:false})),
  {id:"trishaw",kind:"trishaw",label:"Overturned cargo trishaw (heavy)",x:704,y:714,w:144,h:48,push:"heavy",col:"#D9483B",tag:false},
  // the far half of the deck
  {id:"stallR",kind:"stall",label:"Mobile stall (heavy)",x:730,y:458,w:104,h:58,push:"heavy",col:"#E9A23B",tag:false},
  R_("bench","Outdoor bench (fixed)",392,570,26,90,"#8A6B4E"),
  // the snapped cable, draped across the railings in front of the third victim (two halves)
  {id:"cableW",kind:"cable",label:"Snapped cable",x:388,y:548,w:232,h:14,push:"medium",col:"#22302B",tag:false},
  {id:"cableE",kind:"cable",label:"Snapped cable",x:620,y:548,w:232,h:14,push:"medium",col:"#22302B",tag:false},
  // the bank: the life buoy, the crowd's metal barricades, the ambulance
  {id:"buoy",kind:"buoy",label:"Life buoy",x:700,y:1040,w:30,h:30,push:false,col:"#F4F4F4",tag:false,tool:true},
  ...Array.from({length:7},(_,i)=>({id:"bar"+i,kind:"metal",pen:true,label:"Metal barricade (medium)",x:430,y:1040+i*54,w:24,h:52,push:"medium",col:"#F0A35E",tag:false})),
  R_("ambulance","Ambulance",940,1170,120,58,"#F2D33B")];
 for(const o of obs)if(o.push)o.home={x:o.x,y:o.y,area:1};
 const V=(id,name,x,y,state,conds,extra)=>Object.assign({id,name,x,y,state,conds,treated:[],extracted:false,lost:false,tag:false,known:false,settle:0,clues:{},kind:"victim",dr:0,water:false,buoy:false,hurt:0},extra||{});
 const crowd=[[170,1080],[230,1120],[300,1090],[360,1140],[190,1190],[270,1230],[340,1210],[400,1260],[180,1300],[250,1340],[320,1320],[390,1360]].map((p,i)=>({x:p[0],y:p[1],hx:p[0],hy:p[1],ag:i===3||i===8?.8:.15+Math.random()*.2,tx:null,ty:null,tag:false,label:"Crowd"}));
 return {
  t:0,time:0,clock:0,over:false,started:false,
  P:{x:840,y:1320,vx:0,vy:0,face:{x:0,y:-1},dashT:0,dashCD:0,wl:0,carry:null,ext:false,buoy:false,grip:null,stun:0},
  d:"red",party:["red","cam"],D:{red:{hp:100,ab:100,on:false},cam:{hp:100,ab:100,on:false},crab:{hp:100,ab:100,on:false}},
  obs,crowd,crowdState:"pen",crowdT:0,crowdSpot:0,stunCD:0,slideCD:0,tilt:0,
  debris:[[300,420],[760,560],[1120,760],[1450,900],[980,400]].map(p=>({x:p[0],y:p[1],w:44,h:30,tag:false,label:"Floating debris"})),
  marks:[{label:"Opening in the bridge railing",x:880,y:780,tag:false},{label:"Shallow slope (the only way out of the river)",x:1350,y:1000,tag:false},
   {label:"Floating barrier (boundary)",x:1690,y:660,tag:false},{label:"Floating barrier (boundary)",x:130,y:660,tag:false},{label:"High walls (boundary)",x:1100,y:330,tag:false},{label:"Slow water current",x:1250,y:640,tag:false}],
  vic:[
   V("v1","Mei",800,640,"normal",["bleeding"]),
   V("v2","Jun",560,650,"agitated",["fracture"]),
   V("v3","Siti",520,486,"unconscious",["fracture"])],
  zones:[{id:"amb",label:"Ambulance",x:900,y:1270,r:120,area:1,tag:true}],
  explored:{1:true},
  F:{tilt:false,crowdOut:false,crab:false,onBridge:false,ended:false},
  M:{mis:0,ko:0,minHp:100,maxWl:0,waterT:0,tags:0,stuns:0,debrisHits:0,falls:0,vicFalls:0,vicHurt:0,shortcut:0,buoy:false,pulled:0,cableDrop:false,leftClear:false,
     tagsBeforeBridge:null,evacBeforeTilt:0,caughtInRiver:0,crabWater:0,anchored:false,calmed:0,pushedBar:false,kind:0,prag:0},
  shake:0,flash:0,parts:[],sprays:[],toastT:0,
  dlg:[],menu:null,mg:null};
}
