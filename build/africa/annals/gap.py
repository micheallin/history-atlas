import json
c=json.load(open('cov.json'))
for g in 'north nile west central south'.split():
    k=[x for x in c if g in x]; s=set(int(y) for y in c[k[0]])
    for l in open(g+'1.txt'):
        p=l.rstrip('\n').split('|')
        if p[0]=='none':
            a=int(p[1]);b=int(p[2] or a); s|=set(range(a,b+1))
        elif p[0]:
            a=p[0].split('-') if p[0][0]!='-' else [p[0]]
            s|=set(range(int(a[0]),int(a[-1])+1))
    print(g,[y for y in range(1800,2027) if y not in s])
