"""ctx.py : lines 'book|key' -> context"""
import sys;sys.path.insert(0,'/root/w')
import q
for l in sys.stdin:
    b,k=l.strip().split('|')[:2];n=int((l.strip().split('|')+['60'])[2]) if l.count('|')>1 else 60
    t=q.book(b);i=t.find(q.norm(k));print(f'[{b}|{k}]',t[t.rfind("\x01",0,i)+1:t.rfind("\x02",0,i)] if i>=0 else 'NONE',t[max(0,i-n):i+n] if i>=0 else '')
