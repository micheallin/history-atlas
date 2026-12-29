import sys;sys.path.insert(0,'/root/w/ann');import ws,time,re
for t in sys.argv[1:]:
    x=ws.raw(t,'zh.wikipedia.org')
    m=re.match(r'\s*#(?:REDIRECT|重定向)\s*:?\s*\[\[([^\]|#]+)',x,re.I)
    if m: x=ws.raw(m[1],'zh.wikipedia.org'); open('ws/'+t.replace('/','_')+'@zh','w').write(x)
    print(len(x),t,m and m[1],flush=True)
