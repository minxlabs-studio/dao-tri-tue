#!/bin/sh
# Chép đúng những file mà người chơi cần vào .web/ để đưa lên Cloudflare. Game mới trong game/ được chép tự động, trừ thư mục src/.
set -e
cd "$(dirname "$0")/.."
rm -rf .web
mkdir -p .web/game
cp index.html sw.js manifest.webmanifest chuyen-nha.js icon-*.png .web/
cp -R assets f6 .web/
for g in game/*/; do
  [ -f "$g/index.html" ] || continue
  mkdir -p ".web/$g"
  cp "$g/index.html" ".web/$g"
  for d in "$g"*/; do
    case "$d" in */src/) ;; *) [ -d "$d" ] && cp -R "${d%/}" ".web/$g" ;; esac
  done
done
