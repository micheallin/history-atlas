"""python3 -I yr.py group from to [n] [maxlen] [all] : for years the stories and my drafts don't cover, best sentences naming the year"""
import sys,re,os,glob,json
g,a,b=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);N=int(sys.argv[4]) if len(sys.argv)>4 else 4;MX=int(sys.argv[5]) if len(sys.argv)>5 else 240
have=set(json.load(open('/home/user/sea/cov.json'))[g])
if g!='early' and 'withearly' in sys.argv: pass
for f in glob.glob(f'/home/user/sea/ann/{g}*.txt'):
    for l in open(f):
        m=re.match(r'~?(-?\d+)(?:\.\.(\d+))?',l)
        if m: have|=set(range(int(m[1]),int(m[2] or m[1])+1))
ML=re.compile(r'\b(Vietnam\w*|Burm\w+|Myanmar|Siam\w*|Thai\w*|Ayutthaya|Lao|Laos|Lan Xang|Cambodia\w*|Khmer|Champa|Cham|Tonkin|Annam|Pegu|Ava|Toungoo|Trịnh|Nguyễn|Lê|Trần|Lý|Đại Việt|Chiang Mai|Mrauk|Arakan\w*|Pagan|Hanthawaddy)\b')
IS=re.compile(r'\b(Philippine\w*|Manila|Luzon|Spanish|Spain|Filipino\w*|Java\w*|Batavia|Dutch|Aceh\w*|Johor|Malacca|Malay\w*|Sumatra\w*|Singapore\w*|Indonesia\w*|Sulu|Mindanao|Moro|Ternate|Tidore|Makassar|Gowa|Bali\w*|Mataram|Banten|Brunei|Borneo|Sarawak|Sabah|Perak|Selangor|Kedah|Penang|Majapahit|Timor\w*|Srivijaya)\b')
bad=re.compile(r'ISBN|pp?\. ?\d|\bdoi\b|University Press|Retrieved|Archived|Routledge|JSTOR|Journal of|Bibliography|^\^|\bed\.|\beds\.|Vol\.|Accessed|Oxford:|Cambridge:|Bangkok:|Yangon:|Singapore:|Leiden:|Publish')
key=re.compile(r'\b(captur|conquer|defeat|treaty|battle|revolt|rebel|earthquake|erupt|built|found|complet|depos|kill|execut|died|death|sieg|besieg|appoint|succeed|invad|murder|assassin|campaign|famine|peace|became|crown|sack|tribut|annex|plague|cede|sign|establish|open|launch|arriv|ban|elect|independ|fire|flood|expel|ascend|throne|declar|abolish)',re.I)
Y={}
for f in sorted(glob.glob('/tmp/w/wiki/*.txt')):
    x=open(f).read();t=os.path.basename(f)[:-4]
    m,i=len(ML.findall(x)),len(IS.findall(x))
    w=(m if g=='mainland' else i)/(m+i+1)
    if w<.3: continue
    for s in re.split(r'(?<=[a-z\)\]0-9"”]\.) (?=[A-Z])|\n',x):
        if len(s)<30 or bad.search(s): continue
        ys=set(re.findall(r'(?<![\d,.])(\d{3,4})(?![\d,]\d|\d)',s))
        for y in ys:
            y=int(y)
            if not a<=y<=b or y in have: continue
            if not re.search(rf'\b([Ii]n|[Bb]y|of|[Oo]n|[Uu]ntil|[Ss]ince|from|and|late|early|mid|c\.|\d{{1,2}},?|January|February|March|April|May|June|July|August|September|October|November|December)\s?{y}\b|^\W*{y}\b|\({y}\)',s): continue
            sc=w*3+2*len(set(k.lower() for k in key.findall(s)))+(2 if re.search(rf'([Ii]n|On|on|January|February|March|April|May|June|July|August|September|October|November|December) (\d+, )?{y}',s) else 0)-(2 if len(s)>400 else 0)-(3 if len(ys)>4 else 0)-(3 if re.search(r'r\. ?\d|reign',s) else 0)
            k=s.find(str(y));Y.setdefault(y,[]).append((sc,t,s if len(s)<MX else '…'+s[max(0,k-MX//2):k+MX//2]+'…'))
none=[]
for y in range(a,b+1):
    if y in have: continue
    if y not in Y: none.append(y);continue
    print('#',y);c={};n=0;seen=set()
    for sc,t,s in sorted(Y[y],key=lambda z:-z[0]):
        if c.get(t,0)>=2 or s[:60] in seen: continue
        c[t]=c.get(t,0)+1;seen.add(s[:60]);n+=1;print(f'[{t}]',s.strip())
        if n>=N: break
print('NONE',none)
