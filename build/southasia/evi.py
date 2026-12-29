"""python3 -I evi.py from to n [width] : for years not in the stories, best dated sentences from every downloaded page"""
import sys,re,os,json,collections
sys.path.insert(0,'/home/user/sea')
import q2
a,b,n=map(int,sys.argv[1:4]);w=int(sys.argv[4]) if len(sys.argv)>4 else 210
have=json.load(open('/tmp/w/cov.json'));idx=collections.defaultdict(list)
if os.path.exists('/tmp/w/done.json'): have.update(json.load(open('/tmp/w/done.json')))
M='January|February|March|April|May|June|July|August|September|October|November|December'
V='defeat|captur|died|found|treaty|revolt|rebel|crown|ascend|succeed|conquer|killed|built|opened|passed|signed|annex|invad|famine|earthquake|elected|assassin|publish|became|sieg|battle|war'
for f in os.listdir('/tmp/w/wiki'):
    t=f[:-4]
    if re.match('Timur|Alexander_the|Black_Death|Zheng|Ibn_Bat|Demetrius|Rudyard|Xuan',t): continue
    for s in q2.sents(q2.prose(t)):
        ys=set(int(y) for y in re.findall(r'(?<![\d,.–-])(1\d{3}|20[0-2]\d)(?![\d,]|\s?(?:km|men|m |ft|people|soldiers))',s))
        if len(s)>420 or s.startswith(('|','*','{')): continue
        for y in ys:
            if a<=y<=b and str(y) not in have:
                sc=0; sc+=3*bool(re.search(r'(%s),? %d'%(M,y),s)); sc+=2*bool(re.search(V,s)); sc+=2*bool(re.search(r'\b[Ii]n %d'%y,s)); sc-=1.2*(len(ys)-1); sc-=len(s)/250; sc-=2*bool(re.search(r'\d{4}[–-]%d|%d[–-]\d'%(y,y),s))
                idx[y].append((sc,t,s))
for y in range(a,b+1):
    if str(y) in have: continue
    out=[];seen=collections.Counter()
    for sc,t,s in sorted(idx[y],key=lambda z:-z[0]):
        if seen[t]: continue
        seen[t]+=1; out.append((t,s))
        if len(out)>=n: break
    print('#',y)
    for t,s in out: 
        i=s.find(str(y)); st=max(0,min(i-w//2,len(s)-w)); print(' ',t[:44],'|',s[st:st+w])
