"""python3 -I evi0.py : evidence for years before 1001 (needs BC/AD markers)"""
import sys,re,os,json,collections
sys.path.insert(0,'/home/user/sea')
import q2
have=json.load(open('/tmp/w/cov.json'));idx=collections.defaultdict(list)
V='defeat|captur|died|found|treaty|revolt|crown|ascend|succeed|conquer|killed|built|annex|invad|famine|earthquake|assassin|became|sieg|battle|embassy|inscription|arriv|visit|grant|consecrat'
for f in os.listdir('/tmp/w/wiki'):
    t=f[:-4]
    if re.match('Timur|Alexander_the|Black_Death|Zheng|Ibn_Bat|Cyrus|Darius|Vasco|Roman|Seleucus_I',t): continue
    for s in q2.sents(q2.prose(t)):
        if len(s)>450 or s.startswith(('|','*','{')): continue
        for m in re.finditer(r'(?<![\d–-])(\d{1,3})\s?(BCE|BC|CE|AD)\b|\bAD\s?(\d{1,3})(?!\d)',s):
            y=int(m[1] or m[3])*(-1 if (m[2] or '').startswith('BC') else 1)
            pre=s[max(0,m.start()-6):m.start()]
            if y%50==0 or re.search(r'century|c\. ?$|ca\. ?$|[–-]\s?$',pre) or y<-600: continue
            if str(y) in have: continue
            sc=2*bool(re.search(V,s))+2*bool(re.search(r'\bin %s'%re.escape(m[0]),s,re.I))-len(s)/250
            idx[y].append((sc,t,s,m.start()))
for y in sorted(idx):
    if y>1000: continue
    out=[];seen=set()
    for sc,t,s,i in sorted(idx[y],key=lambda z:-z[0]):
        if t in seen: continue
        seen.add(t);out.append((t,s,i))
        if len(out)==2: break
    print('#',y)
    for t,s,i in out: st=max(0,min(i-110,len(s)-220)); print(' ',t[:44],'|',s[st:st+220])
