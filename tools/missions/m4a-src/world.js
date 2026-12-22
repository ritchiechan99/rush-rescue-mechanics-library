const WATER=rect(0,113,1080,504),inWater=(x,y)=>inR(x,y,WATER);
function setup(s){
 s.vic=[victim("Rower A",421,502,null,"unconscious"),victim("Rower B",207,388,"bleeding"),victim("Rower C",390,187,"head"),victim("Rower D",744,404,null,"agitated")];
 s.zones=[zone(235,785,"Ambulance"),zone(870,788,"Triage tent")];s.anchor=null;
 s.posts=[pt(68,307),pt(1012,306)];s.spill=pt(916,433);
 s.obs=[rect(0,0,1080,105,"hedge"),rect(0,604,447,14),rect(633,604,447,14),rect(293,287,256,48,"boat"),rect(548,235,242,53,"boat"),rect(40,661,171,58,"desk"),rect(918,649,132,58,"desk")];
 s.helpers=[[316,662],[382,653],[408,720],[335,774],[689,650],[755,674],[698,751],[773,721]].map(([x,y])=>({x,y,home:pt(x,y)}));s.sent=0;s.tethers=0;
}
const passable=()=>true;
function inHazard(v){return inWater(v.x,v.y)?"water":null}
function velocity(x,y){
 if(!inWater(S.P.x,S.P.y))return pt(x,y);
 const crab=S.d==="crab",moving=Math.hypot(x,y)>5;
 let mult=crab?(active("crab")?1.14:.92):.72;
 return pt(x*mult+(crab||S.anchor?0:moving?C.currentMoving:C.current),y*mult)
}
