// ------------------------------------------------------------------ end
function showEnd(){
 const M=S.M,saved=S.vic.filter(v=>v.extracted).length,total=S.vic.reduce((a,v)=>a+v.conds.length,0),tr=S.vic.reduce((a,v)=>a+(v.extracted?v.treated.length:0),0);
 const tick=(b,why)=>`<span class="tk ${b?"y":"n"}">${b?"✓":"✗"}</span> ${why}`;
 const tb=M.tagsBeforeBridge||0;
 const T=[
  ["Purposeful",tick(M.leftClear||M.cableDrop||M.pulled>0,`${M.leftClear?"Pulled a chest off the left path with Crab.":"Did not pull the left path clear."} ${M.cableDrop?"The cable is off the bridge.":""} Crab gripped things ${M.pulled} time${M.pulled===1?"":"s"}.`)],
  ["Alert",tick(M.minHp>=40&&M.maxWl<3&&M.falls<=1,`Lowest droid health ${Math.max(0,Math.round(M.minHp))}, fell or jumped into the river ${M.falls} time${M.falls===1?"":"s"}, hit by debris ${M.debrisHits}, most waterlogged stacks ${Math.ceil(M.maxWl)}. ${M.vicFalls} victim${M.vicFalls===1?"":"s"} slid off the bridge.`)],
  ["Resourceful",tick(M.buoy,M.buoy?"Used the life buoy on a victim in the river.":"Did not use the life buoy.")],
  ["Thorough",tick(tb>=3,`Tagged ${tb} hazards and boundaries before going up the bridge, ${M.tags} things in all.`)],
  ["Savvy",tick(M.crabWater>M.waterT,`${Math.round(M.waterT)}s in the river as Red or Cam, ${Math.round(M.crabWater)}s as Crab.${M.anchored?" Crab gripped the deck to stop sliding.":""}`)]];
 const PT=[["Brave vs Cautious",tb>=3||M.evacBeforeTilt>=2?"Cautious: scouted first or evacuated before the tilt":"Brave: went straight up the bridge"],
  ["Kind vs Pragmatic",M.shortcut||M.pushedBar?`Pragmatic: ${M.shortcut?"took the shortcut through the railing with a victim":"pushed the barricades to move the crowd"}`:M.calmed?"Kind: calmed the crowd":"No lean yet"],
  ["Rescue style",M.caughtInRiver?"Caught victims in the river (Pragmatic)":"Got victims off the bridge before they fell (Cautious)"]];
 const el=$("end");
 el.innerHTML=`<h2>Mission complete · Reroute Path</h2><p class="small">Lo-fi debrief. How each trait is judged here is a stand-in.</p>
 <table class="deb"><tr><td>Victims saved</td><td>${saved} of 3</td></tr>
 <tr><td>Conditions treated</td><td>${tr} of ${total}</td></tr><tr><td>Misdiagnoses</td><td>${M.mis}</td></tr>
 <tr><td>Victims hurt in a fall</td><td>${M.vicHurt}</td></tr>
 <tr><td>Time</td><td>${Math.floor(S.time/60)}:${String(Math.floor(S.time%60)).padStart(2,"0")}</td></tr></table>
 <h3>Traits (PARTS)</h3><table class="deb">${T.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("")}</table>
 <h3>Personality</h3><table class="deb">${PT.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("")}</table>
 <h3>Rewards in the sheet</h3><p>None listed for M2 yet.</p>
 <div class="row" style="margin-top:10px"><button class="pb main" id="again" type="button">Play again</button></div>`;
 el.classList.add("show");$("again").onclick=()=>{el.classList.remove("show");restart()};
}
function restart(){S=newState();S.started=true;$("pcrab").hidden=true;for(const p of ["menu","mg","end"])$(p).classList.remove("show");lastObj="";cam={x:S.P.x,y:S.P.y};intro()}
