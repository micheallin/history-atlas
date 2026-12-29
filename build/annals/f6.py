import sys;sys.path.insert(0,'/root/w/ann')
import ws,time,concurrent.futures as cf
from prov import KN
P='朝鮮王朝實錄/'
Y=lambda n:'元年' if n==1 else KN(n)+'年'
L=[P+'高宗實錄/'+Y(n) for n in range(1,45)]+[P+'純宗實錄/'+x for x in ('卽位年','元年','二年','三年','附錄')]+[P+'光海君日記 (正草本)/'+Y(n) for n in range(1,15)]
with cf.ThreadPoolExecutor(2) as e:
    for t,n in e.map(lambda t:(t,len(ws.raw(t))),L):print(t,n,flush=True)
