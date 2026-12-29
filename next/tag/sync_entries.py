#!/usr/bin/env python3
"""next/index.html を、アプリから開く入口 next/<Apple ID>/index.html へ写す。
AppDock の AppDockLPShortRoutes.folderHTML と同じ形・同じ検査値で書くので、AppDockはこれを自分の作った物として扱える。
手で直された入口（検査値が合わない物）には触れない。 使い方: python3 sync_entries.py [--check]"""
import re,sys
from pathlib import Path
N=Path(sys.argv[-1]) if len(sys.argv)>1 and sys.argv[-1]!='--check' else Path(__file__).absolute().parent.parent; MARK='APPDOCK_P18_FOLDER_ENTRY_V1'
def fnv(s):
    h=14695981039346656037
    for b in s.encode(): h=((h^b)*1099511628211)&0xFFFFFFFFFFFFFFFF
    return '%016x'%h
def page(i,root):
    assert root.count('<head>')==1 and '<base ' not in root and MARK not in root
    h=root.replace('<head>','<head>\n  <base href="../">'); return f'<!-- {MARK} id={i} fnv64={fnv(h)} -->\n'+h
root=(N/'index.html').read_bytes().decode(); done=same=0; skip=[]
for d in sorted(N.iterdir()):
    f=d/'index.html'
    if not re.fullmatch(r'[1-9]\d{5,19}',d.name) or not f.is_file(): continue
    old=f.read_bytes().decode(); head,_,body=old.partition('\n'); new=page(d.name,root)
    if old==new: same+=1; continue
    if head!=f'<!-- {MARK} id={d.name} fnv64={fnv(body)} -->': skip.append(d.name); continue
    if '--check' not in sys.argv:
        with open(f,'wb') as o: o.write(new.encode())
    done+=1
print(f'{"直す必要あり" if "--check" in sys.argv else "写した"} {done} / 同じ {same} / 手で直されていて触れない {skip}')
sys.exit(1 if skip or ('--check' in sys.argv and done) else 0)
