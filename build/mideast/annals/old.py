# four-digit BC evidence: python3 old.py c8
import sys,re
from ck import *
Y={}
for t0 in open(sys.argv[1]).read().split('\n'):
    if not t0: continue
    try: t,b=load(t0)
    except Exception as e: continue
    for s in sents(text(b)):
        for m in re.finditer(r'(?<!\d)(1[0-9]{3}|20[0-9]{2}|21[01][0-9])(?!\d)(?=[^.]{0,45}\bBCE?\b)',s):
            y=int(m[1]); a=max(0,m.start()-110); Y.setdefault(y,{}).setdefault(t,s[a:m.end()+90])
for y in sorted(Y,reverse=True):
    print('#',y)
    for t,s in list(Y[y].items())[:2]: print(' [%s] %s'%(t,s))
