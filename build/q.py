"""Verify quotations word for word. Usage: q.py book[,book] < lines   (or q.py --src file.js)"""
import sys,re,os,glob,json
from opencc import OpenCC
t2s=OpenCC('t2s');R=glob.glob(os.path.expanduser('~/dl/cm/*/古文原文'))[0]
C=os.path.expanduser('~/w/norm');os.makedirs(C,exist_ok=True)
VAR=str.maketrans('擣雒秪於説閒間迺柰后後餘馀彊强犇毋襃撃淸愼莾','捣洛祇于说间间乃奈后后余余强强奔无褒击清慎莽')
def norm(s): return re.sub(r'[^\u3400-\u9fff]','',t2s.convert(s)).translate(VAR)
def book(b):
    f=f'{C}/{b}.txt'
    if not os.path.exists(f):
        o=[]
        for p in sorted(glob.glob(f'{R}/{b}/**/*.txt',recursive=True)):
            o.append('\x01'+os.path.relpath(p,f'{R}/{b}')+'\x02'+norm(open(p,errors='ignore').read()))
        open(f,'w').write(''.join(o))
    return open(f).read()
def find(b,q):
    t=book(b);n=norm(q);i=t.find(n)
    if i<0:return None
    return t[t.rfind('\x01',0,i)+1:t.rfind('\x02',0,i)]
if __name__=='__main__':
    bs=sys.argv[1].split(',')
    for l in sys.stdin:
        l=l.strip()
        if l: print(next((f'OK {b}/{r}' for b in bs if (r:=find(b,l))),'-- MISSING'),l)
