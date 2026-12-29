import json,re,sys,glob,subprocess
sys.path.insert(0,'/root/w/ann')
from urllib.parse import quote
from opencc import OpenCC
_c=OpenCC('t2s').convert;_m={}
def c(s):return ''.join(_m.get(x) or _m.setdefault(x,(_c(x)+x)[0]) for x in s)
H=r'[^\u3400-\u9fff]'
U=lambda t:'https://zh.wikisource.org/wiki/'+quote(t.replace(' ','_'),safe='/()')
Y=json.load(open('zuo.json'))
story=set(json.loads(subprocess.check_output(['node','-e',"const fs=require('fs');global.window={};for(const f of 'shangzhou qin han three-kingdoms jin16 suitang wudai song yuan ming qing'.split(' '))(0,eval)(fs.readFileSync('/home/user/atlas/data/'+f+'.js','utf8'));const s=new Set();for(const k in window.ATLAS_DATA)for(const e of window.ATLAS_DATA[k].events)s.add(e.date.y);console.log(JSON.stringify([...s]))"])))
SRC={};items=[]
DU={'隱公':'Yin','桓公':'Huan','莊公':'Zhuang','閔公':'Min','僖公':'Xi','文公':'Wen','宣公':'Xuan','成公':'Cheng','襄公':'Xiang','昭公':'Zhao','定公':'Ding','哀公':'Ai'}
ST={-722:'隱公',-711:'桓公',-693:'莊公',-661:'閔公',-659:'僖公',-626:'文公',-608:'宣公',-590:'成公',-572:'襄公',-541:'昭公',-509:'定公',-494:'哀公'}
def cn(n):
    d='〇一二三四五六七八九'
    if n==1:return '元'
    a,b=divmod(n,10);return ('' if a==0 else ('十' if a==1 else d[a]+'十'))+(d[b] if b else '')
def quoteof(txt,key,lim=42):
    """enclosing sentence of key in txt (whitespace-free); returns traditional text"""
    t=re.sub(r'[．‧·.]','，',txt);k=c(re.sub(H,'',key))
    pos=[i for i,ch in enumerate(t) if re.match(r'[\u3400-\u9fff]',ch)];s=c(''.join(t[i] for i in pos))
    assert len(s)==len(pos);j=s.find(k)
    if j<0:return None
    a,b=pos[j],pos[j+len(k)-1]+1
    if '。' not in t:lim=16
    A=max(t.rfind(x,0,a) for x in '。；：「」『』！？')+1;Bs=[x for x in (t.find(x,b) for x in '。；」』！？「') if x>=0];B=min(Bs) if Bs else len(t)
    if B-A>lim:
        A=max(A,t.rfind('，',0,a)+1);n=t.find('，',b);B=min(B,n if n>=0 else B)
    if B-A>lim:A,B=a,b
    return t[A:B].strip('，。、 ')
def split(e,z):
    es=re.split(r'(?<=\.)\s+(?=[A-Z])',e.strip());zs=[x+'。' for x in z.strip().rstrip('。').split('。')]
    if len(es)>1 and len(zs)>1:return es[0].rstrip('.'),' '.join(es[1:]),zs[0].rstrip('。'),''.join(zs[1:])
    if len(es)>1:return es[0].rstrip('.'),' '.join(es[1:]),z.rstrip('。'),''
    return e.rstrip('.'),'',z.rstrip('。'),''
def add(y,e,z,sid,cite,q):
    if y in story:return
    te,de,tz,dz=split(e,z)
    items.append({'date':{'y':y},'t':[te,tz],'d':[(de+' ' if de else '')+f'{cite[0]}: “{q}”.',dz+f'{cite[1]}：「{q}」。'],'src':sid})
t14=open('ws/史記 (維基文庫點校本)_卷014').read()
SJ={-int(m[1]):re.sub(r'\s*\n?\|','。',re.sub(r"<ref.*?</ref>|<[^>]*>|'''?",'',m[2])) for m in re.finditer(r'\[\[w:前(\d+)年\|\d+\]\](.*?)(?=\n\|-|\Z)',t14,re.S)}
def rd(p):return [l.rstrip('\n').split('|') for l in open('src/'+p+'.txt') if l.strip()]
for a in rd('cn00'):
    b,n,name=a[4].split('/');n=n.replace('卷','').zfill(3) if b=='史記' else n
    sid={'史記':'sj','國語':'gy'}[b]+re.sub(r'\D','',n)
    SRC[sid]={'n':[f'Records of the Grand Historian, ch. {int(n)}' if b=='史記' else 'Discourses of the States, ch. 16',f'《{b}》'+(f'卷{int(n)} {name}' if b=='史記' else f'卷十六 {name}')],'u':U(f'史記 (維基文庫點校本)/卷{n}' if b=='史記' else '國語/卷16')}
    add(int(a[0]),a[1],a[2],sid,['Records of the Grand Historian' if b=='史記' else 'Discourses of the States',f'《{b}·{name}》'],a[3])
