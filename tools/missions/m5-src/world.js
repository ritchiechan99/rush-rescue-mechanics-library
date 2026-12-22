function setup(s){
 s.zones=[zone(234,819,"Ambulance"),zone(846,806,"Triage tent")];
 s.vic=[victim("Operator",206,121,"head"),victim("Storekeeper",982,135,"bleeding"),victim("Electrician",245,552,null,"unconscious"),victim("Fitter",550,543,"fracture"),victim("Mechanic",996,345,"bleeding")];
 s.staff=[[372,657],[433,673],[409,728],[496,708],[575,697],[641,673]].map(([x,y])=>({x,y,calm:false,progress:0}));
 s.key=pt(79,306);s.lever=pt(784,633);s.gap=rect(745,401,335,184);s.live=rect(61,451,157,121);
 s.lock=rect(157,263,92,18,"lock");s.crates=rect(865,241,125,48,"crates");s.shelf=rect(468,507,166,33,"shelf");s.ferry=0;
 s.obs=[rect(0,263,157,18),s.lock,rect(249,263,64,18),rect(296,0,17,263),rect(42,38,116,53,"desk"),rect(390,65,288,45,"rack"),rect(388,213,269,52,"belt"),rect(736,0,17,401),rect(753,241,112,18),s.crates,rect(990,241,90,18),rect(780,39,189,42,"rack"),rect(310,357,141,104,"machine"),rect(112,366,198,54,"belt"),rect(559,350,98,80,"box"),s.shelf,rect(0,707,123,18),rect(963,661,117,53,"desk")];
}
const velocity=pt,inHazard=()=>null;
function passable(x,y){return x<745||y<=401||y>=585||(S.power&&Math.abs(x-901)<50&&Math.abs(y-ferryY())<46)}
function ferryY(){return 550-114*(1-Math.cos(S.ferry))/2}
const calmCount=()=>S.staff.filter(n=>n.calm).length;
