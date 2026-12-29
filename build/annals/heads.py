import sys,re,tj
Y=tj.load();n=int(sys.argv[1]);lim=int(sys.argv[2])
for y in map(int,sys.argv[3:]):
    o=[]
    for v,h,x in Y.get(y,[]):
        for p in re.split(r'\n|(?<=。)(?=[春夏秋冬][，十正二三四五六七八九])',x):
            p=re.sub(r'\s|^\d+|-{3,}','',p)
            if len(p)>5:o.append(p[:n])
    print(y,'／'.join(o)[:lim])
