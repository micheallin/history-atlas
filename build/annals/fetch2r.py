import sys;sys.path.insert(0,'/root/w/ann')
from ws import raw
import re
L=[f'續資治通鑑/卷{i:03d}' for i in range(1,221)]+[f'明史 (維基文庫點校本)/卷{i}' for i in range(1,25)]+[f'清史稿/卷{i}' for i in range(1,26)]
L+=[f'三國史記/卷{i:02d}' for i in range(1,33)]
N='一二三四五六七八九'
def cn(n):a,b=divmod(n,10);return ('' if a==0 else ('十' if a==1 else N[a-1]+'十'))+(N[b-1] if b else '')
L+=[f'高麗史/卷{cn(i)}' for i in range(1,47)]
sj='一二三四五六七八九'
L+=['日本書紀','續日本紀','日本後紀','續日本後紀','日本文德天皇實錄','日本三代實錄','日本紀略','百鍊抄','扶桑略記','帝王編年記','吾妻鏡','本朝通鑑','日本外史','大日本史','日本政記','國史略','神皇正統記','愚管抄','臺灣通史','朝鮮王朝實錄','承政院日記','國朝寶鑑','東國通鑑','增補文獻備考','臺灣府志','東華錄','大事記']
for t in L[::-1]:
    if not raw(t):print('none',t,flush=True)
print('done')
