"""python3 -I batch.py titles.txt : wikitext of many articles per request (MediaWiki API, 20 titles each), stripped to plain text"""
import sys,re,os,json,time,subprocess,urllib.parse,html
D='/tmp/w/wiki/';fn=lambda t:D+t.replace(' ','_').replace('/','%2F')+'.txt'
T=[t.strip().replace('_',' ') for t in open(sys.argv[1]) if t.strip()];T=[t for t in dict.fromkeys(T) if not os.path.exists(fn(t))]
def clean(x):
    x=re.sub(r'<!--.*?-->','',x,flags=re.S);x=re.sub(r'<ref[^>/]*/>','',x);x=re.sub(r'<ref.*?</ref>','',x,flags=re.S)
    x=re.sub(r'\{\{(?:lang|transl|translit|lang-\w+)\|(?:[^{}|]*\|)*([^{}|]*)\}\}',r'\1',x);x=re.sub(r'\{\{(?:circa|c\.|ca\.?)\|?(\d*)[^{}]*\}\}',r'c. \1',x)
    x=re.sub(r'\{\{(?:nihongo|convert|cvt)\|([^{}|]*)\|?([^{}|]*)[^{}]*\}\}',r'\1 \2',x)
    x=re.sub(r'\{\{(?:sfnp?|efn|r|cite|cn|citation|refn|harv|rp|snd)[^{}]*\}\}','',x,flags=re.I)
    x=re.sub(r'\[\[(?:File|Image|Category):[^\[\]]*(?:\[\[[^\]]*\]\][^\[\]]*)*\]\]','',x)
    x=re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]',r'\1',x);x=re.sub(r'\[https?:\S+ ?([^\]]*)\]',r'\1',x)
    x=re.sub(r"'''?|</?[a-z][^>]*>",'',x);x=x.replace('{{nbsp}}',' ').replace('{{','').replace('}}','')
    return re.sub(r'[ \t]+',' ',html.unescape(x)).replace('\xa0',' ')
i=0
while i<len(T):
    q=T[i:i+10]
    r=subprocess.run(['curl','-sS','--compressed','-m','60','-A','atlas-check/1.0','-w','\n%header{retry-after}|%{http_code}','https://en.wikipedia.org/w/api.php','--data-urlencode','action=query','--data-urlencode','prop=revisions','--data-urlencode','rvprop=content','--data-urlencode','rvslots=main','--data-urlencode','redirects=1','--data-urlencode','format=json','--data-urlencode','formatversion=2','--data-urlencode','titles='+'|'.join(q),'-G'],capture_output=True,text=True)
    b,c=r.stdout.rsplit('\n',1) if '\n' in r.stdout else ('','0')
    ra,_,c=c.rpartition('|')
    if c!='200': print('HTTP',c,r.stderr[:200],ra,flush=True);time.sleep(max(20,int(ra) if ra.isdigit() else 20));i0=i;tries=globals().get('tries',0)+1; 
    if c!='200':
        if tries>200: break
        continue
    j=json.loads(b)['query'];rd={}
    for k in j.get('normalized',[])+j.get('redirects',[]): rd[k['from']]=k['to']
    pg={p['title']:p for p in j['pages']}
    for t in q:
        u=t
        for _ in range(4): u=rd.get(u,u)
        p=pg.get(u)
        if p and 'revisions' in p: open(fn(t),'w').write(clean(p['revisions'][0]['slots']['main']['content']))
        elif p and p.get('missing'): print('MISSING',t,flush=True)
        else: print('NODATA',t,flush=True)
    i+=10;time.sleep(10)
print('done',len(T))
