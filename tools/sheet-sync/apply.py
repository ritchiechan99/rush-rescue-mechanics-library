"""Re-render the sheet-driven parts of index.html from the snapshot files. Run from the repo root:
    python3 tools/sheet-sync/apply.py "12 Dec 2026"
Regenerates: each confirmed level's Sheet tab, the catalogues on the Levels overview,
the hazards-per-level table and the reward table on each Story-by-mission page."""
import sys, re
D = 'tools/sheet-sync/'
exec(open(D + 'render.py').read()); exec(open(D + 'assets.py').read())
READ = sys.argv[1] if len(sys.argv) > 1 else None
P = 'index.html'; s = open(P, encoding='utf-8').read()
NCOL = len(R[0][3])
NM = {0: 'Tutorial'}; NM.update({i: 'Level %d' % i for i in range(1, NCOL)})
lv = s.index('data-doc="levels"')
# 1. Sheet tab of every level in the snapshot
for i in range(NCOL):
    a = s.index('<section class="lvpanel" data-lv="m%d">' % i, lv)
    k = s.index('<div class="lvpane" data-t="sheet">', a) + len('<div class="lvpane" data-t="sheet">')
    end = s.index('\n</div></section>', k)
    s = s[:k] + '\n' + '\n'.join(sheet_html(i) + traps_html(i)) + s[end:]
# 2. Catalogues on the Levels overview
a = s.index('Traps and opportunities catalogue</h3>')
b = s.index('NPC types and what they can do</h3>', a); c = s.index('</table></div>', b) + len('</table></div>')
old = s[a:c]
bios = {nm: re.search(r'<tr><th scope="row">%s</th><td>Player Droid</td><td>(.*?)</td></tr>' % nm, old).group(1) for nm in ('Red', 'Crab', 'Bee')}
def br(t): return cell(t) if '\n- ' in '\n' + t else '<br>'.join(e(x) for x in t.split('\n'))
yn = lambda ch: 'Yes' if ch == 'O' else 'No'
n = ['Traps and opportunities catalogue</h3><p>The sheet’s Info Catalogues tab lists %d trap types. A mission’s traps are each one of these types.</p>' % len(TRAPTYPES),
 '<div class="tw"><table class="wide lvall"><thead><tr><th scope="col">Trap type</th><th scope="col">Description</th></tr></thead><tbody>%s</tbody></table></div>' % ''.join('<tr><th scope="row">%s</th><td>%s</td></tr>' % (e(t), cell(d) or '<span class="tbd">Not described yet</span>') for t, d in TRAPTYPES),
 '<h3 class="dsub">Assets catalogue</h3><p>The sheet’s Assets Catalogue tab lists %d assets with what each one is for, how heavy it is, the mission it first appears in, its priority and its status, and the Characters Catalogue tab lists %d characters.</p>' % (len(A), len(C)),
 '<div class="tw"><table class="wide lvall"><thead><tr><th scope="col">Asset</th><th scope="col">Type</th><th scope="col">Function</th><th scope="col">Properties</th><th scope="col">First appearance</th><th scope="col">Priority</th><th scope="col">Status</th><th scope="col">Variations</th><th scope="col">Notes</th></tr></thead><tbody>%s</tbody></table></div>' % ''.join(
  '<tr><th scope="row">%s</th><td>%s</td><td>%s</td><td>%s</td><td>%s</td><td>%s</td><td>%s</td><td>%s</td><td>%s</td></tr>' % (e(x[1]), e(x[0]), e(x[2]), e(x[3]), e(x[4]), e(x[5]), e(x[6]), cell(x[7]) if x[7] != '-->' else '→', br(x[8])) for x in A),
 '<div class="tw"><table class="wide lvall"><thead><tr><th scope="col">Character</th><th scope="col">Type</th><th scope="col">Biography</th></tr></thead><tbody>%s</tbody></table></div>' % ''.join(
  '<tr><th scope="row">%s</th><td>%s</td><td>%s</td></tr>' % (e(nm), e(t), bios[nm] if b_ is None else e(b_)) for nm, t, b_ in C),
 '<h3 class="dsub">NPC types and what they can do</h3><p>From the sheet’s Info Catalogues tab (Character types and NPC properties). Permanent NPCs are unique, developed characters that remember the player and show up repeatedly; they are unlocked as a reward after certain missions, then have a chance of showing up in the HQ. Mission specific NPCs only show up when needed during certain missions and are unlikely to be the same person each time.</p>',
 '<div class="tw"><table class="wide lvall"><thead><tr><th scope="col">Type</th><th scope="col">Category</th><th scope="col">What it is</th><th scope="col">NPCs in the sheet</th>%s</tr></thead><tbody>%s</tbody></table></div>' % (''.join('<th scope="col">%s</th>' % e(p) for p in PROPS), ''.join(
  '<tr><th scope="row">%s</th><td>%s</td><td>%s</td><td>%s</td>%s</tr>' % (e(t), e(cat), cell(d), e(l), ''.join('<td>%s</td>' % yn(ch) for ch in f)) for cat, t, d, l, f in NPCTYPES))]
s = s[:a] + ''.join(n) + s[c:]
# 3. Hazards per level
a = s.index('<tr><th scope="row"><a href="#level-m0">Tutorial · Systems Start</a></th><td>Fire, Flood')
c = s.index('</tbody>', a)
s = s[:a] + ''.join('<tr><th scope="row"><a href="#level-m%d">%s · %s</a></th><td>%s</td><td>%s</td><td>%s</td><td>%s</td></tr>' % (i, NM[i], e(col(i, 'Name')), e(col(i, 'Hazards')), e(col(i, 'Events')), e(col(i, 'Trigger-based')), e(col(i, 'Time-based'))) for i in range(NCOL)) + s[c:]
# 4. Rewards on each Story-by-mission page
NT = '<span class="tbd">Not written yet</span>'
ls = s.index('data-doc="lore-missions"')
for i in range(NCOL):
    a = s.index('<section class="lvpanel" data-lv="m%d">' % i, ls)
    h = s.index('What it adds to the HQ and the player index</h3>', a)
    t0 = s.index('<tbody>', h) + 7; t1 = s.index('</tbody>', t0)
    rows = (('Character unlocked', 'NPCs'), ('Trophy', 'Trophies'), ('Boon', 'Boons'), ('Unlocks', 'Unlocks'))
    s = s[:t0] + ''.join('<tr><th scope="row">%s</th><td>%s</td></tr>' % (x, e(grp(i, 'rewards', y)) or NT) for x, y in rows) + s[t1:]
if READ:
    s = re.sub(r'Mission sheet read on \d+ \w+ 2026', 'Mission sheet read on ' + READ, s)
open(P, 'w', encoding='utf-8').write(s)
for tag in ('section', 'div', 'table'):
    o = len(re.findall(r'<%s[\s>]' % tag, s)); cl = s.count('</%s>' % tag)
    print(tag, o, cl, 'OK' if o == cl else 'MISMATCH')
