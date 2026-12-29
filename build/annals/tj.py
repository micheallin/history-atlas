"""tj.py: year -> text of Zizhi Tongjian (Wikisource), with volume."""
import re,glob,sys,json
N='〇一二三四五六七八九'
def num(s):
    s=s.replace('○','〇').replace('零','〇').replace('0','〇').replace('O','〇')
    if re.fullmatch('[〇一二三四五六七八九]+',s):return int(''.join(str(N.index(c)) for c in s))
    m=re.fullmatch('(?:([一二三四五六七八九])?百)?(?:([一二三四五六七八九])?十)?([一二三四五六七八九])?',s.replace('〇',''));
    return (int(N.index(m[1])) if m[1] else (1 if '百' in s else 0))*100+((N.index(m[2]) if m[2] else 1) if '十' in s else 0)*10+(N.index(m[3]) if m[3] else 0)
def load():
    Y={}
    for f in sorted(glob.glob('/root/w/ann/ws/資治通鑑*卷*')):
        v=int(f[-3:]);t=open(f).read()
        t=re.sub(r'<ref[^>/]*/>|<ref.*?</ref>','',t,flags=re.S)
        MK=re.compile(r"^(?=.{4,70}$)[=\s\u3000]*([^\n]{0,40}?[（({|][^\n]{0,8}[西公]元前?\s*[〇○零一二三四五六七八九十百0-9O]+[^\n]{0,8})$",re.M)
        t=t.replace("◎中大通元己酉，公元五二九年","（己酉，公元五二九年）")
        ms=list(MK.finditer(t))
        for i_,m0 in enumerate(ms):
            m=[None,re.sub(r'[{}=]|YL\|','',m0[1]).strip(),t[m0.end():ms[i_+1].start() if i_+1<len(ms) else len(t)]]
            k=re.search(r'[西公]元(前)?\s*([〇○零一二三四五六七八九十百0-9O]+)',m[1])
            if not k:continue
            y=(int(k[2]) if k[2].isdigit() and k[2].isascii() else num(k[2]))*(-1 if k[1] else 1)
            b=re.sub(r"\[\[(?:[^|\]]*\|)?|\]\]|'''?|-\{|\}-|<[^>]*>",'',m[2]);b=re.sub(r'^::.*$','',b,flags=re.M)
            b=re.sub(r'〔([^〕]*)〕\(([^)]*)\)',r'\1',b);b=re.sub(r'[〔〕]','',b)
            h=re.sub('（.*','',m[1])
            Y.setdefault(y,[]).append((v,h,re.sub(r'\n+','\n',b)))
    import tj2
    for y,L in tj2.load().items():
        if 960<=y<=1367:Y[y]=L
    import tj3
    for y,L in tj3.load().items():
        if y>=1368:Y[y]=L
    return Y
if __name__=='__main__':
    Y=load();a,b,n=map(int,sys.argv[1:4]);sel=[int(x) for x in sys.argv[4:]] or range(a,b+1)
    for y in sel:
        for v,h,x in Y.get(y,[]):print(y,v,h,x[:n].replace('\n',' '))
