function tick(dt){
 const p=S.P;
 S.level=Math.min(1,Math.max(0,S.level+dt*(S.left?.008:-.058)));
 if(S.float&&(S.float.extracted||!wet(S.float.x,S.float.y)&&!p.carry)){S.float=null;S.ring=true;S.uses++;toast("The buoy is ready to use again.")}
 S.hit=Math.max(0,S.hit-dt);
 for(let d of S.debris){
  d.t=(d.t+dt*.069)%1;d.x=816-820*d.t;d.y=riverY(d.x)+44*Math.sin(d.t*13.6);
  if(!S.hit&&!bridge(p.x,p.y)&&near(d,33)&&!active("crab")){S.hit=2;p.stun=.37;S.hits++;hurt(7,"Floating debris · use Grip or cross on the bridge.")}
 }
 for(let v of S.vic)if(!v.extracted&&v!==p.carry&&inHazard(v)&&v.y>355&&v.x>398){
  v.x=Math.min(960,v.x+dt*1.75);v.y=Math.min(807,v.y+dt*2.3)
 }
}