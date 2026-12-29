# propose a better supporting quotation (any 2-6 char name in the statement as key)
import sys,re,tj
from bq import best,c
Y=tj.load();W=set(int(l.split()[0]) for l in open('/tmp/r') if l.split()[0].lstrip('-').isdigit())
for f in sys.argv[1:]:
    for l in open(f'src/{f}.txt'):
        a=l.rstrip('\n').split('|');y=int(a[0])
        if y not in W:continue
        def run(k):
            r=[best(x,k,a[2]) for v,h,x in Y.get(y,[])];r=[x for x in r if x];return max(r) if r else None
        o=run(a[3]);B=None
        z=re.sub(r'[^\u3400-\u9fff]','，',a[2])
        for p in z.split('，'):
            for n in (3,2):
                for i in range(len(p)-n+1):
                    k=p[i:i+n];r=run(k)
                    if r and (B is None or r[0]>B[0][0]):B=(r,k)
        if B and B[0][0]>o[0]+1.2:print(f"{y}|{B[1]}|{B[0][1]}")
