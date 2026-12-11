// ------------------------------------------------------------------ rendering
let W=0,H=0,dpr=1,scale=1,cam={x:300*K,y:770*K};
function resize(){dpr=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;scale=Math.max(.55,Math.min(1.6,Math.min(W,H)/560))}
addEventListener("resize",resize);
function draw(){
 const P=S.P;
 if(Math.hypot(P.x-cam.x,P.y-cam.y)>500){cam.x=P.x;cam.y=P.y}cam.x+=(P.x-cam.x)*.15;cam.y+=(P.y-cam.y)*.15;
 const sx=S.shake>0?(Math.random()-.5)*14*S.shake:0,sy=S.shake>0?(Math.random()-.5)*14*S.shake:0;
 g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle="#1B2522";g.fillRect(0,0,W,H);
 g.setTransform(dpr*scale,0,0,dpr*scale,dpr*(W/2-cam.x*scale+sx),dpr*(H/2-cam.y*scale+sy));
 g.save();g.scale(K,K);
 // outside the gate (only bystanders walk here)
 g.fillStyle="#3E5A3A";g.fillRect(380,1266,600,170);label("Outside the gate",680,1420,"#C8D6C0");
 // ground
 g.fillStyle="#D6E3C2";for(const a of AREAS0)g.fillRect(a.x,a.y,a.w,a.h);
 // paved queue zone and the path round the fountain
 g.fillStyle="#E9E3D0";g.beginPath();g.moveTo(330,40);g.lineTo(1182,40);g.lineTo(1182,lineY0(1182));g.lineTo(PEN0.x0,PEN0.y0);g.lineTo(330,PEN0.y0);g.closePath();g.fill();
 g.strokeStyle="#CFC8B3";g.lineWidth=74;g.beginPath();g.ellipse(LOOP0.x,LOOP0.y,LOOP0.rx,LOOP0.ry,0,0,7);g.stroke();
 g.strokeStyle="rgba(201,162,39,.8)";g.lineWidth=2;g.setLineDash([12,10]);g.beginPath();g.ellipse(LOOP0.x,LOOP0.y,LOOP0.rx,LOOP0.ry,0,0,7);g.stroke();g.setLineDash([]);
 g.fillStyle="#E9E3D0";g.fillRect(330,440,260,260);
 // queue ropes (posts and tape) between the lanes: not solid
 for(const r of QROPES0){g.strokeStyle="#C0392B";g.lineWidth=3;g.beginPath();g.moveTo(r.x0,r.y);g.lineTo(r.x1,r.y);g.stroke();g.fillStyle="#4A4A4A";for(let x=r.x0;x<=r.x1+1;x+=(r.x1-r.x0)/Math.max(1,Math.round((r.x1-r.x0)/120))){g.beginPath();g.arc(x,r.y,5,0,7);g.fill()}}
 // pond
 g.fillStyle="rgba(79,163,219,.55)";g.beginPath();g.ellipse(POND0.x,POND0.y,POND0.rx,POND0.ry,0,0,7);g.fill();g.save();g.beginPath();g.ellipse(POND0.x,POND0.y,POND0.rx,POND0.ry,0,0,7);g.clip();wave({x:POND0.x-POND0.rx,y:POND0.y-POND0.ry,w:POND0.rx*2,h:POND0.ry*2});g.restore();
 if(dist(POND,P)<260)label("Shallow pond",POND0.x,POND0.y+5,"#2F5D8A");
 // building: the A&E, and its wing with the door
 g.fillStyle="#7F948D";g.fillRect(-60,-260,1870,300);g.fillRect(-60,40,390,400);
 g.fillStyle="#D9483B";g.fillRect(140,200,40,110);g.fillRect(105,235,110,40);
 g.fillStyle="#22302B";g.fillRect(DOOR0.x-35,425,70,15);label("A&E building",165,150,"#F4F1E6");label("Door",DOOR0.x,418,"#F4F1E6");
 // boundary walls and the gate
 g.fillStyle="#6E6A64";g.fillRect(-60,1240,600,26);g.fillRect(700,1240,1110,26);g.fillRect(1750,40,60,1226);g.fillRect(-60,440,60,826);
 g.fillStyle="#fff";g.fillRect(540,1244,160,12);g.fillStyle="#D9483B";for(let x=540;x<700;x+=24)g.fillRect(x,1244,12,12);label("Gate",620,1236,"#22302B");
 g.restore();
 // zones
 const camOn=S.d==="cam"&&D().on;
 for(const z of S.zones){if(!z.tag&&dist(z,P)>(camOn?C.camView:C.view))continue;g.fillStyle="rgba(69,192,138,.32)";g.beginPath();g.arc(z.x,z.y,z.r,0,7);g.fill();g.strokeStyle="#2c8a5c";g.lineWidth=3;g.setLineDash([8,6]);g.stroke();g.setLineDash([]);label(z.ae?"A&E extraction (heavy bleeding)":"Triage tent extraction",z.x,z.y+z.r+14,"#2c8a5c")}
 // obstacles
 for(const o of S.obs){if(o.gone)continue;drawObs(o)}
 // cup at the cooler
 // people
 const H_=S.heath;person(H_.x,H_.y,"#7A6A58","H");if(dist(H_,P)<200)label("Heath",H_.x,H_.y-22,"#22302B");
 const n=S.nurse;if(n.state!=="inside"){person(n.x,n.y,"#3FA796","N");label(n.state==="locked"?"Nurse (stuck)":"Nurse",n.x,n.y-22,"#1d5c3d")}
 const th=S.obs.find(o=>o.id==="thirsty");if(!th.gone){const c=ctr(th);g.fillStyle="#FFE08A";g.strokeStyle="#22302B";g.lineWidth=2;rr(g,c.x+10,c.y-52,30,24,8);g.fill();g.stroke();g.fillStyle="#3E8FD8";g.fillRect(c.x+19,c.y-47,12,14)}
 const s=S.sib;if(s.state!=="gone"&&(s.tag||dist(s,P)<C.view||camOn)){g.fillStyle="#9AA3AD";g.fillRect(s.x-14,s.y-10,28,20);g.strokeStyle="#22302B";g.lineWidth=2;g.beginPath();g.arc(s.x-8,s.y+10,6,0,7);g.arc(s.x+8,s.y+10,6,0,7);g.stroke();person(s.x,s.y-4,"#E8C547","");g.beginPath();person(s.x+18*Math.cos(s.a+Math.PI/2),s.y+18*Math.sin(s.a+Math.PI/2),"#F0A35E","");label("Wheelchair siblings",s.x,s.y-24,"#7A5B00")}
 for(const c of S.crowd){const ag=c.ag>=.6;g.fillStyle=ag?"#E2513C":c.ag>.35?"#F0B04A":"#E8C547";g.beginPath();g.arc(c.x,c.y,C.npcR,0,7);g.fill();g.strokeStyle="#22302B";g.lineWidth=1.5;g.stroke();if(ag){g.fillStyle="#fff";g.font="900 12px system-ui";g.textAlign="center";g.fillText("!",c.x,c.y+4)}}
 for(const b of S.nuis){if(b.state==="gone")continue;if(b.state==="away"&&dist(b,P)>C.view&&!camOn)continue;const cl=b.calm;g.fillStyle=cl?"#7CC48D":"#C0392B";g.beginPath();g.arc(b.x,b.y,C.npcR+1,0,7);g.fill();g.strokeStyle="#22302B";g.lineWidth=2;g.stroke();
  if(!cl&&b.annoy>0){g.strokeStyle="#22302B";g.lineWidth=3;g.beginPath();g.arc(b.x,b.y,18,-Math.PI/2,-Math.PI/2+b.annoy*Math.PI*2);g.stroke()}
  if(b.state!=="away"&&dist(b,P)<220)label(cl?"Calmed down":b.state==="gate"?"Nosy bystander (making a fuss)":"Nosy bystander",b.x,b.y-22,cl?"#1d5c3d":"#B3342B")}
 for(const v of S.vic){if(v.extracted||v.lost||v===P.carry)continue;if(!v.tag&&dist(v,P)>(camOn?C.camView:C.view))continue;drawVictim(v,camOn)}
 if(D().on){g.strokeStyle=S.d==="red"?"rgba(226,81,60,.7)":"rgba(63,167,150,.7)";g.fillStyle=S.d==="red"?"rgba(226,81,60,.08)":"rgba(63,167,150,.06)";g.lineWidth=3;g.setLineDash([10,8]);g.beginPath();g.arc(P.x,P.y,S.d==="red"?C.aura:C.camView,0,7);g.fill();g.stroke();g.setLineDash([])}
 drawDroid();
 if(P.cup){g.fillStyle="#3E8FD8";g.fillRect(P.x+10,P.y+2,9,11);g.strokeStyle="#fff";g.lineWidth=1.5;g.strokeRect(P.x+10,P.y+2,9,11)}
 if(P.stun>0){g.fillStyle="#FFE08A";for(let i=0;i<3;i++){const a=S.t*6+i*2.1;g.beginPath();g.arc(P.x+Math.cos(a)*16,P.y-20+Math.sin(a)*5,3,0,7);g.fill()}}
 for(const p of S.parts){g.globalAlpha=1-p.t;g.fillStyle="#EE8A2B";g.beginPath();g.arc(p.x,p.y-p.t*20,10,0,7);g.fill();g.fillStyle="#fff";g.font="900 13px system-ui";g.textAlign="center";g.fillText("!",p.x,p.y-p.t*20+5);g.globalAlpha=1}
 g.setTransform(dpr,0,0,dpr,0,0);
 if(S.flash>0){g.fillStyle=`rgba(255,240,200,${S.flash*.8})`;g.fillRect(0,0,W,H)}
}
function wave(a){g.strokeStyle="rgba(255,255,255,.35)";g.lineWidth=2;for(let y=a.y+20;y<a.y+a.h;y+=34){g.beginPath();for(let x=a.x;x<=a.x+a.w;x+=10){const yy=y+Math.sin((x+S.t*60)/22+y)*3;x===a.x?g.moveTo(x,yy):g.lineTo(x,yy)}g.stroke()}}
function label(t,x,y,c){g.font="800 12px system-ui";g.textAlign="center";g.lineWidth=4;g.strokeStyle="rgba(244,241,230,.9)";g.strokeText(t,x,y);g.fillStyle=c||"#22302B";g.fillText(t,x,y)}
function drawObs(o){
 const P=S.P;g.fillStyle=o.col;
 if(o.kind==="rock"){g.beginPath();const c=ctr(o);g.ellipse(c.x,c.y,o.w/2+2,o.h/2+2,0,0,7);g.fill();g.strokeStyle="#3d3a36";g.lineWidth=2;g.stroke()}
 else if(o.kind==="tree"){g.fillStyle="#5E9A4B";for(let y=o.y+30;y<o.y+o.h;y+=55)for(let x=o.x+30;x<o.x+o.w;x+=50){g.beginPath();g.arc(x,y,32,0,7);g.fill()}}
 else if(o.kind==="metal"){g.strokeStyle="#E07B28";g.lineWidth=3;g.strokeRect(o.x+2,o.y+2,o.w-4,o.h-4);g.beginPath();if(o.w>o.h)for(let x=o.x+8;x<o.x+o.w;x+=8){g.moveTo(x,o.y+3);g.lineTo(x,o.y+o.h-3)}else for(let y=o.y+8;y<o.y+o.h;y+=8){g.moveTo(o.x+3,y);g.lineTo(o.x+o.w-3,y)}g.stroke()}
 else if(o.kind==="fountain"){const c=ctr(o);g.fillStyle="#6FA85A";g.beginPath();g.ellipse(c.x,c.y,o.w/2,o.h/2,0,0,7);g.fill();g.fillStyle="#5BA8E0";g.beginPath();g.ellipse(c.x,c.y,52,40,0,0,7);g.fill();g.fillStyle="#F0B04A";g.beginPath();g.arc(c.x,c.y-6,14,0,7);g.fill();label("Catkoi fountain",c.x,c.y+o.h/2+14,"#2F5D8A")}
 else if(o.kind==="tent"){g.fillStyle="#F4F4F4";rr(g,o.x,o.y,o.w,o.h,30);g.fill();g.strokeStyle="#9aa";g.lineWidth=2;g.stroke();g.fillStyle="#D9483B";const c=ctr(o);g.fillRect(c.x-8,c.y-26,16,52);g.fillRect(c.x-26,c.y-8,52,16);label("Triage tent",c.x,o.y-8,"#B3342B")}
 else if(o.kind==="cooler"){g.fillRect(o.x,o.y,o.w,o.h);g.fillStyle="#9ED2F5";g.fillRect(o.x+18,o.y-14,24,18);if(o.tag||dist(ctr(o),P)<200)label("Water cooler",o.x+o.w/2,o.y-20,"#2F5D8A")}
 else if(o.kind==="stretcher"){g.fillRect(o.x,o.y,o.w,o.h);g.fillStyle="#22302B";g.fillRect(o.x+4,o.y+4,o.w-8,o.h-8);g.fillStyle="#9AA3AD";g.fillRect(o.x+6,o.y+6,o.w-12,o.h-12)}
 else if(o.kind==="patient"){const c=ctr(o);person(c.x,c.y,"#C9A227","T");label("Thirsty patient",c.x,o.y-30,"#7A5B00")}
 else{g.fillRect(o.x,o.y,o.w,o.h);g.strokeStyle="rgba(0,0,0,.25)";g.lineWidth=2;g.strokeRect(o.x+1,o.y+1,o.w-2,o.h-2)}
 if(o.tag&&dist(ctr(o),P)<150&&["metal","stretcher"].includes(o.kind))label(o.kind==="metal"?"Metal barricade":"Stretcher",o.x+o.w/2,o.y-6,"#7A3E10");
}
function person(x,y,c,l){g.fillStyle=c;g.beginPath();g.arc(x,y,13,0,7);g.fill();g.strokeStyle="#22302B";g.lineWidth=1.5;g.stroke();if(l){g.fillStyle="#fff";g.font="900 12px system-ui";g.textAlign="center";g.fillText(l,x,y+4)}}
function bubble(x,y){g.fillStyle="#FFE08A";g.strokeStyle="#22302B";g.lineWidth=2;rr(g,x-14,y-12,28,22,8);g.fill();g.stroke();g.fillStyle="#22302B";g.font="900 12px system-ui";g.textAlign="center";g.fillText("…",x,y+3)}
