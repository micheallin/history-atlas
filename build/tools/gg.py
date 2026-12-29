import sys,re,os
# gg.py Page@zh@@regex[@@n]
for a in sys.argv[1:]:
    b=a.split('@@');p,r=b[0],b[1];n=int(b[2]) if len(b)>2 else 2
    if '@' not in p: p+='@en'
    f='/root/w/ann/ws/'+p.replace('/','_')
    if not os.path.exists(f): print('NOFILE',p);continue
    t=open(f).read(); t=re.sub(r'<ref[^>]*?/>|<ref.*?</ref>','',t,flags=re.S); t=re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]',r'\1',t).replace('\n','/')
    w=70 if p.endswith('zh') else 140
    ms=list(re.finditer(r,t))[:n]
    if not ms: print('## NONE',p,r)
    for m in ms: print('##',p[:22],':',t[max(0,m.start()-w):m.end()+w+30])
