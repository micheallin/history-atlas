"""python3 -I slow.py titles.txt [en|zhs] : polite page-by-page download (one request every 2.5 s, stops for good after 3 refusals)"""
import sys,time,subprocess,os,urllib.parse,re
exec(open('/home/user/sea/fetch.py').read().split('for t in open')[0])
mode=sys.argv[2] if len(sys.argv)>2 else 'en'
host,d={'en':('en.wikipedia.org','/tmp/w/wiki/'),'zhs':('zh.wikisource.org','/tmp/w/wk/')}[mode];bad=0
for t in open(sys.argv[1]):
    t=t.strip().replace(' ','_');f=d+t.replace('/','%2F')+'.txt'
    if not t or os.path.exists(f): continue
    r=subprocess.run(['curl','-sSL','--compressed','-m','30','-A','Mozilla/5.0 atlas-check','-w','\n%{http_code}','https://'+host+'/wiki/'+urllib.parse.quote(t,safe="(),'!:")],capture_output=True,text=True)
    body,code=r.stdout.rsplit('\n',1)
    if code=='200':
        p=P();p.feed(body[body.find('id="mw-content-text"'):]);x=re.sub(r'[ \t]+',' ',''.join(p.o));open(f,'w').write(re.sub(r'\n\s*\n+','\n',x))
    else:
        print('BAD',code,t,flush=True)
        if code=='429':
            bad+=1;time.sleep(60)
            if bad>=6: print('stopping, rate limited');break
    time.sleep(5)
print('done')
