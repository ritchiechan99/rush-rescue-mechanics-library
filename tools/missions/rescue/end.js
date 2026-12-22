function finish(success,reason=""){
 if(S.over)return;S.over=true;resetInput();
 let rows=[["Survivors rescued",S.vic.filter(v=>v.extracted).length+" / "+S.vic.length],["Misdiagnoses",S.M.mis],["Hazard hits",S.M.hits],...summary(),["Time",Math.floor(S.time/60)+":"+String(Math.floor(S.time%60)).padStart(2,"0")]];
 let el=$("end");el.innerHTML='<p class="eyebrow">'+MAP.name+'</p><h2>'+(success?"Mission complete":"Mission failed")+'</h2><p>'+(reason||closing())+'</p><table class="deb">'+rows.map(([a,b])=>"<tr><td>"+a+"</td><td>"+b+"</td></tr>").join("")+'</table><div class="row"><button class="pb main" id="again">Play again</button></div>';
 el.classList.add("show");$("again").onclick=restart
}
function restart(){
 resetInput();S=newState();S.started=true;for(let id of ["menu","mg","end","start","help","dlg","toast"])$(id).classList.remove("show");cv.focus();intro()
}
