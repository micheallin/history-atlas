import re,sys,glob,os
a,b,n=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3])
L=[l.rsplit(' ',2) for l in open('/root/w/ann/f9.log') if re.search(r' \d+ \S+$',l)]
Y={}
def cl(t):
    t=re.sub(r'<ref[^>]*/>|<ref.*?</ref>|<!--.*?-->|\{\{[^{}]*\}\}','',t,flags=re.S)
    t=re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]',r'\1',t);t=re.sub(r"\[http\S+ ([^\]]*)\]",r'\1',t);return re.sub(r"'''?|\s+",lambda m:'' if m[0][0]=="'" else ' ',t)
seen=set()
for x in L:
    f='/root/w/ann/ws/'+x[0]+'@en'
    if not os.path.exists(f): print('?',x[0]);continue
    s=open(f).read()
    if s in seen: continue
    seen.add(s)
    for l in re.findall(r'^\*+\s*(.*)$',s[s.find('==Events') if '==Events' in s else s.find('== Events'):] if 'Events' in s else s,flags=re.M):
        c=cl(l);m=re.match(r'(?:\D{0,40}?)(\d{3,4})\b',c)
        if m and 'ISBN' not in c and 'OCLC' not in c: Y.setdefault(int(m[1]),[]).append((x[0],re.sub(r'^\S*\d{3,4}\s*(\([^)]*\))?\s*:?','',c)))
for y in range(a,b+1):
    if y in Y: print(y,' // '.join(f'[{e}] {t[:n]}' for e,t in Y[y][:4]))
    else: print(y,'-')
