function tick(dt){
 const p=S.P;
 if(inR(p.x,p.y,S.live)&&S.d!=="orb")hurt(15,"Live wire · Orb is insulated.");
 for(let n of S.staff)if(!n.calm){
 if(active("red")&&near(n,133)){n.progress+=dt;if(n.progress>=1)n.calm=true}
 else if(near(n,19)&&!S.hurt){p.stun=.33;S.hurt=1;toast("Workers refuse to leave. Try Red’s aura.")}
 }
 if(S.power){
 let prev=ferryY();S.ferry+=dt*1.22;let next=ferryY();
 if(p.x>=745&&p.y>401&&p.y<585&&Math.abs(p.x-901)<52&&Math.abs(p.y-prev)<48)p.y+=next-prev+(prev-p.y)*Math.min(1,dt*1.6)
 }
}
