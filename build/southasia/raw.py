"""python3 raw.py titles.txt : raw wikitext of English Wikipedia, one title per line -> /tmp/w/wiki"""
import sys,os,time,subprocess,urllib.parse,re
def get(t):
    for k in range(6):
        r=subprocess.run(['curl','-sSL','--compressed','-m','40','-A','atlas-check/1.0','-w','\n%{http_code}','https://en.wikipedia.org/w/index.php?action=raw&title='+urllib.parse.quote(t)],capture_output=True,text=True)
        b,c=r.stdout.rsplit('\n',1);time.sleep(3)
        if c=='200': return b
        if c=='404': break
        time.sleep(8)
    print('BAD',c,t,flush=True)
def clean(t):
    t=re.sub(r'<!--.*?-->','',t,flags=re.S);t=re.sub(r'<ref[^>]*?/>|<ref.*?</ref>','',t,flags=re.S)
    t=re.sub(r'\[\[(?:File|Image):[^\n]*','',t)
    t=re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]',r'\1',t);return re.sub(r"'''?|<[^>]+>|&nbsp;",' ',t)
for t in open(sys.argv[1]):
    t=t.strip().replace(' ','_');f='/tmp/w/wiki/'+t.replace('/','%2F')+'.txt'
    if not t or os.path.exists(f): continue
    b=get(t);n=0
    while b and n<3:
        m=re.match(r'\s*#REDIRECT\s*:?\s*\[\[([^\]|#]+)',b,re.I)
        if not m: break
        print('R',t,'->',m[1],flush=True);b=get(m[1].strip());n+=1
    if b: open(f,'w').write(clean(b))
print('DONE',flush=True)
