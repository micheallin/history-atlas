import sys;sys.path.insert(0,'/root/w/ann')
import prov
s=prov.seg(sys.argv[1])
for x in sys.argv[2:]:
    y,ws=x.split(':');T=''.join(z[3] for z in s.get(int(y),[]))
    for w in ws.split(','):
        i=T.find(w);print(y,w,'✗' if i<0 else '…'+T[max(0,i-12):i+len(w)+int(__import__("os").environ.get("W","22"))].replace('\n',''))
