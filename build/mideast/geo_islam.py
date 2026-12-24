"""Coastline geo/islam.js (lon -11..90, lat 8..56), shared by caliphate and ottoman. Needs Natural Earth 10m geojson in NE dir. Finer around the Aegean, Bosporus and Gibraltar."""
import json,sys
NE,OUT=sys.argv[1:3]
src=open('/mnt/project-files/atlas-template/build/geo.py').read().split("build('china'")[0].replace('/home/claude/geo',NE).replace("open(f'/home/claude/site/geo/{name}.js','w')","open(OUT,'w')")
exec(src)
import shapely
build('islam',(-11,8,90,56),NE+'/ne_10m_land.geojson',0.04,{'nile':['Nile'],'euphrates':['Euphrates','Al Furat','Firat','Murat'],'tigris':['Tigris','Dicle'],'indus':['Indus'],'oxus':['Amu  Darya','Amu Darya','Panj'],'jaxartes':['Syr  Darya','Syr Darya'],'danube':['Danube'],'tisza':['Tisza','Tisa'],'dnieper':['Dnieper'],'don':['Don'],'volga':['Volga'],'loire':['Loire'],'guadalquivir':['Guadalquivir'],'sakarya':['Sakarya']},['Lake Van','Van Gölü','Lake Urmia','Dead Sea','Aral Sea','Caspian Sea','Lake Balaton'])
t=open(OUT).read(); O=json.loads(t[t.index('=',t.index('GEO['))+1:-1])
W=box(-11,8,90,56); A=unary_union([box(22,35.5,31,42),box(-6.5,35.5,-4.5,36.8),box(34,29,36.5,37)])
L=unary_union([shape(f['geometry']).intersection(W) for f in json.load(open(NE+'/ne_10m_land.geojson'))['features'] if shape(f['geometry']).intersects(W)])
far=L.difference(A).simplify(.04); near=L.intersection(A).simplify(.005)
U=unary_union([far.buffer(.002,join_style=2),near.buffer(.002,join_style=2)])
U=shapely.set_precision(unary_union([g for g in U.geoms if g.area>.003]),.001)
O['land']=[enc(r.coords,3) for r in rings(U) if len(r.coords)>3]
s='window.GEO=window.GEO||{};window.GEO["islam"]='+json.dumps(O,separators=(',',':'))+';'
open(OUT,'w').write(s); print(len(s),sorted({r[0] for r in O['rivers']}),len(O['lakes']))
