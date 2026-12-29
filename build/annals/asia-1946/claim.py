import re,sys
from ver import page
from ev import clean
import unicodedata
C={'japan':'Japan','taiwan':'Taiwan','korea':'South Korea','china':'China'}
N={'two':'2','three':'3','four':'4','five':'5','six':'6','seven':'7','eight':'8','nine':'9','ten':'10','eleven':'11','twelve':'12'}
nz=lambda s:unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower()
MO='January February March April May June July August September October November December'.split()
def flags(c,l):
    y,md,te,tz,de,dz,p,kw=l.split('|')
    pages=p.split(';')+[f'{y} in {C[c]}']
    t=nz(' '.join(clean(page(q) or '') for q in pages)).replace(',','')
    out=[]
    s=te+'. '+de
    for m in re.finditer(r"[A-Z][\w’'\-āēīōūŌ]+|\d[\d,\.]*",s):
        w=m[0].rstrip('.,'); w0=w
        if w in ('The','It','In','He','She','They','A','An','By','Its','His','Her','No','Two','One','For','At','On','Some','People','That','This','After','Over','About','Fifty','Three','Four','Nearly','Around') : continue
        w=nz(re.sub(r"'s$",'',w)).replace(',','')
        if w and w not in t and w.rstrip('s') not in t: out.append(w0)
    return out
if __name__=='__main__':
  for c in sys.argv[1:]:
    n=0
    for l in open(c+'.txt'):
        l=l.rstrip('\n'); f=flags(c,l)
        if f: a=l.split('|'); print(c,a[0],f,'|',a[4],'<',a[6]); n+=1
    print(c,'flagged',n)
