"""Basemap and regions of the story 'siberia' (Russia's way east). Natural Earth 50m land/rivers/lakes, 10m provinces.
Usage: python3 geo_siberia.py <dir with ne_*.geojson> <geo out.js> <regions out.js>   Longitudes run on past 180 (Alaska = 190..220)."""
import json,sys
from shapely.geometry import shape,box,Polygon,MultiPolygon
from shapely.ops import unary_union
from shapely.affinity import translate
D,GO,RO=sys.argv[1:4]
ld=lambda n:json.load(open(f'{D}/{n}.geojson'))['features']
fix=lambda g:g if g.is_valid else g.buffer(0)
def east(g): # -180..-130 -> 180..230
    a=g.intersection(box(0,-90,180.0001,90)); b=translate(g.intersection(box(-180.0001,-90,-108,90)),360); return unary_union([a.buffer(.0008),b.buffer(.0008)]) if not b.is_empty else a
F=box(-12,20,250,82)
enc=lambda c:' '.join(f'{x:.3f},{y:.3f}' for x,y in c)
def polys(g): return [p for p in getattr(g,'geoms',[g]) if p.geom_type=='Polygon' and not p.is_empty]
def rings(g,tol,amin,holes=True):
    o=[]
    for p in polys(g):
        for i,r in enumerate([p.exterior,*(p.interiors if holes else [])]):
            if Polygon(r).area>=amin:
                s=Polygon(r).simplify(tol); 
                if not s.is_empty and s.geom_type=='Polygon': o.append(enc(s.exterior.coords))
    return o
land=east(unary_union([fix(shape(f['geometry'])) for f in ld('ne_50m_land')])).intersection(F)
RIV={'Volga':'volga','Kama':'kama','Ob':'ob','Irtysh':'irtysh','Yenisey':'yenisey','Lena':'lena','Amur':'amur','Angara':'angara','Aldan':'aldan','Kolyma':'kolyma','Indigirka':'indigirka','Ural':'ural','Don':'don','Syr Darya':'syrdarya','Syrdarya':'syrdarya','Amu  Darya':'amudarya','Tobol':'tobol','Ishim':'ishim','Shilka':'shilka','Argun':'argun','Ussuri':'ussuri','Dnieper':'dnieper','Dnipro':'dnieper','Yana':'yana','Olenek':'olenek','Vilyuy':'vilyuy','Anadyr':'anadyr','Yukon':'yukon','Nizhnyaya Tunguska':'ntunguska','Pechora':'pechora','Northern Dvina':'dvina','Severnaya Dvina':'dvina','Dvina':'dvina','Maya':'maya','Selenge (Selenga)':'selenga','Ertis':'irtysh','Ergun':'argun','Anadyr’':'anadyr','Olenëk':'olenek','Dnepre':'dnieper','Kamchatka':'kamchatka'}
rv=[];names=set()
for f in ld('ne_50m_rivers_lake_centerlines'):
    n=(f['properties'].get('name_en') or f['properties'].get('name') or ''); names.add(n)
    k=RIV.get(n) or RIV.get(f['properties'].get('name') or '')
    if not k: continue
    g=shape(f['geometry']); 
    if g.bounds[0]<-125: g=translate(g,360)
    if not g.intersects(F): continue
    for l in getattr(g,'geoms',[g]): rv.append([k,enc(l.simplify(.03).coords)])
print('rivers',sorted({k for k,_ in rv}))
lakes=[]
for f in ld('ne_50m_lakes'):
    g=fix(shape(f['geometry']))
    if g.bounds[0]<-125: g=translate(g,360)
    if g.within(F) and g.area>.12: lakes+=rings(g,.02,.1)
open(GO,'w').write('window.GEO=window.GEO||{};window.GEO["siberia"]='+json.dumps({'land':rings(land,.035,.03),'rivers':rv,'lakes':lakes},separators=(',',':'))+';')
P={}
for f in ld('ne_10m_admin_1_states_provinces'):
    p=f['properties']; 
    if p['adm0_a3'] in('RUS','KAZ','KGZ','UZB','TKM','TJK','USA') and p['name'] : P.setdefault(p['adm0_a3']+':'+p['name'],[]).append(fix(shape(f['geometry'])))
def G(c,ns): 
    out=[]
    for n in ns.split(';'):
        k=c+':'+n.strip(); assert k in P,(k,[x for x in P if x.startswith(c)]); out+=P.pop(k) if n in ONCE else P[k]
    return unary_union(out)
ONCE=()
R={}
def rg(k,c,ns,clip=None,cut=None):
    g=G(c,ns); g=east(g) if c in('USA',) or any(n in ns for n in('Chukchi',)) else g
    if clip: g=g.intersection(clip if not isinstance(clip,tuple) else box(*clip))
    if cut is not None: g=g.difference(cut if not isinstance(cut,tuple) else box(*cut))
    R['r_'+k]=unary_union([R['r_'+k],g]) if 'r_'+k in R else g
