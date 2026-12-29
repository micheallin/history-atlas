"""python3 -I chk4.py aus2.txt : like chk3 but 'YYYY in X' pages are matched line by line. Writes .ok (month/day dropped when the source has no such date)."""
import sys,re,os
F=sys.argv[1];V='-v' in sys.argv
M='January February March April May June July August September October November December'.split()
stop=set('the a an of in on at to and is his her with by as from for him he she who that this into it its are be becomes about was were after over under their them has have not but one two new first people year years between more than'.split())
st=lambda w:re.sub(r"(ing|ed|es|s|e|'s)$",'',w)
ws=lambda s:{st(w) for w in re.findall(r"[a-zà-ÿāēīōūʻ]{3,}",s.lower()) if w not in stop}
def load(t):
    f='/tmp/w/wiki/'+t.strip().replace(' ','_').replace('/','%2F')+'.txt'
    if not os.path.exists(f): return None
    x=open(f).read()
    for _ in range(3): x=re.sub(r'\{\{(?:[Cc]it|sfn|efn|short desc|harvnb|cn)[^{}]*\}\}','',x)
    return x
def hasdate(s,y,m,d,needy):
    mn=M[int(m)-1];ok=[]
    if d:
        r=rf'\b0?{d}(st|nd|rd|th)?( of)? {mn}|{mn} 0?{d}(st|nd|rd|th)?\b|\|0?{m}\|0?{d}\b|\b0?{d}[–-]\d+ {mn}|{y}-0?{m}-0?{d}'
        if re.search(r,s,re.I):return 2
    if re.search(rf'{mn}'+(rf',? (of )?{y}|{mn}' if needy=='x' else ''),s,re.I): return 1
    return 0
out=[];bad=0
for l in open(F):
    p=l.rstrip('\n').split('|')
    if p[0]=='none': out.append(l.rstrip('\n'));continue
    force='!' in p[2];p[2]=p[2].strip('!')
    y,m,d,t,te=p[:5];yy=y.lstrip('-');W=ws(p[6]+' '+te);cand=[];ms=[]
    for a in t.split(';;'):
        x=load(a)
        if x is None: ms.append(a);continue
        if re.match(r'\d{4} in ',a):
            for q in x.split('\n'):
                if len(q)>20 and 'following list' not in q: cand.append((len(W&ws(q)),a,q))
        else:
            for k in re.finditer(r'(?<!\d)'+yy+r'(?!\d)',x):
                s=x[max(0,k.start()-260):k.end()+260]; cand.append((len(W&ws(s)),a,re.sub(r'\s+',' ',s)))
    cand.sort(key=lambda c:-c[0]);tag=[]
    # PRUNE: keep at most two sources, those that really speak of the event
    top={}
    for n_,a,_ in cand: top.setdefault(a,n_)
    if cand: p[3]=';;'.join([a for a,n_ in top.items() if n_>=.6*cand[0][0]][:2])
    if ms and not top: tag.append('NOFILE '+','.join(ms))
    if not cand:
        if not ms or len(ms)<len(t.split(';;')): tag.append('YEAR!')
    else:
        b=cand[0]
        if b[0]<max(3,len(W)*.3): tag.append('weak%d/%d'%(b[0],len(W)))
        if m and not force:
            full=max(hasdate(c[2],y,m,d,1) for c in cand[:4])
            if full<2:
                xs=' '.join(load(a) or '' for a in t.split(';;'))
                if d and re.search(rf'\b{d}(st|nd|rd|th)? {M[int(m)-1]},? {y}|{M[int(m)-1]} {d}(st|nd|rd|th)?,? {y}|\|{y}\|0?{m}\|0?{d}\b',xs,re.I): full=2
                elif not full and re.search(rf'{M[int(m)-1]},? (of )?{y}|\|{y}\|0?{m}\b',xs,re.I): full=1
            if d and full<2: tag.append('day!');p[2]=''
            if not full: tag.append('month!');p[1]=p[2]=''
    out.append('|'.join(p))
    if tag or V:
        bad+=bool(tag);print(f"#{y}-{m}-{d} {t[:60]}: {' '.join(tag)} || {p[6]}")
        if cand: print('   *',cand[0][2][:420])
open(F.replace('2.txt','.ok'),'w').write('\n'.join(out)+'\n');print('flagged',bad,'of',len(out))
