"""Whole Japan with Ryukyu, Hokkaido and southern Kurils (10m coastline). Usage: python3 -I build/geo_jp.py <natural-earth-dir> geo"""
import json,sys
from shapely.geometry import shape,box,Polygon
from shapely.ops import unary_union
NE,OUT=sys.argv[1:3]
load=lambda n:json.load(open(f'{NE}/{n}.geojson'))['features']
def rings(g):
    if g.geom_type=='Polygon':
        yield g.exterior;yield from g.interiors
    elif hasattr(g,'geoms'):
        for p in g.geoms: yield from rings(p)
enc=lambda c:' '.join(f"{x:.3f},{y:.3f}" for x,y in c)
def build(name,b,tol,amin,lakes):
    B=box(*b)
    def clip(f):
        g=shape(f['geometry']);g=g.geoms if hasattr(g,'geoms') else [g]
        return [p.buffer(0).intersection(B) for p in g if box(*p.bounds).intersects(B)]
    L=unary_union([p for f in load('ne_10m_land') for p in clip(f)]).simplify(tol)
    out={'land':[enc(r.coords) for r in rings(L) if len(r.coords)>3 and Polygon(r).area>amin],'rivers':[],'lakes':[]}
    for f in load('ne_10m_lakes'):
        if f['properties'].get('name') in lakes: out['lakes']+=[enc(r.coords) for r in rings(shape(f['geometry']).intersection(B).simplify(tol))]
    s="window.GEO=window.GEO||{};window.GEO['"+name+"']="+json.dumps(out,separators=(',',':'))+';'
    open(f'{OUT}/{name}.js','w').write(s);print(name,len(s),len(out['land']),len(out['lakes']))
build('japanfull',(112,18,162,53),.013,.0009,['Biwa Ko'])
