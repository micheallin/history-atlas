"""python3 -I chk.py ann/x.txt : per row, best sentence on the page containing the year; flags words/number not found"""
import sys,re,os
sys.path.insert(0,'/home/user/sea')
import q2
M='January February March April May June July August September October November December'.split()
stop=set('the a an and or of in on at to for from by with his her its their he she it they is are was were be been has have had as that this which who whom into not no after before over under about than then than more most first new one two both all king years year other between where when while against out up down off own only also still same such each some any later soon now'.split())
for ln in open(sys.argv[1]):
    ln=ln.rstrip('\n')
    if not ln.strip() or ln.startswith('none|'): continue
    f=ln.split('|')
    if len(f)!=8: print('FIELDS',len(f),ln[:80]);continue
    y,m,d,pg,te,tz,xe,xz=f; p='/tmp/w/wiki/'+pg.replace(' ','_').replace('/','%2F')+'.txt'
    if not os.path.exists(p): print('NOPAGE',y,pg);continue
    raw=open(p).read();y0=y.split('-')[0]
    S=q2.sents(q2.prose(pg.replace(' ','_')))
    W=[w for w in re.findall(r"[A-Za-z][A-Za-z’'-]{3,}",te+' '+xe) if w.lower() not in stop]
    st=lambda w:w.lower().replace('’s','')[:5]
    cand=[]
    for i,s in enumerate(S):
        if re.search(r'(?<!\d)'+y0+r'(?!\d)',s):
            ctx=' '.join(S[max(0,i-1):i+2]); lo=ctx.lower(); cand.append((sum(st(w) in lo for w in W)+ (2 if m and M[int(m)-1] in s else 0),s))
    lo=raw.lower(); miss=[w for w in dict.fromkeys(W) if st(w) not in lo]
    flag='' 
    if not cand: flag='NOYEAR(raw)' if y0 in raw else 'NOYEAR'
    if m:
        mm=M[int(m)-1]; ok=re.search(r'%s\s*,?\s*(of\s*)?%s|%s\s+%s'%(d or '',mm,mm,d or ''),raw)
        if not ok: flag+=' NODAY'
    s=max(cand)[1] if cand else ''
    i=s.find(y0); st0=max(0,min(i-130,len(s)-260))
    print(f'{flag} {y}/{m}/{d} {pg[:30]} :: {te} / {xe}\n    = {s[st0:st0+260]}\n    ∅ {" ".join(miss)}')
