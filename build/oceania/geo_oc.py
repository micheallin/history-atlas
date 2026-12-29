"""Base maps of the Oceania stories (longitudes run past 180, Hawaii = 202, Rapa Nui = 250.6). python3 -I geo_oc.py <ne dir> <out geo dir>"""
import json,sys,shapely
from shapely.geometry import shape,box,Polygon
from shapely.ops import unary_union
from shapely.affinity import translate
NE,OUT=sys.argv[1:3]
load=lambda n:[f for f in json.load(open(f'{NE}/{n}.geojson'))['features'] if f['geometry']]
LAND=[]
for n in('ne_10m_land','ne_10m_minor_islands'):
    for f in load(n):
        g=shape(f['geometry'])
        for p in (g.geoms if hasattr(g,'geoms') else [g]): LAND.append(p if p.is_valid else p.buffer(0))
RIV=load('ne_10m_rivers_lake_centerlines')+load('ne_10m_rivers_australia');LAK=load('ne_10m_lakes')+load('ne_10m_lakes_australia')
def rings(g):
    if g.geom_type=='Polygon':
        yield g.exterior
        yield from g.interiors
    elif hasattr(g,'geoms'):
        for p in g.geoms: yield from rings(p)
def lines(g):
    if g.geom_type=='LineString': yield g
    elif hasattr(g,'geoms'):
        for p in g.geoms: yield from lines(p)
enc=lambda c:' '.join(f'{x:.2f},{y:.2f}' if ND==2 else f'{x:.3f},{y:.3f}' for x,y in c)
def build(name,b,tol,nd,mina,rivers,lakes):
    global ND;ND=nd;B=box(*b);P=[]
    for p in LAND:
        for q in (p,translate(p,360)):
            if q.intersects(B): P.append(q.intersection(B))
    L=unary_union(P);L=unary_union([p.simplify(min(tol,p.area**.5/9)) for p in (L.geoms if hasattr(L,'geoms') else [L]) if p.area>mina])
    out={'land':[enc(r.coords) for r in rings(L) if len(r.coords)>3],'rivers':[],'lakes':[]}
    for k,w in rivers.items():
        gs=[shape(f['geometry']).intersection(B) for f in RIV if (f['properties'].get('name_en') or f['properties'].get('name')) in w]
        gs=[g for g in gs if not g.is_empty]
        if not gs: print('missing',k);continue
        for l in lines(shapely.line_merge(unary_union(gs)).simplify(tol)): out['rivers'].append([k,enc(l.coords)])
    for f in LAK:
        if f['properties'].get('name') in lakes:
            g=shape(f['geometry']).buffer(0)
            for r in rings(g.intersection(B).simplify(tol)): out['lakes'].append(enc(r.coords))
    s='window.GEO=window.GEO||{};window.GEO["'+name+'"]='+json.dumps(out,separators=(',',':'))+';'
    open(f'{OUT}/{name}.js','w').write(s);print(name,len(s)//1024,'KB',len(out['land']),'rings',len(out['lakes']),'lakes')
build('oceania',(105,-56,256,34),.05,2,.0006,{},{'Lake Taupo'})
build('australia',(107,-46,171,2),.025,2,.0015,{'murray':['Murray'],'darling':['Darling'],'lachlan':['Lachlan'],'murrumbidgee':['Murrumbidgee'],'fly':['Fly'],'sepik':['Sepik'],'ord':['Ord'],'fitzroy':['Fitzroy']},{'Lake Eyre North','Lake Torrens','Lake Gairdner','Lake Eyre'})
build('newzealand',(160,-53,190,-28),.008,3,.0003,{'waikato':['Waikato'],'whanganui':['Whanganui','Wanganui'],'clutha':['Clutha','Clutha River']},{'Lake Taupo','Lake Te Anau','Lake Wakatipu','Lake Wanaka','Lake Pukaki','Lake Tekapo','Lake Manapouri'})
