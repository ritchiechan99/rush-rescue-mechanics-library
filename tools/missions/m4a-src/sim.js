function tick(dt){
 const p=S.P,fire=S.blaze;
 if(S.ext){S.tools.push(S.ext);S.ext=null}
 if(!S.calm&&active("red")&&near(S.family,150))S.calm=true;
 if(!S.calm){S.family.x=747+10*Math.sin(5*S.t);S.tables[1].x=640+3*Math.sin(5*S.t)}
 else if(S.tables[1].gone)S.family.x=Math.max(255,S.family.x-75*dt);
 S.panic-=dt;
 for(let n of S.crowd)if(!n.out&&(n.delay-=dt)<0){
  if(n.x>236){n.x-=85*dt;n.y+=(290-n.y)*dt*4}else if(n.y<406)n.y+=93*dt;else if(n.x>30)n.x-=104*dt;
  if(n.y>=405&&n.x<=31)n.out=true;
  if(near(n,27)&&S.panic<=0&&!active("red")){S.panic=.95;p.stun=.32;toast("Crowd surge · Red can make space.",.8)}
 }
 for(const f of fire){
  if(!f.on&&!f.spent&&fire[0].on&&S.t>=f.at&&!S.plants[f.path]?.gone){f.on=true;f.lit=S.t;toast(f.n+" caught fire.",1)}
  if(f.on&&["Fridge","TV"].includes(f.n)&&!f.burst&&S.t-f.lit>9){
   f.burst=true;toast(f.n+" exploded!");if(near(f,138))hurt(17,"Blast damage");
   for(let q of fire)if(!q.spent&&!q.on&&dist(q,f)<250)q.at-=15
  }
 }
 const smoky=fire.some(f=>f.on&&near(f,129));S.heat=Math.min(5,Math.max(0,S.heat+dt*(smoky?.6:-1.3)));
 if(inHazard(p))hurt(8,"Fire · back away");else if(S.heat>3)hurt(2,"Smoke · move to clear air");
 for(let v of S.vic)if(!v.extracted&&p.carry!==v){
  if(!v.burned&&fire.some(f=>f.on&&dist(f,v)<93)){v.burned=true;v.conds.push("burn");toast(v.name+" suffered burns.")}
  if(v===S.vic[3]&&v.burned&&!v.smoked&&(v.exposure=(v.exposure||0)+dt)>10&&fire.some(f=>f.on&&dist(f,v)<130)){v.smoked=true;v.conds.push("choking")}
 }
}