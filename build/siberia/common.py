"""Shared helpers for the Middle East stories (mesopotamia, caliphate, ottoman)."""
import sys,os,re,urllib.parse
for d in (os.path.dirname(os.path.abspath(__file__)),os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'/mnt/project-files/atlas-template/build'):
    if d not in sys.path: sys.path.append(d)
from jslit import lit,event
WIKI='https://en.wikipedia.org/wiki/'
def wurl(t): return WIKI+urllib.parse.quote(t.replace(' ','_'),safe="_()',")
class Story:
    def __init__(s,id): s.id=id; s.EV=[]; s.SRC={}; s.R={}; s.P={}; s.W={}; s.F={}; s.C0={}
    def region(s,k,en,zh,seeds,reach): s.R[k]=(en,zh,seeds,reach)
    def ctl(s,f,ks):
        for k in ks.split(): s.C0['r_'+k]=f
    def place(s,k,la,lo,en,zh,kd='city',approx=None): s.P[k]=(la,lo,kd,en,zh,approx)
    def fac(s,k,en,zh,sen,szh,c,em): s.F[k]={'n':[en,zh],'short':[sen,szh],'c':c,'em':em if isinstance(em,dict) else {'txt':em}}
    def who(s,k,en,zh,f,life,ren,rzh,fic=None):
        s.W[k]={'n':[en,zh],'f':f,'life':life,'role':[ren,rzh]}
        if fic: s.W[k]['fic']=fic
    def src(s,x):
        """'Title|中文' -> source id"""
        if '|' not in x: return x
        en,zh=x.split('|'); k=re.sub(r'\W+','',en.lower())[:30]
        s.SRC.setdefault(k,{'n':[en,f'{en}（{zh}）'],'url':wurl(en)}); return k
    def E(s,id,ph,y,at,t,d,y2=None,ap=0,m=None,dd=None,note=None,src=(),set=None,alt=None,works=(),r=(),**k):
        dt={'y':y}
        if m: dt['m']=m
        if dd: dt['d']=dd
        if ap: dt['approx']=1
        if note: dt['note']=list(note)
        if y2:
            dt['y2']=y2
            if y<0 and y2<0: dt['label']=[('c. ' if ap else '')+f'{-y}–{-y2} BC',('約 ' if ap else '')+f'西元前 {-y}–{-y2} 年']
        e={'id':id,'ph':ph,'date':dt,'at':at if at in s.P else 'r_'+at,'t':list(t),'d':list(d)}
        e.update({a:(list(b) if isinstance(b,tuple) else b) for a,b in k.items()})
        e['src']=[s.src(x) for x in src]
        if r: e['r']=list(r)
        if set: e['set']={'r_'+a:f for ks,f in set.items() for a in ks.split()}
        if alt: e['alt']={'trad':'tale','t':list(alt[0]),'d':list(alt[1])}; e['trad']='hist'
        if works: e['works']=list(works)
        for f in('side','who'):
            if f in e and isinstance(e[f],str): e[f]=e[f].split()
        s.EV.append(e)
    def write(s,out,meta,mp,groups,trads,phases,intro,caveats,power,head):
        places={}
        for k,(en,zh,sd,rc) in s.R.items():
            places['r_'+k]={'ll':[round(sum(p[i] for p in sd)/len(sd),2) for i in(0,1)],'k':'region','seeds':sd,'reach':rc,'n':[en,zh]}
        for k,(la,lo,kd,en,zh,ap) in s.P.items():
            places[k]={'ll':[la,lo],'k':kd,'n':[en,zh]}
            if ap: places[k]['cert']=0; places[k]['note']=list(ap)
        mp['control0']=s.C0
        A={'meta':meta,'map':mp,'groups':groups,'traditions':trads,'phases':phases,'factions':s.F,'people':s.W,'places':places,'sources':s.SRC,'intro':intro,'caveats':caveats,'power':power,'events':s.EV}
        o=f"/* {head} */\nwindow.ATLAS_DATA=window.ATLAS_DATA||{{}};\nwindow.ATLAS_DATA['{s.id}']={{\n"
        for k,v in A.items():
            if k in('people','places','factions','sources'): o+=k+':{'+','.join('\n  '+(a if re.match(r'^[A-Za-z_]\w*$',a) else repr(a))+':'+lit(b) for a,b in v.items())+'},\n'
            elif k=='events': o+='events:[\n'+',\n'.join(event(e) for e in v)+'\n]\n'
            else: o+=k+':'+lit(v)+',\n'
        open(out,'w').write(o+'};\n')
        unused=[p for p in s.P if not any(p==e['at'] or any(p in r['p'] for r in e.get('r',[])) for e in s.EV)]
        up=[w for w in s.W if not any(w in e.get('who',[]) for e in s.EV)]
        print(s.id,len(s.EV),'events',sum(1 for e in s.EV if e.get('works')),'with works',len(o),'unused places',unused,'unused people',up)
def handover(ev,more={},unset={},put={},src={},sid=lambda x:x):
    """Explain changes of control on the card where the map changes colour.
    more: id -> (en,zh) sentences appended to the text; unset/put: id -> regions moved off/onto that event; src: id -> extra sources."""
    E={e['id']:e for e in ev}
    for i,(en,zh) in more.items(): d=E[i]['d']; E[i]['d']=[d[0]+' '+en,d[1]+zh]
    for i,ks in unset.items():
        for k in ks.split(): del E[i]['set']['r_'+k]
        if not E[i]['set']: del E[i]['set']
    for i,m in put.items():
        for ks,f in m.items():
            for k in ks.split(): E[i].setdefault('set',{})['r_'+k]=f
    for i,xs in src.items(): E[i]['src']=list(E[i].get('src',[]))+[k for k in map(sid,xs) if k not in E[i].get('src',[])]
def rt(f,by,*p,**k): return dict(p=[list(q) if isinstance(q,tuple) else q for q in p],f=f,by=by if isinstance(by,str) else list(by),**k)
def wk(work,author,says,src,quote=None):
    w={'work':list(work),'author':list(author),'says':list(says)}
    if quote: w['quote']=list(quote)
    w['src']=src if src.startswith('http') else wurl(src); return w
def ph(i,c,en,zh,a,b): return {'id':i,'c':c,'n':[en,zh],'span':[a,b]}
