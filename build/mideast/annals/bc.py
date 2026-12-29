# bc.py FROM TO n maxlen lists... : evidence for missing BC years (page-independent, needs BC marker, ranges a-b BC handled)
import sys,re,subprocess
from ck import *
a,b,n,mx=map(int,sys.argv[1:5]); pages=[]
for f in sys.argv[5:]: pages+=[l.strip() for l in open(f) if l.strip()]
out=subprocess.run(['node','gap.js',str(a),str(b)],capture_output=True,text=True).stdout.split('missing')[1].split(); miss=set()
for r in out:
    x=r.split('..'); miss|=set(range(int(x[0]),int(x[-1])+1))
bad=re.compile(r'ISBN|Press\b|pp\.|Category:|\bvol\.|Journal|File:|https?:|Publish|JSTOR|\bdoi\b|University of|Retrieved|Routledge|Brill|\b(1[89]|20)\d\d\b',re.I)
key=re.compile(r'\b(captur|conquer|defeat|treaty|battle|revolt|rebel|earthquake|built|found|complet|depos|kill|execut|died|death|siege|besieg|appoint|succeed|invad|murder|assassin|campaign|famine|peace|became|crown|sack|tribute|annex|eclipse|plague)',re.I)
seen=set();Y={}
for t in dict.fromkeys(pages):
    t,bb=load(t)
    if t in seen or len(bb)<400 or '<!DOCTYPE' in bb[:200]: continue
    seen.add(t); bb=re.split(r'==+ ?(References|Bibliography|Sources|Further reading|Notes|Footnotes) ?==+',bb)[0]
    bb=bb.replace('&nbsp;',' ').replace('{{nbsp}}',' ').replace('&ndash;','–')
    for s in sents(text(bb)):
        if len(s)>900 or bad.search(s): continue
        hit={}
        for m in re.finditer(r'(?<![\d,.])(\d{1,3})(?:\s*(?:[–/-]|or|and|to)\s*(\d{1,3}))?\s*BCE?\b',s):
            p=int(m.group(1)); q=m.group(2)
            hit[p]=m.start()
            if q:
                q=int(q); 
                if len(str(q))<len(str(p)) : q=int(str(p)[:len(str(p))-len(str(q))]+str(q))
                hit[q]=m.start()
        # bare "In 312," in BC-only pages
        for m in re.finditer(r'\b(?:[Ii]n|[Bb]y|of|early|late|spring|summer|autumn|winter|January|February|March|April|May|June|July|August|September|October|November|December) (\d{2,3})(?=[,.;: )]|/\d)(?!\s*(?:AD|CE|men|km|ships|talents|years|days|cities|m\b|miles))',s): hit.setdefault(int(m.group(1)),m.start())
        for y,i in hit.items():
            if -y in miss:
                sc=2*len(set(k.lower() for k in key.findall(s))) + (2 if re.search(r'\b(In|in|On|By|spring|summer|autumn|winter|early|late|[JFMASOND][a-z]+) (of )?%d'%y,s) else 0) - (1 if len(s)>400 else 0) - (3 if len(hit)>3 else 0)-(3 if re.search(r'\br\.|reign',s[max(0,i-15):i+5]) else 0)
                Y.setdefault(-y,[]).append((sc,t,s[max(0,i-mx//2):i+mx//2].strip('*| ')))
for y in sorted(miss):
    if y not in Y: continue
    print('#',y); c=set();k=0
    for sc,t,s in sorted(Y[y],key=lambda x:-x[0]):
        if t in c: continue
        c.add(t);k+=1;print(f' [{t}]',s)
        if k>=n: break
print('NONE',[y for y in sorted(miss) if y not in Y])
