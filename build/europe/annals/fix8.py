"""python3 -I fix8.py file fixes : fix lines y|m|d|article|en|zh|ent|zht ; blank=keep '-'=clear ; y may be old>new"""
import sys
f=sys.argv[1]; L=[l.rstrip('\n').split('|') for l in open(f) if l.strip()]
for l in open(sys.argv[2]):
    l=l.rstrip('\n')
    if not l: continue
    a=l.split('|'); assert len(a)==8,l
    y=a[0].split('>'); hit=[r for r in L if r[0]==y[0]]
    assert len(hit)==1,(l,len(hit))
    r=hit[0]; r[0]=y[-1]
    for i,j in ((1,1),(2,2),(3,3),(5,4),(6,5),(7,6),(8,7)):
        if a[j]=='-': r[i]=''
        elif a[j]: r[i]=a[j]
L.sort(key=lambda r:int(r[0])); open(f,'w').write('\n'.join('|'.join(r) for r in L)+'\n')
