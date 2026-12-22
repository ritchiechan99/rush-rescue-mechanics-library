import sys,re,os
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','..')
src=open(os.path.join(ROOT,'tutorial.html'),encoding='utf-8').read()
R=lambda f:open(os.path.join(os.path.dirname(os.path.abspath(__file__)),f),encoding='utf-8').read()
def cut(s,a,b,new):
    i=s.index(a);j=s.index(b,i)
    return s[:i]+new+s[j:]
def rep(s,a,b,n=1):
    if s.count(a)!=n: sys.exit("count %d: %s"%(s.count(a),a[:80]))
    return s.replace(a,b)
s=src
s=cut(s,'// ------------------------------------------------------------------ world','// ------------------------------------------------------------------ geometry',R('world.js'))
s=cut(s,'// ------------------------------------------------------------------ story','// ------------------------------------------------------------------ survivor menu',R('story.js'))
s=cut(s,'// ------------------------------------------------------------------ simulation','// ------------------------------------------------------------------ rendering',R('sim.js'))
s=cut(s,'// ------------------------------------------------------------------ rendering','function drawVictim(',R('draw.js'))
s=cut(s,'// ------------------------------------------------------------------ end','// ------------------------------------------------------------------ loop',R('end.js'))
s=rep(s,'function inHazard(v){if(inR(v.x,v.y,FLOODA3))return"water";if(areaAt(v.x,v.y)===5&&S.water>.15)return"water";for(const f of S.fires)if(f.on&&Math.hypot(f.x-v.x,f.y-v.y)<40)return"fire";return null}',
 'function inHazard(v){if(inEll(v.x,v.y,POND))return"water";if(S.crowdState!=="queue"&&S.crowd.some(n=>Math.hypot(n.x-v.x,n.y-v.y)<40))return"crowd";return null}')
s=rep(s,'${v.name} is in the ${hz==="water"?"water":"fire"}. Move them out of it before treating (close this, then Carry).','${v.name} is ${hz==="water"?"in the water":"in the middle of the moving crowd"}. Move them out of it before treating (close this, then Carry).')
s=rep(s,'Carry ${v.name} to a triage zone or the ambulance (C).','Carry ${v.name} (C): heavy bleeding to the A&E, everyone else to the triage tent.')
s=rep(s,'function drawMenu(){\n const m=S.menu;if(!m)return;','function drawMenu(){\n const m=S.menu;if(!m)return;if(m.talk){drawTalk();return}')
s=rep(s,'resp:{n:"First responder",c:"#C9A227",l:"F"}','nurse:{n:"Nurse",c:"#3FA796",l:"N"},thirsty:{n:"Thirsty patient",c:"#C9A227",l:"T"}')
s=rep(s,"const tm=$(\"timer\");if(S.F.rush&&!S.over){tm.style.display=\"block\";tm.textContent=S.F.timeUp?\"Time’s up\":\"⏱ \"+Math.ceil(S.F.rushT)+\"s\"}else tm.style.display=\"none\";",
 "const tm=$(\"timer\");if(S.started&&!S.over){const r=C.clock-S.clock;tm.style.display=\"block\";tm.style.background=\"#22302B\";tm.textContent=r>0?\"⏱ \"+Math.floor(r/60)+\":\"+String(Math.floor(r%60)).padStart(2,\"0\"):\"Overtime\"}else tm.style.display=\"none\";")
s=rep(s,'const h=Math.floor(S.heat);if(h)st.push(`<span class="chip hot">Overheat ×${h}</span>`);','if(S.P.stun>0)st.push(`<span class="chip hot">Stunned</span>`);if(S.P.cup)st.push(`<span class="chip">Cup of water</span>`);')
s=rep(s,'$("bX").hidden=!S.P.ext;','$("bX").hidden=!S.P.cup;')
s=rep(s,'window.__tut=','window.__m1=')
s=rep(s,',set:(x,y)=>{S.P.x=x;S.P.y=y}',',set:(x,y)=>{S.P.x=x;S.P.y=y},escape,nuisanceEnter,context')
s=rep(s,'<button type="button" data-d="cam" style="--c:#6FD3C2" aria-pressed="false" hidden>','<button type="button" data-d="cam" style="--c:#6FD3C2" aria-pressed="false">')
s=rep(s,'<title>Rush Rescue · Tutorial prototype</title>','<title>Rush Rescue · M2 prototype</title>')
s=rep(s,'aria-label="The tutorial mission, seen from above"','aria-label="Mission 2, the A&amp;E compound, seen from above"')
s=rep(s,'title="Put the movable objects in this room back where they started"','title="Put the movable objects back where they started"')
s=rep(s,'x.fillText("Tutorial: the first good round revives. The campaign draws from a marble bag.",210,272)','x.fillText("Stand-in: the first good round revives. The campaign draws from a marble bag.",210,272)')
# start + help panels
i=s.index('<div class="panel show" id="start">');j=s.index('<div class="panel" id="end"></div>')
s=s[:i]+open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'panels.html'),encoding='utf-8').read()+s[j:]
# Bundle the existing portrait images for offline play.
from pathlib import Path
import base64,json
heads={k:"data:image/png;base64,"+base64.b64encode((Path(ROOT)/("head-"+k+".png")).read_bytes()).decode("ascii") for k in ["red","cam"]}
for k,value in heads.items(): s=s.replace("head-"+k+".png",value)
s=s.replace("const IMG={};","const HEADS="+json.dumps(heads)+",IMG={};").replace('"head-"+k+".png"',"HEADS[k]")
for expr in ["w.img","k"]: s=s.replace("head-$"+"{"+expr+"}.png","$"+"{HEADS["+expr+"]}")
open(os.path.join(ROOT,'m1.html'),'w',encoding='utf-8').write(s)
print("ok",len(s))
