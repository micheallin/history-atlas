import sys,re,glob
# lines: Title-glob ~ regex [~ n]
for l in sys.stdin:
    a=[x.strip() for x in l.rstrip('\n').split('~')]
    if len(a)<2: continue
    n=int(a[2]) if len(a)>2 else 2;k=0
    fs=glob.glob('/tmp/w/wiki/'+a[0].replace(' ','_').replace('/','%2F')+'.txt')
    print('##',a[0],'|',a[1],'' if fs else 'NOFILE')
    for f in fs:
        x=open(f).read().replace('\n',' ')
        for m in list(re.finditer(a[1],x,re.I))[:n]:
            if k>=n:break
            k+=1;print('  ',f.split('/')[-1][:-4][:30],'~',x[max(0,m.start()-110):m.end()+150])
