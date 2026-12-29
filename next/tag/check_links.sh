#!/bin/bash
# App Storeに登録されている自分のサイトのURLを、全アプリ分しらべる（読むだけ）
cd "$(dirname "$0")/../.." || exit 1
python3 - <<'PY'
import re,json,subprocess,os,html,time
from urllib.parse import urlparse
def curl(u,*a): return subprocess.run(['curl','-sL','-m','30','-A','Mozilla/5.0 (Macintosh)',*a,u],capture_output=True,text=True,errors='replace').stdout
apps=json.loads(re.search(r'window\.TAG_APPS=(.*?);\s*$',open('next/tag/apps.js').read(),re.S).group(1))
seen={}; res={'OK':0,'PUSH待ち':0,'404':0,'未確認':0}
for a in apps:
    cc='jp' if a[0]=='6758993822' else 'us'
    page=curl(f'https://apps.apple.com/{cc}/app/id{a[0]}').replace('\\/','/').replace('\\u002F','/')
    urls=sorted(set(html.unescape(u).split('?')[0].split('#')[0] for u in re.findall(r'https?://tsukigashizumu-cmd\.github\.io[^"\'\\<>\s]*',page)))
    if not urls: print('未確認 ',a[2],'（ストアのページを読めませんでした）'); res['未確認']+=1; continue
    for u in urls:
        if u not in seen:
            code=curl(u,'-o','/dev/null','-w','%{http_code}'); p=urlparse(u).path.strip('/')
            local=os.path.isfile(p) or os.path.isfile(os.path.join(p,'index.html'))
            seen[u]='OK' if code=='200' else 'PUSH待ち' if local else '404'
        res[seen[u]]+=1
        if seen[u]!='OK': print(seen[u].ljust(6),a[2],u)
    time.sleep(.6)
print('\n結果:',' / '.join(f'{k} {v}' for k,v in res.items()))
PY
