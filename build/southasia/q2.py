"""python3 -I q2.py < queries : like q.py but on prose only, whole sentences.  Title @@ regex @@ n"""
import sys,re
def prose(t):
    try: x=open('/tmp/w/wiki/'+t.replace(' ','_').replace('/','%2F')+'.txt').read()
    except Exception: return None
    for _ in range(6):
        y=re.sub(r'\{\{[^{}]*\}\}','',x)
        if y==x: break
        x=y
    x=re.sub(r'(?s)\{\|.*?\|\}','',x); x=re.split(r'\n==+ *(?:References|Bibliography|Further reading|External links|Sources|See also|Notes)',x)[0]
    x=re.sub(r'\[https?:\S+ ?([^\]]*)\]',r'\1',x); return re.sub(r'[ \t]+',' ',x)
def sents(x): return [s.strip() for s in re.split(r'(?<=[a-z0-9\)"”\]]\.)\s+(?=[A-Z"“])|\n+',x) if len(s.strip())>25]
if __name__=='__main__':
    for l in sys.stdin:
        a=[z.strip() for z in l.split('@@')]
        if len(a)<2: continue
        x=prose(a[0])
        if x is None: print('##',a[0],'MISSING'); continue
        print('##',a[0]); k=0
        for s in sents(x):
            if re.search(a[1],s): print(' -',s[:330]); k+=1
            if k>=int(a[2]): break
