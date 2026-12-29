"""python3 -I lead.py titles.txt [chars]: print each article's lead"""
import sys,re
n=int(sys.argv[2]) if len(sys.argv)>2 else 1100
for t in open(sys.argv[1]):
    t=t.strip()
    if not t: continue
    try:x=open('/tmp/w/wiki/'+t.replace(' ','_').replace('/','%2F')+'.txt').read()
    except Exception: continue
    x=x.split('\n==')[0]
    for _ in range(8):
        y=re.sub(r'\{\{[^{}]*\}\}','',x)
        if y==x:break
        x=y
    x=re.sub(r'\{\|.*?\|\}','',x,flags=re.S);x=re.sub(r'\s+',' ',x).strip()
    print('##',t,':',x[:n])
