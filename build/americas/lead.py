import sys,re
for l in sys.stdin:
    a,n,*rx=l.rstrip('\n').split('|')
    try:t=open(f'/tmp/w/wiki/{a}.txt').read()
    except Exception: print('NOFILE',a);continue
    ps=[re.sub(r'\s+',' ',p) for p in re.split(r'\n+',t)]
    good=[p for p in ps if len(p)>220 and not re.search(r'You can help expand|Machine translation|\{\{|View a machine|copyright attribution',p)]
    print('\n==',a)
    for p in good[:int(n)]: print('*',p[:900])
    full=' '.join(ps)
    for r in rx:
        for m in list(re.finditer(r,full))[:2]: print('  ~',r,':',full[max(0,m.start()-160):m.end()+200])
