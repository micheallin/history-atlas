"""entry EN + best 2 sentences, preferring those with the year; python3 -I ev2.py file from to"""
import sys,re,os
M='January February March April May June July August September October November December'.split()
lo,hi=int(sys.argv[2]),int(sys.argv[3]); N=int(sys.argv[4]) if len(sys.argv)>4 else 2
stop=set('the a an of in on at to and is his her with by as from for him he she who that this into it its are be becomes about was were after over under their them has have not but king'.split())
for l in open(sys.argv[1]):
    a=l.rstrip('\n').split('|')
    if a[0]=='none' or not lo<=int(a[0])<=hi: continue
    y,m,d,t,_,en=a[:6]
    f='/tmp/w/wiki/'+t.replace(' ','_')+'.txt'
    print(f'\n#{y}|{m}|{d}|{t}: {en}')
    if not os.path.exists(f): print('  NOFILE'); continue
    x=open(f).read().replace('\n',' ')
    ws=[w for w in re.findall(r"[^\W\d_]{3,}",en) if w.lower() not in stop]
    st=[w.lower()[:5] for w in ws]
    S=re.split(r'(?<=[.!?])\s+|  +',x); sc=[]
    for i,s in enumerate(S):
        L=s.lower(); k=sum(1 for w in set(st) if w in L)+ (2.5 if re.search(rf'\b{y}\b',s) else 0)
        k-=len(s)/250
        sc.append((k,i))
    for k,i in sorted(sorted(sc,reverse=True)[:N],key=lambda z:z[1]): print('  -',S[i][:330])
    miss=[w for w in ws if w.lower()[:5] not in x.lower()]
    if miss: print('  ∅',' '.join(miss))
    if y not in x: print('  !! year absent')
    if m:
        mn=M[int(m)-1]
        ok=[p for p in ((rf'\b{d}(?:th|st|nd|rd)? (?:of )?{mn}',rf'{mn} {d}\b') if d else (mn,)) if re.search(p,x)]
        if not ok: print('  !! date absent')
