"""python3 -I yr.py group y,y,y n : candidates for given years ignoring drafts"""
import sys,re
g,ys,N=sys.argv[1],[int(q) for q in sys.argv[2].split(',')],int(sys.argv[3])
bad=re.compile(r'ISBN|doi|\bpp?\. ?\d|University Press|Retrieved|Archived|access-date|Journal|population|census|\{\{cite',re.I);C={y:[] for y in ys}
for t in open('/home/user/an/src-'+g+'.txt'):
    t=t.strip().replace(' ','_')
    try:x=open('/tmp/w/wiki/'+t.replace('/','%2F')+'.txt').read()
    except:continue
    x=re.sub(r'\{\{(?:cite|sfn|efn)[^{}]*\}\}|<ref.*?</ref>','',x,flags=re.S|re.I)
    cur=None
    for s in re.split(r'\n|(?<=[a-z\)][.]) (?=[A-Z])',x):
        s=s.strip();h=re.match(r'^[;=*\' ]*(\d{4})[;=*\' :–-]*$',s)
        if h: cur=int(h[1]);continue
        q={int(k) for k in re.findall(r'(?<!\d)(\d{4})(?!\d)',s)}
        if s[:2]=='**' and cur: q.add(cur)
        elif s[:1]=='=' : cur=None
        if len(s)<20 or bad.search(s): continue
        for y in q&C.keys(): C[y].append((t,s))
for y in ys:
    print('@',y);u=set()
    c=C[y];c.sort(key=lambda q:-min(len(q[1]),160)+(100 if re.search(r'\(\d{4}[–-]\d{4}\)',q[1]) else 0))
    for t,s in c[:N]:
        i=max(0,s.find(str(y))-110);print(' ',t[:30],'~',s[i:i+230])
