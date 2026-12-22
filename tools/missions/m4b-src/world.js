function setup(s){
 s.zones=[{...zone(232,164,"Ambulance"),r:65}];
 s.vic=[victim("1 · Upper steps",674,431,"bleeding"),victim("2 · Lower steps",575,612,"fracture"),victim("3 · Stage left",748,752,null,"unconscious"),victim("4 · Stage right",920,743,"head")];
 s.buoy=pt(371,361);s.level=.18;s.clog=rect(657,126,116,107,"cratesFixed");s.left=3;s.load=false;s.hits=0;s.uses=0;s.work=0;s.ring=false;s.float=null;
 s.garden=pt(912,158);
 s.obs=[rect(0,34,520,36),rect(466,70,54,158),rect(84,82,87,56,"van"),rect(135,290,63,54,"desk"),rect(221,332,63,54,"desk"),rect(300,377,56,51,"desk"),
 rect(0,515,254,75,"rocks"),rect(0,590,332,310,"hedge"),rect(990,230,90,670,"hedge"),rect(330,835,660,65,"hedge"),rect(817,35,238,65,"rocks"),s.clog];
 s.debris=[0,.27,.57,.78].map(t=>({t,x:0,y:0}));s.hit=0
}
const passable=()=>true,levelDone=()=>true;
const riverY=x=>482-.425*x;
function bridge(x,y){return x<450&&x>84&&Math.abs(y-(.53*x+250))<105}
function basin(x,y){return x>=406&&x<990&&y>=365&&y<=835}
function wet(x,y){
 if(bridge(x,y)||x>810&&y<290)return false;
 if(Math.abs(y-riverY(x))<93&&x<817)return true;
 if(basin(x,y))return S.level>0&&Math.hypot(962-x,832-y)<225+500*S.level;
 return S.left>0&&x>515&&x<785&&y>250&&y<444
}
function inHazard(v){return wet(v.x,v.y)&&v!==S.float?"water":null}
function velocity(x,y){
 let p=S.P;
 if(!wet(p.x,p.y)||active("crab")||p.carry===S.float&&p.carry)return pt(x,y);
 let pull=Math.hypot(x,y)>2?19:49;
 return basin(p.x,p.y)?pt(x*.89+pull*.41,y*.89+pull*.8):pt(x*.91-pull,y*.91+pull*.43)
}