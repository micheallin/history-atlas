"""python3 -I chk.py file : check each entry against its article; prints context of the year (and month/day) for reading"""
import sys,re,os
M='January February March April May June July August September October November December'.split()
W=int(sys.argv[2]) if len(sys.argv)>2 else 110; only=set(sys.argv[3].split(',')) if len(sys.argv)>3 else None
for l in open(sys.argv[1]):
    a=l.rstrip('\n').split('|')
    if len(a) not in (7,9): print('FORMAT',l[:80]); continue
    a=a[:7]
    y,m,d,t,rx,en,zh=a
    if only and y not in only: continue
    f='/tmp/w/wiki/'+t.replace(' ','_')+'.txt'
    if not os.path.exists(f): print(y,'NOFILE',t); continue
    x=open(f).read().replace('\n',' ')
    tag='';hit=None
    if m and d:
        mn=M[int(m)-1]
        for p in (rf'\b{d} {mn},? {y}',rf'\b{mn} {d},? {y}',rf'\b{d}(?:[–-]\d+)? {mn}\b',rf'\b{mn} {d}\b',rf'\b{y}-{int(m):02d}-{int(d):02d}'):
            hit=re.search(p,x)
            if hit: tag='D' if y in p else 'd'; break
    if not hit:
        if m:
            hit=re.search(rf'{M[int(m)-1]},? {y}',x); tag='M?' if d else 'M'
        if not hit: hit=re.search(rf'\b{y}\b',x); tag='Y?' if m else 'Y'
    if not hit: print(y,'!!! none',t); continue
    # prose hit: prefer the last matching sentence longer than infobox
    allh=[h for h in re.finditer(re.escape(hit.group(0)),x)]
    h=next((h for h in allh if x[max(0,h.start()-150):h.end()+150].count('|')<1 and x[max(0,h.start()-150):h.end()+150].count(' / ')<3),allh[0])
    print(y,tag,t,'::',x[max(0,h.start()-W):h.end()+W].strip())
