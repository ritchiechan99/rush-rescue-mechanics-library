function action(){if(!S.lit&&near(S.control,77))return {e:"Stop game",go(){S.lit=true;toast("Game stopped. Lights restored and lasers off.")}}}
const levelDone=()=>true,stateText=()=>S.lit?"Arena lit":active("cam")?"Scanning":"Low visibility";
function hint(){return S.lit?"Find three players. Return southwest.":"Switch in northeast booth · triage southwest."}
const summary=()=>[["Switch used",S.lit?"Yes":"No"],["Malfunction",S.fault?"Triggered":"Avoided"],["Laser hits",S.M.hits]];
const closing=()=>"All three stand-in players reached the lobby."
