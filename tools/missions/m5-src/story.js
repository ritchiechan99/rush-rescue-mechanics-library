function outside(){return S.P.y>=733&&S.P.x<635}
function action(){
 const p=S.P;
 if(S.cargo){
  const q=jamTarget();
  return {first:true,e:q?"Jam press":"Drop box",go(){
   S.cargo=false;
   if(q){q.jam=true;toast("Piston wedged open. Safe in both directions.")}
   else{S.boxes.push(pt(p.x,p.y));toast("Box set down.")}
  }}
 }
 if(!S.shortcut.gone&&p.y<715&&near(S.side,55))return {e:"Shortcut",go(){openGate(S.shortcut);toast("Shortcut open. Workers can use it too.")}};
 if(!S.exit.gone&&p.x>653&&near(S.gen,68))return {e:"Generator",go(){openGate(S.exit);toast("Exit open. Take the west path back to the ambulance.")}};
 if(!S.stack.gone&&near(ctr(S.stack),89)&&p.x<274&&p.y>483&&p.y<555)return {e:"Shift load",go(){
  S.work+=active("crab")?3:1;
  if(S.work>=3){openGate(S.stack);toast("Passage cleared. Check the operator.")}
  else toast("Heavy load · "+S.work+"/3. Use E again, Crab’s Grip or Orb’s Charge.")
 }};
 const sw=S.switches.find(b=>near(b,47)&&clearLine(p,b));
 if(sw)return {e:"Reverse",go(){S.dir*=-1;S.flips++;toast(S.dir===1?"Belt moving uphill.":"Belt reversed · downhill.")}};
 if(p.ext)return {e:"Spray",go(){S.spray=.48;toast("Extinguisher tested. No active fire.",1.4)}};
 if(!p.carry){
  const tool=S.tools.find(b=>near(b,36)&&clearLine(p,b));
  if(tool)return {e:"Take tool",go(){S.tools.splice(S.tools.indexOf(tool),1);p.ext=true;toast("E to test · X to drop.")}};
  const box=S.boxes.find(b=>near(b,42)&&clearLine(p,b));
  if(box)return {e:"Take box",go(){S.cargo=true;S.boxes.splice(S.boxes.indexOf(box),1);toast("Carry to a piston base and press E to wedge it open.")}};
 }
 const worker=S.staff.find(n=>!n.out&&n.friend&&!ready(n.friend)&&near(n,45));
 if(worker)return {e:"Talk",go(){toast("“I’m staying until you treat my friend.”")}}
}
function hint(){
 if(S.cargo)return jamTarget()?"E · Jam this piston.":"Bring the box to a press on the north ramps.";
 if(S.P.ext)return "X · Drop the extinguisher before carrying someone.";
 if(S.P.x<556&&S.P.y<343&&S.P.y>145)return "Green means go. Wait between presses on red.";
 if(outside()&&S.time<4)return "Go north through the open entrance.";
 if(S.vic.every(v=>v.extracted))return "Wait for the last workers to get clear.";
 if(!S.vic[0].extracted)return S.stack.gone?"Check the operator in the work bay.":"West of the worktables · E to move the crates.";
 if(!S.vic[2].extracted)return "Take the underpass to the friend by the ramps.";
 if(!S.vic[1].extracted)return "North ramps · time the presses or wedge them with boxes.";
 if(!S.vic[3].extracted)return "Search the east hall beside the chemical vats.";
 return S.exit.gone?"Find the engineer beside the generator.":"Southeast · press the generator button from inside."
}
function stateText(){return S.cargo?"Carrying box":floorName()}
const levelDone=()=>S.staff.every(n=>n.out);
const summary=()=>[["Workers out",S.staff.filter(n=>n.out).length+" / 6"],["Pistons jammed",S.presses.filter(q=>q.jam).length+" / 2"],["Belt reversals",S.flips],["Shortcut",S.shortcut.gone?"Open":"Closed"],["Generator",S.exit.gone?"Online":"Offline"]];
const closing=()=>"All five survivors reached the ambulance. The crowd and both companions are out.";
// The shared carrying logic normally only checks for an extinguisher.
// Hide nearby survivors while handling a box so it always gets dropped first.
const factoryNear=nearVictim;
nearVictim=()=>S.cargo?undefined:factoryNear();
const baseUnstuck=unstuck;
unstuck=()=>{if(playable()){S.below=false;baseUnstuck()}};
