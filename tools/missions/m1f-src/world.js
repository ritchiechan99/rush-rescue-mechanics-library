function setup(s){
 s.arrival=1.85;s.P.x=1099;s.P.face=pt(-1,0);
 s.zones=[{...zone(325,814,"Extraction"),r:59}];
 s.vic=[victim("2 · Resident",813,514,null,"unconscious"),victim("1 · Resident",836,212,"burn")];
 s.door=rect(653,235,18,108,"door");s.ext=pt(363,690);s.heat=0;s.smoke=268;s.spread=0;s.next=2;s.pace=0;s.pacer=pt(95,280);s.slow=0;s.bump=0;
 s.boxes=[rect(416,592,39,39,"box"),rect(474,581,39,39,"box"),rect(493,636,39,39,"box")];
 s.boxes.forEach(b=>b.push=true);
 s.obs=[rect(0,720,185,18),rect(299,720,781,18),rect(653,0,18,235),s.door,rect(653,343,18,115),rect(653,580,18,140),rect(671,366,409,17),
 rect(18,52,158,45,"desk"),rect(311,92,158,66,"sofa"),rect(525,41,83,28,"desk"),rect(211,269,106,75,"desk"),
 rect(364,520,227,37,"desk"),rect(566,557,25,130,"desk"),rect(311,603,57,63,"machine"),
 rect(697,35,116,132,"bed"),rect(917,69,116,60,"desk"),rect(703,407,102,35,"desk"),
 rect(919,441,110,124,"bed"),rect(866,635,124,44,"desk"),rect(743,636,76,44,"desk"),...s.boxes];
 s.fires=[[1030,615,"Socket"],[967,533,"Bed"],[923,642,"Desk"],[791,637,"Cabinet"],[658,564,"Door"],[601,452,"Plants"],[295,307,"Dining table"],[399,145,"Sofa"],[483,190,"Rug"],[575,58,"TV"]].map(([x,y,n],i)=>({x,y,n,on:i<2}));
}
function loopPt(t){return pt(352+263*Math.cos(t),308+115*Math.sin(2*t))}
const passable=(x,y)=>y<738||(x>115&&x<647),velocity=pt;
function inHazard(v){return S.fires.some(f=>f.on&&dist(f,v)<37)?"fire":null}
function hiddenExt(){return S.boxes.some(o=>!o.gone&&circRect(S.ext.x,S.ext.y,9,o))}