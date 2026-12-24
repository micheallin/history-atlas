"""python3 -I q.py  reads lines 'Title | regex | n | width' from stdin, prints matches in context"""
import sys,re
for l in sys.stdin:
    l=l.strip()
    if not l: continue
    a=[x.strip() for x in l.split('@@')]; t=a[0].replace(' ','_'); n=int(a[2]) if len(a)>2 else 2; w=int(a[3]) if len(a)>3 else 170
    try: x=open('/tmp/w/wiki/'+t+'.txt').read().replace('\n',' / ')
    except Exception as e: print('##',t,'MISSING'); continue
    print('##',t,'~',a[1]); k=0; last=-999
    for m in re.finditer(a[1],x):
        if m.start()-last<w: continue
        last=m.start(); print('  -',x[max(0,m.start()-w):m.end()+w]); k+=1
        if k>=n: break
    if not k: print('  NONE')
