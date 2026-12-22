function action(){
 const p=S.P;
 if(!S.door.gone&&near(ctr(S.door),69))return {e:"Open door",go(){S.door.gone=true;if(!S.vic[0].extracted){S.warned=true;say([["vic","I can wait. Please check the other room first. They stopped answering me!"]])}}};
 const box=S.boxes.find(o=>!o.gone&&near(ctr(o),65));
 if(box&&!p.carry)return {e:"Move box",go(){box.gone=true;toast("Clutter moved aside.")}};
 if(!p.ext&&!p.carry&&!hiddenExt()&&near(S.ext,59))return {e:"Take tool",go(){p.ext=true;toast("E near flames to spray. X drops the tool.")}};
 if(p.ext){
 const f=S.fires.filter(f=>f.on&&near(f,124)&&!S.obs.some(o=>!o.gone&&["wall","door"].includes(o.kind)&&Array.from({length:10},(_,i)=>i/10).some(t=>circRect(p.x+(f.x-p.x)*t,p.y+(f.y-p.y)*t,1,o)))).sort((a,b)=>dist(a,p)-dist(b,p))[0];
 if(f)return {e:"Spray",first:true,go(){f.on=false;S.jet={...f,t:S.t};toast(f.n+" fire out.")}}
 }
}
function hint(){if(S.arrival)return "Pass the green extraction zone and enter the flat.";
 if(S.P.ext)return S.fires.some(f=>f.on)?"E sprays nearby fire. Target the socket first.":"Drop the extinguisher with X.";
 if(!S.kitchen&&!S.entered)return "Extinguisher by the fridge · bedrooms east.";
 if(S.fires[0].on)return "Find the kitchen extinguisher or rescue the resident on the right.";
 return !S.vic[0].extracted?"Check the open bedroom on the right.":"Check the upper bedroom."}
const levelDone=()=>true,stateText=()=>S.heat>1?"Heat ×"+Math.ceil(S.heat):S.slow>0?"Family slowed":"";
const closing=()=>"Heath calls from A&E. Red and Cam head to the hospital.";
const summary=()=>[["Kitchen searched",S.kitchen?"Yes":"No"],["Fires still burning",S.fires.filter(f=>f.on).length],["Family collisions",S.bumps||0],["Warning heard",S.warned?"Yes":"No"]];
