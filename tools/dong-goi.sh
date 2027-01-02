#!/bin/sh
# Chép đúng những file mà người chơi cần vào .web/ để đưa lên Cloudflare. Thêm game mới thì thêm một dòng ở cuối.
set -e
cd "$(dirname "$0")/.."
rm -rf .web
mkdir -p .web/game/bay-tran
cp index.html sw.js manifest.webmanifest chuyen-nha.js icon-*.png .web/
cp -R assets f6 .web/
cp game/bay-tran/index.html .web/game/bay-tran/
