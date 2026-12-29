# stdin lines: page|regex ; print matching sentences
import sys,re
from ck import *
for l in sys.stdin:
    if '|' not in l: continue
    pg,rx=l.rstrip('\n').split('|',1); t,b=load(pg); S=[s for s in sents(text(b)) if re.search(rx,s,re.I)]
    print('##',t,len(b),rx); [print('  -',s[:340]) for s in S[:4]]
