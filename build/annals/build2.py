t15=open('ws/史記 (維基文庫點校本)_卷015').read()
S15={-int(m[1]):re.sub(r'[①②③④]|\s','',re.sub(r'\s*\n?\|\s*(?:[一二三四五六七八九十]+(?=[^\d年月]))?','。',re.sub(r"<ref.*?</ref>|colspan=\"?\d+\"?\s*\||<[^>]*>|'''?|\[\[[^|\]]*\||\]\]",'',m[2]))) for m in re.finditer(r'\[\[w:前(\d+)年\|\d+\]\](.*?)(?=\n\|-|\Z)',t15,re.S)}
SRC['sj15']={'n':['Records of the Grand Historian, ch. 15 (yearly table)','《史記》卷十五 六國年表'],'u':U('史記 (維基文庫點校本)/卷015')}
import tj
TJ=tj.load()
def tjsrc(v):
    if v>=1000:
        k,n=divmod(v,1000);sid=f'x{v}'
        en,zh,ti={1:('Continuation of the Zizhi Tongjian (Qing spellings of foreign names)','《續資治通鑑》（外族人名用清代譯字）',f'續資治通鑑/卷{n:03d}'),2:('History of Ming, basic annals','《明史》本紀',f'明史 (維基文庫點校本)/卷{n}'),3:('Draft History of Qing, basic annals','《清史稿》本紀',f'清史稿/卷{n}')}[k]
        SRC[sid]={'n':[f'{en}, vol. {n}',f'{zh} 卷{n}'],'u':U(ti)};return sid
    sid=f'tj{v:03d}';SRC[sid]={'n':[f'Zizhi Tongjian, vol. {v}',f'《資治通鑑》卷{v}'],'u':U(f'資治通鑑 (維基文庫點校本)/卷{v:03d}')};return sid
def tjq(y,key,lim=42):
    for v,h,x in TJ.get(y,[]):
        q=quoteof(re.sub(r'\s','',x),key,lim)
        if q:return v,h,q
miss=[]
for a in rd('cn04'):
    y=int(a[0])
    if len(a)>4:
        r=tjq(y,a[3])
        if not r:miss.append(a);continue
        add(y,a[1],a[2],tjsrc(r[0]),['Zizhi Tongjian',f'《資治通鑑》{r[1]}'],r[2])
    else:
        q=quoteof(S15[y],a[3],40)
        if not q:miss.append(a);continue
        add(y,a[1],a[2],'sj15',['Records of the Grand Historian, yearly table','《史記·六國年表》'],q)
for m in miss:print('MISS',m)
