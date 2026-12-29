import sys,re,os
# rd.py Page start len
def clean(t):
    t=re.sub(r'<!--.*?-->','',t,flags=re.S);t=re.sub(r'<ref[^>]*?/>|<ref.*?</ref>','',t,flags=re.S)
    for _ in range(4): t=re.sub(r'\{\{[^{}]*\}\}','',t)
    t=re.sub(r'\[\[(?:File|Image):[^\n]*','',t)
    t=re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]',r'\1',t);t=re.sub(r"'''?|<[^>]+>|\{\|.*?\|\}",'',t,flags=re.S);return re.sub(r'\n\s*\n+','\n',t)
for a in sys.argv[1:]:
    p,s,l=a.split('@@');f='/root/w/ann/ws/'+p.replace('/','_')+'@en'
    if not os.path.exists(f): print('NOFILE',p);continue
    print('=====',p);t=clean(open(f).read());print(t[int(s):int(s)+int(l)])
