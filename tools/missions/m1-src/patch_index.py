import sys
lv,title,img,w,h,node,play,alt,playtxt=sys.argv[1:10]
s=open('index.html').read()
head=f'<section class="lvpanel" data-lv="{lv}"><header class="lvhead"><h2>'
i=s.find(head); assert i>0
j=s.find('<p class="lvchips">',i)
if 'Playable lo-fi' not in s[j:j+200]:
    s=s[:j]+'<p class="lvchips"><span class="lvchip">Playable lo-fi</span>'+s[j+len('<p class="lvchips">'):]
k=s.find(f'</header><div class="lvpane on" data-t="sheet">',i); assert k>0
figma=f'https://www.figma.com/design/VxnDDZ0JOWff7Z7uleDt3O/Innovspur-UIUX-Flow?node-id={node}'
ins=('</header><div class="lvtabs" role="tablist" aria-label="Sections of this level"><button type="button" role="tab" data-t="map" aria-selected="true">Map</button><button type="button" role="tab" data-t="sheet" aria-selected="false">Sheet</button><button type="button" role="tab" data-t="play" aria-selected="false">Play</button></div>'
 f'<div class="lvpane" data-t="play"><div class="tutplay">\n{playtxt}\n'
 f'<p class="tutlinks"><a class="tutgo" href="{play}" target="_blank" rel="noopener">Open full screen</a> <span>Controls: the shared droid controls, the same as the Tutorial. Move stick bottom left; ability (F) in the large button; Interact (E, hold next to a victim) and Carry (C) beside it; the party on the right (1, 2).</span></p>\n'
 f'<div class="tutframe"><iframe src="{play}" title="Playable {title} prototype" loading="lazy" allow="fullscreen"></iframe></div>\n'
 '<p class="tbd">A flat sketch to try the flow, not the game’s look or physics. Speeds, timings, damage and which victim has which condition are stand-ins. The Help button in the prototype lists what each part of the map does.</p>\n</div></div>'
 f'<div class="lvpane on" data-t="map"><figure style="margin:0"><a href="{img}" target="_blank" rel="noopener"><img src="{img}" width="{w}" height="{h}" alt="{alt}" style="width:100%;height:auto;border:2px solid var(--ink);border-radius:14px" loading="lazy"></a>'
 f'<figcaption style="font-size:13px;margin-top:6px">The level design board as it is in Figma on 10 Dec 2026, shown as drawn (angled). <a href="{figma}" target="_blank" rel="noopener">Open it in Figma</a> to zoom in further.</figcaption></figure></div>'
 '<div class="lvpane" data-t="sheet">')
s=s[:k]+ins+s[k+len('</header><div class="lvpane on" data-t="sheet">'):]
s=s.replace(f'<button type="button" class="lvb" data-lv="{lv}">',f'<button type="button" class="lvb has" data-lv="{lv}">')
open('index.html','w').write(s)
print('ok')
