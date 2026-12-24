import json
s=open('/mnt/project-files/atlas-template/build/geo.py').read()
s=s[:s.index("build('china'")].replace('/home/claude/geo/','/tmp/w/ne/').replace('/home/claude/site/geo/','/tmp/w/site/geo/')
exec(s)
L='/tmp/w/ne/ne_10m_land.geojson'
build('mesoam',(-107,12,-73,25),L,0.012,{'usumacinta':['Usumacinta'],'grijalva':['Grijalva'],'balsas':['Balsas'],'motagua':['Motagua'],'papaloapan':['Papaloapan'],'panuco':['Pnuco','Moctezuma'],'atoyac':['Atoyac'],'lerma':['Lerma'],'chixoy':['Chixoy','Rio Salinas'],'sanpedro':['San Pedro']},['Lago de Chapala','Lago de Izabal','Lago de Nicaragua'],nd=2,rtol=0.02)
build('andes',(-83,-40,-57,10),L,0.025,{'maranon':['Marañón','Maranon'],'ucayali':['Ucayali'],'amazon':['Amazon','Amazonas'],'madre':['Madre de Dios'],'biobio':['Bío-Bío'],'desaguadero':['Desaguadero'],'tambo':['Tambo'],'santa':['Santa'],'huallaga':['Huallaga'],'napo':['Napo']},['Lago Titicaca','Lago Poopó','Lago Poopo'],nd=2,rtol=0.03)
build('usa',(-107,24,-59,50),L,0.006,{'mississippi':['Mississippi'],'ohio':['Ohio'],'tennessee':['Tennessee'],'potomac':['Potomac'],'james':['James'],'hudson':['Hudson'],'delaware':['Delaware'],'susquehanna':['Susquehanna'],'savannah':['Savannah'],'missouri':['Missouri'],'cumberland':['Cumberland'],'red':['Red'],'arkansas':['Arkansas'],'stlawrence':['St. Lawrence','Saint Lawrence'],'connecticut':['Connecticut'],'santee':['Santee'],'wabash':['Wabash'],'mohawk':['Mohawk']},['Lake Ontario','Lake Erie','Lake Huron','Lake Michigan','Lake Superior','Lake Champlain'],nd=2,rtol=0.03)
# Lake Texcoco as it was about 1519, hand-drawn from published reconstructions (approximate); island of Tenochtitlan left open
f='/tmp/w/site/geo/mesoam.js';t=open(f).read();G=json.loads(t[t.index('=',t.index('window.GEO['))+1:-1])
shore=[(-99.165,19.437),(-99.17,19.40),(-99.15,19.365),(-99.105,19.368),(-99.09,19.362),(-99.05,19.37),(-98.99,19.38),(-98.95,19.42),(-98.92,19.47),(-98.915,19.53),(-98.95,19.58),(-99.02,19.62),(-99.07,19.60),(-99.08,19.54),(-99.105,19.492),(-99.125,19.484),(-99.155,19.475),(-99.165,19.45),(-99.165,19.437)]
isl=[(-99.149,19.437),(-99.15,19.447),(-99.143,19.46),(-99.125,19.461),(-99.117,19.445),(-99.119,19.42),(-99.135,19.413),(-99.147,19.42),(-99.149,19.437)]
south=[(-99.13,19.30),(-99.08,19.315),(-99.02,19.305),(-98.96,19.30),(-98.90,19.275),(-98.90,19.245),(-98.97,19.24),(-99.04,19.262),(-99.10,19.262),(-99.13,19.30)]
G['lakes']+= [enc(shore+isl+[shore[0]],3),enc(south,3)]
s='window.GEO=window.GEO||{};window.GEO["mesoam"]='+json.dumps(G,separators=(',',':'))+';';open(f,'w').write(s)
