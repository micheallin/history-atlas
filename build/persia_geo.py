"""Coastline for persia (coarse everywhere, fine around the Aegean). Needs Natural Earth 10m geojson in /root/geo; run from build/."""
exec(open('/mnt/project-files/atlas-template/build/geo.py').read().split("build('china'")[0].replace('/home/claude/geo','/root/geo').replace('/home/claude/site','/root/site'))
import shapely,re
rivers={'nile':['Nile'],'euphrates':['Euphrates','Al Furat','Firat','Murat'],'tigris':['Tigris','Dicle'],'indus':['Indus'],'jhelum':['Jhelum'],'chenab':['Chenab'],'beas':['Beas'],'oxus':['Amu  Darya','Panj'],'jaxartes':['Syr  Darya'],'danube':['Danube'],'halys':['Kızılırmak','Kizilirmak','Kiz?lirmak'],'helmand':['Helmand'],'dnieper':['Dnieper']}
lakes=['Lake Van','Lake Urmia','Dead Sea','Van Gölü','Caspian Sea','Aral Sea']
build('persia',(8,12,90,56),'/root/geo/ne_10m_land.geojson',0.035,rivers,lakes)
t=open('/root/site/geo/persia.js').read(); O=json.loads(t[t.index('=',t.index('GEO['))+1:-1])
W=box(8,12,90,56); A=box(20,34.5,31,41.6)
L=unary_union([shape(f['geometry']).intersection(W) for f in json.load(open('/root/geo/ne_10m_land.geojson'))['features'] if shape(f['geometry']).intersects(W)])
far=L.difference(A).simplify(.035); near=L.intersection(A).simplify(.0025)
U=unary_union([far.buffer(.002,join_style=2),near.buffer(.002,join_style=2)])
U=unary_union([g for g in U.geoms if g.area>.002])
U=shapely.set_precision(U,.001)
O['land']=[enc(r.coords,3) for r in rings(U) if len(r.coords)>3]
s='window.GEO=window.GEO||{};window.GEO["persia"]='+json.dumps(O,separators=(',',':'))+';'
open('/root/site/geo/persia.js','w').write(s); print(len(s),sorted({r[0] for r in O['rivers']}))
