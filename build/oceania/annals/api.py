"""python3 -I api.py titles.txt : fetch many en.wikipedia articles per request (API, 20 at a time), save as plain text in /tmp/w/wiki; prints missing titles and redirects"""
import sys,os,re,json,subprocess,time,html
T=[t.strip() for t in open(sys.argv[1]) if t.strip()]
D='/tmp/w/wiki/'
fn=lambda t:D+t.replace(' ','_').replace('/','%2F')+'.txt'
T=[t for t in dict.fromkeys(T) if not os.path.exists(fn(t))]
def clean(x):
    x=re.sub(r'<ref[^>/]*/>|<ref.*?</ref>|<!--.*?-->','',x,flags=re.S)
    x=re.sub(r'\[\[(?:File|Image|Category):[^\]]*\]\]','',x)
    x=re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]',r'\1',x)
    x=re.sub(r"'''?|<[^>]+>",'',x); x=re.sub(r'\{\{(?:lang|transl|transliteration|nowrap|circa|c\.|quote|blockquote)\|(?:[a-z-]{2,6}\|)?([^{}]*)\}\}',r'\1',x,flags=re.I)
    x=re.sub(r'\{\{convert\|([\d.,]+)\|([^|}]*)[^}]*\}\}',r'\1 \2',x)
    return html.unescape(x).replace('\u2019',"'")
i=0;todo=list(T)
while i<len(todo):
    b=todo[i:i+20]
    r=subprocess.run(['curl','-sS','--compressed','-m','60','-D','/home/user/oa/hdr.txt','-A','history-atlas-reader/1.0 (batch article reader; honours Retry-After)','--data-urlencode','titles='+'|'.join(b),'-d','action=query&format=json&prop=revisions&rvprop=content&rvslots=main&redirects=1&formatversion=2&maxlag=5','https://en.wikipedia.org/w/api.php'],capture_output=True,text=True)
    try: q=json.loads(r.stdout); q['query']
    except Exception:
        m=re.search(r'(?im)^retry-after: *(\d+)',open('/home/user/oa/hdr.txt').read()); w=int(m[1])+3 if m else 30
        print('wait',w,flush=True);time.sleep(w);continue
    Q=q['query'];mp={}
    for k in('normalized','redirects'):
        for m in Q.get(k,[]): mp[m['from']]=m['to']
    P={p['title']:p for p in Q['pages']}
    miss=[]
    for t in b:
        u=t
        while u in mp: u=mp[u]
        p=P.get(u)
        if not p or p.get('missing') or p.get('invalid'): print('MISSING',t,flush=True);continue
        if 'revisions' not in p: miss.append(t);continue
        if u!=t: print('REDIR',t,'->',u)
        open(fn(t),'w').write(clean(p['revisions'][0]['slots']['main']['content']))
    todo+= [t for t in miss if todo.count(t)<4]; i+=20; time.sleep(2);print(i,len(todo),flush=True)
print('done',len(T))
