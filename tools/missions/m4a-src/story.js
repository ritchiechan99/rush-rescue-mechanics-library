function action(){
 let p=S.P;
 if(p.ext&&closeFire()){let f=closeFire();return {first:true,e:"Spray",go(){f.on=false;f.spent=true;S.jet={...f,t:S.t};toast(f.n+" out.")}}}
 if(!S.rail.gone&&near(ctr(S.rail),104)&&p.x>907)return {e:"Pull rail",go(){if(!active("crab"))return toast("Use Crab’s Grip (3, F) on the burnt rail.");S.rail.gone=true;toast("Balcony shortcut open.")}};
 if(!S.cab.gone&&near(ctr(S.cab),91)&&p.y<670)return {e:"Move cabinet",go(){S.cab.gone=true;toast("Bedroom cleared.")}};
 if(!S.calm&&near(S.family,69))return {e:"Calm",go(){S.calm=true;toast("The neighbour steps aside.")}};
 let table=S.tables.find(o=>!o.gone&&near(ctr(o),114));
 if(table)return {e:"Shift table",go(){if(table===S.tables[1]&&!S.calm)return toast("Calm the neighbour first. Red can reach across the table.");table.gone=true;toast("Table shifted against the wall.")}};
 let b=S.plants.find(o=>!o.gone&&near(o,54));
 if(b)return {e:"Remove plant",go(){let i=S.plants.indexOf(b);if(S.blaze.some(f=>f.path===i&&f.on&&f.n==="Plant"))return toast("Put out the plant first.");b.gone=true;toast("Fire path broken.")}};
 let ext=S.tools.find(v=>near(v,52)&&clearLine(p,v));
 if(ext&&!p.carry&&!p.ext)return {e:"Take tool",go(){S.tools.splice(S.tools.indexOf(ext),1);p.ext=true;toast("Get close to a flame and use E. X drops the tool.")}};
}
function hint(){if(S.P.ext)return S.blaze.some(f=>f.on)?"E · Spray the AC source on the east balcony.":"X · Drop the extinguisher.";
 if(!S.tables[0].gone&&S.P.x>439&&S.P.y<387&&S.P.x<605)return "E · Shift the table from beside the sofa to reach the balcony.";
 if(!S.vic[0].extracted)return "Flat 1 · follow the crowd to the north bedroom.";
 if(!S.vic[1].extracted)return "Flat 1 · calm and splint the resident by the sofa.";
 if(!S.vic[2].extracted)return "Flat 2 · shift the bedroom cabinet.";
 return "Flat 2 · check the far southeast room."}
const stateText=()=>S.heat>1?"Smoke · "+Math.ceil(S.heat):S.P.x<290?"HDB corridor":S.P.x>910?"Balcony":S.P.y<440?"HDB 1":"HDB 2";
const summary=()=>[["AC source",S.blaze[0].on?"Burning":"Out"],["Plants removed",S.plants.filter(p=>p.gone).length],["Balcony shortcut",S.rail.gone?"Open":"Closed"],["Crowd evacuated",S.crowd.filter(n=>n.out).length+" / 7"]];
const closing=()=>"All four residents are out of the flats.";