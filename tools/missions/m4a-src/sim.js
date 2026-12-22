function tick(dt){
 S.spill=pt(856+109*Math.sin(S.t*.34),434+59*Math.cos(S.t*.27));
 if(near(S.spill,69))hurt(8,"Chemical spill · swim clear");
 if(S.anchor&&(!near(S.anchor,170)||!inWater(S.P.x,S.P.y)))S.anchor=null;
 for(const n of S.helpers){
 const v=n.job,z=S.zones[1],dest=!v?n.home:n.loaded?z:v;
 const d=dist(n,dest),a=Math.min(1,dt*103/Math.max(d,.01));
 n.x+=(dest.x-n.x)*a;n.y+=(dest.y-n.y)*a;
 if(!v)continue;
 if(!n.loaded&&d<9)n.loaded=true;
 if(n.loaded){v.x=n.x;v.y=n.y;if(dist(n,z)<z.r){n.job=null;n.loaded=false;extract(v,z)}}
 }
 if(!S.first)S.first=S.vic.find(v=>v.extracted)?.name
}
