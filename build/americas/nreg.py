"""Region shapes. usage: nreg.py <id> <geo name> <spec.json>
spec: {key:{a:["ADM0" | "ADM0/Name|Name"...], clip:[w,s,e,n], minus:["ADM0/.."], disk:[lat,lon,r], poly:[[lat,lon]...]}} 
disk/poly regions are cut out of the others; otherwise earlier keys win. A poly with "cut":0 behaves like an area."""
import sys,json,shapely
from shapely.geometry import shape,Polygon,Point,box
from shapely.ops import unary_union
from shapely import affinity
aid,geo,spec=sys.argv[1:4];spec=json.load(open(spec))
s=open(f'/tmp/w/site/geo/{geo}.js').read();G=json.loads(s[s.index('=',s.index('window.GEO['))+1:-1])
pl=lambda r:Polygon([tuple(map(float,p.split(','))) for p in r.split(' ')]).buffer(0)
rg=sorted([pl(r) for r in G['land']],key=lambda p:-p.area);land=None
holes=[];solid=[]
for r in rg:
    (holes if any(x.contains(r.representative_point()) for x in solid) else solid).append(r)
land=unary_union(solid).difference(unary_union(holes+[pl(r) for r in G['lakes']])).buffer(0)
shift=geo in('usworld','usglobe');CUT=62 if geo=='usglobe' else 30;tol=.05 if shift else .02 if geo not in('samerica','canada') else .03
need={x.split('/')[0] for v in spec.values() for x in v.get('a',[])+v.get('minus',[])}
st={};
for f in json.load(open('/tmp/w/ne/ne_10m_admin_1_states_provinces.geojson'))['features']:
    p=f['properties']
    if p['adm0_a3'] in need:
        k=(p['adm0_a3'],p['name']);g=shape(f['geometry']).buffer(0)
        st[k]=unary_union([st[k],g]) if k in st else g
names=list(st);cov=shapely.coverage_simplify([st[n] for n in names],tol);st={n:c.buffer(0) for n,c in zip(names,cov)}
def pick(l):
    o=[]
    for x in l:
        a,_,n=x.partition('/')
        if n:
            for q in n.split('|'):
                if (a,q) not in st: sys.exit(f'no {a}/{q}')
                o.append(st[(a,q)])
        else: o+=[g for (c,_),g in st.items() if c==a]
    return unary_union(o)
def sh(g):
    if not shift: return g
    return unary_union([g.intersection(box(-180,-90,CUT,90)),affinity.translate(g.intersection(box(CUT,-90,180,90)),-360)])
R={}
for k,v in spec.items():
    if 'disk' in v: la,lo,r=v['disk'];g=affinity.scale(Point(lo,la).buffer(r,quad_segs=10),1.25,1)
    elif 'poly' in v and 'a' not in v: g=Polygon([(b,a) for a,b in v['poly']]).buffer(0)
    else:
        g=sh(pick(v['a'])).buffer(.05 if shift else .03)
        if 'poly' in v: g=g.intersection(Polygon([(b,a) for a,b in v['poly']]).buffer(0))
    if 'clip' in v: g=g.intersection(box(*v['clip']))
    if 'minus' in v: g=g.difference(sh(pick(v['minus'])))
    R[k]=g
cut=lambda k:'disk' in spec[k] or ('poly' in spec[k] and 'a' not in spec[k] and spec[k].get('cut',1))
order=[k for k in R if cut(k)]+[k for k in R if not cut(k)];acc=None;res={}
frame=box(*{'canada':(-142,40.5,-50,83.5),'colonies':(-98,24,-50,54),'uswest':(-128,14,-64,53),'usworld':(-250,-12,25,72),'samerica':(-93,-57,-33,23),'midam':(-118.5,4.5,-58,33.5),'usglobe':(-298,-56,62,74)}[geo]).buffer(-.05)
for k in order:
    g=R[k] if acc is None else R[k].difference(acc)
    acc=R[k] if acc is None else unary_union([acc,R[k]]); res[k]=g.intersection(land).intersection(frame)
def rings(g):
    if g.geom_type=='Polygon':
        yield g.exterior; yield from g.interiors
    elif hasattr(g,'geoms'):
        for x in g.geoms: yield from rings(x)
o={}
for k in spec:
    ps=[p for p in (res[k].geoms if hasattr(res[k],'geoms') else [res[k]]) if p.geom_type=='Polygon']
    if not ps: sys.exit('empty '+k)
    big=max(p.area for p in ps);g=unary_union([p for p in ps if p.area>min(.006 if not shift else .03,big/3)]).simplify(tol/4)
    o[k]=[' '.join(f'{x:.2f},{y:.2f}' for x,y in r.coords) for r in rings(g) if len(r.coords)>3]
out=f'/tmp/w/site/geo/regions-{aid}.js'
open(out,'w').write('window.REGIONS=window.REGIONS||{};window.REGIONS['+json.dumps(aid)+']='+json.dumps(o,separators=(',',':'))+';')
print(aid,len(o),'regions',len(open(out).read())//1024,'KB')
