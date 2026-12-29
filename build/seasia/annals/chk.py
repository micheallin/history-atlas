import re,glob,os,sys
M='January February March April May June July August September October November December'.split()
def T(a):
    f='/tmp/w/wiki/'+a.replace('/','_')+'.txt'
    return open(f,errors='ignore').read() if os.path.exists(f) else None
C={}
def G(a):
    if a not in C: C[a]=T(a)
    return C[a]
ST=set('the and for that with from into his her its their this they are was were who has had have will not but out one two by of to in on at as is an it he she be or after before when then than more most still first new begins begin about over where while him them there against under own'.split())
def norm(w):
    w=w.lower().replace("'s",'').replace("’s",'')
    for s in ('ing','ed','es','s','ly'):
        if w.endswith(s) and len(w)-len(s)>3: return w[:-len(s)]
    return w
if __name__=='__main__':
    n=0
    for f in sys.argv[1:]:
        print('=====',f)
        for i,l in enumerate(open(f),1):
            l=l.rstrip('\n')
            if not l.strip() or l.startswith('none|') : continue
            r=l.split('|')
            if len(r)!=7: print('FIELDS',i,len(r),l[:80]);continue
            m=re.match(r'~?(\d+)(?:\.\.(\d+))?(?:-(\d\d))?(?:-(\d\d))?$',r[0])
            if not m: print('DATE',i,l[:60]);continue
            y,y2,mo,d=m.groups()
            ps=r[6].split(); ts=[G(a) for a in ps]
            for a,t in zip(ps,ts):
                if not t or len(t)<800: print('NOARTICLE',r[0],a)
            t='\n'.join(x for x in ts if x)
            if not re.search(rf'(?<!\d){y}(?!\d)',t): print('NOYEAR',r[0],r[2],'|',r[6])
            if y2 and not re.search(rf'(?<!\d){y2}(?!\d)',t) and not re.search(rf'{y}[–-]{y2[-2:]}\b',t): print('NOYEAR2',r[0],r[2],'|',r[6])
            if mo:
                mn=M[int(mo)-1]
                if d:
                    if not re.search(rf'(\b0?{int(d)}(st|nd|rd|th)?( of)? {mn}|{mn} 0?{int(d)}\b|{y}-{mo}-{d}|{y}\|0?{int(mo)}\|0?{int(d)}\b)',t): print('NODAY',r[0],r[2],'|',r[6])
                elif mn not in t: print('NOMONTH',r[0],r[2],'|',r[6])
