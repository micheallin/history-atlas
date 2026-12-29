# g.py 'year:regex,regex' ... ; year alone => paragraph heads
import tj,re,sys
import os;N=int(os.environ.get("N",26));W=int(os.environ.get("W",26));Y=tj.load()
for a in sys.argv[1:]:
    y,_,ks=a.partition(':');y=int(y)
    T='\n'.join(x for v,h,x in Y.get(y,[]))
    if not ks:
        P=[p for p in re.split(r'\n+|----',T) if len(p.strip())>4];print(y,len(T),'／'.join(re.sub(r'^[\s\d]+','',p.strip())[:W] for p in P[:N]));continue
    for k in ks.split(','):
        ms=list(re.finditer(k,T));print(y,k,len(ms),' ‖ '.join(T[max(0,m.start()-18):m.end()+22].replace('\n','/') for m in ms[:3]))
