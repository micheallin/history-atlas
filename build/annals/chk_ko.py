import re,sys
sys.path.insert(0,'/root/w/ann')
import seg_ko as s
Y=s.SG();print(len(Y))
for y in sorted(Y):
    d={}
    for a,b,c,q in Y[y]:
        m=re.match('(元|[一二三四五六七八九十]+)年',q)
        if m:d.setdefault(b.split(',')[1],[]).append(q[:16])
    for k,v in d.items():
        if len({x.split('年')[0] for x in v})>1:print(y,k,v)
print('missing',[y for y in range(-57,936) if y and y not in Y])
