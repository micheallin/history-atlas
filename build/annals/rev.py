import sys,tj
from bq import best
Y=tj.load();th=float(sys.argv[2])
for l in open(f'src/{sys.argv[1]}.txt'):
    a=l.rstrip('\n').split('|');y=int(a[0]);r=[best(x,a[3],a[2]) for v,h,x in Y.get(y,[])];r=[x for x in r if x]
    if not r:print('MISS',y,a[3],a[2][:24]);continue
    s,q=max(r)
    if s<th:print(y,round(s,1),a[2][:34],'→',q)
