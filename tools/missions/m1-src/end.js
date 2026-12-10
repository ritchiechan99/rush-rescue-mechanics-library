// ------------------------------------------------------------------ end
function showEnd(){
 const M=S.M,saved=S.vic.filter(v=>v.extracted).length,total=S.vic.reduce((a,v)=>a+v.conds.length,0),tr=S.vic.reduce((a,v)=>a+(v.extracted?v.treated.length:0),0);
 const tick=(b,why)=>`<span class="tk ${b?"y":"n"}">${b?"✓":"✗"}</span> ${why}`;
 const T=[
  ["Purposeful",tick(M.tentFirst!==false&&M.wrongZone===0,`${M.tentFirst===false?"Picked someone up before finding the triage tent.":"Found the triage tent before picking anyone up."} ${M.wrongZone?M.wrongZone+" victim"+(M.wrongZone>1?"s":"")+" taken to the wrong place.":"Every victim went to the right place."}`)],
  ["Alert",tick(M.minHp>=40&&M.maxWl<3&&M.stuns<=2,`Lowest droid health ${Math.max(0,Math.round(M.minHp))}, stunned ${M.stuns} time${M.stuns===1?"":"s"} (wheelchair siblings ${M.sibHits}), most waterlogged stacks ${Math.ceil(M.maxWl)}.`)],
  ["Resourceful",tick(M.talkedNurse||M.water,`${M.talkedNurse?"Talked to the nurse.":"Did not talk to the nurse."} ${M.water?"Fetched water for the thirsty patient.":""}`)],
  ["Thorough",tick(M.tags>=20,`Tagged ${M.tags} things.`)],
  ["Savvy",tick(M.pondT<6,`${Math.round(M.pondT)}s spent in the pond. ${M.calmed+M.chased} nosy bystander${M.calmed+M.chased===1?"":"s"} dealt with.`)]];
 const lean=(a,b,x,y)=>a===b?"No lean yet":a>b?x:y;
 const PT=[["Social vs Direct",lean(M.social,M.direct,"Social: talked people round","Direct: pushed people around")],
  ["Brave vs Cautious",M.pushedPen&&!M.water?"Brave: pushed into the barricades":M.water?"Cautious: solved the thirsty patient with water":"No lean yet"],
  ["Kind vs Pragmatic",lean(M.kind,M.prag,"Kind: calmed people down","Pragmatic: moved people on")]];
 const el=$("end");
 el.innerHTML=`<h2>Mission complete · Diagnostic Scan</h2><p class="small">Lo-fi debrief. How each trait is judged here is a stand-in.</p>
 <table class="deb"><tr><td>Victims saved</td><td>${saved} of 3</td></tr>
 <tr><td>Right place</td><td>${saved-M.wrongZone} of ${saved} (heavy bleeding to the A&E, the rest to the tent)</td></tr>
 <tr><td>Conditions treated</td><td>${tr} of ${total}</td></tr><tr><td>Misdiagnoses</td><td>${M.mis}</td></tr>
 <tr><td>Time</td><td>${Math.floor(S.time/60)}:${String(Math.floor(S.time%60)).padStart(2,"0")}</td></tr></table>
 <h3>Traits (PARTS)</h3><table class="deb">${T.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("")}</table>
 <h3>Personality</h3><table class="deb">${PT.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("")}</table>
 <h3>Rewards in the sheet</h3><p>Kareem joins as a known NPC (Trader), and the Catkoi Fountain trophy.</p>
 <div class="row" style="margin-top:10px"><button class="pb main" id="again" type="button">Play again</button></div>`;
 el.classList.add("show");$("again").onclick=()=>{el.classList.remove("show");restart()};
}
function restart(){S=newState();S.started=true;for(const p of ["menu","mg","end"])$(p).classList.remove("show");lastObj="";cam={x:S.P.x,y:S.P.y};intro()}
