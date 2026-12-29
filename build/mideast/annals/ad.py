import re,sys
from ck import load
pages=[l.strip() for f in sys.argv[3:] for l in open(f) if l.strip()]
a,b=int(sys.argv[1]),int(sys.argv[2]); out={y:[] for y in range(a,b+1)}; seen=set()
for p in pages:
    try:t,s=load(p)
    except Exception: continue
    if not s or s[:9]=='<!DOCTYPE' or 'Wikimedia Error' in s[:3000]: continue
    for x in re.split(r'(?<=[.!?])\s+|\n',s):
        if len(x)>900: x=x[:900]
        for m in re.finditer(r'\b(?:(?:AD|CE|A\.D\.)\s*(\d{1,2})|(\d{1,2})(?:\s*[/–-]\s*\d{1,2})?\s*(?:AD|CE|A\.D\.)|(?:[Ii]n|[Ii]n (?:spring|summer|autumn|winter|early|late)|until|since|[Bb]y|from|year|January|February|March|April|May|June|July|August|September|October|November|December) (\d{2}))\b(?!\s*(?:BC|%|,\d|years|days|[a-z]))',x):
            y=int(next(g for g in m.groups() if g))
            if a<=y<=b and (y,x[:80]) not in seen:
                seen.add((y,x[:80])); i=max(0,m.start()-120); out[y].append((bool(m.group(3)),t,x[i:m.end()+130]))
for y in out:
    v=sorted(out[y],key=lambda r:r[0])[:5]
    print('#',y); [print(' [%s] %s'%(t,re.sub(r'<[^>]+>','',x))) for _,t,x in v]
