function setup(s){
 s.zones=[{...zone(249,450,"Extraction"),r:66}];
 s.vic=[victim("1 · Arrest",537,93,null,"unconscious"),victim("2 · Leg injury",455,300,"fracture","agitated"),victim("3 · Cut",491,794,"bleeding"),victim("4 · Asleep",822,797,"head")];
 s.rail=rect(918,439,146,23,"rail");s.tables=[rect(604,251,87,138,"desk"),rect(640,511,83,149,"desk")];
 s.cab=rect(435,666,118,30,"cabinet");
 s.obs=[rect(277,0,20,238),rect(277,352,20,191),rect(277,653,20,247),rect(297,383,605,17),rect(297,500,605,17),
 rect(896,0,17,248),rect(896,653,17,247),rect(886,383,16,134),s.rail,
 rect(297,170,101,16),rect(522,170,197,16),rect(702,0,17,174),
 rect(305,666,130,18),s.cab,rect(553,666,99,18),rect(635,680,17,220),...s.tables,
 rect(349,26,111,91,"bed"),rect(525,210,53,129,"sofa"),rect(738,57,104,47,"desk"),
 rect(762,242,58,84,"machine"),rect(781,573,61,55,"machine"),rect(350,755,92,111,"bed"),
 rect(698,725,66,105,"desk"),rect(914,742,92,108,"sofa"),
 rect(21,346,94,24),rect(21,531,94,24)];
 s.boxes=[rect(147,253,44,45,"box"),rect(99,269,44,46,"box"),rect(186,568,44,44,"box"),rect(131,591,44,44,"box")];
 for(let o of s.boxes){o.push=true;s.obs.push(o)}
 s.tools=[pt(735,347),pt(353,624)];s.plants=[pt(625,165),pt(786,700),pt(407,609)];
 s.blaze=[[1030,372,"AC source",0],[1000,312,"Laundry",2],[996,563,"Laundry",5],[793,275,"Fridge",14],[817,602,"Fridge",30],[646,165,"Plant",25,0],[769,693,"Plant",35,1],[545,115,"Bed",43,0],[743,767,"TV",46,1],[506,287,"Sofa",55,0],[855,796,"Sofa",61,1],[413,605,"Plant",68,2],[485,747,"Cabinet",78,2]].map(([x,y,n,at,path])=>({x,y,n,at,path,on:!at,spent:false}));
 s.family=pt(739,582);s.crowd=Array.from({length:7},(_,i)=>({x:326+i%3*40,y:240+Math.floor(i/3)*37,delay:i*.58}));s.heat=0;s.panic=0;
}
const velocity=pt,passable=()=>true,levelDone=()=>true;
function inHazard(v){return S.blaze.some(f=>f.on&&dist(f,v)<48)?"fire":null}
function closeFire(){
 return S.blaze.filter(f=>f.on&&near(f,134)&&!S.obs.some(o=>!o.gone&&["wall","rail"].includes(o.kind)&&Array.from({length:12},(_,i)=>circRect(S.P.x+(f.x-S.P.x)*i/12,S.P.y+(f.y-S.P.y)*i/12,2,o)).some(Boolean))).sort((a,b)=>a.at-b.at)[0]
}