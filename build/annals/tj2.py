"""tj2.py: year -> text of Xu Zizhi Tongjian; volume number returned as 1000+n."""
import re,glob,tj,era
BAD=[]
from opencc import OpenCC
CC=OpenCC('s2t').convert
def load():
    Y={}
    for f in sorted(glob.glob('/root/w/ann/ws/續資治通鑑_卷*')):
        v=1000+int(f[-3:]);t=open(f).read()
        if t.count('辽')>3:t=CC(t)
        t=re.sub(r'<ref[^>/]*/>','',t)
        ms=[m for m in re.finditer(r'^\s*==+(.*)$',t,re.M)];cur=None;tb=era.T(era.S) if v<1183 else {**era.T(era.S),**era.T(era.Y)}
        for i,m in enumerate(ms):
            h=re.sub(r'\{\{\*\|.*','',m[1]);k=re.search(r'\|(\d{3,4})年',m[1]) or re.search(r'[公西]元\s*([〇○零一二三四五六七八九十百0-9O]+)',m[1])
            y=era.find(h,tb)
            if y is None and k:y=int(k[1]) if k[1].isdigit() and k[1].isascii() else tj.num(k[1])
            if y is None and '順帝' in h:y=None
            if '一零一六' in m[1] or (v==1033 and '祥符八年' in m[1].translate(str.maketrans({'辽':'遼'}))):y=1016
            if '皇帝九年' in m[1]:y=976
            if y is None:BAD.append((v,m[1][:60]));y=cur
            if y is None:continue
            if v>=1205 and 1264<=y<=1270:y+=71
            cur=y
            b=t[m.end():ms[i+1].start() if i+1<len(ms) else len(t)]
            b=re.sub(r'<ref[^>]*>.*?</ref>','',b,flags=re.S)
            for _ in range(4):b=re.sub(r'\{\{YL\|([^{}]*)\}\}',r'\1',b);b=re.sub(r'\{\{\*\|[^{}]*\}\}','',b)
            b=re.sub(r"\[\[(?:[^|\]]*\|)?|\]\]|'''?|-\{|\}-|<[^>]*>|&sect;|\{\{[^{}|]*\||\}\}",'',b)
            b=b.translate(str.maketrans('𨓆僃𢿱㝛︰','退備數宿：'))
            Y.setdefault(y,[]).append((v,'',b))
    return Y
if __name__=='__main__':
    Y=load();ys=sorted(Y);print(len(ys),ys[0],ys[-1],[y for y in range(ys[0],ys[-1]) if y not in Y],BAD)
