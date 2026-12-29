import json,re,urllib.parse
exec(re.search(r'def date.*?return d\n',open('/tmp/w/ann/src/mkann.py').read(),re.S)[0])
for f in ('north','central','south'):
    it=[]
    for l in open(f'/tmp/w/ann/new/{f}.txt'):
        c=l.rstrip('\n').split('|'); assert len(c)==9,l
        s=['https://en.wikipedia.org/wiki/'+urllib.parse.quote(x,safe="_(),'-:") for x in c[8].split()]
        it.append({'date':date(c[0]),'t':c[4:6],'d':c[6:8],'src':s[0] if len(s)==1 else s,'ll':[float(v) for v in c[1].split(',')],'n':c[2:4]})
    it.sort(key=lambda e:(e['date']['y'],e['date'].get('m',0),e['date'].get('d',0)))
    k=f'americas-{f}-2'
    open(f'/home/user/pub/data/annals-{k}.js','w').write("/* Format: see data/annals.js. Built by build/annals-americas/modern/mk.py */\nwindow.ANNALS=window.ANNALS||{};\nANNALS['"+k+"']={\n  sources:{},\n  items:[\n"+',\n'.join(json.dumps(i,ensure_ascii=False,separators=(',',':')) for i in it)+"\n  ],\n  none:[]\n};\n"); print(k,len(it))
