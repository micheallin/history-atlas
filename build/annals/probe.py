import sys;sys.path.insert(0,'/root/w/ann')
import ws,concurrent.futures as cf
T=sys.argv[1:]
with cf.ThreadPoolExecutor(3) as e:
    for t,x in zip(T,e.map(ws.raw,T)):print(t,len(x),x[:150].replace('\n','/') if len(x)<1500 else x[200:330].replace('\n','/'))
