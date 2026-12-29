"""python3 -I chk2.py file.txt : writes file.ok (month/day dropped where the cited article does not give them) and prints only entries needing a look, with better sources from the corpus"""
import sys,re,os,glob,collections
F=sys.argv[1];only=set(sys.argv[2].split(',')) if len(sys.argv)>2 else None
M='January February March April May June July August September October November December'.split()
stop=set('the a an of in on at to and is his her with by as from for him he she who that this into it its are be becomes about was were after over under their them has have not but one two new king first people year years between more than'.split())
st=lambda w:re.sub(r'(ing|ed|es|s|e)$','',w)
ws=lambda s:{st(w) for w in re.findall(r"[a-zà-ÿ]{3,}",s.lower())}
X={}
for f in glob.glob('/tmp/w/wiki/*.txt'):
    x=open(f).read();x=re.sub(r'\{\{(?:cite|Cite|sfn|efn|short desc)[^{}]*\}\}|<ref.*?</ref>','',x,flags=re.S);X[os.path.basename(f)[:-4]]=re.sub(r'\s+',' ',x)
IDX=collections.defaultdict(list)
for t,x in X.items():
    for k in re.finditer(r'(?<!\d)(\d{3,4})(?![\d,])',x): IDX[k[1]].append((t,k.start()))
def best(W,y,ts=None,n=1):
    c=[]
    for t,p in IDX.get(y,[]):
        if ts and t not in ts: continue
        s=X[t][max(0,p-150):p+170]
        if re.search(r'ISBN|doi|Retrieved|access-date|University Press',s): continue
        c.append((len(W&ws(s)),t,s))
    c.sort(key=lambda q:-q[0]);u=[];o=[]
    for q in c:
        if q[1] not in u:u.append(q[1]);o.append(q)
        if len(o)>=n:break
    return o
out=[];cnt=0
for l in open(F):
    l=l.rstrip('\n');p=l.split('|')
    if p[0]=='none': out.append(l);continue
    y,m,d,t,et,zt,en,zh=p[:8];ts=[x.strip().replace(' ','_').replace('/','%2F') for x in t.split(';;')]
    W={st(w) for w in re.findall(r'[a-zà-ÿ]{3,}',(en+' '+et).lower()) if w not in stop};yy=y.lstrip('-')
    x=' '.join(X.get(q,'') for q in ts);why=''
    if any(q not in X for q in ts): why='NOFILE '
    if x and m:
        a=re.search(r'(\d+(st|nd|rd|th)? )?'+M[int(m)-1]+r'( \d+(st|nd|rd|th)?,?)?( of|,)? '+yy+r'\b',x);iso=re.search(r'\b'+yy+r'[-|]0?'+m+r'[-|]0?'+(d or r'\d+')+r'\b',x)
        dd=d and re.search(r'\b'+d+r'(st|nd|rd|th)? (of )?'+M[int(m)-1]+r'|'+M[int(m)-1]+r' '+d+r'\b',x)
        yp=re.match(r'\d{4}_in_',ts[0]) and M[int(m)-1] in x
        if d and not dd and not iso: why+='day! ';p[2]=''
        if not(a or iso or dd or yp): p[1]=p[2]=''
    b=best(W,yy,set(ts)) if x else []
    if x and not b: why+='YEAR! '
    elif b and b[0][0]<3: why+='weak '
    out.append('|'.join(p));
    if not why or (only and y not in only): cnt+=1;continue
    if "NOFILE" in why: print("NF",y,t); continue
    print(f"#{y} {t}: {why}{en}")
    if b: print('  *',b[0][2][95:235])
    if not b or b[0][0]<4:
        for n,tt,s in best(W,yy,None,1):
            if tt not in ts and n>=3: print('   ?',n,tt,'~',s[80:230])
open(F.replace('.txt','.ok'),'w').write('\n'.join(out)+'\n');print('fine',cnt,'of',len(out))
