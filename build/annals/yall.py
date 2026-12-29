import re,sys,glob
sys.path.insert(0,'/root/w/ann')
import os
os.chdir('/root/w/ann/ws')
n=int(sys.argv[1]);Y=sys.argv[2:]
D={}
W=re.compile('Japan|Emperor|shogun|shōgun|Fujiwara|Minamoto|Taira|Hōjō|Ashikaga|Tokugawa|temple|Kyoto|Edo|Heian|Kamakura|Imperial|clan|daimyo')
for f in glob.glob('*@en'):
    s=open(f).read()
    if len(re.findall('Japan',s))<4: continue
    s=re.sub(r'<ref[^>]*/>|<ref.*?</ref>|<!--.*?-->|\{\{[^{}]*\}\}','',s,flags=re.S)
    s=re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]',r'\1',s);D[f[:-3]]=s
for y in Y:
    o=[]
    for f,s in D.items():
        if re.search(r'\(era\)|in Japan$',f): pass
        for m in re.finditer(r'(?<![\d.–-])'+y+r'(?!\d|s\b|–|-)',s):
            a=max(s.rfind('\n',0,m.start()),s.rfind('. ',0,m.start()))+1;b=min(x for x in (s.find('\n',m.end()),s.find('. ',m.end()),len(s)) if x>=0)
            c=re.sub(r"'''?|\s+",lambda q:'' if q[0][0]=="'" else ' ',s[a:b]).strip()
            if len(c)<30 or re.match(r'\||Category|\{',c) or re.search('ISBN|Press|\\(born|reign span|years spanned|pp?\\.',c):continue
            o.append((-len(W.findall(c)),f,c[:int(os.environ.get('W','190'))]))
    seen=set();k=0;print('##',y)
    for _,f,c in sorted(o):
        if c in seen:continue
        seen.add(c);print(' ',f,'|',c);k+=1
        if k>=n:break
