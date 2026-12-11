// ------------------------------------------------------------------ simulation
const onBridge=p=>inR(p.x,p.y,DECK)||inR(p.x,p.y,RAMP);
const inWater=(x,y)=>inR(x,y,WATER)&&!inR(x,y,DECK)&&!inR(x,y,RAMP);
const SPOTS=[{x:560,y:1095,n:"the front of the bridge"},{x:900,y:1275,n:"the ambulance"},{x:1320,y:1065,n:"the shoreline"}];
function moveAxis(dx,dy){
 const P=S.P,R=C.R;let nx=P.x+dx,ny=P.y+dy;
 if(!circleFloor(nx,ny,R))return false;
 const fromB=onBridge(P),toB=inR(nx,ny,DECK)||inR(nx,ny,RAMP);
 if(!fromB&&toB&&inWater(P.x,P.y))return false;
 let fall=false;
 if(fromB&&!toB&&inWater(nx,ny)){if(ny<DECK.y+6||inR(nx,ny,OPENZ))fall=true;else return false}
 const o=solidAt(nx,ny,R);
 if(!o){const via=inR(nx,ny,OPENZ);P.x=nx;P.y=ny;if(fall)splash(via);return true}
 if(!o.push||o===P.grip)return false;
 const f=C.push[o.push];const mx_=dx*f,my_=dy*f;
 if(rectFree(o,o.x+mx_,o.y+my_)&&!S.crowd.some(n=>circRect(n.x,n.y,C.npcR,{x:o.x+mx_,y:o.y+my_,w:o.w,h:o.h}))){o.x+=mx_;o.y+=my_;if(o.pen)S.M.pushedBar=true;if(!solidAt(P.x+mx_,P.y+my_,R)&&circleFloor(P.x+mx_,P.y+my_,R)){P.x+=mx_;P.y+=my_}checkFall(o);return true}
 return false;
}
function splash(via){
 const P=S.P;S.M.falls++;S.shake=.3;
 if(P.grip&&P.grip!=="anchor")letGo(true);
 let msg=via?"Jumped through the opening into the river.":"Fell off the edge into the river.";
 if(P.carry){S.M.vicHurt++;P.carry.hurt++;msg+=` ${P.carry.name} was hurt by the fall.`;if(via)S.M.shortcut++}
 if(S.debris.some(d=>circRect(P.x,P.y,C.R+12,d))){stun(1,12);msg+=" Landed on floating debris!"}
 toast(msg,3.4);
}
function checkFall(o){
 if(o.gone)return;const c=ctr(o);
 if(onBridge(c)||!inWater(c.x,c.y))return;
 o.gone=true;o.fell=true;
 if(o.held&&S.P.grip===o){S.P.grip=null;S.D.crab.on=false}
 o.held=false;
 if(o.kind==="cable"){S.M.cableDrop=true;toast("The cable dropped off the bridge into the river.")}
 else{toast(`The ${o.label.replace(/ \(.*\)/,"").toLowerCase()} fell into the river.`);if(o.kind!=="cargo")S.debris.push({x:c.x-22,y:c.y,w:44,h:30,tag:false,label:"Floating debris"})}
}
function stun(t,dmg){const P=S.P;if(P.stun>0)return;P.stun=t;S.M.stuns++;D().hp-=dmg;S.M.minHp=Math.min(S.M.minHp,D().hp);S.shake=.25;if(D().hp<=0)knockout()}
const redNear=p=>S.d==="red"&&D().on&&Math.hypot(p.x-S.P.x,p.y-S.P.y)<C.aura;
const npcOk=(x,y)=>inR(x,y,{x:BANK.x+12,y:BANK.y+12,w:BANK.w-24,h:BANK.h-24})&&!solidAt(x,y,C.npcR);
function npcMove(n,dx,dy){if(npcOk(n.x+dx,n.y))n.x+=dx;if(npcOk(n.x,n.y+dy))n.y+=dy}
function retarget(n){const s=SPOTS[S.crowdSpot];for(let i=0;i<20;i++){const a=Math.random()*7,r=30+Math.random()*90,x=s.x+Math.cos(a)*r,y=s.y+Math.sin(a)*r*.7;if(npcOk(x,y)){n.tx=x;n.ty=y;return}}n.tx=s.x;n.ty=s.y}
function updateCrowd(dt){
 const P=S.P;
 if(S.crowdState==="push"){S.crowdT-=dt;for(const o of S.obs)if(o.pen&&!o.gone){const nx=o.x+6*dt;if(rectFree(o,nx,o.y)&&!circRect(P.x,P.y,C.R,{x:nx,y:o.y,w:o.w,h:o.h}))o.x=nx}
  if(S.crowdT<=0){S.crowdState="out";S.crowdT=C.crowdSwitch;S.obs.filter(o=>o.pen&&!o.gone).forEach((o,i)=>{if(i%2)return;const nx=o.x+60;if(rectFree(o,nx,o.y+20))o.x=nx,o.y+=20});for(const n of S.crowd)retarget(n);toast(`The crowd broke through and is gathering at ${SPOTS[0].n}.`,3)}}
 if(S.crowdState==="out"){S.crowdT-=dt;if(S.crowdT<=0){S.crowdSpot=(S.crowdSpot+1)%3;S.crowdT=C.crowdSwitch;for(const n of S.crowd)retarget(n);toast(`The crowd is moving to ${SPOTS[S.crowdSpot].n}.`,2.4)}}
 const out=S.crowdState==="out";
 for(const n of S.crowd){
  let near=false;for(const m of S.crowd)if(m!==n&&m.ag>=.6&&Math.hypot(m.x-n.x,m.y-n.y)<48){near=true;break}
  if(near&&out)n.ag=Math.min(1,n.ag+.03*dt);
  const red=redNear(n);if(red){n.ag=Math.max(0,n.ag-.3*dt);if(!n.calmedOnce&&n.ag<.2){n.calmedOnce=true;S.M.calmed++;S.M.kind++}}
  let vx=0,vy=0;const slow=red?.5:1;
  if(out&&n.tx!==null){const dx=n.tx-n.x,dy=n.ty-n.y,dd=Math.hypot(dx,dy);if(dd>8){const sp=(n.ag>=.6?70:45)*slow;vx=dx/dd*sp;vy=dy/dd*sp}}
  else if(S.crowdState==="push"){vx=30}
  else{vx=(n.hx-n.x)*.8;vy=(n.hy-n.y)*.8}
  if(red){const dx=n.x-P.x,dy=n.y-P.y,dd=Math.hypot(dx,dy)||1;vx+=dx/dd*55;vy+=dy/dd*55}
  for(const m of S.crowd)if(m!==n){const dx=n.x-m.x,dy=n.y-m.y,dd=Math.hypot(dx,dy);if(dd<24&&dd>0){vx+=dx/dd*(24-dd)*5;vy+=dy/dd*(24-dd)*5}}
  const dx=n.x-P.x,dy=n.y-P.y,dd=Math.hypot(dx,dy);
  if(dd<C.R+C.npcR+2&&dd>0){const o=C.R+C.npcR+2-dd;vx+=dx/dd*o*9;vy+=dy/dd*o*9;if(n.ag>=.6&&out&&S.stunCD<=0){stun(.8,4);S.stunCD=2.5;toast("A worried bystander shoved you!")}}
  npcMove(n,vx*dt,vy*dt);
 }
 if(S.stunCD>0)S.stunCD-=dt;
}
function tickClock(dt){
 if(!S.started||S.over||!S.F.crab)return;S.clock+=dt;
 if(!S.F.tilt&&S.clock>=C.tiltAt)startTilt();
 if(S.F.tilt)S.tilt=Math.min(1,(S.clock-C.tiltAt)/C.tiltFull);
}
const SLIDE={light:40,medium:28,heavy:18};
function slideStuff(dt){
 const P=S.P,t=S.tilt;if(t<=0)return;
 for(const o of S.obs){if(o.gone||!o.push||o.held||o.pen)continue;const c=ctr(o);if(!inR(c.x,c.y,DECK))continue;
  const s=t*SLIDE[o.push]*dt,ny=o.y-s;
  if(circRect(P.x,P.y,C.R,{x:o.x,y:ny,w:o.w,h:o.h})){if(o.push!=="light"&&S.slideCD<=0&&t>.3){stun(.6,5);S.slideCD=2;toast(`The sliding ${o.label.replace(/ \(.*\)/,"").toLowerCase()} hit you!`)}continue}
  if(rectFree(o,o.x,ny)){o.y=ny;checkFall(o)}}
 if(S.slideCD>0)S.slideCD-=dt;
 for(const v of S.vic){if(v.extracted||v===P.carry||v.water||!inR(v.x,v.y-4,{x:DECK.x,y:DECK.y-10,w:DECK.w,h:DECK.h+10}))continue;v.y-=t*22*dt;
  if(v.y<DECK.y+2){v.y=DECK.y-24;v.water=true;S.M.vicFalls++;if(v.state==="agitated"){v.state="normal";v.settle=0}toast(`${v.name} slid off the bridge into the river!`,3.4)}}
}
function updateRiver(dt){
 const P=S.P;
 for(const d of S.debris){d.x+=C.debrisSpeed*dt;if(d.x>WATER.x+WATER.w-50)d.x=WATER.x+10;
  if(inWater(P.x,P.y)&&circRect(P.x,P.y,C.R,d)&&(S.debCD||0)<=0){stun(.8,6);S.M.debrisHits++;S.debCD=1.5;toast("Floating debris hit you!")}}
 if(S.debCD>0)S.debCD-=dt;
 for(const v of S.vic){if(!v.water||v.extracted||v===P.carry)continue;
  v.x=Math.min(WATER.x+WATER.w-22,v.x+C.vicDrift*(v.buoy?.6:1)*dt);
  if(!v.buoy&&!v.drowned){v.dr+=dt/C.drown;if(v.dr>=1){v.drowned=true;v.state="unconscious";v.known=true;toast(`${v.name} went under: cardiac arrest from drowning. Get them out and revive them.`,4)}}}
}
function updateGrip(dt,px,py){
 const P=S.P,o=P.grip;if(!o||o==="anchor")return;
 if(o.push!=="heavy"){o.x=P.x-o.w/2;o.y=P.y-o.h/2-20;if(o.kind==="chest"&&Math.abs(o.home.y-o.y)>40)S.M.leftClear=true;return}
 const c=ctr(o),d=dist(c,P);if(d<=o.L+1)return;
 const tx=P.x+(c.x-P.x)/d*o.L,ty=P.y+(c.y-P.y)/d*o.L;let mx=tx-c.x,my=ty-c.y;
 const n=Math.ceil(Math.hypot(mx,my)/3)||1;
 for(let i=0;i<n;i++){const sx=mx/n,sy=my/n;if(rectFree(o,o.x+sx,o.y)&&!circRect(P.x,P.y,C.R-2,{x:o.x+sx,y:o.y,w:o.w,h:o.h}))o.x+=sx;if(rectFree(o,o.x,o.y+sy)&&!circRect(P.x,P.y,C.R-2,{x:o.x,y:o.y+sy,w:o.w,h:o.h}))o.y+=sy}
 if(dist(ctr(o),P)>o.L+14){P.x=px;P.y=py}
 if(o.id==="stallL"&&Math.hypot(o.x-o.home.x,o.y-o.home.y)>40)S.M.leftClear=true;
 checkFall(o);
}
function update(dt){
 if(S.started&&!S.dlg.length&&(S.menu||S.mg))tickClock(dt);
 if(!S.started||S.dlg.length||S.menu||S.mg){if(S.mg)stepMg(dt);return}
 S.t+=dt;if(!S.over)S.time+=dt;
 tickClock(dt);
 const P=S.P,d=D();
 if(S.eHoldV){if(held.E&&dist(S.eHoldV,P)<C.pickR&&!P.carry){S.eHold+=dt;if(S.eHold>=C.holdCheck){const v=S.eHoldV;S.eHoldV=null;S.eHold=0;held.E=false;openMenu(v);return}}else{S.eHoldV=null;S.eHold=0}}
 let ix=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),iy=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0);
 if(stick.x||stick.y){ix=stick.x;iy=stick.y}
 const im=Math.hypot(ix,iy);if(im>1){ix/=im;iy/=im}
 if(im>.1&&!(P.grip&&P.grip!=="anchor"&&P.grip.push==="heavy"))P.face={x:ix/Math.max(im,1e-3),y:iy/Math.max(im,1e-3)};
 if(P.stun>0){P.stun-=dt;ix=0;iy=0}
 if(P.grip==="anchor"){ix=0;iy=0}
 const wet=inWater(P.x,P.y),crab=S.d==="crab";
 if(wet){if(crab){P.wl=0;S.M.crabWater+=dt}else{P.wl=Math.min(3,Math.max(P.wl,1)+dt/4);S.M.waterT+=dt}}else P.wl=Math.max(0,P.wl-dt/3);
 S.M.maxWl=Math.max(S.M.maxWl,P.wl);
 const touching=S.crowd.some(n=>Math.hypot(n.x-P.x,n.y-P.y)<C.R+C.npcR+4);
 const drag=P.grip&&P.grip!=="anchor"&&P.grip.push==="heavy";
 const sp=C.speed*(1-.17*P.wl)*(P.carry?C.carry:1)*(touching?.45:1)*(wet&&!crab?.7:1)*(drag?.5:P.grip&&P.grip!=="anchor"&&P.grip.push==="medium"?.85:1);
 let vx=ix*sp,vy=iy*sp;
 if(wet&&!crab)vx+=(Math.hypot(ix,iy)>.1?C.currentMoving:C.current);
 const px=P.x,py=P.y;
 const steps=Math.ceil(Math.hypot(vx,vy)*dt/4)||1;
 for(let i=0;i<steps;i++){moveAxis(vx*dt/steps,0);moveAxis(0,vy*dt/steps)}
 if(S.tilt>0&&inR(P.x,P.y,DECK)&&P.grip!=="anchor"){const s=S.tilt*20*dt,n=Math.ceil(s/4)||1;for(let i=0;i<n;i++)moveAxis(0,-s/n)}
 updateGrip(dt,px,py);
 if(P.carry){P.carry.x=P.x;P.carry.y=P.y-4}
 if(!S.F.onBridge&&onBridge(P)){S.F.onBridge=true;S.M.tagsBeforeBridge=S.marks.filter(m=>m.tag).length+S.debris.filter(m=>m.tag).length}
 const vr=S.d==="cam"&&d.on?C.camView:C.view;
 for(const t of taggables()){if(t.tag||t.gone)continue;const p=t.w?ctr(t):t;if(Math.hypot(p.x-P.x,p.y-P.y)<vr){t.tag=true;S.M.tags++;S.parts.push({x:p.x,y:p.y-20,t:0,txt:"!"})}}
 for(const k of S.party){const dd=S.D[k];if(dd.on&&k===S.d){dd.ab-=(k==="crab"?C.crabDrain:C.drain)*dt;if(dd.ab<=0){dd.ab=0;if(k==="crab")letGo(true);dd.on=false;toast(k==="red"?"The aura ran out.":k==="cam"?"The highlight ran out.":"Crab’s grip gave out.")}}else dd.ab=Math.min(100,dd.ab+C.recharge*dt)}
 for(const v of S.vic){if(v.state!=="agitated"||v.extracted)continue;
  if(S.d==="red"&&d.on&&dist(v,P)<C.aura){v.settle+=dt;if(v.settle>=C.settle){v.state="normal";v.known=true;toast(`${v.name} has calmed down.`)}}else v.settle=Math.max(0,v.settle-dt*.5)}
 slideStuff(dt);updateRiver(dt);updateCrowd(dt);
 if(d.hp<100)d.hp=Math.min(100,d.hp+(zoneAt(P.x,P.y)?6:1)*dt);
 if(S.endT>0){S.endT-=dt;if(S.endT<=0)finishMission()}
 if(S.shake>0)S.shake-=dt;if(S.flash>0)S.flash-=dt;
 for(const p of S.parts)p.t+=dt;S.parts=S.parts.filter(p=>p.t<1);
 if(S.toastT>0){S.toastT-=dt;if(S.toastT<=0)$("toast").classList.remove("show")}
}
function taggables(){const o=S.obs.filter(o=>o.tag!==undefined);return [...S.vic,...S.zones,...S.marks,...S.debris,...o]}
function knockout(){
 const P=S.P,d=D();S.M.ko++;
 if(P.carry){P.carry.x=P.x;P.carry.y=P.y;P.carry.water=inWater(P.x,P.y);P.carry=null}
 if(P.grip)letGo(true);if(P.buoy)dropExt();
 d.hp=60;d.on=false;P.wl=0;P.stun=0;P.x=S.zones[0].x-60;P.y=S.zones[0].y+40;
 explosion();toast(`${WHO[S.d].n} was knocked out and pulled back to the ambulance.`,3.5);
}
// ------------------------------------------------------------------ objective text
function objective(){
 const F=S.F,P=S.P;
 if(S.over)return"Mission complete.";
 const out=S.vic.filter(v=>v.extracted).length,head=`Victims out ${out}/3. `;
 if(out===3)return"Everyone is safe!";
 if(P.carry){const v=P.carry;return head+(ready(v)?`Carry ${v.name} to the <b>ambulance</b>.`:`Put ${v.name} down somewhere safe and treat them, then take them to the <b>ambulance</b>.`)}
 const sw=S.vic.filter(v=>v.water&&!v.extracted);
 if(P.buoy)return head+(sw.length?`Put the life buoy on ${sw[0].name} in the river (Interact).`:"Holding the life buoy. Put it on someone in the river (Interact).");
 if(sw.length)return head+`${sw.map(v=>v.name).join(" and ")} ${sw.length>1?"are":"is"} in the river! Catch them before they drown: Crab isn’t pushed by the current, and the <b>life buoy</b> keeps them afloat. Out only by the shallow slope.`;
 if(!F.onBridge)return"Three people are trapped on the bridge. Scout the river bank first (Cam tags from afar), or head straight up the ramp.";
 const blocked=["chestA","chestB"].every(id=>{const o=S.obs.find(x=>x.id===id);return !o.gone&&Math.abs(o.y-o.home.y)<30})&&S.obs.filter(o=>o.kind==="cargo"&&!o.gone&&Math.hypot(o.x-o.home.x,o.y-o.home.y)<20).length>=4;
 if(blocked)return head+"The deck is blocked. The light cargo on the right is easy to move. On the left, pushing jams the chests against the stall: <b>Crab</b> can lift a chest away, or pull the heavy stall.";
 const cable=S.obs.filter(o=>o.kind==="cable"&&!o.gone&&Math.abs(o.y-o.home.y)<20&&Math.abs(o.x-o.home.x)<20);const siti=S.vic.find(v=>v.id==="v3");
 if(cable.length===2&&!siti.extracted&&!siti.water&&siti.state!=="normal"&&dist(siti,P)>60)return head+"A snapped cable blocks the way to Siti. Push it off the end of the bridge, or have <b>Crab</b> grip it and pull it aside.";
 return head+(F.tilt?"The bridge is tilting! ":"")+"Treat each victim, then carry them to the <b>ambulance</b>.";
}
