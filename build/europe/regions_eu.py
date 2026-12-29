"""Approximate region shapes for an atlas.
Each region place may list seeds:[[lat,lon],...] (default: its ll) and reach (degrees).
Shape = union of the Voronoi cells of its seeds, clipped to land and to `reach` around its seeds.
Usage: python3 -I regions.py <atlas-id> <data.js> <geo.js> <out.js>"""
import sys,json,subprocess
import shapely
from shapely.geometry import Polygon,MultiPoint,Point,box
from shapely.ops import unary_union
aid,datajs,geojs,out=sys.argv[1:5]
A=json.loads(subprocess.check_output(['node','-e',
 "global.window={};eval(require('fs').readFileSync(process.argv[1],'utf8'));const A=window.ATLAS_DATA[process.argv[2]];console.log(JSON.stringify({places:A.places,map:A.map}))",datajs,aid]))
s=open(geojs).read(); G=json.loads(s[s.index('=',s.index('window.GEO['))+1:-1])
# land rings are drawn even-odd: a ring inside another one is water (Black Sea, big lakes), so it is cut out
R=sorted((Polygon([tuple(map(float,p.split(','))) for p in r.split(' ')]).buffer(0) for r in G['land']),key=lambda p:-p.area)
land=Polygon()
for r in R: land=land.symmetric_difference(r) if land.contains(r.representative_point()) else land.union(r)
for lk in G.get('lakes',[]): land=land.difference(Polygon([tuple(map(float,p.split(','))) for p in lk.split(' ')]).buffer(0))
la0,la1,lo0,lo1=A['map']['bbox']
reach0=A['map'].get('regionReach',1.5)
pts=[];own=[]
for k,P in A['places'].items():
    if P.get('k')!='region': continue
    for la,lo in P.get('seeds',[P['ll']]):
        pts.append(Point(lo,la)); own.append(k)
cells=shapely.voronoi_polygons(MultiPoint(pts),extend_to=box(lo0-5,la0-5,lo1+5,la1+5))
res={}
for c in cells.geoms:
    i=next(j for j,p in enumerate(pts) if c.contains(p) or c.touches(p))
    k=own[i]; P=A['places'][k]
    r=P.get('reach',reach0)
    hull=MultiPoint([pts[j] for j in range(len(pts)) if own[j]==k]).convex_hull.buffer(r,quad_segs=12)
    piece=c.intersection(hull).intersection(land)
    res.setdefault(k,[]).append(piece)
def rings(g):
    if g.is_empty: return
    if g.geom_type=='Polygon':
        yield g.exterior
        for h in g.interiors: yield h
    elif hasattr(g,'geoms'):
        for x in g.geoms: yield from rings(x)
outd={}
for k,ps in res.items():
    g=unary_union(ps).buffer(0.01).buffer(-0.01).simplify(0.004 if (lo1-lo0)>25 else 0.008)
    g=shapely.set_precision(g,0.001)
    outd[k]=[' '.join(f'{x:.3f},{y:.3f}' for x,y in r.coords) for r in rings(g) if len(r.coords)>3]
open(out,'w').write('window.REGIONS=window.REGIONS||{};window.REGIONS['+json.dumps(aid)+']='+json.dumps(outd,separators=(',',':'))+';')
print(aid,len(outd),'regions',sum(len(v) for v in outd.values()),'rings')
