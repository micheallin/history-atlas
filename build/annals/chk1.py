import json,re,sys
sys.path.insert(0,'/root/w/ann')
Y=json.load(open('/root/w/ann/zuo.json'))
from opencc import OpenCC
c=OpenCC('t2s').convert
n=lambda s:re.sub(r'[^\u3400-\u9fff]','',c(s))
t=open('/root/w/ann/ws/史記 (維基文庫點校本)_卷014').read()
SJ={-int(m[1]):n(re.sub(r'<ref.*?</ref>','',m[2])) for m in re.finditer(r'\[\[w:前(\d+)年\|\d+\]\](.*?)(?=\n\|-|\Z)',t,re.S)}
zc=open('/root/w/norm/左传.txt').read();ex={-690:'庄公四年',-680:'庄公十四年',-670:'庄公二十四年',-676:'庄公十八年',-548:'襄公二十五年'}
S={}
for y in range(-722,-467):
    s=n(Y[str(y)]['j']+Y[str(y)]['z']) if str(y) in Y else ''
    if y in ex:
        i=zc.find('/'+ex[y]+'/');s=n(zc[i:].split('/text.txt')[1])
    S[y]=s
seen={}
for f in ('cn01','cn02','cn03'):
    for l in open(f'/root/w/ann/src/{f}.txt'):
        a=l.rstrip('\n').split('|');assert len(a)==4,l
        y=int(a[0]);assert y not in seen,y;seen[y]=a
        src=SJ[y] if f=='cn01' else S[y]
        for k in a[3].split(';'):
            if n(k) not in src:print('MISS',y,k,'|',src[:60])
print(len(seen),'blank',[y for y in range(-841,-467) if y not in seen])
