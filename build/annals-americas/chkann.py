# checks that year (and month/day) of every row are in the cited article
import re,glob,os,sys,subprocess
M='January February March April May June July August September October November December'.split()
fs=sys.argv[1:] or sorted(glob.glob('/tmp/w/ann/src/[ab]*.txt'))
rows=[l.split('|') for f in fs for l in open(f) if l.strip()]
P=lambda a:'/tmp/w/wiki/'+a.replace('/','_')+'.txt'
need=[a for a in dict.fromkeys(x for r in rows for x in r[-1].strip().split(' ')) if not a.startswith('http') and (not os.path.exists(P(a)) or os.path.getsize(P(a))<1500)]
if need: open('/tmp/w/ann/need.lst','w').write('\n'.join(need)); subprocess.run(['python3','/tmp/w/src/wk.py','/tmp/w/ann/need.lst'],stdout=subprocess.DEVNULL)
for r in rows:
    m=re.match(r'~?-?(\d+)(?:\.\.\d+)?(?:-(\d\d))?(?:-(\d\d))?$',r[0]); y,mo,d=m.groups(); ok=[]
    t=''.join(open(P(a)).read() for a in r[-1].strip().split(' ') if os.path.exists(P(a)))
    if len(t)<1500: print('NOARTICLE',r[0],r[-1].strip());continue
    if y not in t: print('NOYEAR',r[0],r[-1].strip());continue
    if mo:
        mn=M[int(mo)-1]
        if d:
            pat=rf'({int(d)}(st|nd|rd|th)?( of)? {mn}|{mn} {int(d)}\b|{y}-{mo}-{d})'
            if not re.search(pat,t): print('NODAY',r[0],r[-1].strip(),r[-3][:60])
        elif not re.search(mn,t): print('NOMONTH',r[0],r[-1].strip(),r[-3][:60])
