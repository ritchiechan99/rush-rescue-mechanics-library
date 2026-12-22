function action(){
 const post=S.posts.find(a=>near(a,73));
 if(post||S.anchor)return {e:S.anchor?"Release":"Anchor",go(){if(S.anchor)S.anchor=null;else{S.anchor=post;S.tethers++;toast("Tethered · no drift within 170 units.")}}};
 const n=S.helpers.find(q=>!q.job&&near(q,79));
 if(n&&!S.P.carry)return {e:"Command",go(){
 const v=S.vic.filter(v=>!v.extracted&&!v.escort&&ready(v)&&v.y>=634).sort((a,b)=>dist(a,n)-dist(b,n))[0];
 if(!v)return toast("First set down and treat a rower on the promenade.");
 n.job=v;v.escort=n;S.sent++;toast("A helper is bringing "+v.name+" to triage.")
 }}
}
function hint(){if(inWater(S.P.x,S.P.y))return "C picks up a rower. Return via the central slope.";
 if(S.vic.some(v=>!v.extracted&&v.y>617&&!v.escort))return "Treat on shore. Use E by a helper for transport.";
 return "Central slope ↑ · Crab resists the current."}
const stateText=()=>S.anchor?"Anchored":inWater(S.P.x,S.P.y)?S.d==="crab"?"Current resisted":"Drifting east":"";
const levelDone=()=>true,closing=()=>"All four rowers are safe on the promenade.";
const summary=()=>[["Helpers dispatched",S.sent],["Times anchored",S.tethers],["First rescue",S.first||"—"]];
