import re, html as H
exec(open('tools/sheet-sync/camp.py').read()); exec(open('tools/sheet-sync/traps.py').read())
e=lambda s:H.escape(s,quote=False)
OL=re.compile(r'^\d+\.\s+')
def cell(t):
    t=t.strip()
    if not t: return ''
    out=[];cur=None;para=[]
    def flush_para():
        nonlocal para
        if para: out.append(('p','<br>'.join(e(x) for x in para))); para=[]
    def close():
        nonlocal cur
        if cur: out.append(cur); cur=None
    for ln in t.split('\n'):
        s=ln.strip()
        if not s:
            flush_para(); close(); continue
        if s.startswith('- ') or s=='-':
            flush_para()
            if not cur or cur[0]!='ul': close(); cur=['ul',[]]
            cur[1].append(e(s[2:].strip()))
        elif OL.match(s):
            flush_para()
            if not cur or cur[0]!='ol': close(); cur=['ol',[]]
            cur[1].append(e(OL.sub('',s)))
        elif s.startswith('(') and cur and cur[0]=='ul' and ln.startswith(' '):
            cur[1][-1]+=' '+e(s)
        else:
            close(); para.append(s)
    flush_para(); close()
    if len(out)==1 and out[0][0]=='p': return out[0][1]
    r=''
    for b in out:
        if b[0]=='p': r+='<p class="cellp">%s</p>'%b[1]
        else: r+='<%s>%s</%s>'%(b[0],''.join('<li>%s</li>'%x for x in b[1]),b[0])
    return r
def note(n): return ' <span class="cellnote">Sheet note: %s.</span>'%e(n[0].lower()+n[1:].rstrip('.'))
SECT=[('overview','Mission overview'),('status','Status'),('learning','Learning'),('mission','Mission'),('environment','Environment'),('ui','Ui'),('map','Map'),('rewards','Rewards'),('cutscenes','Cutscenes')]
TH='<thead><tr><th scope="col">Group</th><th scope="col">Field</th><th scope="col">In the sheet</th></tr></thead>'
IND='          '
def sheet_html(i):
    out=[];empty=[]
    for key,title in SECT:
        rows=[r for r in R if r[0]==key]
        groups=[]
        for r in rows:
            v=r[3][i]
            if not v.strip():
                continue
            if groups and groups[-1][0]==r[1]: groups[-1][1].append(r)
            else: groups.append((r[1],[r]))
        # empties
        seen=set()
        for r in rows:
            if r[3][i].strip(): continue
            if key=='cutscenes':
                sib=[x for x in rows if x[1]==r[1]]
                if all(not x[3][i].strip() for x in sib):
                    if r[1] not in seen: empty.append(r[1]); seen.add(r[1])
                    continue
            empty.append('%s: %s'%(r[1],r[2]) if r[2] else r[1])
        if not groups: continue
        body=''
        for g,rs in groups:
            for k,r in enumerate(rs):
                body+='<tr>'
                if k==0: body+='<th scope="rowgroup" class="grp" rowspan="%d">%s</th>'%(len(rs),e(g))
                body+='<th scope="row">%s</th><td>%s%s</td></tr>'%(e(r[2]),cell(r[3][i]),note(r[4]) if r[4] else '')
        out.append(IND+'<h3 class="dsub">%s</h3>'%title)
        out.append(IND+'<div class="tw"><table class="sheet">%s<tbody>%s</tbody></table></div>'%(TH,body))
    if any(r[3][i].strip() for r in R if r[0]=='rewards'):
        out.append(IND+'<h3 class="dsub">Sheet notes on rewards</h3>')
        out.append(IND+'<div class="tw"><table class="camp def"><thead><tr><th scope="col">Row</th><th scope="col">Note in the sheet</th></tr></thead><tbody>%s</tbody></table></div>'%''.join('<tr><th scope="row">%s</th><td>%s</td></tr>'%(e(a),cell(b)) for a,b in REWARD_NOTES))
    if empty: out.append(IND+'<p class="tbd">Empty in the sheet for this level: %s.</p>'%e(', '.join(empty)))
    return out
def traps_html(m):
    ts=T.get(m,[])
    out=[IND+'<h3 class="dsub">Traps for this mission</h3><p>The sheet’s Mission Specific Traps tab lists %d traps under “Mission %d”.</p>'%(len(ts),m)]
    for (n,act,typ,spec,best,when,desc,obs,rows) in ts:
        out.append(IND+'<h4 class="dsub">%d. %s</h4>'%(n,e(spec)))
        f=[('ID','Mission %d, trap %d'%(m,n)),('Activation',act),('Trap type',typ),('Specific trap',spec),('Best droid',best),('When / where',when),('Description',desc),('Obstacles',obs)]
        out.append(IND+'<div class="tw"><table class="camp def"><thead><tr><th scope="col">Column</th><th scope="col">In the Mission Specific Traps tab</th></tr></thead><tbody>%s</tbody></table></div>'%''.join('<tr><th scope="row">%s</th><td>%s</td></tr>'%(a,cell(b)) for a,b in f))
        out.append(IND+'<div class="tw"><table class="wide"><thead><tr><th scope="col">Learning objectives</th><th scope="col">Measurable traits</th><th scope="col">Solutions</th></tr></thead><tbody>%s</tbody></table></div>'%''.join('<tr><th scope="row">%s</th><td>%s</td><td>%s</td></tr>'%(cell(a),e(b),cell(c)) for a,b,c in rows))
    return out
def col(i,field): return [r for r in R if r[2]==field][0][3][i]
def grp(i,sec,g): return [r for r in R if r[0]==sec and r[1]==g][0][3][i]
