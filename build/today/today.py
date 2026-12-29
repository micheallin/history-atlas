"""geo/countries.js and data/states.js: every country's present outline (Natural Earth 1:50m via world-atlas), from the year its present border applies."""
import json,re,sys
from shapely.geometry import Polygon,MultiPolygon,box,Point
from shapely.ops import unary_union
C=json.load(open('b/c.json'));S=json.load(open('b/st.json'))
OLD=dict(l.split(':') for l in "usa:United States of America,can:Canada,grl:Greenland,rus:Russia,kaz:Kazakhstan,uzb:Uzbekistan,kgz:Kyrgyzstan,tjk:Tajikistan,tkm:Turkmenistan,bra:Brazil,arg:Argentina,chl:Chile,per:Peru,bol:Bolivia,col:Colombia,ven:Venezuela,ecu:Ecuador,pry:Paraguay,ury:Uruguay,guy:Guyana,sur:Suriname,flk:Falkland Is.,aus:Australia,nzl:New Zealand,fji:Fiji,wsm:Samoa,ncl:New Caledonia,pyf:Fr. Polynesia,vut:Vanuatu,slb:Solomon Is.,png:Papua New Guinea,mus:Mauritius,chn:China,twn:Taiwan,mng:Mongolia,prk:North Korea,kor:South Korea,jpn:Japan,vnm:Vietnam,lao:Laos,khm:Cambodia,idn:Indonesia,tls:Timor-Leste,mys:Malaysia,sgp:Singapore,brn:Brunei,ken:Kenya,tza:Tanzania,uga:Uganda,mar:Morocco,omn:Oman".split(','))
ID={v:k for k,v in OLD.items()}
def cut(p):
    r=p[0]
    if not any(abs(r[i][0]-r[i-1][0])>180 for i in range(1,len(r))): return [Polygon(p[0],p[1:]).buffer(0)]
    q=Polygon([[x+360 if x<0 else x,y] for x,y in r]).buffer(0)
    from shapely.affinity import translate
    return [q.intersection(box(0,-90,180,90)),translate(q.intersection(box(180,-90,361,90)),-360)]
G={}
for f in C['f']: G[f['n']]=[g for p in f['p'] for q in cut(p) for g in getattr(q,'geoms',[q]) if g.geom_type=='Polygon' and not g.is_empty]
for f in C['f']:
    if sum(g.area for g in G[f['n']])<.35:   # small states keep the full coastline
        r=f['raw']; G[f['n']]=[Polygon(p[0],p[1:]).buffer(0) for p in ([r['coordinates']] if r['type']=='Polygon' else r['coordinates'])]
nbr={C['f'][i]['n']:[C['f'][j]['n'] for j in C['nb'][i]] for i in range(len(C['f']))}
rows=[l.rstrip('\n').split('|') for l in open('b/today.txt')]
for r in rows:
    if len(r)==2:
        a=r[1][1:]; G[a]=[g for g in getattr(unary_union([q.buffer(.004) for q in G[a]+G[r[0]]]),'geoms',[unary_union([q.buffer(.004) for q in G[a]+G[r[0]]])])] if r[0] in('N. Cyprus','Somaliland','Siachen Glacier') else G[a]+G[r[0]]
