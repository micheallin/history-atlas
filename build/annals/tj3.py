"""tj3.py: basic annals of Ming (2000+vol) and Qing (3000+vol): year -> text"""
import re,glob,era,tj
from opencc import OpenCC
CC=OpenCC('s2t').convert
def load():
    Y={}
    for pat,base,tb in (('明史 (維基文庫點校本)_卷',2000,era.T(era.M)),('清史稿_卷',3000,era.T(era.Q))):
        st=None
        for n in range(1,26):
            try:t=open(f'/root/w/ann/ws/{pat}{n}').read()
            except OSError:continue
            t=t.replace('{{gap}}','');t=re.sub(r'(?<!\{)\{\{header2.*?\n\}\}','',t,flags=re.S);t=re.sub(r'<ref[^>]*/>','',t);t=re.sub(r'<ref[^>]*>.*?</ref>','',t,flags=re.S)
            for _ in range(3):t=re.sub(r'\{\{(?:YL|另)\|([^{}|]*)[^{}]*\}\}',r'\1',t);t=re.sub(r'\{\{\*\|[^{}]*\}\}','',t)
            t=re.sub(r"\[\[(?:[^|\]]*\|)?|\]\]|'''?|-\{|\}-|<[^>]*>|\{\{[^{}|]*\||\}\}",'',t)
            if t.count('们')+t.count('为')>3:t=CC(t)
            cur=None
            for p in t.split('\n'):
                q=re.sub(r'^[=\s　]+','',p)
                if not q or q[0] in '|{':continue
                nq=era.norm(q)
                m=re.match('('+'|'.join(tb)+r')(元|[一二三四五六七八九十]+)年',nq)
                if m:st=tb[m[1]];cur=st+(0 if m[2]=='元' else tj.num(m[2])-1)
                else:
                    m=re.match(r'(元|[一二三四五六七八九十]+)年',nq)
                    if m and st:
                        c=st+(0 if m[1]=='元' else tj.num(m[1])-1)
                        if cur is None or 0<=c-cur<=3:cur=c
                if cur and not p.startswith('='):Y.setdefault(cur,{}).setdefault(base+n,[]).append(q)
                k=re.search(r'以明年為('+'|'.join(tb)+')元年|改元('+'|'.join(tb)+')',nq)
                if k and k[2] and cur is None:cur=st=tb[k[2]]
                elif k and k[1]:st=tb[k[1]]
    x=open('/root/w/ann/ws/明史_卷320' if __import__('os').path.exists('/root/w/ann/ws/明史_卷320') else '/root/w/ann/ws/明史 (維基文庫點校本)_卷320').read();a=x.index('三年春，敕諭瑈');Y[1467]={2320:['成化'+x[a:x.index('\n',a)]]}
    return {y:[(v,'','\n'.join(x)) for v,x in d.items()] for y,d in Y.items()}
if __name__=='__main__':
    Y=load();ys=sorted(Y);print(len(ys),ys[0],ys[-1],[y for y in range(1368,1912) if y not in Y]);print([(y,sum(len(x[2]) for x in Y[y])) for y in ys if sum(len(x[2]) for x in Y[y])<250 or sum(len(x[2]) for x in Y[y])>9000][:60])
