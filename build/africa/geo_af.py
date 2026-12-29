import sys
s=open('/home/user/af/geo.py').read()
s=s[:s.index("build('china'")].replace('/home/claude/geo/','/tmp/w/ne/').replace('/home/claude/site/geo/','/tmp/w/site/geo/')
exec(s)
RV={'nile':['Nile','White Nile','Bahr el Jebel','Victoria Nile','Albert Nile','Bahr al Jabal'],'bluenile':['Blue Nile','Abay'],'atbara':['Atbara','Tekeze'],'niger':['Niger'],'benue':['Benue'],'senegal':['Senegal','Bafing'],'volta':['Volta','Black Volta'],'congo':['Congo','Lualaba'],'ubangi':['Ubangi','Uele'],'kasai':['Kasai'],'zambezi':['Zambezi'],'limpopo':['Limpopo'],'orange':['Orange'],'vaal':['Vaal'],'juba':['Jubba','Juba'],'shebelle':['Shebelle','Shabeelle','Wabe Shebelle'],'cunene':['Cunene','Kunene'],'cuango':['Cuango','Kwango'],'euphrates':['Euphrates'],'tigris':['Tigris']}
build('africa',(-27,-36,60,40),'/tmp/w/ne/ne_10m_land.geojson',0.035,RV,['Lake Victoria','Lake Tanganyika','Lake Malawi','Lake Chad','Lake Turkana','Lake Albert','Lake Tana','Lake Mweru','Lake Bangweulu','Lake Edward','Lake Kivu','Dead Sea'],nd=2,rtol=0.05)
