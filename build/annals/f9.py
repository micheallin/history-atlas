import sys,re,time,os,json;sys.path.insert(0,'/root/w/ann')
import ws
H='en.wikipedia.org'
def get(p):
    for _ in range(3):
        new=not os.path.exists('ws/'+p.replace('/','_')+'@en')
        t=ws.raw(p,H)
        if new:time.sleep(1.2)
        m=re.match(r'\s*#REDIRECT\s*:?\s*\[\[([^\]|#]+)',t,re.I)
        if not m:return p,t
        p=m[1].strip()
    return p,t
seen=[]
def walk(s,stop=None):
    p=s
    while p and p not in seen and len(seen)<320:
        p,t=get(p)
        if p in seen:break
        seen.append(p)
        m=re.search(r'\|\s*after\s*=\s*(.*)',t)
        ys=re.search(r'\|\s*years\s*=\s*(.*)',t)
        print(p,len(t),ys and ys[1][:40],flush=True)
        L=re.findall(r'\[\[([^\]|]+)',m[1]) if m else []
        p=L[0] if L else None
    print('END',p,flush=True)
for s in sys.argv[1:]:walk(s)
json.dump(seen,open('eras.json','w'),ensure_ascii=False)
