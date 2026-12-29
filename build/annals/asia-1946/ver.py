import re,sys,os,unicodedata
MN='January February March April May June July August September October November December'.split()
def page(p):
    if ';' in p: return '\n'.join(page(q) or '' for q in p.split(';'))
    f='/root/w/ann/ws/'+(p[3:]+'@'+p[:2] if p[:3] in('zh:','ja:') else p.replace('/','_')+'@en')
    if not os.path.exists(f): return None
    t=open(f).read()
    m=re.match(r'\s*#REDIRECT',t,re.I)
    t=re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]',r'\1',t).replace('&nbsp;',' ').replace('{{nbsp}}',' ').replace('&ndash;','–')
    return t
def dates(y,m,d):
    if m==0: return [str(y)],[]
    M=MN[m-1];s=M[:3]
    if d==0: return [rf'{M},? (?:of )?{y}',rf'\d {M} {y}',rf'{M} \d+, {y}',rf'\|{y}\|0?{m}\|',f'{y}年{m}月'],[M,f'{m}月']
    full=[rf'(?:{M}|{s}\.?) {d}(?:st|nd|rd|th)?,? {y}',rf'\b{d}(?:st|nd|rd|th)? (?:{M}|{s}),? {y}',rf'\b{y}-0?{m}-0?{d}\b',rf'\|{y}\|0?{m}\|0?{d}\b',f'{y}年{m}月{d}日']
    loose=[rf'{M} {d}(?:st|nd|rd|th)?\b(?! ?,? (?:1[89]|20)\d\d)',rf'\b{d}(?:st|nd|rd|th)?(?:[–-]\d+)? {M}\b(?! (?:1[89]|20)\d\d)',f'{m}月{d}日']
    return full,loose
if __name__=='__main__':
  for c in sys.argv[1:]:
    ok=0
    for l in open(c+'.txt'):
        a=l.rstrip('\n').split('|')
        if len(a)!=8: print('FMT',l[:80]);continue
        y,md,te,tz,de,dz,p,kw=a;y=int(y);m,d=map(int,md.split('-')) if '-' in md else (0,0)
        t=page(p)
        if t is None or len(t)<300: print('NOPAGE',c,y,p);continue
        f,lo=dates(y,m,d)
        F=any(re.search(x,t) for x in f); L=any(re.search(x,t) for x in lo)
        K=re.search(kw,t); Y=str(y) in t
        if K and (F or (L and re.match(r'\d{4} in ',p))): ok+=1;continue
        print('FULL' if F else 'loose' if L else 'NODATE', 'KW' if K else 'nokw', '' if Y else 'NOYEAR',c,y,md,p,'/',kw)
    print(c,'ok',ok)
