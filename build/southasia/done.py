import json,re,glob,sys
d={}
for f in glob.glob('/home/user/sea/ann/*.txt'):
    for l in open(f):
        p=l.split('|')
        if p[0]=='none': continue
        m=re.match(r'(-?\d+)(?:-(\d+))?$',p[0])
        if m:
            for y in range(int(m[1]),int(m[2] or m[1])+1): d[str(y)]=1
json.dump(d,open('/tmp/w/done.json','w'));c=json.load(open('/tmp/w/cov.json'));c.update(d)
a,b=map(int,sys.argv[1:3]);print(' '.join(str(y) for y in range(a,b+1) if str(y) not in c))
