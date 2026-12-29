import sys;sys.path.insert(0,'/root/w/ann')
import ws,time
from prov import KN
P='朝鮮王朝實錄/'
Y=lambda n:'元年' if n==1 else KN(n)+'年'
L=[P+'世宗實錄/'+Y(n) for n in (14,22,25,29,30)]+[P+'燕山君日記/'+Y(n) for n in range(1,12)]+[P+'宣祖實錄/四十年']
L=[P+'高宗實錄',P+'純宗實錄','高宗實錄','純宗實錄',P+'光海君日記 (正草本)',P+'光海君日記 (中草本)']+L
for t in L:
    x=ws.raw(t);print(t,len(x),flush=True);time.sleep(2)
