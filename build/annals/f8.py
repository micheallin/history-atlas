import sys,re,time,os;sys.path.insert(0,'/root/w/ann')
import ws
H='en.wikipedia.org'
t=ws.raw('Template:Japanese era name',H) or ws.raw('Template:Japanese era names',H)
L=[m.strip() for m in re.findall(r'\[\[([^\]|]+)',t)]
L=[x for x in L if not re.search(r':|period|Period|Japan|Emperor',x)];L=list(dict.fromkeys(L))
print(len(L),L[:300],flush=True)
L=[f'{y} in Japan' for y in range(1868,1946)]+L
for i,p in enumerate(L):
    if not os.path.exists('ws/'+p.replace('/','_')+'@en'):
        x=ws.raw(p,H);time.sleep(1.2)
        if not x:print('NONE',p,flush=True)
print('DONE',flush=True)
