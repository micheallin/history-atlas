import sys,os,time,re,json,urllib.request,urllib.parse,urllib.error
D='/root/w/ann/ws/'
def raw(t):
    h='en'
    if t[:3] in('zh:','ja:'): h=t[:2];t=t[3:]
    for a in range(8):
        try:return urllib.request.urlopen(urllib.request.Request(f'https://{h}.wikipedia.org/w/index.php?'+urllib.parse.urlencode({'title':t,'action':'raw'}),headers={'User-Agent':'atlas-check/1.0'}),timeout=25).read().decode()
        except urllib.error.HTTPError as e:
            if e.code==404:return ''
            ra=e.headers.get('Retry-After') or '10'; print('  429' if e.code==429 else e.code,ra,flush=True); time.sleep((int(ra) if ra.isdigit() else 10)+2)
        except Exception as e: print(e,flush=True);time.sleep(5)
    return None
f='/root/w/p46/red_en.json'
for t in open(sys.argv[1]).read().split('\n'):
    p=D+(t[3:]+'@'+t[:2] if t[:3] in('zh:','ja:') else t.replace('/','_')+'@en')
    if not t or (os.path.exists(p) and os.path.getsize(p)>300): continue
    x=raw(t);u=t;time.sleep(1.2)
    for _ in range(2):
        m=re.match(r'\s*#(?:REDIRECT|重定向|転送)\s*:?\s*\[\[([^\]|#]+)',x or '',re.I)
        if m: u=(t[:3] if t[:3] in('zh:','ja:') else '')+m[1].strip(); x=raw(u);time.sleep(1.2)
    if x: open(p,'w').write(x)
    if u!=t:
        o=json.load(open(f)) if os.path.exists(f) else {}; o[t]=u; json.dump(o,open(f,'w'),ensure_ascii=False)
    print(len(x or ''),t,'->'+u if u!=t else '',flush=True)
print('DONE')