# Crimea belongs to Ukraine under UN resolution 68/262, the Golan to Syria under Security Council resolution 497; the stories colour who holds them
kr=[g for g in G['Russia'] if g.contains(Point(34.3,45.3))]; assert len(kr)==1
G['Russia'].remove(kr[0]); G['Ukraine']=list(getattr(unary_union([q.buffer(.004) for q in G['Ukraine']+kr]),'geoms',[]) or [unary_union([q.buffer(.004) for q in G['Ukraine']+kr])])
gb=box(35.62,32.68,36.1,33.5); I=unary_union(G['Israel']); go=I.intersection(gb); print('golan',go.area)
G['Israel']=list(getattr(I.difference(gb),'geoms',[I.difference(gb)])); sy=unary_union([q.buffer(.004) for q in G['Syria']]+[go.buffer(.004)]); G['Syria']=list(getattr(sy,'geoms',[sy]))
enc=lambda r:' '.join(f'{x:.2f},{y:.2f}' if Polygon(r).area>.05 else f'{x:.3f},{y:.3f}' for x,y in list(r.coords)[:-1])
def add(id,gs):
    big=max(g.area for g in gs); m=min(.03,big*.3)
    out[id]=[[enc(r) for r in [g.exterior]+[i for i in g.interiors if Polygon(i).area>.03]] for g in gs if g.area>=m]
SOV=[[1946,'sov']]
PRE={**{k:SOV for k in 'armenia azerbaijan belarus estonia georgia latvia lithuania moldova ukraine'.split()},'bangladesh':[[1948,'s_pakistan']],
 'unitedarabem':[[1946,'s_trucial']],'qatar':[[1946,'s_qatarbr']],'bahrain':[[1946,'s_bahrainbr']],'kuwait':[[1946,'s_kuwaitbr']]}
SINCE={**{k:1992 for k in 'armenia azerbaijan belarus estonia georgia latvia lithuania moldova ukraine'.split()},'bangladesh':1972,'unitedarabem':1972,'qatar':1972,'bahrain':1972,'kuwait':1961}
S['STATE_HOLDERS'].update({'s_trucial':['Trucial States (British protection)','停戰諸國（英國保護）','#b98a4a'],'s_qatarbr':['Qatar (British protection)','卡達（英國保護）','#4f8fb0'],'s_bahrainbr':['Bahrain (British protection)','巴林（英國保護）','#b0566f'],'s_kuwaitbr':['Kuwait (British protection)','科威特（英國保護）','#3f8f7f']})
EARLY={'pakistan':[[1948,24.86,67.01,'Karachi','喀拉蚩'],[1959,33.6,73.05,'Rawalpindi','拉瓦爾品第']],'bra':[[1946,-22.91,-43.17,'Rio de Janeiro','里約熱內盧']],'kaz':[[1992,43.24,76.89,'Almaty','阿拉木圖']],'nigeria':[[1961,6.45,3.4,'Lagos','拉哥斯']],'tza':[[1964,-6.8,39.28,'Dar es Salaam','三蘭港']],'myanmar':[[1948,16.84,96.17,'Rangoon','仰光']],
 'cotedivoire':[[1960,5.35,-4.02,'Abidjan','阿必尚']],'burundi':[[1962,-3.38,29.36,'Bujumbura','布松布拉']],'malawi':[[1964,-15.39,35.32,'Zomba','松巴']],'srilanka':[[1948,6.93,79.86,'Colombo','可倫坡']],
 'philippines':[[1946,14.6,120.98,'Manila','馬尼拉'],[1948,14.65,121.04,'Quezon City','奎松市']],'palau':[[1994,7.34,134.48,'Koror','科羅']]}
