# idx.py from to n maxlen [pagelist] : candidate sentences per missing year from cached pages
import sys,re,os,glob,subprocess,json
from ck import text,sents
a,b,n,mx=map(int,sys.argv[1:5]); pages=set()
for f in sys.argv[5:]: pages|={l.strip() for l in open(f) if l.strip()}
bc=a<0
cache={}; Y={}
def files():
    from ck import load
    for p in sorted(pages):
        t,bb=load(p)
        if len(bb)>400 and '<!DOCTYPE' not in bb[:200]: yield t,bb
out=subprocess.run(['node','gap.js',str(a),str(b)],capture_output=True,text=True).stdout.split('missing')[1].split()
miss=set()
for r in out:
    x=r.split('..'); miss|=set(range(int(x[0]),int(x[-1])+1))
bad=re.compile(r'ISBN|Press\b|pp\.|Category:|\bvol\.|Journal|File:|https?:|Publish|JSTOR|\bdoi\b|University of|Retrieved|Routledge|Brill|^\*? ?\w+, \w+\.? \(\d{4}\)',re.I)
seen=set()
for t,bb in files():
    if t in seen: continue
    seen.add(t); bb=re.split(r'==+ ?(References|Bibliography|Sources|Further reading|Notes) ?==+',bb)[0]
    for s in sents(text(bb)):
        if bad.search(s) or len(s)>700: continue
        ys={int(x) for x in re.findall(r'(?<![\d,])(\d{3,4})(?![\d,]|\s*(?:km|men|people|ships|BC|BCE|miles|feet|troops|cannon|soldiers|horse))',s)} if not bc else {-int(x) for x in re.findall(r'(?<![\d,])(\d{1,4})(?= ?(?:BC|–\d+ BC))',s)}
        for y in ys&miss:
            sc=0
            if re.search(r'\b(captur|conquer|defeat|sign|treaty|battle|revolt|rebel|earthquake|built|found|complet|depos|kill|execut|died|siege|besieg|appoint|succeed|invad|murder|assassin|plague|famine|fire|peace|open|arriv|became)',s,re.I): sc+=3
            if re.search(r'\b(In|On|By|early|late|spring|summer|autumn|winter|January|February|March|April|May|June|July|August|September|October|November|December) (of )?(\d+ )?%d'%abs(y),s): sc+=2
            if len(ys)>2: sc-=2
            if len(s)>300: sc-=1
            Y.setdefault(y,[]).append((sc,t,s.strip('*| ')))
no=[]
for y in sorted(miss):
    if y not in Y: no.append(y); continue
    print('#',y); c={}
    for sc,t,s in sorted(Y[y],key=lambda x:-x[0]):
        if c.get(t,0)>=1: continue
        c[t]=1; i=re.search(str(abs(y)),s).start(); st=max(0,i-mx//2) if len(s)>mx else 0
        print(f' [{t}]',s[st:st+mx])
        if len(c)>=n: break
print('NONE',no)
