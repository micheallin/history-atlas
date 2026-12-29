import sys
from shapely.geometry import shape,box
s=open('/home/user/sea/geo.py').read()
s=s[:s.index("build('china'")].replace('/home/claude/geo/','/tmp/w/ne/').replace('/home/claude/site/geo/','/tmp/w/site/geo/')
exec(s)
RV={'mekong':['Mekong','Lancang'],'red':['Red','Hong','Song Hong','Yuan','Honghe'],'chao':['Chao Phraya'],'irrawaddy':['Irrawaddy','Ayeyarwady'],'salween':['Salween','Nu'],'chindwin':['Chindwin'],'ping':['Ping'],'kapuas':['Kapuas'],'musi':['Musi'],'xi':['Xi']}
L='/tmp/w/ne/ne_10m_land.geojson'
which=sys.argv[1:]
if 'indochina' in which: build('indochina',(97.5,7.5,112.5,25),L,0.012,{k:RV[k] for k in('mekong','red','chao')},['Tonlé Sap','Tonle Sap'],nd=3,rtol=0.012)
if 'malaya' in which: build('malaya',(94.5,-9,120,9),L,0.006,{},['Danau Toba'],nd=3,rtol=.01)
if 'seasia' in which: build('seasia',(90,-12,142,30),L,0.03,RV,['Tonlé Sap','Tonle Sap','Danau Toba'],nd=2,rtol=0.04)
if 'burma' in which: build('burma',(90.5,5,106.5,29),L,0.015,{k:RV[k] for k in('mekong','chao','irrawaddy','salween','chindwin')},[],nd=2,rtol=0.02)
if 'phil' in which: build('phil',(115.5,3.5,128,21.5),L,0.01,{},['Laguna de Bay'],nd=3)
IN={'indus':['Indus'],'ganges':['Ganges','Ganga','Padma'],'yamuna':['Yamuna'],'brahma':['Brahmaputra','Yarlung','Yarlung Zangbo','Jamuna','Dihang'],'narmada':['Narmada'],'godavari':['Godavari'],'krishna':['Krishna'],'kaveri':['Kaveri','Cauvery'],'sutlej':['Sutlej'],'jhelum':['Jhelum'],'chenab':['Chenab'],'ravi':['Ravi'],'son':['Son'],'gandak':['Gandak'],'kabul':['Kabul'],'helmand':['Helmand'],'oxus':['Amu Darya','Panj'],'chambal':['Chambal']}
if 'southasia' in which: build('southasia',(58,5,99,40),L,0.015,IN,[],nd=2,rtol=0.02)
