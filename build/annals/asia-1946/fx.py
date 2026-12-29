import sys
F=['y','md','te','tz','de','dz','p','kw']
def load(c): return [dict(zip(F,l.rstrip('\n').split('|'))) for l in open(c+'.txt')]
def save(c,r): open(c+'.txt','w').write(''.join('|'.join(x[f] for f in F)+'\n' for x in r))
def apply(c,U):
    r=load(c)
    for x in r:
        u=U.get(int(x['y']))
        if not u: continue
        u=dict(u); a=u.pop('add',None); x.update(u)
        if a: x['p']=x['p']+';'+a
    save(c,r)
