"""Region shapes. python3 -I oreg.py <id> <geo.js> <out.js> <spec.json>
spec: {place:[part,…]}; part = "PNG:Madang;Oro" | "FJI:*" | {"p":…,"clip":[w,s,e,n]} | {"disk":[lat,lon,r]} | {"p":…,"sea":r} (small islands: a halo of r degrees, sea included). Longitudes below -30 are moved past 180. Earlier places win overlaps."""
import sys,json,shapely
from shapely.geometry import shape,Point,box,Polygon
from shapely.ops import unary_union
from shapely.affinity import translate
aid,geojs,out,spec=sys.argv[1:5];spec=json.load(open(spec))
s=open(geojs).read();G=json.loads(s[s.index('=',s.index('window.GEO['))+1:-1])
pl=lambda r:Polygon([tuple(map(float,p.split(','))) for p in r.split(' ')]).buffer(0)
land=unary_union([pl(r) for r in G['land']])
if G.get('lakes'): land=land.difference(unary_union([pl(r) for r in G['lakes']]))
def east(g): return unary_union([translate(p,360) if p.centroid.x<-30 else p for p in (g.geoms if hasattr(g,'geoms') else [g])])
C={x.split(':')[0] for v in spec.values() for q in v for x in [q if isinstance(q,str) else q.get('p','')] if x}
P={}
for f in json.load(open('/tmp/w/ne/ne_10m_admin_1_states_provinces.geojson'))['features']:
    p=f['properties']
    if p['adm0_a3'] in C and f['geometry']: P.setdefault((p['adm0_a3'],p.get('name_en') or p['name'] or '?'),[]).append(east(shape(f['geometry']).buffer(0)))
P={k:unary_union(v) for k,v in P.items()}
R={}
for k,v in spec.items():
    gs=[];sea=False
    for q in v:
        o=q if isinstance(q,dict) else {'p':q}
        if 'disk' in o:
            la,lo,r=o['disk'];gs.append(Point(lo,la).buffer(r,quad_segs=6));sea=True;continue
        c,names=o['p'].split(':');names=[n for a,n in P if a==c] if names=='*' else names.split(';')
        for n in names:
            if (c,n) not in P: print('NO PROVINCE',c,n)
        g=unary_union([P[c,n] for n in names if (c,n) in P])
        if 'clip' in o: g=g.intersection(box(*o['clip']))
        if 'sea' in o: g=unary_union([Point(p.centroid.coords[0]).buffer(o['sea'],quad_segs=4) if p.area<.02 else p.buffer(o['sea'],quad_segs=3) for p in (g.geoms if hasattr(g,'geoms') else [g])]);sea=True
        else: g=g.buffer(.012)
        gs.append(g)
    R[k]=(unary_union(gs),sea)
def rings(g):
    if g.geom_type=='Polygon':
        yield g.exterior
        yield from g.interiors
    elif hasattr(g,'geoms'):
        for x in g.geoms: yield from rings(x)
acc=Polygon();o={}
for k,(g,sea) in R.items():
    h=g.difference(acc);acc=unary_union([acc,g])
    if not sea: h=h.intersection(land)
    ps=[p for p in (h.geoms if hasattr(h,'geoms') else [h]) if p.geom_type=='Polygon' and not p.is_empty]
    if not ps: print('EMPTY',k);continue
    big=max(p.area for p in ps);ps=[p for p in ps if p.area>.002 or p.area==big]
    d=float(sys.argv[5]) if len(sys.argv)>5 else .02
    o[k]=[' '.join(f'{x:.2f},{y:.2f}' for x,y in r.coords) for r in rings(unary_union([p.simplify(min(d,p.area**.5/9)) for p in ps])) if len(r.coords)>3]
open(out,'w').write('window.REGIONS=window.REGIONS||{};window.REGIONS['+json.dumps(aid)+']='+json.dumps(o,separators=(',',':'),ensure_ascii=False)+';')
print(aid,len(o),'regions',len(open(out).read())//1024,'KB')
