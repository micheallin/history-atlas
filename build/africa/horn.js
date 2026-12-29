const A=require('./af.js')();const {e,w,r,u,flag}=A;
A.fac([
['loc','#b3a999','部','Pastoral and farming peoples|各地農牧民族','Local peoples|當地各族'],
['aks','#a8561f','阿','Ezana and Kaleb (Aksum)|埃札納與卡列布（阿克蘇姆）','Aksum|阿克蘇姆'],
['zag','#8a7a3a','札','Lalibela (Zagwe dynasty)|拉利貝拉（札格維王朝）','Zagwe|札格維'],
['eth','#c9a227',flag('h','#078930 #fcdd09 #da121a'),'The Solomonic emperors, Amda Seyon to Haile Selassie|所羅門王朝，從安達‧西永到海爾‧塞拉西（衣索比亞）','Ethiopia|衣索比亞'],
['adal','#2f7d4f','阿','Ahmad Gran (Adal and the Muslim sultanates)|艾哈邁德‧格蘭（阿達爾與穆斯林諸邦）','Adal|阿達爾'],
['orom','#b0563c','奧','Oromo clans|奧羅莫各部','Oromo|奧羅莫'],
['som','#4f8fae',flag('h','#4189dd','<path d="M50 32L55 46H70L58 55L62 69L50 60L38 69L42 55L30 46H45Z" fill="#fff"/>'),'Somali clans and sultans; later Siad Barre (Somalia)|索馬利各部族與蘇丹；後為西亞德‧巴雷（索馬利亞）','Somalis|索馬利人'],
['ott','#9a4a4a','鄂','Ottomans, then Egyptians (Red Sea coast)|鄂圖曼，後為埃及（紅海岸）','Ottomans and Egypt|鄂圖曼與埃及'],
['it','#5f9e3f',flag('v','#009246 #ffffff #ce2b37'),'Baratieri to Mussolini (Italy)|巴拉蒂耶里到墨索里尼（義大利）','Italy|義大利'],
['uk','#7c6f9c','英','Napier and the governors (Britain)|納皮爾與歷任總督（英國）','Britain|英國'],
['fr','#3b5a9a',flag('v','#0055a4 #ffffff #ef4135'),'French Somaliland / Djibouti|法屬索馬利蘭／吉布地','France / Djibouti|法國／吉布地'],
['derg','#a8322d','德','Mengistu Haile Mariam (the Derg)|門格斯圖（德格軍政府）','The Derg|德格'],
['eri','#1f7a6a',flag('h','#12ad2b #4189dd','<path d="M4 16L96 50L4 84Z" fill="#ea0437"/>'),'Isaias Afwerki (Eritrea)|伊薩亞斯（厄利垂亞）','Eritrea|厄利垂亞'],
['tplf','#d4783a','提','Meles, then Debretsion (Tigray, TPLF)|梅萊斯與德布雷齊翁（提格雷人民解放陣線）','Tigray (TPLF)|提格雷'],
['fde','#8fae3a',flag('h','#078930 #fcdd09 #da121a','<circle cx="50" cy="50" r="14" fill="#0f47af"/>'),'Meles to Abiy Ahmed (Federal Ethiopia)|梅萊斯到阿比（衣索比亞聯邦）','Ethiopia (federal)|衣索比亞（聯邦）'],
['aid','#8f5fae','軍','Aidid and the warlords|艾迪德與各路軍閥','Warlords|軍閥'],
['shab','#2a2a2a','青','Al-Shabaab|青年黨','Al-Shabaab|青年黨'],
['sld','#5f9e6f',flag('h','#006c35 #ffffff #d21034'),'Egal to Abdirahman Irro (Somaliland)|埃加勒到阿卜迪拉赫曼（索馬利蘭）','Somaliland|索馬利蘭'],
['fano','#8a5a2b','法','Fano (Amhara militias)|法諾（阿姆哈拉民兵）','Fano|法諾']]);
A.per([
['ezana','aks','Ezana|埃札納','4th c.','First Christian king of Aksum|阿克蘇姆首位基督徒國王'],
['kaleb','aks','Kaleb|卡列布','6th c.','King who invaded Yemen|出兵葉門的國王'],
['lali','zag','Lalibela|拉利貝拉','r. c. 1181–1221','King of the rock churches|岩石教堂之王'],
['amda','eth','Amda Seyon I|安達‧西永一世','r. 1314–1344','Emperor who doubled the empire|大幅擴張帝國的皇帝'],
['gran','adal','Ahmad ibn Ibrahim (Gran)|艾哈邁德‧格蘭','c. 1506–1543','“The left-handed”, conqueror of the highlands|「左撇子」，征服高原的將領'],
['gela','eth','Gelawdewos|格拉德沃斯','r. 1540–1559','Emperor who recovered the realm|收復國土的皇帝'],
['theo','eth','Tewodros II|特沃德羅斯二世','r. 1855–1868','Reunifier who shot himself at Magdala|統一國家、於馬格達拉自盡的皇帝'],
['yoh','eth','Yohannes IV|約翰尼斯四世','r. 1871–1889','Emperor killed fighting the Mahdists|死於對馬赫迪軍作戰的皇帝'],
['menelik','eth','Menelik II|孟尼利克二世','r. 1889–1913','Victor of Adwa|阿杜瓦的勝利者'],
['taytu','eth','Taytu Betul|泰圖皇后','c. 1851–1918','Empress and commander|皇后兼指揮官'],
['hassan','som','Mohammed Abdullah Hassan|穆罕默德‧阿卜杜拉‧哈桑','1856–1920','Poet and Dervish leader|詩人、德爾維希運動領袖'],
['haile','eth','Haile Selassie|海爾‧塞拉西','1892–1975','Last emperor of Ethiopia|衣索比亞末代皇帝'],
['bado','it','Pietro Badoglio|巴多格里奧','1871–1956','Italian commander in 1936|1936 年義軍統帥'],
['meng','derg','Mengistu Haile Mariam|門格斯圖','born 1937','Dictator, 1977–91|1977–91 年獨裁者'],
['barre','som','Siad Barre|西亞德‧巴雷','c. 1919–1995','Ruler of Somalia, 1969–91|1969–91 年統治索馬利亞'],
['isaias','eri','Isaias Afwerki|伊薩亞斯','born 1946','President of Eritrea since 1993|1993 年起的厄利垂亞總統'],
['meles','tplf','Meles Zenawi|梅萊斯','1955–2012','Rebel leader, then prime minister|由反抗軍領袖成為總理'],
['aidid','aid','Mohamed Farrah Aidid|艾迪德','1934–1996','Warlord hunted by the Americans|美軍追捕的軍閥'],
['abiy','fde','Abiy Ahmed|阿比','born 1976','Prime minister since 2018|2018 年起的總理'],
['debre','tplf','Debretsion Gebremichael|德布雷齊翁','born 1964','Leader of the TPLF|提格雷人民解放陣線主席']]);
A.pl([
['aksum',14.13,38.72,'Aksum|阿克蘇姆'],['adulis',15.26,39.66,'Adulis|阿杜利斯'],['zafar',14.21,44.4,'Zafar (Yemen)|扎法爾（葉門）'],['lalibela',12.03,39.04,'Lalibela|拉利貝拉'],['harar',9.31,42.13,'Harar|哈勒爾'],['zeila',11.35,43.47,'Zeila|塞拉'],['shimbra',8.7,39.2,'Shimbra Kure|辛布拉庫雷','battle'],['wayna',12.1,37.6,'Wayna Daga|瓦伊納達加','battle'],['massawa',15.61,39.45,'Massawa|馬薩瓦'],['gondar',12.6,37.47,'Gondar|貢德爾'],['magdala',11.37,39.27,'Magdala|馬格達拉','battle'],['gallabat',12.97,36.16,'Gallabat (Metemma)|加拉巴特','battle'],['adwa',14.16,38.9,'Adwa|阿杜瓦','battle'],['addis',9.02,38.75,'Addis Ababa|阿迪斯阿貝巴'],['taleh',9.15,48.42,'Taleh|塔萊'],['asmara',15.34,38.93,'Asmara|阿斯瑪拉'],['walwal',7.05,45.4,'Walwal|瓦爾瓦爾'],['maychew',12.78,39.54,'Maychew|邁丘','battle'],['mogadishu',2.04,45.34,'Mogadishu|摩加迪休'],['djibouti',11.59,43.15,'Djibouti|吉布地'],['jijiga',9.35,42.8,'Jijiga|吉吉加'],['hargeisa',9.56,44.06,'Hargeisa|哈爾格薩'],['berbera',10.44,45.01,'Berbera|柏培拉'],['afabet',16.2,38.69,'Afabet|阿法貝特','battle'],['badme',14.73,37.8,'Badme|巴德梅','battle'],['mekelle',13.5,39.47,'Mekelle|默克萊'],['baidoa',3.12,43.65,'Baidoa|拜多阿'],['kismayo',-0.36,42.55,'Kismayo|基斯馬尤'],['garowe',8.4,48.48,'Garowe|加羅韋'],['lasanod',8.48,47.36,'Las Anod|拉斯阿諾德'],['adigrat',14.28,39.46,'Adigrat|阿迪格拉特'],['khartoum',15.6,32.53,'Khartoum|喀土穆'],['geneva',46.2,6.14,'Geneva|日內瓦'],['wollo',11.13,39.63,'Dessie (Wollo)|德塞（沃洛）']]);
A.rg([
['tig','loc','Tigray|提格雷',[13.8,38.9],'ETH:Tigray'],
['erh','loc','Eritrean highlands and west|厄利垂亞高原與西部',[15.4,37.6],'ERI:Anseba;Debub;Gash-Barka;Maekel'],
['erc','loc','Eritrean coast|厄利垂亞海岸',[14.6,40.9],'ERI:Northern Red Sea;Southern Red Sea'],
['amh','loc','Amhara and Gojjam|阿姆哈拉與戈賈姆',[11.4,38],'ETH:Amhara'],
['sho','loc','Shewa and central Oromia|紹阿與奧羅米亞中部',[8.8,38.6],'ETH:Addis Ababa',{p:'ETH:Oromia',clip:[37.6,7.6,40.6,11]}],
['wes','loc','Western Ethiopia|衣索比亞西部',[8.5,35.6],'ETH:Benishangul-Gumuz;Gambela',{p:'ETH:Oromia',clip:[33,6,37.6,11]}],
['sou','loc','The south|南部',[6.3,37],'ETH:Southern Nations'],
['bal','loc','Bale, Arsi and Borana|巴萊、阿爾西與博拉納',[5.6,39.6],'ETH:Oromia'],
['afa','loc','Afar|阿法爾',[11.8,41],'ETH:Afar'],
['har','loc','Harar|哈勒爾',[9.3,41.8],'ETH:Harari;Dire Dawa',{p:'ETH:Somali',clip:[40.4,8.4,43.4,11.3]}],
['oga','som','Ogaden|歐加登',[6.6,44],'ETH:Somali'],
['dji','som','Djibouti|吉布地',[11.7,42.5],'DJI:*'],
['sln','som','Somaliland|索馬利蘭',[9.7,45.4],'SOL:*'],
['pun','som','Puntland|邦特蘭',[9,49.4],'SOM:Bari;Nugal'],
['soc','som','Central Somalia and Mogadishu|索馬利亞中部與摩加迪休',[4.3,46.2],'SOM:Mudug;Galguduud;Hiran;Middle Shebelle;Banaadir'],
['sos','som','Southern Somalia|索馬利亞南部',[1.6,42.9],'SOM:Bakool;Bay;Gedo;Lower Juba;Middle Juba;Lower Shebelle']]);
const HI='tig amh sho',ETH='tig amh sho wes sou bal afa har oga';
e('aksum','old',{y:100,approx:1},'adulis','aks','','Kingdom of Aksum|阿克蘇姆王國;Periplus of the Erythraean Sea|厄利特里亞海周航記;Adulis|阿杜利斯','Aksum and the Red Sea|阿克蘇姆與紅海',
'A Greek merchant’s handbook of the first century describes Adulis, the harbour of a highland city called Aksum that sells ivory, tortoiseshell and rhinoceros horn. Aksum will strike its own gold coins and raise carved stone towers up to 33 metres long. In the third century the Persian prophet Mani counts it among the four great kingdoms of the world.',
'一世紀的希臘商人手冊記載了阿杜利斯港，它的主人是高原城市阿克蘇姆，賣的是象牙、玳瑁與犀牛角。阿克蘇姆後來自鑄金幣，豎起長達三十三公尺的雕花石柱。三世紀，波斯先知摩尼把它列為世界四大王國之一。',
{set:'aks:tig erh erc'});
e('ezana','old',{y:330,approx:1},'aksum','aks','ezana','Ezana of Axum|埃札納;Frumentius|弗魯門修斯;Ethiopian Orthodox Tewahedo Church|衣索比亞正教會','A shipwrecked boy and a Christian king|船難少年與基督徒國王',
'Two Syrian boys survive a shipwreck and are raised at court. One, Frumentius, teaches the prince, and later returns as bishop. King Ezana’s coins change from the crescent and disc to the cross, among the first in the world to bear it. Ethiopia has been Christian ever since. In these years he also marches to the Nile, to what is left of Meroe.',
'兩名敘利亞少年遭遇船難後在宮中長大，其中弗魯門修斯教導王子，日後以主教身分歸來。國王埃札納的錢幣從新月與圓盤改為十字架，是世界上最早鑄有十字的錢幣之一。衣索比亞從此信奉基督教至今。他也曾進軍尼羅河，直抵麥羅埃故地。',
{r:[r('aks','ezana','aksum',[16.94,33.75])]});
e('kaleb','old',{y:525,approx:1},'zafar','aks','kaleb','Kaleb of Axum|卡列布;Dhu Nuwas|祖‧努瓦斯;Kebra Nagast|列王榮耀記','Aksum crosses to Arabia|阿克蘇姆渡海入阿拉伯',
'Dhu Nuwas, a Jewish king in Yemen, massacres the Christians of Najran. With ships and blessing from Constantinople, Kaleb lands and overthrows him. Yemen is lost again within decades, then Persia takes it. After Islam the Red Sea trade passes into other hands, the harbour dies and Aksum shrinks into the mountains.',
'葉門的猶太教國王祖‧努瓦斯屠殺納季蘭的基督徒。卡列布在君士坦丁堡的船隻與祝福下登陸，將他推翻。幾十年後葉門再度失去，後來落入波斯手中。伊斯蘭教興起後，紅海貿易易手，港口荒廢，阿克蘇姆退縮進山區。',
{r:[r('aks','kaleb','aksum','adulis','zafar')],works:[w('Kebra Nagast (14th century)|《列王榮耀記》（十四世紀）','Ethiopian clerics|衣索比亞教士','The national epic: the queen of Sheba bore Solomon’s son Menelik, who carried the Ark of the Covenant to Aksum. Every emperor until 1974 claimed descent from him.','民族史詩：示巴女王為所羅門生下孟尼利克，他把約櫃帶到阿克蘇姆。直到 1974 年，歷代皇帝都自稱是他的後裔。','Kebra Nagast')]});
e('lalibela','old',{y:1200,approx:1},'lalibela','zag','lali','Zagwe dynasty|札格維王朝;Lalibela|拉利貝拉;Gebre Meskel Lalibela|拉利貝拉國王','Churches cut out of the ground|從地下鑿出的教堂',
'With Aksum faded, Agaw kings, the Zagwe, rule from mountains farther south. The coast is now in Muslim hands. Under King Lalibela, tradition says, eleven churches are carved downward out of solid rock, a new Jerusalem for pilgrims who can no longer reach the old one. Priests still use them every day.',
'阿克蘇姆衰落後，出身阿高人的札格維諸王從更南方的山區統治，海岸已歸穆斯林。相傳拉利貝拉王在位時，從整塊岩石往下鑿出十一座教堂，作為朝聖者的新耶路撒冷，因為舊的已難以抵達。至今神父仍天天使用。',
{set:'zag:tig amh erh;adal:erc afa har dji'});
e('solomon','emp',{y:1270},'lalibela','eth zag','','Yekuno Amlak|葉庫諾‧阿姆拉克;Ethiopian Empire|衣索比亞帝國;Solomonic dynasty|所羅門王朝','The “sons of Solomon” take the throne|「所羅門之子」登上王位',
'Yekuno Amlak, an Amhara prince with help from the Muslim state of Shewa and from the church, kills the last Zagwe king. He says he is only restoring the old line of Solomon and Sheba. The dynasty he starts, with interruptions, lasts seven hundred years.',
'阿姆哈拉王子葉庫諾‧阿姆拉克得到教會與穆斯林邦國紹阿相助，殺死札格維末代國王。他宣稱自己只是恢復所羅門與示巴的古老血統。這個王朝中間雖有間斷，前後延續了七百年。',
{set:'eth:tig amh erh sho'});
e('amda','emp',{y:1332},'zeila','eth adal','amda','Amda Seyon I|安達‧西永一世;Ifat Sultanate|伊法特蘇丹國;Amda Seyon I|安達‧西永一世','Amda Seyon fights the trading sultanates|安達‧西永對戰商路蘇丹國',
'Salt, slaves and ivory go down to the port of Zeila through a string of Muslim states. When the ruler of Ifat burns churches and stops the emperor’s merchants, Amda Seyon marches through all of them, and makes them pay tribute. The struggle between highland cross and lowland crescent will last two centuries.',
'鹽、奴隸與象牙經由一串穆斯林邦國，運往塞拉港。伊法特的統治者焚燒教堂、攔截皇帝的商隊，安達‧西永便揮軍橫掃各邦，逼它們納貢。高原十字架與低地新月的較量，將持續兩百年。',
{r:[r('eth','amda',[10.2,39.4],'harar','zeila')],set:'eth:har afa sou'});
A.S.note('amda','The coloured lowlands paid tribute rather than being governed.','地圖上變色的低地只是納貢，並非直接統治。');
e('gran','emp',{y:1529,m:3},'shimbra','adal eth','gran','Ahmad ibn Ibrahim al-Ghazi|艾哈邁德‧格蘭;Battle of Shimbra Kure|辛布拉庫雷戰役;Ethiopian–Adal War|衣索比亞阿達爾戰爭','Gran, the left-handed|左撇子格蘭',
'Adal, by now free of the emperors and based at Harar, finds a leader in the imam Ahmad. With Ottoman firearms he breaks a far larger army at Shimbra Kure and in the next years overruns three quarters of the highlands. Monasteries that had stood for centuries burn with their books. The emperor becomes a fugitive.',
'阿達爾早已擺脫皇帝，以哈勒爾為中心，並出了一位領袖伊瑪目艾哈邁德。他憑藉鄂圖曼火器，在辛布拉庫雷擊潰人數遠多的敵軍，數年內席捲四分之三的高原。數百年的修道院連同藏書付之一炬，皇帝成了逃亡者。',
{r:[r('adal','gran','zeila','harar','shimbra','lalibela','aksum')],set:'adal:tig amh sho erh afa har sou'});
e('wayna','emp',[1543,2,21],'wayna','eth adal','gela gran','Battle of Wayna Daga|瓦伊納達加戰役;Cristóvão da Gama|克里斯托旺‧達伽馬;Gelawdewos|格拉德沃斯','Four hundred Portuguese|四百名葡萄牙人',
'Answering an old appeal, Portugal lands 400 musketeers led by Vasco da Gama’s son Cristóvão. Gran, reinforced by Turks, captures and beheads him. The survivors join the young emperor Gelawdewos and at Wayna Daga Gran is shot dead. His army dissolves. Both sides are ruined.',
'葡萄牙回應多年前的求援，派四百名火槍手登陸，由瓦斯科‧達伽馬之子克里斯托旺率領。格蘭得土耳其援兵，將他俘虜斬首。殘部與年輕皇帝格拉德沃斯會合，在瓦伊納達加射殺格蘭，敵軍瓦解。雙方都已殘破不堪。',
{r:[r('eth','Portuguese musketeers|葡萄牙火槍手','massawa','aksum','wayna'),r('adal','gran','zeila','wayna'),r('eth','gela','shimbra','wayna')],set:'eth:tig amh sho erh sou'});
e('oromo','emp',{y:1560,approx:1},'harar','orom eth adal ott','gela','Oromo expansion|奧羅莫擴張;Habesh Eyalet|哈貝什省;Massawa|馬薩瓦','The great Oromo migration, and Turks on the coast|奧羅莫大遷徙，與海岸上的土耳其人',
'Into the emptied land come the Oromo, herders from the south, moving with each eight-year age class. They settle the centre, west and east; many become Christian or Muslim. In 1557 the Ottomans take Massawa. The empire is left with the northern highlands. Gelawdewos dies in battle against Harar in 1559.',
'來自南方的牧民奧羅莫人，以每八年一輪的年齡組遷徙，填入荒蕪的土地，定居中部、西部與東部，許多人改信基督教或伊斯蘭教。1557 年鄂圖曼占領馬薩瓦，帝國只剩北方高原。1559 年格拉德沃斯在對哈勒爾的戰鬥中陣亡。',
{r:[r('orom','Oromo clans|奧羅莫各部',[5,39],[8,39],[10,39.8]),r('orom','Oromo clans|奧羅莫各部',[5.4,38.5],[8.3,35.8])],set:'orom:sho wes bal;ott:erc;loc:sou'});
e('gondar','emp',{y:1636},'gondar','eth','','Fasilides|法西利德斯;Gondar|貢德爾;Zemene Mesafint|諸侯時代','Castles at Gondar, then the age of princes|貢德爾的城堡，與諸侯時代',
'An emperor who turned Catholic under Jesuit influence has caused a civil war. His son Fasilides expels the Jesuits and builds a stone castle at Gondar, the first fixed capital in centuries. After 1769 the emperors become puppets and warlords rule for the next 86 years.',
'一位皇帝受耶穌會影響改宗天主教，引發內戰。其子法西利德斯驅逐耶穌會士，在貢德爾築起石砌城堡，是數百年來首座固定都城。1769 年以後皇帝淪為傀儡，此後八十六年由軍閥當家。');
e('theodore','emp',[1868,4,13],'magdala','uk eth','theo','Tewodros II|特沃德羅斯二世;British Expedition to Abyssinia|英國遠征阿比西尼亞;Battle of Magdala|馬格達拉戰役','A king, a letter and a hostage crisis|國王、一封信與人質危機',
'Tewodros II, a bandit chief, has reunited the highlands and dreams of cannon and roads. When Queen Victoria does not answer his letter he chains up the British envoys. Robert Napier lands with 13,000 soldiers and 44 elephants. At Magdala the king frees the hostages and shoots himself with a pistol that had been a gift from the queen. The British carry off manuscripts and leave.',
'出身綠林的特沃德羅斯二世重新統一高原，夢想擁有大砲與道路。維多利亞女王沒回他的信，他就把英國使節銬起來。納皮爾率一萬三千名士兵與四十四頭大象登陸。在馬格達拉，國王釋放人質，以女王當年致贈的手槍自盡。英軍帶走大批手抄本後離開。',
{r:[r('uk','Napier|納皮爾','massawa','adigrat','magdala')],set:'eth:sho'});
A.S.note('theodore','Shewa, whose Christian kings had grown strong on their own, is part of the realm again.','自行壯大的基督教邦國紹阿，也重新歸入版圖。');
e('menelik','emp',{y:1889},'gallabat','eth it','yoh menelik','Yohannes IV|約翰尼斯四世;Treaty of Wuchale|烏查里條約;Menelik II|孟尼利克二世;Menelik II’s conquests|孟尼利克的征服;Italian Eritrea|義屬厄利垂亞','Menelik doubles his empire, and signs a treaty in two languages|孟尼利克擴張帝國，並簽下兩種語言的條約',
'Emperor Yohannes dies fighting the Mahdists at Gallabat. Menelik of Shewa, who has bought rifles and conquered the coffee lands of the south, the west and Harar with great bloodshed, takes the crown. Italy, which already holds Massawa, helps him and signs at Wuchale. The Amharic text says he may use Italy to speak to Europe; the Italian says he must.',
'皇帝約翰尼斯在加拉巴特與馬赫迪軍作戰身亡。紹阿的孟尼利克早已購入步槍，血腥征服了南方咖啡產區、西部與哈勒爾，此時登上帝位。已占有馬薩瓦的義大利支持他，在烏查里簽約。阿姆哈拉文本說他「可以」透過義大利與歐洲往來，義大利文本卻寫成「必須」。',
{r:[r('eth','yoh','aksum','gondar','gallabat'),r('eth','menelik','addis','harar'),r('it','Italian troops|義軍','massawa','asmara')],set:'eth:wes sou bal har;it:erc erh'});
e('adwa','emp',[1896,3,1],'adwa','eth it','menelik taytu','Battle of Adwa|阿杜瓦戰役;First Italo-Ethiopian War|第一次義大利衣索比亞戰爭;Taytu Betul|泰圖皇后','Adwa: an African army beats a European one|阿杜瓦：非洲軍隊擊敗歐洲軍隊',
'Menelik tears up the treaty and calls the nation to arms. About 100,000 men come, with rifles and some quick-firing guns; the empress brings her own troops. General Baratieri, pressed by Rome, sends 17,000 forward at night with a bad map, and his columns lose each other. Some 7,000 are killed. Italy recognises Ethiopia’s independence but keeps Eritrea.',
'孟尼利克廢除條約，號召全國出兵。約十萬人帶著步槍與速射砲前來，皇后也率領自己的部隊。巴拉蒂耶里將軍在羅馬催逼下，憑一張錯誤的地圖連夜派出一萬七千人，各縱隊彼此走散，約七千人陣亡。義大利承認衣索比亞獨立，但保有厄利垂亞。',
{r:[r('eth','menelik','addis','mekelle','adwa'),r('it','Baratieri|巴拉蒂耶里','asmara','adigrat','adwa')],works:[w('Mobilisation proclamation, 1895|動員詔書（1895）','Menelik II|孟尼利克二世','Enemies have come who would ruin our country and change our religion, he tells his people; with the help of God I will not hand it over to them.','他告訴百姓：敵人來了，要毀我國土、改我信仰；靠上帝之助，我絕不把國家交給他們。','First Italo-Ethiopian War')]});
e('partition','col',{y:1897},'zeila','uk it fr eth','','Italian Somaliland|義屬索馬利蘭;British Somaliland|英屬索馬利蘭;French Somaliland|法屬索馬利蘭;Ogaden|歐加登','One people under five flags|一個民族，五面旗幟',
'The Somalis have one language, one religion and no king. Britain wants their sheep for the garrison at Aden, France a coaling station at Djibouti, Italy the long eastern coast, and Menelik takes the grazing lands of the Ogaden. A fifth part goes to Kenya. The five-pointed star of the later flag stands for these pieces.',
'索馬利人有共同的語言與宗教，卻沒有國王。英國要他們的羊供應亞丁駐軍，法國要吉布地作加煤站，義大利要東岸長長的海岸線，孟尼利克則拿走歐加登牧場，還有一塊劃給肯亞。後來國旗上的五角星，指的就是這五塊。',
{set:'uk:sln;it:pun soc sos;fr:dji;eth:oga afa'});
e('dervish','col',{y:1920,m:2},'taleh','som uk','hassan','Dervish movement (Somali)|索馬利德爾維希運動;Mohammed Abdullah Hassan|穆罕默德‧阿卜杜拉‧哈桑;Somaliland campaign (1920)|1920 年索馬利蘭戰役','The poet the British called mad|被英國人叫做瘋子的詩人',
'For twenty years the Sayyid, as his people call Mohammed Abdullah Hassan, fights British, Italians and Ethiopians from stone forts, and attacks his enemies in verse too. Perhaps a third of the people of British Somaliland die in those years. In 1920 twelve aircraft bomb Taleh. He escapes and dies of influenza at the end of the year.',
'穆罕默德‧阿卜杜拉‧哈桑被族人尊稱為「賽義德」。二十年間，他憑石砌堡壘與英、義、衣索比亞作戰，也用詩歌攻擊敵人。這些年間，英屬索馬利蘭可能有三分之一人口喪生。1920 年，十二架飛機轟炸塔萊，他脫身後於年底死於流感。',
{r:[r('uk','RAF and Camel Corps|皇家空軍與駱駝兵團','berbera','taleh')]});
e('mussolini','col',[1936,5,5],'addis','it eth','haile bado','Second Italo-Ethiopian War|第二次義大利衣索比亞戰爭;Haile Selassie|海爾‧塞拉西;Yekatit 12|二月大屠殺;Italian East Africa|義屬東非','Mussolini’s revenge|墨索里尼的報復',
'Half a million men, tanks and planes invade without a declaration of war in October 1935. Badoglio sprays mustard gas on soldiers, villages and Red Cross tents. The League of Nations votes sanctions but leaves out oil. Haile Selassie loses his last battle at Maychew and goes into exile. In February 1937, after grenades are thrown at the viceroy Graziani, Blackshirts kill thousands in Addis Ababa in three days.',
'1935 年 10 月，五十萬大軍攜戰車與飛機不宣而戰。巴多格里奧對士兵、村莊與紅十字帳篷噴灑芥子毒氣。國際聯盟通過制裁，卻漏掉石油。海爾‧塞拉西在邁丘吃下最後一場敗仗，流亡海外。1937 年 2 月，有人向總督格拉齊亞尼投擲手榴彈，黑衫軍三天內在阿迪斯阿貝巴殺害數千人。',
{r:[r('it','bado','asmara','mekelle','maychew','addis'),r('it','Graziani|格拉齊亞尼','mogadishu','walwal','harar'),r('eth','haile','addis','djibouti')],set:'it:'+ETH,
works:[w('Speech to the League of Nations, 30 June 1936|國際聯盟演說，1936 年 6 月 30 日','Haile Selassie|海爾‧塞拉西','Jeered by Italian journalists, he described the gas and warned the small nations that they would be next.','他在義大利記者的噓聲中描述毒氣攻擊，並警告各小國下一個就輪到他們。','Haile Selassie’s speech to the League of Nations (1936)|海爾‧塞拉西 1936 年國聯演說','God and history will remember your judgment.|上帝與歷史會記住你們的裁決。')]});
e('return','col',[1941,5,5],'addis','eth uk it','haile','East African campaign (World War II)|東非戰役;Gideon Force|基甸部隊;Arbegnoch|愛國者游擊隊','Five years later to the day|整整五年之後',
'Ethiopian patriots have held the hills all along. British, Indian, African and Free French troops break through Keren, while Orde Wingate brings the emperor in from Sudan with a small force. He enters his capital five years to the day after the Italians. Britain runs Eritrea and Somalia for the next ten years.',
'衣索比亞愛國者一直在山區抵抗。英國、印度、非洲與自由法國部隊突破克倫防線，溫蓋特則率小部隊護送皇帝從蘇丹入境。他重返首都那天，距義軍入城整整五年。此後約十年，厄利垂亞與索馬利亞由英國管理。',
{r:[r('uk','British from Sudan|自蘇丹進攻的英軍','khartoum','asmara'),r('uk','British from Kenya|自肯亞進攻的英軍','kismayo','mogadishu','harar','addis'),r('eth','haile','khartoum','gondar','addis')],set:'eth:'+ETH+';uk:erh erc sln pun soc sos'});
e('federate','cw',{y:1962,m:11,d:14},'asmara','eth eri','haile','Federation of Ethiopia and Eritrea|衣索比亞與厄利垂亞聯邦;Eritrean War of Independence|厄利垂亞獨立戰爭;Eritrean Liberation Front|厄利垂亞解放陣線','Eritrea is swallowed|厄利垂亞被吞併',
'The UN joined Eritrea to Ethiopia in 1952 as a self-governing partner; Washington wanted its radio base at Asmara safe. The emperor takes away the flag, the languages and at last the parliament. The first shots of a thirty-year war were fired the year before by Hamid Idris Awate and a few men with old rifles.',
'1952 年聯合國讓厄利垂亞以自治身分與衣索比亞結成聯邦，華府要的是確保阿斯瑪拉的無線電基地。皇帝先後取消它的旗幟、語言，最後連議會也取消。三十年戰爭的第一槍，前一年已由阿瓦特與幾名手持舊步槍的同伴打響。',
{set:'eth:erh erc'});
e('somind','cw',[1960,7,1],'mogadishu','som uk it','','Somali Republic|索馬利共和國;Greater Somalia|大索馬利亞;Siad Barre|西亞德‧巴雷','Two Somalias become one|兩個索馬利亞合而為一',
'British Somaliland, free for five days, joins the former Italian south. The new state never accepts its borders: three points of the star are still abroad. In 1969 a general, Siad Barre, takes over after the president is murdered. He gives the language an alphabet, turns to Moscow and builds one of the biggest armies in Africa.',
'獨立僅五天的英屬索馬利蘭，與前義屬南部合併。新國家從不承認現有國界，因為星星還有三個角在國外。1969 年總統遇刺後，將軍西亞德‧巴雷掌權，替索馬利語制定文字，投向莫斯科，建立了非洲數一數二的大軍。',
{set:'som:sln pun soc sos'});
e('derg','cw',[1974,9,12],'addis','derg eth','haile meng','Ethiopian Revolution|衣索比亞革命;Derg|德格;Red Terror (Ethiopia)|紅色恐怖;1972–1975 Wollo famine|沃洛饑荒','The emperor leaves in a Volkswagen|皇帝被福斯汽車載走',
'Film of a famine in Wollo, hidden by the court, is shown on television between shots of the palace feeding its dogs. A committee of soldiers, the Derg, takes the 82-year-old emperor away in a small car; he is later smothered. Major Mengistu shoots his rivals and in 1977 proclaims a Red Terror. Tens of thousands of young people are killed, and families are charged for the bullets.',
'宮廷隱瞞的沃洛饑荒影片在電視上播出，與皇宮餵狗的畫面交錯剪接。軍人委員會「德格」用一輛小車載走八十二歲的皇帝，後來把他悶死。門格斯圖少校槍殺對手，1977 年宣布實行「紅色恐怖」，數萬名青年遇害，家屬還得付子彈錢。',
{set:'derg:'+ETH+' erh erc',works:[w('The Emperor (1978)|《皇帝》（1978）','Ryszard Kapuściński|卡普欽斯基','Palace servants recall the court: one man’s job was to wipe dogs’ urine from the shoes of dignitaries. Ethiopian scholars doubt many details; in Poland it was read as a satire on communism.','宮廷僕人回憶往事：有人專門負責擦掉顯貴鞋上的狗尿。衣索比亞學者質疑許多細節；波蘭讀者則把它當成諷刺共產政權之作。','The Emperor (book)|皇帝（書）')]});
e('ogaden','cw',{y:1977,m:7,d:12},'jijiga','som derg','barre meng','Ogaden War|歐加登戰爭;Siad Barre;Mengistu Haile Mariam|門格斯圖','The Ogaden war: the superpowers swap sides|歐加登戰爭：超級強權交換盟友',
'With Ethiopia in chaos, Siad Barre invades to unite all Somalis and takes most of the Ogaden within weeks. Moscow, friend to both, chooses the bigger one: it flies in weapons worth about a billion dollars and more than 10,000 Cubans. By March 1978 the Somalis are driven out. Somalia turns to the United States, and hundreds of thousands of refugees to Somalia.',
'趁衣索比亞大亂，西亞德‧巴雷出兵統一所有索馬利人，幾週內拿下大半個歐加登。與雙方都交好的莫斯科選了大國，空運約十億美元軍火與一萬多名古巴兵。1978 年 3 月索軍被逐出。索馬利亞改投美國，數十萬難民則湧入索馬利亞。',
{r:[r('som','Somali army|索馬利亞軍','hargeisa','jijiga','harar'),r('derg','Ethiopians and Cubans|衣索比亞與古巴軍','addis','harar','jijiga')],set:'som:oga'});
e('famine','cw',{y:1984,m:10},'wollo','derg tplf eri','meng meles','1983–1985 famine in Ethiopia|1983–1985 年衣索比亞饑荒;Live Aid|拯救生命演唱會;Ogaden War','“A biblical famine”|「聖經裡才有的饑荒」',
'Drought hits the north, where the army is burning crops and bombing markets to starve the rebels of Tigray and Eritrea. A BBC film from Korem moves the world to give; Live Aid follows in 1985. Estimates of the dead run from 300,000 to 1.2 million. The regime also uses aid lorries to move 600,000 people south by force.',
'北方大旱，政府軍又為了餓垮提格雷與厄利垂亞反抗軍而燒莊稼、炸市集。英國廣播公司在科勒姆拍攝的影片感動世人捐款，隔年舉辦了「拯救生命」演唱會。死亡估計從三十萬到一百二十萬人不等。當局還用援助卡車，強遷六十萬人到南方。',
{set:'derg:oga',alt:['Drought or war?|天災還是人禍？','The government blamed the rains. Human rights researchers later concluded that more than half of the deaths came from the army’s campaign, which cut off trade, aid and movement in rebel areas.','政府歸咎於雨水不足。人權研究者後來認定，過半死亡是軍方行動造成的，因為它切斷了反抗軍地區的貿易、援助與人員往來。']});
e('afabet','cw',{y:1988,m:3},'afabet','eri derg','isaias','Battle of Afabet|阿法貝特戰役;Eritrean People’s Liberation Front|厄利垂亞人民解放陣線;Eritrean War of Independence','Afabet, and the trenches of Nakfa|阿法貝特與納克法壕溝',
'For ten years the Eritrean front has lived underground around Nakfa, with hospitals and workshops in tunnels and women as a third of its fighters. In three days it destroys an Ethiopian army corps at Afabet. The historian Basil Davidson compares it to Dien Bien Phu. In 1990 it takes Massawa and the coast.',
'十年來，厄利垂亞人民解放陣線在納克法一帶過著地下生活，醫院與工廠都設在坑道裡，戰士有三分之一是女性。它在阿法貝特三天內殲滅一支衣索比亞軍團，史家戴維森比之為奠邊府。1990 年再取馬薩瓦與海岸。',
{r:[r('eri','EPLF|人民解放陣線',[16.67,38.48],'afabet','massawa')],set:'eri:erc;tplf:tig'});
A.S.note('afabet','Next door in Tigray, a second movement, the TPLF, drives the army out in 1989.','隔壁提格雷的另一支武裝「提格雷人民解放陣線」，則在 1989 年趕走政府軍。');
e('hargeisa','cw',{y:1988,m:5},'hargeisa','som sld','barre','Isaaq genocide|伊薩克種族滅絕;Somaliland War of Independence|索馬利蘭獨立戰爭','A city bombed by its own air force|被自己空軍轟炸的城市',
'The Isaaq clan of the north, ruled as suspects, rises. Siad Barre’s planes take off from Hargeisa’s own airport to bomb Hargeisa. Between 50,000 and 100,000 people or more are killed, wells are poisoned, and 300,000 flee to Ethiopia. This is why the north will never again trust Mogadishu.',
'北部的伊薩克氏族長年被當成嫌犯統治，終於起事。西亞德‧巴雷的飛機就從哈爾格薩自家機場起飛，轟炸哈爾格薩。五萬到十萬人甚至更多遇害，水井被下毒，三十萬人逃往衣索比亞。這就是北部從此不再信任摩加迪休的原因。',
{r:[r('sld','Somali National Movement|索馬利民族運動','jijiga','hargeisa')]});
e('y1991','split',[1991,5,28],'addis','tplf eri aid sld','meles isaias meng','Fall of the Derg regime|德格政權垮臺;Ethiopian Civil War|衣索比亞內戰;Meles Zenawi|梅萊斯;Somali Civil War|索馬利亞內戰;Somaliland|索馬利蘭','1991: two states collapse|1991：兩個國家同時垮掉',
'Moscow’s money stops. Mengistu flies to Zimbabwe, the Tigrayan-led rebels enter Addis Ababa on 28 May and the Eritreans take Asmara. The new Ethiopia is a federation of peoples with the right to leave. In Somalia clan armies have chased Siad Barre away in January and turned on each other. In May the north declares itself Somaliland again, inside the old British borders.',
'莫斯科斷了金援。門格斯圖飛往辛巴威，以提格雷人為首的反抗軍 5 月 28 日進入阿迪斯阿貝巴，厄利垂亞人拿下阿斯瑪拉。新的衣索比亞是各民族組成的聯邦，憲法給予脫離的權利。索馬利亞方面，各氏族武裝 1 月趕走西亞德‧巴雷後自相殘殺。5 月，北部依昔日英屬疆界宣布恢復為索馬利蘭。',
{r:[r('tplf','meles','mekelle','addis'),r('eri','isaias','massawa','asmara'),r('aid','aidid',[5.5,45.5],'mogadishu')],set:'eri:erh;fde:'+ETH+';sld:sln;aid:pun soc sos'});
e('blackhawk','split',[1993,10,3],'mogadishu','aid','aidid','Battle of Mogadishu (1993)|1993 年摩加迪休之戰;Unified Task Force|統一任務部隊;Mohamed Farrah Aidid|艾迪德;Black Hawk Down (film)|黑鷹計劃（電影）','Black Hawk Down|黑鷹墜落',
'War and drought starve about 300,000 Somalis. American marines land with cameras waiting on the beach and food gets through. Then the UN tries to arrest General Aidid. In one afternoon two helicopters are shot down, 18 Americans and hundreds of Somalis die, and a dead soldier is dragged through the streets on television. America goes home, and six months later does not want to hear about Rwanda.',
'戰亂加旱災餓死約三十萬索馬利人。美國陸戰隊登陸時，攝影機早已在沙灘等候，糧食總算送進來。接著聯合國想逮捕艾迪德將軍，一個下午之間，兩架直升機被擊落，十八名美軍與數百名索馬利人喪生，一名士兵的遺體在電視上被拖過街頭。美國撤軍，半年後也不願過問盧安達。',
{works:[w('Black Hawk Down (1999)|《黑鷹計劃》（1999）','Mark Bowden|馬克‧鮑登','Minute by minute from both sides. The film of 2001 kept the Americans and left out most of the Somalis.','逐分鐘記錄雙方經歷。2001 年的電影保留了美軍視角，卻略去大半索馬利人的部分。','Black Hawk Down (book)|黑鷹計劃（書）')]});
e('badme','split',{y:1998,m:5,d:6},'badme','eri fde','isaias meles','Eritrean–Ethiopian War|厄利垂亞衣索比亞戰爭;Badme|巴德梅;Algiers Agreement (2000)|阿爾及爾協定','“Two bald men fighting over a comb”|「兩個禿子搶一把梳子」',
'Eritrea voted for independence in 1993. The two former comrades quarrel over money, then over a dusty village. In two years between 70,000 and 100,000 soldiers die in trenches. A commission gives Badme to Eritrea; Ethiopia keeps it. Isaias uses the danger to keep a whole generation in uniform without end, and hundreds of thousands flee.',
'厄利垂亞 1993 年公投獨立。兩位老戰友先為錢吵，再為一座塵土飛揚的村子開戰，兩年間七萬到十萬名士兵死在壕溝裡。國際委員會把巴德梅判給厄利垂亞，衣索比亞卻不交出。伊薩亞斯以外患為由，讓一整代人無限期當兵，數十萬人出逃。',
{r:[r('eri','Eritrean army|厄利垂亞軍','asmara','badme'),r('fde','Ethiopian army|衣索比亞軍','mekelle','badme')]});
e('shabaab','split',{y:2006,m:12},'mogadishu','shab fde aid','','Islamic Courts Union|伊斯蘭法庭聯盟;Al-Shabaab (militant group)|青年黨;War in Somalia (2006–2009)|2006–2009 年索馬利亞戰爭','Islamic courts, an invasion, and al-Shabaab|伊斯蘭法庭、入侵與青年黨',
'Tired of warlords, Mogadishu turns to Islamic courts, which bring six months of calm. Ethiopia, with American support, invades at Christmas 2006 to put in a government. The courts’ youth wing, al-Shabaab, becomes a national resistance, then an ally of al-Qaeda, and by 2009 rules most of the south. Out at sea, fishermen turn pirates.',
'受夠了軍閥，摩加迪休轉而擁護伊斯蘭法庭，換來半年平靜。2006 年耶誕節，衣索比亞在美國支持下入侵，扶植政府。法庭的青年組織「青年黨」先成為民族抵抗力量，再與蓋達組織結盟，到 2009 年已統治南部大半。海上則有漁民淪為海盜。',
{r:[r('fde','Ethiopian army|衣索比亞軍',[5,44.5],'baidoa','mogadishu')],set:'shab:sos;som:pun soc'});
A.S.note('shabaab','The northeast, Puntland, has run itself since 1998.','東北部的邦特蘭自 1998 年起自治。');
e('amisom','split',{y:2011,m:8},'mogadishu','som shab','','Battle of Mogadishu (2010–2011)|2010–2011 年摩加迪休之戰;African Union Mission in Somalia|非洲聯盟駐索馬利亞特派團;14 October 2017 Mogadishu bombings|2017 年 10 月摩加迪休爆炸案;Westgate shopping mall attack|西門商場攻擊','African soldiers win back a capital|非洲士兵奪回首都',
'Ugandans and Burundians under the African Union fight house by house until al-Shabaab leaves Mogadishu. In 2012 Kenyans take the port of Kismayo, and in 2013 gunmen take revenge in a Nairobi shopping mall. The group still collects taxes in the countryside and sends bombers to the city: one lorry in October 2017 kills 587 people.',
'非洲聯盟旗下的烏干達與蒲隆地士兵逐屋戰鬥，迫使青年黨撤出摩加迪休。2012 年肯亞軍攻下基斯馬尤港，2013 年槍手在奈洛比商場報復。青年黨仍在鄉間收稅，並派炸彈客進城：2017 年 10 月，一輛卡車炸死五百八十七人。',
{r:[r('som','African Union force|非盟部隊','mogadishu','baidoa'),r('som','Kenyan army|肯亞軍',[-1.3,41],'kismayo')]});
e('abiy','abiy',{y:2018,m:7,d:9},'asmara','fde eri','abiy isaias','Abiy Ahmed|阿比;2018 Eritrea–Ethiopia summit|2018 年厄衣峰會;2019 Nobel Peace Prize|2019 年諾貝爾和平獎','A peace prize|一座和平獎',
'After years of Oromo protest the ruling front picks a 41-year-old, Abiy Ahmed. He frees prisoners, flies to Asmara and embraces Isaias; families telephone each other for the first time in twenty years. He wins the Nobel Peace Prize in 2019. The Tigrayans who ran Ethiopia for 27 years withdraw to Mekelle.',
'奧羅莫人連年抗議後，執政聯盟推出四十一歲的阿比。他釋放政治犯，飛往阿斯瑪拉擁抱伊薩亞斯，離散家庭二十年來首度通上電話。2019 年他獲得諾貝爾和平獎。統治衣索比亞二十七年的提格雷人，則退回默克萊。');
e('tigray','abiy',[2020,11,4],'mekelle','tplf fde eri','abiy debre isaias','Tigray war|提格雷戰爭;Ethiopia–Tigray peace agreement|普利托利亞和平協議;War crimes in the Tigray war|提格雷戰爭罪行','The deadliest war of its time|當時全世界死傷最重的戰爭',
'Tigray holds an election Abiy has forbidden, then attacks army bases. Federal troops, Amhara militias and Eritrea invade together. Massacres, mass rape and a blockade follow. Tigrayan forces recover Mekelle and march to within about 200 kilometres of the capital before drones stop them. A deal is signed at Pretoria on 2 November 2022. Estimates of the dead, mostly from hunger and lack of medicine, run from 162,000 to 600,000.',
'提格雷不顧阿比禁令舉行選舉，隨後攻擊聯邦軍基地。聯邦軍、阿姆哈拉民兵與厄利垂亞聯手進攻，接著是屠殺、集體性侵與封鎖。提格雷軍一度收復默克萊，揮軍南下到距首都約兩百公里處，才被無人機擋下。2022 年 11 月 2 日在普利托利亞簽約。死亡估計從十六萬二千到六十萬人不等，多數死於飢餓與缺乏醫藥。',
{r:[r('fde','Federal army|聯邦軍','addis','mekelle'),r('eri','Eritrean army|厄利垂亞軍','asmara','adigrat'),r('tplf','Tigrayan advance, 2021|2021 年提格雷軍南下','mekelle','wollo',[10,39.9])],set:'tplf:tig'});
e('fano','abiy',{y:2023,m:8},'gondar','fano fde','abiy','War in Amhara|阿姆哈拉戰爭;Fano (militia)|法諾民兵;2023 Las Anod conflict|2023 年拉斯阿諾德衝突','Yesterday’s allies|昨日盟友',
'Amhara militias, the Fano, fought beside the army and feel betrayed by the peace. When Abiy orders regional forces to disband, they turn on him and overrun towns. The Oromo Liberation Army is fighting in the west as well. In Somaliland, the eastern city of Las Anod throws out the government in Hargeisa the same month.',
'曾與聯邦軍並肩作戰的阿姆哈拉民兵「法諾」，認為和約出賣了自己。阿比下令解散各州部隊後，他們反戈相向，攻占多座城鎮。奧羅莫解放軍也在西部作戰。索馬利蘭方面，東部城市拉斯阿諾德同月趕走了哈爾格薩政府軍。',
{r:[r('fano','Fano|法諾民兵','lalibela','gondar')]});
e('recog','abiy',[2025,12,26],'hargeisa','sld som','','International recognition of Somaliland|索馬利蘭的國際承認;Somaliland;Israel–Somaliland relations|以色列與索馬利蘭關係','Somaliland gets its first recognition|索馬利蘭首度獲得承認',
'For 34 years Somaliland has had its own money, police and elections, with peaceful changes of president, and no recognition. Israel becomes the first UN member to give it. Somalia, the African Union, Egypt and Turkey protest. In Hargeisa people dance in the streets. The port of Berbera, facing Yemen, explains much of the interest.',
'三十四年來，索馬利蘭有自己的貨幣、警察與選舉，總統和平交接，卻始終無人承認。以色列成為第一個承認它的聯合國會員國。索馬利亞、非洲聯盟、埃及與土耳其抗議，哈爾格薩街頭則一片歡騰。面對葉門的柏培拉港，說明了各方為何感興趣。');
e('war26','abiy',[2026,9,23],'mekelle','tplf fde eri fano','abiy debre isaias','2026 Ethiopian offensive|2026 年衣索比亞攻勢;2026 in Eritrea|2026 年的厄利垂亞;Ethiopian Peoples’ Forces Coalition for Survival|衣索比亞人民生存聯盟','War again in the north|北方戰火再起',
'Abiy says landlocked Ethiopia must have a port; Eritrea arms. Its old enemies in Tigray, their party banned, join hands with Fano and other rebels and attack on 23 September. Within ten days the army is in Mekelle. Eritrea breaks off relations and sends troops across the border. Federal forces take back the border towns and the two armies shell each other.',
'阿比聲稱內陸國衣索比亞必須取得港口，厄利垂亞隨即備戰。政黨遭禁的提格雷舊敵，與法諾等反抗軍結盟，9 月 23 日發動攻勢，不到十天聯邦軍就進入默克萊。厄利垂亞斷交並派兵越界，聯邦軍再奪回邊境城鎮，兩軍互相砲擊。',
{r:[r('tplf','debre','adigrat','mekelle',[12.6,39.7]),r('fde','Federal army|聯邦軍','wollo','mekelle','adigrat'),r('eri','Eritrean army|厄利垂亞軍','asmara','adwa')],set:'fde:tig'});
e('now','abiy',{y:2026,m:12},'addis','fde tplf som shab','abiy','2026 Ethiopian offensive;2026 in Somalia|2026 年的索馬利亞;Al-Shabaab (militant group)','Late 2026: the Horn on edge|2026 年底：緊繃的非洲之角',
'Tigrayan forces, supplied from Eritrea, fight on around Rama and Zalambessa; whether the federal army still garrisons Mekelle in strength is disputed. In Somalia the president’s term ran out in May without an agreed election, Puntland no longer recognises Mogadishu’s authority, and government troops clash with a regional militia at Baidoa. Al-Shabaab keeps the countryside of the south. (Checked 25 December 2026.)',
'提格雷軍由厄利垂亞補給，仍在拉馬與扎蘭貝薩一帶作戰；聯邦軍是否還在默克萊駐有重兵，說法不一。索馬利亞總統任期 5 月屆滿，選舉仍無共識；邦特蘭不再承認摩加迪休的權威，政府軍又在拜多阿與地方民兵交火。青年黨仍掌握南部鄉間。（查核日期：2026 年 12 月 25 日）',
{r:[r('tplf','Tigrayan forces|提格雷軍',[14.6,38.7],'adigrat')]});
A.S.events.sort((a,b)=>a.date.y-b.date.y||(a.date.m||0)-(b.date.m||0)||(a.date.d||0)-(b.date.d||0));
A.write('horn',{title:'Ethiopia and the Horn of Africa Atlas|衣索比亞與非洲之角地圖',short:'Ethiopia and the Horn|衣索比亞與非洲之角',sub:'From Aksum to the war of 2026: the African empire that beat Italy, and the wars of Eritrea, Somalia and Tigray|從阿克蘇姆到 2026 年戰火：擊敗義大利的非洲帝國，以及厄利垂亞、索馬利亞與提格雷的戰爭',accent:'#8a7a1f',focus:[19,22],bbox:[-5,22,30,56],
views:[['all','The whole Horn|全圖',[-2,18.5,33,52]],['north','Northern Ethiopia and Eritrea|衣索比亞北部與厄利垂亞',[10,18.3,35.5,43.5]],['som','Somali lands|索馬利地區',[-2,12.3,40,52]]],
labels:[[18.5,39.3,'Red Sea|紅海','sea'],[13,47.5,'Yemen|葉門'],[12,34,'Sudan|蘇丹'],[1,38,'Kenya|肯亞'],[5,51,'Indian Ocean|印度洋','sea']],
phases:[['old','#a8561f','Aksum and Lalibela|阿克蘇姆與拉利貝拉','c. 100–1200'],['emp','#c9a227','The empire|帝國','1270–1896'],['col','#5f9e3f','Colonial powers|殖民列強','1897–1941'],['cw','#a8322d','Cold War|冷戰','1960–1988'],['split','#4f8fae','Collapse and rebuilding|崩解與重建','1991–2011'],['abiy','#8fae3a','Abiy’s Ethiopia|阿比的衣索比亞','2018–2026']],
intro:['A cold green highland, Christian and farmed with the plough, stands above hot plains of Muslim herders. Whoever holds the highland wants a port; whoever holds the coast fears the highland.|寒涼蒼翠的高原信奉基督教、以犁耕作，四周是穆斯林牧民的炎熱平原。占有高原的人想要港口，占有海岸的人則害怕高原。','Ethiopia is the only large African state that kept out the colonisers in the scramble. It was also an empire that conquered others, and its peoples remember both.|衣索比亞是瓜分風潮中唯一擋住殖民者的非洲大國，但它自己也是征服他人的帝國，境內各族兩件事都沒忘。'],
caveats:['Somali and Oromo clans had no single ruler; their colour marks a people, not a government.|索馬利與奧羅莫各部並無單一君主，顏色代表的是民族而非政府。','The war that began in September 2026 is still going on, and reports from both sides cannot be checked. Last checked 25 December 2026.|2026 年 9 月開始的戰爭仍在進行，雙方消息多無法查證。最後查核日期為 2026 年 12 月 25 日。'],
power:['Why does peace not hold here?|這裡的和平為何難以持久？','Each winner built the state around his own group: the emperors round Shewa, the Derg round the army, the TPLF round Tigray. Those left out went to the hills, and a neighbour was always ready to feed them.|每一位勝利者都以自己人為核心建國：皇帝靠紹阿，德格靠軍隊，提格雷陣線靠提格雷。被排除的人上山打游擊，而鄰國總是樂意供養他們。','Ethiopia has 130 million people and no coast. Eritrea has a coast and a generation of soldiers. Somalia has the longest shoreline in mainland Africa and hardly a state to guard it.|衣索比亞有一億三千萬人口，卻沒有海岸；厄利垂亞有海岸，和一整代當兵的人；索馬利亞擁有非洲大陸最長的海岸線，卻幾乎沒有國家來守護。']});