LATE={'eqguinea':[[2026,1.59,10.82,'Ciudad de la Paz','和平城']]}
out={};ST=S['STATES'];H=S['STATE_HOLDERS'];EX={};CAP={}
PAL=['#8b6f3f','#3f7f9f','#a0573f','#5f8f4f','#7a5fa0','#b0883a','#3f8f7f','#b0566f','#5f6fa8','#8f8f3f','#9f5f8f','#4f7f5f','#c07a4a','#4f8fb0']
used={}
for n,r in [(r[0],r) for r in rows if len(r)>2]:
    id=ID.get(n) or re.sub(r'[^a-z]','',n.lower().replace('ô','o').replace('ã','a').replace('é','e'))[:12]
    y=int(r[2])
    if id not in ST:
        assert id not in H or True; hid='s_'+id
        near={used.get(m) for m in nbr[n]}; k=sum(map(ord,n))
        c=next(PAL[(k+i)%len(PAL)] for i in range(len(PAL)) if PAL[(k+i)%len(PAL)] not in near)
        en={'Bosnia and Herz.':'Bosnia and Herzegovina','Central African Rep.':'Central African Republic','Dem. Rep. Congo':'DR Congo','Congo':'Republic of the Congo','Dominican Rep.':'Dominican Republic','Eq. Guinea':'Equatorial Guinea','Macedonia':'North Macedonia','S. Sudan':'South Sudan','W. Sahara':'Western Sahara (status undecided)','Czechia':'Czechia','eSwatini':'Eswatini','St. Vin. and Gren.':'St Vincent and the Grenadines','Antigua and Barb.':'Antigua and Barbuda','Marshall Is.':'Marshall Islands','Puerto Rico':'Puerto Rico (US)','Faeroe Is.':'Faroe Islands (Denmark)'}.get(n,n)
        H[hid]=[en,r[1],c]; ST[id]=PRE.get(id,[])+[[SINCE.get(id,y),hid]]
    used[n]=H[ST[id][-1][1]][2]; EX[id]=y
    if n=='United States of America':
        al=[g for g in G[n] if g.centroid.y>50 and (g.centroid.x<-125 or g.centroid.x>0)]; hi=[g for g in G[n] if g.centroid.y<30 and g.centroid.x<-150]
        add('alaska',al);add('hawaii',hi);EX['alaska']=EX['hawaii']=1946; add('usa',[g for g in G[n] if g not in al and g not in hi])
    elif n=='France':
        gf=[g for g in G[n] if g.centroid.x<-50 and g.centroid.y<7]; add('guf',gf); EX['guf']=1946; add(id,[g for g in G[n] if g not in gf])
    else: add(id,G[n])
    if r[4]!='-':
        la,lo=map(float,r[5].split(',')); CAP[id]=EARLY.get(id,[])+[[max(y,int(r[6]) if len(r)>6 else 0),la,lo,r[3],r[4]]]+LATE.get(id,[])
j=lambda o:json.dumps(o,ensure_ascii=False,separators=(',',':'))
w='geo' ; import os; os.makedirs('n/geo',exist_ok=True);os.makedirs('n/data',exist_ok=True)
s='/* Outlines for data/states.js: today\'s countries, simplified from Natural Earth 1:50m (public domain). id -> polygons -> rings "lon,lat …" */\nwindow.COUNTRIES='+j(out)+';\n'
open('n/geo/countries.js','w').write(s)
d='''/* Present-day countries on the world chronicle. Outlines: geo/countries.js (Natural Earth, public domain). Built by build/today.py from build/today.txt.
   STATE_HOLDERS: id -> [English, 中文, colour].
   STATES: outline id -> [[first year, holder id], …]. The outline is today's border: start a line no earlier than the year from which that is a fair sketch.
   STATE_EXACT: outline id -> year from which the real border replaces the rough areas of the stories (js/world.js). Before it, the outline only fills ground no story draws.
   STATE_CAPITALS: outline id -> [[first year, lat, lon, English, 中文], …]. */
'''
d+='window.STATE_HOLDERS={\n'+',\n'.join(' '+j(k)+':'+j(v) for k,v in H.items())+'\n};\nwindow.STATES={\n'+',\n'.join(' '+j(k)+':'+j(v) for k,v in ST.items())+'\n};\nwindow.STATE_EXACT='+j(EX)+';\nwindow.STATE_CAPITALS={\n'+',\n'.join(' '+j(k)+':'+j(v) for k,v in CAP.items())+'\n};\n'
open('n/data/states.js','w').write(d)
print([k for k in list(PRE) if k not in out]);print([k for k in list(EARLY)+list(LATE) if k not in CAP]);print(len(out),len(s),len(d),[k for k in ST if k not in out],[r[0] for r in rows if r[0] not in G])
