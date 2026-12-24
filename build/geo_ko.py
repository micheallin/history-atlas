"""Korea base map (10m coastline). Usage: python3 -I geo_ko.py <natural-earth-dir> <outdir>"""
import json,sys
import shapely
from shapely.geometry import shape,box,Polygon
from shapely.ops import unary_union
NE,OUT=sys.argv[1:3];B=box(116,30.5,137,47)
load=lambda n:json.load(open(f'{NE}/{n}.geojson'))['features']
def rings(g):
    if g.geom_type=='Polygon':
        yield g.exterior;yield from g.interiors
    elif hasattr(g,'geoms'):
        for p in g.geoms: yield from rings(p)
def lines(g):
    if g.geom_type=='LineString': yield g
    elif hasattr(g,'geoms'):
        for p in g.geoms: yield from lines(p)
enc=lambda c:' '.join(f"{x:.3f},{y:.3f}" for x,y in c)
def clip(f): 
    parts=shape(f['geometry']); parts=parts.geoms if hasattr(parts,'geoms') else [parts]
    return [p.buffer(0).intersection(B) for p in parts if box(*p.bounds).intersects(B)]
L=unary_union([p for f in load('ne_10m_land') for p in clip(f)]).simplify(0.012)
out={'land':[enc(r.coords) for r in rings(L) if len(r.coords)>3 and Polygon(r).area>0.0012],'rivers':[],'lakes':[]}
W={'Namhan':'han','Han':'han','Naktong':'nakdong','Nakdong':'nakdong','Taedong':'taedong','Yalu':'yalu','Tumen':'tumen','Liao':'liao','Songhua':'songhua','Huang':'yellow'}
for f in load('ne_10m_rivers_lake_centerlines'):
    p=f['properties'];k=W.get(p.get('name')) or W.get(p.get('name_en'))
    if k and f['geometry'] and shape(f['geometry']).intersects(B):
        for l in lines(shape(f['geometry']).intersection(B).simplify(0.012)):
          if len(l.coords)>1: out['rivers'].append([k,enc(l.coords)])
s="window.GEO=window.GEO||{};window.GEO['korea']="+json.dumps(out,separators=(',',':'))+';'
open(f'{OUT}/korea.js','w').write(s);print(len(s),{r[0] for r in out['rivers']},len(out['land']))
