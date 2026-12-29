import sys,time
sys.path.insert(0,'/root/w/ann');import ws
n='一二三四五六七八九十'
def c(i):
    if i<=10:return n[i-1]
    a,b=divmod(i,10);return ('' if a==1 else n[a-1])+'十'+(n[b-1] if b else '')
L=['日本國志/卷'+c(i) for i in range(1,10)]+['日本外史/卷之'+c(i) for i in range(1,23)]+['大日本史/卷之'+c(i) for i in range(30,74)]
for t in L:
    try:print(t,len(ws.raw(t)),flush=True)
    except Exception as e:print(t,'ERR',e,flush=True)
