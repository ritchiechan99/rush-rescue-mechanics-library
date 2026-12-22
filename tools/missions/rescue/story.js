const helpOpen=()=>$("help").classList.contains("show");
const playable=()=>S.started&&!S.arrival&&!S.over&&!S.dlg.length&&!S.menu&&!S.mg&&!helpOpen();
function closeHelp(){$("help").classList.remove("show");cv.focus()}
$("guide").onclick=$("bHelp").onclick=()=>{$("help").classList.add("show");resetInput()};
$("resume").onclick=$("hideHelp").onclick=closeHelp;
function resetInput(){for(const k in keys)keys[k]=false;stick=pt(0,0);stickId=null;held.E=false;knob.style.transform="";stk.classList.remove("on")}
function intro(){resetInput();toast(hint(),4)}
function D(){return S.D[S.d]}
function swap(k){
 if(!playable()||!S.D[k]||k===S.d)return;
 if(S.P.carry)return toast("Put the survivor down before switching.");
 if(S.D[k].hp<=0)return toast("That droid needs repairs.");
 D().on=false;S.d=k;toast(WHO[k].n+" · "+abilityText())
}
function abilityText(){return ({red:"Aura",cam:"Highlight",orb:"Charge",crab:"Grip"})[S.d]}
function ability(){
 if(!playable()||S.P.stun>0)return;
 if(S.P.carry)return toast("Put the survivor down to use an ability.");
 let d=D();if(d.on){d.on=false;return}
 if(d.ab<(S.d==="orb"?24:7))return toast("Recharging…");
 if(S.d==="orb"){d.ab-=24;S.dash=.16;S.angle={...S.P.face};return}
 d.on=true
}
const active=k=>S.d===k&&D().on;
function zoneAt(x,y){return S.zones.find(z=>dist(z,{x,y})<z.r)}
const ready=v=>v.state==="normal"&&v.conds.every(c=>v.treated.includes(c));
function canTake(v,z){return ready(v)&&!!z}
function clearLine(a,b){for(let i=1;i<=9;i++)if(solidAt(a.x+(b.x-a.x)*i/10,a.y+(b.y-a.y)*i/10,2))return false;return true}
function nearVictim(){
 return S.vic.filter(v=>!v.extracted&&!v.escort&&v!==S.P.carry&&dist(v,S.P)<C.pickR&&clearLine(S.P,v)).sort((a,b)=>dist(a,S.P)-dist(b,S.P))[0]
}
const near=(a,r=55)=>dist(S.P,a)<r;
function context(){
 let v=nearVictim(),c=S.P.carry?(zoneAt(S.P.x,S.P.y)?"Drop off":"Set down"):v?"Carry":"";
 const a=action();
 if(a&&(!v||S.P.carry||a.first||ready(v)))return {...a,c};
 if(!S.P.carry&&v)return {e:"Check",c,go:()=>openMenu(v)};
 return {e:"",c}
}
function interact(){if(!playable()||S.P.stun>0)return;let ctx=context();if(ctx.go)ctx.go();else toast(hint())}
function dropExt(){if(S.P.ext&&playable()){S.P.ext=false;S.ext=pt(S.P.x,S.P.y);toast("Extinguisher set down.")}}
function carry(){
 if(!playable()||S.P.stun>0)return;
 const p=S.P;if(p.ext)return toast("Drop the extinguisher with X first.");
 if(p.carry){
  const v=p.carry;v.x=p.x;v.y=p.y;p.carry=null;const z=zoneAt(v.x,v.y);
  if(canTake(v,z))extract(v,z);else toast(ready(v)?"Pick up with C to keep moving.":"Use E to check "+v.name+".");return
 }
 const v=nearVictim();if(!v)return toast("Move closer to a survivor.");
 if(v.state==="agitated"&&!inHazard(v))return toast("Calm them first with E or Red’s aura.");
 if(!(S.d==="crab"&&MAP.id==="m4a"))D().on=false;
 p.carry=v;toast(ready(v)?"Bring them to a green zone.":"Move to safety, put them down and use E.")
}
function extract(v,z){if(v.extracted)return;v.extracted=true;v.escort=null;toast(v.name+" rescued · "+z.n);checkEnd()}
function checkEnd(){if(!S.over&&S.vic.every(v=>v.extracted)&&levelDone())finish(true)}
function unstuck(){
 if(!playable())return;
 if(S.P.carry){S.P.carry.x=S.P.x;S.P.carry.y=S.P.y;S.P.carry=null}
 S.P.x=MAP.spawn[0];S.P.y=MAP.spawn[1];S.dash=0;S.P.stun=0;S.anchor=null;D().on=false;resetInput();toast("Back at the entrance.")
}
function objective(){
 const total=S.vic.length,saved=S.vic.filter(v=>v.extracted).length;
 return "<b>"+saved+" / "+total+" rescued</b> · "+(S.P.carry?(ready(S.P.carry)?"C to drop off in a green zone.":"C to set down safely, then E to check."):hint())
}
