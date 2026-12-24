"""Coastline for the Koxinga / Shi Lang story: geo/taiwan.js
Usage: python3 -I geo_tw.py <dir with ne_10m_land, ne_10m_rivers_lake_centerlines, twCounty2010> <out.js>
China coast: Natural Earth 10m. Taiwan, Penghu, Kinmen, Matsu: g0v/twgeojson 2010 county outlines (finer).
The Taijiang lagoon off Tainan has silted up since; it is redrawn here BY HAND as an approximation of c.1661."""
import sys,json,shapely
from shapely.geometry import shape,box,Polygon,LineString,MultiPolygon
from shapely.ops import unary_union
D,out=sys.argv[1:3]
B=box(115.6,21.2,123,32.8)
J=lambda n:json.load(open(f'{D}/{n}'))['features']
tw=[(f['properties']['COUNTYNAME'],shape(f['geometry']).buffer(0)) for f in J('twCounty2010.geo.json')]
fine=['澎湖縣','金門縣']
main=unary_union([g.buffer(.0004) for n,g in tw if n not in fine+['連江縣']])
main=MultiPolygon([p for p in main.geoms if p.area>2e-5]) if main.geom_type!='Polygon' else main
main=unary_union([Polygon(p.exterior) for p in getattr(main,'geoms',[main])])
penghu=dict(tw)['澎湖縣']; kinmen=dict(tw)['金門縣']; matsu=dict(tw)['連江縣']
drop=lambda g,a:unary_union([Polygon(p.exterior) for p in getattr(g,'geoms',[g]) if p.area>a])
# buffer(-).buffer(+) removes modern bridges, e.g. over Houmen
penghu=drop(penghu.buffer(-.0009).buffer(.0009),1.5e-6).simplify(.0006); kinmen=drop(kinmen,2e-5).simplify(.0012); matsu=drop(matsu,1e-4).simplify(.003)
# --- Taijiang lagoon c.1661 (approximate, hand drawn) ---
shore=[(120.183,22.925),(120.188,22.945),(120.194,22.965),(120.199,22.983),(120.2005,22.997),(120.204,23.012),(120.212,23.028),(120.214,23.045),(120.206,23.062),(120.205,23.080),(120.212,23.100),(120.200,23.120),(120.180,23.135),(120.160,23.150),(120.130,23.165),(120.100,23.172),(120.075,23.190)]
sea=Polygon([(119.95,22.925)]+shore+[(119.95,23.190)])
bars=[LineString([(120.183,22.927),(120.178,22.945),(120.172,22.963),(120.166,22.980),(120.1605,22.9975),(120.1590,23.0020)]).buffer(.0028),   # Tayouan / the seven Kunshen
      LineString([(120.147,23.0075),(120.139,23.020),(120.129,23.033)]).buffer(.0036),                    # Baxemboy (Beixianwei)
      LineString([(120.117,23.0455),(120.106,23.062),(120.096,23.082),(120.090,23.105)]).buffer(.0036)]   # sandbars north of Lakjemuyse
near=main.intersection(box(119.9,22.8,120.45,23.3)); far=main.difference(box(119.9,22.8,120.45,23.3))
main=unary_union([far.simplify(.004).buffer(.0003),near.simplify(.0012).buffer(.0003)]).difference(sea)
main=unary_union([p for p in getattr(main,'geoms',[main]) if p.area>2e-5]+bars)
cn=[]
for f in J('ne_10m_land.geojson'):
    g=shape(f['geometry'])
    if g.intersects(B): cn.append(g.buffer(0).intersection(B))
cn=unary_union(cn)
excl=unary_union([box(119.2,23.1,119.8,23.85),box(119.95,21.7,122.2,25.45),box(118.2,24.37,118.5,24.5355),box(119.85,25.9,120.6,26.45)])
near=box(116.4,23.2,119.4,25.4)
cn=unary_union([p for p in cn.geoms if not excl.contains(p.representative_point())])
cn=unary_union([cn.intersection(near).simplify(.003),cn.difference(near).simplify(.012)])
def rings(g):
    if g.geom_type=='Polygon':
        yield g.exterior; yield from g.interiors
    elif hasattr(g,'geoms'):
        for p in g.geoms: yield from rings(p)
def lines(g):
    if g.geom_type=='LineString': yield g
    elif hasattr(g,'geoms'):
        for p in g.geoms: yield from lines(p)
enc=lambda c,n:' '.join(f'{x:.{n}f},{y:.{n}f}' for x,y in c)
o={'land':[],'rivers':[],'lakes':[]}
for g,n in((cn,3),(main,4),(matsu,3),(kinmen,4),(penghu,4)):
    o['land']+=[enc(r.coords,n) for r in rings(g) if len(r.coords)>3]
R=J('ne_10m_rivers_lake_centerlines.geojson')
U=unary_union([shape(f['geometry']).intersection(B) for f in R if (f['properties'].get('name_en') or f['properties'].get('name')) in('Yangtze','Chang Jiang')]).simplify(.012)
o['rivers']=[['yangtze',enc(l.coords,3)] for l in lines(U)]
s='window.GEO=window.GEO||{};window.GEO["taiwan"]='+json.dumps(o,separators=(',',':'))+';'
open(out,'w').write(s); print(len(s),len(o['land']),'rings',len(o['rivers']),'rivers')
for p in sorted(penghu.geoms,key=lambda p:-p.area)[:26]: print(round(p.area*1e5,2),[round(v,3) for v in p.bounds])
