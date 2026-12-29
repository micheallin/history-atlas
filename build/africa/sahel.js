const A=require('./af.js')();const {e,w,r,u,flag}=A;
A.fac([
['loc','#b3a999','部','Village and clan peoples|各地部族與村社','Local peoples|當地各族'],
['gha','#c9a227','迦','The ghana Tunka Manin (Wagadu / Ghana)|「迦納」通卡‧馬寧（瓦加杜／迦納）','Ghana|迦納'],
['alm','#8a5a9e','穆','Abu Bakr ibn Umar (Almoravids)|阿布‧貝克爾‧伊本‧歐麥爾（穆拉比特）','Almoravids|穆拉比特'],
['sos','#8f3040','索','Sumanguru Kante (Sosso)|蘇曼古魯‧坎特（索索）','Sosso|索索'],
['mal','#d4783a','馬','Sundiata and Mansa Musa (Mali)|松迪亞塔與曼薩‧穆薩（馬利）','Mali|馬利'],
['son','#2f7d6a','桑','Sunni Ali and Askia Muhammad (Songhai)|桑尼‧阿里與阿斯基亞‧穆罕默德（桑海）','Songhai|桑海'],
['tua','#4b6e91','圖','Tuareg chiefs|圖阿雷格首領','Tuareg|圖阿雷格'],
['sad','#a8322d','薩','Ahmad al-Mansur (Saadi Morocco)|艾哈邁德‧曼蘇爾（摩洛哥薩阿德王朝）','Morocco|摩洛哥'],
['bor','#7a8f3a','博','Idris Alooma (Kanem-Bornu)|伊德里斯‧阿盧馬（加涅姆－博爾努）','Kanem-Bornu|加涅姆－博爾努'],
['hau','#b58a5a','豪','Queen Amina and the Hausa kings|阿米娜女王與豪薩諸王','Hausa states|豪薩諸邦'],
['ben','#b0563c','貝','Oba Ewuare (Benin)|埃瓦雷國王（貝寧）','Benin|貝寧'],
['oyo','#6b7fae','奧','The alafins of Oyo|奧約諸王','Oyo|奧約'],
['dah','#5a3f8f','達','Agaja to Béhanzin (Dahomey)|阿加賈到貝漢津（達荷美）','Dahomey|達荷美'],
['asa','#d9a520','阿','Osei Tutu to Prempeh (Asante)|奧塞‧圖圖到普倫佩（阿散蒂）','Asante|阿散蒂'],
['jih','#1f8a5a','聖','Usman dan Fodio (Sokoto)|烏斯曼‧丹‧福迪奧（索科托）','Sokoto|索科托'],
['tou','#3f8f8a','奧','El Hadj Umar Tall (Toucouleur)|哈吉‧奧馬爾‧塔勒（圖庫洛爾）','Toucouleur|圖庫洛爾'],
['sam','#8a4f2a','薩','Samori Ture (Wassoulou)|薩摩里‧杜爾（瓦蘇魯）','Samori|薩摩里'],
['fr','#3b5a9a',flag('v','#0055a4 #ffffff #ef4135'),'Faidherbe to Archinard (France)|費德爾布到阿希納爾（法國）','France|法國'],
['uk','#7c6f9c','英','Wolseley to Lugard (Britain)|沃爾斯利到盧吉（英國）','Britain|英國'],
['lbr','#5f7f9f',flag('h','#bf0a30 #ffffff #bf0a30 #ffffff #bf0a30','<rect x="4" y="16" width="34" height="34" fill="#002868"/>'),'Joseph Jenkins Roberts (Liberia)|約瑟夫‧羅伯茲（賴比瑞亞）','Liberia|賴比瑞亞'],
['pt','#4f8f4a','葡','Henry the Navigator’s captains (Portugal)|恩里克王子的船長（葡萄牙）','Portugal|葡萄牙'],
['ger','#5a5a5a','德','Nachtigal (Germany)|納赫蒂加爾（德國）','Germany|德國']]);
A.per([
['tunka','gha','Tunka Manin|通卡‧馬寧','fl. 1068','King of Ghana described by al-Bakri|貝克里筆下的迦納國王'],
['sund','mal','Sundiata Keita|松迪亞塔‧凱塔','c. 1217–1255','Founder of the Mali Empire|馬利帝國開創者'],
['suman','sos','Sumanguru Kante|蘇曼古魯‧坎特','13th c.','Blacksmith king of Sosso|索索的鐵匠國王'],
['musa','mal','Mansa Musa|曼薩‧穆薩','r. c. 1312–1337','Emperor whose gold stunned Cairo|黃金震驚開羅的皇帝'],
['batt','mal','Ibn Battuta|伊本‧巴圖塔','1304–1369','Moroccan traveller|摩洛哥旅行家'],
['ali','son','Sunni Ali|桑尼‧阿里','r. 1464–1492','Conqueror who built Songhai|打下桑海帝國的征服者'],
['askia','son','Askia Muhammad|阿斯基亞‧穆罕默德','r. 1493–1528','General turned emperor|由將軍登上帝位'],
['judar','sad','Judar Pasha|朱達爾帕夏','d. c. 1606','Spanish-born commander of the Moroccan army|出生西班牙的摩洛哥統帥'],
['idrisa','bor','Idris Alooma|伊德里斯‧阿盧馬','r. c. 1570–1603','Greatest king of Bornu|博爾努最有名的國王'],
['ewu','ben','Ewuare|埃瓦雷','r. 1440–1473','Warrior king who rebuilt Benin|重建貝寧的戰士國王'],
['osei','asa','Osei Tutu|奧塞‧圖圖','c. 1660–1717','Founder of the Asante Empire|阿散蒂帝國開創者'],
['agaja','dah','Agaja|阿加賈','r. 1718–1740','King who took Dahomey to the sea|把達荷美擴到海邊的國王'],
['usman','jih','Usman dan Fodio|烏斯曼‧丹‧福迪奧','1754–1817','Scholar who led the Fulani jihad|領導富拉尼聖戰的學者'],
['umar','tou','El Hadj Umar Tall|哈吉‧奧馬爾‧塔勒','c. 1794–1864','Founder of the Toucouleur Empire|圖庫洛爾帝國開創者'],
['samori','sam','Samori Ture|薩摩里‧杜爾','c. 1830–1900','Merchant’s son who fought France for sixteen years|抗法十六年的商人之子'],
['yaa','asa','Yaa Asantewaa|雅阿‧阿散蒂娃','c. 1840–1921','Queen mother who led the last Asante war|領導最後一次抗英的太后'],
['beh','dah','Béhanzin|貝漢津','c. 1845–1906','Last independent king of Dahomey|達荷美末代獨立國王'],
['lug','uk','Frederick Lugard|盧吉','1858–1945','Conqueror of northern Nigeria|征服北奈及利亞的英國軍官']]);
A.pl([
['kumbi',15.77,-7.97,'Koumbi Saleh|昆比薩利赫'],['aoud',17.43,-10.41,'Awdaghust|奧達戈斯特'],['sijil',31.28,-4.28,'Sijilmasa|西吉爾馬薩'],['jenne',13.9,-4.55,'Djenné|傑內'],['timb',16.77,-3.01,'Timbuktu|廷巴克圖'],['gao',16.27,-0.04,'Gao|加奧'],['niani',11.38,-8.38,'Niani|尼亞尼'],['kirina',12.18,-8.3,'Kirina|基里納','battle'],['taghaza',23.6,-5,'Taghaza salt mines|塔加札鹽礦'],['walata',17.3,-7.03,'Walata|瓦拉塔'],['cairo',30.04,31.24,'Cairo|開羅'],['mecca',21.42,39.83,'Mecca|麥加'],['marra',31.63,-8,'Marrakesh|馬拉喀什'],['tondibi',16.6,-0.2,'Tondibi|通迪比','battle'],['njimi',14.2,15.3,'Njimi|恩吉米'],['ngaz',12.88,12.45,'Ngazargamu|恩加札爾加姆'],['kano',12,8.52,'Kano|卡諾'],['zaria',11.07,7.7,'Zazzau (Zaria)|扎里亞'],['sokoto',13.06,5.24,'Sokoto|索科托'],['ife',7.48,4.56,'Ife|伊費'],['benin',6.34,5.62,'Benin City|貝寧城'],['oyo',8.97,4.3,'Old Oyo|舊奧約'],['abomey',7.18,1.99,'Abomey|阿波美'],['ouidah',6.36,2.09,'Ouidah|維達'],['kumasi',6.69,-1.62,'Kumasi|庫馬西'],['elmina',5.08,-1.35,'Elmina|埃爾米納'],['capec',5.1,-1.24,'Cape Coast|海岸角'],['goree',14.67,-17.4,'Gorée|戈雷島'],['stlouis',16.02,-16.5,'Saint-Louis|聖路易'],['freetown',8.48,-13.23,'Freetown|自由城'],['monrovia',6.3,-10.8,'Monrovia|蒙羅維亞'],['segou',13.44,-6.26,'Ségou|塞古'],['medine',14.36,-11.4,'Médine|梅迪內','battle'],['hamd',13.95,-4.3,'Hamdullahi|哈姆杜拉希'],['bissand',10.3,-8.4,'Bissandougou|比桑杜古'],['bamako',12.64,-8,'Bamako|巴馬科'],['lagos',6.45,3.39,'Lagos|拉哥斯'],['lisbon',38.71,-9.14,'Lisbon|里斯本'],['berlin',52.5,13.4,'Berlin|柏林'],['burmi',10.7,11.1,'Burmi|布爾米','battle'],['adrar',20.5,-13,'Adrar|阿德拉爾']]);
A.rg([
['waga','gha','Wagadu (southeast Mauritania)|瓦加杜（茅利塔尼亞東南）',[16.2,-8],'MRT:Hodh Ech Chargui;Hodh El Gharbi;Assaba;Tagant','MLI:Kayes'],
['mrw','tua','Western Sahara edge|撒哈拉西緣',[19.8,-13],'MRT:Adrar;Inchiri;Dakhlet Nouadhibou;Nouakchott;Tiris Zemmour;Trarza;Brakna;Gorgol;Guidimaka'],
['sene','loc','Senegal and Gambia|塞內加爾與甘比亞',[14.6,-15],'SEN:Dakar;Diourbel;Fatick;Kaffrine;Kaolack;Kolda;Louga;Matam;Saint-Louis;Sédhiou;Tambacounda;Thiès;Ziguinchor;Kédougou','GMB:*'],
['mand','loc','Manden (upper Niger)|曼丁（尼日河上游）',[12.4,-8],'MLI:Koulikoro;Bamako;Ségou;Wassoulou','GIN:Siguiri Prefecture;Kankan;Mandiana Prefecture;Kouroussa Prefecture;Kérouané Prefecture;Beyla Prefecture;Dabola Prefecture;Dinguiraye Prefecture;Faranah'],
['bend','loc','Niger bend: Timbuktu and Djenné|尼日河灣：廷巴克圖與傑內',[17,-3.8],'MLI:Tombouctou;Mopti'],
['gaor','son','Gao and Dendi|加奧與登迪',[16.6,1.2],'MLI:Gao;Kidal','NER:Tillabéri;Niamey;Dosso'],
['mossi','loc','Mossi kingdoms|莫西諸國',[12.3,-1.6],'BFA:*'],
['air','tua','Aïr|阿伊爾',[18.5,9],'NER:Agadez;Tahoua'],
['hausa','loc','Hausaland|豪薩地區',[11.9,7.6],'NGA:Kano State;Katsina State;Kaduna State;Sokoto State;Kebbi State;Zamfara State;Jigawa State;Bauchi State;Gombe State;Niger State','NER:Maradi;Zinder'],
['kane','bor','Kanem|加涅姆',[14.3,15.2],'TCD:Kanem;Lac;Bahr el Gazel;Hadjer-Lamis'],
['born','loc','Bornu|博爾努',[12,12.6],'NGA:Borno State;Yobe State','NER:Diffa','CMR:Far North'],
['adam','loc','Benue and Adamawa|貝努埃與阿達馬瓦',[8.4,10.5],'NGA:Adamawa State;Taraba State;Plateau State;Nasarawa State;Benue State;Federal Capital Territory;Kogi State','CMR:North;Adamawa'],
['yoru','loc','Yorubaland|約魯巴地區',[8,4],'NGA:Oyo State;Osun State;Ogun State;Lagos;Ekiti State;Ondo State;Kwara State'],
['edo','loc','Benin and the lower Niger|貝寧與尼日河下游',[6.2,5.9],'NGA:Edo State;Delta State'],
['igbo','loc','Igboland and the Delta|伊博地區與三角洲',[5.7,7.4],'NGA:Anambra State;Enugu State;Ebonyi State;Imo State;Abia State;Rivers State;Bayelsa State;Akwa Ibom State;Cross River State'],
['dahr','loc','Dahomey|達荷美',[8,2.2],'BEN:*'],
['togo','loc','Togo|多哥',[8.6,1],'TGO:*'],
['asar','loc','Asante|阿散蒂',[7.4,-1.6],'GHA:Ashanti;Brong-Ahafo;Eastern;Northern'],
['gold','loc','Gold Coast|黃金海岸',[5.6,-1.2],'GHA:Central;Western;Greater Accra;Volta'],
['gup','loc','Northern Ghana|迦納北部',[10.6,-1.6],'GHA:Upper East;Upper West'],
['civ','loc','Ivory Coast|象牙海岸',[7,-5.5],'CIV:*'],
['libe','loc','Liberia|賴比瑞亞',[6.5,-9.4],'LBR:*'],
['sler','loc','Sierra Leone|獅子山',[8.5,-11.8],'SLE:*'],
['fout','loc','Fouta Djallon and the Guinea coast|富塔賈隆與幾內亞海岸',[11,-12.8],'GIN:Boffa Prefecture;Boké;Conakry;Coyah Prefecture;Dalaba Prefecture;Dubréka Prefecture;Forécariah Prefecture;Fria Prefecture;Gaoual Prefecture;Guéckédou Prefecture;Kindia;Kissidougou Prefecture;Koubia Prefecture;Koundara Prefecture;Labé Prefecture;Lola Prefecture;Lélouma Prefecture;Macenta Prefecture;Mali Prefecture;Mamou Prefecture;Nzérékoré Prefecture;Pita Prefecture;Tougué Prefecture;Télimélé Prefecture;Yomou Prefecture'],
['gbis','loc','Guinea-Bissau|幾內亞比索',[12,-15],'GNB:*']]);
e('ghana','gold',{y:830,approx:1},'kumbi','gha tua','','Ghana Empire|迦納帝國;Trans-Saharan trade|跨撒哈拉貿易;Koumbi Saleh|昆比薩利赫','“The land of gold”|「黃金之地」',
'Camels, which reached the western Sahara in the first centuries AD, turn the desert into a sea with ports on both sides. Salt goes south, gold goes north. The kingdom in the middle, called Wagadu by its own Soninke people and Ghana by the Arabs, takes a tax on every load. By about 800 an astronomer in Baghdad already knows it as the land of gold.',
'駱駝在西元初年傳入西撒哈拉，沙漠從此像一片有兩岸港口的海。鹽往南，黃金往北。居中的王國，索寧克人自稱瓦加杜，阿拉伯人稱迦納，對每一馱貨物抽稅。約 800 年時，巴格達的天文學家已經知道它是「黃金之地」。',
{r:[r('gha','Salt and gold caravans|鹽與黃金的商隊','sijil',[23.5,-7],'aoud','kumbi')]});
e('bakri','gold',{y:1068},'kumbi','gha alm','tunka','Ghana Empire;Al-Bakri|貝克里;Koumbi Saleh','The king’s dogs wear gold|連國王的狗都戴金項圈',
'Al-Bakri of Córdoba, who never left Spain, collects travellers’ reports. The capital has two towns six miles apart, one of Muslim merchants with twelve mosques, one of the king, who keeps the old religion. Tunka Manin can field 200,000 men. All nuggets belong to him; subjects may keep the dust, or gold would lose its worth.',
'科爾多瓦的學者貝克里一輩子沒離開西班牙，卻蒐集了旅人的見聞：都城由相距六英里的兩座城組成，一座住穆斯林商人，有十二座清真寺；一座是國王之城，仍信舊教。通卡‧馬寧可動員二十萬人。金塊全歸國王，百姓只能留金沙，免得黃金貶值。',
{works:[w('Book of Highways and Kingdoms (1068)|《道里邦國志》（1068）','Al-Bakri|貝克里','The dogs guarding the king “wear collars of gold and silver studded with a number of balls of the same metals”.','守護國王的狗，「戴著金銀項圈，上面綴著同樣金屬的圓球」。','Ghana Empire')]});
e('almor','gold',{y:1076,approx:1},'kumbi','alm gha','','Almoravid dynasty|穆拉比特王朝;Ghana Empire','The Almoravids and the fading of Ghana|穆拉比特人與迦納的衰落',
'Desert Berbers fired by a strict preacher take both ends of the gold road, Awdaghust in 1054 and Sijilmasa, then go on to found Marrakesh and rule Spain. Old books say they conquered Ghana in 1076. No writer of the time says so; historians now speak of pressure, conversion to Islam and pastures drying out. Ghana’s subject peoples begin to leave.',
'一群沙漠柏柏人受嚴格的傳道者鼓舞，先後拿下黃金之路兩端，1054 年攻占奧達戈斯特，又取西吉爾馬薩，接著建立馬拉喀什、統治西班牙。舊書說他們在 1076 年征服迦納，但當時的作者都沒這麼寫；今日史家認為是壓力、改信伊斯蘭教與草場乾旱並行。迦納的屬民開始離去。',
{r:[r('alm','Almoravids|穆拉比特人','sijil','adrar','aoud')],set:'alm:mrw'});
e('sosso','mali',{y:1203,approx:1},'kumbi','sos gha','suman','Soumaoro Kanté|蘇曼古魯‧坎特;Sosso Empire|索索帝國','The blacksmith king|鐵匠國王',
'Among the kingdoms that break away, Sosso is ruled by a family of smiths. Sumanguru takes Ghana’s capital and lays heavy tribute on the Mandinka to the south. The gold trade moves with the merchants to Walata. Griots remember him as a sorcerer whose chamber was hung with the skins of kings.',
'脫離迦納的諸國中，索索由鐵匠世家統治。蘇曼古魯攻下迦納都城，又向南方的曼丁卡人勒索重貢，商人與黃金貿易於是轉往瓦拉塔。在說唱史官口中，他是巫王，密室裡掛滿諸王的人皮。',
{r:[r('sos','suman',[13.6,-7.6],'kumbi')],set:'sos:waga mand;tua:mrw'});
e('kirina','mali',{y:1235,approx:1},'kirina','mal sos','sund suman','Battle of Kirina|基里納戰役;Sundiata Keita|松迪亞塔‧凱塔;Epic of Sundiata|松迪亞塔史詩','Sundiata, the lion of Mali|松迪亞塔，馬利之獅',
'An exiled Mandinka prince gathers the clans and beats Sumanguru at Kirina. An assembly at Kouroukan Fouga shares out rights and duties among the clans. Mali takes the goldfields of the south and then the old lands of Ghana. The Arab historian Ibn Khaldun later confirms that he existed and defeated the Sosso.',
'流亡的曼丁卡王子集結各氏族，在基里納擊敗蘇曼古魯。各氏族在庫魯坎‧富加集會，分配權利與義務。馬利取得南方金礦區，再取迦納舊地。後來阿拉伯史家伊本‧赫勒敦證實確有其人，也確實擊敗索索。',
{r:[r('mal','sund',[14.8,-5.6],'niani','kirina')],set:'mal:mand waga',alt:['How the griots tell it|說唱史官怎麼說','The boy could not walk until he bent an iron bar into a staff and stood up. Sumanguru could be killed only by the spur of a white cock; his own wife gave the secret away. The epic has been sung for nearly eight centuries.','這孩子一直不能走路，直到把鐵棒拗成拐杖站了起來。蘇曼古魯刀槍不入，只怕白公雞的腳爪，祕密由他自己的妻子洩漏。這部史詩已經傳唱將近八百年。'],
works:[w('Sundiata: An Epic of Old Mali (1960)|《松迪亞塔：古馬利史詩》（1960）','Djibril Tamsir Niane|尼亞奈','The Guinean historian wrote down the version of the griot Mamadou Kouyaté and brought it to readers worldwide.','幾內亞史家把說唱史官馬馬杜‧庫亞泰的版本寫成書，讓全世界讀到這部史詩。','Epic of Sundiata')]});
e('musa','mali',{y:1324},'cairo','mal','musa','Mansa Musa|曼薩‧穆薩;Mali Empire|馬利帝國','The pilgrim who broke the price of gold|壓垮金價的朝聖者',
'Mansa Musa crosses the Sahara to Mecca with thousands of followers and camels loaded with gold. In Cairo he gives away so much that, according to al-Umari, its value was still low twelve years later. He comes home with an Andalusian poet and architect. By now Mali reaches from the Atlantic to Gao; on a Catalan map of 1375 its king sits holding a golden ball.',
'曼薩‧穆薩帶著數千隨從與滿載黃金的駱駝，橫越撒哈拉前往麥加。他在開羅出手太闊，據烏瑪里記載，十二年後金價仍未回升。回程帶著一位安達盧西亞詩人兼建築師。此時馬利西起大西洋，東到加奧。在 1375 年的加泰隆尼亞地圖上，馬利國王手持金球端坐。',
{r:[r('mal','musa','niani','walata',[26.5,3],'cairo','mecca')],set:'mal:bend gaor sene mrw',works:[w('al-Umari’s account of Cairo|烏瑪里的開羅見聞錄','Shihab al-Din al-Umari|烏瑪里','Arriving a dozen years later, he found people still talking of the emperor who flooded Cairo with his gifts and left no official without a load of gold.','十二年後他來到開羅，人們仍在談論這位皇帝：滿城皆受其惠，沒有一個官員沒拿到黃金。','Mansa Musa')]});
e('battuta','mali',{y:1352,y2:1353},'niani','mal','batt','Ibn Battuta|伊本‧巴圖塔;Mali Empire;Taghaza|塔加札','Ibn Battuta comes to complain and stays to admire|伊本‧巴圖塔：先抱怨，後佩服',
'The great traveller sleeps at Taghaza in a hut built of salt with a camel-skin roof. In Mali he finds Mansa Sulayman mean with presents and is shocked by women without veils. But he praises the love of justice and the safety of the roads.',
'大旅行家在塔加札住進鹽塊砌牆、駱駝皮作頂的屋子。到了馬利，他嫌曼薩‧蘇萊曼送禮小氣，又對女子不戴面紗大吃一驚，卻稱讚當地人重視公正、道路安全。',
{r:[r('mal','batt','sijil','taghaza','walata','niani')],works:[w('The Rihla|《伊本‧巴圖塔遊記》','Ibn Battuta|伊本‧巴圖塔','Of the people of Mali he says that no one hates injustice more, and that neither traveller nor inhabitant has anything to fear from robbers.','他說馬利人比誰都痛恨不公，旅人與居民都不必擔心盜匪。','Mali Empire')]});
e('ife','coast',{y:1400,approx:1},'ife','loc ben hau','','Ife|伊費;Bronze Head from Ife|伊費青銅頭像;Hausa Kingdoms|豪薩諸邦;Kingdom of Benin|貝寧王國','Cities of the forest and savanna|森林與草原的城市',
'South of the empires, cities grow on their own. Smiths at Ife cast brass heads so lifelike that a German who saw one in 1910 took them for lost Greek art. Hausa cities behind red walls weave and dye cloth and convert to Islam. In the forest, Benin crowns kings called obas.',
'帝國以南，城市自行成長。伊費工匠鑄造的黃銅頭像栩栩如生，1910 年一名德國人看見，竟以為是失落的希臘藝術。豪薩諸城築起紅土城牆，織布染色，改信伊斯蘭教。森林裡的貝寧，則由稱為「奧巴」的國王統治。',
{set:'hau:hausa;ben:edo'});
e('kanem','coast',{y:1387,approx:1},'njimi','bor','','Kanem–Bornu Empire|加涅姆－博爾努帝國;Sayfawa dynasty|賽法瓦王朝','A dynasty moves house|王朝搬家',
'East of Lake Chad the Sayfawa kings have ruled Kanem since about the 11th century, selling slaves north to Libya. The Bulala, a rival people, kill one king after another. Around 1387 the court flees across the lake to Bornu and starts again; the family will rule there until 1846.',
'查德湖以東，賽法瓦王室約從十一世紀起統治加涅姆，向北賣奴隸到利比亞。敵對的布拉拉人接連殺死幾位國王，約 1387 年王室越湖逃到博爾努重起爐灶，此後一直統治到 1846 年。',
{r:[r('bor','Sayfawa court|賽法瓦王室','njimi','ngaz')],set:'loc:kane;bor:born'});
e('tuareg','song',{y:1433,approx:1},'timb','tua mal','','Timbuktu|廷巴克圖;Mali Empire','Mali lets go of the desert|馬利放開沙漠',
'Mali’s royal houses fight over the throne. Mossi horsemen raid Timbuktu, Gao has already stopped paying, and the Tuareg, who founded Timbuktu as a camp about three centuries earlier, take it back. Mali survives as a smaller kingdom in the south for two hundred years more.',
'馬利王室爭奪大位。莫西騎兵洗劫廷巴克圖，加奧早已停止納貢；約三百年前以營地形式建立廷巴克圖的圖阿雷格人，把它收了回去。馬利退守南方，成為小國，又撐了兩百年。',
{r:[r('tua','Tuareg|圖阿雷格人',[19.5,-1.5],'timb')],set:'tua:bend mrw waga;son:gaor;loc:sene'});
A.S.events.splice(A.S.events.findIndex(x=>x.id==='ife'),0,...A.S.events.splice(A.S.events.findIndex(x=>x.id==='kanem'),1));
e('sunni','song',{y:1468},'timb','son tua','ali','Sunni Ali|桑尼‧阿里;Songhai Empire|桑海帝國','Sunni Ali’s river fleet|桑尼‧阿里的河上艦隊',
'The king of Gao never loses a battle. With cavalry and war canoes he takes Timbuktu in 1468 and, after a long siege, the rich market town of Djenné. He kills scholars of Timbuktu whom he accuses of helping the Tuareg, so the chronicles written there call him a monster. Ordinary people remember a magician-king.',
'加奧國王從未打過敗仗。他靠騎兵與戰船，1468 年攻下廷巴克圖，又經長期圍城拿下富庶的商城傑內。他指控廷巴克圖學者勾結圖阿雷格人而加以殺害，因此當地史書把他寫成惡魔；民間記得的，則是一位會法術的國王。',
{r:[r('son','ali','gao','timb','jenne')],set:'son:bend'});
e('elmina','coast',{y:1482},'elmina','pt ben','','Elmina Castle|埃爾米納城堡;Portuguese Gold Coast|葡屬黃金海岸;Kingdom of Benin','The sea opens a back door|大海開了後門',
'Portuguese caravels feel their way down the coast looking for the gold without the Sahara. At Elmina they build a stone castle, brought ready-cut from Lisbon, and buy so much gold that caravans feel it. They also begin to buy people, first for the sugar islands, then for America.',
'葡萄牙帆船沿海岸摸索南下，想繞過撒哈拉直接取得黃金。他們在埃爾米納用里斯本預先切好的石材築起城堡，買走大量黃金，連駱駝商隊都受影響。他們也開始買人，先送往甘蔗島，再送往美洲。',
{r:[r('pt','Portuguese caravels|葡萄牙帆船','lisbon',[20,-19],[7,-14],'elmina')]});
e('askia','song',{y:1493},'gao','son','askia','Askia Muhammad I|阿斯基亞‧穆罕默德;Songhai Empire;Sankoré Madrasah|桑科雷經學院','Askia Muhammad and the books of Timbuktu|阿斯基亞‧穆罕默德與廷巴克圖的書',
'A general overthrows Sunni Ali’s son and makes himself respectable by a pilgrimage to Mecca with 300,000 pieces of gold. He divides the empire into provinces with governors, sets standard weights and honours scholars. His armies reach the Hausa cities and Agadez. In Timbuktu jurists teach at Sankoré and private libraries fill with manuscripts.',
'一位將軍推翻桑尼‧阿里之子，帶著三十萬枚金幣到麥加朝聖，替自己取得正統。他分省設官、統一度量衡、禮遇學者，軍隊遠及豪薩諸城與阿加德茲。廷巴克圖的法學家在桑科雷講學，私人藏書樓堆滿手抄本。',
{r:[r('son','askia','gao',[17,7.9]),r('son','askia','gao','walata')],set:'son:waga air',works:[w('Description of Africa (1550)|《非洲記述》（1550）','Leo Africanus|利奧‧阿非利加努斯','He visited around 1510 and reported that in Timbuktu manuscripts from Barbary brought more profit than any other goods.','他約 1510 年到訪，說廷巴克圖從北非運來的手抄本，比任何貨物都更賺錢。','Timbuktu')]});
e('benin','coast',{y:1500,approx:1},'benin','ben pt','ewu','Ewuare|埃瓦雷;Kingdom of Benin;Benin Bronzes|貝寧青銅器;Walls of Benin|貝寧城牆','Benin, city of brass|黃銅之城貝寧',
'Ewuare and his sons have made Benin the strongest state of the southern forest, with a capital of broad straight streets inside miles of earthworks. Guild craftsmen cast brass plaques of kings, warriors and Portuguese with long noses. Benin sells pepper and cloth, and for long periods refuses to sell its own men.',
'埃瓦雷父子把貝寧打造成南方森林最強的國家，都城街道寬直，外有綿延的土壘。行會工匠鑄造黃銅飾板，刻著國王、戰士與長鼻子的葡萄牙人。貝寧賣胡椒與布匹，並曾長期拒絕出售本國男子。');
e('tondibi','song',[1591,3,13],'tondibi','sad son','judar','Battle of Tondibi|通迪比戰役;Judar Pasha|朱達爾帕夏;Battle of Tondibi|通迪比戰役','Tondibi: gunpowder crosses the desert|通迪比：火藥越過沙漠',
'Ahmad al-Mansur of Morocco wants the gold. He sends Judar, a eunuch born in Spain, with about 4,000 men and English cannon over the Sahara. The Songhai, perhaps ten times as many, drive cattle at them; the guns turn the cattle round. Gao, Timbuktu and Djenné fall. But the Moroccans never find the mines, and nobody can again keep the roads safe.',
'摩洛哥的艾哈邁德‧曼蘇爾想要黃金，派出生於西班牙的宦官朱達爾，率約四千人帶著英國火砲穿越撒哈拉。桑海軍可能多達十倍，趕著牛群衝陣，槍砲聲卻把牛嚇得掉頭。加奧、廷巴克圖、傑內相繼陷落。但摩洛哥人始終沒找到金礦，此後再也沒有人能維持商路平安。',
{r:[r('sad','judar','marra','taghaza','tondibi','timb')],set:'sad:bend gaor;tua:waga air'});
A.S.note('tondibi','A Songhai prince holds out downriver in Dendi.','桑海王子則退守下游的登迪，繼續抵抗。');
e('baba','song',{y:1594},'timb','sad','','Ahmad Baba al-Timbukti|艾哈邁德‧巴巴;Timbuktu;Tarikh al-Sudan|蘇丹史','The scholars in chains|戴上鎖鏈的學者',
'The occupiers march Timbuktu’s leading families to Marrakesh. The jurist Ahmad Baba complains that he has lost 1,600 books and that his was one of the smaller libraries. Asked about slavery, he writes that being black is no reason to be enslaved, only unbelief. Within two generations the Moroccan soldiers’ sons rule Timbuktu for themselves.',
'占領軍把廷巴克圖的名門望族押往馬拉喀什。法學家艾哈邁德‧巴巴抱怨失去一千六百冊書，還說自家藏書算少的。有人問起奴隸制，他答道：膚色黑不能成為奴役的理由，只有不信教才是。不到兩代，摩洛哥士兵的子孫便在廷巴克圖自立門戶。',
{r:[r('sad','Captive scholars|被押解的學者','timb','taghaza','marra')]});
e('alooma','slave',{y:1600,approx:1},'ngaz','bor hau','idrisa','Idris Alooma|伊德里斯‧阿盧馬;Kanem–Bornu Empire','Bornu’s golden age|博爾努的盛世',
'While Songhai falls, Bornu rises. Idris Alooma hires Turkish musketeers, uses camels in the desert and boats on the lake, builds brick mosques and recovers Kanem. The Hausa cities pay him tribute. His chief imam wrote the story of the campaigns, so we know them day by day.',
'桑海衰亡，博爾努興起。伊德里斯‧阿盧馬聘用土耳其火槍手，沙漠用駱駝、湖上用船，蓋起磚造清真寺，並收復加涅姆，豪薩諸城向他納貢。他的大伊瑪目把戰事寫成書，我們才得以逐日了解。',
{r:[r('bor','idrisa','ngaz','njimi')],set:'bor:kane'});
e('asante','slave',{y:1701},'kumasi','asa','osei','Asante Empire|阿散蒂帝國;Osei Tutu|奧塞‧圖圖;Golden Stool|金凳子','The Golden Stool|金凳子',
'The states around Kumasi are tired of paying Denkyira. Osei Tutu unites them, and his priest Okomfo Anokye is said to have called a golden stool down from the sky, holding the soul of the nation. After beating Denkyira in 1701 Asante controls the gold, sells captives to the coast for guns, and spreads over most of today’s Ghana.',
'庫馬西一帶各邦受夠了向登基拉納貢。奧塞‧圖圖把它們團結起來，相傳祭司奧孔佛‧阿諾奇從天上召來一張金凳子，裡面住著民族的靈魂。1701 年擊敗登基拉後，阿散蒂掌握黃金，把戰俘賣到海岸換槍，擴張到今日迦納大半。',
{r:[r('asa','osei','kumasi','elmina')],set:'asa:asar'});
e('dahomey','slave',{y:1727},'ouidah','dah oyo','agaja','Dahomey|達荷美;Agaja|阿加賈;Oyo Empire|奧約帝國;Dahomey Amazons|達荷美女戰士','Dahomey takes the slave port|達荷美奪下奴隸港',
'King Agaja of Dahomey captures the harbour of Whydah, the busiest slaving port on the coast. His palace guard includes women soldiers. To the east the cavalry of Oyo is stronger still and makes Dahomey pay tribute for a century. Between them they send away hundreds of thousands of people; Europeans call this shore the Slave Coast.',
'達荷美國王阿加賈奪下海岸最繁忙的奴隸港維達，宮廷衛隊中有女戰士。東邊奧約的騎兵更強，逼達荷美納貢一百年。兩國賣走數十萬人，歐洲人把這段海岸叫做「奴隸海岸」。',
{r:[r('dah','agaja','abomey','ouidah'),r('oyo','Oyo cavalry|奧約騎兵','oyo','abomey')],set:'dah:dahr;oyo:yoru'});
e('slave','slave',{y:1780,approx:1},'goree','loc uk fr pt','','Atlantic slave trade|大西洋奴隸貿易;Middle Passage|中央航線;Olaudah Equiano|艾奎亞諾','The Atlantic slave trade at its height|大西洋奴隸貿易的高峰',
'From the 16th century to the 19th about 12.5 million Africans are put on ships and about 10.7 million survive the crossing. Most come from West Africa and Angola, and most are captured by other Africans in war or raids and sold for cloth, guns and rum. In the 1780s some 80,000 leave each year. Whole regions lose their young.',
'十六到十九世紀，約一千二百五十萬非洲人被送上船，約一千零七十萬人活著抵達。多數來自西非與安哥拉，且多由其他非洲人在戰爭或劫掠中俘虜，賣出換取布匹、槍枝與蘭姆酒。1780 年代，每年約八萬人被運走，許多地區失去整代青年。',
{r:[r('uk','Slave ships|奴隸船','ouidah',[2,-10],[4,-24]),r('fr','Slave ships|奴隸船','goree',[13,-26])],works:[w('The Interesting Narrative (1789)|《艾奎亞諾自述》（1789）','Olaudah Equiano|艾奎亞諾','A former slave who bought his freedom describes the stench below deck and his fear that the white men would eat him. His book helped the campaign for abolition.','這位贖身的前奴隸描寫船艙惡臭，以及他以為白人要把自己吃掉的恐懼。此書推動了廢奴運動。','The Interesting Narrative of the Life of Olaudah Equiano|艾奎亞諾自述')]});
e('sokoto','jihad',{y:1808},'sokoto','jih hau bor','usman','Sokoto Caliphate|索科托哈里發國;Usman dan Fodio|烏斯曼‧丹‧福迪奧;Fulani War|富拉尼戰爭','A scholar’s revolution|學者的革命',
'Usman dan Fodio, a Fulani teacher, preaches against Hausa kings who overtax the poor and mix Islam with old rites. When one tries to have him killed in 1804 he flees and is chosen commander of the faithful. By 1808 the Hausa cities are his. Sokoto becomes the largest state in 19th-century Africa, literate, orderly, and worked by a huge number of slaves.',
'富拉尼教師烏斯曼‧丹‧福迪奧抨擊豪薩諸王苛待窮人、把伊斯蘭教與舊俗混雜。1804 年一位國王想殺他，他出逃後被推為信士的長官。到 1808 年，豪薩諸城盡歸其手。索科托成為十九世紀非洲最大的國家，識字、有秩序，也靠大量奴隸勞動。',
{r:[r('jih','usman','sokoto','zaria','kano'),r('jih','Fulani army|富拉尼軍','kano','ngaz')],set:'jih:hausa adam'});
A.S.note('sokoto','Later its horsemen also bring down Oyo; Bornu fights them off.','其騎兵後來也拖垮了奧約，博爾努則把他們擋了下來。');
e('freetown','jihad',{y:1808},'freetown','uk','','Freetown|自由城;West Africa Squadron|西非分艦隊;Slave Trade Act 1807|1807 年廢除奴隸貿易法;Krio people|克里奧人','Britain changes sides|英國改變立場',
'Black Americans who had fought for Britain settle Freetown in 1792. In 1807 Britain, till then the biggest carrier, bans the slave trade; the next year Freetown becomes a crown colony and base for a naval patrol. Over about sixty years it stops some 1,600 ships and lands 150,000 freed people, but far more get past.',
'曾替英國作戰的美洲黑人 1792 年定居自由城。原本運奴最多的英國，1807 年禁止奴隸貿易，次年自由城成為直轄殖民地與巡邏艦隊基地。約六十年間攔下約一千六百艘船，解救十五萬人上岸，漏網的則多得多。',
{set:'uk:sler'});
A.S.note('freetown','The map colours all of today’s Sierra Leone; until 1896 the colony was only the peninsula.','地圖以今日整個獅子山著色，實際上 1896 年以前殖民地只有半島一角。');
e('liberia','jihad',[1847,7,26],'monrovia','lbr','','Liberia|賴比瑞亞;American Colonization Society|美國殖民協會;Joseph Jenkins Roberts|約瑟夫‧羅伯茲','Liberia, a republic of freed Americans|賴比瑞亞：美國自由黑人的共和國',
'White Americans who do not want free black neighbours pay for ships to Africa from 1822. Many settlers die of fever. In 1847 they declare a republic with a flag like the American one. They call themselves Americo-Liberians, build houses with verandas and keep the peoples of the interior out of power for 133 years. It will end in blood.',
'不想與自由黑人為鄰的美國白人，從 1822 年起出錢把他們送到非洲，許多移民死於熱病。1847 年他們宣布成立共和國，國旗仿照美國。這群「美裔賴比瑞亞人」蓋起帶迴廊的房子，把內陸各族排除在權力之外長達一百三十三年，結局是流血。',
{r:[r('lbr','Settlers from America|來自美國的移民',[11,-26],'monrovia')],set:'lbr:libe'});
e('umar','jihad',{y:1861},'segou','tou fr','umar','El Hadj Umar Tall|奧馬爾‧塔勒;Toucouleur Empire|圖庫洛爾帝國;Louis Faidherbe|費德爾布','Another holy war, and a French governor|另一場聖戰，與一位法國總督',
'Back from Mecca, El Hadj Umar Tall raises an army on the upper Senegal. In 1857 he fails to take the French fort of Médine, defended by a mixed-race trader, Paul Holle, and turns east. He takes Ségou in 1861 and Hamdullahi in 1862, dies in a revolt in 1864, and leaves an empire his son can barely hold. On the coast Governor Faidherbe pushes up the Senegal.',
'奧馬爾‧塔勒從麥加歸來，在塞內加爾河上游募兵。1857 年他攻打混血商人保羅‧奧勒守衛的法國要塞梅迪內不克，轉而向東，1861 年取塞古，1862 年取哈姆杜拉希，1864 年死於叛亂，留下兒子難以掌控的帝國。海岸這邊，總督費德爾布正沿塞內加爾河推進。',
{r:[r('tou','umar',[11.3,-10.7],'medine','segou','hamd'),r('fr','Faidherbe|費德爾布','stlouis','medine')],set:'tou:mand bend;fr:sene;tua:gaor'});
A.S.note('umar','The Moroccan garrison families had long since lost Timbuktu and Gao to the Tuareg, and Umar’s men hold the bend only briefly.','摩洛哥駐軍後裔早已把廷巴克圖與加奧輸給圖阿雷格人；奧馬爾的人馬也只短暫控制河灣。');
e('kumasi74','conq',[1874,2,4],'kumasi','uk asa','','Third Anglo-Ashanti War|第三次英國阿散蒂戰爭;Gold Coast (British colony)|英屬黃金海岸','Kumasi is burned|庫馬西大火',
'Asante and Britain have fought over the coast since the 1820s; a British governor’s skull was once made into a drinking cup. In 1874 Garnet Wolseley marches inland with quinine, artillery and journalists, blows up the stone palace and goes home. The coast becomes a colony. Asante’s subject peoples break away.',
'阿散蒂與英國從 1820 年代起就為海岸交戰，一位英國總督的頭骨還被做成酒杯。1874 年，沃爾斯利帶著奎寧、大砲與記者深入內陸，炸毀石造王宮後撤回。海岸成為殖民地，阿散蒂的屬邦紛紛脫離。',
{r:[r('uk','Wolseley|沃爾斯利','capec','kumasi')],set:'uk:gold'});
e('berlin','conq',{y:1885},'lagos','uk fr ger pt','','Berlin Conference|柏林會議;Scramble for Africa|瓜分非洲;Royal Niger Company|皇家尼日公司;Togoland|多哥蘭','The rush for the coast|海岸爭奪戰',
'In 1884 a German gunboat raises flags in Togo and Cameroon and everyone hurries. At Berlin the powers agree that a claim needs real occupation. Britain, in Lagos since 1861, gives the lower Niger to a trading company whose monopoly ruins the palm-oil merchants of Brass; they storm its depot in 1895.',
'1884 年，一艘德國砲艇在多哥與喀麥隆升起國旗，各國爭先恐後。柏林會議約定，主張領土須有實際占領。1861 年就進駐拉哥斯的英國，把尼日河下游交給一家公司專賣，布拉斯的棕櫚油商人因此破產，1895 年攻打公司倉庫。',
{r:[r('ger','SMS Möwe|德國砲艇海鷗號',[4.5,-3],[6.1,1.3])],set:'ger:togo;uk:igbo;pt:gbis'});
e('samori','conq',{y:1886},'bissand','sam fr tou','samori','Samori Ture|薩摩里‧杜爾;Wassoulou Empire|瓦蘇魯帝國;Mandingo Wars|曼丁哥戰爭','Samori, the French army’s hardest enemy|薩摩里，法軍最難纏的對手',
'To free his mother, taken in a raid, the trader Samori Ture became a soldier. By the 1880s he has an empire on the upper Niger with smiths who can copy repeating rifles. The French reach Bamako in 1883. He signs treaties, breaks them, and when pressed moves his whole state eastward, burning everything behind him.',
'商人薩摩里‧杜爾當年為贖回被擄的母親而從軍，1880 年代已在尼日河上游建立帝國，鐵匠能仿造連發步槍。1883 年法軍抵達巴馬科。他締約又毀約，被逼急了就把整個國家往東遷，沿途燒光一切。',
{r:[r('sam','samori','bissand','bamako'),r('fr','French army|法軍','medine','bamako')],set:'sam:mand'});
e('segou','conq',{y:1894,m:1},'timb','fr tou tua','','French Sudan|法屬蘇丹;Toucouleur Empire;Timbuktu','Archinard and the race to Timbuktu|阿希納爾與奔向廷巴克圖的競賽',
'Officers in the field conquer first and tell Paris later. Colonel Archinard takes Ségou in 1890 and sends its library to France. In January 1894 a column reaches Timbuktu; Tuareg wipe out one of its camps at night, commander included. The famous city turns out to be small, brown and poor.',
'前線軍官先打再報告巴黎。阿希納爾上校 1890 年攻下塞古，把當地藏書運回法國。1894 年 1 月，一支縱隊抵達廷巴克圖，其中一處營地遭圖阿雷格人夜襲，連指揮官在內全滅。聞名已久的城市，原來又小又土又窮。',
{r:[r('fr','Archinard|阿希納爾','bamako','segou','jenne','timb')],set:'fr:bend waga'});
e('dahom94','conq',{y:1894,m:1,d:15},'abomey','fr dah','beh','Second Franco-Dahomean War|第二次法國達荷美戰爭;Béhanzin|貝漢津;Dahomey Amazons','The women soldiers’ last war|女戰士的最後一戰',
'King Béhanzin of Dahomey fights the French with new German rifles and several thousand women soldiers. Foreign Legionnaires write home that the women are as brave as any men they have met. He burns his own palace rather than surrender it, gives himself up in January 1894 and dies in exile.',
'達荷美國王貝漢津以新式德國步槍與數千名女戰士迎戰法軍。外籍兵團士兵在家書裡說，這些女子勇敢不輸任何男人。他寧可燒掉王宮也不願交出，1894 年 1 月投降，後來死在流放地。',
{r:[r('fr','Colonel Dodds|多茲上校',[6.4,2.6],'abomey')],set:'fr:dahr civ fout'});
A.S.note('dahom94','By now France has also declared colonies in Guinea and Ivory Coast, each at first a few forts and treaties.','此時法國也已宣布幾內亞與象牙海岸為殖民地，起初都只有幾座堡壘與幾紙條約。');
e('benin97','conq',{y:1897,m:2,d:18},'benin','uk ben','','Benin Expedition of 1897|1897 年貝寧遠征;Benin Bronzes','Benin is sacked, and its bronzes sold|貝寧遭洗劫，青銅器被賣掉',
'A British party walks to Benin during a festival when the oba has asked them to stay away, and most are killed. Six weeks later 1,200 marines burn the city. Thousands of brass and ivory works are auctioned to pay for the trip and land in museums from London to Berlin. Germany began giving its share back in 2022.',
'貝寧國王在節慶期間請英國人不要來，一支隊伍仍執意前往，多數被殺。六週後，一千二百名陸戰隊員燒毀城市，數千件銅器與象牙拍賣抵充軍費，散入倫敦到柏林的博物館。德國從 2022 年起開始歸還。',
{r:[r('uk','British marines|英國陸戰隊',[5.5,5],'benin')],set:'uk:edo yoru'});
e('samori98','conq',[1898,9,29],'civ98','fr sam','samori','Samori Ture;Wassoulou Empire;Voulet–Chanoine Mission|武萊－沙諾萬遠征','Samori is captured|薩摩里被俘',
'After sixteen years of war Samori is surprised at breakfast and exiled to Gabon, where he dies in 1900. In 1899 two French captains, Voulet and Chanoine, burn their way across Niger so cruelly that Paris sends a colonel to stop them; they shoot him and are killed by their own soldiers. Mossi country has been taken in 1896.',
'抗戰十六年後，薩摩里在早餐時遭突襲被俘，流放加彭，1900 年去世。1899 年，法國上尉武萊與沙諾萬一路燒殺橫越尼日，殘暴到巴黎派上校制止，兩人竟射殺上校，最後死於自己士兵之手。莫西地區則已在 1896 年失陷。',
{r:[r('fr','Captain Gouraud|古羅上尉',[8.4,-6.5],'civ98'),r('fr','Voulet and Chanoine|武萊與沙諾萬','segou',[13.5,2.1],[13.8,8.9])],set:'fr:mand mossi gaor'});
e('yaa','conq',{y:1900},'kumasi','asa uk','yaa','War of the Golden Stool|金凳子戰爭;Yaa Asantewaa|雅阿‧阿散蒂娃','“Bring me the Golden Stool”|「把金凳子拿來給我坐」',
'Britain has already deported King Prempeh. Now Governor Hodgson demands the Golden Stool to sit on. The chiefs hesitate; Yaa Asantewaa, queen mother of Ejisu, says that if the men will not fight, the women will. Kumasi is besieged for months. Asante is annexed in 1901. The British never find the stool.',
'英國已放逐國王普倫佩，總督霍奇森又要求交出金凳子讓他坐。酋長們遲疑不決，埃吉蘇太后雅阿‧阿散蒂娃說：男人不打，就由女人來打。庫馬西被圍數月。1901 年阿散蒂遭兼併，但英國人始終沒找到那張凳子。',
{r:[r('uk','Relief column|英國援軍','capec','kumasi')],set:'uk:asar gup'});
e('sokoto03','conq',[1903,7,27],'burmi','uk jih','lug','Pacification of Northern Nigeria|平定北奈及利亞;Sokoto Caliphate;Frederick Lugard, 1st Baron Lugard|盧吉','The end of the caliphate|哈里發國的終結',
'Lugard has a few thousand African soldiers, British officers and Maxim guns. Kano’s walls, up to 15 metres high, fall to artillery in a day in February 1903; Sokoto follows in March. The fleeing caliph is killed at Burmi in July with some 600 followers. Lugard keeps the emirs and governs through them, a cheap system he calls indirect rule. West Africa, except Liberia, is now European.',
'盧吉只有數千名非洲士兵、一批英國軍官與馬克沁機槍。1903 年 2 月，卡諾高達十五公尺的城牆在砲火下一天就被攻破，3 月索科托跟著失守。出逃的哈里發 7 月在布爾米陣亡，約六百名追隨者同死。盧吉保留各地酋長，透過他們治理，這套省錢的辦法叫「間接統治」。至此西非除賴比瑞亞外，全歸歐洲人。',
{r:[r('uk','lug',[7.8,6.7],'zaria','kano','sokoto'),r('jih','Caliph Attahiru|哈里發阿塔希魯','sokoto','burmi')],set:'uk:hausa adam born;fr:kane air mrw',works:[w('Things Fall Apart (1958)|《分崩離析》（1958）','Chinua Achebe|阿契貝','In an Igbo village at about this time, missionaries and a district officer arrive. The most read African novel ends with the officer planning a chapter on it all, then deciding a paragraph will do.','約在此時，傳教士與殖民官來到一座伊博村落。這部讀者最多的非洲小說結尾，殖民官本想為此寫一章，後來覺得一段就夠了。','Things Fall Apart|分崩離析')]});
A.pl([['civ98',7.4,-7.55,'Guélémou|蓋萊穆']]);
A.write('sahel',{title:'West African Empires Atlas|西非古帝國地圖',short:'West African empires|西非古帝國',sub:'Ghana, Mali, Songhai and the kingdoms of the coast (c. 830–1903): gold, salt, books, slaves, and the European conquest|迦納、馬利、桑海與沿海諸國（約 830–1903）：黃金、鹽、書本、奴隸，與歐洲人的征服',accent:'#d4783a',focus:[20,28],bbox:[0,37,-22,42],
views:[['all','All West Africa|全圖',[3,25,-18,17]],['mali','Upper Niger|尼日河上中游',[9,20,-14,4]],['coast','Forest coast|森林與海岸',[3.5,13,-14,10]],['chad','Hausaland and Lake Chad|豪薩與查德湖',[6,17,2,18]]],
labels:[[24,2,'Sahara|撒哈拉'],[7,-17,'Atlantic Ocean|大西洋','sea'],[2.5,3,'Gulf of Guinea|幾內亞灣','sea'],[31,-6.5,'Morocco|摩洛哥']],
phases:[['gold','#c9a227','Ghana|迦納','c. 830–1076'],['mali','#d4783a','Mali|馬利','c. 1203–1353'],['coast','#b0563c','Forest and coast|森林與海岸','c. 1387–1500'],['song','#2f7d6a','Songhai|桑海','c. 1433–1594'],['slave','#5a3f8f','The slave trade|奴隸貿易','c. 1600–1780'],['jihad','#1f8a5a','Holy wars and returnees|聖戰與歸來者','1808–1861'],['conq','#3b5a9a','European conquest|歐洲征服','1874–1903']],
intro:['For a thousand years the wealth of West Africa went north across the desert, and the empires stood on the river where forest gold met Saharan salt. When ships came, the trade turned round to face the sea, and what the ships wanted most was people.|一千年間，西非的財富往北穿越沙漠，帝國就建在森林黃金與沙漠鹽交會的河上。船來了之後，貿易掉頭面向大海，而船最想要的是人。','Peoples who lived without kings are shown in grey. That does not mean empty land.|沒有國王的地方以灰色標示，不代表無人居住。'],
caveats:['Much of the story before 1500 rests on Arab writers, some of whom never went there, and on oral tradition written down much later.|1500 年以前多靠阿拉伯作者的記述，有些人從未到過當地；另一部分來自很晚才寫下的口述傳統。'],
power:['Why did the empires fall?|帝國為什麼衰落？','Mali and Songhai lived by keeping a long road safe. Each fell when rival princes fought at home and someone at the desert’s edge took the road away.|馬利與桑海靠維持一條長路的平安為生。兩者的敗亡如出一轍：王室內鬥，沙漠邊緣的人趁機奪走商路。','In the 19th century new states rose, but steamships, quinine and machine guns arrived within one generation. African rulers fought hard, rarely together.|十九世紀又有新國家興起，但汽船、奎寧與機槍在一代人之內全來了。非洲統治者奮力抵抗，卻很少並肩作戰。']});
