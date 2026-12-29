import re,sys,glob
# q.py page regex [n]
def g(a,p,n=3,w=170):
    t=open('/tmp/w/wiki/'+a+'.txt',errors='ignore').read(); t=re.sub(r'\s+',' ',t)
    print('##',a,'/',p)
    for i,m in enumerate(re.finditer(p,t)):
        if i>=n: break
        print('  -',t[max(0,m.start()-w):m.end()+w])
def f(y,p,n=6):
    print('@@',y,p,[x[13+0:-4].split('/')[-1] for x in glob.glob('/tmp/w/wiki/*.txt') if (lambda t: re.search(rf'(?<!\d){y}(?!\d)',t) and re.search(rf'(?<!\d){y}(?!\d)[^.]{{0,200}}({p})|({p})[^.]{{0,200}}(?<!\d){y}(?!\d)',t))(open(x,errors='ignore').read())][:n])
for l in sys.stdin:
    l=l.rstrip('\n')
    if not l: continue
    c,*r=l.split('\t')
    (g if c=='g' else f)(*[int(x) if i==2 else x for i,x in enumerate(r)])
