"""geo/khanates.js: geo/islam.js (finer, south of 56N) joined to geo/eurasia.js (56-62N), lon 19..91. Usage: geo_khanates.py <geo dir> <out.js>"""
import json,sys
from functools import reduce
from shapely.geometry import Polygon,box
from shapely.ops import unary_union
D,OUT=sys.argv[1:3]
def load(n):
    s=open(f'{D}/{n}.js').read(); return json.loads(s[s.index('=',s.index('GEO['))+1:s.rindex('}')+1])
def pts(r): return [tuple(map(float,p.split(','))) for p in r.split(' ')]
def land(G): return reduce(lambda a,b:a.symmetric_difference(b),sorted([Polygon(pts(r)).buffer(0) for r in G['land']],key=lambda g:-g.area))
I,E=load('islam'),load('eurasia')
U=unary_union([land(I).intersection(box(19,18,91,55.99)).buffer(.004),land(E).intersection(box(19,55.98,91,62)).buffer(.004)])
rings=[r for g in getattr(U,'geoms',[U]) if g.area>.004 for r in [g.exterior,*g.interiors] if Polygon(r).area>.004]
enc=lambda c:' '.join(f'{x:.3f},{y:.3f}' for x,y in c)
O={**I,'land':[enc(r.simplify(.01).coords) for r in rings]}
open(OUT,'w').write('window.GEO=window.GEO||{};window.GEO["khanates"]='+json.dumps(O,separators=(',',':'))+';'); print(len(rings))
