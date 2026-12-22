MG.burn={t:"Burn care · prototype",help:"Tap or press Space inside the green band. Release and repeat for three passes.",init:m=>{m.n=0;m.last=-1;m.x=0},
 up(m,dt){m.x=(m.t%1.7)/1.7;const pass=Math.floor(m.t/1.7);if((m.down||m.key)&&!m.was&&m.x>.32&&m.x<.68&&pass!==m.last){m.last=pass;if(++m.n===3)m.win()}m.was=m.down||m.key},
 dr(m,x){bar(x,60,124,300,25,1,"#dad8c9","");x.fillStyle="#45c08a";x.fillRect(156,124,108,25);x.fillStyle="#18392e";x.fillRect(56+m.x*300,108,8,55);x.font="bold 18px system-ui";x.textAlign="center";x.fillText(m.n+" of 3 · release between taps",210,210)}}
function hurt(n,reason){
 if(S.hurt>0||S.over)return;
 S.hurt=1;D().hp=Math.max(0,D().hp-n);S.M.hits++;toast(reason,1.3);
 if(D().hp===0){
 let k=Object.keys(S.D).find(k=>S.D[k].hp>0);if(!k)return finish(false,"All droids need repairs.");
 D().on=false;S.d=k;toast("Switched to "+WHO[k].n+".")
 }
}
function moveAxis(dx,dy){
 const p=S.P,x=p.x+dx,y=p.y+dy;if(!circleFloor(x,y,C.R)||!passable(x,y))return;
 const o=solidAt(x,y,C.R);
 if(o){if(o.kind==="crates"&&S.dash>0){o.gone=true;toast("Route cleared.")}else if(o.push&&rectFree(o,o.x+dx,o.y+dy)){o.x+=dx;o.y+=dy}else return}
 p.x=x;p.y=y
}
function update(dt){
 if(!S.started||S.over||helpOpen()||S.dlg.length||document.hidden||window.previewPaused)return;
 if(S.toastT>0&&(S.toastT-=dt)<=0)$("toast").classList.remove("show");
 if(S.arrival){S.arrival=Math.max(0,S.arrival-dt);S.P.x=MAP.spawn[0]+862*S.arrival/1.85;if(!S.arrival)S.P.face=pt(0,-1);return}
 if(S.mg){stepMg(dt);return}
 if(S.menu)return;
 S.t+=dt;S.time+=dt;S.hurt=Math.max(0,S.hurt-dt);
 const p=S.P;p.stun=Math.max(0,p.stun-dt);
 for(let d of Object.values(S.D)){
  d.ab=Math.max(0,Math.min(100,d.ab+dt*(d.on?-6.2:8)));
  if(!d.ab)d.on=false
 }
 for(let v of S.vic)if(v.state==="agitated"&&active("red")&&near(v,133)&&clearLine(p,v)&&!inHazard(v)){
  if((v.settle+=dt)>=C.settle){v.state="normal";v.settle=0;toast("Survivor calmed.")}
 }
 let ix=stick.x+(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),iy=stick.y+(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0);
 let len=Math.hypot(ix,iy);if(len>.01)p.face=pt(ix/len,iy/len);
 const speed=185*(p.carry?.74:1)/Math.max(1,len);
 let vel=velocity(ix*speed,iy*speed);
 if(S.dash>0){S.dash-=dt;vel=pt(S.angle.x*460,S.angle.y*460)}
 if(!p.stun){let n=Math.max(1,Math.ceil(Math.hypot(vel.x,vel.y)*dt/5));for(let i=0;i<n;i++){moveAxis(vel.x*dt/n,0);moveAxis(0,vel.y*dt/n)}}
 tick(dt);
 if(p.carry){p.carry.x=p.x;p.carry.y=p.y}
 checkEnd()
}
