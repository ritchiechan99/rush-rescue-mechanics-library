function action(){
 let p=S.P;
 if(S.load)return {e:near(S.garden,78)?"Deposit":"Release",first:true,go(){
  if(near(S.garden,78)){S.left--;S.load=false;if(!S.left){S.clog.gone=true;toast("Flow restored. Water is draining.")}else toast(S.left+" more loads upstream.")}
  else{S.load=false;toast("Load returned to the blockage. Take it northeast to the garden.")}
 }};
 if(!p.carry&&S.left&&near(ctr(S.clog),112))return {e:"Pull debris",go(){
  if(active("crab")){S.load=true;toast("Bring this load to the stone garden on the right.")}
  else{if(++S.work>=3){S.work=0;S.load=true;toast("Load free. Take it east to the garden.")}else toast("Loosen debris · "+S.work+"/3 or use Crab’s Grip.")}
 }};
 if(!S.ring&&!S.float&&near(S.buoy,54)&&!p.carry)return {e:"Take buoy",go(){S.ring=true;toast("E by a survivor to fit the buoy.")}};
 let v=nearVictim();
 if(!p.carry&&v&&S.ring&&wet(v.x,v.y))return {e:"Fit buoy",first:true,go(){S.ring=false;S.float=v;toast("Buoy fitted · C to carry without drift.")}};
}
const findLocal=nearVictim;nearVictim=()=>S.load?undefined:findLocal();
function hint(){if(S.load)return "Carry debris east to the stone garden · E to deposit.";
 if(S.left)return "Clear the upstream blockage with Crab · "+(3-S.left)+"/3. Or rescue with the buoy.";
 return "Use the bridge to bring everyone back northwest."}
const stateText=()=>S.load?"Hauling":S.ring?"Buoy ready":S.left?"Flood "+Math.round(S.level*100)+"%":S.level>0?"Draining":"Flow restored";
const summary=()=>[["Debris deposited",3-S.left+" / 3"],["Buoy rescues",S.uses],["River hits",S.hits]];
const closing=()=>"All four people are clear of the amphitheatre.";
