import sys;sys.path.insert(0,'/root/w/ann')
import ws,time
for t in ['本朝通鑑','百錬抄/第五','百錬抄/第六','百錬抄/第七','百錬抄/第十','百錬抄/第十一','百錬抄/第十二','百錬抄/第十三','百錬抄/第十四','百錬抄/第十五','百錬抄/第十六','百錬抄/第十七']:
    x=ws.raw(t);print(t,len(x),flush=True);time.sleep(3)
