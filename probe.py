import sys,json,urllib.request,concurrent.futures as cf
B='https://d8j0ntlcm91z4.cloudfront.net/user_3CyzP6kG4W5GF3IVvyzZbp8nyMD/hf_20261212_'
jobs=[l.split() for l in open('/home/user/hfjobs.txt') if l.strip()]
known={int(a):b for a,b in (l.split() for l in open('/home/user/hfts.txt'))}
def s2t(s):return '%02d%02d%02d'%(s//3600,s//60%60,s%60)
def t2s(t):t=int(t);return t//10000*3600+t//100%100*60+t%100
def head(u):
    try:
        r=urllib.request.urlopen(urllib.request.Request(u,method='HEAD'),timeout=10);return r.status==200
    except Exception:return False
out={};prev=t2s('174600')
ex=cf.ThreadPoolExecutor(40)
for idx,jid in jobs:
    idx=int(idx)
    if idx in known: out[idx]=known[idx]; prev=max(prev,t2s(known[idx])); continue
    found=None
    for lo in range(-20,1200,40):
        cands=[prev+d for d in range(lo,lo+40)]
        res=list(ex.map(lambda s:(s,head(B+s2t(s)+'_'+jid+'.mp3')),cands))
        hits=[s for s,ok in res if ok]
        if hits: found=hits[0];break
    if found is None: print('MISS',idx,flush=True); continue
    out[idx]=s2t(found); prev=found
    json.dump(out,open('/home/user/ts.json','w'))
print('DONE',len(out),flush=True)
