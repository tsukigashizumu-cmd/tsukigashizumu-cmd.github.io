#!/bin/bash
# 手元で新しいトップを開く。止めるときは Ctrl+C
cd "$(dirname "$0")/../.." || exit 1
IP=$(ipconfig getifaddr en0 || ipconfig getifaddr en1)
echo "Mac    : http://localhost:8765/next/"
[ -n "$IP" ] && echo "iPhone : http://$IP:8765/next/  （同じWi-Fi）"
( sleep 1; open "http://localhost:8765/next/" ) &
python3 -m http.server 8765 >/dev/null 2>&1
