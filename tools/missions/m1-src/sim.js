// ------------------------------------------------------------------ simulation
function moveAxis(dx,dy){
 const P=S.P,R=C.R;let nx=P.x+dx,ny=P.y+dy;
 if(!circleFloor(nx,ny,R))return false;
 const o=solidAt(nx,ny,R);
 if(!o){P.x=nx;P.y=ny;return true}
 if(!o.push)return false;
 const f=C.push[o.push];const mx_=dx*f,my_=dy*f;
 if(rectFree(o,o.x+mx_,o.y+my_)&&!S.crowd.some(n=>!n.gone&&circRect(n.x,n.y,C.npcR,{x:o.x+mx_,y:o.y+my_,w:o.w,h:o.h}))){o.x+=mx_;o.y+=my_;if(o.pen)S.M.pushedPen=true;if(!solidAt(P.x+mx_,P.y+my_,R)&&circleFloor(P.x+mx_,P.y+my_,R)){P.x+=mx_;P.y+=my_}return true}
 return false;
}
function stun(t,dmg){const P=S.P;if(P.stun>0)return;P.stun=t;S.M.stuns++;D().hp-=dmg;S.M.minHp=Math.min(S.M.minHp,D().hp);S.shake=.25;if(D().hp<=0)knockout()}
const redNear=p=>S.d==="red"&&D().on&&Math.hypot(p.x-S.P.x,p.y-S.P.y)<C.aura;
function randFloor(){for(let i=0;i<60;i++){const x=(360+Math.random()*1350)*K,y=(380+Math.random()*820)*K;if(!inQueue(x,y)&&circleFloor(x,y,14)&&!solidAt(x,y,16)&&!inEll(x,y,POND))return{x,y}}return{x:700*K,y:900*K}}
function retarget(n){
 if(S.crowdMode==="cluster"){const z=S.zones[Math.random()<.5?0:1];for(let i=0;i<20;i++){const a=Math.random()*7,r=z.r+15+Math.random()*45,x=z.x+Math.cos(a)*r,y=z.y+Math.sin(a)*r;if(circleFloor(x,y,12)&&!solidAt(x,y,14)){n.tx=x;n.ty=y;return}}}
 const p=randFloor();n.tx=p.x;n.ty=p.y}
