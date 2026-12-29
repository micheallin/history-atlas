"""Check a story against downloaded articles. python3 -I chkstory.py data.js id [from] [to] [all]
Per English sentence prints numbers/names missing from the card's own sources (∅), and the closest source passage when support is weak."""
import sys,re,json,subprocess,os,urllib.parse
A=json.loads(subprocess.check_output(['node','-e',"global.window={};eval(require('fs').readFileSync(process.argv[1],'utf8'));console.log(JSON.stringify(window.ATLAS_DATA[process.argv[2]]))",sys.argv[1],sys.argv[2]]))
lo=int(sys.argv[3]) if len(sys.argv)>3 else 0; hi=int(sys.argv[4]) if len(sys.argv)>4 else 999; ALL=len(sys.argv)>5
M='January February March April May June July August September October November December'.split()
stop=set('the and his her with from for him she who that this into its are was were after over under their them has have not but all one two they when will which had been more than only there out'.split())
NW=dict(zip('two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen'.split(),range(2,18)))
st=lambda w:re.sub(r'(ing|ed|es|s|e|ly)$','',w.lower())
C={}
def art(u):
    t=urllib.parse.unquote(u.split('/wiki/')[-1]); f='/tmp/w/wiki/'+t.replace('/','%2F')+'.txt'
    if t not in C:
        if not os.path.exists(f): C[t]=None; print('NOFILE',t)
        else:
            x=re.sub(r'\[\w{1,3}\]','',open(f).read()); i=x.rfind('References[edit]'); C[t]=re.sub(r'\s+',' ',x[:i] if i>2000 else x)
    return C[t] or ''
for i,e in enumerate(A['events']):
    if not lo<=i<=hi: continue
    k=list(e['src'])+[w['src'] for w in e.get('works',[])]
    X=[art(A['sources'][s]['url']) for s in dict.fromkeys(k)]; x=' '.join(X); xl=x.lower().replace(',','')
    SW=set(map(st,re.findall(r"[^\W\d_]{3,}",x)))
    d=e['date']; out=[]
    if d.get('d'):
        D,m=str(d['d']),M[d['m']-1]
        if not re.search(rf'(?<!\d){D}(st|nd|rd|th)?( of)? {m}|{m} {D}(?!\d)|(?<!\d){D}(–|-| and | to )\d+ {m}|\d(–|-| and | to ){D} {m}|{m} \d+(–|-| and ){D}(?!\d)',x): out.append(f'!! date {D} {m}')
    elif d.get('y') and str(abs(d['y'])) not in x: out.append('!! year')
    texts=[('d',e['d'][0])]+[('w',w['work'][0]+'. '+w['says'][0]+(' “'+(w['quote'][0] if isinstance(w['quote'],list) else w['quote'])+'”' if w.get('quote') else '')) for w in e.get('works',[])]
    ss=re.split(r'(?<=[.!?;]) (?=[A-Z“])',x)
    for tag,t in texts:
        for s in re.split(r'(?<=[.!?”]) (?=[A-Z“])',t):
            mis=[]
            for n in re.findall(r'\d[\d,]*',s):
                if n.replace(',','').rstrip() not in xl: mis.append(n)
            for a,b in re.findall(r'(?<!\d)(\d{1,2}) ('+'|'.join(M)+')',s):
                if not re.search(rf'(?<!\d){a}( {b}|(–|-| and | to )\d+ {b})|{b} {a}(?!\d)',x): mis.append(a+' '+b)
            for w in re.findall(r"(?<![.!?“] )(?<!^)\b[A-Z][^\W\d_]{3,}",s):
                if st(w) not in SW and w.lower() not in xl: mis.append(w)
            W={st(w) for w in re.findall(r"[^\W\d_]{4,}",s) if w.lower() not in stop}
            b=max(ss,key=lambda q:len(W&set(map(st,re.findall(r"[^\W\d_]{4,}",q))))/(6+len(W))-len(q)/3000) if ss else ''
            cov=len(W&set(map(st,re.findall(r"[^\W\d_]{4,}",b))))/max(1,len(W))
            if ALL or mis or cov<.27: out.append(f'  {tag} {"∅ "+", ".join(mis) if mis else ""} | {s}\n      ~{cov:.2f} {b[:190]}')
    if out: print(f'#{i} {e["id"]} {d}'); print('\n'.join(out))
