const AREAS=[{id:1,x:0,y:0,w:1080,h:900}],DOORS=[],DASH=false;
const C={R:15,pickR:56,settle:1.25,currentMoving:36,current:48};
const rect=(x,y,w,h,kind="wall")=>({x,y,w,h,kind}), pt=(x,y)=>({x,y});
const zone=(x,y,n)=>({x,y,n,r:54});
function victim(name,x,y,condition,state="normal"){
 return {x,y,name,conds:condition?[condition]:[],state,treated:[],settle:0,clues:{},known:false,extracted:false}
}
let S;
function newState(){
 const P={x:MAP.spawn[0],y:MAP.spawn[1],face:pt(0,-1),stun:0,carry:null,ext:false};
 const D=Object.fromEntries(Object.keys(IMG).map(k=>[k,{hp:100,ab:100,on:false}]));
 let s={P,D,d:"red",time:0,t:0,toastT:0,started:false,over:false,dlg:[],menu:null,mg:null,obs:[],zones:[],vic:[],M:{mis:0,hits:0},hurt:0};
 setup(s);return s
}
