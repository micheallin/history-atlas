# builds data/annals-americas.js from ann/src/{a,t}N.txt; row: date|lat,lon|place en|zh|text en|zh|wiki article ; title: en|zh
import json,glob,re,sys,urllib.parse
D='/tmp/w/ann/src/' if len(sys.argv)<2 else sys.argv[1]
items=[]
def date(s):
    ap=s.startswith('~'); s=s.lstrip('~'); neg=s.startswith('-'); s=s.lstrip('-')
    r=re.match(r'^(\d+)(?:\.\.(\d+))?(?:-(\d\d))?(?:-(\d\d))?$',s); assert r,s
    d={'y':int(r[1])*(-1 if neg else 1)}
    if r[2]: d['y2']=int(r[2])*(-1 if neg else 1)
    if r[3]: d['m']=int(r[3])
    if r[4]: d['d']=int(r[4])
    if ap: d['approx']=1
    return d
for f in sorted(glob.glob(D+'a*.txt')):
    R=[l for l in open(f).read().split('\n') if l.strip()];T=[l for l in open(f.replace('/a','/t') if 0 else D+'t'+f.split('/a')[-1]).read().split('\n') if l.strip()]
    assert len(R)==len(T),(f,len(R),len(T))
    for r,t in zip(R,T):
        c=r.split('|');assert len(c)==7,r
        t=t.split('|');assert len(t)==2,t
        src=[x if x.startswith('http') else 'https://en.wikipedia.org/wiki/'+urllib.parse.quote(x,safe="_(),'-:") for x in c[6].split(' ')]
        items.append({'date':date(c[0]),'t':t,'d':c[4:6],'src':src[0] if len(src)==1 else src,'ll':[float(v) for v in c[1].split(',')],'n':c[2:4]})
for f in sorted(glob.glob(D+'b*.txt')):
    for l in open(f):
        if not l.strip(): continue
        c=l.rstrip('\n').split('|');assert len(c)==9,l
        src=[x if x.startswith('http') else 'https://en.wikipedia.org/wiki/'+urllib.parse.quote(x,safe="_(),'-:") for x in c[8].split(' ')]
        items.append({'date':date(c[0]),'t':c[4:6],'d':c[6:8],'src':src[0] if len(src)==1 else src,'ll':[float(v) for v in c[1].split(',')],'n':c[2:4]})
items.sort(key=lambda e:(e['date']['y'],e['date'].get('m',0),e['date'].get('d',0)))
try: none=json.load(open(D+'none.json'))
except FileNotFoundError: none=[]
out="/* Format: see data/annals.js. Built by build/annals-americas/mkann.py */\nwindow.ANNALS=window.ANNALS||{};\nANNALS['americas']={\n  sources:{},\n  items:[\n"+',\n'.join(json.dumps(i,ensure_ascii=False,separators=(',',':')) for i in items)+"\n  ],\n  none:"+json.dumps(none,ensure_ascii=False)+"\n};\n"
open('/home/user/pub/annals-americas.js','w').write(out)
