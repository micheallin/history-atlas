"""Region shapes from Natural Earth state borders. usage: usreg.py <id> <geo.js> <out.js> <spec.json>
spec: {key:{states:[...],clip:[w,s,e,n],sub:[otherkeys],disk:[lat,lon,r]}}; disks are cut out of the state shapes."""
import sys,json,shapely
from shapely.geometry import shape,Polygon,Point,box
from shapely.ops import unary_union
from shapely import affinity
aid,geojs,out,spec=sys.argv[1:5];spec=json.load(open(spec))
s=open(geojs).read();G=json.loads(s[s.index('=',s.index('window.GEO['))+1:-1])
pl=lambda r:Polygon([tuple(map(float,p.split(','))) for p in r.split(' ')]).buffer(0)
land=unary_union([pl(r) for r in G['land']]).difference(unary_union([pl(r) for r in G.get('lakes',[])]))
st={f['properties']['name']:shape(f['geometry']).buffer(0) for f in json.load(open('/tmp/w/ne/ne_10m_admin_1_states_provinces.geojson'))['features'] if f['properties']['adm0_a3'] in('USA','CAN')}
names=list(st);cov=shapely.coverage_simplify([st[n] for n in names],.02);st=dict(zip(names,[c.buffer(0) for c in cov]))
frame=box(-107,24,-59,50)
R={}
for k,v in spec.items():
    if 'disk' in v:
        la,lo,r=v['disk'];g=affinity.scale(Point(lo,la).buffer(r,quad_segs=10),1.3,1)
    else:
        g=unary_union([st[x] for x in v['states']]).buffer(.03)
    if 'clip' in v: g=g.intersection(box(*v['clip']))
    R[k]=g
keys=list(R);done=[]
# disks first, then states; earlier keys win overlaps
order=[k for k in keys if 'disk' in spec[k]]+[k for k in keys if 'disk' not in spec[k]]
acc=None;res={}
for k in order:
    g=R[k] if acc is None else R[k].difference(acc)
    acc=R[k] if acc is None else unary_union([acc,R[k]])
    res[k]=g.intersection(land).intersection(frame)
def rings(g):
    if g.geom_type=='Polygon':
        yield g.exterior
        yield from g.interiors
    elif hasattr(g,'geoms'):
        for x in g.geoms: yield from rings(x)
o={}
for k in keys:
    g=res[k]
    g=unary_union([p for p in (g.geoms if hasattr(g,'geoms') else [g]) if p.geom_type=='Polygon' and p.area>.004]).simplify(.0015)
    o[k]=[' '.join(f'{x:.3f},{y:.3f}' for x,y in r.coords) for r in rings(g) if len(r.coords)>3]
open(out,'w').write('window.REGIONS=window.REGIONS||{};window.REGIONS['+json.dumps(aid)+']='+json.dumps(o,separators=(',',':'))+';')
print(aid,len(o),'regions',len(open(out).read())//1024,'KB')
