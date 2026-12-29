"""python3 -I fw.py titles.txt : batch-download article wikitext from en.wikipedia (20 per request), strip markup -> /tmp/w/wiki/<Title>.txt"""
import sys,subprocess,json,re,os,time
def clean(x):
    x=re.sub(r'<!--.*?-->','',x,flags=re.S);x=re.sub(r'<ref[^>/]*/>','',x);x=re.sub(r'<ref[^>]*>.*?</ref>','',x,flags=re.S)
    x=re.sub(r'\{\{(?:sfnm?|efn|cn|citation needed|refn|r|rp|cite)[|}][^{}]*(?:\{\{[^{}]*\}\}[^{}]*)*\}?\}?','',x,flags=re.I)
    x=re.sub(r'\[\[(?:File|Image):[^\[\]]*(?:\[\[[^\]]*\]\][^\[\]]*)*\]\]','',x)
    x=re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]',r'\1',x);x=re.sub(r"'{2,}",'',x);x=re.sub(r'\[https?:\S+ ?([^\]]*)\]',r'\1',x)
    return x.replace('&nbsp;',' ').replace('&ndash;','–')
T=[t.strip() for t in open(sys.argv[1]) if t.strip()]
T=[t for t in T if not os.path.exists('/tmp/w/wiki/'+t.replace(' ','_').replace('/','%2F')+'.txt')]
for i in range(0,len(T),20):
    b=T[i:i+20]
    for a in range(3):
        r=subprocess.run(['curl','-sS','--compressed','-A','atlas-check/1.0','https://en.wikipedia.org/w/api.php','--data-urlencode','titles='+'|'.join(b),'-d','action=query&prop=revisions&rvprop=content&rvslots=main&redirects=1&format=json&formatversion=2&maxlag=5'],capture_output=True,text=True)
        try: q=json.loads(r.stdout)['query'];break
        except Exception: time.sleep(20)
    else: print('FAILED',b);continue
    time.sleep(6);m={}
    for k in('normalized','redirects'):
        for z in q.get(k,[]): m[z['from']]=z['to']
    P={p['title']:p for p in q['pages']}
    for t in b:
        u=t
        while u in m:u=m[u]
        p=P.get(u)
        if not p or 'revisions' not in p: print('MISSING',t);continue
        if u!=t: print('->',t,'=',u)
        open('/tmp/w/wiki/'+t.replace(' ','_').replace('/','%2F')+'.txt','w').write(clean(p['revisions'][0]['slots']['main']['content']))
