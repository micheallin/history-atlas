import ws,re,sys
def cl(t):
    t=re.sub(r'<ref[^>]*/>|<ref.*?</ref>','',t,flags=re.S);t=re.sub(r'\{\{(?:Ill|nihongo|lang|Korean)\|([^|}]*)[^}]*\}\}',r'\1',t,flags=re.I);t=re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]',r'\1',t);return re.sub(r'\{\{[^{}]*\}\}','',t)
for a in sys.argv[1:]:
    p,ys=a.rsplit(':',1);h,p=p.split(':',1)
    x=cl(ws.raw(p,h+'.wikipedia.org'));print('##',a,len(x))
    for y in ys.split(','):
        for m in list(re.finditer(r'[^.\n。]*'+y+r'[^.\n。]*',x))[:3]:print(y,'|',m[0].strip()[:230])
