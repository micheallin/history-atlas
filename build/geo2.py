"""Wide base maps. Usage: python3 -I geo2.py <natural-earth-dir> <outdir>"""
import json,sys
import shapely
from shapely.geometry import shape,box,Polygon
from shapely.ops import unary_union
NE,OUT=sys.argv[1:3]
def rings(g):
    if g.geom_type=='Polygon':
        yield g.exterior
        for i in g.interiors: yield i
    elif hasattr(g,'geoms'):
        for p in g.geoms: yield from rings(p)
def lines(g):
    if g.geom_type=='LineString': yield g
    elif hasattr(g,'geoms'):
        for p in g.geoms: yield from lines(p)
enc=lambda c:' '.join(f"{x:.2f},{y:.2f}" for x,y in c)
def load(n): return json.load(open(f'{NE}/{n}.geojson'))['features']
def build(name,bbox,tol,minarea,rivers,lakes):
    B=box(*bbox)
    land=[shape(f['geometry']).buffer(0).intersection(B) for f in load('ne_50m_land') if shape(f['geometry']).intersects(B)]
    L=shapely.set_precision(unary_union(land).simplify(tol),0.01)
    out={'land':[enc(r.coords) for r in rings(L) if len(r.coords)>3 and Polygon(r).area>minarea],'rivers':[],'lakes':[]}
    R=load('ne_10m_rivers_lake_centerlines'); names={}
    for key,want in rivers.items():
        gs=[shape(f['geometry']).intersection(B) for f in R if f['geometry'] and (f['properties'].get('name_en') in want or f['properties'].get('name') in want)]
        gs=[g for g in gs if not g.is_empty]
        if not gs: print('missing river',key); continue
        for l in lines(shapely.line_merge(unary_union(gs)).simplify(tol)): out['rivers'].append([key,enc(l.coords)])
    got=set()
    for f in load('ne_10m_lakes'):
        n=f['properties'].get('name')
        if n in lakes and f['geometry'] and shape(f['geometry']).intersects(B):
            got.add(n)
            for r in rings(shape(f['geometry']).buffer(0).intersection(B).simplify(tol)): out['lakes'].append(enc(r.coords))
    if set(lakes)-got: print('missing lakes',set(lakes)-got)
    s='window.GEO=window.GEO||{};window.GEO['+json.dumps(name)+']='+json.dumps(out,separators=(',',':'))+';'
    open(f'{OUT}/{name}.js','w').write(s); print(name,len(s))
CN={'yangtze':['Yangtze','Jinsha','Chang Jiang'],'yellow':['Yellow','Huang'],'han':['Han'],'huai':['Huai'],'wei':['Wei'],'xi':['Xi'],'liao':['Liao'],'amur':['Amur'],'songhua':['Songhua'],'yalu':['Yalu'],'orkhon':['Orkhon'],'kerulen':['Kerulen'],'selenga':['Selenga'],'tarim':['Tarim'],'syr':['Syr Darya'],'amu':['Amu Darya'],'ili':['Ili'],'mekong':['Mekong','Lancang'],'red':['Red']}
LK=['Dongting Hu','Poyang Hu','Tai Hu','Hongze Hu','Qinghai Hu','Lake Balkhash','Lake Baikal','Ysyk Köl']
build('eastasia',(66,8,146,56),0.06,0.03,CN,LK)
build('eurasia',(12,-10,146,62),0.12,0.2,{**CN,'volga':['Volga'],'dnieper':['Dnieper'],'danube':['Danube'],'indus':['Indus'],'tigris':['Tigris'],'euphrates':['Euphrates'],'don':['Don']},['Lake Balkhash','Lake Baikal','Caspian Sea','Aral Sea','Qinghai Hu'])
