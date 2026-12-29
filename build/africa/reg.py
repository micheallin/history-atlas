import re
p='/home/user/site/index.html';s=open(p).read()
R="""  {id:'africa', label:{en:'Africa',zh:'非洲'}, countries:[
    {id:'north', label:{en:'North Africa',zh:'北非'}},
    {id:'nile', label:{en:'Northeast Africa',zh:'東北非'}},
    {id:'west', label:{en:'West Africa',zh:'西非'}},
    {id:'central', label:{en:'Central & East Africa',zh:'中非與東非'}},
    {id:'south', label:{en:'Southern Africa',zh:'南部非洲'}},
    {id:'whole', label:{en:'All Africa',zh:'全非洲'}}
  ]},
"""
L=[l for l in open('/home/user/af/lines.txt').read().split('\n') if l.strip()]
s=re.sub(r"  \{id:'africa', label.*?\n  \]\},\n","",s,flags=re.S)
s="\n".join(l for l in s.split('\n') if "region:'africa'" not in l)
s=s.replace("  {id:'americas', label:{en:'Americas'",R+"  {id:'americas', label:{en:'Americas'",1)
s=s.replace("window.ATLASES=[\n","window.ATLASES=[\n"+"\n".join(L)+"\n",1)
open(p,'w').write(s)
