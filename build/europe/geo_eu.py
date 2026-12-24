import json,re,sys
from shapely.geometry import shape,box
s=open('/mnt/project-files/atlas-template/build/geo.py').read()
s=s[:s.index("build('china'")].replace('/home/claude/geo/','/tmp/w/ne/').replace('/home/claude/site/geo/','/tmp/w/site/geo/')
exec(s)
RV={'danube':['Danube','Donau'],'rhine':['Rhine','Rhein'],'euphrates':['Euphrates'],'tigris':['Tigris'],'nile':['Nile'],'rhone':['Rhône','Rhone'],'seine':['Seine'],'loire':['Loire'],'po':['Po'],'ebro':['Ebro'],'elbe':['Elbe'],'vistula':['Vistula'],'neman':['Neman','Nemunas'],'dnieper':['Dnieper'],'thames':['Thames'],'garonne':['Garonne'],'volga':['Volga'],'don':['Don'],'daugava':['Daugava'],'oder':['Oder'],'tagus':['Tagus'],'berezina':['Berezina']}
which=sys.argv[1:]
if 'europe' in which: build('europe',(-12,22,50,62),'/tmp/w/ne/ne_10m_land.geojson',0.02,RV,['Dead Sea','Lake Van','Lake Ladoga','Lake Geneva','Lago Trasimeno','Lake Urmia','Vänern'],nd=2,rtol=0.03)
if 'norse' in which: build('norse',(-62,34,52,72),'/tmp/w/ne/ne_10m_land.geojson',0.035,RV,['Lake Ladoga','Lake Onega','Vänern','Vättern','Lake Ilmen'],nd=2,rtol=0.05)
if 'france' in which: build('france',(-7,41.5,9.5,56),'/tmp/w/ne/ne_10m_land.geojson',0.006,{**RV,'somme':['Somme'],'marne':['Marne'],'dordogne':['Dordogne'],'meuse':['Meuse','Maas'],'severn':['Severn']},['Lake Geneva'],nd=3,rtol=0.01)
