# addws.py name wscache... : add wikisource pages to the quote corpus
import sys,os,re;sys.path.insert(0,os.path.expanduser('~/w'));import q
o=''
for f in sys.argv[2:]:
    t=open('/root/w/ann/ws/'+f).read();t=re.sub(r"\{\{YL\|([^}]*)\}\}",r'\1',t);t=re.sub(r'\{\{\*\|[^{}]*\}\}','',t)
    o+='\x01'+f+'\x02'+q.norm(t)
open(q.C+'/'+sys.argv[1]+'.txt','w').write(o)
