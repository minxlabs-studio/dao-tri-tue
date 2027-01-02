#!/usr/bin/env python3
"""Copy delivered 3D pictures into assets/ as o-<name>.webp and refresh the OBJS list in src/hinh/06-do-vat-trong-tro.js, then rebuild index.html.
Usage: python3 tools/sync-art.py [source-folder]
A picture named la-dong.png becomes assets/o-la-dong.webp and replaces the placeholder automatically.
Names starting with bg- are backgrounds (kept up to 1280 px); others are objects (up to 512 px, transparent)."""
import sys,os,re,glob,subprocess
from PIL import Image
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src=sys.argv[1] if len(sys.argv)>1 else '/mnt/project-files/game/flow3d/vat-the-man1/'
SKIP={'banh-chung','nga-voi','cua-ga','bia-dan-hinh'}  # already in the game under older names
n=0
for f in sorted(glob.glob(os.path.join(src,'*'))):
    stem,ext=os.path.splitext(os.path.basename(f));stem=stem.lower()
    if ext.lower() not in('.png','.webp','.jpg','.jpeg') or stem in SKIP or stem.startswith('_') or 've-lai' in stem:continue
    im=Image.open(f);bg=stem.startswith('bg-');im=im.convert('RGB' if bg else 'RGBA')
    if not bg and im.getbbox():im=im.crop(im.getchannel('A').getbbox() or im.getbbox())
    im.thumbnail((1280,1280) if bg else (512,512));im.save(os.path.join(root,'assets','o-'+stem+'.webp'),quality=86);n+=1
names=sorted(os.path.basename(f)[2:-5] for f in glob.glob(os.path.join(root,'assets','o-*.webp')))
p=os.path.join(root,'src','hinh','06-do-vat-trong-tro.js');s=open(p,encoding='utf8').read()
s2,k=re.subn(r'const OBJS=new Set\(\[[^\]]*\]\);','const OBJS=new Set(['+','.join('"%s"'%x for x in names)+']);',s)
assert k==1;open(p,'w',encoding='utf8').write(s2);print('copied',n,'objects known',len(names))
subprocess.run([sys.executable,os.path.join(root,'tools','ghep.py')],check=True)
