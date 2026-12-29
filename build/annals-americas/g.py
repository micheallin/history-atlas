import sys,re
for l in sys.stdin:
    l=l.strip()
    if not l: continue
    a,k=l.split('|',1); n=2
    try:t=open('/tmp/w/wiki/'+a.replace('/','_')+'.txt').read()
    except: print('== NOFILE',a);continue
    t='\n'.join(x for x in t.split('\n') if '{"' not in x and 'ISBN' not in x)
    print('==',a,'/',k)
    last=-999
    for m in re.finditer(k,t):
        if m.start()-last<200: continue
        last=m.start(); print('  -',t[max(0,m.start()-110):m.end()+110].replace('\n',' / ')); n-=1
        if not n: break
