import sys
f=sys.argv[1];new={};rm=set()
for l in sys.stdin.read().strip().split('\n'):
    if '|' in l:new[l.split('|')[0]]=l
    else:rm.add(l)
p=f'src/{f}.txt';L=[l for l in open(p).read().split('\n') if l.strip()];old={l.split('|')[0] for l in L}
L=[new.get(l.split('|')[0],l) for l in L if l.split('|')[0] not in rm]+[v for k,v in new.items() if k not in old]
L.sort(key=lambda l:int(l.split('|')[0]));open(p,'w').write('\n'.join(L)+'\n')