rg('mosc','RUS',"Moskovskaya;Moskva;Tver';Yaroslavl';Kostroma;Vladimir;Ivanovo;Tula;Kaluga;Nizhegorod;Orel;Mordovia")
rg('ryaz','RUS',"Pskov;Ryazan'")
rg('novg','RUS',"Novgorod;Vologda;Arkhangel'sk;Nenets;Murmansk;Karelia")
rg('ingr','RUS',"Leningrad;City of St. Petersburg")
rg('smol','RUS',"Smolensk;Bryansk")
rg('field','RUS',"Kursk;Belgorod;Voronezh;Lipetsk;Tambov;Penza")
rg('don','RUS',"Rostov")
rg('kuban','RUS',"Krasnodar;Adygey;Stavropol'")
rg('cauc','RUS',"Karachay-Cherkess;Kabardin-Balkar;North Ossetia;Ingush;Chechnya;Dagestan")
rg('astr','RUS',"Astrakhan';Kalmyk;Volgograd;Saratov")
rg('kazan','RUS',"Tatarstan;Mariy-El;Chuvash;Udmurt;Ul'yanovsk;Samara")
rg('perm','RUS',"Perm';Komi;Kirov")
rg('bash','RUS',"Bashkortostan;Orenburg;Chelyabinsk")
rg('mansi','RUS',"Sverdlovsk")
rg('sibir','RUS',"Tyumen';Kurgan;Omsk")
rg('ob','RUS',"Khanty-Mansiy;Yamal-Nenets")
rg('tomsk','RUS',"Tomsk;Kemerovo;Novosibirsk")
rg('altai','RUS',"Altay"); rg('galtai','RUS',"Gorno-Altay")
T=box(60,60.5,130,82)
rg('yenn','RUS',"Krasnoyarsk",clip=T); rg('yens','RUS',"Krasnoyarsk",cut=T)
rg('khak','RUS',"Khakass"); rg('tuva','RUS',"Tuva")
rg('irk','RUS',"Irkutsk"); rg('trans','RUS',"Buryat;Chita")
N=box(100,66.5,170,82)
rg('yakn','RUS',"Sakha (Yakutia)",clip=N); rg('yak','RUS',"Sakha (Yakutia)",cut=N)
A=Polygon([(129,45),(141.5,45),(141.5,53.2),(138.5,53.6),(135.5,54.3),(129,54.6)])
rg('okh','RUS',"Khabarovsk",cut=A); rg('okh','RUS',"Maga Buryatdan"); rg('amur','RUS',"Amur;Yevrey"); 
LB=box(129,49.2,142,56)
rg('amur','RUS',"Khabarovsk",clip=A.intersection(LB)); rg('prim','RUS',"Primor'ye"); rg('prim','RUS',"Khabarovsk",clip=A.difference(LB))
rg('kam','RUS',"Kamchatka"); rg('chuk','RUS',"Chukchi Autonomous Okrug")
rg('sakn','RUS',"Sakhalin",clip=(141,50,145.5,56)); rg('saks','RUS',"Sakhalin",clip=(141,45.5,145.2,50))
S=box(160,50,232,61.7)
rg('alas','USA',"Alaska",clip=S); rg('alan','USA',"Alaska",cut=S)
rg('kjun','KAZ',"West Kazakhstan;Atyrau;Aqtöbe;Mangghystau")
rg('kmid','KAZ',"North Kazakhstan;Qostanay;Pavlodar;Aqmola;Astana;Qaraghandy;East Kazakhstan")
rg('ksen','KAZ',"Almaty;Almaty City;Zhambyl;South Kazakhstan;Qyzylorda")
rg('kirg','KGZ',"Ysyk-Köl;Naryn;Chuy;Talas;Bishkek")
rg('khok','KGZ',"Osh;Jalal-Abad;Batken"); rg('khok','UZB',"Ferghana;Namangan;Andijon;Tashkent;Sirdaryo;Jizzakh"); rg('khok','TJK',"Leninabad")
rg('khiva','UZB',"Karakalpakstan;Khorezm"); rg('khiva','TKM',"Tashauz")
rg('bukh','UZB',"Samarkand;Kashkadarya;Surkhandarya;Navoi;Bukhoro"); rg('bukh','TJK',"Tadzhikistan Territories;Khatlon;Dushanbe"); rg('bukh','TKM',"Chardzhou")
rg('turkm','TKM',"Mary;Ahal;Balkan")
L=land.buffer(.03); out={};U={}
import shapely
keys=list(R)
# shared borders stay shared: simplify the whole coverage at once
gs=[fix(shapely.set_precision(R[k].buffer(.004),.001)) for k in keys]
done=None;cl=[]
for g in gs:
    h=g if done is None else g.difference(done); cl.append(h); done=h if done is None else unary_union([done,h])
sm=shapely.coverage_simplify([MultiPolygon([q for q in polys(fix(shapely.set_precision(c,.001))) if q.area>.0005]) for c in cl],.055)
for k,g in zip(keys,sm):
    g=fix(g); parts=[g]
    if g.bounds[2]>180.01 and g.bounds[0]<179: parts=[g.intersection(box(0,0,180,90)),g.intersection(box(180,0,240,90))]
    out[k]=[r for q in parts for r in rings(q,0.0001,.06 if k!='r_saks' else .02,False)]; c=max((p for p in polys(parts[0])),key=lambda p:p.area).representative_point(); U[k]=[round(c.y,1),round(c.x,1)]
open(RO,'w').write('window.REGIONS=window.REGIONS||{};window.REGIONS["siberia"]='+json.dumps(out,separators=(',',':'))+';')
print(json.dumps(U)); print(len(open(GO).read())//1000,len(open(RO).read())//1000,'KB')
