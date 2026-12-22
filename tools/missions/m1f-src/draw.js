function ground(){
 box(0,780,1080,120,"#41545b");box(4,338,249,292,"#375454");box(6,5,481,309,"#46494b");box(510,5,565,309,"#4f4643");
 box(718,495,284,218,"#355556",12,"#5c7976");label("KITCHEN",148,603);label("CLOSED BEDROOM",232,280);label("OPEN BEDROOM",823,218);
 label("CORRIDOR",531,853);label("Front door",235,797,"#c5dfd8");
 if(active("cam")&&!S.fled){let pts=[];for(let i=0;i<=96;i++){let q=loopPt(i*tau/96);pts.push([q.x,q.y])}stroke(pts,"#ffe06e",3,[8,8])}
}
function details(){
 let x=S.ext.x,y=S.ext.y;
 if(!S.P.ext&&(!hiddenExt()||active("cam"))){box(x-10,y-17,20,34,"#ec4333",6,"#ffe4ba");box(x-5,y-24,14,8,"#171c20");box(x-9,y-6,18,10,"#fff");label("Extinguisher",x+13,y-30)}
 if(!S.fled){person(S.pacer.x,S.pacer.y,S.safe||S.slow>0);label(S.safe?"Safe":S.slow>0?"Slowed":"Family",S.pacer.x,S.pacer.y-25,"#ffde68")}
 for(let f of S.fires)if(f.on){glow(f.x,f.y,64,"#ff5912ac");fire(f.x,f.y,19);if(active("cam")||f===S.fires[0])label(f.n,f.x,f.y-26,"#ffba6b")}
 if(S.jet&&S.t-S.jet.t<.55)stroke([[S.P.x,S.P.y],[S.jet.x,S.jet.y]],"#defffc",9,[6,5]);
 if(!S.door.gone)label("E · Open",358,352)
}
function overlay(){if(S.smoke<1)return;
 g.save();g.beginPath();g.rect(0,0,1080,754);g.clip();g.globalAlpha=active("cam")?.24:.76;
 for(let i=0;i<20;i++){let a=i*2.4+S.t*.08,r=S.smoke*Math.sqrt(i/20)*.8;glow(777+Math.cos(a)*r,264+Math.sin(a)*r,66+S.smoke*.44,"#9d9e9ffa")}g.restore()
}
