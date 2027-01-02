#!/usr/bin/env python3
"""Ghép các file trong thư mục này thành ../index.html. Chạy: python3 game/bay-tran/src/ghep.py"""
import os
G = os.path.dirname(os.path.abspath(__file__))
doc = lambda f: open(os.path.join(G, f), encoding='utf8').read()
h = doc('khung.html')
for k, f in (('LUAT', 'luat.js'), ('HINHCU', 'hinh-cu.js'), ('HINH', 'hinh.js'), ('DIADO', 'dia-do.js'), ('GAME', 'game.js'), ('DAU', 'dau.js'), ('HOSO', 'hoso.js'), ('BANDO', 'bando.js')):
    h = h.replace(f'//{k}//', doc(f))
open(os.path.join(G, '..', 'index.html'), 'w', encoding='utf8').write(h)
