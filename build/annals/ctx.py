import sys,re,tj
from build1 import c,H
Y=tj.load();f=sys.argv[1];w=int(sys.argv[2]);only=set(map(int,sys.argv[3:]))
for l in open(f'src/{f}.txt'):
    a=l.rstrip('\n').split('|');y=int(a[0])
    if only and y not in only:continue
    k=c(re.sub(H,'',a[3]))
    for v,h,x in Y.get(y,[]):
        t=re.sub(r'\s','',x);pos=[i for i,ch in enumerate(t) if '\u3400'<=ch<='\u9fff'];s=c(''.join(t[i] for i in pos));j=s.find(k)
        if j>=0:print(y,t[max(0,pos[j]-w):pos[j+len(k)-1]+w]);break
