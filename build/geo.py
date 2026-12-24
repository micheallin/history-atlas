import json,sys
from shapely.geometry import shape,box,mapping
from shapely.ops import unary_union
def rings(g):
    if g.geom_type=='Polygon':
        yield g.exterior
        for i in g.interiors: yield i
    elif g.geom_type in('MultiPolygon','GeometryCollection'):
        for p in g.geoms: yield from rings(p)
def lines(g):
    if g.geom_type=='LineString': yield g
    elif hasattr(g,'geoms'):
        for p in g.geoms: yield from lines(p)
def enc(coords,nd):
    return ' '.join(f"{x:.{nd}f},{y:.{nd}f}" for x,y in coords)
def build(name,bbox,landfile,tol,rivers,lakes,nd=2,rtol=None):
    lon0,lat0,lon1,lat1=bbox; B=box(lon0,lat0,lon1,lat1)
    land=[shape(f['geometry']).intersection(B) for f in json.load(open(landfile))['features'] if shape(f['geometry']).intersects(B)]
    import shapely
    L=shapely.set_precision(unary_union(land).simplify(tol,preserve_topology=True),10**-nd)
    out={'land':[enc(r.coords,nd) for r in rings(L) if len(r.coords)>3],'rivers':[],'lakes':[]}
    R=json.load(open('/home/claude/geo/ne_10m_rivers_lake_centerlines.geojson'))['features']
    for key,want in rivers.items():
        gs=[shape(f['geometry']).intersection(B) for f in R if f['properties'].get('name_en') in want or f['properties'].get('name') in want]
        gs=[g for g in gs if not g.is_empty]
        if not gs: print('missing',key,file=sys.stderr); continue
        U=unary_union(gs).simplify(rtol or tol)
        for l in lines(U): out['rivers'].append([key,enc(l.coords,nd)])
    K=json.load(open('/home/claude/geo/ne_10m_lakes.geojson'))['features']
    for f in K:
        g=shape(f['geometry'])
        if g.intersects(B) and f['properties'].get('name') in lakes:
            for r in rings(g.intersection(B).simplify(tol)): out['lakes'].append(enc(r.coords,nd))
    s='window.GEO=window.GEO||{};window.GEO['+json.dumps(name)+']='+json.dumps(out,separators=(',',':'))+';'
    open(f'/home/claude/site/geo/{name}.js','w').write(s); print(name,len(s))
build('china',(94,17,128,44),'/home/claude/geo/ne_10m_land.geojson',0.03,
      {'yangtze':['Yangtze','Jinsha','Chang Jiang'],'yellow':['Yellow','Huang'],'han':['Han'],'huai':['Huai'],'wei':['Wei'],'xiang':['Xiang'],'jialing':['Jialing'],'gan':['Gan'],'xi':['Xi']},
      ['Dongting Hu','Poyang Hu','Tai Hu','Hongze Hu','Chao Hu'])
build('japan',(125.5,29,146.5,43),'/home/claude/geo/ne_10m_land.geojson',0.008,{},['Biwa Ko'],nd=3)
build('med',(-7,28,38.5,47),'/home/claude/geo/ne_10m_land.geojson',0.012,{},[],nd=3)
