"""python3 gen_annals.py : ann/*.txt -> data/annals-southasia{,-2,-3}.js ; blank years 1001-2026 become none with a reason"""
import re,json,glob,subprocess
OUT='/tmp/w/site/data/'
W='https://en.wikipedia.org/wiki/'
import urllib.parse
rows=[];none=[]
for f in sorted(glob.glob('ann/*.txt')):
    for l in open(f):
        l=l.rstrip('\n')
        if not l.strip(): continue
        p=l.split('|')
        if p[0]=='none': none.append((int(p[1]),int(p[2]),p[3],p[4]));continue
        assert len(p)==8,(f,l)
        m=re.match(r'(-?\d+)(?:-(\d+))?$',p[0]);d={'y':int(m[1])}
        if m[2]: d['y2']=int(m[2])
        if p[1]: d['m']=int(p[1])
        if p[2]: d['d']=int(p[2])
        t=p[3].replace(' ','_')
        rows.append({'date':d,'t':[p[4],p[5]],'d':[p[6],p[7]],'src':W+urllib.parse.quote(t,safe="_(),'–:.-").replace("'",'%27')})
rows.sort(key=lambda r:(r['date']['y'],r['date'].get('m',13),r['date'].get('d',32)))
miss=[int(x) for x in subprocess.run(['python3','done.py','1001','2026'],capture_output=True,text=True).stdout.split()]
WHY=['Looked through about 830 English Wikipedia articles on South Asian rulers, dynasties, wars and people: nothing there is firmly dated to this year.','查過約 830 篇英文維基百科的南亞君主、王朝、戰爭與人物條目，沒有能確定繫於這一年的事。']
for y in miss: none.append((y,y,*WHY))
none.sort()
P=[('southasia',1001,1745),('southasia-2',-600,1000),('southasia-3',1746,2026)]
for k,a,b in P:
    I=[r for r in rows if a<=r['date']['y']<=b];N=[n for n in none if a<=n[0]<=b]
    s="/* Format: see data/annals.js. Built by build/southasia/gen_annals.py from ann/*.txt */\nwindow.ANNALS=window.ANNALS||{};\nANNALS['%s']={\n sources:{},\n items:[\n"%k
    s+=',\n'.join(json.dumps(r,ensure_ascii=False,separators=(',',':')) for r in I)+'\n ],\n none:[\n'
    s+=',\n'.join(json.dumps(dict(y=n[0],**({'y2':n[1]} if n[1]>n[0] else {}),why=[n[2],n[3]]),ensure_ascii=False,separators=(',',':')) for n in N)+'\n ]\n};\n'
    open(OUT+'annals-%s.js'%k,'w').write(s)
    print(k,len(I),len(N),I[0]['date']['y'],I[-1]['date']['y'])
