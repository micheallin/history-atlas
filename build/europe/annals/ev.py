"""python3 -I ev.py file [n] [from to] : each entry's sentence + the n best matching sentences of its article(s), to check the claim"""
import sys,re,os,math
from collections import Counter
N=int(sys.argv[2]) if len(sys.argv)>2 else 3; a0=int(sys.argv[3]) if len(sys.argv)>3 else -9999; b0=int(sys.argv[4]) if len(sys.argv)>4 else 9999
stop=set('the a an of and to in on at is are was were his her its their for with by from as that this it he she they be has have had who whom which not but or no new first king emperor pope duke battle after before over into out up one two about'.split())
st=lambda w:re.sub(r'(ing|ed|es|s|e)$','',w.lower())
def toks(s): return [st(w) for w in re.findall(r"[A-Za-zÀ-ž0-9]+",s) if w.lower() not in stop and len(w)>2]
for l in open(sys.argv[1]):
    p=l.rstrip('\n').split('|')
    if len(p)<7 or p[0]=='none' or not a0<=int(p[0])<=b0: continue
    S=[]
    for t in p[3].split(';;'):
        f='/tmp/w/wiki/'+t.strip().replace(' ','_').replace('/','%2F')+'.txt'
        if not os.path.exists(f): print(p[0],'NOFILE',t); continue
        x=open(f).read()
        for para in x.split('\n'):
            para=re.sub(r'\[edit\]|\s+',' ',para)
            if len(para)<50 and '|' not in para: continue
            for s in re.split(r'(?<=[a-z\)\]0-9]\.) (?=[A-Z])',para):
                if 25<len(s) and not re.search(r'ISBN|doi:|Archived|Retrieved|^↑|^id=|pp\. |Press|\(in [A-Z]|House of|languages Add|Search Search|eds?\.\)|\(\d{4}\)\.',s): S.append(re.sub(r'\([^()]*(?:IPA|romanized|pronounc|ˈ|:)[^()]*\)','',s).strip())
    if not S: continue
    df=Counter(w for s in S for w in set(toks(s))); q=set(toks(p[5]))|{p[0]}; n=len(S)
    miss=[w for w in q if w not in df]
    sc=[]
    for i,s in enumerate(S):
        ts=set(toks(s)); v=sum(math.log(1+n/df[w]) for w in q&ts)
        sc.append((v/(1+len(ts)/40)+ (1.2 if i<6 else 0),i,s))
    top=sorted(sorted(sc,reverse=True)[:N],key=lambda z:z[1])
    print(f"\n■{p[0]}-{p[1]}-{p[2]} [{p[3]}] {p[5]}  ∅{','.join(miss)}")
    for _,_,s in top:
        if len(s)>270:
            m=[h.start() for w in q for h in re.finditer(re.escape(w),s.lower())]; c=sorted(m)[len(m)//2] if m else 0; s='…'+s[max(0,c-135):c+135]+'…'
        print('  -',s)
