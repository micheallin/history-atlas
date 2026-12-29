import sys,time,os;sys.path.insert(0,'/root/w/ann')
import ws
for l in open(sys.argv[1]):
    for p in l.strip().split('|'):
        p=p.strip()
        if not p or os.path.exists('ws/'+p.replace('/','_')+'@en'):continue
        x=ws.raw(p,'en.wikipedia.org');time.sleep(.6)
        import re;m=re.match(r'\s*#REDIRECT\s*:?\s*\[\[([^\]|#]+)',x,re.I)
        if m:print('R',p,'->',m[1],flush=True);y=ws.raw(m[1].strip(),'en.wikipedia.org');time.sleep(.6);x=y
        print(len(x),p,flush=True)
print('DONE',flush=True)
