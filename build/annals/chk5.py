import sys;sys.argv=['x']+sys.argv[1:]
import tj,re
from build1 import quoteof
Y=tj.load();ok=0
for l in open('src/'+sys.argv[1]+'.txt'):
    a=l.rstrip('\n').split('|')
    if len(a)<4:print('BAD',l);continue
    y=int(a[0])
    if y not in Y:print('NOYEAR',y);continue
    for k in a[3].split(';'):
        if not any(quoteof(re.sub(r'\s','',x),k) for v,h,x in Y[y]):
            w=[z for z in range(y-3,y+4) if z in Y and any(quoteof(re.sub(r'\s','',x),k) for v,h,x in Y[z])];print('MISS',y,k,a[2][:20],w)
        else:ok+=1
print('ok',ok)
