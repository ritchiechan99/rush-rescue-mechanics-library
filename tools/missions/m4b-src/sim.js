function tick(dt){
 if(S.time>=240){finish(false,"The arena round ended before everyone reached the lobby.");return}
 if(!S.lit&&S.time>=180&&!S.fault){S.fault=true;toast("Lighting fault · lasers are cycling!",3)}
 if(!lasersOn())return;
 let p=S.P;
 for(let [x,y,u,v] of S.beams){
 let a=u-x,b=v-y,r=Math.max(0,Math.min(1,((p.x-x)*a+(p.y-y)*b)/(a*a+b*b)));
 if(Math.hypot(p.x-x-a*r,p.y-y-b*r)<16){hurt(6,"Laser contact · find the switch");break}
 }
}
