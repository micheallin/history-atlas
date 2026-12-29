"""Mesopotamia: Sumer to the fall of Babylon. Run: python3 meso.py <out.js>"""
from common import *
S=Story('mesopotamia'); E=S.E
S.SRC['halzi']={'n':["Pickworth, 'Excavations at Nineveh: The Halzi Gate', Iraq 67 (2005)",'Pickworth〈尼尼微哈爾齊門發掘〉，《Iraq》67（2005）'],'url':'https://cambridge.org/core/journals/iraq/article/excavations-at-nineveh-the-halzi-gate1/7C8B5D5F95FD676BE3202A0AA4973BA1'}
S.SRC['tp1insc']={'n':['Inscription of Tiglath-pileser I (Oracc, RIAo)','提格拉特帕拉沙爾一世銘文（Oracc 英譯）'],'url':'https://oracc.museum.upenn.edu/riao/ria3/Q005929/html'}
for a in [
('akkad',"Kish and Akkad","基什與阿卡德",[[33.1,44.2],[32.55,44.55]],.8),('nippur',"Nippur","尼普爾",[[32.1,45.2]],.6),('umma',"Umma","烏瑪",[[31.7,45.95]],.5),('lagash',"Lagash","拉格什",[[31.4,46.5],[31.9,46.6]],.6),
('uruk',"Uruk","烏魯克",[[31.35,45.45]],.6),('ur',"Ur and the marshes","烏爾與沼澤地帶",[[30.8,46.1],[30.8,47.2]],.7),('eshnunna',"Diyala (Eshnunna)","迪亞拉（埃什努納）",[[34,45.0]],.8),
('assur',"Assur","亞述城",[[35.5,43.2]],.8),('nineveh',"Nineveh","尼尼微",[[36.6,43.1]],.8),('arrapha',"Arrapha","阿拉普哈",[[35.5,44.6]],.7),('khabur',"Khabur plain","哈布爾河流域",[[36.8,41.2],[36,40.7]],.9),
('mari',"Mari","馬里",[[34.6,40.9],[34,42]],.8),('harran',"Harran and Carchemish","哈蘭與卡爾凱美什",[[36.9,39.1],[36.8,37.8]],.8),('aleppo',"Aleppo and north Syria","阿勒坡與敘利亞北部",[[36,36.9],[35.2,37.2]],.8),
('damascus',"Damascus and Hamath","大馬士革與哈馬",[[33.5,36.6],[34.6,37]],.8),('phoenicia',"Phoenicia","腓尼基",[[33.6,35.5],[34.6,36],[35.4,35.9]],.5),('israel',"Israel (Samaria)","以色列（撒馬利亞）",[[32.4,35.2]],.6),('judah',"Judah and Philistia","猶大與非利士",[[31.5,34.9]],.6),
('elam',"Elam (Susa)","埃蘭（蘇薩）",[[32.1,48.5],[31.2,49.4]],1.0),('anshan',"Anshan","安善",[[30.1,52.2]],1.5),('zagros',"Zagros highlands","札格羅斯山區",[[35.3,46.2],[34,46.8]],.8),('media',"Media","米底",[[34.8,48.6],[36.2,49.2]],1.3),
('urartu',"Lake Van highlands","凡湖高地",[[38.6,43.2],[39.3,42],[39.8,44]],1.0),('utigris',"Upper Tigris","底格里斯河上游",[[38.1,40.4]],.9),('hatti',"Central Anatolia","安納托利亞中部",[[40,34.6],[39,36]],1.4),('tabal',"Tabal and Cilicia","塔巴爾與奇里乞亞",[[37.1,35.2],[38.1,34.2]],1.0),
('lydia',"Western Anatolia","安納托利亞西部",[[38.5,28.6],[39,31]],1.5),('cyprus',"Cyprus","賽普勒斯",[[35,33.1]],1.5),('lowegypt',"Lower Egypt","下埃及",[[30.6,31.2],[29.3,30.9]],.9),('upegypt',"Upper Egypt","上埃及",[[26.6,31.7],[25.4,32.7]],.9),('arabia',"Tayma oasis","泰瑪綠洲",[[27.6,38.6],[28.5,38.8]],1.0)]: S.region(*a[:-1],round(a[-1]*1.35,2))
S.ctl('uruk','uruk'); S.ctl('cities','akkad nippur umma lagash ur eshnunna'); S.ctl('egypt','lowegypt upegypt'); S.ctl('elam','elam anshan')
S.ctl('locals','assur nineveh arrapha khabur mari harran aleppo damascus phoenicia israel judah zagros media urartu utigris hatti tabal lydia cyprus arabia')
for a in [
('uruk',"Gilgamesh and the kings of Uruk","吉爾伽美什等烏魯克諸王","Uruk","烏魯克",'#b8862b','烏'),
('cities',"Sumerian city-states","蘇美各城邦","Sumerian cities","蘇美城邦",'#c9a86a','邦'),
('kish',"Kings of Kish","基什諸王","Kish","基什",'#8f7a3a','基'),
('ummaF',"Lugalzagesi and the rulers of Umma","盧伽爾扎格西等烏瑪諸王","Umma","烏瑪",'#7a8f3a','瑪'),
('lagashF',"Eannatum and the rulers of Lagash","恩納圖姆等拉格什諸王","Lagash","拉格什",'#2f8a78','拉'),
('akkadF',"House of Sargon (Akkad)","薩爾貢王室（阿卡德帝國）","Akkad","阿卡德",'#b5432c','阿卡'),
('guti',"Gutian kings","古提諸王","Gutians","古提",'#7b6a5a','古'),
('ur3',"Ur-Nammu's dynasty (Ur III)","烏爾納姆王室（烏爾第三王朝）","Ur III","烏爾第三",'#2f6fa8','爾'),
('isinlarsa',"Kings of Isin and Larsa","伊辛與拉爾薩諸王","Isin and Larsa","伊辛、拉爾薩",'#6b8fb0','辛'),
('mariF',"Zimri-Lim (Mari)","齊姆里林（馬里）","Mari","馬里",'#a8547c','馬'),
('eshF',"Kings of Eshnunna","埃什努納諸王","Eshnunna","埃什努納",'#8a6fb0','努'),
('assyria',"Kings of Assyria","亞述諸王","Assyria","亞述",'#7a2f3c','亞述'),
('babylon',"Hammurabi and the kings of Babylon","漢摩拉比等巴比倫諸王","Babylon","巴比倫",'#2b57a5','巴'),
('kassite',"Kassite dynasty (Babylonia)","加喜特王朝（巴比倫尼亞）","Kassites","加喜特",'#4a8a4a','喜'),
('hittite',"Mursili I and the Hittite kings","穆爾西里一世等西臺諸王","Hittites","西臺",'#96603a','臺'),
('mitanni',"Kings of Mitanni","米坦尼諸王","Mitanni","米坦尼",'#5a7d8c','坦'),
('elam',"Kings of Elam","埃蘭諸王","Elam","埃蘭",'#c07a1f','蘭'),
('urartuF',"Kings of Urartu","烏拉爾圖諸王","Urartu","烏拉爾圖",'#4f5f9a','烏拉'),
('aram',"Hadadezer and the Aramean kings","哈達德澤等亞蘭諸王","Arameans","亞蘭",'#b0862c','蘭人'),
('israelF',"Kings of Israel","以色列諸王","Israel","以色列",'#3a9ab0','以'),
('judahF',"Hezekiah and the kings of Judah","希西家等猶大諸王","Judah","猶大",'#5c9a3a','猶'),
('egypt',"Pharaohs of Egypt and Kush","埃及與庫施法老","Egypt","埃及",'#c9a21f','埃'),
('neobab',"Nabopolassar's dynasty (New Babylon)","那波帕拉薩爾王室（新巴比倫）","New Babylon","新巴比倫",'#1f7a9a','新巴'),
('medes',"Cyaxares (Medes)","基亞克薩雷斯（米底）","Medes","米底",'#8c5fa8','米'),
('persia',"Cyrus the Great (Persia)","居魯士大帝（波斯）","Persia","波斯",'#7a3f8c','波'),
('locals',"Local peoples","各地居民與小國","Local peoples","地方勢力",'#a59f94','地')]: S.fac(*a)
for a in [
('eridu',30.82,46.0,"Eridu","埃利都"),('urukC',31.32,45.64,"Uruk","烏魯克"),('kishC',32.54,44.6,"Kish","基什"),('urC',30.96,46.1,"Ur","烏爾"),('ummaC',31.65,45.89,"Umma","烏瑪"),('girsu',31.56,46.18,"Girsu (Lagash)","吉爾蘇（拉格什）"),
('nippurC',32.13,45.23,"Nippur","尼普爾"),('shuruppak',31.78,45.51,"Shuruppak","舒魯帕克"),('ebla',35.8,36.8,"Ebla","埃卜拉"),('susa',32.19,48.25,"Susa","蘇薩"),('isin',31.88,45.27,"Isin","伊辛"),('larsa',31.29,45.85,"Larsa","拉爾薩"),
('assurC',35.46,43.26,"Assur","亞述城"),('kanesh',38.85,35.63,"Kanesh (Kültepe)","卡內什（屈爾特佩）"),('mariC',34.55,40.89,"Mari","馬里"),('eshC',33.48,44.73,"Eshnunna","埃什努納"),('babylonC',32.54,44.42,"Babylon","巴比倫"),
('hattusa',40.02,34.62,"Hattusa","哈圖沙"),('aleppoC',36.2,37.16,"Aleppo","阿勒坡"),('amarna',27.65,30.9,"Amarna","阿瑪納"),('nimrud',36.1,43.33,"Nimrud (Kalhu)","尼姆魯德（卡爾胡）"),('ninevehC',36.36,43.15,"Nineveh","尼尼微"),
('samaria',32.28,35.19,"Samaria","撒馬利亞"),('damascusC',33.51,36.31,"Damascus","大馬士革"),('arpad',36.47,37.1,"Arpad","阿爾帕德"),('khorsabad',36.51,43.23,"Dur-Sharrukin (Khorsabad)","杜爾舍魯金（霍爾薩巴德）"),('jerusalem',31.78,35.23,"Jerusalem","耶路撒冷"),
('memphis',29.85,31.25,"Memphis","孟斐斯"),('thebes',25.7,32.64,"Thebes","底比斯"),('harranC',36.87,39.03,"Harran","哈蘭"),('tyre',33.27,35.2,"Tyre","泰爾"),('tayma',27.63,38.54,"Tayma","泰瑪"),('beirut',35.0,35.9,"Mediterranean coast","地中海岸"),('kummuh',37.5,38.5,"Kummuh","庫穆赫"),('dilbatS',33.06,44.25,"Sippar","西帕爾")]: S.place(*a)
APX=("The exact site is not known.","確切地點不明。")
S.place('agade',33.2,44.5,"Agade (Akkad)","阿卡德城",'city',("The capital of the Akkadian Empire has never been found; it is thought to lie near modern Baghdad.","阿卡德帝國的首都至今尚未找到，一般認為在今日巴格達附近。"))
S.place('guedin',31.62,46.05,"Gu-Edin fields","古埃丁田野",'battle',APX)
S.place('lullubi',35.3,45.9,"Lullubi mountains","盧盧比山區",'battle',APX)
S.place('qarqar',35.74,36.33,"Qarqar","卡爾卡爾",'battle')
S.place('musasir',36.8,44.7,"Musasir and Lake Urmia","穆薩西爾與烏爾米耶湖一帶",'battle',APX)
S.place('tabalB',38.4,34.8,"Tabal","塔巴爾",'battle',APX)
S.place('lachish',31.56,34.85,"Lachish","拉吉",'battle')
S.place('halule',34.0,44.1,"Halule","哈魯勒",'battle',APX)
S.place('ulai',32.1,48.1,"Ulai River","烏萊河",'battle')
S.place('megiddo',32.58,35.18,"Megiddo","米吉多",'battle')
S.place('carchemish',36.83,38.02,"Carchemish","卡爾凱美什",'battle')
S.place('nihriya',37.6,40.2,"Nihriya","尼赫里亞",'battle',APX)
S.place('opis',33.3,44.35,"Opis","俄庇斯",'battle')
for a in [
('gilgamesh',"Gilgamesh","吉爾伽美什",'uruk','c. 27th c. BC?',"King of Uruk, hero of the epic; probably a real ruler","烏魯克王、史詩主角，可能真有其人"),
('puabi',"Puabi","普阿比",'cities','c. 2500 BC',"Queen buried at Ur with her attendants","葬於烏爾王陵的王后，有大批侍從陪葬"),
('eannatum',"Eannatum","恩納圖姆",'lagashF','r. c. 2450 BC',"King of Lagash, shown on the Stele of the Vultures","拉格什王，《禿鷲石碑》的主角"),
('urukagina',"Urukagina","烏魯卡基那",'lagashF','r. c. 2350 BC',"Reforming ruler of Lagash","推行改革的拉格什統治者"),
('lugalzagesi',"Lugalzagesi","盧伽爾扎格西",'ummaF','r. c. 2350 BC',"United Sumer from Umma and Uruk","從烏瑪起家，統一蘇美各城"),
('sargon',"Sargon of Akkad","阿卡德的薩爾貢",'akkadF','r. c. 2334–2279 BC',"Founder of the Akkadian Empire","阿卡德帝國的建立者"),
('enheduanna',"Enheduanna","恩赫杜安娜",'akkadF','c. 2300 BC',"Sargon's daughter, high priestess at Ur","薩爾貢之女，烏爾月神廟大祭司"),
('naramsin',"Naram-Sin","納拉姆辛",'akkadF','r. c. 2254–2218 BC',"Sargon's grandson, who called himself a god","薩爾貢之孫，自封為神"),
('gudea',"Gudea","古地亞",'lagashF','c. 2140–2120 BC',"Temple-building ruler of Lagash","廣建神廟的拉格什統治者"),
('utuhengal',"Utu-hengal","烏圖赫加爾",'uruk','c. 2120 BC',"King of Uruk who drove out the Gutians","驅逐古提人的烏魯克王"),
('urnammu',"Ur-Nammu","烏爾納姆",'ur3','r. c. 2112–2095 BC',"Founder of the Third Dynasty of Ur","烏爾第三王朝的建立者"),
('shulgi',"Shulgi","舒爾吉",'ur3','r. c. 2094–2046 BC',"Organiser of the Ur III state","為烏爾第三王朝建立制度"),
('ibbisin',"Ibbi-Sin","伊比辛",'ur3','r. c. 2028–2004 BC',"Last king of Ur","烏爾末代國王"),
('shamshi',"Shamshi-Adad I","沙姆希阿達德一世",'assyria','r. c. 1808–1776 BC',"Amorite conqueror of upper Mesopotamia","征服兩河上游的亞摩利人君主"),
('rimsin',"Rim-Sin I","里姆辛一世",'isinlarsa','r. c. 1822–1763 BC',"King of Larsa, Hammurabi's great rival","拉爾薩王，漢摩拉比的勁敵"),
('zimrilim',"Zimri-Lim","齊姆里林",'mariF','r. c. 1775–1761 BC',"Last king of Mari, whose letters survive","馬里末代國王，留下大量書信"),
('hammurabi',"Hammurabi","漢摩拉比",'babylon','r. c. 1792–1750 BC',"United Mesopotamia and set up the famous law stele","統一兩河流域，立下著名法典碑"),
('samsuiluna',"Samsu-iluna","薩姆蘇伊盧納",'babylon','r. c. 1749–1712 BC',"Hammurabi's son, who lost much of the south","漢摩拉比之子，失去南方大片土地"),
('eanasir',"Ea-nasir","埃亞納西爾",'babylon','c. 1750 BC',"Copper dealer at Ur","烏爾的銅商"),
('mursili',"Mursili I","穆爾西里一世",'hittite','r. c. 1620–1590 BC',"Hittite king who sacked Babylon","洗劫巴比倫的西臺國王"),
('burna',"Burna-Buriash II","布爾那布里亞什二世",'kassite','c. 1359–1333 BC',"Kassite king who wrote to the pharaohs","與法老通信的加喜特國王"),
('ashuruballit',"Ashur-uballit I","亞述烏巴利特一世",'assyria','r. c. 1363–1328 BC',"Made Assyria a great power","使亞述躋身強國"),
('tukulti',"Tukulti-Ninurta I","圖庫爾蒂尼努爾塔一世",'assyria','r. c. 1243–1207 BC',"First Assyrian king to capture Babylon","第一位攻下巴比倫的亞述王"),
('shutruk',"Shutruk-Nahhunte","舒特魯克納洪特",'elam','r. c. 1184–1155 BC',"Elamite king who carried off Babylonia's monuments","搬走巴比倫諸多石碑的埃蘭王"),
('nebuch1',"Nebuchadnezzar I","尼布甲尼撒一世",'babylon','r. c. 1121–1100 BC',"Brought Marduk's statue home from Elam","從埃蘭迎回馬爾杜克神像"),
('tp1',"Tiglath-Pileser I","提格拉特帕拉沙爾一世",'assyria','r. 1114–1076 BC',"Took Assyrian arms to the Mediterranean","率亞述軍抵達地中海"),
('ashurnasirpal',"Ashurnasirpal II","亞述納西爾帕二世",'assyria','r. 883–859 BC',"Rebuilt Nimrud as a royal capital","把尼姆魯德重建為王都"),
('shalmaneser3',"Shalmaneser III","撒縵以色三世",'assyria','r. 859–824 BC',"Fought the coalition at Qarqar","在卡爾卡爾迎戰諸國聯軍"),
('hadadezer',"Hadadezer","哈達德澤",'aram','9th c. BC',"King of Damascus, leader of the coalition","大馬士革王，聯軍領袖"),
('ahab',"Ahab","亞哈",'israelF','9th c. BC',"King of Israel in the Bible and on an Assyrian stele","以色列王，聖經與亞述石碑都有記載"),
('sammuramat',"Shammuramat (Semiramis)","薩穆拉瑪特（塞米拉米斯）",'assyria','fl. 811–805 BC',"Assyrian queen behind the Semiramis legend","亞述王后，塞米拉米斯傳說的原型"),
('tp3',"Tiglath-Pileser III","提格拉特帕拉沙爾三世",'assyria','r. 745–727 BC',"Turned Assyria into an empire of provinces","把亞述變成行省制帝國"),
('sargon2',"Sargon II","薩爾貢二世",'assyria','r. 722–705 BC',"Conqueror and builder; killed in battle","四處征戰、興建新都，最後陣亡"),
('merodach',"Marduk-apla-iddina II (Merodach-Baladan)","馬爾杜克阿普拉伊迪納二世（米羅達巴拉但）",'babylon','r. 722–710, 703 BC',"Chaldean chief who twice took Babylon from Assyria","兩度從亞述手中奪回巴比倫的迦勒底首領"),
('sennacherib',"Sennacherib","辛那赫里布（西拿基立）",'assyria','r. 705–681 BC',"Built up Nineveh, destroyed Babylon","擴建尼尼微，毀滅巴比倫"),
('hezekiah',"Hezekiah","希西家",'judahF','late 8th c. BC',"King of Judah besieged in Jerusalem","受困耶路撒冷的猶大王"),
('esarhaddon',"Esarhaddon","以撒哈頓",'assyria','r. 681–669 BC',"Rebuilt Babylon, conquered Egypt","重建巴比倫、征服埃及"),
('taharqa',"Taharqa","塔哈爾卡",'egypt','r. 690–664 BC',"Kushite pharaoh who fought Assyria","抵抗亞述的庫施法老"),
('ashurbanipal',"Ashurbanipal","亞述巴尼拔",'assyria','r. 669–631 BC',"Last great king of Assyria, collector of tablets","亞述最後一位強主，蒐集泥板成庫"),
('shamash',"Shamash-shum-ukin","沙馬什舒姆烏金",'babylon','r. 668–648 BC',"King of Babylon, at war with his brother","巴比倫王，與弟弟亞述巴尼拔開戰"),
('nabopolassar',"Nabopolassar","那波帕拉薩爾",'neobab','r. 626–605 BC',"Founder of the Neo-Babylonian Empire","新巴比倫帝國的建立者"),
('cyaxares',"Cyaxares","基亞克薩雷斯",'medes','d. c. 585 BC',"Median king who stormed Assur and Nineveh","攻下亞述城與尼尼微的米底王"),
('sinshar',"Sin-shar-ishkun","辛沙里施昆",'assyria','r. 627–612 BC',"King of Assyria when Nineveh fell","尼尼微陷落時的亞述王"),
('necho',"Necho II","尼科二世",'egypt','r. 610–595 BC',"Pharaoh who marched to save Assyria","北上援救亞述的法老"),
('josiah',"Josiah","約西亞",'judahF','d. 609 BC',"King of Judah killed at Megiddo","死於米吉多的猶大王"),
('nebuch2',"Nebuchadnezzar II","尼布甲尼撒二世",'neobab','r. 605–562 BC',"Conqueror of Jerusalem and great builder of Babylon","攻陷耶路撒冷，大興巴比倫"),
('zedekiah',"Zedekiah","西底家",'judahF','r. 597–587 BC',"Last king of Judah","猶大末代國王"),
('nabonidus',"Nabonidus","那波尼德",'neobab','r. 556–539 BC',"Last king of Babylon","巴比倫末代國王"),
('belshazzar',"Belshazzar","伯沙撒",'neobab','d. 539 BC?',"Nabonidus's son, regent in Babylon","那波尼德之子，在巴比倫攝政"),
('cyrus',"Cyrus the Great","居魯士大帝",'persia','c. 600–530 BC',"Founder of the Persian Empire","波斯帝國的建立者")]: S.who(*a)

