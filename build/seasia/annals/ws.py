import sys,subprocess,json,time,os
for t in sys.argv[1:]:
    f='/tmp/w/wk/'+t.replace('/','%2F')+'.txt'
    if os.path.exists(f): continue
    for a in range(5):
        r=subprocess.run(['curl','-sS','--compressed','-A','atlas-check/1.0','-G','https://zh.wikisource.org/w/api.php','--data-urlencode','titles='+t,'-d','action=query&prop=revisions&rvprop=content&rvslots=main&redirects=1&format=json&formatversion=2'],capture_output=True,text=True)
        try:q=json.loads(r.stdout);break
        except Exception: time.sleep(6*(a+1))
    else: print('fail',t);continue
    p=q['query']['pages'][0]
    if 'revisions' not in p: print('missing',t);continue
    s=p['revisions'][0]['slots']['main']['content'];open(f,'w').write(s);print(t,len(s));time.sleep(2)
