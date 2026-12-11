function drawDroid(){
 const P=S.P,k=S.d,c=WHO[k].c;
 g.fillStyle="rgba(0,0,0,.18)";g.beginPath();g.ellipse(P.x,P.y+12,15,6,0,0,7);g.fill();
 if(P.carry){g.fillStyle="#4FB286";g.beginPath();g.ellipse(P.x,P.y-14,16,9,0,0,7);g.fill()}
 g.fillStyle=c;g.beginPath();g.arc(P.x,P.y,C.R,0,7);g.fill();g.strokeStyle="#22302B";g.lineWidth=2.5;g.stroke();
 const im=IMG[k];if(im.complete&&im.naturalWidth){g.save();g.beginPath();g.arc(P.x,P.y,C.R-2,0,7);g.clip();g.drawImage(im,P.x-C.R,P.y-C.R,C.R*2,C.R*2);g.restore()}else{g.fillStyle="#fff";g.font="900 13px system-ui";g.textAlign="center";g.fillText(WHO[k].n[0],P.x,P.y+5)}
 g.strokeStyle="#22302B";g.lineWidth=3;g.beginPath();g.moveTo(P.x+P.face.x*(C.R+2),P.y+P.face.y*(C.R+2));g.lineTo(P.x+P.face.x*(C.R+9),P.y+P.face.y*(C.R+9));g.stroke();
}
// ------------------------------------------------------------------ HUD
let lastObj="";
const HC={red:"#FF8A75",cam:"#6FD3C2",crab:"#FFB066"},AB={red:"Aura",cam:"Highlight",crab:"Grip"};
function hud(){
 const k=S.d,d=D(),col=HC[k];
 const av=$("wdAv");if(av.dataset.k!==k){av.dataset.k=k;av.style.background=WHO[k].c;av.innerHTML=`<img src="head-${k}.png" alt="">`;$("wdName").textContent=WHO[k].n}
 $("wdHp").style.width=Math.max(0,d.hp)+"%";$("wdHp").style.background=d.hp<35?"#D9483B":"#45C08A";$("wdHpT").textContent=Math.max(0,Math.round(d.hp));
 const st=[];const wl=Math.ceil(S.P.wl-.001);if(wl)st.push(`<span class="chip">Waterlogged ×${wl}</span>`);if(S.P.stun>0)st.push(`<span class="chip hot">Stunned</span>`);if(S.P.buoy)st.push(`<span class="chip">Life buoy</span>`);
 if(S.P.grip)st.push(`<span class="chip">${S.P.grip==="anchor"?"Gripping the deck":S.P.grip.push==="light"?"Carrying cargo":"Dragging"}</span>`);
 if(inWater(S.P.x,S.P.y))st.push(`<span class="chip">${k==="crab"?"Wading (no current)":"In the current"}</span>`);
 const sh=st.join("");if($("status").innerHTML!==sh)$("status").innerHTML=sh;
 for(const b of document.querySelectorAll("#partyCol button")){const kk=b.dataset.d;b.setAttribute("aria-pressed",kk===k?"true":"false");$("pb-"+kk).style.width=S.D[kk].ab+"%"}
 const o=objective();if(o!==lastObj){$("obj").innerHTML=o;lastObj=o}
 const tm=$("timer");if(S.started&&!S.over&&S.F.crab){tm.style.display="block";if(!S.F.tilt){const r=Math.max(0,C.tiltAt-S.clock);tm.style.background="#22302B";tm.textContent="Bridge tilts in "+Math.floor(r/60)+":"+String(Math.floor(r%60)).padStart(2,"0")}else{tm.style.background="#B3342B";tm.textContent="Bridge tilting "+Math.round(S.tilt*100)+"%"}}else tm.style.display="none";
 const hudEl=$("hud");hudEl.style.setProperty("--hud",col);
 const F=$("bF");F.style.setProperty("--bar",d.ab);F.classList.toggle("on",d.on);F.classList.toggle("lock",!!S.P.carry&&k!=="red");
 const fl=AB[k]+": "+(d.on?"on":"off");if($("bFl").textContent!==fl)$("bFl").textContent=fl;
 const c=context();const e=$("bE");$("bEl").textContent=c.e||"Interact";e.classList.toggle("lock",!c.e);
 e.style.setProperty("--hold",S.eHoldV?Math.min(100,S.eHold/C.holdCheck*100):0);
 $("bCl").textContent=c.c||"Carry";$("bC").classList.toggle("lock",!c.c);
 $("bX").hidden=!S.P.buoy;
 knobFollowKeys();
 $("veil").classList.toggle("show",!!(S.dlg.length||S.menu||S.mg||$("end").classList.contains("show")));
}
