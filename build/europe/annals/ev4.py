"""BCE/CE check: entry + best 2 windows round the year; python3 -I ev4.py file from to [n]"""
import sys,re,os
lo,hi=int(sys.argv[2]),int(sys.argv[3]); N=int(sys.argv[4]) if len(sys.argv)>4 else 2
M='January February March April May June July August September October November December'.split()
stop=set('the a an of in on at to and is his her with by as from for him he she who that this into it its are be becomes about was were after over under their them has have not but king roman rome romans year'.split())
def st(w): return re.sub(r'(ing|ed|es|s|e)$','',w)
for l in open(sys.argv[1]):
    a=l.rstrip('\n').split('|')
    if a[0]=='none' or not lo<=int(a[0])<=hi: continue
    y,m,d,t,_,en=a[:6]; f='/tmp/w/wiki/'+t.replace(' ','_')+'.txt'
    print(f'#{y}|{m}|{d}|{t}: {en}')
    if not os.path.exists(f): print('  NOFILE'); continue
    x=re.sub(r'\s+',' ',open(f).read()); i=x.rfind('References[edit]'); x=x[:i] if i>2000 else x
    yy=y.lstrip('-'); W={st(w) for w in re.findall(r'[a-z]{3,}',en.lower()) if w not in stop}
    c=[]
    for k in re.finditer(r'(?<!\d)'+yy+r'(?!\d)',x):
        s=x[max(0,k.start()-150):k.end()+150]; n=len(W&{st(w) for w in re.findall(r'[a-z]{3,}',s.lower())})
        if re.search(r'ISBN|doi:|pp?\. ',s): n-=3
        c.append((-n,k.start(),s))
    if m and d and not re.search(d+' '+M[int(m)-1]+'|'+M[int(m)-1]+' '+d,x): print('  !! date absent')
    if not c: print('  !! year absent')
    c.sort(); u=[]
    for n,p,s in c:
        if all(abs(p-q)>200 for q in u): print('  *',-n,s); u.append(p)
        if len(u)>=N: break
    ss=re.split(r'(?<=[.!?]) ',x); b=max(ss,key=lambda s:(len(W&{st(w) for w in re.findall(r'[a-z]{3,}',s.lower())})-len(s)/400))
    print('  -',b[:260]); mis=[w for w in re.findall(r'[A-Za-z]{4,}',en) if st(w.lower()) not in {st(q) for q in re.findall(r'[a-z]{3,}',x.lower())} and w.lower() not in stop]
    if mis: print('  ∅',*mis)
