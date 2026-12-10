import html,sys,json
E=html.escape
TAG={"obstacle":"Obstacle","trigger":"Trigger","tool":"Tool","hazard":"Hazard","survivor":"Survivor","npc":"NPC","droid":"Droid","door":"Door","area":"Area","decor":"Decor / Set Piece","terrain":"Terrain","info":"Info","marker":"Marker"}
ACT={"light":'<span class="yes">Carry</span><span class="yes">Push</span>',"medium":'<span class="no">Carry</span><span class="yes">Push</span>',"heavy":'<span class="no">Carry</span><span class="slow">Push, slowly</span>',"fixed":'<span class="no">Cannot be moved</span>'}
def card(t,w,acts,desc,board):
    r=f'<div><em>Type</em><div><span class="mv-tag t-{t}">{TAG[t]}</span></div></div>'
    if w:r+=f'<div><em>Weight</em><div><span class="mv-tag w-{w}">{w.capitalize()}</span></div></div>'
    a=acts if acts is not None else (ACT.get(w,"") if w else "")
    if a:r+=f'<div><em>Actions</em><div><span class="mv-acts">{a}</span></div></div>'
    h=f'<div class="mv-rows">{r}</div><p>{desc}</p>'
    if board:h+=f'<small>On the board: “{board}”</small>'
    return h
def build(cfg):
    W,H=cfg["size"];sp=[];count={}
    for s in cfg["spots"]:
        n,x,y,w,h=s["n"],*s["box"];d=cfg["kinds"][n]
        count[n]=count.get(n,0)+1
        dd=card(d["t"],d.get("w"),d.get("acts"),s.get("desc",d["desc"]),s.get("board",d.get("board")))
        sp.append(f'<button type="button" class="mv-spot" data-n="{E(n)}" data-c="{d["c"]}" data-a="" data-d="{E(dd)}" aria-label="{E(n)}" style="left:{x/W*100:.2f}%;top:{y/H*100:.2f}%;width:{w/W*100:.2f}%;height:{h/H*100:.2f}%"></button>')
    lg=[]
    for gname,names in cfg["groups"]:
        b="".join(f'<button type="button" data-n="{E(n)}"><i style="background:{cfg["kinds"][n]["c"]}"></i><span>{E(n)}</span>{"<b>%d</b>"%count[n] if count.get(n,0)>1 else ""}</button>' for n in names)
        lg.append(f'<div class="mv-group"><span class="mv-key-h">{E(gname)}</span><div class="mv-key">{b}</div></div>')
    missing=[n for n in count if not any(n in g[1] for g in cfg["groups"])]
    assert not missing,missing
    id_=cfg["id"];alt=cfg["alt"]
    return (f'<div class="mv" id="{id_}"><div class="mv-view" tabindex="0" role="group" aria-label="{alt} Zoom with plus and minus, move with the arrow keys."><div class="mv-inner"><img src="{cfg["img"]}" width="{W}" height="{H}" alt="{alt}" draggable="false">'
     +"".join(sp)+'</div><div class="mv-ui mv-tools"><div class="mv-zoom" role="group" aria-label="Zoom"><button type="button" data-z="out" aria-label="Zoom out">−</button><output class="mv-pct" aria-live="off">100%</output><button type="button" data-z="in" aria-label="Zoom in">+</button><button type="button" data-z="fit">Fit</button></div><label class="mv-all"><input type="checkbox"> Outline all</label></div>'
     f'<button type="button" class="mv-ui mv-open" aria-expanded="true" aria-controls="{id_}-legend">Legend</button><div class="mv-ui mv-legend" id="{id_}-legend"><div class="mv-legend-top"><h4>What is on this map</h4><button type="button" class="mv-clear" hidden>Clear</button></div><p class="mv-how">Hover over or tap anything on the map to see what it is. Pick a name here to light it up.</p>'
     +"".join(lg)+f'<p class="mv-note">{cfg["note"]}</p></div><div class="mv-ui mv-about" role="status" hidden></div><div class="mv-ui mv-hint">Click a thing to zoom to it · scroll or pinch to zoom · drag to move</div><div class="mv-tip" role="status" hidden></div></div></div>')
if __name__=="__main__":
    cfg=json.load(open(sys.argv[1]));print(build(cfg))
