import re,sys
def clean(t):
    t=re.sub(r'<!--.*?-->|<ref[^>]*/>|<ref.*?</ref>','',t,flags=re.S)
    for _ in range(4): t=re.sub(r'\{\{[^{}]*\}\}','',t)
    t=re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]',r'\1',t); t=re.sub(r"'{2,}|</?\w[^>]*>",'',t); t=re.sub(r'\[https?:\S+ ?([^\]]*)\]',r'\1',t)
    return t
def ev(y,c,n=99,w=170):
    try:t=open(f'/root/w/ann/ws/{y} in {c}@en').read()
    except: return ['NOFILE']
    t=clean(t)
    m=re.search(r'\n==+ *(Events|Notable events|Events in[^=]*)[^=]*==+',t); s=t[m.end():] if m else t
    k=re.search(r'\n== *(Births|Deaths|Establishments|See also|References|Film|Statistics|Popular|Sport|Music|Television|Awards|Literature|Art|Nobel|Holidays)',s); s=s[:k.start()] if k else s
    mon='';o=[]
    for l in s.split('\n'):
        h=re.match(r'=+ *([^=]+?) *=+',l)
        if h: mon=h[1][:12];continue
        l=l.strip('*# :').strip()
        if len(l)>14 and not l.startswith(('|','{','}','!','File:','Image:')): o.append(l[:w])
    return o[:n]
if __name__=='__main__':
    c=sys.argv[1];a,b=map(int,sys.argv[2].split('-'));n=int(sys.argv[3]) if len(sys.argv)>3 else 99
    for y in range(a,b+1):
        print('#',y,' || '.join(ev(y,c,n)))
