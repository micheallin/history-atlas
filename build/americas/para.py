# lead paragraphs + any paragraph matching regex: stdin "Article|n|regex"
import sys,re
for l in sys.stdin:
    l=l.strip()
    if not l: continue
    a,n,k=(l.split('|',2)+['',''])[:3]
    try:t=open('/tmp/w/wiki/'+a.replace('/','_')+'.txt').read()
    except: print('== NOFILE',a);continue
    ps=[x.strip() for x in t.split('\n') if len(x.strip())>150 and '{"' not in x and 'mw-parser' not in x and 'ISBN' not in x and 'more citations' not in x and 'data-mw' not in x and 'mw-reflink' not in x and 'mw:WikiLink' not in x and 'geohack' not in x and not x.startswith('This article')]
    print('\n==',a)
    for p in ps[:int(n)]: print('*',p[:620])
    c=0
    if k:
        for p in ps[int(n):]:
            m=re.search(k,p)
            if m: print('  ~',p[max(0,m.start()-250):m.end()+240]);c+=1
            if c>=2: break
