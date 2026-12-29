"""python3 -I pl.py titles.txt [chars] : first prose paragraphs only (no tables)"""
import sys,re
n=int(sys.argv[2]) if len(sys.argv)>2 else 700
for t in open(sys.argv[1]):
    t=t.strip()
    if not t: continue
    try:x=open('/tmp/w/wiki/'+t.replace(' ','_').replace('/','%2F')+'.txt').read()
    except Exception: print('##',t,'MISSING');continue
    for _ in range(8):
        y=re.sub(r'\{\{[^{}]*\}\}','',x)
        if y==x:break
        x=y
    L=[l.strip() for l in x.split('\n')]
    L=[l for l in L if len(l)>160 and ' | ' not in l and not l.startswith(('|','{','This article','Find sources','For other','id='))]
    print('##',t,':',' '.join(L[:3])[:n])
