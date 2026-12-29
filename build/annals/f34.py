import sys;sys.path.insert(0,'/root/w/ann')
import ws,concurrent.futures as cf
T=[f'{y}年中國' for y in range(1912,1946)]+[f'{y}年臺灣' for y in range(1895,1946)]+[f'{y}年日本' for y in range(1895,1946,10)]+['台灣歷史年表','日本歷史年表','朝鮮歷史年表','韓國歷史年表','日本历史年表','朝鲜历史年表']
with cf.ThreadPoolExecutor(3) as e:
    for t,x in zip(T,e.map(lambda t:ws.raw(t,'zh.wikipedia.org'),T)):print(t,len(x),end='; ')