function npcMove(n,dx,dy,free){const r=C.npcR;const nx=n.x+dx;if(free||(circleFloor(nx,n.y,r)&&!solidAt(nx,n.y,r)))n.x=nx;const ny=n.y+dy;if(free||(circleFloor(n.x,ny,r)&&!solidAt(n.x,ny,r)))n.y=ny}
function steer(n,tx,ty,sp,dt,free){const dx=tx-n.x,dy=ty-n.y,d=Math.hypot(dx,dy);if(d<4)return true;const s=Math.min(d,sp*dt);npcMove(n,dx/d*s,dy/d*s,free);return false}
function updateCrowd(dt){
 const P=S.P,out=S.crowdState!=="queue";
 if(out){S.crowdT-=dt;if(S.crowdT<=0){S.crowdMode=S.crowdMode==="scatter"?"cluster":"scatter";S.crowdT=C.crowdSwitch;for(const n of S.crowd)retarget(n);toast(S.crowdMode==="cluster"?"The crowd is crowding round the A&E and the tent.":"The crowd is scattering.",2.4)}}
 const spreaders=[...S.crowd.filter(n=>n.ag>=.6),...S.nuis.filter(n=>!n.calm&&n.state!=="away"&&n.state!=="gone")];
 for(const n of S.crowd){
  // agitation spreads from agitated people and nosy bystanders nearby; Red's aura calms
  let near=false;for(const m of spreaders)if(m!==n&&Math.hypot(m.x-n.x,m.y-n.y)<(m.annoy!==undefined?150:48)){near=true;break}
  if(near)n.ag=Math.max(n.ag,Math.min(out?1:.55,n.ag+.035*dt)); // in the tidy queue, neighbours get uneasy but don't turn angry until the crowd breaks out
  if(redNear(n))n.ag=Math.max(0,n.ag-.3*dt);
  let vx=0,vy=0;const slow=redNear(n)?.5:1;
  if(out&&n.tx!==null){const dx=n.tx-n.x,dy=n.ty-n.y,dd=Math.hypot(dx,dy);if(dd>8){const sp=(n.ag>=.6?72:46)*slow;vx=dx/dd*sp;vy=dy/dd*sp}else if(S.crowdMode==="scatter"&&Math.random()<dt*.4)retarget(n)}
  else if(!out){const dx=n.hx-n.x,dy=n.hy-n.y;vx=dx*.8;vy=dy*.8}
  for(const m of S.crowd)if(m!==n){const dx=n.x-m.x,dy=n.y-m.y,dd=Math.hypot(dx,dy);if(dd<24&&dd>0){vx+=dx/dd*(24-dd)*5;vy+=dy/dd*(24-dd)*5}}
  const dx=n.x-P.x,dy=n.y-P.y,dd=Math.hypot(dx,dy);
  if(dd<C.R+C.npcR+2&&dd>0){const o=C.R+C.npcR+2-dd;vx+=dx/dd*o*9;vy+=dy/dd*o*9;
   if(n.ag>=.6&&out&&S.stunCD<=0){stun(.8,4);S.stunCD=2.5;toast("An angry person shoved you!")}}
  npcMove(n,vx*dt,vy*dt);
 }
 if(S.stunCD>0)S.stunCD-=dt;
 // the agitated victim walks off with the crowd until calmed
 const v2=S.vic.find(v=>v.id==="v2");
 if(out&&v2.state==="agitated"&&!v2.extracted&&P.carry!==v2){if(v2.tx==null||steer(v2,v2.tx,v2.ty,38*(redNear(v2)?.4:1),dt)){const p=randFloor();v2.tx=p.x;v2.ty=p.y}}
}
function updateSiblings(dt){
 const s=S.sib,P=S.P;if(s.state==="gone")return;
 if(s.state==="leave"){if(steer(s,DOOR.x,DOOR.y,70,dt,true)){s.state="gone";toast("The wheelchair siblings went into the A&E.")}return}
 if(s.pause>0)s.pause-=dt;else{const sp=C.sibSpeed*(redNear(s)?.4:1);s.a-=sp/(225*K)*dt}
 s.x=LOOP.x+Math.cos(s.a)*LOOP.rx;s.y=LOOP.y+Math.sin(s.a)*LOOP.ry;
 if(s.pause<=0&&dist(s,P)<34){s.pause=1.6;S.M.sibHits++;stun(1.1,8);toast("The wheelchair siblings ran into you!")}
}
const NURSE_WP=[[455,345],[640,265],[830,205],[1030,150],[1120,165]].map(p=>[p[0]*K,p[1]*K]);
function updateNurse(dt){
 const n=S.nurse,P=S.P;
 if(n.state==="front"){if(steer(n,375*K,520*K,70,dt,true)){openFront();n.state="enter"}}
 else if(n.state==="enter"){if(steer(n,420*K,420*K,60,dt,true)){n.state="round";n.wp=0;n.wait=0}}
 else if(n.state==="round"){if(n.wait>0){n.wait-=dt}else if(steer(n,NURSE_WP[n.wp][0],NURSE_WP[n.wp][1],55,dt,true)){n.wait=2;n.wp++;if(n.wp>=NURSE_WP.length)n.state="stay"}}
 // the sheet: the lock happens once the player is outside the queue zone while the nurse is in it
 if((n.state==="round"||n.state==="stay")&&n.wp>=1&&!inQueue(P.x,P.y)&&!S.F.locked&&!S.F.escaped)n.state="exit";
 if(n.state==="exit"){if(steer(n,1160*K,160*K,70,dt,true))lockNurse()}
 if(n.state==="home"){if(steer(n,1120*K,330*K,90,dt,true))n.state="home2"}
 if(n.state==="home2"){if(steer(n,DOOR.x,DOOR.y,90,dt,true))n.state="inside"}
}
function updateNuis(dt){
 for(const n of S.nuis){
  if(n.state==="gone"||n.state==="away"||n.state==="gate")continue;
  if(n.state==="sneak"){if(steer(n,n.sx,n.sy,60,dt,true))n.state="inside";continue}
  if(n.state==="leave"){if(steer(n,780*K,1320*K,70,dt,true))n.state="gone";continue}
  if(redNear(n)&&!n.calm){n.ag=Math.max(0,n.ag-.25*dt);if(n.ag<.15){n.calm=true;S.M.calmed++;S.M.kind++;toast("A nosy bystander has calmed down.")}}
  // wander towards the crowd, unless calm
  if(!n.calm){if(n.tx==null||steer(n,n.tx,n.ty,40,dt)){const m=S.crowd[Math.random()*S.crowd.length|0];n.tx=m.x+(Math.random()-.5)*80;n.ty=m.y+(Math.random()-.5)*80}}
  // pushing them around annoys them until they leave
  const d=dist(n,S.P);if(d<C.R+C.npcR+3){const o=C.R+C.npcR+3-d,dx=(n.x-S.P.x)/(d||1),dy=(n.y-S.P.y)/(d||1);npcMove(n,dx*o,dy*o);if(!n.calm){n.annoy+=dt*.45;if(n.annoy>=1){n.state="leave";S.M.chased++;S.M.direct++;S.M.prag++;toast("You chased a nosy bystander away.")}}}
 }
}
function nuisanceEnter(){let i=0;for(const n of S.nuis){if(n.state==="gone")continue;if(n.state==="away"||n.state==="gate"){n.x=780*K;n.y=1320*K;n.state="sneak";n.sx=(700+i*60)*K;n.sy=(1000-i*30)*K;i++}}if(i)toast("Some nosy bystanders slipped in past the gate!",3.2)}
function tickClock(dt){
 if(!S.started||S.over)return;S.clock+=dt;
 if(!S.F.half&&S.clock>=C.clock/2){S.F.half=true;nuisanceEnter()}
 if(!S.F.late&&S.clock>=C.clock*.75){S.F.late=true;if(S.sib.state==="loop")S.sib.state="leave"}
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
 if(im>.1)P.face={x:ix/Math.max(im,1e-3),y:iy/Math.max(im,1e-3)};
 if(P.stun>0){P.stun-=dt;ix=0;iy=0}
 // the shallow pond: linger and you get waterlogged
 const inPond=inEll(P.x,P.y,POND);
 if(inPond){S.pondT+=dt;S.M.pondT+=dt;if(S.pondT>1.5)P.wl=Math.min(3,Math.max(P.wl,1)+dt/2.6)}else{S.pondT=0;P.wl=Math.max(0,P.wl-dt/3)}
 S.M.maxWl=Math.max(S.M.maxWl,P.wl);
 const touching=S.crowd.some(n=>Math.hypot(n.x-P.x,n.y-P.y)<C.R+C.npcR+4);
 const sp=C.speed*(1-.17*P.wl)*(P.carry?C.carry:1)*(touching?.45:1)*(inPond?.85:1);
 const vx=ix*sp,vy=iy*sp;
 const steps=Math.ceil(Math.hypot(vx,vy)*dt/4)||1;
 for(let i=0;i<steps;i++){moveAxis(vx*dt/steps,0);moveAxis(0,vy*dt/steps)}
 if(P.carry){P.carry.x=P.x;P.carry.y=P.y-4}
 const vr=S.d==="cam"&&d.on?C.camView:C.view;
 for(const t of taggables()){if(t.tag||t.gone)continue;const p=t.w?ctr(t):t;if(Math.hypot(p.x-P.x,p.y-P.y)<vr){t.tag=true;S.M.tags++;S.parts.push({x:p.x,y:p.y-20,t:0,txt:"!"})}}
 for(const k of S.party){const dd=S.D[k];if(dd.on&&k===S.d){dd.ab-=C.drain*dt;if(dd.ab<=0){dd.ab=0;dd.on=false;toast(k==="red"?"The aura ran out.":"The highlight ran out.")}}else dd.ab=Math.min(100,dd.ab+C.recharge*dt)}
 for(const v of S.vic){if(v.state!=="agitated"||v.extracted)continue;
  if(S.d==="red"&&d.on&&dist(v,P)<C.aura){v.settle+=dt;if(v.settle>=C.settle){v.state="normal";v.known=true;v.walk=false;toast(`${v.name} has calmed down.`)}}else v.settle=Math.max(0,v.settle-dt*.5)}
 updateCrowd(dt);updateSiblings(dt);updateNurse(dt);updateNuis(dt);
 // pushing a barricade of the queue out of place for a few seconds lets the crowd out
 if(!S.F.escaped){const moved=S.obs.some(o=>o.pen&&!o.gone&&o.id!=="front"&&Math.hypot(o.x-o.home.x,o.y-o.home.y)>45*K);S.penOpenT=moved?(S.penOpenT||0)+dt:0;if(S.penOpenT>3)escape("You opened a gap in the barricades and the crowd is pouring out!")}
 if(d.hp<100)d.hp=Math.min(100,d.hp+(zoneAt(P.x,P.y)?6:1)*dt);
 if(S.endT>0){S.endT-=dt;if(S.endT<=0)finishMission()}
 if(S.shake>0)S.shake-=dt;if(S.flash>0)S.flash-=dt;
 for(const p of S.parts)p.t+=dt;S.parts=S.parts.filter(p=>p.t<1);
 if(S.toastT>0){S.toastT-=dt;if(S.toastT<=0)$("toast").classList.remove("show")}
}
function taggables(){const o=S.obs.filter(o=>o.tag!==undefined);return [...S.vic,...S.zones,S.nurse,S.sib,...S.nuis.filter(n=>n.state!=="away"),...o]}
function knockout(){
 const P=S.P,d=D();S.M.ko++;
 if(P.carry){P.carry.x=P.x;P.carry.y=P.y;P.carry=null}
 P.cup=false;d.hp=60;d.on=false;P.wl=0;P.stun=0;P.x=S.zones[0].x;P.y=S.zones[0].y+40;
 explosion();toast(`${WHO[S.d].n} was knocked out and pulled back to the A&E.`,3.5);
}
// ------------------------------------------------------------------ objective text
function objective(){
 const F=S.F,P=S.P;
 if(S.over)return"Mission complete.";
 const out=S.vic.filter(v=>v.extracted).length;
 const head=`Victims out ${out}/3. `;
 if(out===3)return"Everyone is safe!";
 if(P.carry){const v=P.carry;return head+(v.conds.includes("bleeding")?`${v.name} is bleeding heavily: take them to the <b>A&E</b> (by Heath).`:`${v.name} can wait at the <b>triage tent</b>.`)}
 if(P.cup)return head+"Bring the cup of water to the <b>thirsty patient</b> at the back of the queue.";
 if(F.locked&&!F.watered&&!F.escaped)return head+"A thirsty patient is holding the nurse and blocking the back of the queue. Get him a <b>cup of water</b> from the water cooler, or find another way in.";
 if(!F.firstPick&&!S.zones[1].tag)return"Heath: heavy bleeding to the <b>A&E</b>, everyone else to the <b>triage tent</b>. Find the tent, then check the queue.";
 if(!F.firstPick)return"Find the 3 victims in the <b>queue</b> behind the barricades. The way in is at the far end, by the tent.";
 const left=S.vic.filter(v=>!v.extracted);
 if(F.escaped&&left.some(v=>v.state==="agitated"))return head+"The crowd is loose. Calm the agitated victim (Red’s aura, or Calm Breathing) and keep away from angry people.";
 return head+"Treat each victim, then carry them in: heavy bleeding to the <b>A&E</b>, the rest to the <b>triage tent</b>.";
}
