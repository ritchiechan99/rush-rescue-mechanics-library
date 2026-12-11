// ------------------------------------------------------------------ story
function intro(){
 say([["heath","Red! You came. The A&E is swamped, people keep turning up with the same symptoms."],
  ["heath","Help give first aid to the people in the queue. Anyone bleeding heavily, bring them in here to me."],
  ["heath","Everyone else can wait at the triage tent across the compound."],
  ["cam","I’ll keep my Highlight ready. Switch to me any time: tap my portrait, or press 2."],["red","On it!"]]);
}
function explosion(){S.shake=.6;S.flash=.5}
function finishMission(){
 if(S.over)return;S.over=true;
 say([["heath","That’s everyone from the queue. Thank you, Red."],["heath","The hospital can’t take everyone. Go out there and help people in the field, before they ever need to come here."],["cam","Let’s go!"]],showEnd);
}
function openFront(){const f=S.obs.find(o=>o.id==="front");f.gone=true;S.F.front=true;toast("The nurse opened the front of the queue.",3)}
function lockNurse(){
 S.F.locked=true;S.obs.find(o=>o.id==="thirsty").gone=false;S.nurse.state="locked";
 say([["nurse","Hey, let go! Sir, I need to get through."],["thirsty","Water… I need water first. I’m not letting go until I get some."],["red","He’s blocking the back of the queue. Maybe I can find him a drink."]]);
}
function giveWater(){
 S.P.cup=false;S.F.watered=true;S.M.water=true;const t=S.obs.find(o=>o.id==="thirsty");
 say([["thirsty","Ahh… thank you, little robot."],["nurse","Thank goodness. I’ll get back inside."]],()=>{t.gone=true;S.nurse.state="home";escape("The crowd saw the gap and is pushing out of the queue!")});
}
function escape(why){
 if(S.F.escaped)return;S.F.escaped=true;S.crowdState="out";S.crowdMode="scatter";S.crowdT=C.crowdSwitch;explosion();
 // the crowd shoves some barricades out of the way as it leaves
 S.obs.filter(o=>o.pen&&!o.gone).forEach((o,i)=>{if(i%2)return;const ny=o.y+70*K;if(rectFree(o,o.x,ny))o.y=ny;else o.gone=true});
 for(const n of S.crowd)retarget(n);
 toast(why,3.5);
 if(S.nuis.every(n=>n.state==="away"))for(const n of S.nuis)n.state="gate";
}
// ------------------------------------------------------------------ actions
function D(){return S.D[S.d]}
function swap(k){
 if(!S.started||S.over&&!S.dlg.length)return;
 if(!S.party.includes(k)||k===S.d)return;
 if(S.P.carry){toast("You can’t swap droids while carrying someone.");return}
 if(S.menu||S.mg)return;
 D().on=false;S.d=k;
}
function ability(){if(!S.started||S.dlg.length||S.menu||S.mg)return;const d=D();if(!d.on&&S.P.carry&&S.d!=="red"){toast("Abilities are blocked while carrying. Only Red’s aura can be switched on at any time.");return}if(!d.on&&d.ab<10){toast("The ability bar is empty. It refills while the ability is off.");return}d.on=!d.on}
function dash(){}
function nearVictim(){let b=null,bd=C.pickR;for(const v of S.vic){if(v.extracted||v.lost||v===S.P.carry)continue;const dd=dist(v,S.P);if(dd<bd){bd=dd;b=v}}return b}
function zoneAt(x,y){for(const z of S.zones)if(Math.hypot(x-z.x,y-z.y)<z.r)return z;return null}
function nearNuis(){return S.nuis.find(n=>n.state==="inside"&&!n.calm&&dist(n,S.P)<55)}
function context(){
 const P=S.P;
 if(P.carry){const z=zoneAt(P.x,P.y);return{e:null,c:z&&canTake(P.carry,z)?(z.ae?"Into A&E":"Leave at tent"):"Put down"}}
 const r={e:null,c:null};
 const v=nearVictim();if(v){r.e="Hold: check";r.c="Carry"}
 const th=S.obs.find(o=>o.id==="thirsty");
 if(!r.e&&!th.gone&&dist(ctr(th),P)<64)r.e=P.cup?"Give water":"Talk";
 if(!r.e&&S.nurse.state!=="inside"&&dist(S.nurse,P)<55)r.e="Talk";
 if(!r.e&&!P.cup&&dist(ctr(S.obs.find(o=>o.id==="cooler")),P)<64)r.e="Get water";
 if(!r.e&&dist(S.heath,P)<60)r.e="Talk";
 if(!r.e&&nearNuis())r.e="Talk";
 return r;
}
function interact(){
 if(S.dlg.length||S.menu||S.mg||S.over)return;
 const c=context(),P=S.P;
 if(c.e==="Hold: check"){S.eHoldV=nearVictim();S.eHold=0;return}
 if(c.e==="Get water"){P.cup=true;toast("Got a cup of water. X spills it.");return}
 if(c.e==="Give water"){giveWater();return}
 if(c.e!=="Talk")return;
 const th=S.obs.find(o=>o.id==="thirsty");
 if(!th.gone&&dist(ctr(th),P)<64){S.M.social++;say([["thirsty","Water… please. I’ll let go once I’ve had a drink."]]);return}
 if(S.nurse.state!=="inside"&&dist(S.nurse,P)<55){S.M.talkedNurse=true;S.M.social++;S.nurse.tag=true;
  if(S.F.locked&&!S.F.watered)say([["nurse","This gentleman won’t let me go until he’s had some water. There’s a water cooler by the A&E."]]);
  else say([["nurse","Oh, a medic droid! Thank you for helping."],["nurse","Careful around anyone who looks angry. If you can, help them calm down, or get them away from the queue."]]);return}
 if(dist(S.heath,P)<60){say([["heath","Heavy bleeding comes to me in the A&E. Everyone else goes to the triage tent across the compound."]]);return}
 const n=nearNuis();if(n){openTalk(n);return}
}
function openTalk(n){S.menu={talk:n,msg:null};stick={x:0,y:0};drawTalk()}
function drawTalk(){
 const m=S.menu,n=m.talk,el=$("menu");
 let h=`<button class="x" type="button" id="mX" aria-label="Close">✕</button><div style="display:flex;gap:10px;align-items:center"><span class="face">😠</span><div><h2>Nosy bystander</h2><p class="small">Agitated, and stirring up the crowd</p></div></div>`;
 if(m.msg)h+=`<div class="${m.msg[0]}">${m.msg[1]}</div>`;
 if(!n.calm&&n.state==="inside"){
  h+=`<p>“What’s going on in there? Why won’t they let anyone in? We have a right to know!”</p><h3>Answer</h3><div class="row" style="flex-direction:column;align-items:stretch">
  <button class="pb" data-a="kind">“You’re worried, and that’s fair. Everyone here is scared. Could you give the nurses some room?”</button>
  <button class="pb" data-a="prag">“The queue moves faster if people stay back. Please wait outside the barricades.”</button>
  <button class="pb" data-a="bad">“You’re in the way. Go home.”</button></div>`}
 el.innerHTML=h;el.classList.add("show");$("mX").onclick=closeMenu;
 el.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{const a=b.dataset.a;
  if(a==="bad"){n.annoy=Math.min(1,n.annoy+.5);m.msg=["warn","That only made them angrier."];drawTalk();return}
  n.calm=true;n.ag=0;S.M.calmed++;S.M.social++;if(a==="kind")S.M.kind++;else S.M.prag++;
  m.msg=["okmsg",a==="kind"?"“…Fine. I just want my mum to be okay.” They calm down.":"“…Alright, alright.” They step back and calm down."];drawTalk()});
}
function unstuck(){
 const P=S.P;let n=0;
 for(const o of S.obs){if(!o.home||o.gone)continue;if(o.pen&&S.F.escaped)continue;
  const h=o.home;if(Math.abs(o.x-h.x)<1&&Math.abs(o.y-h.y)<1)continue;
  const ok=rectFree(o,h.x,h.y)&&!circRect(P.x,P.y,C.R+2,{x:h.x,y:h.y,w:o.w,h:o.h});
  if(!ok)continue;o.x=h.x;o.y=h.y;n++}
 toast(n?`Moved ${n} object${n>1?"s":""} back to where ${n>1?"they":"it"} started.`:"Nothing needed moving back.",3);
}
function dropExt(){const P=S.P;if(P.cup){P.cup=false;toast("You spilled the water.")}}
function canTake(v,z){return ready(v)}
function ready(v){return v.state==="normal"&&v.conds.every(c=>v.treated.includes(c))}
function carry(){
 if(S.dlg.length||S.menu||S.mg||S.over)return;
 const P=S.P;
 if(P.carry){
  const v=P.carry,z=zoneAt(P.x,P.y);
  P.carry=null;v.x=P.x+P.face.x*20;v.y=P.y+P.face.y*20;
  if(!floorAt(v.x,v.y)){v.x=P.x;v.y=P.y}
  if(z&&!ready(v)){toast(`Treat ${v.name} first: hold Interact next to them to check and treat, then carry them in.`,3.5);return}
  if(z)extract(v,z);
  return}
 if(P.cup){toast("Put the cup down first (X), or deliver it.");return}
 const v=nearVictim();if(!v)return;
 if(v.state==="agitated"){v.known=true;toast(`${v.name} is too agitated to be picked up. Calm them first.`);return}
 if(S.M.tentFirst===null)S.M.tentFirst=S.zones[1].tag;
 if(!S.F.firstPick){S.F.firstPick=true;if(S.nurse.state==="inside")S.nurse.state="front"}
 P.carry=v;v.walk=false;if(S.d!=="red")D().on=false;
}
function extract(v,z){
 v.extracted=true;v.zone=z.id;
 const serious=v.conds.includes("bleeding");
 if(z.ae&&!serious){S.M.wrongZone++;toast(`${v.name} is in the A&E. Heath: “This one could have waited at the tent!”`,3.5)}
 else if(!z.ae&&serious){S.M.wrongZone++;toast(`${v.name} is at the tent, but heavy bleeding needed the A&E.`,3.5)}
 else toast(`${v.name} is safe ${z.ae?"in the A&E":"at the triage tent"}.`);
 if(S.vic.every(x=>x.extracted||x.lost))S.endT=.8;
}
