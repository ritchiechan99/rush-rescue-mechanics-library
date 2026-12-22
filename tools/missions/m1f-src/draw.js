function ground(){
 box(0,738,1080,162,"#3b5053");box(0,0,652,719,"#3d4847");box(672,0,406,366,"#334b51");box(672,383,406,336,"#504238");
 box(276,477,340,235,"#354c51");box(281,71,221,135,"#ac7744",12,"#e8b775");
 label("KITCHEN",461,509);label(S.door.gone?"BEDROOM 1":"BEDROOM 1  ·  CLOSED",877,310);label("BEDROOM 2  ·  OPEN",836,405);
 label("HDB CORRIDOR",555,827);label("Entrance",240,754,"#c5dfd8");label("Dining table",262,310);label("Fridge",333,598);
 if(!S.arrival)for(let x of [83,662]){box(x,746,17,146,"#d2d9d7",3);stroke([[x+8,751],[x+8,888]],"#db544b",13,[17,13])}
 for(let [x,y] of [[598,444],[623,397],[604,373]]){circle(x,y,13,"#8b6145");circle(x-2,y-5,10,"#8cc972")}
 if(active("cam")&&!S.fled){let pts=[];for(let i=0;i<=96;i++){let q=loopPt(i*tau/96);pts.push([q.x,q.y])}stroke(pts,"#ffe06e",3,[8,8])}
}
function details(){
 let x=S.ext.x,y=S.ext.y;
 if(!S.P.ext&&(!hiddenExt()||active("cam"))){box(x-10,y-17,20,34,"#ec4333",6,"#ffe4ba");box(x-5,y-24,14,8,"#171c20");box(x-9,y-6,18,10,"#fff");label("Extinguisher",x+13,y-30)}
 if(!S.fled){person(S.pacer.x,S.pacer.y,S.safe||S.slow>0);label(S.safe?"Safe":S.slow>0?"Slowed":"Family",S.pacer.x,S.pacer.y-25,"#ffde68")}
 for(let f of S.fires)if(f.on){glow(f.x,f.y,64,"#ff5912ac");fire(f.x,f.y,19);if(active("cam")||f===S.fires[0])label(f.n,f.x,f.y-26,"#ffba6b")}
 if(S.jet&&S.t-S.jet.t<.55)stroke([[S.P.x,S.P.y],[S.jet.x,S.jet.y]],"#defffc",9,[6,5]);
 if(!S.door.gone)label("E · Open",655,226)
}
function overlay(){if(S.smoke<1)return;
 g.save();g.beginPath();g.rect(0,0,1080,754);g.clip();g.globalAlpha=active("cam")?.24:.76;
 for(let i=0;i<20;i++){let a=i*2.4+S.t*.08,r=S.smoke*Math.sqrt(i/20)*.8;glow(757+Math.cos(a)*r,450+Math.sin(a)*r,66+S.smoke*.44,"#9d9e9ffa")}g.restore()
}
