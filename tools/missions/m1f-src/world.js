function setup(s){
 s.zones=[zone(228,692,"Triage")];s.vic=[victim("Resident A",981,123,null,"unconscious"),victim("Resident B",373,143,"burn")];
 s.door=rect(308,318,100,17,"door");s.ext=pt(68,459);s.heat=0;s.smoke=155;s.spread=0;s.next=2;s.pace=0;s.pacer=pt(648,580);s.slow=0;s.bump=0;
 s.boxes=[rect(49,439,45,44,"box"),rect(99,443,45,44,"box"),rect(97,493,48,44,"box")];s.boxes.forEach(b=>b.push=true);
 s.obs=[rect(0,318,308,17),s.door,rect(408,318,311,17),rect(842,318,238,17),rect(492,0,16,318),rect(0,765,170,15),rect(302,765,778,15),rect(260,335,16,152),rect(0,635,127,15),rect(28,355,180,45,"desk"),rect(52,54,112,173,"bed"),rect(571,63,117,164,"bed"),rect(767,44,114,49,"desk"),rect(982,226,89,69,"desk"),rect(389,545,135,70,"desk"),rect(796,538,135,74,"sofa"),rect(799,682,128,23,"desk"),...s.boxes];
 s.fires=[[712,52,"Socket"],[653,177,"Bed"],[843,95,"Desk"],[977,259,"Cabinet"],[817,324,"Door"],[966,410,"Plant"],[487,583,"Dining table"],[865,571,"Sofa"],[745,652,"Rug"],[858,688,"TV"]].map(([x,y,n],i)=>({x,y,n,on:i<2}));
}
function loopPt(t){return pt(660+330*Math.cos(t),579+110*Math.sin(2*t))}
const passable=()=>true,velocity=pt;
function inHazard(v){return S.fires.some(f=>f.on&&dist(f,v)<37)?"fire":null}
function hiddenExt(){return S.boxes.some(o=>!o.gone&&circRect(S.ext.x,S.ext.y,9,o))}
