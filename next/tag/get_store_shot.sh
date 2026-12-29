#!/bin/bash
# App Storeに出ている自分のアプリの画面を、元の大きさで1枚取ってくる。
#   何も付けない → まだ無い日本語のVekunelの1枚を取る
#   ほかの画面   → get_store_shot.sh 言語 国 AppID 何枚目 保存名   例: get_store_shot.sh de-DE de 6821840147 2 6821840147-less.png
cd "$(dirname "$0")" || exit 1
python3 - "${1:-ja}" "${2:-jp}" "${3:-6821840147}" "${4:-2}" "${5:-6821840147-less.png}" <<'PY'
import sys,json,re,struct,subprocess,os
loc,cc,app,n,name=sys.argv[1:]; n=int(n)
def curl(u): return subprocess.run(['curl','-sL','-m','40',u],capture_output=True).stdout
try: r=json.loads(curl(f'https://itunes.apple.com/lookup?id={app}&country={cc}'))['results'][0]
except Exception: sys.exit('App Storeの情報を読めませんでした。少し待って、もう一度実行してください')
if str(r.get('artistId'))!='1817908735': sys.exit('自分のアプリではありません')
s=r.get('screenshotUrls') or []
if len(s)<n: sys.exit(f'画面が{len(s)}枚しかありません')
def size(b):
    if b[:8]==b'\x89PNG\r\n\x1a\n': return struct.unpack('>II',b[16:24])
    if b[:2]==b'\xff\xd8':
        i=2
        while i<len(b)-9:
            m=b[i+1]
            if 0xC0<=m<=0xCF and m not in(0xC4,0xC8,0xCC): h,w=struct.unpack('>HH',b[i+5:i+9]); return w,h
            i+=2+struct.unpack('>H',b[i+2:i+4])[0]
    return 0,0
best=(0,b'')
for z in('900x1956bb.png','1290x2796bb.png','900x1956bb.jpg'):
    b=curl(re.sub(r'[^/]+$',z,s[n-1])); w,h=size(b)
    if w>best[0]: best=(w,b)
    if w>=700: break
if best[0]<600: sys.exit(f'大きい画像を取れませんでした（幅{best[0]}）')
os.makedirs(f'screens/{loc}',exist_ok=True); p=f'screens/{loc}/{name}'; open(p,'wb').write(best[1])
print(f'取れました: {r["trackName"]} の{n}枚目 幅{best[0]} {len(best[1])//1024}KB → next/tag/{p}')
PY
