import re,json,glob,urllib.parse
D='/home/user/atlas/';ME={'three-kingdoms','sengoku','koxinga','meiji'}
F={};R=json.load(open('res.json'))
def files(s):return [D+'build/src/%s.js'%s] if s not in ME else ([D+'data/meiji.js',D+'build/meiji/ev1.py',D+'build/meiji/ev2.py'] if s=='meiji' else [D+'data/%s.js'%s])
def get(p):
    if p not in F:F[p]=open(p).read()
    return F[p]
for l in open('ed.txt'):
    k,a,b,c,d=l.rstrip('\n').split('|');s,ev=k.split()
    for o,n in((a,c),(b,d)):
        hit=0
        for p in files(s):
            t=get(p)
            for q in (o,o.replace("'","\\'")):
                if t.count(q)==1:
                    # only within the event
                    F[p]=t.replace(q,n.replace("'","\\'"));hit+=1;break
                elif t.count(q)>1:print('MULTI',k,q)
        if hit!=(2 if s=='meiji' else 1):print('EDIT?',k,o,hit)
BE={'左傳':'Zuo zhuan','史記':'Records of the Grand Historian','後漢書':'Book of the Later Han','晉書':'Book of Jin','通鑑':'Zizhi Tongjian','舊唐書':'Old Book of Tang','續通鑑':'Xu Zizhi Tongjian','元史':'History of Yuan','明史':'History of Ming','清史稿':'Draft History of Qing'}
BZ={'左傳':'左傳','通鑑':'資治通鑑','續通鑑':'續資治通鑑'}
DU={'僖公':'Duke Xi','宣公':'Duke Xuan','襄公':'Duke Xiang','昭公':'Duke Zhao'}
new={}
def src(x):
    if x.startswith('zw:'):
        t,_,z=x[3:].partition('~');z=z or t
        return 'zw',(f'Chinese Wikipedia: {z}',f'{z}（中文維基百科）'),'https://zh.wikipedia.org/wiki/'+urllib.parse.quote(t.replace(' ','_'))
    if '~' in x:
        t,z=x.split('~');return 'en',(t,f'{t}（{z}）'),'https://en.wikipedia.org/wiki/'+urllib.parse.quote(t.replace(' ','_'),safe="()/,–")
    p=x.split('/');b=p[0];u='https://zh.wikisource.org/wiki/'+urllib.parse.quote(R['ws'][x],safe='/()')
    if b=='左傳':return 'ws',(f'Zuo zhuan, {DU[p[1]]} (Chinese text)',f'《左傳》{p[1]}'),u
    v=p[1].replace('下',' part 2');zv=p[1]
    return 'ws',(f'{BE[b]}, ch. {v} (Chinese text)','《%s》卷%s'%(BZ.get(b,b),zv)+(' '+p[2] if len(p)>2 else '')),u
cnt=[0,0]
for l in open('map.txt'):
    k,v=l.rstrip('\n').split('|');s,ev=k.split()
    p=files(s)[0];t=get(p);ids=[]
    for x in v.split(';'):
        kind,n,u=src(x)
        un=lambda z:urllib.parse.unquote(z)
        key=(s,u)
        if key not in new:
            if s in ME:
                m=next((m for m in re.finditer(r"(?:^|[{,\n])\s*['\"]?([\w-]+)['\"]?\s*:\s*\{\s*['\"]?n['\"]?:[^{}]*?url['\"]?:\s*(['\"])((?:\\.|(?!\2).)*)\2",t) if un(m[3].replace("\\'","'"))==un(u)),None)
                if m:new[key]=(m[1],None)
            else:
                blk='\n'.join(re.findall(r'SRC\(`(.*?)`\)',t,re.S))
                for q in blk.split('\n'):
                    a=q.split('|')[0].strip()
                    if ' ' in a and kind=='en' and a.split(' ',1)[1]==n[0]:new[key]=(a.split(' ',1)[0],None)
            if key not in new:
                new[key]=('x%d'%(1+sum(1 for a in new if a[0]==s and new[a][1])),(kind,n,u))
        ids.append(new[key][0])
    for p in files(s):
        t=get(p)
        if p.endswith('.py'):continue
        if s in ME:
            m=re.search(r"\{\s*['\"]?id['\"]?:\s*['\"]%s['\"]"%re.escape(ev),t)
            j=re.compile(r"['\"]?src['\"]?:\s*\[([^\]]*)\]").search(t,m.end());nx=re.compile(r"\{\s*['\"]?id['\"]?:").search(t,m.end())
            assert j and (not nx or j.start()<nx.start()),k
            cur=re.findall(r"['\"]([^'\"]+)['\"]",j[1]);qt='"' if '"' in j[1] else "'"
            al=cur+[i for i in ids if i not in cur];F[p]=t[:j.start(1)]+','.join(qt+i+qt for i in al)+t[j.end(1):]
        else:
            m=re.search(r"E\('%s',"%re.escape(ev),t);assert m,k
            j=re.compile(r"'([^']*)',\s*\[['\"]").search(t,m.end());assert j and j.start()-m.end()<250,k
            cur=j[1].split();al=cur+[i for i in ids if i not in cur];F[p]=t[:j.start(1)]+' '.join(al)+t[j.end(1):]
        cnt[0]+=1;cnt[1]+=len(al)-len(cur)
# declare
for s in {a[0] for a in new}:
    it=[(i,d) for (a,_),(i,d) in new.items() if a==s and d]
    if not it:continue
    p=files(s)[0];t=get(p);print(s,'new sources',len(it))
    if s in ME:
        i=re.search(r'^\s*[\'"]?sources[\'"]?:\s*\{',t,re.M).end()
        F[p]=t[:i]+'\n'+'\n'.join(' '+json.dumps(a)[1:-1]+':'+json.dumps({'n':list(d[1]),'url':d[2]},ensure_ascii=False)+',' for a,d in it)+t[i:]
        json.dump({a:{'n':list(d[1]),'url':d[2]} for a,d in it},open(s+'.src.json','w'),ensure_ascii=False)
    else:
        L=[]
        for a,d in it:
            L.append(f'{a} {d[1][0]} | '+d[1][1][len(d[1][0])+1:-1] if d[0]=='en' else f'{a} {d[2]} | {d[1][0]} | {d[1][1]}')
        i=t.index('SRC(`');j=t.index('`',i+5);F[p]=t[:j].rstrip('\n')+'\n'+'\n'.join(L)+t[j:]
B=D+'build/build.js';t=open(B).read()
if 'URL | en' not in t:
    t=t.replace("// SRC: 'id English Wikipedia title | zh'","// SRC: 'id English Wikipedia title | zh'   or 'id URL | en | zh'")
    t=t.replace("const [a,zh]=l.split('|').map(x=>x.trim());const i=a.indexOf(' ');const k=a.slice(0,i),T=a.slice(i+1);","const [a,zh,zh2]=l.split('|').map(x=>x.trim());const i=a.indexOf(' ');const k=a.slice(0,i),T=a.slice(i+1);if(/^https?:/.test(T)){A.sources[k]={n:[zh,zh2],url:T};return;}")
    F[B]=t
import sys
print(cnt)
if '-w' in sys.argv:
    for p,t in F.items():open(p,'w').write(t)
