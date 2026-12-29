import sys,re
for a in sys.argv[1:]:
    f,p,*n=a.split('~');n=int(n[0]) if n else 3
    try:x=re.sub(r'\s+',' ',open('/tmp/w/wiki/'+f.replace(' ','_')+'.txt').read())
    except Exception: print('NOFILE',f);continue
    print('##',f,p);last=-999;c=0
    for k in re.finditer(p,x):
        if k.start()-last<250: continue
        last=k.start();c+=1;print('  -',x[max(0,last-150):k.end()+190])
        if c>=n:break
