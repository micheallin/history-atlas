"""like fetch.py but retries 429 with back-off; python3 -I fetch2.py titles.txt"""
import sys,os,time,subprocess,urllib.parse
sys.argv=[sys.argv[0]]+sys.argv[1:]
src=open('/tmp/w/b/fetch.py').read(); ns={}
exec(src[src.index('import sys'):src.index('for t in open')],ns); P=ns['P']; import re
gap=1.0
todo=[t.strip().replace(' ','_') for t in open(sys.argv[1]) if t.strip()]
for t in todo:
    f='/tmp/w/wiki/'+t.replace('/','%2F')+'.txt'
    if os.path.exists(f): continue
    u='https://en.wikipedia.org/wiki/'+urllib.parse.quote(t,safe="(),'!:")
    for k in range(6):
        r=subprocess.run(['curl','-sSL','--compressed','-A','Mozilla/5.0 atlas-check','-w','\n%{http_code}',u],capture_output=True,text=True)
        body,code=r.stdout.rsplit('\n',1)
        if code!='429': break
        time.sleep(8*(k+1))
    if code!='200': print('BAD',code,t,flush=True); continue
    i=body.find('id="mw-content-text"'); p=P(); p.feed(body[i:]); x=re.sub(r'[ \t]+',' ',''.join(p.o)); x=re.sub(r'\n\s*\n+','\n',x)
    open(f,'w').write(x); time.sleep(gap)
print('done')
