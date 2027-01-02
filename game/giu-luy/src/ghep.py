# python3 ghep.py: ghép các file trong src/ thành ../index.html. Thêm --thu: ghép ra ../thu.html để choithu.js và bot chạy (không đưa lên git).
import os,sys
d=os.path.dirname(os.path.abspath(__file__))+'/'
R=lambda f:open(d+f,encoding='utf-8').read()
cu='const CU=(()=>{'+R('cu-luat.js')+R('cu-su.js')+R('cu-hinh.js')+"\nreturn{SU,sac,O,MUC_VE,TAU,da,tr,hop,ke,dat,to,chuVe,datG:x=>{g=x}}})();\n"
h=R('khung.html')
for k,v in(('CU',cu),('LUAT',R('luat.js')),('SU',R('su.js')),('HINH',R('hinh.js')),('GAME',R('ban-do.js')+R('game.js').replace('//DAYQUAN//',R('day-quan.js')))):h=h.replace('//%s//'%k,v)
open(d+'../index.html','w',encoding='utf-8').write(h.replace('//HET//\n',''))
if '--thu' in sys.argv:open(d+'../thu.html','w',encoding='utf-8').write(h.replace('//HET//','window.__e=s=>eval(s);'))
