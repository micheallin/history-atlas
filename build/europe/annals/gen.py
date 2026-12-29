"""python3 gen.py out.js key 'title comment' file... ; 7-field files use titles1.txt, 9-field files carry titles"""
import sys,json,urllib.parse,os
out,key,cm,*fs=sys.argv[1:]
T={}
for l in open(os.path.dirname(os.path.abspath(fs[0]))+'/titles1.txt'):
  p=l.rstrip('\n').split('|')
  if len(p)==3: T[int(p[0])]=p[1:]
it=[];none=[]
for f in fs:
  for l in open(f):
    l=l.rstrip('\n')
    if not l or l[0]=='#': continue
    p=l.split('|')
    if p[0]=='none':
      n={'y':int(p[1]),'why':[p[3],p[4]]}
      if p[2]: n['y2']=int(p[2])
      none.append(n);continue
    assert len(p) in(7,9),l
    d={'y':int(p[0])}
    if p[1]: d['m']=int(p[1])
    if p[2]: d['d']=int(p[2])
    t=p[7:9] if len(p)==9 else T[d['y']]
    it.append({'date':d,'t':t,'d':[p[5],p[6]],'src':['https://en.wikipedia.org/wiki/'+urllib.parse.quote(a.strip().replace(' ','_'),safe="(),'!:/") for a in p[3].split(';;')]})
    if len(it[-1]['src'])==1: it[-1]['src']=it[-1]['src'][0]
it.sort(key=lambda e:(e['date']['y'],e['date'].get('m',13),e['date'].get('d',32)))
J=lambda o:json.dumps(o,ensure_ascii=False,separators=(',',':'))
open(out,'w').write('/* '+cm+' */\nwindow.ANNALS=window.ANNALS||{};\nANNALS[%s]={sources:{},\nitems:[\n'%json.dumps(key)+',\n'.join(map(J,it))+'\n],\nnone:['+',\n'.join(map(J,none))+']};\n')
print(len(it),'items',len(none),'none')
