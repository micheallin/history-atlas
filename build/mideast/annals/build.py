# python3 build.py  : f*.txt + none.json -> data/annals-mideast*.js
import glob,json,os,re,sys,urllib.parse
from ck import load
T='/mnt/project-files/atlas-template/'
P={k:(v,n) for k,v,n in json.load(open('places.json'))}; PL=json.load(open('placeof.json'))
def url(p):
    if p.startswith('http'): return p
    t,b=load(p); assert b and b[:9]!='<!DOCTYPE' and not 'Wikimedia Error' in b[:3000],p
    return 'https://en.wikipedia.org/wiki/'+urllib.parse.quote(t.replace(' ','_'),safe="():,_'")
items=[]
for f in sorted(glob.glob('f*.txt')):
    for l in open(f):
        p=l.rstrip('\n').split('|')
        if len(p)!=8: continue
        ys,m,d,pg,te,tz,de,dz=p; ap=ys.startswith('~'); ys=ys.strip('~'); y,_,y2=ys.partition('/')
        D={'y':int(y)}
        if y2:D['y2']=int(y2)
        if m:D['m']=int(m)
        if d:D['d']=int(d)
        if ap:D['approx']=True
        src=[url(x) for x in pg.split(';')]; e={'date':D,'t':[te,tz],'d':[de,dz],'src':src[0] if len(src)==1 else src}
        k=PL.get(ys+'/'+te) or PL.get(ys)
        if not k:
            h=[q for q,(v,n) in P.items() if re.search(r'\b'+re.escape(n[0])+r'\b',te)]
            k=h[0] if len(h)==1 else None
        if k: e['ll'],e['n']=P[k]
        items.append(e)
items.sort(key=lambda e:(e['date']['y'],e['date'].get('m',0),e['date'].get('d',0)))
none=json.load(open('none.json')) if os.path.exists('none.json') else []
j=lambda o:json.dumps(o,ensure_ascii=False,separators=(',',':'))
for key,fn,ok in (('mideast','annals-mideast.js',lambda y:603<=y<=1945),('mideast-3','annals-mideast-3.js',lambda y:y>=1946),('mideast-2','annals-mideast-2.js',lambda y:y<603)):
    I=[e for e in items if ok(e['date']['y'])]; N=[e for e in none if ok(e['y'])]
    s="/* Format: see data/annals.js. Built by build/mideast/annals/build.py from f*.txt */\nwindow.ANNALS=window.ANNALS||{};\nANNALS['"+key+"']={\n sources:{},\n items:[\n"+',\n'.join(map(j,I))+"\n ],\n none:["+',\n'.join(map(j,N))+"]\n};\n"
    open(T+'data/'+fn,'w').write(s); print(fn,len(I),len(s))