EPIC=(("Epic of Gilgamesh","《吉爾伽美什史詩》"),("Babylonian poets; standard version by Sin-leqi-unninni, c. 1300–1000 BC","巴比倫詩人作；標準版傳為辛勒基烏尼尼編定，約前 1300–1000 年"))
def bib(b,bz,url,says,q=None): return wk((b,bz),("Hebrew Bible","希伯來聖經（舊約）"),says,'https://www.biblegateway.com/passage/?search='+url+'&version=KJV',q)
# ---- 1 cities ----
E('eridu','city',-5400,'eridu',("The first settlements in the south","南方最早的聚落"),
("Farmers settle beside the marshes at Eridu, near the head of the Gulf. Archaeologists found a small mud-brick shrine that was rebuilt again and again on the same spot, growing into a great temple over some two thousand years. Rain is scarce here, so everything depends on canals.","農人在波斯灣頭附近的沼澤邊定居，建立埃利都。考古學家在這裡找到一座小小的泥磚神龕，在原地一再重建，約兩千年間長成大神廟。這一帶少雨，一切都要靠灌溉渠道。"),
ap=1,side='cities',src=['Eridu|埃利都'],
works=[wk(("Sumerian King List","《蘇美王表》"),("Sumerian and Babylonian scribes, copies mostly 18th c. BC","蘇美與巴比倫書吏，抄本多屬前 18 世紀"),("Kingship first came down from heaven at Eridu. The earliest kings are given reigns of tens of thousands of years, so this part is myth.","王權自天而降，最先落在埃利都。最早幾位國王動輒在位數萬年，因此這一段屬於神話。"),'Sumerian King List')],
unc=["Dates this early come from archaeology and may be off by centuries.","這麼早的年代全靠考古推估，可能差上幾百年。"])
E('uruk','city',-3500,'urukC',("Uruk, the first great city","烏魯克：第一座大城市"),
("Uruk grows into the largest city in the world. By about 3100 BC it may hold up to 50,000 people, with huge temple precincts, workshops turning out standard clay bowls, and trading outposts far up the Euphrates in Syria.","烏魯克成為世界最大的城市。到前 3100 年左右，城內可能多達 5 萬人，有宏大的神廟區、大量生產制式陶碗的作坊，貿易據點遠達幼發拉底河上游的敘利亞。"),
y2=-3100,ap=1,side='uruk',src=['Uruk|烏魯克','Uruk period|烏魯克時期'],r=[rt('uruk',["Uruk's traders","烏魯克商人"],'urukC',(33.5,43),'mariC',(36,38.2),g=1),rt('uruk',["Uruk's traders","烏魯克商人"],'urukC','susa',g=1)],
works=[wk(*EPIC,("The poem ends where it began, with the hero proudly showing a visitor the baked-brick walls of Uruk.","史詩首尾呼應，結尾是主角驕傲地帶訪客看烏魯克的磚造城牆。"),'https://www.sacred-texts.com/ane/eog/eog13.htm'),
bib("Genesis 10:10","《創世記》10:10",'Genesis+10%3A10',("Uruk appears as Erech, one of the first cities of Nimrod's kingdom.","烏魯克在這裡叫「以力」，是寧錄王國最早的幾座城之一。"),("And the beginning of his kingdom was Babel, and Erech, and Accad","他國的起頭是巴別、以力、亞甲"))])
E('writing','city',-3300,'urukC',("Writing begins as bookkeeping","文字源自記帳"),
("Temple officials at Uruk press signs into damp clay to keep track of grain, animals, beer and workers. The earliest tablets are lists and receipts, not stories. Over the next centuries the signs become wedge-shaped, spell out Sumerian and later many other languages: cuneiform, used for three thousand years.","烏魯克的神廟官員在濕泥板上壓出符號，記下穀物、牲畜、啤酒與工人數量。最早的泥板都是清單與收據，不是故事。往後幾百年，符號漸成楔形，先記蘇美語，後來又記許多其他語言，這就是沿用約三千年的楔形文字。"),
ap=1,side='uruk',src=['History of writing|文字史','Uruk period|烏魯克時期'],
unc=["Whether Mesopotamia or Egypt wrote first is still debated; the gap is at most a century or two.","最早的文字出現在兩河流域還是埃及仍有爭論，兩者相差頂多一兩百年。"])
E('flood','city',-2900,'shuruppak',("The great flood","大洪水"),
("Mesopotamian scribes divided history into before and after a flood that the gods sent to destroy mankind. One man, called Ziusudra, Atrahasis or Uta-napishti, is warned, builds a boat and saves the living creatures.","兩河流域的書吏以一場大洪水劃分歷史：眾神降下洪水要毀滅人類，只有一人得到警告，造船救了各種生物。這人在不同版本裡叫齊烏蘇德拉、阿特拉哈西斯或烏塔那匹茲姆。"),
ap=1,trad='tale',side='cities',src=['Gilgamesh flood myth|吉爾伽美什洪水神話','Sumerian King List|蘇美王表'],
works=[wk(*EPIC,("Tablet XI, in R. Campbell Thompson's 1928 translation: a storm of six days, then the birds sent out to look for land.","第十一塊泥板，依湯普森 1928 年英譯：風暴持續六天，之後放出鳥兒尋找陸地。"),'https://www.sacred-texts.com/ane/eog/eog13.htm',("to and fro went the dove, and return'd (for) a resting-place was not","鴿子飛去又飛回，因為找不到落腳處")),
bib("Genesis 7–8","《創世記》第 7–8 章",'Genesis+7-8',("The biblical story of Noah is so close, down to the birds, that most scholars see a shared tradition.","聖經的挪亞故事連放鳥的細節都極為相似，多數學者認為兩者同出一源。"))],
unc=["Floods left clay layers in several cities, including Shuruppak around 2900 BC, but they were local and not all of the same date. No single world flood has been found.","舒魯帕克等幾座城市確有洪水淤泥層，舒魯帕克的約在前 2900 年，但都是地方性水患，年代也不一致，沒有證據顯示曾有一場淹沒世界的洪水。"])
E('gilgamesh','city',-2700,'urukC',("Gilgamesh, king of Uruk","烏魯克王吉爾伽美什"),
("The King List places a Gilgamesh at Uruk around the 27th century BC. No inscription of his own has been found, but rulers linked with him in the stories, such as Enmebaragesi of Kish, did leave inscribed objects. Many historians therefore think he was a real king.","《蘇美王表》把吉爾伽美什排在約前 27 世紀的烏魯克。至今沒有找到他本人的銘文，但故事中與他有關的基什王恩美巴拉格西確有刻銘器物傳世，因此不少史家認為他真有其人。"),
ap=1,side='uruk kish',who='gilgamesh',src=['Gilgamesh|吉爾伽美什','Enmebaragesi|恩美巴拉格西'],
alt=(("The man who did not want to die","不想死的人"),("In the epic Gilgamesh is two-thirds god. He befriends the wild man Enkidu, kills the monster of the Cedar Forest, loses his friend and searches the world for eternal life. A snake steals the plant that would have made him young again.","史詩中的吉爾伽美什三分之二是神。他與野人恩奇都結為好友，殺死雪松林的怪物，好友死後走遍天下尋找永生，最後能返老還童的仙草卻被蛇偷走。")),
works=[wk(*EPIC,("The oldest long poem that survives. Its lesson is modest: no one escapes death, but good walls and good work remain.","現存最古老的長篇史詩。它的道理很樸素：人難免一死，但城牆與功業會留下。"),'Epic of Gilgamesh')])
E('royaltombs','city',-2500,'urC',("The royal tombs of Ur","烏爾王陵"),
("Queen Puabi is buried at Ur with gold headdresses, lyres and dozens of attendants who died with her. Lapis lazuli from Afghanistan and carnelian from the Indus show how far trade reached. Leonard Woolley dug the cemetery in the 1920s.","普阿比王后葬於烏爾，陪葬品有黃金頭飾與豎琴，還有數十名殉葬的侍從。來自阿富汗的青金石與印度河流域的紅玉髓，顯示當時貿易之遠。1920 年代由英國考古學家伍利發掘。"),
ap=1,side='cities',who='puabi',src=['Royal Cemetery at Ur|烏爾王陵'],
unc=["Whether the attendants went willingly is unknown. Some skulls show blows to the head.","侍從是否自願殉葬不得而知，部分頭骨有遭重擊的痕跡。"])
E('vultures','city',-2450,'guedin',("Lagash against Umma: a war over water and fields","拉格什與烏瑪：為水與田而戰"),
("Two neighbouring cities fight for generations over irrigated land called Gu-Edin. Eannatum of Lagash wins and records it on the Stele of the Vultures: helmeted spearmen in close ranks on one side, birds carrying off the enemy dead on the other. It is one of the first wars we can follow in writing.","相鄰的兩座城為了灌溉良田「古埃丁」打了好幾代。拉格什王恩納圖姆獲勝，立《禿鷲石碑》為記：戴盔的長矛兵排成密集隊形，禿鷲啄食敵軍屍體。這是最早能從文字追索的戰爭之一。"),
ap=1,side='lagashF ummaF',who='eannatum',src=['Stele of the Vultures|禿鷲石碑','Umma–Lagash war|烏瑪與拉格什戰爭','Eannatum|恩納圖姆'],r=[rt('lagashF','eannatum','girsu','guedin','ummaC')],set={'lagash':'lagashF','umma':'ummaF'},
unc=["Nearly all the texts come from Lagash, so we hear only one side.","相關文字幾乎都出自拉格什，我們只聽得到一面之詞。"])
E('reform','city',-2350,'girsu',("Urukagina's reforms","烏魯卡基那的改革"),
("The new ruler of Lagash publishes a list of abuses: officials seizing boats and flocks, priests overcharging for funerals, the strong forcing the poor to sell. He claims to have ended them. It is among the oldest records of social reform.","拉格什新主公布一串弊端：官員強占船隻與牲口、祭司濫收喪葬費、有勢力的人逼窮人賤賣家產，並宣稱已一一革除。這是現存最早的社會改革紀錄之一。"),
ap=1,side='lagashF',who='urukagina',src=['Urukagina|烏魯卡基那'])
E('lugalzagesi','city',-2340,'urukC',("Lugalzagesi unites Sumer","盧伽爾扎格西統一蘇美"),
("The ruler of Umma sacks Lagash, ends the old feud, and goes on to take Uruk, Ur, Larsa and Nippur. He makes Uruk his seat and boasts that the god Enlil gave him the lands from the Persian Gulf to the Mediterranean, though he certainly did not rule that far.","烏瑪的統治者洗劫拉格什，了結世仇，接著取得烏魯克、烏爾、拉爾薩與尼普爾，以烏魯克為都。他誇口恩利爾神把波斯灣到地中海的土地都賜給他，實際上遠遠沒有這麼大。"),
ap=1,side='ummaF lagashF',who='lugalzagesi urukagina',src=['Lugal-zage-si|盧伽爾扎格西'],r=[rt('ummaF','lugalzagesi','ummaC','girsu'),rt('ummaF','lugalzagesi','ummaC','urukC','urC')],set={'umma lagash uruk ur nippur':'ummaF'},
works=[wk(("Lament for Lagash","拉格什哀詞"),("A scribe of Lagash, c. 2340 BC","拉格什書吏，約前 2340 年"),("The losers list every looted shrine and leave the punishment to the attacker's own goddess.","戰敗的一方逐一列出被劫的神廟，並請敵人自己的女神來懲罰他。"),'Urukagina',("The hand which he has raised against him will be cut off!","他舉起的那隻手必被斬斷！"))])
# ---- 2 Akkad ----
E('sargon','akkad',-2334,'agade',("Sargon founds an empire","薩爾貢建立帝國"),
("Sargon, a Semitic-speaking official from Kish, builds a capital at Agade and defeats Lugalzagesi. He leads him in a neck-stock to the temple gate at Nippur. For the first time one king holds the whole river plain, with Akkadian governors in the Sumerian cities.","薩爾貢出身基什宮廷，講閃語系的阿卡德語。他建都阿卡德城，擊敗盧伽爾扎格西，給他戴上頸枷押到尼普爾神廟門前。兩河平原首次歸於一王，蘇美各城換上阿卡德人總督。"),
ap=1,side='akkadF ummaF',who='sargon lugalzagesi',src=['Sargon of Akkad|阿卡德的薩爾貢','Akkadian Empire|阿卡德帝國'],r=[rt('akkadF','sargon','kishC','agade'),rt('akkadF','sargon','agade','nippurC','urukC','urC')],set={'akkad nippur umma lagash uruk ur eshnunna':'akkadF'},
alt=(("A baby in a basket","籃中嬰兒"),("A later legend says his mother, a priestess, set him adrift in a basket of reeds sealed with pitch. A water-drawer named Akki raised him as a gardener, and the goddess Ishtar loved him. The story resembles that of Moses.","後世傳說他的母親是女祭司，把他放進塗了瀝青的蘆葦籃，任其順流漂走。汲水人阿基把他養大，教他當園丁，女神伊什塔爾看上了他。情節與摩西的故事相似。")),
works=[wk(("Inscription of Sargon","薩爾貢銘文"),("Old Babylonian copy of a lost monument at Nippur","尼普爾佚失石碑的古巴比倫時期抄本"),("Sargon's own account of the battle for Uruk.","薩爾貢自述攻取烏魯克之戰。"),'Sargon of Akkad',("took Lugalzagesi king of Uruk in the course of the battle, and led him in a collar to the gate of Enlil","在戰鬥中擒獲烏魯克王盧伽爾扎格西，給他套上頸圈，牽到恩利爾的門前"))],
unc=["Dates follow the 'middle chronology'. Other systems place Sargon several decades later.","年代採「中年代學」，其他推算法會把薩爾貢往後挪數十年。"])
E('sargonwest','akkad',-2310,'mariC',("From the Lower Sea to the Cedar Forest","從下海到雪松林"),
("Sargon's armies go up the Euphrates to Mari and Ebla and east into Elam. His inscriptions say ships from the Indus (Meluhha), Oman (Magan) and Bahrain (Dilmun) tied up at the quay of Agade.","薩爾貢的軍隊沿幼發拉底河而上，到達馬里與埃卜拉，東面攻入埃蘭。銘文說，來自印度河（麥路哈）、阿曼（馬干）與巴林（迪爾蒙）的船都停靠在阿卡德的碼頭。"),
ap=1,side='akkadF elam',who='sargon',src=['Sargon of Akkad|阿卡德的薩爾貢','Akkadian Empire|阿卡德帝國'],r=[rt('akkadF','sargon','agade','mariC',(35.9,38.8),'ebla'),rt('akkadF','sargon','agade','susa')],set={'mari elam assur nineveh khabur arrapha':'akkadF'},
unc=["How firmly he held the north and west is unclear; some of it may have been raiding.","他對北方與西方控制到什麼程度並不清楚，有些可能只是劫掠。"])
E('enheduanna','akkad',-2280,'urC',("Enheduanna, the first author we know by name","恩赫杜安娜：史上第一位留名的作者"),
("Sargon makes his daughter high priestess of the moon god at Ur, tying the Sumerian south to his family. A disc with her name and image was found there. Hymns under her name were still being copied five centuries later.","薩爾貢任命女兒為烏爾月神廟大祭司，藉此籠絡南方的蘇美人。當地出土了刻有她姓名與形象的石盤。署她名字的讚美詩，五百年後仍有人傳抄。"),
ap=1,side='akkadF',who='enheduanna',src=['Enheduanna|恩赫杜安娜'],
works=[wk(("The Exaltation of Inana","《伊南娜讚歌》"),("Attributed to Enheduanna","傳為恩赫杜安娜作"),("The priestess, driven from her temple by a rebel, begs the goddess Inana to restore her.","女祭司被叛亂者逐出神廟，懇求女神伊南娜讓她復位。"),'Enheduanna',("I shall give free vent to my tears like sweet beer!","我要讓眼淚如甜美的啤酒般盡情流淌！"))],
unc=["The surviving copies are centuries later, and some scholars doubt that she wrote them herself.","現存抄本晚了數百年，有學者懷疑並非她親筆所作。"])
E('naramsin','akkad',-2250,'lullubi',("Naram-Sin, king and god","納拉姆辛：既是王，也是神"),
("Sargon's grandson crushes a general revolt, 'nine battles in one year' by his own count, and takes Ebla in Syria. He writes his name with the sign for a god. His victory stele shows him alone above the trees, wearing a god's horned helmet, as the mountain Lullubi fall before him.","薩爾貢之孫平定各地叛亂，自稱「一年九戰皆捷」，又攻下敘利亞的埃卜拉。他的名字前加上了神的符號。勝利石碑上，他獨自站在樹林之上，頭戴神祇才有的角盔，山地的盧盧比人紛紛倒下。"),
ap=1,side='akkadF',who='naramsin',src=['Naram-Sin of Akkad|納拉姆辛','Victory Stele of Naram-Sin|納拉姆辛勝利石碑'],r=[rt('akkadF','naramsin','agade','lullubi'),rt('akkadF','naramsin','agade','mariC','ebla')],set={'aleppo':'akkadF'},
works=[wk(("Inscription of Naram-Sin","納拉姆辛銘文"),("Naram-Sin's scribes","納拉姆辛的書吏"),("The king claims a first in history. Sargon had said much the same about Ebla.","國王自稱前無古人，其實薩爾貢也說過自己取得埃卜拉。"),'Naram-Sin of Akkad',("no king whosoever had destroyed Armanum and Ebla","從來沒有任何國王毀滅過阿爾馬努姆與埃卜拉"))])
E('akkadfall','akkad',-2154,'agade',("The end of Akkad","阿卡德滅亡"),
("The empire comes apart under Naram-Sin's successors: rival kings, revolts, raids by Gutians from the Zagros mountains. Soil and coral records also point to a severe drought around 2200 BC. The Gutians rule part of the plain; the old cities go their own way.","納拉姆辛之後帝國瓦解：王位相爭、各地反叛，札格羅斯山的古提人入侵。土壤與珊瑚紀錄也顯示前 2200 年前後曾有嚴重乾旱。古提人統治部分平原，各城各自為政。"),
ap=1,side='guti akkadF',src=['Akkadian Empire|阿卡德帝國','Gutian rule in Mesopotamia|古提人統治兩河流域'],r=[rt('guti',["Gutians","古提人"],'lullubi',(34.2,45.3),'agade')],set={'akkad nippur eshnunna':'guti','uruk':'uruk','lagash':'lagashF','umma ur':'cities','elam':'elam','mari assur nineveh khabur arrapha aleppo':'locals'},
alt=(("The curse on Agade","阿卡德的詛咒"),("A Sumerian poem blames Naram-Sin. Refused a good omen, he tears down Enlil's temple at Nippur, and the god sends the Gutians as punishment. Inscriptions show that Naram-Sin in fact rebuilt the temple.","蘇美詩歌把罪過歸給納拉姆辛：他求不到吉兆，憤而拆毀尼普爾的恩利爾神廟，神便派古提人來懲罰。但從銘文看，納拉姆辛其實是在整修神廟。")),
works=[wk(("The Curse of Agade","《阿卡德的詛咒》"),("Sumerian poet, c. 2100 BC","蘇美詩人，約前 2100 年"),("The invaders are described with open contempt.","詩中毫不掩飾對入侵者的輕蔑。"),'Akkadian Empire',("an unbridled people, with human intelligence but canine instincts and monkeys' features","無拘無束之民，有人的智力，卻有狗的本性與猴子的面貌"))],
unc=["How much the drought mattered is still argued over.","乾旱的影響究竟多大，學界仍有爭論。"])
E('gudea','akkad',-2125,'girsu',("Gudea of Lagash builds a temple","拉格什的古地亞建神廟"),
("While others fight, Gudea trades. Cedar from Lebanon, stone from Oman and gold arrive at Lagash for a great temple to the god Ningirsu. His polished black statues, hands folded in prayer, are among the finest works of Mesopotamia.","別人忙著打仗時，古地亞忙著通商。黎巴嫩的雪松、阿曼的石材與黃金運到拉格什，為寧吉爾蘇神建造大神廟。他那些雙手交握祈禱的黑色石像，是兩河藝術的傑作。"),
ap=1,side='lagashF',who='gudea',src=['Gudea|古地亞'],
works=[wk(("Gudea Cylinders","古地亞圓柱"),("Scribes of Lagash, c. 2125 BC","拉格什書吏，約前 2125 年"),("The longest known Sumerian text: the god shows Gudea the plan of the temple in a dream, and the ruler carries the first brick on his head.","已知最長的蘇美語文獻：神在夢中向古地亞展示神廟藍圖，他親自把第一塊磚頂在頭上。"),'Gudea',("He will carry the destined brick on (his) head.","他將把命定之磚頂在頭上。"))],
unc=["He is dated either just before or during the reign of Ur-Nammu.","他的年代有兩說：略早於烏爾納姆，或與之同時。"])
E('utuhengal','akkad',-2120,'urukC',("Uruk drives out the Gutians","烏魯克驅逐古提人"),
("Utu-hengal of Uruk defeats the Gutian king Tirigan and calls himself king of the four quarters. A few years later his governor at Ur takes over the kingdom.","烏魯克王烏圖赫加爾擊敗古提王提里根，自稱「四方之王」。沒幾年，他派在烏爾的總督便接掌了王國。"),
ap=1,side='uruk guti',who='utuhengal urnammu',src=['Utu-hengal|烏圖赫加爾'],r=[rt('uruk','utuhengal','urukC','nippurC',(32.8,45.2))],set={'akkad nippur umma ur':'uruk','eshnunna':'locals'})
# ---- 3 Ur III ----
E('urnammu','ur3',-2112,'urC',("Ur-Nammu: ziggurat and law","烏爾納姆：神塔與法典"),
("Ur-Nammu makes Ur the capital of a new kingdom and raises the ziggurat that still stands there, its lower stage partly rebuilt. The oldest surviving law code is issued under him or his son. It punishes most injuries with fines in silver rather than an eye for an eye.","烏爾納姆以烏爾為新王國首都，興建大神塔，遺跡至今猶存，下層部分為後世重修。現存最早的法典出自他或他兒子之手，多數傷害罪以罰銀處理，而不是以眼還眼。"),
ap=1,side='ur3',who='urnammu',src=['Ur-Nammu|烏爾納姆','Code of Ur-Nammu|烏爾納姆法典'],set={'akkad nippur umma lagash uruk ur eshnunna':'ur3'},
works=[wk(("Code of Ur-Nammu, prologue","《烏爾納姆法典》序言"),("Ur III scribes, c. 2100 BC","烏爾第三王朝書吏，約前 2100 年"),("The king boasts of standard weights and measures, and of protecting the orphan and the widow from the powerful.","國王自豪地說統一了度量衡，並保護孤兒寡婦不受豪強欺壓。"),'Code of Ur-Nammu',("The orphan was not delivered up to the rich man","孤兒不會被交到富人手中"))])
E('shulgi','ur3',-2080,'nippurC',("Shulgi's state of clerks","舒爾吉的文書國家"),
("In a 48-year reign Shulgi creates a standing army, reforms the calendar, weights and scribal schools, and collects cattle and grain through a central depot. The bureaucracy is so thorough that some 120,000 of its tablets have been found.","舒爾吉在位 48 年，建立常備軍，改革曆法、度量衡與書吏學校，並設中央集散地徵集牛羊穀物。官僚體系極其縝密，出土的泥板估計約 12 萬塊。"),
ap=1,side='ur3 elam',who='shulgi',src=['Shulgi|舒爾吉','Third Dynasty of Ur|烏爾第三王朝'],r=[rt('ur3','shulgi','urC','nippurC',(34,45),'lullubi'),rt('ur3','shulgi','urC','susa')],set={'elam arrapha assur':'ur3'},
works=[wk(("Hymn Shulgi B","《舒爾吉頌歌》B 篇"),("Court poets, in the king's own voice","宮廷詩人代國王自述"),("A king who brags about his schoolwork. Another hymn has him run from Nippur to Ur and back in one day.","這位國王吹噓自己的學業成績。另一首頌歌說他一天之內往返尼普爾與烏爾。"),'Shulgi',("None of the nobles could write on clay as I could.","貴族之中沒有人的泥板字寫得比我好。"))])
E('wall','ur3',-2035,'agade',("A wall against the Amorites","抵擋亞摩利人的長牆"),
("King Shu-Sin builds a wall across the plain to keep out the Amorites (Martu), herding tribes from the Syrian steppe. It does not work for long. Harvests fail, grain prices soar and the outer provinces stop paying.","舒辛王在平原上築長牆，抵擋來自敘利亞草原的游牧部族亞摩利人（馬爾圖）。長牆沒能撐多久，接著是歉收、糧價飛漲，外圍各省不再納貢。"),
ap=1,side='ur3 locals',src=['Third Dynasty of Ur|烏爾第三王朝','Ibbi-Sin|伊比辛'],r=[rt('locals',["Amorite tribes","亞摩利部族"],(34.8,40),(33.8,43),'agade')],set={'elam arrapha assur eshnunna':'locals'})
E('urfall','ur3',-2004,'urC',("The fall of Ur","烏爾陷落"),
("Elam and its highland allies storm Ur and carry King Ibbi-Sin away in chains. His former general Ishbi-Erra already rules from Isin and will later drive the Elamites out. Sumerian slowly dies out as a spoken language but stays in use in temples and schools, much like Latin.","埃蘭與山地盟友攻陷烏爾，把伊比辛王銬上鎖鏈帶走。他的舊將伊什比埃拉早已在伊辛自立，後來趕走埃蘭人。蘇美語逐漸無人使用，但仍在神廟與學校流傳，地位有如後世的拉丁文。"),
ap=1,side='elam ur3',who='ibbisin',src=['Ibbi-Sin|伊比辛','Lament for Ur|烏爾哀歌'],r=[rt('elam',["Elamite army","埃蘭軍"],'susa',(31.4,47.4),'urC')],set={'elam':'elam','uruk ur nippur umma lagash':'isinlarsa','akkad':'locals','eshnunna':'eshF','assur':'assyria'},
works=[wk(("Lament for Sumer and Ur","《蘇美與烏爾哀歌》"),("Sumerian poets, c. 2000 BC","蘇美詩人，約前 2000 年"),("The gods decide that kingship must move on; no city keeps it for ever.","眾神決定王權必須轉移，沒有一座城能永遠擁有它。"),'Ibbi-Sin',("like a swallow that has flown from its house, he should never return to his city","如同飛離巢穴的燕子，他永不能重返自己的城")),
wk(("Lament for Ur","《烏爾哀歌》"),("Sumerian poets, c. 2000 BC","蘇美詩人，約前 2000 年"),("The city's goddess Ningal weeps over the ruins.","烏爾的女神寧加爾為廢墟哭泣。"),'Lament for Ur',("the storm which destroyed cities, the storm which destroyed houses","毀滅城市的風暴，毀滅家園的風暴"))])
E('kanesh','oldbab',-1920,'kanesh',("Assyrian merchants in Anatolia","亞述商人遠赴安納托利亞"),
("Assur is still a small trading city. Its families send donkey caravans a thousand kilometres to Kanesh in Turkey with tin and cloth, and bring back silver and gold. More than 22,000 tablets survive: contracts, debts, and letters between husbands abroad and wives at home.","此時的亞述城還是小小的商業城市。各家族用驢隊把錫與布料運到一千公里外的卡內什（今土耳其境內），換回金銀。出土泥板超過 2 萬 2 千塊，有合約、債務，還有在外經商的丈夫與留守妻子的家書。"),
y2=-1835,ap=1,side='assyria',src=['Kültepe|屈爾特佩（卡內什）','Old Assyrian period|古亞述時期'],r=[rt('assyria',["Merchants of Assur","亞述城商人"],'assurC',(36.7,41),(37.3,38.5),'kanesh')])
E('shamshi','oldbab',-1808,'assurC',("Shamshi-Adad's northern kingdom","沙姆希阿達德的北方王國"),
("Shamshi-Adad, an Amorite, takes Assur, then the Khabur plain and Mari, and sets two sons over the parts. After his death around 1776 BC the kingdom breaks up. Zimri-Lim returns from exile and recovers Mari.","亞摩利人沙姆希阿達德取得亞述城，再占領哈布爾平原與馬里，分派兩個兒子治理。約前 1776 年他死後王國瓦解，流亡在外的齊姆里林回來收復馬里。"),
y2=-1776,ap=1,side='assyria mariF',who='shamshi zimrilim',src=['Shamshi-Adad I|沙姆希阿達德一世','Zimri-Lim|齊姆里林'],r=[rt('assyria','shamshi','assurC','ninevehC',(36.9,41.4),'mariC'),rt('mariF','zimrilim','aleppoC','mariC')],set={'nineveh khabur':'assyria','mari':'mariF','aleppo':'locals','akkad':'babylon'})
E('elamwar','oldbab',-1764,'babylonC',("Babylon and Mari repel Elam","巴比倫與馬里擊退埃蘭"),
("Hammurabi has inherited a middling kingdom. When Elam overruns Eshnunna and invades the plain, he and Zimri-Lim of Mari join forces and throw it back. We can follow the alliance almost day by day, because the envoys' letters were found in the palace at Mari.","漢摩拉比繼承的只是個中等國家。埃蘭攻占埃什努納並侵入平原時，他與馬里王齊姆里林聯手將其擊退。使節的書信在馬里王宮出土，讓我們幾乎能逐日追蹤這場結盟。"),
ap=1,grp='hamm',side='babylon mariF elam',who='hammurabi zimrilim',src=['Zimri-Lim|齊姆里林','Hammurabi|漢摩拉比'],r=[rt('elam',["Elamite army","埃蘭軍"],'susa','eshC',(33.1,44.6)),rt('mariF','zimrilim','mariC','babylonC')])
E('larsa','oldbab',-1763,'larsa',("Hammurabi takes Larsa","漢摩拉比攻下拉爾薩"),
("After a siege of some months Hammurabi captures Larsa and its old king Rim-Sin, who had ruled for about sixty years. The whole south, including Ur, Uruk and Nippur, now belongs to Babylon.","圍城數月後，漢摩拉比攻下拉爾薩，活捉在位約六十年的老王里姆辛。烏爾、烏魯克、尼普爾等南方各城全歸巴比倫。"),
ap=1,grp='hamm',side='babylon isinlarsa',who='hammurabi rimsin zimrilim',src=['Hammurabi|漢摩拉比','Rim-Sîn I|里姆辛一世'],r=[rt('babylon','hammurabi','babylonC','isin','larsa')],set={'nippur umma lagash uruk ur':'babylon'},
works=[wk(("Letter from a Mari envoy","馬里使節書信"),("Mari royal archive, c. 1763 BC","馬里王家檔案，約前 1763 年"),("An eyewitness report to Zimri-Lim of the last morning of the siege.","使節向齊姆里林報告圍城最後一天早上的情形，是目擊紀錄。"),'Hammurabi',("As for Rim-Sin, they brought him out alive.","至於里姆辛，他們把他活著帶了出來。"))])
E('mari','oldbab',-1761,'mariC',("Hammurabi turns on his ally","漢摩拉比翻臉滅盟友"),
("Eshnunna falls first, then Babylonian troops take Mari. Zimri-Lim disappears from the record. Two years later the walls and the palace are torn down and burned, which bakes and preserves the archive inside.","埃什努納先被攻下，接著巴比倫軍進占馬里，齊姆里林從此不見於記載。兩年後城牆與王宮被拆毀焚燒，大火反而把檔案室的泥板燒硬，保存下來。"),
ap=1,grp='hamm',side='babylon mariF',who='hammurabi zimrilim',src=['Mari, Syria|馬里','Zimri-Lim|齊姆里林'],r=[rt('babylon','hammurabi','babylonC','eshC'),rt('babylon','hammurabi','babylonC',(33.6,42.8),'mariC')],set={'mari eshnunna assur nineveh':'babylon'})
E('code','oldbab',-1754,'babylonC',("The laws of Hammurabi","漢摩拉比法典"),
("Near the end of his reign Hammurabi has some 282 rulings carved on a stone pillar over two metres high. They cover wages, rents, loans, marriage, theft and injury. Penalties depend on rank: an eye for an eye between equals, a fine if the victim is poorer or a slave. It is not the first law code but the most complete one from its time.","漢摩拉比晚年把約 282 條判例刻在兩公尺多高的石柱上，內容涵蓋工資、租金、借貸、婚姻、竊盜與傷害。刑罰因身分而異：同等身分的人以眼還眼，受害者若是平民或奴隸則罰銀了事。它不是最早的法典，卻是當時保存最完整的一部。"),
ap=1,side='babylon',who='hammurabi',src=['Code of Hammurabi|漢摩拉比法典','Hammurabi|漢摩拉比'],
works=[wk(("Code of Hammurabi","《漢摩拉比法典》"),("Hammurabi's scribes; tr. L. W. King","漢摩拉比的書吏；L. W. King 英譯"),("The prologue states the purpose; law 196 gives the famous rule. Law 199 sets a money price when the victim is a slave.","序言說明立法目的，第 196 條就是著名的同態復仇；第 199 條則規定受害者是奴隸時以金錢賠償。"),'https://avalon.law.yale.edu/ancient/hamcode.asp',("so that the strong should not harm the weak … If a man put out the eye of another man, his eye shall be put out.","使強者不得傷害弱者……人若毀他人之目，則毀其目。"))],
unc=["Contracts and court records of the time rarely cite it, so it may have been more a royal statement than a working statute.","當時的合約與判決很少引用它，因此它可能更像國王的宣示，而非實際施行的法條。"])
E('eanasir','oldbab',-1750,'urC',("A complaint about bad copper","史上最有名的客訴"),
("At Ur a merchant named Nanni sends a clay letter to the copper dealer Ea-nasir: the ingots were poor, his messengers were treated rudely, and he wants his money back. The house where it was found held other complaints too. It is often called the oldest customer complaint in the world.","烏爾商人南尼寫泥板信給銅商埃亞納西爾：銅錠品質低劣、派去的人受到無禮對待，要求退款。發現這封信的屋子裡還有其他抱怨信。它常被稱為世界上最古老的客訴。"),
ap=1,side='babylon',who='eanasir',src=['Complaint tablet to Ea-nāṣir|致埃亞納西爾的投訴泥板'])
E('samsu','oldbab',-1740,'nippurC',("The south breaks away","南方脫離"),
("Hammurabi's son Samsu-iluna faces revolts in every direction. He wins battles, but in the aftermath Ur, Uruk and then Nippur are abandoned for generations, and a separate 'Sealand' dynasty grows up in the southern marshes.","漢摩拉比之子薩姆蘇伊盧納四面受敵。他打贏了仗，但烏爾、烏魯克與後來的尼普爾相繼荒廢數代之久，南方沼澤興起了獨立的「海國」王朝。"),
ap=1,side='babylon isinlarsa',who='samsuiluna',src=['Samsu-iluna|薩姆蘇伊盧納'],r=[rt('babylon','samsuiluna','babylonC','nippurC','urukC','urC')],set={'ur lagash uruk umma':'locals','assur nineveh':'assyria','eshnunna':'locals','khabur':'locals'})
# ---- 4 middle ----
E('sack1595','late',-1595,'babylonC',("The Hittites sack Babylon","西臺人洗劫巴比倫"),
("King Mursili I marches some 2,000 km from central Turkey, takes Aleppo and then plunders Babylon, ending Hammurabi's dynasty. He goes straight home and is murdered. The Kassites, a people from the east, step into the gap.","穆爾西里一世從今日土耳其中部長征約兩千公里，先取阿勒坡，再洗劫巴比倫，漢摩拉比的王朝就此告終。他隨即班師，回國後遭到謀殺。來自東方的加喜特人趁虛而入。"),
ap=1,side='hittite babylon',who='mursili',src=['Mursili I|穆爾西里一世','Babylonia|巴比倫尼亞'],r=[rt('hittite','mursili','hattusa',(37.5,36.8),'aleppoC','mariC','babylonC')],set={'hatti tabal':'hittite','akkad nippur':'kassite','mari':'locals'},
unc=["This is the anchor of all earlier dates, and it is disputed: 1651, 1595, 1531 and 1499 BC have all been proposed. This atlas uses 1595.","這是推算更早年代的關鍵點，學界意見不一，有前 1651、1595、1531、1499 年等說。本圖採 1595。"])
E('mitanni','late',-1450,'khabur',("Mitanni and Kassite Babylon","米坦尼與加喜特巴比倫"),
("In the north the Hurrian kingdom of Mitanni, famous for horses and chariots, dominates Syria and Assyria. In the south Kassite kings rule Babylonia for some 350 to 440 years, depending on when one starts counting, the longest known dynasty there, and reunite it with the Sealand.","北方的胡里安人王國米坦尼以馬匹與戰車聞名，稱霸敘利亞與亞述。南方則由加喜特王朝統治巴比倫尼亞，依起算點不同約 350 到 440 年，是當地已知最長的王朝，並收復海國，重新統一南方。"),
ap=1,side='mitanni kassite',src=['Mitanni|米坦尼','Kassites|加喜特人','Kassite dynasty|加喜特王朝'],set={'khabur harran aleppo assur nineveh arrapha':'mitanni','akkad nippur umma lagash uruk ur eshnunna':'kassite','damascus phoenicia israel judah':'egypt'})
E('amarna','late',-1350,'amarna',("The kings write to each other","列強通信"),
("Babylon, Egypt, Mitanni, Hatti and Assyria treat one another as 'brothers', exchanging letters in Babylonian cuneiform, gold, horses and brides. Burna-Buriash II of Babylon complains to the pharaoh about underweight gold, robbed merchants and a delayed messenger.","巴比倫、埃及、米坦尼、西臺與亞述互稱「兄弟」，以巴比倫楔形文字通信，交換黃金、馬匹與新娘。巴比倫王布爾那布里亞什二世寫信向法老抱怨：黃金份量不足、商人被搶、使者遭扣留。"),
ap=1,side='kassite egypt assyria',who='burna ashuruballit',src=['Amarna letters|阿瑪納書信','Burna-Buriash II|布爾那布里亞什二世'],r=[rt('kassite',["Babylonian envoys","巴比倫使者"],'babylonC','mariC','damascusC','memphis','amarna')],
works=[wk(("Amarna letters","阿瑪納書信"),("Burna-Buriash II to the pharaoh","布爾那布里亞什二世致法老"),("The tone is brotherly and the subject is usually gold.","語氣是兄弟，話題通常是黃金。"),'Burna-Buriash II',("You have detained my messenger for two years!","你扣留我的使者已經兩年了！"))])
E('ashuruballit','late',-1330,'assurC',("Assyria becomes a great power","亞述躋身強國"),
("Ashur-uballit I throws off Mitanni, takes the rich corn-land around Nineveh and marries his daughter to the king of Babylon. When their son is murdered in a coup, he marches south and installs a new Babylonian king.","亞述烏巴利特一世擺脫米坦尼，占領尼尼微一帶的產糧平原，並把女兒嫁給巴比倫王。外孫在政變中被殺後，他揮軍南下，另立巴比倫新王。"),
ap=1,side='assyria mitanni kassite',who='ashuruballit burna',src=['Ashur-uballit I|亞述烏巴利特一世'],r=[rt('assyria','ashuruballit','assurC','ninevehC'),rt('assyria','ashuruballit','assurC','babylonC')],set={'assur nineveh arrapha':'assyria','harran aleppo':'hittite'})
E('tukulti','late',-1225,'babylonC',("Assyria captures Babylon","亞述首度攻占巴比倫"),
("Tukulti-Ninurta I beats the Hittites at Nihriya, then defeats the Kassite king Kashtiliash IV, plunders Babylon and carries the statue of its god Marduk to Assyria. Many later Assyrians thought this sacrilege. His own sons besiege and kill him in his new capital.","圖庫爾蒂尼努爾塔一世先在尼赫里亞擊敗西臺，再打敗加喜特王卡什提利亞什四世，洗劫巴比倫，把主神馬爾杜克的神像搬回亞述。許多亞述人視之為褻瀆。最後他被親生兒子圍困在新都殺死。"),
ap=1,side='assyria kassite hittite',who='tukulti',src=['Tukulti-Ninurta I|圖庫爾蒂尼努爾塔一世','Battle of Nihriya|尼赫里亞之戰'],r=[rt('assyria','tukulti','assurC','nihriya'),rt('assyria','tukulti','assurC','babylonC')],set={'khabur':'assyria','utigris':'assyria'},
works=[wk(("Inscription of Tukulti-Ninurta I","圖庫爾蒂尼努爾塔一世銘文"),("Assyrian royal scribes","亞述王室書吏"),("The victor describes how he treated the captive king of Babylon. A long epic poem also celebrates the war.","勝利者描述如何對待被俘的巴比倫王。另有長篇史詩歌頌這場戰爭。"),'Tukulti-Ninurta I',("trod with my feet upon his lordly neck as though it were a footstool","以腳踏其尊貴之頸，如踏腳凳"))],
unc=["The date falls within about ten years of 1225 BC.","年代在前 1225 年前後約十年間。"])
E('collapse','late',-1180,'hattusa',("The Bronze Age world falls apart","青銅時代世界崩解"),
("Within a few decades the Hittite capital is abandoned, Syrian ports such as Ugarit burn, and Egypt loses its empire. Mesopotamia is hit less hard, but long-distance trade shrinks and Aramean herders press in from the desert.","短短數十年內，西臺首都遭棄，烏加里特等敘利亞港口付之一炬，埃及失去海外領地。兩河流域受創較輕，但遠程貿易萎縮，沙漠邊緣的亞蘭游牧部族步步進逼。"),
ap=1,side='hittite egypt',src=['Late Bronze Age collapse|青銅時代晚期崩潰'],set={'hatti tabal harran aleppo damascus phoenicia israel judah':'locals'},
works=[wk(("Iliad","《伊利亞德》"),("Homer, c. 8th c. BC","荷馬，約前 8 世紀"),("Greek memory put the Trojan War in just this period. See the Trojan War story in this atlas.","希臘人記憶中的特洛伊戰爭正落在這段時期，可參看本站的特洛伊故事。"),'Trojan War')],
unc=["Drought, invasion, earthquakes and broken trade have all been blamed; most scholars now combine several causes.","乾旱、入侵、地震、貿易中斷都有人主張，現在多數學者認為是多重因素。"])
E('shutruk','late',-1158,'dilbatS',("Elam carries off Babylonia's treasures","埃蘭搬空巴比倫的寶物"),
("Shutruk-Nahhunte of Elam raids the plain and takes home the stele of Naram-Sin and, in all likelihood, the law pillar of Hammurabi. French archaeologists found both at Susa about 1900, which is why they are in Paris. Within a few years the Kassite dynasty ends.","埃蘭王舒特魯克納洪特侵入平原，帶走納拉姆辛石碑，漢摩拉比法典石柱很可能也在其中。約 1900 年法國考古隊在蘇薩掘出這兩件文物，所以它們如今在巴黎。沒過幾年，加喜特王朝滅亡。"),
ap=1,side='elam kassite',who='shutruk',src=['Shutruk-Nakhunte|舒特魯克納洪特','Victory Stele of Naram-Sin|納拉姆辛勝利石碑'],r=[rt('elam','shutruk','susa','eshC','dilbatS','babylonC')],set={'eshnunna':'elam','akkad nippur umma lagash uruk ur':'babylon'},
works=[wk(("Inscription added to Naram-Sin's stele","加刻在納拉姆辛石碑上的銘文"),("Shutruk-Nahhunte","舒特魯克納洪特"),("He wrote his own name next to a text already a thousand years old.","他把自己的名字刻在一段已有千年歷史的文字旁邊。"),'Victory Stele of Naram-Sin',("I took the stele of Naram-Sin and carried it off, bringing it to the land of Elam.","我取走納拉姆辛的石碑，把它帶回埃蘭之地。"))])
E('nebuch1','late',-1110,'susa',("Marduk comes home","馬爾杜克神像歸來"),
("Nebuchadnezzar I of Babylon attacks Elam in the burning heat of summer, routs its army and brings back the stolen statue of Marduk. Around this time Marduk becomes king of the gods, and the creation epic Enuma Elish is often dated to his reign.","巴比倫王尼布甲尼撒一世趁盛夏酷暑突襲埃蘭，大破其軍，迎回被奪走的馬爾杜克神像。馬爾杜克約在此時成為眾神之王，創世史詩《埃努瑪埃利什》常被認為成書於他在位時。"),
ap=1,side='babylon elam',who='nebuch1',src=['Nebuchadnezzar I|尼布甲尼撒一世'],r=[rt('babylon','nebuch1','babylonC',(33.1,46.2),'susa')],set={'eshnunna':'babylon'},
works=[wk(("Kudurru of Shitti-Marduk","什提馬爾杜克界石"),("Babylonian scribes, c. 1110 BC","巴比倫書吏，約前 1110 年"),("A grant to the chariot commander who saved the day describes the summer march.","賞賜立功戰車指揮官的石碑，描述了盛夏行軍的苦況。"),'Nebuchadnezzar I',("the axes (held in the hand) burned like fire","手中之斧灼熱如火")),
wk(("Enuma Elish","《埃努瑪埃利什》"),("Babylonian priests","巴比倫祭司"),("Marduk slays the sea-goddess Tiamat, splits her body into heaven and earth, and founds Babylon.","馬爾杜克殺死海之女神提阿瑪特，把她的身體劈成天與地，並建立巴比倫。"),'Enūma Eliš')])
E('tp1','late',-1100,'beirut',("Tiglath-Pileser I reaches the Mediterranean","提格拉特帕拉沙爾一世抵達地中海"),
("The Assyrian king crosses the Euphrates again and again, 28 times by his count, chasing Arameans. He reaches the sea, takes tribute from Phoenician ports and goes out in a boat to hunt a sea creature. After him the Arameans overrun much of the north for more than a century.","這位亞述王為追擊亞蘭人，自稱渡過幼發拉底河 28 次。他抵達地中海，向腓尼基港口收取貢品，還乘船出海獵捕海獸。他死後，亞蘭人占據北方大片土地一百多年。"),
ap=1,side='assyria aram',who='tp1',src=['Tiglath-Pileser I|提格拉特帕拉沙爾一世','tp1insc'],r=[rt('assyria','tp1','assurC',(36.7,41),(36.8,38.0),'beirut')],set={'harran aleppo khabur mari damascus utigris':'aram','urartu':'urartuF','israel':'israelF','judah':'judahF'},
unc=["The kingdoms of Israel, Judah and Urartu shown here actually form later, between about 1000 and 850 BC.","圖上此時標出的以色列、猶大與烏拉爾圖，實際上要到約前 1000–850 年間才成形。"])
# ---- 5 Assyria ----
E('nimrud','assyr',-879,'nimrud',("Ashurnasirpal's feast for 69,574 guests","亞述納西爾帕宴請 69,574 人"),
("Assyria recovers its old lands. Ashurnasirpal II builds a palace at Nimrud, guarded by winged bulls, and opens it with a ten-day banquet. His inscriptions list flayed rebels and burned towns just as proudly. Terror was meant to be read about.","亞述逐步收復故土。亞述納西爾帕二世在尼姆魯德興建有翼公牛守衛的王宮，落成時大宴十天。他的銘文同樣自豪地列出剝皮的叛徒與焚毀的城鎮，恐怖本來就是要讓人讀到的。"),
ap=1,side='assyria aram',who='ashurnasirpal',src=['Ashurnasirpal II|亞述納西爾帕二世','Nimrud|尼姆魯德'],r=[rt('assyria','ashurnasirpal','nimrud',(37,41),(36.8,38.2),'beirut')],set={'khabur harran mari utigris':'assyria'},
works=[wk(("Banquet Stele","宴會石碑"),("Ashurnasirpal II, c. 879 BC","亞述納西爾帕二世，約前 879 年"),("The guest list is counted to the last person.","賓客人數精確到個位數。"),'Nimrud',("for ten days, I provided them with food, I provided them with drink","十天之中，我供他們食物，供他們飲料"))])
E('qarqar','assyr',-853,'qarqar',("Qarqar: a coalition stops Assyria","卡爾卡爾之戰：聯軍擋住亞述"),
("Shalmaneser III meets a coalition led by Hadadezer of Damascus, with Ahab of Israel and a thousand camels under Gindibu, the first Arab named in history. The Assyrian king claims a crushing victory, yet he does not advance and has to fight the same allies again for years.","撒縵以色三世遭遇大馬士革王哈達德澤率領的聯軍，其中有以色列王亞哈，還有金迪布帶來的一千頭駱駝，這是史上第一位留名的阿拉伯人。亞述王自稱大勝，卻沒有繼續前進，往後數年還得跟同一批對手再戰。"),
side='assyria aram israelF',who='shalmaneser3 hadadezer ahab',src=['Battle of Qarqar|卡爾卡爾之戰','Kurkh Monoliths|庫爾赫石碑','Shalmaneser III|撒縵以色三世'],r=[rt('assyria','shalmaneser3','ninevehC',(36.85,39),'aleppoC','qarqar'),rt('aram','hadadezer','damascusC','qarqar'),rt('israelF','ahab','samaria','damascusC','qarqar')],
works=[wk(("Kurkh Monolith","庫爾赫石碑"),("Shalmaneser III's scribes, c. 852 BC","撒縵以色三世的書吏，約前 852 年"),("Lists each ally's troops, including 2,000 chariots for Ahab, a number many scholars think is a mistake. The Bible never mentions the battle.","逐一列出各國兵力，亞哈竟有 2,000 輛戰車，許多學者認為是筆誤。聖經完全沒有提到這場仗。"),'Kurkh Monoliths')])
E('jehu','assyr',-841,'damascusC',("Jehu of Israel bows to Assyria","以色列王耶戶向亞述稱臣"),
("Shalmaneser returns after the coalition has broken up and collects tribute from Tyre, Sidon and Israel. The Black Obelisk from Nimrud shows a figure labelled as Jehu face down before him. It is thought to be the earliest surviving picture of a figure from the Bible.","聯盟瓦解後，撒縵以色捲土重來，向泰爾、西頓與以色列收取貢品。尼姆魯德出土的黑色方尖碑上，標名為耶戶的人物伏地叩拜。一般認為這是現存最早的聖經人物圖像。"),
side='assyria israelF aram',who='shalmaneser3',src=['Black Obelisk of Shalmaneser III|撒縵以色三世黑色方尖碑'],r=[rt('assyria','shalmaneser3','nimrud',(36.8,38.2),'damascusC',(32.9,35.1))],
unc=["A few scholars read the name as another king, Jehoram, and the kneeling man may be Jehu's envoy.","少數學者認為碑上名字是另一位國王約蘭，跪拜者也可能只是耶戶的使者。"])
E('sammuramat','assyr',-805,'kummuh',("Queen Shammuramat goes to war","薩穆拉瑪特王后出征"),
("After her husband's death Shammuramat stays at the centre of power beside her son Adad-nirari III. A boundary stone in Turkey says that she crossed the Euphrates with the army. No other Assyrian queen is known to have done so.","丈夫死後，薩穆拉瑪特仍與兒子阿達德尼拉里三世共掌大權。土耳其出土的界碑記載她隨軍渡過幼發拉底河，其他亞述王后都沒有這樣的紀錄。"),
ap=1,side='assyria',who='sammuramat',src=['Shammuramat|薩穆拉瑪特'],r=[rt('assyria','sammuramat','nimrud',(36.9,40),'kummuh')],
alt=(("Semiramis, builder of Babylon","建造巴比倫的塞米拉米斯"),("Greek writers turned her into Semiramis: a goddess's daughter raised by doves, who seized the throne, founded Babylon, invaded India and flew away as a dove.","希臘作家把她變成塞米拉米斯：女神之女，由鴿子養大，奪得王位、建立巴比倫、遠征印度，最後化為鴿子飛走。")),
works=[wk(("Library of History, book 2","《歷史叢書》卷二"),("Diodorus Siculus, 1st c. BC, following Ctesias","狄奧多羅斯，前 1 世紀，依據克特西亞斯"),("The fullest version of the Semiramis legend. Very little of it matches Assyrian records.","塞米拉米斯傳說最完整的版本，與亞述史料幾乎對不上。"),'Shammuramat')])
E('eclipse','assyr',-763,'assurC',("The eclipse that fixes the calendar","為古代年表定錨的日食"),
("Assyrian scribes named each year after an official. Beside the year of Bur-Sagale they noted a revolt at Assur and an eclipse of the sun. Astronomers date it to 15 June 763 BC, and most secure dates in this atlas before 600 BC hang on that one line.","亞述書吏以官員的名字紀年。在「布爾薩加雷」那一年旁邊，他們註記亞述城叛亂與日食。天文學家推算那是前 763 年 6 月 15 日，前 600 年以前的可靠年代大多仰賴這一行字。"),
m=6,dd=15,side='assyria',src=['Assyrian eclipse|亞述日食'],
works=[wk(("Assyrian Eponym List","《亞述名年官表》"),("Assyrian scribes","亞述書吏"),("The entry is two short sentences long.","這條紀錄只有短短兩句。"),'Assyrian eclipse',("Revolt in the city of Assur. In the month Simanu an eclipse of the sun took place.","亞述城叛亂。西馬努月，發生日食。"))])
E('tp3','assyr',-745,'nimrud',("Tiglath-Pileser III remakes the empire","提格拉特帕拉沙爾三世重塑帝國"),
("A usurper, or perhaps a prince, takes the throne in a time of revolt and plague. He builds a standing army, turns vassal kingdoms into provinces with Assyrian governors, sets up a royal post, and moves whole populations to break resistance. In 743 he defeats Urartu, Assyria's northern rival.","在叛亂與瘟疫之中，一位來歷不明、或許是王子的人登上王位。他建立常備軍，把屬國改為亞述總督治理的行省，設置王家驛站，並大規模遷徙人口以瓦解反抗。前 743 年他擊敗北方勁敵烏拉爾圖。"),
side='assyria urartuF',who='tp3',src=['Tiglath-Pileser III|提格拉特帕拉沙爾三世'],r=[rt('assyria','tp3','nimrud',(37,39.5),(37.4,38))])
E('damascus732','assyr',-732,'damascusC',("Arpad and Damascus fall","阿爾帕德與大馬士革陷落"),
("After a siege of about three years Arpad falls in 740; Damascus follows in 732. Syria becomes a set of provinces and Israel loses Galilee. In 729 Tiglath-Pileser takes the throne of Babylon as well.","阿爾帕德被圍約三年，於前 740 年陷落；前 732 年大馬士革也失守。敘利亞被劃為行省，以色列失去加利利。前 729 年他又兼任巴比倫王。"),
y2=-729,side='assyria aram israelF',who='tp3',src=['Tiglath-Pileser III|提格拉特帕拉沙爾三世'],r=[rt('assyria','tp3','nimrud',(36.85,38.5),'arpad','damascusC'),rt('assyria','tp3','nimrud','babylonC')],set={'aleppo damascus phoenicia':'assyria','akkad nippur umma lagash uruk ur eshnunna':'assyria'},
works=[bib("2 Kings 15–16","《列王紀下》第 15–16 章",'2+Kings+15-16',("The Bible calls him Pul and records Israel's huge tribute.","聖經稱他為「普勒」，記下以色列進貢的鉅額銀兩。"),("Menahem gave Pul a thousand talents of silver","米拿現給他一千他連得銀子"))])
E('samaria','assyr',-722,'samaria',("The end of the kingdom of Israel","以色列王國滅亡"),
("Samaria falls after a siege begun by Shalmaneser V; his successor Sargon II claims the credit and says he deported 27,280 people. Settlers from elsewhere are brought in. The deported families melt into the empire, and later legend calls them the Ten Lost Tribes.","撒縵以色五世開始圍攻撒馬利亞，城破後繼任的薩爾貢二世把功勞歸於自己，自稱遷走 27,280 人，並從別處移民填補。被遷走的家族融入帝國各地，後世傳說稱之為「失落的十支派」。"),
ap=1,side='assyria israelF',who='sargon2',src=['Sargon II|薩爾貢二世'],r=[rt('assyria',["Shalmaneser V, then Sargon II","撒縵以色五世，後為薩爾貢二世"],'ninevehC',(36.85,38.5),'damascusC','samaria')],set={'israel':'assyria','akkad nippur umma lagash uruk ur':'babylon'},
works=[bib("2 Kings 17:6","《列王紀下》17:6",'2+Kings+17',("The Bible explains the defeat as punishment for worshipping other gods.","聖經把亡國解釋為敬拜別神的懲罰。"),("the king of Assyria took Samaria, and carried Israel away into Assyria","亞述王攻取撒馬利亞，將以色列人擄到亞述"))],
unc=["The city may have been taken twice, in 722 and again in 720 BC. In the same years the Chaldean Merodach-Baladan won back Babylon.","該城可能被攻下兩次，分別在前 722 與 720 年。同一時期，迦勒底人米羅達巴拉但奪回巴比倫。"])
E('urartu714','assyr',-714,'musasir',("Sargon's eighth campaign","薩爾貢二世第八次遠征"),
("Sargon II leads his tired army through the Zagros and charges King Rusa of Urartu with only his bodyguard. On the way home he loots the mountain shrine of Musasir. A letter to the god Assur tells the story in unusual detail.","薩爾貢二世率疲憊之師穿越札格羅斯山，只帶貼身衛隊就衝向烏拉爾圖王魯薩。回程途中他洗劫山中聖地穆薩西爾。一封寫給亞述神的長信，極為詳細地記下了全程。"),
side='assyria urartuF',who='sargon2',src=['Sargon II|薩爾貢二世','Urartu–Assyria War|烏拉爾圖與亞述戰爭'],r=[rt('assyria','sargon2','nimrud',(35.4,45.6),(36.4,46.6),(37.4,45.3),'musasir','nimrud')],set={'tabal zagros':'assyria'})
E('sargondeath','assyr',-705,'tabalB',("Sargon II dies in battle","薩爾貢二世陣亡"),
("In 710 he retakes Babylon, and in 706 he moves into Dur-Sharrukin, a brand-new capital. A year later he is killed fighting in Anatolia and his body is never recovered. His son Sennacherib abandons the new city and moves to Nineveh.","前 710 年他收復巴比倫，前 706 年遷入全新的都城杜爾舍魯金。隔年他在安納托利亞戰死，屍體始終沒有找回。兒子辛那赫里布放棄新都，改以尼尼微為京城。"),
side='assyria',who='sargon2 sennacherib merodach',src=['Sargon II|薩爾貢二世','Dur-Sharrukin|杜爾舍魯金'],r=[rt('assyria','sargon2','khorsabad',(37,40),'tabalB')],set={'akkad nippur umma lagash uruk ur':'assyria','tabal':'locals'})
E('lachish','assyr',-701,'lachish',("Sennacherib storms Lachish","辛那赫里布攻破拉吉"),
("Hezekiah of Judah stops paying tribute, hoping for Egyptian help. Sennacherib takes town after town. At Lachish his men build a siege ramp, which is still there, and he covers a palace room in Nineveh with carvings of the assault and the captives.","猶大王希西家寄望埃及支援，停止納貢。辛那赫里布接連攻下各城。他在拉吉堆築攻城坡道，遺跡至今可見，並在尼尼微王宮用整個房間的浮雕刻劃攻城與押走戰俘的場面。"),
grp='judah701',side='assyria judahF',who='sennacherib hezekiah',src=['Siege of Lachish|拉吉圍城','Sennacherib|辛那赫里布'],r=[rt('assyria','sennacherib','ninevehC',(36.85,38.5),(34.5,36.1),'tyre','lachish')])
E('jeru701','assyr',-701,'jerusalem',("Jerusalem survives","耶路撒冷逃過一劫"),
("Sennacherib blockades Jerusalem but does not take it. Hezekiah stays on his throne and sends a heavy tribute to Nineveh. Both the Assyrian prism and the Bible mention 30 talents of gold. Why the army left is unknown; disease, trouble elsewhere, or simply a deal are all possible.","辛那赫里布封鎖耶路撒冷，卻沒有攻下。希西家保住王位，向尼尼微送上大筆貢品，亞述稜柱與聖經都記為黃金 30 他連得。亞述軍為何撤走不得而知，可能是疫病、別處有事，或單純談妥了條件。"),
grp='judah701',side='assyria judahF',who='sennacherib hezekiah',src=['Assyrian siege of Jerusalem|亞述圍攻耶路撒冷','Sennacherib|辛那赫里布'],r=[rt('assyria',["Assyrian envoys and troops","亞述使者與軍隊"],'lachish','jerusalem')],
alt=(("The angel in the night","夜裡的天使"),("In the Bible an angel strikes down 185,000 Assyrians in one night. Herodotus heard an Egyptian version in which field mice ate the invaders' bowstrings.","聖經說，天使一夜擊殺 18 萬 5 千名亞述人。希羅多德聽到的埃及版本則是田鼠咬斷了入侵者的弓弦。")),
works=[wk(("Sennacherib's prism","辛那赫里布稜柱"),("Assyrian royal annals, c. 690 BC","亞述王室年代記，約前 690 年"),("He does not claim to have captured the city.","他並沒有聲稱攻下這座城。"),"Sennacherib's Annals",("like a caged bird I shut up in Jerusalem his royal city","我把他像籠中之鳥關在王城耶路撒冷")),
bib("2 Kings 19:35","《列王紀下》19:35",'2+Kings+19',("Credits a miracle.","歸因於神蹟。"),("the angel of the LORD went out, and smote in the camp of the Assyrians","耶和華的使者出去，在亞述營中擊殺")),
wk(("The Destruction of Sennacherib","《西拿基立的覆滅》"),("Lord Byron, 1815","拜倫，1815 年"),("The most quoted English poem on the subject.","英語世界描寫此事最有名的詩。"),'The Destruction of Sennacherib',("The Assyrian came down like the wolf on the fold","亞述人來襲，如狼撲羊群"))])
E('babylon689','assyr',-689,'babylonC',("Sennacherib destroys Babylon","辛那赫里布毀滅巴比倫"),
("Babylonians hand his eldest son over to the Elamites. After an indecisive battle at Halule in 691, Sennacherib besieges Babylon for over a year, plunders it and says he turned canals over the ruins. Even Assyrians are shocked: Babylon is a holy city.","巴比倫人把他的長子交給埃蘭人。前 691 年哈魯勒一戰未分勝負，之後辛那赫里布圍攻巴比倫一年多，城破後大肆劫掠，自稱引水淹沒廢墟。連亞述人都感到震驚，因為巴比倫是聖城。"),
side='assyria babylon elam',who='sennacherib',src=['Sennacherib|辛那赫里布','Battle of Halule|哈魯勒之戰','Siege of Babylon|巴比倫圍城'],r=[rt('assyria','sennacherib','ninevehC','halule','babylonC'),rt('elam',["Elamite allies","埃蘭盟軍"],'susa',(33.2,46),'halule')])
E('murder681','assyr',-681,'ninevehC',("Murder in Nineveh","尼尼微弒君案"),
("Sennacherib is killed by his son Arda-Mulissu, passed over as heir. The chosen heir Esarhaddon wins a six-week civil war and starts to rebuild Babylon, blaming its fall on the anger of its own god.","辛那赫里布被失去繼承權的兒子阿爾達穆利蘇殺害。指定繼承人以撒哈頓打贏六週內戰，並開始重建巴比倫，把毀城歸咎於該城主神發怒。"),
side='assyria',who='sennacherib esarhaddon',src=['Sennacherib|辛那赫里布','Esarhaddon|以撒哈頓'],
works=[bib("2 Kings 19:37","《列王紀下》19:37",'2+Kings+19',("Names two sons as the killers. A Babylonian letter found much later confirms Arda-Mulissu's guilt.","點名兩個兒子下手。後來出土的書信也指向阿爾達穆利蘇。"),("Adrammelech and Sharezer his sons smote him with the sword","他兒子亞得米勒和沙利色用刀殺了他"))])
E('egypt671','assyr',-671,'memphis',("Esarhaddon conquers Egypt","以撒哈頓征服埃及"),
("With camels supplied by Arab allies the army crosses the Sinai desert, beats the Kushite pharaoh Taharqa and takes Memphis. Assyria is now the largest empire the world has yet seen. Taharqa escapes south and is soon back.","亞述軍靠阿拉伯盟友提供的駱駝穿越西奈沙漠，擊敗庫施法老塔哈爾卡，攻下孟斐斯。亞述成為當時世界史上最大的帝國。塔哈爾卡逃往南方，不久又捲土重來。"),
side='assyria egypt',who='esarhaddon taharqa',src=['Esarhaddon|以撒哈頓','Assyrian conquest of Egypt|亞述征服埃及'],r=[rt('assyria','esarhaddon','ninevehC',(36.85,38.5),'tyre',(31.3,34.2),'memphis')],set={'lowegypt':'assyria'},
works=[wk(("Victory stele of Esarhaddon","以撒哈頓勝利石碑"),("Assyrian royal scribes, 671 BC","亞述王室書吏，前 671 年"),("The king describes the fall of Memphis.","國王描述孟斐斯的陷落。"),'Esarhaddon',("Memphis, his royal city, in half a day, with mines, tunnels, assaults, I besieged, I captured","孟斐斯，他的王城，半日之內，我以坑道、地道、猛攻圍之、取之"))])
E('thebes663','assyr',-663,'thebes',("The sack of Thebes","洗劫底比斯"),
("Ashurbanipal's army drives out the Kushites and marches 600 km up the Nile to Thebes, carrying off two great obelisks. Egypt is soon left to a loyal prince, Psamtik, who quietly becomes independent.","亞述巴尼拔的軍隊趕走庫施人，沿尼羅河上溯六百公里直抵底比斯，搬走兩座大方尖碑。埃及隨後交給親亞述的王公普薩美提克治理，他後來悄悄獨立。"),
ap=1,side='assyria egypt',who='ashurbanipal',src=['Sack of Thebes|底比斯之劫'],r=[rt('assyria','ashurbanipal','tyre','memphis',(27.5,30.9),'thebes')],set={'upegypt':'assyria'},
works=[bib("Nahum 3:8","《那鴻書》3:8",'Nahum+3',("The prophet warns Nineveh that it is no safer than Thebes ('No') was.","先知警告尼尼微：你並不比底比斯（經文稱「挪亞們」）更安全。"),("Art thou better than populous No, that was situate among the rivers","你豈比挪亞們強呢？挪亞們坐落在眾河之間"))],
unc=["Excavation at Thebes shows little sign of destruction, so the Assyrian text may exaggerate.","底比斯的考古幾乎看不到破壞痕跡，亞述文獻可能誇大。"])
E('library','assyr',-660,'ninevehC',("Ashurbanipal's library","亞述巴尼拔圖書館"),
("Ashurbanipal, who boasts that he can read, sends agents to copy or confiscate tablets from all over Babylonia. More than 30,000 pieces survive, including the best copy of Gilgamesh. When Nineveh burned, the clay did not.","自豪能讀書識字的亞述巴尼拔，派人到巴比倫尼亞各地抄寫或徵收泥板。留存至今的有三萬多片，包括《吉爾伽美什史詩》最好的抄本。尼尼微被焚時，泥板沒有燒掉。"),
ap=1,side='assyria',who='ashurbanipal',src=['Library of Ashurbanipal|亞述巴尼拔圖書館','Epic of Gilgamesh|吉爾伽美什史詩'],
works=[wk(("The Outline of History","《世界史綱》"),("H. G. Wells, 1920","威爾斯，1920 年"),("Wells ranked the library above every other source of its kind.","威爾斯對這座圖書館推崇備至。"),'Library of Ashurbanipal',("the most precious source of historical material in the world","世界上最珍貴的史料來源"))])
E('ulai','assyr',-653,'ulai',("The battle of the Ulai River","烏萊河之戰"),
("King Teumman of Elam attacks Babylonia and is beaten and beheaded beside the Ulai. Reliefs in Nineveh follow his head all the way to the Assyrian garden, where it hangs in a tree while Ashurbanipal dines with his queen.","埃蘭王特烏曼進犯巴比倫尼亞，在烏萊河畔戰敗被斬首。尼尼微浮雕一路刻劃他的頭顱被送回亞述，掛在花園樹上，亞述巴尼拔則與王后在旁飲宴。"),
ap=1,side='assyria elam',who='ashurbanipal',src=['Battle of Ulai|烏萊河之戰','Ashurbanipal|亞述巴尼拔'],r=[rt('assyria','ashurbanipal','ninevehC',(33.2,46),'ulai')],set={'lowegypt upegypt':'egypt'},
works=[wk(("Annals of Ashurbanipal","《亞述巴尼拔年代記》"),("Assyrian royal scribes","亞述王室書吏"),("The king's own words on the battle.","國王自述此戰。"),'Ashurbanipal',("Like the onset of a terrible hurricane I overwhelmed Elam in its entirety.","我如可怕颶風來襲，席捲整個埃蘭。"))])
E('brothers','assyr',-648,'babylonC',("Brother against brother","兄弟鬩牆"),
("Shamash-shum-ukin, king of Babylon, rebels against his younger brother in 652 with help from Elamites, Arabs and Chaldeans. After two years of siege and famine Babylon falls in 648 and he dies, perhaps in the burning palace.","巴比倫王沙馬什舒姆烏金於前 652 年聯合埃蘭人、阿拉伯人與迦勒底人，起兵反抗弟弟亞述巴尼拔。巴比倫被圍兩年，城中饑荒，前 648 年陷落，他本人也死了，據說葬身王宮火海。"),
side='assyria babylon',who='ashurbanipal shamash',src=['Šamaš-šuma-ukin|沙馬什舒姆烏金','Ashurbanipal|亞述巴尼拔'],r=[rt('assyria','ashurbanipal','ninevehC','babylonC')])
E('susa647','assyr',-647,'susa',("Susa destroyed","蘇薩毀滅"),
("Ashurbanipal punishes Elam for helping his brother. Susa is looted, its temples levelled and the royal tombs opened. Elam never recovers, and in the empty highlands to the east the Persians begin to grow.","亞述巴尼拔報復曾支援兄長的埃蘭。蘇薩遭到洗劫，神廟夷平，王陵被掘。埃蘭從此一蹶不振，東邊空虛的高地上，波斯人開始壯大。"),
ap=1,side='assyria elam',who='ashurbanipal',src=['Assyrian conquest of Persia|亞述征伐埃蘭','Ashurbanipal|亞述巴尼拔'],r=[rt('assyria','ashurbanipal','ninevehC',(33.2,46),'susa')],set={'elam':'assyria','anshan':'locals','media':'medes'})
# ---- 6 new Babylon ----
E('nabopolassar','neo',-626,'babylonC',("Nabopolassar takes Babylon","那波帕拉薩爾奪取巴比倫"),
("After Ashurbanipal's death Assyria is weakened by disputes over the throne. Nabopolassar, probably from Uruk, is crowned in Babylon and spends ten years pushing the Assyrians out of the south.","亞述巴尼拔死後，王位之爭削弱了亞述。可能出身烏魯克的那波帕拉薩爾在巴比倫加冕，花了十年把亞述人趕出南方。"),
m=11,side='neobab assyria',who='nabopolassar sinshar',src=['Nabopolassar|那波帕拉薩爾','Medo-Babylonian conquest of the Assyrian Empire|米底與巴比倫滅亞述'],r=[rt('neobab','nabopolassar','urukC','nippurC','babylonC')],set={'akkad nippur umma lagash uruk ur':'neobab','israel':'judahF','phoenicia':'egypt','elam':'elam'})
E('assur614','neo',-614,'assurC',("The Medes storm Assur","米底人攻破亞述城"),
("Cyaxares of Media takes the old religious capital. Nabopolassar arrives after the battle and the two kings make an alliance over the ruins.","米底王基亞克薩雷斯攻下這座宗教古都。那波帕拉薩爾在戰後才趕到，兩位國王在廢墟旁結盟。"),
grp='fallassyria',side='medes neobab assyria',who='cyaxares nabopolassar',src=['Fall of Assur|亞述城陷落','Nabopolassar|那波帕拉薩爾'],r=[rt('medes','cyaxares',(34.8,48.5),'lullubi','assurC'),rt('neobab','nabopolassar','babylonC','assurC')],set={'assur eshnunna':'neobab','arrapha zagros':'medes'},
works=[wk(("Fall of Nineveh Chronicle","《尼尼微陷落編年史》"),("Babylonian scribes","巴比倫書吏"),("States plainly that the Babylonian army came too late for the battle.","直言巴比倫軍沒趕上這場戰鬥。"),'https://www.livius.org/sources/content/mesopotamian-chronicles-content/abc-3-fall-of-nineveh-chronicle')])
E('nineveh612','neo',-612,'ninevehC',("Nineveh falls","尼尼微陷落"),
("Medes and Babylonians besiege the greatest city of the age for three months and break in during the summer. King Sin-shar-ishkun dies, Nineveh is looted and burned, and it is never a capital again. In the Halzi Gate archaeologists found men, teenagers and children lying where they had fallen.","米底與巴比倫聯軍圍攻這座當時最大的城市三個月，於夏天破城。辛沙里施昆王身亡，尼尼微被劫掠焚毀，再也沒有當過都城。考古學家在哈爾齊門發現成年男子、少年與孩童的遺骸，仍躺在倒下的地方。"),
grp='fallassyria',side='medes neobab assyria',who='cyaxares nabopolassar sinshar',src=['Fall of Nineveh|尼尼微陷落','Sîn-šar-iškun|辛沙里施昆','halzi'],r=[rt('neobab','nabopolassar','babylonC',(34.6,43.6),'ninevehC'),rt('medes','cyaxares',(34.8,48.5),'lullubi','ninevehC')],set={'nineveh':'neobab','utigris':'medes','khabur mari':'neobab'},
alt=(("Sardanapalus on his pyre","薩達那帕拉的火葬堆"),("Greek writers tell of Sardanapalus, a soft and idle last king who burned himself with his treasure and his women. He is a muddle of Ashurbanipal, his brother and Sin-shar-ishkun. Byron wrote a play about him and Delacroix painted the scene.","希臘作家筆下的末代國王薩達那帕拉柔弱懶散，最後與財寶、嬪妃一同自焚。這個人物混雜了亞述巴尼拔、他的兄長與辛沙里施昆。拜倫為他寫過劇本，德拉克洛瓦畫過這一幕。")),
works=[bib("Nahum 3:7","《那鴻書》3:7",'Nahum+3',("The prophet's joy was shared by most of the Near East.","先知的歡呼，也是當時近東各地的心聲。"),("Nineveh is laid waste: who will bemoan her?","尼尼微荒涼了！有誰為她悲傷呢？"))])
E('harran','neo',-609,'harranC',("The last Assyrian king disappears","末代亞述王失蹤"),
("Ashur-uballit II holds out at Harran with Egyptian help, loses the city in 610 and fails to retake it in 609. After that he is never mentioned again, and Assyria is gone.","亞述烏巴利特二世靠埃及支援在哈蘭苦撐，前 610 年失守，次年反攻未成，此後不見於任何記載，亞述就此消失。"),
y2=None,grp='fallassyria',side='neobab medes assyria egypt',who='nabopolassar necho',src=['Fall of Harran|哈蘭陷落','Nabopolassar|那波帕拉薩爾'],r=[rt('neobab','nabopolassar','babylonC','mariC','harranC')],set={'harran':'neobab','aleppo damascus':'egypt'})
E('megiddo','neo',-609,'megiddo',("Josiah dies at Megiddo","約西亞死於米吉多"),
("Pharaoh Necho II marches north to help what is left of Assyria. King Josiah of Judah stands in his way at Megiddo and is killed. Judah becomes an Egyptian vassal. Megiddo's name lives on as Armageddon.","埃及法老尼科二世北上援救亞述殘部，猶大王約西亞在米吉多攔阻，被殺。猶大淪為埃及屬國。米吉多這個地名後來演變成「哈米吉多頓」（末日決戰之地）。"),
side='egypt judahF',who='necho josiah',src=['Battle of Megiddo (609 BC)|米吉多之戰（前 609 年）'],r=[rt('egypt','necho','memphis',(31.4,34.4),'megiddo','damascusC','carchemish'),rt('judahF','josiah','jerusalem','megiddo')],set={'israel judah':'egypt'},
works=[bib("2 Kings 23:29","《列王紀下》23:29",'2+Kings+23',("A single verse. Chronicles adds a longer version in which Josiah is hit by archers.","只有一節經文。《歷代志》另有較長的版本，說約西亞中箭身亡。"),("king Josiah went against him; and he slew him at Megiddo","約西亞王去抵擋他，尼哥在米吉多殺了他"))])
E('carchemish','neo',-605,'carchemish',("Carchemish: Nebuchadnezzar beats Egypt","卡爾凱美什之戰：尼布甲尼撒大破埃及"),
("Crown prince Nebuchadnezzar surprises the Egyptian army at the Euphrates crossing and hunts down the survivors near Hamath. Weeks later his father dies and he rides back to Babylon to be crowned. Syria changes masters.","王儲尼布甲尼撒在幼發拉底河渡口突襲埃及軍，又在哈馬附近追殲殘部。幾週後父親去世，他趕回巴比倫登基。敘利亞從此易主。"),
side='neobab egypt',who='nebuch2 necho nabopolassar',src=['Battle of Carchemish|卡爾凱美什之戰','Nebuchadnezzar II|尼布甲尼撒二世'],r=[rt('neobab','nebuch2','babylonC','mariC','carchemish',(35.1,36.8))],set={'aleppo damascus phoenicia israel judah':'neobab'},
works=[bib("Jeremiah 46:2","《耶利米書》46:2",'Jeremiah+46',("Jeremiah lived through these years and mocks the fleeing Egyptians.","耶利米親歷這些年，嘲笑敗逃的埃及人。"),("which was by the river Euphrates in Carchemish, which Nebuchadrezzar king of Babylon smote","在幼發拉底河邊的迦基米施，被巴比倫王尼布甲尼撒打敗"))])
E('jeru597','neo',-597,'jerusalem',("Jerusalem's first surrender","耶路撒冷第一次投降"),
("Judah withholds tribute. Nebuchadnezzar takes the city on 2 Adar, 16 March 597 BC, and deports the young king Jehoiachin with thousands of craftsmen and nobles. Ration lists found in Babylon name Jehoiachin and his sons, so this is one of the best confirmed events in the Bible.","猶大停止納貢。尼布甲尼撒於前 597 年 3 月 16 日（亞達月初二）取城，把年輕的約雅斤王與數千名工匠、貴族遷往巴比倫。巴比倫出土的配給清單上有約雅斤與他幾個兒子的名字，是聖經中印證最充分的事件之一。"),
m=3,dd=16,grp='exile',side='neobab judahF',who='nebuch2 zedekiah',src=['Siege of Jerusalem (597 BC)|耶路撒冷圍城（前 597 年）',"Jehoiachin's Rations Tablets|約雅斤配給泥板"],r=[rt('neobab','nebuch2','babylonC','mariC','damascusC','jerusalem')],
works=[wk(("Jerusalem Chronicle","《耶路撒冷編年史》"),("Babylonian scribes","巴比倫書吏"),("The Babylonian record gives the exact day the city fell.","巴比倫方面的紀錄，寫明了破城的日子。"),'Siege of Jerusalem (597 BC)',("On the second day of the month of Adar he conquered the city and took the king prisoner.","亞達月初二，他攻下此城，俘虜了國王。")),
bib("2 Kings 24:14","《列王紀下》24:14",'2+Kings+24',("Ten thousand exiles by this count.","此處稱被擄者有一萬人。"),("none remained, save the poorest sort of the people of the land","除了國中極貧窮的人以外，沒有剩下的"))])
E('jeru587','neo',-587,'jerusalem',("The Temple burns","聖殿被焚"),
("Zedekiah, the king Babylon had installed, rebels as well. After a siege of about two years the walls are breached. The city and Solomon's Temple are burned and more people are taken to Babylonia. Clay tablets later show Judean families farming and trading there.","巴比倫扶植的西底家王也起兵反叛。圍城約兩年後城牆被攻破，全城與所羅門聖殿付之一炬，又有一批人被遷往巴比倫尼亞。後來的泥板顯示，猶大家族在當地務農經商。"),
grp='exile',side='neobab judahF',who='nebuch2 zedekiah',src=['Siege of Jerusalem (587 BC)|耶路撒冷圍城（前 587 年）','Al-Yahudu Tablets|猶大城泥板'],r=[rt('neobab','nebuch2','babylonC','mariC','damascusC','jerusalem'),rt('judahF',["Judean exiles","被擄的猶大人"],'jerusalem','damascusC','mariC','babylonC')],
works=[bib("Psalm 137:1","《詩篇》137:1",'Psalm+137',("The song of the exiles.","被擄者之歌。"),("By the rivers of Babylon, there we sat down, yea, we wept, when we remembered Zion.","我們曾在巴比倫的河邊坐下，一追想錫安就哭了。"))],
unc=["Scholars divide between 587 and 586 BC.","學者對前 587 年或 586 年看法不一。"])
E('tyre','neo',-573,'tyre',("Thirteen years outside Tyre","圍攻泰爾十三年"),
("The island city of Tyre holds out, according to Josephus, for thirteen years, then accepts Babylonian overlordship. A raid on Egypt follows in 568, but Egypt is not conquered.","島城泰爾據約瑟夫斯說撐了十三年，最後承認巴比倫為宗主。前 568 年巴比倫又出兵埃及，但沒有征服。"),
ap=1,side='neobab egypt',who='nebuch2',src=['Nebuchadnezzar II|尼布甲尼撒二世'],r=[rt('neobab','nebuch2','babylonC','mariC','damascusC','tyre')],
unc=["The dates (about 586 to 573 BC) and the length of the siege are uncertain.","圍城年代（約前 586–573 年）與長短都不確定。"])
E('ishtar','neo',-570,'babylonC',("Nebuchadnezzar's Babylon","尼布甲尼撒的巴比倫"),
("Double walls, a processional way lined with lions, the blue Ishtar Gate and the seven-stage tower Etemenanki make Babylon the wonder of its age. The gate, rebuilt from its original bricks, stands in a Berlin museum.","雙重城牆、兩側飾有獅子的遊行大道、藍色的伊什塔爾門，以及七層高塔埃特曼安吉，使巴比倫成為當時的奇觀。以原磚重組的伊什塔爾門，現藏柏林的博物館。"),
ap=1,side='neobab',who='nebuch2',src=['Ishtar Gate|伊什塔爾門','Etemenanki|埃特曼安吉','Hanging Gardens of Babylon|巴比倫空中花園'],
alt=(("The Hanging Gardens and the Tower of Babel","空中花園與巴別塔"),("Later writers say the king built terraced gardens for a homesick Median wife. No Babylonian text mentions them and no trace has been found; one scholar argues they were really at Nineveh. The great tower probably lies behind the biblical story of Babel.","後世作家說，國王為思鄉的米底王后建造層層花園。但巴比倫文獻從未提及，考古也找不到遺跡，有學者主張其實在尼尼微。那座高塔則很可能是聖經巴別塔故事的來源。")),
works=[bib("Genesis 11:4","《創世記》11:4",'Genesis+11',("The builders are scattered and their language confused.","建塔的人被分散，語言也被變亂。"),("let us build us a city and a tower, whose top may reach unto heaven","我們要建造一座城和一座塔，塔頂通天")),
bib("Daniel 4:30","《但以理書》4:30",'Daniel+4',("The proud king goes mad and eats grass like an ox. Written centuries later; the tale may come from stories about Nabonidus.","驕傲的國王發瘋，像牛一樣吃草。此書寫於數百年後，情節可能源自那波尼德的傳聞。"),("Is not this great Babylon, that I have built","這大巴比倫不是我……所建的嗎？")),
wk(("Histories 1.178–187","《歷史》卷一第 178–187 章"),("Herodotus, 5th c. BC","希羅多德，前 5 世紀"),("Describes a square city with vast walls and a temple tower of eight stages. He does not mention any hanging gardens.","描述巴比倫是方形城市，有巨大城牆與八層神塔，卻完全沒有提到空中花園。"),'https://lexundria.com/hdt/1.178/mcly')])
E('nabonidus','neo',-552,'tayma',("The king who moved to the desert","搬到沙漠的國王"),
("Nabonidus, who came to power in a palace coup in 556, favours the moon god Sin and leaves for the Arabian oasis of Tayma, staying for about ten years. His son Belshazzar governs Babylon. The New Year festival cannot be held without the king, and the priests of Marduk are furious.","那波尼德於前 556 年經宮廷政變上台，偏愛月神辛，後來前往阿拉伯的泰瑪綠洲，一住約十年，由兒子伯沙撒治理巴比倫。國王不在，新年慶典就無法舉行，馬爾杜克的祭司大為不滿。"),
ap=1,side='neobab',who='nabonidus belshazzar',src=['Nabonidus|那波尼德'],r=[rt('neobab','nabonidus','babylonC','damascusC',(31,37),'tayma')],set={'arabia':'neobab','hatti urartu media anshan':'medes','lydia':'locals'},
works=[bib("Daniel 5","《但以理書》第 5 章",'Daniel+5',("Calls Belshazzar king and Nebuchadnezzar's son. In fact he was Nabonidus's son and only regent.","稱伯沙撒為王、尼布甲尼撒之子。實際上他是那波尼德之子，只是攝政。"))],
unc=["Why he went is unknown: religion, trade routes and quarrels at home have all been suggested.","他前往當地的原因不明，有宗教、商路與國內不和等說法。"])
E('babylon539','neo',-539,'babylonC',("Cyrus enters Babylon","居魯士進入巴比倫"),
("Cyrus of Persia, who has already taken Media and Lydia, wins at Opis on the Tigris. On 12 October his troops enter Babylon without a fight, and he follows on 29 October. After more than two thousand years the land between the rivers is no longer ruled from within. The Persian Empire story in this atlas goes on from here.","波斯的居魯士已先後併吞米底與呂底亞，這時在底格里斯河畔的俄庇斯獲勝。10 月 12 日波斯軍不戰而入巴比倫，29 日居魯士本人進城。兩千多年來，兩河之地首次不再由本地人作主。後續請看本站的波斯帝國故事。"),
m=10,dd=29,side='persia neobab',who='cyrus nabonidus belshazzar',src=['Fall of Babylon|巴比倫的陷落','Nabonidus Chronicle|那波尼德編年史'],r=[rt('persia','cyrus',(34.8,48.5),(34.3,45.8),'opis','dilbatS','babylonC')],
set={'akkad nippur umma lagash uruk ur eshnunna assur nineveh khabur mari harran aleppo damascus phoenicia israel judah elam anshan media zagros arrapha urartu utigris hatti tabal lydia':'persia'},
works=[wk(("Cyrus Cylinder","居魯士圓柱"),("Cyrus's scribes, 539 BC","居魯士的書吏，前 539 年"),("Official propaganda: Marduk himself chose Cyrus because Nabonidus had neglected him.","官方宣傳：那波尼德怠慢了馬爾杜克，所以神親自選中居魯士。"),'https://livius.org/sources/content/cyrus-cylinder/cyrus-cylinder-translation/',("He made him enter his city Babylon without fighting or battle","祂使他不經戰鬥就進入祂的城巴比倫")),
bib("Daniel 5","《但以理書》第 5 章",'Daniel+5',("The writing on the wall appears at Belshazzar's feast on the last night.","最後一夜，伯沙撒的宴會上，牆上出現神祕的字。"))])

