# Builds data/annals-asia-{japan-4,taiwan-2,korea-4,china-6}.js from <country>.txt
# line: year|m-d (0 = unknown)|title en|title zh|text en|text zh|Wikipedia pages joined by ; (zh: prefix = Chinese)|check regex
import json,re,sys,glob,os,urllib.parse
from fx import load
red={}
for f in glob.glob('[mo]*[0-9]'):
    if os.path.isfile(f):
        for l in open(f,errors='ignore'):
            m=re.match(r'R (.+?) -> (.+)',l)
            if m: red[m[1]]=m[2].strip()
if os.path.exists('red_en.json'): red.update(json.load(open('red_en.json')))
OUT=sys.argv[1]
for c,k in {'japan':'asia-japan-4','taiwan':'asia-taiwan-2','korea':'asia-korea-4','china':'asia-china-6'}.items():
    S={};src={};items=[]
    for x in sorted(load(c),key=lambda x:(int(x['y']),[int(v) for v in x['md'].split('-')])):
        ids=[]
        for p in x['p'].split(';'):
            r=red.get(p,p); zh=r.startswith('zh:') or p.startswith('zh:'); t=re.sub('^zh:','',r); t=t[0].upper()+t[1:]
            key=(zh,t)
            if key not in S:
                S[key]=f's{len(S)+1}'
                src[S[key]]={'n':[f'Chinese Wikipedia: {t}' if zh else f'Wikipedia: {t}',f'中文維基：{t}' if zh else f'英文維基：{t}'],'u':('https://zh' if zh else 'https://en')+'.wikipedia.org/wiki/'+urllib.parse.quote(t.replace(' ','_'),safe="/:,()'!–")}
            if S[key] not in ids: ids.append(S[key])
        d={'y':int(x['y'])}; a=x['md'].split('-')
        if a[0]!='0': d['m']=int(a[0])
        if len(a)>1 and a[1]!='0': d['d']=int(a[1])
        items.append({'date':d,'t':[x['te'],x['tz']],'d':[x['de'],x['dz']],'src':ids[0] if len(ids)==1 else ids})
    J=lambda o:json.dumps(o,ensure_ascii=False)
    o=f"window.ANNALS=window.ANNALS||{{}};\nANNALS['{k}']={{\nsources:{{\n"+',\n'.join(f'{i}:{J(v)}' for i,v in src.items())+'\n},\nitems:[\n'+',\n'.join(J(i) for i in items)+'\n],\nnone:[]\n};\n'
    open(f'{OUT}/annals-{k}.js','w').write(o); print(k,len(items),len(src),len(o))
