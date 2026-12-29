"""Base maps for the 2nd batch of Americas stories: python3 geo2.py [names]"""
import json,sys,shapely
from shapely.geometry import shape,box
from shapely.ops import unary_union
from shapely import affinity
NE='/tmp/w/ne/';OUT='/tmp/w/site/geo/'
load=lambda f:json.load(open(NE+f))['features']
LAND=[shape(f['geometry']).buffer(0) for f in load('ne_10m_land.geojson')]
LAKE=load('ne_10m_lakes.geojson');RIV=load('ne_10m_rivers_lake_centerlines.geojson')
def rings(g):
    if g.geom_type=='Polygon':
        yield g.exterior; yield from g.interiors
    elif hasattr(g,'geoms'):
        for x in g.geoms: yield from rings(x)
def lines(g):
    if g.geom_type=='LineString': yield g
    elif hasattr(g,'geoms'):
        for x in g.geoms: yield from lines(x)
enc=lambda r,nd:' '.join(f'{x:.{nd}f},{y:.{nd}f}' for x,y in r.coords)
CFG={
'canada':((-142,40.5,-50,83.5),.035,.012,['St. Lawrence','Saint Lawrence','Ottawa','Mackenzie','Saskatchewan','North Saskatchewan','South Saskatchewan','Red','Fraser','Yukon','Nelson','Churchill','Peace','Athabasca','Slave','Saguenay','Hudson','Mississippi','Columbia','Klondike','Saint John'],['Lake Ontario','Lake Erie','Lake Huron','Lake Michigan','Lake Superior','Lake Champlain','Lake Winnipeg','Lake Winnipegosis','Lake Manitoba','Great Bear Lake','Great Slave Lake','Lake Athabasca','Reindeer Lake','Lake Nipigon'],None),
'colonies':((-98,24,-50,54),.02,.003,['Mississippi','Ohio','Tennessee','Potomac','James','Hudson','Delaware','Susquehanna','Savannah','Missouri','St. Lawrence','Saint Lawrence','Connecticut','Illinois','Ottawa','Mohawk','Allegheny','Monongahela','Altamaha'],['Lake Ontario','Lake Erie','Lake Huron','Lake Michigan','Lake Superior','Lake Champlain','Lake Winnipeg','Lake Okeechobee'],None),
'uswest':((-128,14,-64,53),.025,.004,['Mississippi','Ohio','Tennessee','Missouri','Arkansas','Red','Platte','North Platte','South Platte','Snake','Columbia','Colorado','Rio Grande','Río Grande','Gila','Nueces','Yellowstone','Sabine','Wabash','Hudson','St. Lawrence','Sacramento','Green'],['Lake Ontario','Lake Erie','Lake Huron','Lake Michigan','Lake Superior','Great Salt Lake','Lake Tahoe','Lake Champlain','Lago de Chapala'],None),
'usworld':((-250,-12,25,72),.07,.03,['Mississippi','Missouri','Ohio','Rio Grande','Río Grande','Colorado','Columbia','Yukon','Rhine','Seine'],['Lake Ontario','Lake Erie','Lake Huron','Lake Michigan','Lake Superior','Great Salt Lake','Lago de Nicaragua','Great Bear Lake','Great Slave Lake','Lake Winnipeg'],30),
'usglobe':((-298,-56,62,74),.09,.06,['Mississippi','Missouri','Ohio','Rio Grande','Río Grande','Colorado','Columbia','Yukon','Mekong','Tigris','Euphrates','Potomac'],['Lake Ontario','Lake Erie','Lake Huron','Lake Michigan','Lake Superior','Great Salt Lake','Great Bear Lake','Great Slave Lake','Lake Winnipeg','Lago de Nicaragua'],62),
'midam':((-118.5,4.5,-58,33.5),.018,.0025,['Río Grande','Rio Grande','Usumacinta','Grijalva','Río Grijalva','Balsas','Lerma','Santiago','Coco','San Juan','Motagua','Yaqui','Río Coco','Lempa','Magdalena','Colorado','Conchos','Pánuco','Artibonite'],['Lago de Nicaragua','Lago de Managua','Lago de Chapala','Lago de Izabal','Gatun Lake','Lago de Enriquillo','Lago Enriquillo'],None),
'samerica':((-93,-57,-33,23),.035,.008,['Amazon','Amazonas','Orinoco','Magdalena','Paraná','Parana','Paraguay','Uruguay','Marañón','Ucayali','Negro','Madeira','São Francisco','Pilcomayo','Bermejo','Apure','Tocantins','Bío-Bío','Acre','Putumayo','Desaguadero','Cauca','Salado'],['Lago Titicaca','Lago Poopó','Lago de Maracaibo','Lagoa dos Patos','Lagoa Mirim','Lago de Nicaragua','Lago Poopo'],None)}
def wrap(gs,cut):
    if cut is None: return gs
    out=[]
    for g in gs:
        a=g.intersection(box(-180,-90,cut,90)); b=g.intersection(box(cut,-90,180,90))
        out+=[a,affinity.translate(b,-360)]
    return out
for n in sys.argv[1:] or CFG:
    bb,tol,amin,rv,lk,cut=CFG[n];B=box(*bb)
    L=unary_union([g.intersection(B) for g in wrap(LAND,cut) if g.intersects(B)])
    if cut is not None: L=L.buffer(.004).buffer(-.004)
    L=unary_union([p for p in (L.geoms if hasattr(L,'geoms') else [L]) if p.area>amin]).simplify(tol,preserve_topology=True)
    L=shapely.set_precision(L,.01)
    o={'land':[enc(r,2) for r in rings(L) if len(r.coords)>3],'rivers':[],'lakes':[]}
    for f in RIV:
        p=f['properties']
        if not f['geometry']: continue
        nm=p.get('name_en') or p.get('name')
        if nm in rv or p.get('name') in rv:
            for g in wrap([shape(f['geometry'])],cut):
                g=g.intersection(B).simplify(tol*2)
                for l in lines(g):
                    if l.length>.4: o['rivers'].append([nm,enc(l,2)])
    seen=set()
    for f in LAKE:
        nm=f['properties'].get('name')
        if nm in lk:
            seen.add(nm)
            for g in wrap([shape(f['geometry']).buffer(0)],cut):
                for r in rings(g.intersection(B).simplify(tol)): 
                    if len(r.coords)>3:o['lakes'].append(enc(r,2))
    s='window.GEO=window.GEO||{};window.GEO['+json.dumps(n)+']='+json.dumps(o,separators=(',',':'))+';'
    open(OUT+n+'.js','w').write(s);print(n,len(s)//1024,'KB lakes missing',set(lk)-seen)
