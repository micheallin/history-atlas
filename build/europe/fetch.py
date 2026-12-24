"""usage: python3 -I fetch.py <titles.txt>  -> /tmp/w/wiki/<Title>.txt (plain text of English Wikipedia article)"""
import sys,subprocess,re,os,time,html
from html.parser import HTMLParser
class P(HTMLParser):
    def __init__(s): super().__init__(); s.o=[]; s.skip=0
    def handle_starttag(s,t,a):
        if t in('style','script','sup'): s.skip+=1
        if t in('p','li','tr','h2','h3','blockquote','br','dd'): s.o.append('\n')
        if t in('td','th'): s.o.append(' | ')
    def handle_endtag(s,t):
        if t in('style','script','sup') and s.skip: s.skip-=1
    def handle_data(s,d):
        if not s.skip: s.o.append(d.replace('\n',' '))
for t in open(sys.argv[1]).read().split('\n'):
    t=t.strip().replace(' ','_')
    if not t: continue
    f='/tmp/w/wiki/'+t.replace('/','%2F')+'.txt'
    if os.path.exists(f): continue
    u='https://en.wikipedia.org/wiki/'+__import__('urllib.parse').parse.quote(t,safe="(),'!:")
    r=subprocess.run(['curl','-sSL','--compressed','-A','Mozilla/5.0 atlas-check','-w','\n%{http_code}',u],capture_output=True,text=True)
    body,code=r.stdout.rsplit('\n',1)
    if code!='200': print('BAD',code,t); time.sleep(1); continue
    i=body.find('id="mw-content-text"'); j=body.find('id="References"'); 
    p=P(); p.feed(body[i:]); x=re.sub(r'[ \t]+',' ',''.join(p.o)); x=re.sub(r'\n\s*\n+','\n',x)
    open(f,'w').write(x); time.sleep(.4)
