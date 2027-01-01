#!/usr/bin/env python3
"""Ghép các file trong src/ thành index.html (bản chạy trên web).

  python3 tools/ghep.py          ghép src/ thành index.html (không ghi đè nếu index.html có sửa tay)
  python3 tools/ghep.py --kiem   chỉ kiểm tra index.html có khớp src/ không
  python3 tools/ghep.py --de     ghép và ghi đè index.html (dùng sau khi gộp nhánh bị xung đột)
  python3 tools/ghep.py --tach   index.html vừa bị sửa thẳng: đưa chỗ sửa về đúng file trong src/

Thứ tự ghép nằm ở src/THU-TU.txt. Các file được nối nguyên văn, không thêm bớt ký tự nào."""
import sys, os, difflib, hashlib
G = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, OUT, DAU = (os.path.join(G, x) for x in ('src', 'index.html', 'src/.dau-ghep'))
doc = lambda p: open(p, encoding='utf8', newline='').read()
def ghi(p, t):
    with open(p, 'w', encoding='utf8', newline='') as f: f.write(t)
dau = lambda t: hashlib.sha256(t.encode()).hexdigest()
DS = [l.strip() for l in doc(os.path.join(SRC, 'THU-TU.txt')).split('\n') if l.strip()]
phan = {f: doc(os.path.join(SRC, f)) for f in DS}
moi, cu = ''.join(phan[f] for f in DS), doc(OUT)
thua = [os.path.relpath(os.path.join(d, x), SRC) for d, _, fs in os.walk(SRC) for x in fs if x.endswith(('.js', '.css', '.html'))]
thua = [x for x in thua if x.replace(os.sep, '/') not in DS]
if thua: sys.exit('File chưa có trong src/THU-TU.txt: ' + ', '.join(thua))
for f, t in phan.items():
    if not t.endswith('\n') and f != DS[-1]: sys.exit(f'{f} thiếu dấu xuống dòng ở cuối file')
lenh = sys.argv[1] if len(sys.argv) > 1 else ''
if lenh == '--kiem':
    if moi == cu: print('Khớp:', len(DS), 'file'); sys.exit()
    i = next((i for i, (a, b) in enumerate(zip(moi.split('\n'), cu.split('\n'))) if a != b), 0)
    sys.exit(f'KHÔNG KHỚP, khác nhau từ dòng {i + 1} của index.html')
elif lenh == '--tach':
    # src/ phải còn đúng như lần ghép trước, nếu không thì sửa ở hai nơi sẽ đè lên nhau
    if moi != cu and dau(moi) != doc(DAU).strip(): sys.exit('src/ cũng có sửa chưa ghép. Gộp bằng tay trước đã.')
    a = [(f, l) for f in DS for l in phan[f].splitlines(True)]; b = cu.splitlines(True)
    ra = {f: [] for f in DS}; sua = set()
    for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, [l for _, l in a], b, autojunk=False).get_opcodes():
        if op == 'equal':
            for f, l in a[i1:i2]: ra[f].append(l)
            continue
        ten = [f for f, _ in a[i1:i2]] or [a[max(i1 - 1, 0)][0]]
        if len(set(ten)) > 1: sys.exit('Một chỗ sửa nằm vắt qua nhiều file: ' + ', '.join(dict.fromkeys(ten)) + '. Sửa tay trong src/ giúp.')
        ra[ten[0]] += b[j1:j2]; sua.add(ten[0])
    assert ''.join(''.join(ra[f]) for f in DS) == cu
    for f in sua: ghi(os.path.join(SRC, f), ''.join(ra[f]))
    ghi(DAU, dau(cu) + '\n'); print('Đã đưa về src/:', ', '.join(sorted(sua)) or 'không có gì khác')
elif lenh not in ('', '--de'): sys.exit(__doc__)
else:
    if lenh != '--de' and moi != cu and os.path.exists(DAU) and dau(cu) != doc(DAU).strip():
        sys.exit('index.html có chỗ sửa thẳng, ghép sẽ làm mất. Chạy --tach trước, hoặc git checkout index.html để bỏ chỗ sửa đó.')
    ghi(OUT, moi); ghi(DAU, dau(moi) + '\n'); print('Đã ghép', len(DS), 'file,', len(moi.encode()), 'byte')
