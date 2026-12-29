import sys;sys.path.insert(0,'/root/w/ann')
import prov
s=prov.seg(sys.argv[1]);n=int(sys.argv[2])
T={y:''.join(z[3] for z in v).replace('\n','') for y,v in s.items()}
for w in sys.argv[3:]:
    h=[]
    for y in sorted(T):
        i=T[y].find(w)
        if i>=0:h.append(f"{y}…{T[y][max(0,i-10):i+len(w)+16]}")
    print('##',w,len(h));print('\n'.join(h[:n]))