SRC['sj14']={'n':['Records of the Grand Historian, ch. 14 (yearly table)','《史記》卷十四 十二諸侯年表'],'u':U('史記 (維基文庫點校本)/卷014')}
for a in rd('cn01'):
    q=quoteof(re.sub(r'\s','',SJ[int(a[0])]),a[3],30);assert q,a
    q=re.sub(r'^([一二三四五六七八九十]+)(?=[^\d年月])','',q) if not a[3].startswith(q[:2]) else q
    add(int(a[0]),a[1],a[2],'sj14',['Records of the Grand Historian, yearly table','《史記·十二諸侯年表》'],q)
zc=open('/root/w/norm/左传.txt').read();EX={-690:'紀侯大去其國',-680:'荊入蔡',-670:'戎侵曹',-676:'公追戎于濟西',-548:'齊崔杼弒其君光'}
for f in('cn02','cn03'):
    for a in rd(f):
        y=int(a[0]);b=max(k for k in ST if k<=y);d=ST[b];n=y-b+1;sid='zz'+DU[d].lower()
        SRC[sid]={'n':[f'Spring and Autumn Annals with Zuo zhuan, Duke {DU[d]}',f'《春秋左氏傳》{d}'],'u':U('春秋左氏傳/'+d)}
        T=Y.get(str(y),{'j':'','z':''});q=EX.get(y) or quoteof(T['j'],a[3]) or quoteof(T['z'],a[3]);assert q,a
        add(y,a[1],a[2],sid,[f'Zuo zhuan, Duke {DU[d]} year {n}',f'《左傳》{d}{cn(n)}年'],q)
import importlib.util,os;END=int(os.environ.get("END","220"))
if os.path.exists('build2.py'):exec(open('build2.py').read())
if os.path.exists('build3.py'):exec(open('build3.py').read())
have={i['date']['y'] for i in items};none=[]
for y in range(-841,END+1):
    if y==0 or y in have or y in story:continue
    if none and none[-1].get('y2',none[-1]['y'])==y-1:none[-1]['y2']=y
    elif y>-404:none.append({'y':y,'why':none_tj(y)})
    else:none.append({'y':y,'why':['The yearly table in the Records of the Grand Historian has an entry for this year, but it lists only the reign years of the rulers and no event.','《史記·十二諸侯年表》有這一年，但只列各國國君在位年數，沒有記事。']})
for n in none:
    if n['y']==-217:n['why']=['The Records of the Grand Historian states that nothing happened this year.','《史記·秦始皇本紀》寫「三十年，無事」。']
items.sort(key=lambda i:i['date']['y'])
us={s for i in items for s in ([i['src']] if isinstance(i['src'],str) else i['src'])};SRC={k:v for k,v in SRC.items() if k in us}
J=lambda o:json.dumps(o,ensure_ascii=False,separators=(',',':'))
def dump(path,key,S,I,N,note):
    open(path,'w').write(f'/* {note} Format: see data/annals.js */\nwindow.ANNALS=window.ANNALS||{{}};\nANNALS[{key!r}]={{\n  sources:{{\n'+',\n'.join(f'    {J(k)}:{J(v)}' for k,v in S.items())+'\n  },\n  items:[\n'+',\n'.join('    '+J(i) for i in I)+'\n  ],\n  none:[\n'+',\n'.join('    '+J(i) for i in N)+'\n  ]\n};\n')
PARTS=[('asia-china',-900,220),('asia-china-2',221,959),('asia-china-3',960,1367),('asia-china-4',1368,1911),('asia-china-5',1912,1945)]
if __name__=='__main__':
    for k,a,b in PARTS:
        I=[i for i in items if a<=i['date']['y']<=b];N=[n for n in none if a<=n['y']<=b]
        if not I:continue
        u={x for i in I for x in ([i['src']] if isinstance(i['src'],str) else i['src'])}
        dump(f'/home/user/atlas/data/annals-{k}.js',k,{x:v for x,v in SRC.items() if x in u},I,N,'China, year by year. Generated by build/annals/build1.py.');print(k,len(I),len(N))
