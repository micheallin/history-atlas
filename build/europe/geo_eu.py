import json,re,sys
from shapely.geometry import shape,box
s=open('/mnt/project-files/atlas-template/build/geo.py').read()
s=s[:s.index("build('china'")].replace('/home/claude/geo/','/tmp/w/ne/').replace('/home/claude/site/geo/','/tmp/w/site/geo/')
exec(s)
RV={'danube':['Danube','Donau'],'rhine':['Rhine','Rhein'],'euphrates':['Euphrates'],'tigris':['Tigris'],'nile':['Nile'],'rhone':['Rhône','Rhone'],'seine':['Seine'],'loire':['Loire'],'po':['Po'],'ebro':['Ebro'],'elbe':['Elbe'],'vistula':['Vistula'],'neman':['Neman','Nemunas'],'dnieper':['Dnieper'],'thames':['Thames'],'garonne':['Garonne'],'volga':['Volga'],'don':['Don'],'daugava':['Daugava'],'oder':['Oder'],'tagus':['Tagus'],'berezina':['Berezina']}
which=sys.argv[1:]
if 'europe' in which: build('europe',(-37,22,62,75),'/tmp/w/ne/ne_10m_land.geojson',0.02,RV,['Dead Sea','Lake Van','Lake Ladoga','Lake Geneva','Lago Trasimeno','Lake Urmia','Vänern','Vättern','Lake Onega','Inarijärvi','Inari'],nd=2,rtol=0.03)
if 'norse' in which: build('norse',(-62,34,52,72),'/tmp/w/ne/ne_10m_land.geojson',0.035,RV,['Lake Ladoga','Lake Onega','Vänern','Vättern','Lake Ilmen'],nd=2,rtol=0.05)
if 'france' in which: build('france',(-7,41.5,9.5,56),'/tmp/w/ne/ne_10m_land.geojson',0.006,{**RV,'somme':['Somme'],'marne':['Marne'],'dordogne':['Dordogne'],'meuse':['Meuse','Maas'],'severn':['Severn']},['Lake Geneva'],nd=3,rtol=0.01)

# whole-of-Europe outline round a more detailed base map (france, crusades): python3 geo_eu.py wrap france
if 'wrap' in which:
    import json as J
    from shapely.geometry import Polygon
    def load(n):
        t=open(f'/tmp/w/site/geo/{n}.js').read();return J.loads(t[t.index('=',t.index('window.GEO['))+1:t.rindex('}')+1])
    P=lambda q:[tuple(map(float,p.split(','))) for p in q.split(' ')]
    def poly(G):
        R=sorted((Polygon(P(r)).buffer(0) for r in G['land']),key=lambda p:-p.area);l=Polygon()
        for r in R: l=l.symmetric_difference(r) if l.contains(r.representative_point()) else l.union(r)
        return l
    n=which[1];b={'france':(-7,41.5,9.5,56),'crusades':(-11,27,47,54)}[n];B=box(*b)
    I=load(n);E=load('europe')
    if I.get('whole'): sys.exit('already wrapped')
    from shapely.ops import unary_union as uu
    L=uu([poly(I).intersection(B),poly(E).difference(B).buffer(.0005)]).buffer(.002,quad_segs=1).buffer(-.002,quad_segs=1).simplify(.0008)
    nd=3
    I['land']=[enc(r.coords,nd) for r in rings(L) if len(r.coords)>3]
    from shapely.geometry import LineString
    for k,v in E['rivers']:
        d=LineString(P(v)).difference(B)
        for l in lines(d): I['rivers'].append([k,enc(l.coords,2)])
    for v in E['lakes']:
        if not Polygon(P(v)).buffer(0).intersects(B): I['lakes'].append(v)
    I['whole']=1
    o='window.GEO=window.GEO||{};window.GEO["'+n+'"]='+J.dumps(I,separators=(',',':'))+';';open(f'/tmp/w/site/geo/{n}.js','w').write(o);print(n,len(o))
