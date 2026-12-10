// ------------------------------------------------------------------ rendering
let W=0,H=0,dpr=1,scale=1,cam={x:840,y:1320};
function resize(){dpr=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;scale=Math.max(.55,Math.min(1.6,Math.min(W,H)/560))}
addEventListener("resize",resize);
function draw(){
 const P=S.P;
 if(Math.hypot(P.x-cam.x,P.y-cam.y)>500){cam.x=P.x;cam.y=P.y}cam.x+=(P.x-cam.x)*.15;cam.y+=(P.y-cam.y)*.15;
 const sx=S.shake>0?(Math.random()-.5)*14*S.shake:0,sy=S.shake>0?(Math.random()-.5)*14*S.shake:0;
 g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle="#1B2522";g.fillRect(0,0,W,H);
 g.setTransform(dpr*scale,0,0,dpr*scale,dpr*(W/2-cam.x*scale+sx),dpr*(H/2-cam.y*scale+sy));
 const camOn=S.d==="cam"&&D().on,vr=camOn?C.camView:C.view;
 // far bank behind high walls, with the raised far half of the bridge
 g.fillStyle="#3E5A3A";g.fillRect(60,40,1700,290);
 g.fillStyle="#5E9A4B";for(let x=120;x<1700;x+=120){g.beginPath();g.arc(x+(x%240?30:0),120,46,0,7);g.fill()}
 g.fillStyle="#6E6A64";g.fillRect(120,316,1580,16);label("High walls (boundary)",1180,308,"#E8E2D0");
 g.fillStyle="#7A5C44";g.fillRect(440,170,420,150);g.fillStyle="#5C4433";g.fillRect(452,182,396,126);label("Far half of the bridge (raised)",650,250,"#F4F1E6");
 g.strokeStyle="#22302B";g.lineWidth=4;g.beginPath();g.moveTo(450,180);g.lineTo(390,60);g.moveTo(850,180);g.lineTo(900,60);g.stroke();
 // the river
 g.fillStyle="#2F6F8F";g.fillRect(WATER.x,WATER.y,WATER.w,WATER.h);g.save();g.beginPath();g.rect(WATER.x,WATER.y,WATER.w,WATER.h);g.clip();wave(WATER);
 g.strokeStyle="rgba(158,226,240,.55)";g.lineWidth=3;g.setLineDash([16,12]);for(let y=420;y<980;y+=140){const o=(S.t*C.current)%56;g.beginPath();g.moveTo(WATER.x+o,y);g.lineTo(WATER.x+WATER.w,y);g.stroke()}g.setLineDash([]);g.restore();
 if(S.marks[5].tag||dist(S.marks[5],P)<vr)label("Slow water current →",1250,640,"#D8F3F8");
 // floating barriers
 for(const fx of [WATER.x+4,WATER.x+WATER.w-8]){g.fillStyle="#D9483B";for(let y=WATER.y+10;y<WATER.y+WATER.h;y+=22){g.beginPath();g.ellipse(fx+4,y,8,10,0,0,7);g.fill()}}
 label("Floating barrier",WATER.x+60,WATER.y+30,"#FFD9D2");label("Floating barrier",WATER.x+WATER.w-70,WATER.y+30,"#FFD9D2");
 // near bank, the shallow slope, the embankment
 g.fillStyle="#D6E3C2";g.fillRect(BANK.x,BANK.y,BANK.w,BANK.h);
 g.fillStyle="#7E7466";g.fillRect(WATER.x,990,WATER.w,20);
 g.fillStyle="#CDB98E";g.fillRect(SLOPE.x,SLOPE.y,SLOPE.w,SLOPE.h);
 if(S.marks[1].tag||dist(S.marks[1],P)<vr)label("Shallow slope (the only way out of the river)",SLOPE.x+SLOPE.w/2,SLOPE.y+32,"#6B5530");
 // trees and safety barricades on the edges
 g.fillStyle="#5E9A4B";for(let y=1030;y<1430;y+=70){g.beginPath();g.arc(80,y,40,0,7);g.fill()}for(let x=1740;x<1800;x+=60)for(let y=1030;y<1430;y+=70){g.beginPath();g.arc(x,y,36,0,7);g.fill()}
 g.fillStyle="#fff";g.fillRect(BANK.x,1428,BANK.w,14);g.fillStyle="#D9483B";for(let x=BANK.x;x<BANK.x+BANK.w;x+=28)g.fillRect(x,1428,14,14);label(S.over?"Safety barricades (moving aside)":"Safety barricades",900,1460,"#F4F1E6");
 // the bridge: ramp and deck (darker as it tilts)
 g.fillStyle="#8A6B4E";g.fillRect(RAMP.x,RAMP.y,RAMP.w,RAMP.h);
 g.fillStyle=`rgb(${150-40*S.tilt},${116-30*S.tilt},${84-24*S.tilt})`;g.fillRect(DECK.x,DECK.y,DECK.w,DECK.h);
 g.strokeStyle="rgba(0,0,0,.15)";g.lineWidth=2;for(let y=DECK.y+30;y<DECK.y+DECK.h;y+=30){g.beginPath();g.moveTo(DECK.x,y);g.lineTo(DECK.x+DECK.w,y);g.stroke()}
 if(S.tilt>0){g.fillStyle=`rgba(217,72,59,${.25+.2*Math.sin(S.t*6)})`;g.fillRect(DECK.x,DECK.y,DECK.w,16);label(`Tilting ${Math.round(S.tilt*100)}%: things slide this way ↑`,DECK.x+DECK.w/2,DECK.y+36,"#B3342B")}
 else label("Bridge deck",DECK.x+DECK.w/2,DECK.y+36,"#5C4433");
 if(S.marks[0].tag||dist(S.marks[0],P)<vr){g.strokeStyle="#FFE08A";g.lineWidth=3;g.setLineDash([6,5]);g.strokeRect(OPENZ.x+6,OPENZ.y,OPENZ.w-6,OPENZ.h);g.setLineDash([]);label("Opening",OPENZ.x+40,OPENZ.y-6,"#7A5B00")}
 // floating debris
 for(const d of S.debris){if(!d.tag&&dist(ctr(d),P)>vr)continue;g.fillStyle="#8C8F9C";rr(g,d.x,d.y,d.w,d.h,8);g.fill();g.strokeStyle="#3d3a36";g.lineWidth=2;g.stroke();if(camOn){g.strokeStyle="rgba(63,167,150,.9)";g.beginPath();g.moveTo(d.x+d.w,d.y+d.h/2);g.lineTo(d.x+d.w+60,d.y+d.h/2);g.stroke()}}
 // zone
 for(const z of S.zones){g.fillStyle="rgba(69,192,138,.32)";g.beginPath();g.arc(z.x,z.y,z.r,0,7);g.fill();g.strokeStyle="#2c8a5c";g.lineWidth=3;g.setLineDash([8,6]);g.stroke();g.setLineDash([]);label("Extraction: ambulance",z.x,z.y+z.r+14,"#2c8a5c")}
 for(const o of S.obs){if(o.gone)continue;drawObs(o)}
 for(const c of S.crowd){const ag=c.ag>=.6;g.fillStyle=ag?"#E2513C":c.ag>.35?"#F0B04A":"#E8C547";g.beginPath();g.arc(c.x,c.y,C.npcR,0,7);g.fill();g.strokeStyle="#22302B";g.lineWidth=1.5;g.stroke();if(ag){g.fillStyle="#fff";g.font="900 12px system-ui";g.textAlign="center";g.fillText("!",c.x,c.y+4)}}
 if(dist({x:280,y:1200},P)<320)label(S.crowdState==="pen"?"Worried crowd (watching)":"",280,1050,"#7A5B00");
 for(const v of S.vic){if(v.extracted||v.lost||v===P.carry)continue;if(!v.tag&&dist(v,P)>vr)continue;
  if(v.water){g.fillStyle="rgba(255,255,255,.35)";g.beginPath();g.arc(v.x,v.y,22,0,7);g.fill()}
  drawVictim(v,camOn);
  if(v.buoy){g.strokeStyle="#F4F4F4";g.lineWidth=7;g.beginPath();g.arc(v.x,v.y,17,0,7);g.stroke();g.strokeStyle="#D9483B";g.lineWidth=7;for(let i=0;i<4;i++){g.beginPath();g.arc(v.x,v.y,17,i*Math.PI/2,i*Math.PI/2+.5);g.stroke()}}
  if(v.water&&!v.buoy&&!v.drowned){g.strokeStyle="#4FA3DB";g.lineWidth=4;g.beginPath();g.arc(v.x,v.y,30,-Math.PI/2,-Math.PI/2+(1-v.dr)*Math.PI*2);g.stroke()}}
 if(D().on&&S.d!=="crab"){g.strokeStyle=S.d==="red"?"rgba(226,81,60,.7)":"rgba(63,167,150,.7)";g.fillStyle=S.d==="red"?"rgba(226,81,60,.08)":"rgba(63,167,150,.06)";g.lineWidth=3;g.setLineDash([10,8]);g.beginPath();g.arc(P.x,P.y,S.d==="red"?C.aura:C.camView,0,7);g.fill();g.stroke();g.setLineDash([])}
 if(P.grip&&P.grip!=="anchor"){const c=ctr(P.grip);g.strokeStyle="#EE8A2B";g.lineWidth=4;g.beginPath();g.moveTo(P.x,P.y);g.lineTo(c.x,c.y);g.stroke()}
 drawDroid();
 if(P.grip==="anchor"){g.strokeStyle="#EE8A2B";g.lineWidth=3;g.beginPath();g.arc(P.x,P.y,C.R+6,0,7);g.stroke()}
 if(P.buoy){g.strokeStyle="#F4F4F4";g.lineWidth=5;g.beginPath();g.arc(P.x+14,P.y+8,8,0,7);g.stroke();g.strokeStyle="#D9483B";g.beginPath();g.arc(P.x+14,P.y+8,8,0,1);g.stroke()}
 if(P.stun>0){g.fillStyle="#FFE08A";for(let i=0;i<3;i++){const a=S.t*6+i*2.1;g.beginPath();g.arc(P.x+Math.cos(a)*16,P.y-20+Math.sin(a)*5,3,0,7);g.fill()}}
 for(const p of S.parts){g.globalAlpha=1-p.t;g.fillStyle="#EE8A2B";g.beginPath();g.arc(p.x,p.y-p.t*20,10,0,7);g.fill();g.fillStyle="#fff";g.font="900 13px system-ui";g.textAlign="center";g.fillText("!",p.x,p.y-p.t*20+5);g.globalAlpha=1}
 g.setTransform(dpr,0,0,dpr,0,0);
 if(S.flash>0){g.fillStyle=`rgba(255,240,200,${S.flash*.8})`;g.fillRect(0,0,W,H)}
}
function wave(a){g.strokeStyle="rgba(255,255,255,.18)";g.lineWidth=2;for(let y=a.y+20;y<a.y+a.h;y+=34){g.beginPath();for(let x=a.x;x<=a.x+a.w;x+=10){const yy=y+Math.sin((x-S.t*60)/22+y)*3;x===a.x?g.moveTo(x,yy):g.lineTo(x,yy)}g.stroke()}}
function label(t,x,y,c){if(!t)return;g.font="800 12px system-ui";g.textAlign="center";g.lineWidth=4;g.strokeStyle=/^#[DEF]/i.test(c||"")?"rgba(34,48,43,.6)":"rgba(244,241,230,.9)";g.strokeText(t,x,y);g.fillStyle=c||"#22302B";g.fillText(t,x,y)}
function drawObs(o){
 const P=S.P,near=dist(ctr(o),P)<170;g.fillStyle=o.col;
 if(o.kind==="rail"){g.fillRect(o.x,o.y,o.w,o.h);g.strokeStyle="#5F6873";g.lineWidth=1;g.strokeRect(o.x,o.y,o.w,o.h)}
 else if(o.kind==="pillar"||o.kind==="chunk"){g.beginPath();rr(g,o.x,o.y,o.w,o.h,10);g.fill();g.strokeStyle="#3d3a36";g.lineWidth=2;g.stroke();if(near||o.tag)label(o.kind==="pillar"?"Broken pillar":"Pillar chunks",o.x+o.w/2,o.y-5,"#F4F1E6")}
 else if(o.kind==="metal"){g.strokeStyle="#E07B28";g.lineWidth=3;g.strokeRect(o.x+2,o.y+2,o.w-4,o.h-4);g.beginPath();for(let y=o.y+8;y<o.y+o.h;y+=8){g.moveTo(o.x+3,y);g.lineTo(o.x+o.w-3,y)}g.stroke()}
 else if(o.kind==="stall"){g.fillRect(o.x,o.y,o.w,o.h);g.fillStyle="#fff";for(let x=o.x;x<o.x+o.w;x+=20)g.fillRect(x,o.y,10,14);g.strokeStyle="#22302B";g.lineWidth=2;g.strokeRect(o.x,o.y,o.w,o.h);if(near||o.tag)label("Mobile stall (heavy)",o.x+o.w/2,o.y-5,"#FFE08A")}
 else if(o.kind==="chest"){g.fillRect(o.x,o.y,o.w,o.h);g.strokeStyle="#5C4433";g.lineWidth=3;g.strokeRect(o.x+2,o.y+2,o.w-4,o.h-4);g.beginPath();g.moveTo(o.x,o.y+o.h/2);g.lineTo(o.x+o.w,o.y+o.h/2);g.stroke();if(near||o.tag)label("Chest (medium)",o.x+o.w/2,o.y-5,"#FFE08A")}
 else if(o.kind==="cargo"){g.fillRect(o.x,o.y,o.w,o.h);g.strokeStyle="#8A6B4E";g.lineWidth=2;g.strokeRect(o.x+1,o.y+1,o.w-2,o.h-2);g.beginPath();g.moveTo(o.x+o.w/2,o.y);g.lineTo(o.x+o.w/2,o.y+o.h);g.stroke()}
 else if(o.kind==="trishaw"){g.fillRect(o.x,o.y,o.w,o.h);g.fillStyle="#22302B";g.beginPath();g.arc(o.x+20,o.y+o.h,10,0,7);g.arc(o.x+o.w-20,o.y+o.h,10,0,7);g.fill();if(near||o.tag)label("Overturned trishaw (heavy)",o.x+o.w/2,o.y-5,"#FFE08A")}
 else if(o.kind==="cable"){g.strokeStyle="#22302B";g.lineWidth=6;g.beginPath();g.moveTo(o.x,o.y+o.h/2);for(let x=o.x;x<=o.x+o.w;x+=20)g.lineTo(x,o.y+o.h/2+Math.sin(x/30)*4);g.stroke();if(near||o.tag)label("Snapped cable",o.x+o.w/2,o.y-6,"#FFE08A")}
 else if(o.kind==="buoy"){const c=ctr(o);g.strokeStyle="#F4F4F4";g.lineWidth=7;g.beginPath();g.arc(c.x,c.y,11,0,7);g.stroke();g.strokeStyle="#D9483B";for(let i=0;i<4;i++){g.beginPath();g.arc(c.x,c.y,11,i*Math.PI/2,i*Math.PI/2+.5);g.stroke()}if(near||o.tag)label("Life buoy",c.x,o.y-8,"#B3342B")}
 else if(o.kind==="ambulance"){g.fillRect(o.x,o.y,o.w,o.h);g.fillStyle="#D9483B";g.fillRect(o.x+o.w/2-6,o.y+10,12,38);g.fillRect(o.x+o.w/2-19,o.y+23,38,12);g.strokeStyle="#22302B";g.lineWidth=2;g.strokeRect(o.x,o.y,o.w,o.h)}
 else if(o.kind==="bench"){g.fillRect(o.x,o.y,o.w,o.h)}
 else{g.fillRect(o.x,o.y,o.w,o.h)}
}
function person(x,y,c,l){g.fillStyle=c;g.beginPath();g.arc(x,y,13,0,7);g.fill();g.strokeStyle="#22302B";g.lineWidth=1.5;g.stroke();if(l){g.fillStyle="#fff";g.font="900 12px system-ui";g.textAlign="center";g.fillText(l,x,y+4)}}
function bubble(x,y){}
