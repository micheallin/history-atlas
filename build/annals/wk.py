"""wk.py FILE... : check 'year|en|zh|key|page' lines against wikipedia pages (zh default, 'en:' prefix). key may be 'a&b'; prints context"""
import sys,re,os;sys.path.insert(0,'/root/w/ann');import ws
from opencc import OpenCC
S=OpenCC('t2s').convert
def page(p):
    h='zh'
    m=re.match(r'(en|zh):',p)
    if m:h=m[1];p=p[3:]
    for _ in range(3):
        x=ws.raw(p,h+'.wikipedia.org');m=re.match(r'\s*#(?:REDIRECT|重定向)\s*:?\s*\[\[:?([^\]|#]+)',x,re.I)
        if not m:break
        p=m[1].strip()
    return h,p,x
def clean(x):
    x=x.replace('&nbsp;',' ').replace('\xa0',' ');x=re.sub(r'<!--.*?-->','',x,flags=re.S);x=re.sub(r'<ref[^>]*/>|<ref[^>]*>.*?</ref>','',x,flags=re.S)
    for _ in range(3):x=re.sub(r"\{\{(?:link-\w+|le|tsl\|\w+|internal link helper/\w+|仮リンク|lang\|\w+|nihongo|bd)\|([^{}|]*)[^{}]*\}\}",r'\1',x,flags=re.I)
    return re.sub(r"\[\[(?:[^|\]]*\|)?|\]\]|'''?|-\{|\}-",'',x)
def lines(f,dflt):
    for l in open(f).read().split('\n'):
        if '|' in l:
            a=l.split('|');yield a+[dflt(a[0])]*(5-len(a))
def check(f,dflt,show=30):
    out=[]
    for a in lines(f,dflt):
        ok=False
        P=a[4].split('&&');K=a[3].split('&&')
        for i,p in enumerate(P):
            h,t,x=page(p);c=S(clean(x))
            if not x:print('NOPAGE',a[0],p);continue
            ks=K[min(i,len(K)-1)].split('&');c2=c if h=='zh' else c.lower();r=[]
            for k in ks:
                k=S(k) if h=='zh' else k.lower();j=c2.find(k)
                r.append(c[max(0,j-show):j+len(k)+show].replace('\n','/') if j>=0 else None)
            if None in r:print('MISS',a[0],p,ks[r.index(None)],'|',a[2]);continue
            ok=True;out.append((a,h,t));print(a[0],t,'→',' ‖ '.join(r))
    return out
if __name__=='__main__':
    c=sys.argv[1];sfx={'china':'年中國','taiwan':'年臺灣'}.get(c,'年')
    check(sys.argv[2],lambda y:y+sfx,int(os.environ.get('W',30)))
