import sys,re,os;sys.path.insert(0,'/root/w')
from clean import clean
def load(t):
    f='/root/w/wiki/'+t.replace(' ','_').replace('/','%2F')+'.txt'
    if not os.path.exists(f): return t,''
    b=open(f).read()
    if b[:9].lower()=='#redirect': return load(b.split('[[')[1].split(']]')[0].split('#')[0])
    return t,b
def text(b):
    b=re.sub(r'<ref[^>/]*/>|<ref.*?</ref>','',b,flags=re.S)
    for _ in range(6): b=re.sub(r'\{\{[^{}]*\}\}',lambda m:(' '+' '.join(x for x in m.group(0)[2:-2].split('|')[1:] if '=' not in x)+' ') if re.match(r'\{\{(circa|c\.|start|nowrap|lang|OldStyle|nbsp|date|quote|blockq)',m.group(0),re.I) else ' ',b)
    b=re.sub(r'\[\[(?:File|Image):[^\]]*\]\]','',b); b=re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]',r'\1',b); b=b.replace("''",'').replace('&nbsp;',' ')
    return re.sub(r'[ \t]+',' ',b)
W=set('the and of a in to for with is his at by from an on it as who their they has are after into that this its'.split())
def sents(t): return [x.strip() for x in re.split(r'(?<=[.!?])\s+(?=[A-Z"“(])|\n',t) if len(x)>40]
if __name__=='__main__':
    n=int(sys.argv[2]) if len(sys.argv)>2 else 2; only=sys.argv[3].split(',') if len(sys.argv)>3 else None
    for l in open(sys.argv[1]):
        p=l.rstrip('\n').split('|')
        if len(p)<8 or (only and p[0] not in only): continue
        y=p[0].lstrip('-').rstrip('ab'); t,b=load(p[3]); kw={w for w in re.findall(r"[a-z']{4,}",(p[4]+' '+p[6]).lower())}-W
        S=sents(text(b)); r=[]
        for i,s in enumerate(S):
            sc=sum(w[:6] in s.lower() for w in kw)+(4 if re.search(r'\b'+y+r'\b',s) else 0)
            r.append((sc,-i,s))
        r.sort(reverse=True); print(f'## {p[0]}/{p[1]}/{p[2]} [{t}] {len(b)} :: {p[6]}'); [print('   -',s[:330]) for sc,_,s in r[:n]]
