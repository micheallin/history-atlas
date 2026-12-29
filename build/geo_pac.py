"""Pacific base map for the story 'teikoku': longitudes run past 180 (Hawaii = 202). Usage: python3 -I geo_pac.py <natural-earth-dir> <outdir>"""
import json,sys,shapely
from shapely.geometry import shape,box,Polygon
from shapely.ops import unary_union
from shapely.affinity import translate
NE,OUT=sys.argv[1:3];B=box(84,-14,207,58)
def rings(g):
    if g.geom_type=='Polygon':
        yield g.exterior
        for i in g.interiors: yield i
    elif hasattr(g,'geoms'):
        for p in g.geoms: yield from rings(p)
F=json.load(open(f'{NE}/ne_50m_land.geojson'))['features'];P=[]
for f in F:
    g=shape(f['geometry']).buffer(0)
    for q in (g,translate(g,360)):
        if q.intersects(B): P.append(q.intersection(B))
L=shapely.set_precision(unary_union(P).simplify(0.07),0.01)
enc=lambda c:' '.join(f"{x:.2f},{y:.2f}" for x,y in c)
out={'land':[enc(r.coords) for r in rings(L) if len(r.coords)>3 and Polygon(r).area>0.012],'rivers':[],'lakes':[]}
s='window.GEO=window.GEO||{};window.GEO["pacific"]='+json.dumps(out,separators=(',',':'))+';'
open(f'{OUT}/pacific.js','w').write(s);print(len(s),len(out['land']))
