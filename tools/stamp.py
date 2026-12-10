"""Run from the repo root before every commit to main.
Sets the 'Updated …' line under the site title to now (Singapore time) and refreshes version.json."""
import re, json, hashlib, datetime
now = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=8)))
label = 'Updated %d %s, %d:%02d %s SGT' % (now.day, now.strftime('%b'), (now.hour % 12) or 12, now.minute, 'AM' if now.hour < 12 else 'PM')
s = open('index.html', encoding='utf-8').read()
tag = '<small class="siteupd" title="When this page was last updated">%s</small>' % label
if 'class="siteupd"' in s:
    s = re.sub(r'<small class="siteupd"[^>]*>.*?</small>', tag, s, count=1)
else:
    s = s.replace('<span>Mechanics library</span></div>', '<span>Mechanics library</span>' + tag + '</div>', 1)
    s = s.replace('.brand span{font-size:11px;letter-spacing:.06em}', '.brand span{font-size:11px;letter-spacing:.06em}\n.brand small.siteupd{display:block;margin-top:4px;font-size:10.5px;font-weight:600;color:var(--muted);letter-spacing:0;text-transform:none}', 1)
open('index.html', 'w', encoding='utf-8').write(s)
stamp = hashlib.sha1(s.encode('utf-8')).hexdigest()[:12]
json.dump({'stamp': stamp, 'updated': now.isoformat(timespec='minutes')}, open('version.json', 'w'))
print(label, stamp)
