"""python3 batch.py titles.txt : wikitext of many pages per request through api.php (much faster than raw.py)"""
import sys,os,json,subprocess,time
f0=sys.argv[1]
src=open('/home/user/sea/raw.py').read().split('for t in open')[0]; exec(src)
T=[x.strip() for x in open(f0) if x.strip()]
fn=lambda t:'/tmp/w/wiki/'+t.replace(' ','_').replace('/','%2F')+'.txt'
T=[t for t in dict.fromkeys(T) if not os.path.exists(fn(t))]
N=20
def call(ts):
    for k in range(12):
        r=subprocess.run(['curl','-sSL','-w','\n%{http_code} %header{retry-after}','--compressed','-m','60','-A','atlas-check/1.0','-G','https://en.wikipedia.org/w/api.php','--data-urlencode','titles='+'|'.join(ts),'-d','action=query&format=json&formatversion=2&prop=revisions&rvprop=content&rvslots=main&redirects=1&maxlag=5'],capture_output=True,text=True)
        body,code=r.stdout.rsplit('\n',1)
        try: j=json.loads(body)
        except Exception: ra=(code.split()+['',''])[1];print('retry',code,flush=True);time.sleep(int(ra)+3 if ra.isdigit() else 25);continue
        if 'query' in j: return j
        time.sleep(6)
    return None
i=0
while i<len(T):
    ts=T[i:i+N];i+=N;j=call(ts)
    if not j: print('FAIL',ts[0],flush=True);continue
    q=j['query'];m={}
    for r in q.get('normalized',[])+q.get('redirects',[]): m[r['from']]=r['to']
    P={p['title']:p for p in q['pages']}
    for t in ts:
        u=t.replace('_',' ')
        for _ in range(3): u=m.get(u,u)
        p=P.get(u)
        if p and p.get('revisions'): open(fn(t),'w').write(clean(p['revisions'][0]['slots']['main']['content']))
        else: print('BAD','missing' if p and p.get('missing') else 'nocontent',t,flush=True)
    time.sleep(8)
print('DONE',flush=True)
