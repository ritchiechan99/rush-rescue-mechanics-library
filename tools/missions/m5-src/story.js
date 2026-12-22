function action(){
 const p=S.P;
 if(!S.hasKey&&near(S.key,63))return {e:"Take key",go(){S.hasKey=true;toast("Office key collected.")}};
 if(!S.lock.gone&&near(ctr(S.lock),73))return {e:"Unlock",go(){if(S.hasKey){S.lock.gone=true;toast("Office opened.")}else toast("Find the key on the hook to the left.")}};
 if(!S.power&&near(S.lever,70))return {e:"Pull lever",go(){S.power=true;toast("Step onto the yellow platform and ride north.")}};
 if(!S.crates.gone&&near(ctr(S.crates),89))return {e:"Clear crates",go(){S.clears=(S.clears||0)+1;if(S.clears>=3){S.crates.gone=true;toast("Storage cleared.")}else toast("Clear crates · "+S.clears+"/3. Orb can charge through.")}};
 if(!S.shelf.gone&&near(ctr(S.shelf),99))return {e:"Lift shelf",first:true,go(){S.shelf.gone=true;toast("Fallen shelving cleared.")}};
 let n=S.staff.find(n=>!n.calm&&near(n,55));if(n)return {e:"Talk",go(){n.calm=true;toast("Worker reassured. Red can calm a group.")}}
}
function hint(){if(calmCount()<6)return "Calm workers with Red · "+calmCount()+"/6";
 if(!S.hasKey)return "Office key on the northwest hook.";
 if(!S.power)return "Lever at the southeast gap.";
 return "Search the office, aisle and storage room."}
const stateText=()=>S.d==="orb"?"Insulated":S.hasKey?"Office key":"Blackout";
const levelDone=()=>calmCount()===6;
const summary=()=>[["Workers reassured",calmCount()+" / 6"],["Office opened",S.lock.gone?"Yes":"No"],["Platform powered",S.power?"Yes":"No"],["Crates cleared",S.crates.gone?"Yes":"No"]];
const closing=()=>"All five survivors are safe and the six workers have agreed to leave.";
