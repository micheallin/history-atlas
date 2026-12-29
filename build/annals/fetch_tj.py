import sys;sys.path.insert(0,'/root/w/ann')
from ws import raw
for i in range(1,295):
    x=raw(f'資治通鑑 (維基文庫點校本)/卷{i:03d}')
    if not x:print('none',i,flush=True)
print('done')
