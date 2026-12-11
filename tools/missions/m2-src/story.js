// ------------------------------------------------------------------ story
function intro(){
 say([["red","That’s the Shawlside drawbridge. One half went up and the other half is stuck… people are trapped on it!"],
  ["crab","Hey! Hey, you! My home is under that bridge and it’s falling apart!"],
  ["crab","There are people stuck up on the deck. I’ll help. The current doesn’t bother me, and I can grip things and pull them."],
  ["cam","Let’s look around first. The bridge could move again. Switch to Crab with 3, or tap their portrait."]],()=>{S.party=["red","cam","crab"];S.F.crab=true;$("pcrab").hidden=false});
}
function explosion(){S.shake=.6;S.flash=.35}
function finishMission(){
 if(S.over)return;S.over=true;
 say([["crab","You got everyone off! Thank you. I feel… inspired, actually."],["crab","I’ll see you around, Red."],["cam","The barricades are moving. The ambulance can get through now."]],showEnd);
}
function startTilt(){
 S.F.tilt=true;explosion();
 for(const v of S.vic)if(!v.extracted&&!onBridge(v))S.M.evacBeforeTilt++;
 toast("The bridge is tilting! Anything loose on it will slide off into the river.",4);
 say([["cam","The deck is tilting! Get everyone off before they slide into the river."]]);
 if(!S.F.crowdOut){S.F.crowdOut=true;S.crowdState="push";S.crowdT=5}
}
// ------------------------------------------------------------------ actions
function D(){return S.D[S.d]}
function swap(k){
 if(!S.started||S.over&&!S.dlg.length)return;
 if(!S.party.includes(k)||k===S.d)return;
 if(S.P.carry){toast("You can’t swap droids while carrying someone.");return}
 if(S.menu||S.mg)return;
 letGo(true);D().on=false;S.d=k;
 if(k==="crab")S.P.wl=0;
}
function letGo(quiet){const P=S.P;if(P.grip&&P.grip!=="anchor"){const o=P.grip;o.held=false;if(o.push!=="heavy"){const nx=P.x+P.face.x*(C.R+o.w/2+4)-o.w/2,ny=P.y+P.face.y*(C.R+o.h/2+4)-o.h/2;if(rectFree(o,nx,ny)&&!circRect(P.x,P.y,C.R,{x:nx,y:ny,w:o.w,h:o.h})){o.x=nx;o.y=ny}checkFall(o)}}P.grip=null;if(S.d==="crab")S.D.crab.on=false;if(!quiet)toast(S.d==="crab"?"Crab let go.":"Put it down.")}
function gripTarget(){const P=S.P;let b=null,bd=24;for(const o of S.obs){if(o.gone||!o.push||o.pen&&false)continue;const cx=Math.max(o.x,Math.min(P.x,o.x+o.w)),cy=Math.max(o.y,Math.min(P.y,o.y+o.h)),d=Math.hypot(P.x-cx,P.y-cy)-C.R;if(d<bd){bd=d;b=o}}return b}
function ability(){
 if(!S.started||S.dlg.length||S.menu||S.mg)return;const d=D(),P=S.P;
 if(!d.on&&P.carry&&S.d!=="red"){toast("Abilities are blocked while carrying. Only Red’s aura can be switched on at any time.");return}
 if(!d.on&&d.ab<10){toast("The ability bar is empty. It refills while the ability is off.");return}
 if(S.d!=="crab"){d.on=!d.on;return}
 if(d.on){letGo();return}
 const o=gripTarget();
 if(o){P.grip=o;o.held=true;o.L=Math.max(dist(ctr(o),P),C.R+Math.max(o.w,o.h)/2*0.6);d.on=true;S.M.pulled++;toast(o.push!=="heavy"?`Crab is carrying the ${o.label.replace(/ \(.*\)/,"").toLowerCase()}.`:`Crab is pulling the ${o.label.replace(/ \(.*\)/,"").toLowerCase()} (Heavy pull, base ability). Walk away from it to pull it along.`,2.6);return}
 if(onBridge(P)){P.grip="anchor";d.on=true;S.M.anchored=true;toast("Crab is gripping the deck and won’t slide. Grip again to let go.",2.6);return}
 toast("Nothing light or medium next to Crab to grip.");
}
function dash(){}
function nearVictim(){let b=null,bd=C.pickR;for(const v of S.vic){if(v.extracted||v.lost||v===S.P.carry)continue;const dd=dist(v,S.P);if(dd<bd){bd=dd;b=v}}return b}
function zoneAt(x,y){for(const z of S.zones)if(Math.hypot(x-z.x,y-z.y)<z.r)return z;return null}
function buoyObj(){return S.obs.find(o=>o.id==="buoy")}
function context(){
 const P=S.P;
 if(P.carry){const z=zoneAt(P.x,P.y);return{e:null,c:z&&canTake(P.carry,z)?"Into ambulance":"Put down"}}
 const r={e:null,c:null};
 const v=nearVictim();
 if(v&&P.buoy&&v.water&&!v.buoy)r.e="Give buoy";
 else if(v){r.e="Hold: check";r.c="Carry"}
 const b=buoyObj();if(!r.e&&!P.buoy&&!b.gone&&dist(ctr(b),P)<50)r.e="Take buoy";
 if(P.grip&&P.grip!=="anchor"&&S.d!=="crab")r.c="Put down";
 else if(!r.c&&!P.grip&&!P.buoy){const o=gripTarget();if(o&&o.push==="light")r.c="Pick up"}
 return r;
}
function interact(){
 if(S.dlg.length||S.menu||S.mg||S.over)return;
 const c=context(),P=S.P;
 if(c.e==="Hold: check"){S.eHoldV=nearVictim();S.eHold=0;return}
 if(c.e==="Take buoy"){if(P.grip)letGo(true);P.buoy=true;buoyObj().gone=true;toast("Got the life buoy. Put it on someone in the river (Interact). X drops it.",3.2);return}
 if(c.e==="Give buoy"){const v=nearVictim();v.buoy=true;P.buoy=false;S.M.buoy=true;toast(`${v.name} has the life buoy and is staying afloat.`,3);return}
}
function unstuck(){
 const P=S.P;let n=0;
 for(const o of S.obs){if(!o.home||o.gone||o.held)continue;if(o.pen&&S.F.crowdOut)continue;
  const h=o.home;if(Math.abs(o.x-h.x)<1&&Math.abs(o.y-h.y)<1)continue;
  const ok=rectFree(o,h.x,h.y)&&!circRect(P.x,P.y,C.R+2,{x:h.x,y:h.y,w:o.w,h:o.h});
  if(!ok)continue;o.x=h.x;o.y=h.y;n++}
 toast(n?`Moved ${n} object${n>1?"s":""} back to where ${n>1?"they":"it"} started.`:"Nothing needed moving back.",3);
}
function dropExt(){const P=S.P;if(P.buoy){P.buoy=false;const b=buoyObj();b.gone=false;b.x=P.x-15;b.y=P.y-15;if(inWater(P.x,P.y)){b.gone=true;b.lostInRiver=true;toast("The life buoy floated away.")}else toast("You put the life buoy down.")}}
function canTake(v,z){return ready(v)}
function ready(v){return v.state==="normal"&&v.conds.every(c=>v.treated.includes(c))}
function carry(){
 if(S.dlg.length||S.menu||S.mg||S.over)return;
 const P=S.P;
 if(P.carry){
  const v=P.carry,z=zoneAt(P.x,P.y);
  P.carry=null;v.x=P.x+P.face.x*20;v.y=P.y+P.face.y*20;
  if(!floorAt(v.x,v.y)||onBridge(P)!==onBridge(v)||inWater(P.x,P.y)!==inWater(v.x,v.y)){v.x=P.x;v.y=P.y}
  v.water=inWater(v.x,v.y);
  if(z&&!ready(v)){toast(`Treat ${v.name} first: hold Interact next to them to check and treat, then carry them in.`,3.5);return}
  if(z)extract(v,z);
  return}
 if(P.grip&&P.grip!=="anchor"){if(S.d!=="crab"){letGo();return}toast("Let go of what Crab is gripping first (F).");return}
 if(!P.buoy&&!nearVictim()){const o=gripTarget();if(o&&o.push==="light"){P.grip=o;o.held=true;toast(`Picked up the ${o.label.replace(/ \(.*\)/,"").toLowerCase()}. Carry (C) again puts it down.`);return}if(o&&S.d!=="crab"){toast(o.push==="medium"?"Only Crab can carry a medium object. Push it instead.":"Too heavy to carry. Push it, or Crab can pull it.");return}}
 if(P.grip==="anchor")letGo(true);
 const v=nearVictim();if(!v)return;
 if(v.state==="agitated"){v.known=true;toast(`${v.name} is too agitated to be picked up. Calm them first.`);return}
 if(v.water)S.M.caughtInRiver++;
 P.carry=v;v.water=false;if(S.d!=="red")D().on=false;
}
function extract(v,z){
 v.extracted=true;v.zone=z.id;toast(`${v.name} is safe in the ambulance.`);
 if(S.vic.every(x=>x.extracted||x.lost))S.endT=.8;
}
