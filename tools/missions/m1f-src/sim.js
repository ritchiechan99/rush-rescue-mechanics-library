function tick(dt){
 const p=S.P,f=S.fires;
 if(p.x>300&&p.x<625&&p.y>500&&p.y<718)S.kitchen=true;
 if(p.x>670&&p.y>380&&p.y<719)S.entered=true;
 const any=f.some(q=>q.on);
 if(any&&S.next<f.length&&(S.spread+=dt*(f[0].on?1:.31))>=14){S.spread=0;let q=f[S.next++];q.on=true;toast(q.n+" caught fire!");if(q===f[6])S.exitFamily=true}
 let target=f[0].on?635:any?116:0;
 S.smoke=Math.max(0,S.smoke+Math.sign(target-S.smoke)*Math.min(Math.abs(target-S.smoke),dt*(target>S.smoke?5:25)));
 const smoky=dist(p,pt(757,450))<S.smoke&&p.y<744&&!(p.x>670&&p.y<367&&!S.door.gone);
 S.heat=Math.min(4,Math.max(0,S.heat+dt*(smoky?.35:-.85)));
 if(inHazard(p))hurt(10,"Fire damage");else if(S.heat>3)hurt(2,"Overheating · move out of smoke");
 S.slow=Math.max(0,S.slow-dt);S.bump-=dt;
 if(active("red")&&near(S.pacer,133))S.slow=5;
 if(S.exitFamily&&!S.fled){let a=S.pacer,b=a.y<655?pt(229,664):pt(236,806),r=dt*173/Math.max(1,dist(a,b));a.x+=(b.x-a.x)*r;a.y+=(b.y-a.y)*r;if(a.y>770)S.fled=true}else if(!S.fled&&!S.safe){
 S.pace+=dt*(S.slow>0?.23:.9);S.pacer=loopPt(S.pace);
 if(near(S.pacer,30)&&S.bump<=0){p.stun=.68;S.bump=2;S.bumps=(S.bumps||0)+1;toast("Bumped! Red’s aura slows the family member.")}
 S.safe=S.vic.every(v=>v.extracted||v.y>=731||dist(v,pt(757,450))>S.smoke+25);if(S.safe)S.exitFamily=true
 }
}
