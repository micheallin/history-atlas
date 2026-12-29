import sys,re;sys.path.insert(0,'/root/w/ann')
import ws,concurrent.futures as cf
d='〇一二三四五六七八九'
def cn(n):
    if n<10:return d[n]
    a,b=divmod(n,10);return ('' if a==1 else d[a])+'十'+(d[b] if b else '')
def links(idx):
    t=ws.raw(idx);o=[]
    for m in re.findall(r'\[\[\s*([^\]|]*)',t):
        m=m.strip()
        if m.startswith('/'):o.append(idx+'/'+m[1:].strip())
        elif m.startswith(idx+'/'):o.append(m)
    return list(dict.fromkeys(o))
W={'ko':lambda:[f'國朝寶鑑/卷{cn(i)}' for i in range(1,91)],
'ja':lambda:sum([links(x) for x in ('日本書紀','續日本紀','日本後紀','續日本後紀','日本文德天皇實錄','日本三代實錄','扶桑略記','百錬抄','吾妻鏡')],[])+[f'大日本史/卷之{cn(i)}' for i in range(10,74)]+['日本國志/卷一','日本國志/卷二','日本國志/卷三'],
'zo':lambda:links('續史愚抄')}
T=[t for k in sys.argv[1:] for t in W[k]()]
with cf.ThreadPoolExecutor(4) as e:
    r=list(e.map(lambda t:(t,len(ws.raw(t))),T))
print(len(r),[t for t,n in r if n<300]);print(sum(n for t,n in r))
