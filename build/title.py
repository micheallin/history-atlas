import sys,json,time,urllib.request,urllib.parse,urllib.error
def get(p):
    u='https://en.wikipedia.org/w/api.php?'+urllib.parse.urlencode(p)
    for k in range(4):
        try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'atlas-check/1.0'}),timeout=30))
        except urllib.error.HTTPError as e:
            w=int(e.headers.get('Retry-After') or 10); print('429 wait',w,file=sys.stderr); time.sleep(min(w,45))
if __name__=='__main__':
    T=[l.strip() for l in sys.stdin if l.strip()]
    for i in range(0,len(T),50):
        d=get(dict(action='query',prop='pageprops',ppprop='disambiguation',redirects=1,format='json',formatversion=2,titles='|'.join(T[i:i+50])))
        for r in d['query'].get('redirects',[]): print('->',r['from'],'=>',r['to'],r.get('tofragment',''))
        for p in d['query']['pages']:
            if p.get('missing') or p.get('pageprops'): print('!!','missing' if p.get('missing') else 'disambig',p['title'])
        time.sleep(1)
