import tj,sys
Y=tj.load();n=int(sys.argv[1])
for y in map(int,sys.argv[2:]):print(y,''.join(x for v,h,x in Y.get(y,[])).replace('\n','')[:n])
