import sys,subprocess,re,html
for t in open(sys.argv[1]).read().split():
    p='/tmp/w/wiki/'+t.replace('/','_')+'.txt'
    r=subprocess.run(["curl","-sL","https://en.wikipedia.org/wiki/"+__import__("urllib.parse").parse.quote(t)],capture_output=True,text=True).stdout
    import time
    for k in range(5):
        if 'mw-content-text' in r: break
        time.sleep(4+4*k); r=subprocess.run(['curl','-sL','https://en.wikipedia.org/wiki/'+__import__('urllib.parse').parse.quote(t)],capture_output=True,text=True).stdout
    r=re.sub(r'(?s)<(style|script).*?</\1>','',r)
    m=r.find('id="mw-content-text"'); r=r[m:]
    r=re.sub(r'(?s)<sup[^>]*reference.*?</sup>','',r)
    r=re.sub(r'</(p|li|tr|h\d|blockquote|div)>','\n',r); r=html.unescape(re.sub('<[^>]+>','',r)); r=re.sub(r'\n\s*\n+','\n',r)
    open(p,'w').write(r); print(t,len(r))
