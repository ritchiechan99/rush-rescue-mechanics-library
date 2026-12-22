function hud(){
 const k=S.d,d=D(),p=S.P,av=$("wdAv");
 if(av.dataset.k!==k){av.dataset.k=k;av.style.background=WHO[k].c;av.innerHTML='<img src="'+ART[k]+'" alt="">';$("wdName").textContent=WHO[k].n}
 $("wdHp").style.width=d.hp+"%";$("wdHp").style.background=d.hp<35?"#d9483b":"#45c08a";$("wdHpT").textContent=Math.ceil(d.hp);
 let t=p.stun>0?"Stunned":p.ext?"Extinguisher":stateText();
 if($("status").textContent!==t)$("status").innerHTML=t?'<span class="chip">'+t+'</span>':"";
 for(const b of document.querySelectorAll("#partyCol button")){const id=b.dataset.d;b.setAttribute("aria-pressed",id===k?"true":"false");$("pb-"+id).style.width=S.D[id].ab+"%";b.disabled=S.D[id].hp<=0}
 const obj=objective();if($("obj").innerHTML!==obj)$("obj").innerHTML=obj;
 const tm=$("timer");if(MAP.id==="m4b"&&S.started&&!S.over){tm.style.display="block";tm.textContent=Math.ceil(240-S.time)+"s · "+(S.lit?"Lights on":S.time>=180?"Malfunction":"Blackout")}else tm.style.display="none";
 $("hud").style.setProperty("--hud",WHO[k].c);$("bF").style.setProperty("--bar",d.ab);$("bF").classList.toggle("on",d.on);$("bF").classList.toggle("lock",!!p.carry);$("bFl").textContent=abilityText()+(k==="orb"?"":d.on?" · on":" · off");
 const a=context();$("bEl").textContent=a.e||"Interact";$("bCl").textContent=a.c||"Carry";$("bE").classList.toggle("lock",!a.e);$("bC").classList.toggle("lock",!a.c);$("bX").hidden=!p.ext;
 knobFollowKeys();$("veil").classList.toggle("show",!!(S.dlg.length||S.menu||S.mg||S.over||!S.started||helpOpen()))
}
