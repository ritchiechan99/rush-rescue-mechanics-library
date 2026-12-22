function tick(dt){
 const p=S.P,f=S.fires;
 if(p.x<252&&p.y<610)S.kitchen=true;
 if(p.x>507&&p.y<318)S.entered=true;
 const any=f.some(q=>q.on);
 if(any&&S.next<f.length&&(S.spread+=dt*(f[0].on?1:.31))>=14){S.spread=0;let q=f[S.next++];q.on=true;toast(q.n+" caught fire!");if(q===f[6])S.fled=true}
 let target=f[0].on?635:any?116:0;
 S.smoke=Math.max(0,S.smoke+Math.sign(target-S.smoke)*Math.min(Math.abs(target-S.smoke),dt*(target>S.smoke?5:25)));
 const smoky=dist(p,pt(777,264))<S.smoke&&p.y<744&&!(p.x<492&&p.y<318&&!S.door.gone);
 S.heat=Math.min(4,Math.max(0,S.heat+dt*(smoky?.35:-.85)));
 if(inHazard(p))hurt(10,"Fire damage");else if(S.heat>3)hurt(2,"Overheating · move out of smoke");
 S.slow=Math.max(0,S.slow-dt);S.bump-=dt;
 if(active("red")&&near(S.pacer,133))S.slow=5;
 if(!S.fled&&!S.safe){
 S.pace+=dt*(S.slow>0?.23:.9);S.pacer=loopPt(S.pace);
 if(near(S.pacer,30)&&S.bump<=0){p.stun=.68;S.bump=2;S.bumps=(S.bumps||0)+1;toast("Bumped! Red’s aura slows the family member.")}
 S.safe=S.vic.every(v=>v.extracted||v.y>=670)
 }
}
