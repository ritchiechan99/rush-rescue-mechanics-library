const aqua="#74f2d7",cream="#fff3d8",ink="#12232c",gold="#ffd373",faint="#b9d2d2";
function pad(x,y,text,color=aqua){
 g.font="bold 11px Arial";let w=(g.measureText(text)?.width||text.length*7)+18;
 box(x-w/2,y-12,w,20,"#10202df0",5,color);label(text,x,y+2,color,11)
}
function chevron(x,y,a,c,r=6){
 g.save();g.translate(x,y);g.rotate(a);stroke([[-r,-r],[1,0],[-r,r]],c,3);g.restore()
}
function conveyor([x,y,w,h,dx,dy]){
 const hzt=!!dx,len=hzt?w:h,wide=hzt?h:w;
 g.save();g.translate(x+w/2,y+h/2);g.rotate(Math.atan2(dy,dx));g.translate(-len/2,-wide/2);
 box(0,0,len,wide,"#0c2227",3,"#73ada3");
 for(let i=5;i<len;i+=10)stroke([[i,4],[i,wide-4]],"#263f46",6);
 for(let a of [3,wide-3])stroke([[0,a],[len,a]],"#4fb5a0",2);
 for(let i=8+((S.t*57*S.dir)%37+37)%37;i<len-4;i+=37)chevron(i,wide/2,S.dir===1?0:Math.PI,S.dir===1?aqua:gold,6);
 g.restore()
}
function ground(){
 for(let [x,y,w,h,c] of [[0,0,560,328,"#334d45"],[0,329,560,386,"#533d3c"],[562,0,518,470,"#253b47"],[562,471,518,251,"#423850"],[648,720,432,180,"#423850"],[0,730,640,170,"#213239"]]){
  box(x,y,w,h,c,2);
  for(let i=x+30;i<x+w;i+=30)stroke([[i,y],[i,y+h]],"#fafaff0b",1);
  for(let j=y+30;j<y+h;j+=30)stroke([[x,j],[x+w,j]],"#fafaff0b",1)
 }
 box(65,1,430,16,"#5499ac",3,ink);for(let x=81;x<490;x+=56){stroke([[x,3],[x,15]],ink,4);stroke([[x+10,10],[x+23,7],[x+36,10]],"#b3e1ef",2)}
 for(const [a,b] of lanes){
  box(a,high,b-a,low-high,"#577265",1);
  for(let j=high+3;j<low;j+=12)stroke([[a,j],[b,j]],"#a4c59961",2);
  for(const x of [a+5,b-5])stroke([[x,high],[x,low]],"#fff6b1",2,[8,6]);
  for(let y of [166,244,321])chevron((a+b)/2,y,-Math.PI/2,"#bfe6b9",8)
 }
 stroke([[20,369],[542,369]],"#d9ddd6aa",3,[12,9]);
 for(const b of S.belts)conveyor(b);
 for(let j=0;j<9;j++){
  const p=onLine(S.travel+j*S.lineLength/9);
  box(p.x-9,p.y-6,20,17,"#001e27a1",3);
  box(p.x-10,p.y-9,20,16,"#7393a1",3,ink);
  stroke([[p.x-6,p.y-4],[p.x+6,p.y-4]],"#dbf1f1",2);
  stroke([[p.x-6,p.y],[p.x+3,p.y]],"#304d59",2)
 }
 if(S.below){box(292,340,74,57,"#302f39da",3);stroke([[287,369],[375,369]],cream,3,[8,6])}
 for(const x of [286,372])for(const y of [329,397])box(x,y,9,12,ink,2,"#9ebdab");
 for(let x=6;x<628;x+=43)stroke([[x,881],[x+19,881]],"#f8e7ad88",4);
 for(let [x,y] of [[210,340],[594,375],[892,507],[459,793],[886,229]])glow(x,y,145,"#fff1b214");
 for(let [x,y,t] of [[142,55,"02   UPPER DECK"],[828,52,"CHEMICAL HALL"],[805,481,"PACKING LINE"],[105,561,"ASSEMBLY"]])label(t,x,y,"#e8e5d4",13);
 for(let y of [695,749,777])chevron(441,y,-Math.PI/2,aqua,7);
 stroke([[420,805],[350,805]],"#acf0d9",3,[6,7]);chevron(348,805,Math.PI,aqua);
 for(let z of [S.entry,S.shortcut,S.exit])if(z.gone){
  let x=z.x,y=z.y;box(x,y,z.w,z.h,"#67ffc324",2);
  for(let f of [0,1])circle(x+(z.w>30?z.w*f:9),y+(z.h>30?z.h*f:9),5,aqua,ink)
 }
}
const sharedObstacle=obstacle;
obstacle=function(o){
 let {x,y,w,h,kind:k}=o;
 if(k==="guard"){
  box(x-3,y,25,h,"#17222a9a",2,ink);
  for(let j=4;j<h;j+=10)stroke([[x-1,y+j],[x+w,y+j]],gold,3);
  label("GUARD",x+10,y-7,gold,10);return
 }
 if(k==="van"){
  box(x,y,w,h,"#eabe46",15,ink);box(x+8,y+9,w-16,43,"#fff2cc",8);
  box(x+7,y+h-32,w-14,21,"#28414e",6,ink);
  stroke([[x+35,y+30],[x+61,y+30]],"#db524d",9);stroke([[x+48,y+17],[x+48,y+43]],"#db524d",9);
  for(let j of [10,69])box(x+j,y+h-8,17,6,cream,2);return
 }
 if(k==="vats"){
  box(x,y,w,h,"#182934",8,"#688797");
  for(let i=0;i<3;i++){let u=x+46+84*i,v=y+58;
   box(u-36,v-28,72,84,"#4a6473",10,ink);for(let j=-24;j<=24;j+=12)stroke([[u+j,v+20],[u+j,v+50]],"#95acb5",3);
   circle(u,v-7,36,"#96b4ba","#152c37",3);circle(u,v-7,28,"#466d79","#c4d6d7",3);circle(u,v-7,17,"#294451","#7cbdb5",2);
   stroke([[u,v-7],[u,v-51],[u+27,v-51]],"#bdd8dc",7);circle(u+17,v+41,4,aqua)
  }
  pad(x+w/2,y+h-1,"CHEMICAL VATS",faint);return
 }
 if(k==="rail"||k==="bank"||k==="wall"||k==="shutter"){
  const horizontal=w>h;
  box(x,y,w,h,k==="bank"?"#233932":k==="rail"?"#24343c":k==="shutter"?"#4c5360":"#4d6067",3,ink);
  for(let f of [4,(horizontal?h:w)-4]){
   const c=k==="shutter"?gold:"#90a5a9";
   stroke(horizontal?[[x+3,y+f],[x+w-3,y+f]]:[[x+f,y+3],[x+f,y+h-3]],c,k==="rail"?3:2,k==="shutter"?[6,5]:[])
  }
  if(k==="shutter"||k==="rail")for(let t=9;t<(horizontal?w:h);t+=12)stroke(horizontal?[[x+t,y+3],[x+t,y+h-3]]:[[x+3,y+t],[x+w-3,y+t]],"#aab7bd",2);
  return
 }
 if(k==="table"){
  box(x+2,y+5,w,h,"#17242a80",4);box(x,y,w,h,"#a8adc7",4,ink);box(x+3,y+2,w-6,h-8,"#e3e7f3",3);
  for(let i=38;i<Math.max(w,h);i+=46)stroke(w>h?[[x+i,y+3],[x+i,y+h-5]]:[[x+3,y+i],[x+w-4,y+i]],"#a8b4c7",2);return
 }
 if(k==="crates"){
  for(let j=0;j<2;j++){box(x,y+44*j,36,43,"#495a63",4,ink);stroke([[x+5,y+44*j+6],[x+30,y+44*j+36],[x+30,y+44*j+6],[x+5,y+44*j+36]],"#94a6a9",4)}
  return
 }
 sharedObstacle(o)
};
function pressDraw(q){
 const t=pressPhase(q),out=extended(q),y=q.y,c=q.jam?aqua:out?"#ff7161":t>1.55?gold:"#8bffaf";
 const reach=q.jam?0:out?Math.min(1,(t-2.1)*9,(3.7-t)*9):0;
 for(let [a,b] of lanes){
  box(a,y-17,b-a,34,c+"27",3);
  for(let v of [-14,14])stroke([[a,y+v],[b,y+v]],c,2,[5,5]);
  for(let side of [-1,1]){
   g.save();g.translate(side===1?a:b,y);g.scale(side,1);let u=reach*((b-a)/2-11);
   box(-14,-14,24,28,"#365266",3,ink);box(-7,-6,10+u,12,"#b2c7ce",2,ink);box(4+u,-14,9,28,c,2,ink);
   circle(-6,0,4,c,ink);g.restore()
  }
 }
 pad(329,y+3,q.jam?"JAMMED":out?"STOP":t>1.55?"WAIT":"GO",c)
}
function buttonDraw(b,t,lit=false){
 const {x,y}=b,c=lit?aqua:gold;
 box(x-14,y-13,28,26,"#172a32",5,c);
 circle(x,y,8,lit?"#49b995":"#f17447",cream);
 if(near(b,48))circle(x,y,20,"",cream);
 label(t,x,y-19,c,11)
}
function details(){
 for(const q of S.presses)pressDraw(q);
 label("RAMP",174,136,"#cbf2c7",11);label("RAMP",478,136,"#cbf2c7",11);
 label("UNDERPASS",330,375,"#f8eed2",10);
 for(const b of S.switches)buttonDraw(b,"REVERSE");
 buttonDraw(S.gen,S.exit.gone?"ONLINE":"GENERATOR",S.exit.gone);
 buttonDraw(S.side,S.shortcut.gone?"OPEN":"SHORTCUT",S.shortcut.gone);
 label("ENTRANCE",444,759,aqua,11);label("EXIT",646,880,S.exit.gone?aqua:gold,11);
 label("ASSEMBLER",218,417,faint,10);
 if(!S.stack.gone)label(S.work?"SHIFT "+S.work+"/3":"HEAVY",259,538,gold,11);
 for(const b of S.boxes){
  box(b.x-13,b.y-12,26,24,"#d49450",4,"#f8da8d");stroke([[b.x-9,b.y-8],[b.x+9,b.y+8],[b.x+9,b.y-8],[b.x-9,b.y+8]],"#ffe2a0",2)
 }
 for(const b of S.tools){box(b.x-7,b.y-9,14,24,"#f45142",4,cream);box(b.x-6,b.y-1,12,5,cream);stroke([[b.x,b.y-9],[b.x,b.y-15],[b.x+7,b.y-15]],cream,3)}
 for(let n of S.staff)if(!n.out){person(n.x,n.y,false,true);if(n.friend&&!ready(n.friend))label("♥",n.x,n.y-20,gold,14)}
 if(S.cargo){box(S.P.x+11,S.P.y-24,19,19,"#eaa055",3,gold);label("×",S.P.x+20,S.P.y-10,cream)}
 if(S.spray>0){let p=S.P;for(let i=0;i<11;i++){let r=(i*7+S.t*130)%79;circle(p.x+p.face.x*r+Math.cos(i)*r*.22,p.y+p.face.y*r+Math.sin(i)*r*.22,4+r*.07,"#dff4f8a0")}}
}
function overlay(){
 if(active("cam"))for(const b of [...S.switches,...S.tools,...S.boxes,S.gen,S.side])circle(b.x,b.y,18+Math.sin(S.t*5)*2,"","#86faff",2);
 if(!S.exit.gone){let p=S.P;glow(p.x,p.y,155,"#ffebaf1e");glow(717,812,65,"#ff855535")}
}
