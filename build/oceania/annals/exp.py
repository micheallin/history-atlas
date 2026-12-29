import re
for g,n in(('aus','Australia'),('nz','New Zealand'),('islands','')):
    o=[]
    for l in open(g+'1.txt'):
        p=l.rstrip('\n').split('|')
        if p[0]!='none':
            ts=[t.strip() for t in p[3].split(';;')]
            ts=[f'{p[0]} in {n}' if t=='=' else t for t in ts]
            p[3]=';;'.join(ts)
        o.append('|'.join(p))
    open(g+'2.txt','w').write('\n'.join(o)+'\n')
