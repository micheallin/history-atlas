import re,sys
from chk import G,norm,ST
thr=float(sys.argv[1]); L=int(sys.argv[2]); n=k=0
S={}
def sents(a):
    if a not in S:
        t=G(a) or ''
        t=re.sub(r'\{\{[^{}]{0,300}\}\}',' ',t); t=re.sub(r'<ref.*?(</ref>|/>)',' ',t,flags=re.S); t=re.sub(r'\s+',' ',t)
        S[a]=re.split(r'(?<=[.!?])\s+(?=[A-Z0-9*|"(])|(?=\| \d{3,4} \|)|(?= \* )',t)
    return S[a]
def W(s): return {norm(w) for w in re.findall(r"[^\W_]+(?:['’][^\W_]+)?",s)}-{''}
for f in sys.argv[3:]:
    print('=====',f)
    for l in open(f):
        l=l.rstrip('\n')
        if not l.strip() or l.startswith('none|'): continue
        r=l.split('|'); n+=1
        y=re.match(r'~?(\d+)',r[0]).group(1)
        cl=r[2]+'. '+r[4]
        cw={w for w in W(cl) if len(w)>2 and w not in ST and w!=y}
        allw=set(); best=(-1,'')
        for a in r[6].split():
            ss=sents(a)
            for i,s in enumerate(ss):
                allw|=W(s)
                if re.search(rf'(?<!\d){y}(?!\d)',s):
                    win=' '.join(ss[max(0,i-2):i+3]); sc=len(cw&W(win))/max(1,len(cw))
                    s1=len(cw&W(s))
                    if (sc+0.02*s1)>best[0]: best=(sc+0.02*s1,(ss[i-1][-90:]+' ' if i else '')+s,sc)
        miss=[w for w in re.findall(r"[^\W_]+",cl) if (w[0].isupper() or w[0].isdigit()) and norm(w) not in allw and w.lower() not in ST and w.lower() not in allw]
        sc=best[2] if len(best)>2 else 0
        if sc<thr:
            k+=1
            s=best[1]
            if len(s)>L:
                p=s.find(y); s=s[max(0,p-L//2):p+L//2]
            print(f"{r[0]}|{r[2]}: {r[4]}  ∅{' '.join(miss)}\n   > {s}")
print(n,k)