# ---- why each region changes hands ----
handover(S.EV,sid=S.src,more={
'urnammu':("Lagash comes under Ur as well.","拉格什也併入烏爾的版圖。"),
'shulgi':("His campaigns in the east also bring Susa and the lands along the Tigris, perhaps as far as Assur, under Ur.","他多次向東用兵，蘇薩與底格里斯河沿岸也歸入烏爾，範圍可能遠達亞述城。"),
'urfall':("Other former provinces, such as Assur and Eshnunna, go their own way.","亞述城、埃什努納等舊行省也各自獨立。"),
'shamshi':("Meanwhile another Amorite family has been ruling the still modest city of Babylon since about 1894 BC.","另一支亞摩利人家族則從約前 1894 年起統治巴比倫，當時還只是個不大的城邦。"),
'mari':("Late in his reign Hammurabi also counts Assur and Nineveh among his cities.","漢摩拉比晚年也把亞述城與尼尼微列為自己的城市。"),
'samsu':("In the north, Assur is no longer under Babylon either.","北方的亞述城也不再受巴比倫控制。"),
'mitanni':("Egypt holds the southern Levant, won in the campaigns of pharaohs such as Thutmose III.","黎凡特南部則在埃及手中，是圖特摩斯三世等法老征戰得來的。"),
'ashuruballit':("Mitanni had already been broken by the Hittite king Suppiluliuma I, who put his own sons in charge of Aleppo and Carchemish.","米坦尼先前已被西臺王蘇庇路里烏瑪一世擊垮，他派自己的兒子鎮守阿勒坡與卡爾凱美什。"),
'tukulti':("By now Assyria has also swallowed what was left of Mitanni.","此前亞述也已併吞米坦尼的殘餘領土。"),
'shutruk':("A new line of kings, thought to come from the city of Isin, takes over Babylonia.","巴比倫尼亞改由新王朝統治，一般認為出身伊辛城。"),
'damascus732':("Most Phoenician ports were already under Assyria by 738; Tyre and Byblos pay tribute.","腓尼基多數港口在前 738 年前已歸亞述，推羅與比布魯斯則納貢。"),
'sargondeath':("With his death Assyria's hold on Tabal is lost.","他一死，亞述也失去對塔巴爾的掌控。"),
'ulai':("Around this time Egypt under Psamtik slips out of Assyrian control without a recorded war.","約在此時，普薩美提克治下的埃及脫離亞述，史料沒有留下雙方交戰的紀錄。"),
'nabopolassar':("As Assyria weakens in the west, Egypt moves up the coast, and the Bible has King Josiah of Judah acting as far north as Samaria. Nabopolassar returns captured statues of gods to Elam, which is shown as independent again.","亞述無力顧及西方，埃及沿海岸北進，聖經也記載猶大王約西亞的勢力北達撒馬利亞。那波帕拉薩爾把被奪的神像送還埃蘭，圖上因此標為恢復自立。"),
'assur614':("The Medes had already taken Arrapha in 615.","前一年，米底人已先攻下阿拉普哈。"),
'harran':("Egyptian troops, there as his allies, hold Syria for the moment.","以盟友身分前來的埃及軍，暫時控制了敘利亞。"),
'nabonidus':("In the north the Medes have by now taken over Urartu. Since a peace with Lydia in the 580s, sealed after a battle broken off by an eclipse, the River Halys has been their western border.","北方的米底人此時已取得烏拉爾圖故地。前 580 年代，他們與呂底亞因日食中斷交戰而議和，此後以哈里斯河為西界。"),
},unset={'nabonidus':''},put={'elamwar':{'khabur':'locals'}},
src={'urnammu':['Ur-Nammu|烏爾納姆'],'shulgi':['Shulgi|舒爾吉'],'urfall':['Assur|亞述城', 'Eshnunna|埃什努納'],'mari':['Hammurabi|漢摩拉比'],'samsu':['Old Assyrian period|古亞述時期'],'tukulti':['Mitanni|米坦尼'],'damascus732':['Phoenicia|腓尼基'],'sargondeath':['Tabal (state)|塔巴爾'],'harran':['Medo-Babylonian conquest of the Assyrian Empire|米底與巴比倫滅亞述', 'Necho II|尼科二世'],'mitanni':['Thutmose III|圖特摩斯三世'],'ashuruballit':['Šuppiluliuma I|蘇庇路里烏瑪一世'],'shamshi':['First dynasty of Babylon|巴比倫第一王朝'],'shutruk':['List of kings of Babylon|巴比倫君主列表'],'ulai':['Psamtik I|普薩美提克一世'],'nabopolassar':['Josiah|約西亞'],'assur614':['Arrapḫa|阿拉普哈'],'nabonidus':['Eclipse of Thales|泰利斯日食','Urartu|烏拉爾圖']})
next(e for e in S.EV if e['id']=='elamwar')['d'][0]+=" After Shamshi-Adad's kingdom broke up, small local kings share the Khabur plain."
next(e for e in S.EV if e['id']=='elamwar')['d'][1]+="沙姆希阿達德的王國瓦解後，哈布爾平原由各地小王分據。"
if __name__=='__main__':
    S.write(sys.argv[1],{'id':'mesopotamia','title':["Mesopotamia Atlas","兩河流域古文明地圖"],'short':["Mesopotamia","兩河流域"],'sub':["Sumer, Akkad, Babylon and Assyria (c. 5400–539 BC): the first cities, the first writing and the first empires, with what the Epic of Gilgamesh and the Bible say about them","蘇美、阿卡德、巴比倫與亞述（約西元前 5400–539 年）：最早的城市、文字與帝國，以及《吉爾伽美什史詩》與聖經怎麼說"],'accent':'#2b57a5'},
    {'geo':'persia','bbox':[22,43,25,58],'gridStep':5,'focusSpan':[4.5,7],'regionReach':1,
     'views':{'all':{'n':["Whole region","全區"],'bbox':[24.5,41.5,28,54]},'sumer':{'n':["Sumer","蘇美"],'bbox':[30.3,33.8,43.5,48.8]},'assyria':{'n':["Assyria","亞述"],'bbox':[33.5,38.5,37,46.5]},'levant':{'n':["Levant & Egypt","黎凡特與埃及"],'bbox':[25,37,29.5,40]}},
     'labels':[{'ll':[34,31],'n':["Mediterranean Sea","地中海"],'k':'sea'},{'ll':[42.2,35],'n':["Black Sea","黑海"],'k':'sea'},{'ll':[39.5,50.7],'n':["Caspian Sea","裏海"],'k':'sea'},{'ll':[28,50.6],'n':["Persian Gulf","波斯灣"],'k':'sea'},{'ll':[25.5,35.6],'n':["Red Sea","紅海"],'k':'sea'},{'ll':[30,42],'n':["Arabian Desert","阿拉伯沙漠"],'k':'land'}]},
    {'hamm':["Hammurabi's conquests","漢摩拉比統一兩河"],'judah701':["Sennacherib in Judah","辛那赫里布攻猶大"],'fallassyria':["The fall of Assyria","亞述滅亡"],'exile':["Judah and the exile","猶大亡國與被擄"]},
    {'hist':{'n':["History as reconstructed today","今日史學的看法"],'short':["History","史實"],'c':'#2f6f8f','d':["Based on inscriptions, clay tablets and excavation, as read by modern historians.","根據銘文、泥板與考古發掘，由現代史家判讀。"]},
     'tale':{'n':["The story as it is told","流傳的故事"],'short':["Story","故事"],'c':'#b5532d','d':["Versions from the Epic of Gilgamesh, later legends, the Bible and Greek writers.","《吉爾伽美什史詩》、後世傳說、聖經與希臘作家的版本。"]}},
    [ph('city','#b8862b',"The first cities","最早的城市","c. 5400–2340 BC","約前 5400–2340 年"),ph('akkad','#b5432c',"The Akkadian Empire","阿卡德帝國","c. 2334–2112 BC","約前 2334–2112 年"),ph('ur3','#2f6fa8',"The Third Dynasty of Ur","烏爾第三王朝","c. 2112–2004 BC","約前 2112–2004 年"),ph('oldbab','#2b57a5',"Merchants and Hammurabi","商人與漢摩拉比","c. 2000–1600 BC","約前 2000–1600 年"),ph('late','#4a8a4a',"Kassites and rivals","加喜特與列強","c. 1595–1000 BC","約前 1595–1000 年"),ph('assyr','#7a2f3c',"The Assyrian Empire","亞述帝國","c. 900–631 BC","約前 900–631 年"),ph('neo','#1f7a9a',"Babylon's last century","新巴比倫","626–539 BC","前 626–539 年")],
    [["Mesopotamia means 'between the rivers', the Tigris and the Euphrates, mostly in today's Iraq. Here people built the first cities and invented writing.","「美索不達米亞」意思是「兩河之間」，指底格里斯河與幼發拉底河流域，大致是今日的伊拉克。人類在這裡建立了最早的城市，發明了文字。"],
     ["Power moves up and down the rivers. Remember the order: Sumerian cities, Akkad, Ur, Babylon under Hammurabi, Assyria, then Babylon again until Cyrus of Persia arrives in 539 BC.","權力中心沿著兩河上下移動，記住順序就好：蘇美城邦、阿卡德、烏爾、漢摩拉比的巴比倫、亞述，再回到巴比倫，直到前 539 年波斯的居魯士到來。"],
     ["The main text follows inscriptions and archaeology. The orange box gives the famous legend where there is one.","正文以銘文與考古為準；若有著名傳說，放在橘色框。"]],
    [["Dates before about 1000 BC follow the 'middle chronology'. Other systems shift them by up to about a century, and dates before 2400 BC are looser still. From 763 BC, when an eclipse fixes the Assyrian calendar, dates are usually exact to the year.","前 1000 年以前的年代採「中年代學」，其他推算法最多會差約一百年，前 2400 年以前更不精確。從前 763 年起，因有日食可供校正，年代大多精確到年。"],
     ["Royal inscriptions are propaganda. Kings report victories, not defeats, and their numbers are inflated.","王室銘文是宣傳品，國王只報捷、不報敗，數字也常誇大。"],
     ["Regions are rough shapes and each shows one ruler, although cities often changed hands or paid tribute to more than one king.","區域只是大概輪廓，每區只標一個統治者，實際上各城常易主，或同時向好幾個王納貢。"],
     ["The coast and rivers are today's. In Sumerian times the Euphrates ran closer to Uruk and Ur, and the Gulf may have reached further north.","海岸與河道是今日的樣子。蘇美時代幼發拉底河流經烏魯克與烏爾附近，波斯灣也可能更往北伸。"],
     ["Single Chinese characters in the emblems are labels, not ancient symbols.","徽記中的漢字只是標示，並非古代符號。"],
     ["Quoted translations are the published English versions given on the linked pages. The Chinese is our own rendering from the English. Work entries without a quotation give only the gist.","英文引文出自連結頁所引的已出版譯本，中文由本站據英文自行翻譯；沒有附引文的名著只寫大意。"]],
    {'title':["Why did power keep moving?","權力中心為何一再轉移？"],'body':[["The flat plain had no natural borders and rich, irrigated fields, so it attracted conquerors from the mountains and the desert. Irrigation also left salt in the soil, and over centuries the southern fields yielded less while the north kept its rain.","兩河平原沒有天險，又有肥沃的灌溉良田，總會吸引山地與沙漠的征服者。長期灌溉也使土壤鹽化，南方收成逐漸減少，北方則仍有雨水。"],
     ["Newcomers mostly adopted what they found. Akkadians, Amorites, Kassites and Assyrians all wrote cuneiform and honoured the same gods, which is why the culture outlived each empire.","外來者多半接受當地文化。阿卡德人、亞摩利人、加喜特人與亞述人都使用楔形文字、敬拜同樣的神，所以帝國一個個滅亡，文化卻延續下來。"]]},
    "Mesopotamia atlas (Sumer to the fall of Babylon). Generated by build/mideast/meso.py")
