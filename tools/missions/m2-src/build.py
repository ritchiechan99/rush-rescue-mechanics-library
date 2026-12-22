import sys,os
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
s=cut(s,'function drawDroid(','// ------------------------------------------------------------------ end',R('droid.js'))
s=cut(s,'// ------------------------------------------------------------------ end','// ------------------------------------------------------------------ loop',R('end.js'))
s=rep(s,'function inHazard(v){if(inR(v.x,v.y,FLOODA3))return"water";if(areaAt(v.x,v.y)===5&&S.water>.15)return"water";for(const f of S.fires)if(f.on&&Math.hypot(f.x-v.x,f.y-v.y)<40)return"fire";return null}',
 'function inHazard(v){if(v.water||inWater(v.x,v.y))return"water";return null}')
s=rep(s,'${v.name} is in the ${hz==="water"?"water":"fire"}. Move them out of it before treating (close this, then Carry).','${v.name} is in the river. Get them out of the water before treating (close this, then Carry them to the bank).')
s=rep(s,'Carry ${v.name} to a triage zone or the ambulance (C).','Carry ${v.name} to the ambulance (C).')
s=rep(s,'const WHO={red:{n:"Red",c:"#E2513C",img:"red"},cam:{n:"Cam",c:"#3FA796",img:"cam"},heath:{n:"Heath",c:"#7A6A58",l:"H"},resp:{n:"First responder",c:"#C9A227",l:"F"},vic:{n:"Victim",c:"#4FB286",l:"V"}};',
 'const WHO={red:{n:"Red",c:"#E2513C",img:"red"},cam:{n:"Cam",c:"#3FA796",img:"cam"},crab:{n:"Crab",c:"#EE8A2B",img:"crab"},vic:{n:"Victim",c:"#4FB286",l:"V"}};')
s=rep(s,'for(const k of["red","cam"])','for(const k of["red","cam","crab"])')
s=rep(s,'if(k==="1")swap("red");if(k==="2")swap("cam");','if(k==="1")swap("red");if(k==="2")swap("cam");if(k==="3")swap("crab");')
s=rep(s,'function solidAt(x,y,r){for(const o of S.obs)if(!o.gone&&circRect(x,y,r,o))return o;return null}','function solidAt(x,y,r){for(const o of S.obs)if(!o.gone&&!(o.held&&o.push!=="heavy")&&circRect(x,y,r,o))return o;return null}')
s=rep(s,' for(const b of S.obs)if(b!==o&&!b.gone&&rectsHit(r,b))return false;',' for(const b of S.obs)if(b!==o&&!b.gone&&!(b.held&&b.push!=="heavy")&&rectsHit(r,b))return false;')
s=rep(s,'<button type="button" data-d="cam" style="--c:#6FD3C2" aria-pressed="false" hidden>','<button type="button" data-d="cam" style="--c:#6FD3C2" aria-pressed="false">')
s=rep(s,'<span>Cam</span><i><b id="pb-cam"></b></i></button>','<span>Cam</span><i><b id="pb-cam"></b></i></button>\n  <button type="button" id="pcrab" data-d="crab" style="--c:#FFB066" aria-pressed="false" hidden><kbd>3</kbd><span class="dot"><img src="head-crab.png" alt=""></span><span>Crab</span><i><b id="pb-crab"></b></i></button>')
s=rep(s,'window.__tut=','window.__m2=')
s=rep(s,',set:(x,y)=>{S.P.x=x;S.P.y=y}',',set:(x,y)=>{S.P.x=x;S.P.y=y},context,startTilt,letGo')
s=rep(s,'<title>Rush Rescue · Tutorial prototype</title>','<title>Rush Rescue · M3 prototype</title>')
s=rep(s,'aria-label="The tutorial mission, seen from above"','aria-label="Mission 3, the river crossing, seen from above"')
s=rep(s,'title="Put the movable objects in this room back where they started"','title="Put the movable objects back where they started"')
s=rep(s,'x.fillText("Tutorial: the first good round revives. The campaign draws from a marble bag.",210,272)','x.fillText("Stand-in: the first good round revives. The campaign draws from a marble bag.",210,272)')
i=s.index('<div class="panel show" id="start">');j=s.index('<div class="panel" id="end"></div>')
s=s[:i]+R('panels.html')+'\n'+s[j:]
# Bundle the existing portrait images for offline play.
from pathlib import Path
import base64,json
heads={k:"data:image/png;base64,"+base64.b64encode((Path(ROOT)/("head-"+k+".png")).read_bytes()).decode("ascii") for k in ["red","cam","crab"]}
for k,value in heads.items(): s=s.replace("head-"+k+".png",value)
s=s.replace("const IMG={};","const HEADS="+json.dumps(heads)+",IMG={};").replace('"head-"+k+".png"',"HEADS[k]")
for expr in ["w.img","k"]: s=s.replace("head-$"+"{"+expr+"}.png","$"+"{HEADS["+expr+"]}")
open(os.path.join(ROOT,'m2.html'),'w',encoding='utf-8').write(s)
print("ok",len(s))
