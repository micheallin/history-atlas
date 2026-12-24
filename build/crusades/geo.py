import json,sys
sys.argv=['x']
from shapely.geometry import shape,box
s=open('/mnt/project-files/atlas-template/build/geo.py').read()
s=s[:s.index("build('china'")].replace('/home/claude/geo/','/tmp/w/ne/').replace('/home/claude/site/geo/','/tmp/w/site/geo/')
import os; os.makedirs('/tmp/w/site/geo',exist_ok=True)
exec(s)
build('crusades',(-11,27,47,54),'/tmp/w/ne/ne_10m_land.geojson',0.02,
 {'danube':['Danube','Donau'],'rhine':['Rhine','Rhein'],'euphrates':['Euphrates'],'tigris':['Tigris'],'nile':['Nile'],'jordan':['Jordan'],'orontes':['Orontes','Asi'],'rhone':['Rhône','Rhone'],'seine':['Seine'],'sava':['Sava']},
 ['Dead Sea','Lake Van','Lake Tiberias','Sea of Galilee','Tuz Gölü','Lake Urmia'],nd=2,rtol=0.03)
# ---- hand-drawn local detail for the close-up scenes (approximate, lon/lat)
import re
from shapely.geometry import Polygon,LineString,box as bx
from shapely.ops import unary_union as uu
f='/tmp/w/site/geo/crusades.js';t=open(f).read();G=json.loads(t[t.index('=',t.index('window.GEO['))+1:-1])
P=lambda s:[tuple(map(float,p.split(','))) for p in s.split(' ')]
land=Polygon()
for ring in G['land']: land=land.symmetric_difference(Polygon(P(ring)).buffer(0))
ll=lambda *a:[(b,c) for c,b in a]
# Constantinople: Golden Horn and Bosporus
b=bx(28.8,40.9,29.15,41.12)
eu=Polygon(ll((41.12,28.8),(40.965,28.8),(40.96,28.82),(40.975,28.87),(40.992,28.921),(41.002,28.95),(41.003,28.965),(41.004,28.982),(41.0165,28.986),(41.024,28.982),(41.039,29.0),(41.047,29.027),(41.08,29.046),(41.1,29.056),(41.12,29.07)))
eu=eu.difference(LineString(ll((41.0205,28.99),(41.0195,28.975),(41.025,28.962),(41.031,28.951),(41.038,28.943),(41.047,28.936),(41.055,28.944))).buffer(.0028))
asia=Polygon(ll((41.12,29.085),(41.1,29.066),(41.07,29.056),(41.037,29.03),(41.027,29.011),(41.005,29.01),(40.99,29.02),(40.967,29.035),(40.95,29.09),(40.92,29.13),(40.9,29.15),(41.12,29.15)))
land=uu([land.difference(b),eu,asia])
# Acre
b=bx(35.0,32.87,35.15,32.96)
ac=Polygon(ll((32.96,35.078),(32.94,35.074),(32.93,35.0695),(32.922,35.066),(32.9195,35.0685),(32.921,35.075),(32.9205,35.081),(32.912,35.086),(32.895,35.088),(32.87,35.083),(32.87,35.15),(32.96,35.15)))
land=uu([land.difference(b),ac]).buffer(.0003,quad_segs=1).buffer(-.0003,quad_segs=1).simplify(.0006)
G['land']=[enc(r.coords,4) if r.bounds[2]>28.5 and r.bounds[0]<36 and r.bounds[3]>32 and len(r.coords)>400 else enc(r.coords,2) for r in rings(land) if len(r.coords)>3]
G['land']=[re.sub(r'(\.\d\d)00\b',r'\1',x) for x in G['land']]
gal=ll((32.9,35.6),(32.88,35.565),(32.845,35.525),(32.825,35.517),(32.79,35.542),(32.75,35.553),(32.71,35.572),(32.705,35.598),(32.75,35.637),(32.82,35.647),(32.87,35.63),(32.9,35.6))
G['lakes']=[l for l in G['lakes'] if not Polygon(P(l)).intersects(Polygon(gal))]+[enc(gal,3)]
def riv(k,*a): G['rivers'].append([k,enc(ll(*a),3)])
riv('orontes',(34.5,36.5),(34.73,36.65),(35.13,36.75),(35.27,36.57),(35.55,36.38),(35.81,36.32),(36.1,36.43),(36.23,36.4),(36.245,36.26),(36.228,36.2),(36.217,36.172),(36.203,36.153),(36.18,36.13),(36.12,36.03),(36.045,35.965))
riv('nile',(30.1,31.23),(30.46,31.18),(30.71,31.25),(30.92,31.25),(31.045,31.365),(31.06,31.39),(31.15,31.5),(31.33,31.7),(31.42,31.8),(31.52,31.84))
riv('nile',(31.046,31.37),(31.052,31.4),(31.066,31.45),(31.09,31.6),(31.16,31.93))
s='window.GEO=window.GEO||{};window.GEO["crusades"]='+json.dumps(G,separators=(',',':'))+';';open(f,'w').write(s);print(len(s))
