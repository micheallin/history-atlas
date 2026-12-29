"""Region shapes from Natural Earth provinces. usage: python3 sreg.py <id> <geo.js> <out.js> <spec.json> [min_area]
spec: {place:[part,...]}; part = "VNM:Name;Name" | {"p":"VNM:Name;Name","clip":[w,s,e,n]} | {"disk":[lat,lon,r]}; "LAO:*" = whole country. Earlier places win overlaps."""
import sys,json,shapely
from shapely.geometry import shape,Polygon,Point,box
from shapely.ops import unary_union
from shapely import affinity
aid,geojs,out,spec=sys.argv[1:5];MIN=float(sys.argv[5]) if len(sys.argv)>5 else .004
spec=json.load(open(spec))
s=open(geojs).read();G=json.loads(s[s.index('=',s.index('window.GEO['))+1:-1])
pl=lambda r:Polygon([tuple(map(float,p.split(','))) for p in r.split(' ')]).buffer(0)
land=unary_union([pl(r) for r in G['land']])
if G.get('lakes'): land=land.difference(unary_union([pl(r) for r in G['lakes']]))
C=set(x.split(':')[0] for v in spec.values() for q in v for x in [q if isinstance(q,str) else q.get('p','')] if x)
P={}
for f in json.load(open('/tmp/w/ne/ne_10m_admin_1_states_provinces.geojson'))['features']:
    p=f['properties']
    if p['adm0_a3'] in C: P.setdefault((p['adm0_a3'],p.get('name_en') or p['name']),[]).append(shape(f['geometry']).buffer(0))
P={k:unary_union(v) for k,v in P.items()}
ks=list(P);P=dict(zip(ks,shapely.coverage_simplify([P[k] for k in ks],.012)))
used={};R={}
for k,v in spec.items():
    gs=[]
    for q in v:
        o=q if isinstance(q,dict) else {'p':q}
        if 'disk' in o:
            la,lo,r=o['disk'];gs.append(Point(lo,la).buffer(r,quad_segs=10));continue
        c,names=o['p'].split(':');names=[n for a,n in P if a==c] if names=='*' else names.split(';')
        for n in names:
            if (c,n) not in P: print('NO PROVINCE',c,n);continue
            if 'clip' not in o:
                if (c,n) in used and used[c,n]!=k: print('twice',c,n,k,used[c,n])
                used[c,n]=k
        g=unary_union([P[c,n] for n in names if (c,n) in P]).buffer(.012)
        if 'clip' in o:
            g=g.intersection(box(*o['clip']))
            for n in names: used.setdefault((c,n),k)
        gs.append(g)
    R[k]=unary_union(gs)
left={}
for c,n in P:
    if (c,n) not in used: left.setdefault(c,[]).append(n)
if left: print('unassigned',{c:v if len(v)<25 else len(v) for c,v in left.items()})
def rings(g):
    if g.geom_type=='Polygon':
        yield g.exterior
        yield from g.interiors
    elif hasattr(g,'geoms'):
        for x in g.geoms: yield from rings(x)
acc=None;o={}
for k in R:
    g=R[k] if acc is None else R[k].difference(acc);acc=R[k] if acc is None else unary_union([acc,R[k]])
    g=g.intersection(land)
    ps=[p for p in (g.geoms if hasattr(g,'geoms') else [g]) if p.geom_type=='Polygon' and not p.is_empty]
    big=max(p.area for p in ps);ps=[p for p in ps if p.area>MIN or p.area==big]
    g=unary_union(ps).simplify(.003)
    o[k]=[' '.join(f'{x:.3f},{y:.3f}' for x,y in r.coords) for r in rings(g) if len(r.coords)>3]
open(out,'w').write('window.REGIONS=window.REGIONS||{};window.REGIONS['+json.dumps(aid)+']='+json.dumps(o,separators=(',',':'),ensure_ascii=False)+';')
print(aid,len(o),'regions',len(open(out).read())//1024,'KB')
