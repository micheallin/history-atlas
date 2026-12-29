"""python3 ap.py file < edits : 'y=Title' set source of (first) y ; 'y+Title' add ; 'y-' delete ; full row (with |) replaces/adds same y; y may be y#Tword to select by title text"""
import sys,re
f=sys.argv[1];L=[l.rstrip('\n') for l in open(f) if l.strip()]
def find(k):
    y,_,w=k.partition('#')
    for i,l in enumerate(L):
        if l.split('|')[0]==y and w.lower() in l.lower(): return i
for e in sys.stdin:
    e=e.rstrip('\n')
    if not e: continue
    if '|' in e:
        k,_,r=e.partition('>>') if '>>' in e else (e.split('|')[0],'',e);i=find(k)
        if i is None: L.append(r)
        else: L[i]=r
        continue
    m=re.match(r'(-?\d+(?:#[^=+]+?)?)([=+-])(.*)$',e);i=find(m[1])
    if i is None: print('no',e);continue
    if m[2]=='-': L[i]=None;L=[x for x in L if x];continue
    p=L[i].split('|');p[3]=m[3] if m[2]=='=' else p[3]+';;'+m[3];L[i]='|'.join(p)
open(f,'w').write('\n'.join(L)+'\n')
