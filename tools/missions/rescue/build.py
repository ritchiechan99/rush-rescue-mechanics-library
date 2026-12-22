"""Run with python tools/missions/rescue/build.py [optional library root]."""
from pathlib import Path
import base64,sys,json
here=Path(__file__).resolve().parent
out=here.parents[2]
lib=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else out
def read(p): return p.read_text(encoding='utf-8')
def section(s,a,b):
    i=s.index(a)
    return s[i:s.index(b,i+len(a))]
def build(k):
    src=here.parent/(k+'-src')
    data=json.loads(read(src/'mission.json'))
    tutor=read(lib/'tutorial.html')
    mark='// '+'-'*66+' '
    def part(a,b): return section(tutor,mark+a,mark+b)
    party=['red','cam'] if k=='m1f' else ['red','cam','crab','orb']
    art={p:'data:image/png;base64,'+base64.b64encode((lib/('head-'+p+'.png')).read_bytes()).decode() for p in party}
    page=tutor[:tutor.index('<div class="panel show" id="start">')]
    page=page.replace('Tutorial prototype',data['name']).replace('The tutorial mission',data['name'])
    page=page.replace('</style>',read(here/'play.css')+'\n</style>')
    buttons=''
    for i,d in enumerate(party):
        color=['#FF8A75','#6FD3C2','#FFB066','#a8c9ff'][i]
        buttons+=f'<button type="button" data-d="{d}" style="--c:{color}" aria-pressed="{str(i==0).lower()}"><kbd>{i+1}</kbd><span class="dot"><img src="{art[d]}" alt=""></span><span>{d.title()}</span><i><b id="pb-{d}"></b></i></button>\n'
    page=page.replace(section(page,'  <button type="button" data-d="red"','</div>'),buttons)
    page=page.replace('Put the movable objects in this room back where they started','Return to the entrance without losing rescues')
    page+=read(src/'panels.html')+'\n<div class="panel" id="end"></div>\n'
    page+=section(tutor,'<script>','const IMG=')
    page+='const MAP='+json.dumps(data,ensure_ascii=False)+', ART='+json.dumps(art)+',IMG={};\nfor(const k in ART){const i=new Image();i.src=ART[k];IMG[k]=i}\n'
    def common(n):return read(here/(n+'.js'))+'\n'
    def level(n):return read(src/(n+'.js'))+'\n'
    page+=common('world')+level('world')+part('geometry','input')
    inp=part('input','messages').replace('if(k==="2")swap("cam");','if(k==="2")swap("cam");if(k==="3")swap("crab");if(k==="4")swap("orb");')
    inp=inp.replace('const k=e.key.toLowerCase();\n if(S.dlg','const k=e.key.toLowerCase();\n if(helpOpen()){if(k==="escape")closeHelp();return}\n if(S.dlg')
    inp=inp.replace('if(!S.started||S.dlg.length||S.menu||S.mg)return;','if(!playable())return;')
    page+=inp+part('messages','story').replace('const WHO={','const WHO={orb:{n:"Orb",c:"#669dd7",img:"orb"},crab:{n:"Crab",c:"#e59437",img:"crab"},').replace('head-'+'$'+'{w.img}.png','$'+'{ART[w.img]}')
    page+=common('story')+level('story')
    menu=part('survivor menu','simulation')
    menu=menu.replace(section(menu,'function inHazard(v)','function openMenu(v)'), '')
    menu=menu.replace('const COND={','const COND={burn:{n:"Burns",talk:"My arm got burned when I tried to help.",xray:"No break.",steth:"No unusual sound.",tr:"burn",face:"😣"},')
    menu=menu.replace('const ORDER=[','const ORDER=["burn",').replace('const TR={','const TR={...(["m1f","m4a"].includes(MAP.id)?{burn:"Burn care · stand-in"}:{}),')
    menu=menu.replace('Tutorial: the first good round revives. The campaign draws from a marble bag.','Prototype rule · one successful round revives.')
    menu=menu.replace('to a triage zone or the ambulance','to a green rescue zone')
    page+=menu+common('sim')+level('sim')
    page+=section(tutor,'function fire(x,y,s)','function person(')
    page+=common('draw')+level('draw')
    hud=read(lib/'tools/missions/m2-src/droid.js')
    page+=hud[:hud.index(mark+'HUD')]+'\n'+common('hud')+common('end')
    page+='addEventListener("message",ev=>{if(ev.source===parent&&ev.data?.rrTab){window.previewPaused=ev.data.rrTab!=="play";resetInput()}});\\n'.replace('\\n','\n')
    page+=section(tutor,mark+'loop','window.__tut=')+'})();\n</script>\n</body></html>\n'
    page=page.replace('px system-ui"','px Arial, sans-serif"')
    assert 'id="bStart"' in page
    (out/(k+'.html')).write_text(page,encoding='utf-8')
    print('Built',k,len(page))
if __name__=='__main__':
    for mission in ['m1f','m4a','m4b','m5']: build(mission)
