const A=require('./af.js')();const {e,w,r,u,flag}=A;
A.fac([
['ber','#b59a6a','柏','Masinissa, Jugurtha and the Berber peoples|馬西尼薩、朱古達與柏柏各族（努米底亞與茅利塔尼亞）','Berber kingdoms and tribes|柏柏各國各族'],
['car','#7a4f8f','迦','Dido, Hamilcar and Hannibal (Carthage)|狄多、哈米爾卡與漢尼拔（迦太基）','Carthage|迦太基'],
['gre','#5f8fc0','希','Greeks of Cyrene and Syracuse|昔蘭尼與敘拉古的希臘人','Greek cities|希臘城邦'],
['rom','#a03a3a','羅','Scipio, Caesar and Belisarius (Rome and Byzantium)|西庇阿、凱撒與貝利薩留（羅馬與拜占庭）','Rome and Byzantium|羅馬與拜占庭'],
['van','#8f8f8f','汪','Geiseric (Vandals)|蓋薩里克（汪達爾）','Vandals|汪達爾'],
['vis','#7a8a5a','西','Visigoths (Spain)|西哥德人（西班牙）','Visigoths|西哥德'],
['cal','#3f7f4f','哈','Uqba and Musa (the Caliphate)|歐格白與穆薩（哈里發國）','Caliphate|哈里發國'],
['and','#c0703a','安','Umayyads and Muslim princes of Spain (al-Andalus)|後伍麥亞與穆斯林諸王（安達魯斯）','Al-Andalus|安達魯斯'],
['idr','#4f9a6a','伊','Idris II (Idrisids, Fez)|伊德里斯二世（非斯的伊德里斯王朝）','Idrisids|伊德里斯王朝'],
['agh','#9a8a3a','阿','Ibrahim ibn al-Aghlab (Aghlabids, Kairouan)|伊本‧阿格拉布（凱魯萬的阿格拉布王朝）','Aghlabids|阿格拉布王朝'],
['fat','#2f8f5a','法','Al-Mahdi (Fatimids)|馬赫迪（法蒂瑪王朝）','Fatimids|法蒂瑪王朝'],
['zir','#5a7aa0','齊','Buluggin and al-Mu’izz ibn Badis (Zirids and Hammadids)|布盧金與穆儀茲（齊里與哈馬德王朝）','Zirids|齊里王朝'],
['hil','#c2a878','貝','The Banu Hilal (Arab nomads)|希拉勒部族（阿拉伯遊牧民）','Banu Hilal|希拉勒部族'],
['nor','#6a6aa8','諾','Roger II (Norman Sicily)|羅傑二世（諾曼西西里）','Norman Sicily|諾曼西西里'],
['alm','#4a4a6a','穆','Yusuf ibn Tashfin (Almoravids)|尤蘇夫‧伊本‧塔什芬（穆拉比特王朝）','Almoravids|穆拉比特王朝'],
['amd','#b5404a','瓦','Abd al-Mu’min (Almohads)|阿卜杜勒慕敏（穆瓦希德王朝）','Almohads|穆瓦希德王朝'],
['mrn','#d4a94a','馬','The Marinids (Fez)|馬林王朝諸蘇丹（非斯）','Marinids|馬林王朝'],
['zay','#8aa04a','扎','Yaghmurasen (Zayyanids, Tlemcen)|亞格穆拉桑（特萊姆森的扎亞尼德王朝）','Zayyanids|扎亞尼德王朝'],
['haf','#4f8f9a','哈','The Hafsids (Tunis)|哈夫斯王朝諸蘇丹（突尼斯）','Hafsids|哈夫斯王朝'],
['spa','#c98a3a','西','Ferdinand and Charles V (Castile, Aragon, Spain)|斐迪南與查理五世（卡斯提亞、亞拉岡與西班牙）','Spain|西班牙'],
['por','#5f9a5f','葡','Sebastian (Portugal)|塞巴斯蒂安（葡萄牙）','Portugal|葡萄牙'],
['ott','#8f3040','土','Barbarossa and the Ottomans|巴巴羅薩兄弟（鄂圖曼）','Ottomans|鄂圖曼'],
['saa','#a8504f','薩','Ahmad al-Mansur (Saadi Morocco)|曼蘇爾（薩阿德王朝）','Saadis|薩阿德王朝'],
['ala','#b04a3a','摩','Moulay Ismail (Alaouite Morocco)|穆萊‧伊斯梅爾（阿拉維王朝）','Alaouites|阿拉維王朝'],
['dey','#6a8a5a','德','The deys (Algiers)|歷任德伊（阿爾及爾）','Algiers|阿爾及爾'],
['tun','#d97f6a','突','Husayn ibn Ali (Beylik of Tunis)|侯賽因‧本‧阿里（突尼斯貝伊國）','Tunis|突尼斯'],
['egs','#b5603a','埃','Ayyubid and Mamluk sultans (Egypt)|阿尤布與馬木路克諸蘇丹（埃及）','Egypt|埃及'],
['kar','#7f6a4a','的','Karamanlis (Tripoli)|卡拉曼利家族（的黎波里）','Tripoli|的黎波里'],
['us','#4a6fb0','美','Jefferson and Decatur (United States)|傑佛遜與迪凱特（美國）','United States|美國'],
['eur','#7a7a8a','歐','British, Dutch and French fleets|英、荷、法艦隊','European fleets|歐洲艦隊']]);
A.per([
['dido','car','Dido (Elissa)|狄多','legend','Legendary founder of Carthage|傳說中的迦太基建城者'],
['agat','gre','Agathocles|阿加托克利斯','361–289 BC','Tyrant of Syracuse|敘拉古僭主'],
['hami','car','Hamilcar Barca|哈米爾卡‧巴卡','c. 275–228 BC','General, father of Hannibal|將軍，漢尼拔之父'],
['hann','car','Hannibal|漢尼拔','247–c. 183 BC','Carthage’s greatest general|迦太基最偉大的將軍'],
['scip','rom','Scipio Africanus|大西庇阿','236–183 BC','Victor of Zama|札馬之戰的勝者'],
['masi','ber','Masinissa|馬西尼薩','c. 238–148 BC','First king of all Numidia|統一努米底亞的國王'],
['jugu','ber','Jugurtha|朱古達','c. 160–104 BC','Numidian king who fought Rome|對抗羅馬的努米底亞王'],
['juba','ber','Juba II|朱巴二世','c. 48 BC–AD 23','Scholar king of Mauretania|茅利塔尼亞的學者國王'],
['seve','rom','Septimius Severus|塞提米烏斯‧塞維魯斯','145–211','Emperor from Africa|來自非洲的羅馬皇帝'],
['augu','rom','Augustine|奧古斯丁','354–430','Bishop of Hippo|希波主教'],
['geis','van','Geiseric|蓋薩里克','c. 389–477','King of the Vandals|汪達爾國王'],
['beli','rom','Belisarius|貝利薩留','c. 500–565','Justinian’s general|查士丁尼的名將'],
['uqba','cal','Uqba ibn Nafi|歐格白‧伊本‧納菲','622–683','Founder of Kairouan|凱魯萬的建城者'],
['kahi','ber','Al-Kahina|卡希娜','d. c. 703','Berber queen who resisted the Arabs|抵抗阿拉伯人的柏柏女王'],
['tari','cal','Tariq ibn Ziyad|塔里克‧伊本‧齊亞德','d. c. 720','Commander who crossed to Spain|渡海攻入西班牙的將領'],
['idri','idr','Idris II|伊德里斯二世','791–828','Ruler of Fez|非斯的統治者'],
['ubay','fat','Abdallah al-Mahdi|馬赫迪','873–934','First Fatimid caliph|法蒂瑪首任哈里發'],
['muiz','zir','Al-Mu’izz ibn Badis|穆儀茲‧伊本‧巴迪斯','1008–1062','Zirid ruler who broke with Cairo|與開羅決裂的齊里君主'],
['yusu','alm','Yusuf ibn Tashfin|尤蘇夫‧伊本‧塔什芬','c. 1009–1106','Almoravid ruler|穆拉比特君主'],
['tuma','amd','Ibn Tumart|伊本‧圖馬爾特','c. 1080–1130','Preacher of the Almohads|穆瓦希德的傳道者'],
['mumi','amd','Abd al-Mu’min|阿卜杜勒慕敏','c. 1094–1163','First Almohad caliph|穆瓦希德首任哈里發'],
['khal','haf','Ibn Khaldun|伊本‧赫勒敦','1332–1406','Historian born in Tunis|生於突尼斯的史家'],
['aruj','ott','Aruj Barbarossa|阿魯吉‧巴巴羅薩','c. 1474–1518','Corsair, ruler of Algiers|海盜，阿爾及爾統治者'],
['hayr','ott','Hayreddin Barbarossa|海雷丁‧巴巴羅薩','c. 1478–1546','Corsair, then Ottoman admiral|由海盜成為鄂圖曼海軍元帥'],
['char','spa','Charles V|查理五世','1500–1558','Emperor and king of Spain|神聖羅馬皇帝、西班牙國王'],
['seba','por','Sebastian of Portugal|塞巴斯蒂安','1554–1578','King who vanished at Alcácer Quibir|在馬哈贊河失蹤的葡王'],
['mans','saa','Ahmad al-Mansur|曼蘇爾','1549–1603','Saadi sultan|薩阿德蘇丹'],
['cerv','spa','Miguel de Cervantes|塞萬提斯','1547–1616','Novelist, five years a captive in Algiers|小說家，曾在阿爾及爾被囚五年'],
['isma','ala','Moulay Ismail|穆萊‧伊斯梅爾','c. 1645–1727','Sultan of Morocco for 55 years|在位五十五年的摩洛哥蘇丹'],
['yusk','kar','Yusuf Karamanli|尤蘇夫‧卡拉曼利','1766–1838','Pasha of Tripoli|的黎波里帕夏'],
['deca','us','Stephen Decatur|迪凱特','1779–1820','American naval officer|美國海軍軍官']]);
A.pl([
['tyre',33.27,35.2,'Tyre|推羅'],['cart',36.85,10.32,'Carthage|迦太基'],['cyre',32.82,21.86,'Cyrene|昔蘭尼'],['hime',37.97,13.82,'Himera|希梅拉','battle'],['syra',37.07,15.29,'Syracuse|敘拉古'],['egad',37.97,12.2,'Aegates Islands|埃加迪群島','battle'],['cnov',37.6,-.98,'New Carthage (Cartagena)|新迦太基（卡塔赫納）'],['zama',36.12,9.3,'Zama|札馬','battle'],['cirt',36.37,6.61,'Cirta (Constantine)|錫爾塔（君士坦丁）'],['thap',35.62,11.04,'Thapsus|塔普蘇斯','battle'],['chch',36.61,2.19,'Caesarea (Cherchell)|凱撒利亞（舍爾沙勒）'],['lept',32.64,14.29,'Leptis Magna|大萊普提斯'],['volu',34.07,-5.55,'Volubilis|瓦盧比利斯'],['hipp',36.88,7.75,'Hippo (Annaba)|希波（安納巴）'],['kair',35.68,10.1,'Kairouan|凱魯萬'],['aure',35.3,6.6,'Aurès mountains|奧雷斯山'],['gibr',36.14,-5.35,'Gibraltar|直布羅陀'],['tang',35.78,-5.81,'Tangier|丹吉爾'],['cord',37.88,-4.78,'Córdoba|哥多華'],['fes',34.06,-4.98,'Fez|非斯'],['mahd',35.5,11.06,'Mahdia|馬赫迪耶'],['mark',31.63,-7.99,'Marrakesh|馬拉喀什'],['zall',38.9,-6.95,'Sagrajas (Zallaqa)|薩拉卡','battle'],['tinm',30.98,-8.23,'Tinmal|廷邁勒'],['nava',38.29,-3.58,'Las Navas de Tolosa|托洛薩的納瓦斯','battle'],['tlem',34.88,-1.32,'Tlemcen|特萊姆森'],['tunis',36.8,10.18,'Tunis|突尼斯'],['ceut',35.89,-5.31,'Ceuta|休達'],['oran',35.7,-.63,'Oran|奧蘭'],['alg',36.78,3.06,'Algiers|阿爾及爾'],['trip',32.89,13.19,'Tripoli|的黎波里'],['alca',35.02,-5.75,'Alcácer Quibir (Wadi al-Makhazin)|馬哈贊河','battle'],['sale',34.04,-6.82,'Salé|薩累'],['mekn',33.89,-5.55,'Meknes|梅克內斯'],['dern',32.77,22.64,'Derna|德爾納'],['alex',31.2,29.9,'Alexandria|亞歷山卓'],['pale',38.12,13.36,'Palermo|巴勒摩'],['cair',30.05,31.24,'Cairo|開羅'],['azou',20.5,-10.5,'The western Sahara|撒哈拉西部'],['ajda',30.4,-9.6,'Agadir|阿加迪爾']]);
A.rg([
['tunr','-ber','Tunisia|突尼西亞',[34.6,9.5],'TUN:*'],
['constr','-ber','Eastern Algeria|阿爾及利亞東部',[35.5,6.3],'DZA:Constantine;Annaba;Batna;Biskra;Bordj Bou Arréridj;Béjaïa;El Tarf;Guelma;Jijel;Khenchela;M\'Sila;Mila;Oum El Bouaghi;Skikda;Souk Ahras;Sétif;Tébessa'],
['algw','-ber','Western Algeria|阿爾及利亞西部',[35.3,1.6],'DZA:Algiers;Blida;Boumerdès;Tipasa;Médéa;Aïn Defla;Chlef;Bouïra;Tizi Ouzou;Djelfa;Laghouat;Oran;Mostaganem;Relizane;Tlemcen;Aïn Témouchent;Sidi Bel Abbès;Mascara;Saïda;Tiaret;Tissemsilt;Naama;El Bayadh'],
['dsah','-ber','Algerian Sahara|阿爾及利亞撒哈拉',[29.5,2.5],'DZA:Adrar;Béchar;El Oued;Ghardaïa;Illizi;Ouargla;Tamanghasset;Tindouf'],
['mor','-ber','Northern Morocco|摩洛哥北部',[33.2,-5.8],'MAR:Tangier-Tetouan;Taza-Al Hoceïma-Taounate;Chaouia-Ouardigha;Doukkala Abda;Fès-méknas-boulmane;Gharb-Chrarda-Béni Hssen;Grand Casablanca;Meknès-Tafilalet;Oriental;Rabat-Salé-Zemmour-Zaër;Tadla-Azilal'],
['mors','-ber','Southern Morocco|摩洛哥南部',[30.3,-8.2],'MAR:Marrakesh-Tensift-El Haouz;Suss-Massa-Draa;Guelmim-Es Semara'],
['tripr','-ber','Tripolitania|的黎波里塔尼亞',[31.2,14],'LBY:Tripoli District;Jafara;Zawiya;Nuqat al Khams;Murqub;Misrata;Mizdah;Ghadames;Sirte'],
['cyr','-ber','Cyrenaica|昔蘭尼加',[29.5,22],'LBY:Benghazi;Al Qubbah;Jabal al Akhdar;Marj;Butnan;Ajdabiya;Kufra'],
['fez','-ber','Fezzan|費贊',[26.6,14.3],'LBY:Sabha;Murzuq;Ghat;Ash Shati;Wadi al Hayaa;Jufra'],
['sicw','-ber','Western Sicily|西西里西部',[37.75,13],{p:'ITA:*',clip:[11.9,36.5,13.8,38.35]}],
['sice','-gre','Eastern Sicily|西西里東部',[37.4,14.7],{p:'ITA:*',clip:[13.8,36.5,15.62,38.35]}],
['spr','-ber','Southern Iberia|伊比利半島南部',[38,-4.6],{p:'ESP:*',clip:[-9.6,35.95,.4,39.9]},{p:'PRT:*',clip:[-9.6,36.5,-6,39.9]}]]);
const AS={tunr:'rom=Africa Proconsularis|阿非利加行省;cal=Ifriqiya|伊非利基亞;agh=Ifriqiya|伊非利基亞;fat=Ifriqiya|伊非利基亞;zir=Ifriqiya|伊非利基亞',constr:'ber=Numidia|努米底亞;rom=Numidia|努米底亞行省',algw:'rom=Mauretania Caesariensis|茅利塔尼亞東部行省',mor:'rom=Mauretania Tingitana|茅利塔尼亞西部行省;ber=Mauretania / Morocco|茅利塔尼亞／摩洛哥',spr:'rom=Roman Hispania|羅馬西班牙;and=Al-Andalus|安達魯斯;cal=Al-Andalus|安達魯斯;alm=Al-Andalus|安達魯斯;amd=Al-Andalus|安達魯斯'};
for(const k in AS)A.S.places[k].as=Object.fromEntries(AS[k].split(';').map(q=>{const i=q.indexOf('=');return [q.slice(0,i),A.sp(q.slice(i+1))]}));

e('found','carth',{y:-814,approx:1},'cart','car ber','dido','Carthage|迦太基;Dido|狄多;Phoenicia|腓尼基;Berbers|柏柏人','A new city from Tyre|從推羅來的新城',
'North Africa’s oldest known people are the Berbers, who call themselves Imazighen. Phoenician sailors from Lebanon stop along their coast on the way to Spanish silver. By tradition one group founds Qart-hadasht, “new city”, in 814 BC; the oldest finds dug up there are only a few decades younger. The Greeks and Romans call it Carthage.',
'北非已知最早的居民是柏柏人，自稱「阿馬齊格」。來自黎巴嫩的腓尼基水手，為了西班牙的白銀，沿著他們的海岸停靠。傳統說法是，前 814 年其中一批人建立了「新城」（Qart-hadasht），當地出土的最早遺物只晚幾十年。希臘人與羅馬人稱它為迦太基。',
{r:[r('car','Phoenician ships|腓尼基商船','tyre',[34.6,24],'cart',[36.8,-3])],set:'car:tunr',alt:['Dido and the ox-hide|狄多與牛皮','Fleeing her brother, who had murdered her husband, the princess Elissa asks a local king for as much land as an ox-hide can cover. She cuts it into thin strips and encloses a whole hill.','公主艾莉莎（狄多）的丈夫被親兄弟殺害，她逃到非洲，向當地國王要求一張牛皮能蓋住的土地，然後把牛皮剪成細條，圈起一整座山丘。'],
works:[w('Aeneid, Book IV|《埃涅阿斯紀》第四卷','Virgil|維吉爾','Rome’s poet makes Dido kill herself for love of the Trojan Aeneas and curse his descendants, a mythical reason for the wars to come.','羅馬詩人讓狄多為愛上特洛伊人埃涅阿斯而自盡，並詛咒他的後代，替日後的戰爭安上神話的理由。','Dido')]});
e('cyrene','carth',{y:-631,approx:1},'cyre','gre ber','','Cyrene, Libya|昔蘭尼;Battus I of Cyrene|巴圖斯一世;Silphium|羅盤草','Greeks in Libya|希臘人來到利比亞',
'After years without rain, the island of Thera sends out colonists by lot, on the advice of Delphi. Berbers guide them to a green ridge with springs. Cyrene grows rich on horses, grain and silphium, a wild plant used as spice and medicine, which is pictured on its coins and picked until none is left.',
'錫拉島連年不雨，依德爾菲神諭抽籤派人出海殖民。柏柏人領他們到一處有泉水的青翠山脊。昔蘭尼靠馬匹、穀物與羅盤草致富；這種野生植物可作香料與藥材，還鑄在錢幣上，最後被採到一株不剩。',
{r:[r('gre','Settlers from Thera|錫拉島移民',[36.4,25.4],'cyre')],set:'gre:cyr'});
e('himera','carth',{y:-480},'hime','car gre','','Battle of Himera (480 BC)|希梅拉戰役;Ancient Carthage|古迦太基;Sicilian Wars|西西里戰爭;Hanno the Navigator|航海家漢諾','A sea empire|海上帝國',
'Carthage has gathered the old Phoenician ports from Tripolitania to Morocco into one league and holds the west of Sicily. In 480 BC the Greeks of Syracuse destroy its army at Himera, by tradition on the day of Salamis. The city turns to Africa, takes over farmland and taxes the Berbers who work it. Its admiral Hanno sails far down the Atlantic coast.',
'迦太基把從的黎波里塔尼亞到摩洛哥的腓尼基舊港結成聯盟，並占有西西里西部。前 480 年，敘拉古的希臘人在希梅拉消滅它的軍隊，相傳與薩拉米斯海戰同一天。迦太基於是轉向非洲內陸，占有農地，並向耕作的柏柏人徵稅。海軍將領漢諾則沿大西洋岸遠航南下。',
{r:[r('car','Hamilcar’s fleet|哈米爾卡的艦隊','cart','pale','hime')],set:'car:tripr sicw'});
e('agath','carth',{y:-310},'cart','gre car','agat','Agathocles of Syracuse|阿加托克利斯;Seventh Sicilian War|第七次西西里戰爭;Tophet|托非特（獻祭場）','The enemy lands in Africa|敵人登陸非洲',
'Besieged in Syracuse, the tyrant Agathocles slips out with a fleet, lands in Tunisia and burns his ships behind him. Panic in Carthage: according to Greek writers, 200 noble children are sacrificed to win back the gods. He fails in the end and deserts his army, but the Romans will remember that Carthage can be attacked at home.',
'僭主阿加托克利斯在敘拉古被圍，卻率艦隊溜出，登陸突尼西亞，並燒掉自己的船。迦太基大為恐慌，據希臘作家說，獻祭了兩百名貴族兒童以求神明回心轉意。他最後失敗，拋下軍隊逃走，但羅馬人會記得，迦太基可以在家門口被攻擊。',
{r:[r('gre','agat','syra',[37,11.2],'tunis')],alt:['Did Carthage sacrifice children?|迦太基真的獻祭兒童嗎？','Cemeteries with thousands of urns of burnt infants and young animals have been found. Some scholars read them, with the inscriptions, as sacrifices; others as a graveyard for babies who died naturally, and the stories as enemy slander.','考古發現數千個骨灰甕，裝著燒過的嬰兒與幼獸。有些學者依銘文認為是獻祭；另一些人則認為，那是夭折嬰兒的墓地，故事是敵人的抹黑。']});
e('punic1','carth',{y:-241},'egad','rom car ber','hami','First Punic War|第一次布匿戰爭;Mercenary War|傭兵戰爭;Hamilcar Barca|哈米爾卡‧巴卡','Rome learns to sail|羅馬學會航海',
'For 23 years Rome and Carthage fight over Sicily. Rome builds fleet after fleet and loses hundreds of ships in storms, but wins the last battle at sea. Carthage gives up the island and cannot pay its soldiers. Mercenaries and overtaxed Libyans rise together and nearly take the city. To make good the loss, General Hamilcar takes his army to Spain, and with it his son of nine.',
'羅馬與迦太基為西西里打了二十三年。羅馬造了一支又一支艦隊，數百艘毀於風暴，最後一場海戰卻贏了。迦太基放棄西西里，又付不出軍餉，傭兵與不堪重稅的利比亞人一起造反，差點攻下城市。為了彌補損失，將軍哈米爾卡率軍前往西班牙，帶著九歲的兒子。',
{r:[r('car','hami','cart',[36.2,1],'cnov')],set:'rom:sicw;car:spr'});
e('hannibal','carth',{y:-218},'cnov','car rom','hann','Hannibal|漢尼拔;Second Punic War|第二次布匿戰爭;Battle of Cannae|坎尼會戰','Hannibal|漢尼拔',
'That boy, Hannibal, marches from Spain over the Alps with elephants and Numidian horsemen, and for fifteen years no Roman army can drive him out of Italy. At Cannae in 216 BC he surrounds and kills perhaps 50,000 or more in a day. But Rome’s allies mostly stay loyal, and Carthage sends him little. The full campaign is told in the atlas of Rome.',
'那個孩子就是漢尼拔。他帶著戰象與努米底亞騎兵，從西班牙翻越阿爾卑斯山，十五年間沒有一支羅馬軍隊能把他趕出義大利。前 216 年在坎尼，他一天內包圍並殲滅約五萬人以上。但羅馬的盟邦大多沒有背叛，迦太基給他的支援也很少。完整戰役請看〈羅馬〉。',
{r:[r('car','hann','cnov',[39.7,-.6])]});
e('zama','carth',{y:-202},'zama','rom ber car','scip hann masi','Battle of Zama|札馬戰役;Masinissa|馬西尼薩;Numidia|努米底亞;Scipio Africanus|大西庇阿','A Berber king decides the war|決定戰局的柏柏國王',
'Scipio takes Spain, then lands in Africa. Masinissa, a Numidian prince whose kingdom was given to a rival, brings him the best cavalry in the world, and at Zama it comes back at the right moment to strike Hannibal from behind. Carthage keeps its city but not its fleet or empire. Masinissa unites Numidia and, over 50 years, settles nomads on farms and nibbles at Carthage’s land.',
'西庇阿拿下西班牙，再登陸非洲。王國被交給對手的努米底亞王子馬西尼薩，為他帶來當時最好的騎兵。在札馬，這支騎兵在關鍵時刻折返，從背後衝擊漢尼拔。迦太基保住城市，卻失去艦隊與帝國。馬西尼薩統一努米底亞，五十年間讓遊牧民定居耕作，並一點一點蠶食迦太基的土地。',
{r:[r('rom','scip',[37.8,12.4],[37.05,10.1],'zama'),r('car','hann',[38.8,16.8],[35.8,10.7],'zama'),r('ber','masi','cirt','zama')],set:'rom:spr sice'});
e('fall146','rome',{y:-146},'cart','rom car ber','masi','Third Punic War|第三次布匿戰爭;Siege of Carthage (Third Punic War)|迦太基圍城戰;Cato the Elder|老加圖;Polybius|波利比烏斯','Carthage must be destroyed|迦太基必須毀滅',
'Forbidden to fight without Rome’s leave, Carthage at last resists Masinissa, and that is the excuse. The old senator Cato has been ending every speech with the demand to destroy it. It hands over its weapons, is told to move inland, and holds out for three years. In 146 BC it is taken street by street and burned; 50,000 people are sold. The tale of salt ploughed into the ruins is a modern invention.',
'迦太基未經羅馬許可不得開戰，最後終於還手抵抗馬西尼薩，這就成了藉口。老元老加圖每次演說結尾，都要求毀滅它。迦太基交出武器後，又被要求遷往內陸，於是死守三年。前 146 年，羅馬軍逐街攻下並焚城，五萬人被賣為奴。所謂在廢墟上撒鹽，是近代才編出來的說法。',
{r:[r('rom','Scipio Aemilianus|小西庇阿',[37.8,12.4],'cart')],set:'rom:tunr',works:[w('The Histories, Book XXXVIII|《歷史》第三十八卷','Polybius|波利比烏斯','He stood beside the Roman commander, who wept as the city burned and quoted Homer on the fall of Troy, fearing that Rome’s day would come too.','他當時就站在羅馬統帥身旁。統帥看著城市燃燒而落淚，引用荷馬談特洛伊陷落的詩句，擔心羅馬也會有這一天。','Siege of Carthage (Third Punic War)')]});
e('jugurtha','rome',{y:-105},'cirt','ber rom','jugu','Jugurtha|朱古達;Jugurthine War|朱古達戰爭;Bocchus I|博庫斯一世','“A city for sale”|「一座待售的城市」',
'Masinissa’s grandson Jugurtha murders his cousins to rule alone and, when Rome objects, buys its senators one after another. War drags on from 112 BC, until his father-in-law, King Bocchus of Mauretania, hands him to a young officer named Sulla. He dies in a Roman prison. Bocchus is paid with western Numidia.',
'馬西尼薩之孫朱古達殺害堂兄弟以獨掌大權，羅馬抗議，他就一個接一個收買元老。前 112 年起戰事拖延多年，直到岳父、茅利塔尼亞國王博庫斯把他交給年輕軍官蘇拉。他死在羅馬獄中，博庫斯則得到努米底亞西部作為酬勞。',
{works:[w('The Jugurthine War|《朱古達戰爭》','Sallust|薩盧斯特','Leaving Rome, the king is said to have looked back and called it a city for sale, soon to perish if it finds a buyer.','據說國王離開羅馬時回頭說：這是一座待售的城市，只要找到買主，很快就會滅亡。','Jugurtha')]});
e('juba','rome',{y:-25},'chch','ber rom','juba','Juba II|朱巴二世;Cleopatra Selene II|克麗奧佩脫拉‧塞勒涅;Battle of Thapsus|塔普蘇斯戰役;Ptolemy of Mauretania|茅利塔尼亞的托勒密','The scholar and Cleopatra’s daughter|學者國王與豔后之女',
'In 46 BC Caesar beats his enemies at Thapsus and annexes Numidia; Cyrene has been Roman since 74. The baby prince of Numidia is shown in his triumph, grows up in Rome and becomes one of the most learned men of the age. Augustus makes him king of Mauretania and marries him to the daughter of Cleopatra and Antony. In AD 40 Caligula has their son killed and takes the kingdom.',
'前 46 年，凱撒在塔普蘇斯擊敗政敵，併吞努米底亞；昔蘭尼則從前 74 年起就屬羅馬。努米底亞的襁褓王子在凱旋式上被示眾，在羅馬長大，成為當代最博學的人之一。奧古斯都立他為茅利塔尼亞國王，並把克麗奧佩脫拉與安東尼的女兒嫁給他。公元 40 年，卡利古拉殺了他們的兒子，奪走王國。',
{set:'rom:constr tripr cyr'});
e('severus','rome',{y:203},'lept','rom ber','seve','Septimius Severus|塞提米烏斯‧塞維魯斯;Leptis Magna|大萊普提斯;Perpetua and Felicity|佩蓓圖與菲莉西蒂;Africa (Roman province)|羅馬非洲行省;Mauretania Tingitana|茅利塔尼亞西部行省','An emperor from Libya|來自利比亞的皇帝',
'All of the coast is Roman now, up to the Atlantic. Africa feeds the capital with grain and oil and builds amphitheatres and libraries; its farmers speak Punic and Berber. In 193 Septimius Severus of Leptis Magna, who is said to have kept his African accent, seizes the empire and covers his home town with marble. In 203, in Carthage, a young mother named Perpetua is thrown to the beasts for being a Christian.',
'如今整條海岸直到大西洋都屬羅馬。非洲以穀物與橄欖油供養首都，城裡有競技場與圖書館，鄉下農民說布匿語與柏柏語。193 年，大萊普提斯出身、據說始終帶著非洲口音的塞維魯斯奪得帝位，用大理石裝點故鄉。203 年在迦太基，年輕母親佩蓓圖因信基督教被丟給猛獸。',
{set:'rom:algw mor',works:[w('The Passion of Perpetua and Felicity|《佩蓓圖與菲莉西蒂殉道記》','Perpetua, and an unknown editor|佩蓓圖與佚名編者','Her prison diary, with its visions and her quarrels with her father, is one of the oldest surviving texts by a Christian woman.','她的獄中日記寫下異象，也寫與父親的爭執，是現存最早的基督徒女性著作之一。','Perpetua and Felicity')]});
A.S.note('severus','Caligula’s murder of King Ptolemy had been followed by revolt, and Mauretania became two provinces.','國王托勒密遇害後曾爆發起義，茅利塔尼亞此後劃為兩個行省。');
e('augustine','rome',{y:430},'hipp','van rom ber','augu geis','Augustine of Hippo|奧古斯丁;Donatism|多納徒派;Vandals|汪達爾人;Gaiseric|蓋薩里克;Siege of Hippo Regius|希波圍城戰','Augustine under siege|圍城中的奧古斯丁',
'For a century African Christians have been split: Donatists refuse priests who gave way in the persecutions, and many poor farmers side with them. Their opponent Augustine, son of a Berber-Roman family, writes the books that shape Western Christianity. He dies in Hippo as the Vandals besiege it. They have crossed from Spain in 429; in 439 their king Geiseric takes Carthage.',
'一世紀以來，非洲基督徒分裂為二：多納徒派拒絕接受在迫害中屈服過的神職人員，許多貧農支持他們。對手奧古斯丁出身柏柏與羅馬混合家庭，他的著作塑造了西方基督教。汪達爾人圍攻希波時，他死於城中。他們 429 年自西班牙渡海而來，439 年國王蓋薩里克攻下迦太基。',
{r:[r('van','geis','gibr','tang','tlem','hipp','cart')],set:'van:tunr constr tripr;ber:algw mor;vis:spr',works:[w('The City of God|《上帝之城》','Augustine|奧古斯丁','Written after Goths sacked Rome in 410: earthly states rise and fall, and none is God’s own.','寫於 410 年哥德人洗劫羅馬之後：地上的國家興起又衰亡，沒有一個等同於上帝之城。','Augustine of Hippo')]});
A.S.note('augustine','Beyond the coastal cities Berber chiefs rule themselves again, and Spain goes to the Visigoths.','沿海城市之外，柏柏首領重新自主；西班牙則落入西哥德人手中。');
e('vandal','rome',{y:455},'cart','van rom','geis','Gaiseric;Sack of Rome (455)|455 年洗劫羅馬;Vandal Kingdom|汪達爾王國','Carthage plunders Rome|迦太基洗劫羅馬',
'Six hundred years after Rome burned Carthage, a fleet sails from Carthage and strips Rome for two weeks: gold, bronze roof tiles, the treasures of the Temple in Jerusalem, an empress and her daughters. The Vandals burn and kill less than their name suggests. Cutting off Africa’s grain and taxes helps to finish the western empire, which ends in 476.',
'羅馬焚毀迦太基六百年後，一支艦隊從迦太基出發，把羅馬搜刮了兩週：黃金、鍍金銅瓦、耶路撒冷聖殿的寶物，還帶走皇后與她的女兒。汪達爾人燒殺其實沒有後世說的那麼凶。失去非洲的糧食與稅收，加速了西羅馬滅亡，帝國在 476 年告終。',
{r:[r('van','geis','cart',[39.8,12.5])],set:'van:sicw sice'});
e('belis','rome',{y:533},'cart','rom van ber','beli','Vandalic War|汪達爾戰爭;Belisarius|貝利薩留;Byzantine North Africa|拜占庭北非;Battle of Tricamarum|特里卡馬倫戰役','Constantinople takes it back|君士坦丁堡收復失地',
'The emperor Justinian sends Belisarius with about 15,000 men. In three months the Vandal kingdom is gone. Sicily follows in 535. But the new rulers have to fight the Berbers of the mountains for years, and the historian Procopius, who came with the army, thought the country had been emptied.',
'皇帝查士丁尼派貝利薩留率約一萬五千人出征，三個月內汪達爾王國便滅亡，535 年再取西西里。但新統治者得與山區柏柏人連年作戰。隨軍而來的史家普羅科匹厄斯認為，這片土地已被掏空。',
{r:[r('rom','beli',[36.6,22.8],[37,15.2],[35.2,11],'cart')],set:'rom:tunr constr tripr sicw sice'});
e('kahina','islam',{y:698,approx:1},'aure','cal ber rom','uqba kahi','Muslim conquest of the Maghreb|穆斯林征服馬格里布;Kairouan|凱魯萬;Uqba ibn Nafi|歐格白;Kahina|卡希娜;Battle of Carthage (698)|698 年迦太基戰役','Arabs, and a queen in the mountains|阿拉伯人與山中女王',
'Arab armies reach Tripoli in the 640s. In 670 Uqba ibn Nafi founds Kairouan, a camp that becomes a holy city; a Berber army kills him in 683. The Byzantines lose Carthage for good in 698. In the Aurès a woman the Arabs call al-Kahina, the seer, beats their general and holds the country for some years. She falls around 700. Berbers join the conquerors’ army, and their faith.',
'640 年代，阿拉伯軍抵達的黎波里。670 年，歐格白建立凱魯萬，軍營後來成了聖城；683 年他遭柏柏軍殺死。698 年，拜占庭永久失去迦太基。在奧雷斯山區，一位被阿拉伯人稱為「卡希娜」（女先知）的女子擊敗他們的將軍，統領當地數年，約 700 年敗亡。柏柏人隨後加入征服者的軍隊，也接受了他們的信仰。',
{r:[r('cal','uqba','cair','cyre','trip','kair',[35.5,-3],'tang'),r('ber','kahi','aure','cart')],set:'cal:tunr constr tripr cyr fez',alt:['The burnt orchards|焚毀的果園','Arab historians writing centuries later say she had the towns and orchards destroyed so that the invaders would find nothing to want. Some call her Jewish, others Christian. Every later movement in Algeria has claimed her.','幾百年後的阿拉伯史家說，她下令毀掉城鎮與果園，好讓入侵者無物可貪。有人說她是猶太人，也有人說是基督徒。後來阿爾及利亞的各種運動，都把她奉為自己人。']});
e('tariq','islam',{y:711,m:4},'gibr','cal ber vis','tari','Tariq ibn Ziyad|塔里克;Muslim conquest of the Iberian Peninsula|穆斯林征服伊比利;Musa ibn Nusayr|穆薩','A Berber army crosses to Spain|柏柏軍渡海入西班牙',
'By about 709 the governor Musa holds everything to the Atlantic. In spring 711 his commander Tariq, most likely a Berber, crosses with about 7,000 men, mostly Berbers, and lands under a rock that still carries his name: Jabal Tariq, Gibraltar. The Visigoth king is killed that summer. Within a few years nearly all Iberia is under Muslim rule.',
'約 709 年，總督穆薩已控制直到大西洋的土地。711 年春，很可能是柏柏人的部將塔里克率約七千人渡海，士兵多為柏柏人。他登陸處的巨岩至今仍冠他的名字：塔里克山，即直布羅陀。那年夏天西哥德國王戰死，幾年內幾乎整個伊比利都歸穆斯林統治。',
{r:[r('cal','tari','tang','gibr','cord')],set:'cal:algw mor mors spr'});
e('revolt','islam',{y:740},'tang','ber cal','','Berber Revolt|柏柏大起義;Kharijites|哈里吉派;Rustamid dynasty|魯斯塔姆王朝;Barghawata|貝爾加瓦塔','The Berbers throw out the caliph|柏柏人趕走哈里發',
'Converts are supposed to be equals. Instead governors tax Berbers like unbelievers and take their daughters as tribute. In 740 the Berbers of Tangier rise, led, the chronicles say, by a former water-carrier, and preach that any good Muslim may be caliph. They destroy a Syrian army. From Tlemcen to the Atlantic no caliph in the East will ever rule again.',
'改信伊斯蘭的人理應平等，總督卻仍把柏柏人當成異教徒課稅，還徵走他們的女兒。740 年，丹吉爾的柏柏人起義，據史書說，領頭的曾是挑水夫。他們宣揚，任何虔誠的穆斯林都可以當哈里發，並殲滅一支敘利亞大軍。從特萊姆森到大西洋，東方的哈里發從此再也沒能統治。',
{set:'ber:algw mor mors'});
e('fez','islam',{y:809},'fes','idr agh ber','idri','Idrisid dynasty|伊德里斯王朝;Fez, Morocco|非斯;Aghlabids|阿格拉布王朝;University of al-Qarawiyyin|卡拉維因大學','Fez and Kairouan|非斯與凱魯萬',
'A descendant of the Prophet escapes a massacre in Arabia and is taken in by Berbers near Volubilis; his son Idris II makes Fez a capital. In 859, by tradition, a merchant’s daughter from Kairouan, Fatima al-Fihri, pays for the mosque that becomes the Qarawiyyin university. In Tunisia the Aghlabids rule from 800 in the caliph’s name. Spain has had its own Umayyad emirs since 756.',
'先知的一名後裔逃過阿拉伯的屠殺，在瓦盧比利斯附近得到柏柏人收留，兒子伊德里斯二世定都非斯。相傳 859 年，凱魯萬富商之女法蒂瑪‧菲赫里出資興建清真寺，日後成為卡拉維因大學。突尼西亞自 800 年起由阿格拉布家族以哈里發名義統治，西班牙則從 756 年起有自己的後伍麥亞埃米爾。',
{set:'idr:mor;agh:tunr constr tripr;and:spr;ber:fez'});
e('sicily','islam',{y:827},'pale','agh rom','','Muslim conquest of Sicily|穆斯林征服西西里;Emirate of Sicily|西西里酋長國;Aghlabids','Seventy-five years to take an island|花七十五年拿下一座島',
'A Byzantine admiral in trouble invites the Aghlabids over. The scholar Asad ibn al-Furat, about seventy, leads Arabs and Berbers across in 827. Palermo falls in 831, Syracuse in 878, Taormina in 902. The new masters bring lemons, sugar cane and irrigation. In 846 raiders even plunder Saint Peter’s in Rome.',
'一名惹上麻煩的拜占庭海軍將領，請阿格拉布人來幫忙。827 年，年約七十的法學家阿薩德率阿拉伯人與柏柏人渡海。巴勒摩 831 年陷落，敘拉古 878 年，陶爾米納 902 年。新主人帶來檸檬、甘蔗與灌溉技術。846 年，襲擊者甚至劫掠了羅馬的聖伯多祿大殿。',
{r:[r('agh','Asad ibn al-Furat|阿薩德','kair',[36.9,11.2],'pale','syra')],set:'agh:sicw sice'});
e('fatimid','islam',{y:909},'mahd','fat agh ber','ubay','Fatimid Caliphate|法蒂瑪王朝;Kutama|庫塔馬人;Abdallah al-Mahdi Billah|馬赫迪;Mahdia|馬赫迪耶','A hidden imam appears|隱遁的伊瑪目現身',
'A Shi’a missionary wins over the Kutama Berbers of eastern Algeria; in 909 their army ends the Aghlabids and frees from prison a man who declares himself the Mahdi, caliph and descendant of Fatima. He builds Mahdia on a headland. The dynasty wants the whole Muslim world. In 969 it takes Egypt, and in 973 the caliph moves to Cairo with his fathers’ coffins.',
'一名什葉派傳教者贏得阿爾及利亞東部庫塔馬柏柏人的支持。909 年，他們的軍隊滅掉阿格拉布王朝，救出獄中一人，他宣布自己是馬赫迪、哈里發與法蒂瑪的後裔，並在海岬上建起馬赫迪耶。王朝要的是整個伊斯蘭世界。969 年攻下埃及，973 年，哈里發帶著祖先的靈柩遷往開羅。',
{r:[r('fat','Kutama army|庫塔馬軍',[36.3,5.7],'kair','mahd'),r('fat','To Egypt, 969|969 年東征埃及','mahd','trip','cyre','alex','cair')],set:'fat:tunr constr tripr algw cyr sicw sice;ber:mor'});
e('hilal','berb',{y:1057},'kair','hil zir','muiz','Banu Hilal|希拉勒部族;Zirid dynasty|齊里王朝;Taghribat Bani Hilal|希拉勒西遷史詩;Al-Mu’izz ibn Badis|穆儀茲;Hammadid dynasty|哈馬德王朝','The tribes sent as a punishment|被派來懲罰的部族',
'The Fatimids left Africa to the Berber Zirids. When Al-Mu’izz ibn Badis switches to the Sunni caliph in Baghdad, Cairo gives Arab nomads who are troubling Upper Egypt leave to go west. They beat the Zirids in 1052 and plunder Kairouan in 1057. Trade shifts to the coast. Over the centuries their speech makes the countryside Arabic.',
'法蒂瑪王朝把非洲交給柏柏人的齊里家族。穆儀茲‧伊本‧巴迪斯改奉巴格達的遜尼派哈里發後，開羅便放任在上埃及作亂的阿拉伯遊牧部族西去。他們 1052 年擊敗齊里軍，1057 年洗劫凱魯萬，貿易於是移往沿海。數百年間，他們的語言讓鄉村也說起阿拉伯語。',
{r:[r('hil','Banu Hilal|希拉勒部族','cair','cyre','trip','kair')],set:'zir:tunr constr algw;hil:tripr',alt:['Locusts, or neighbours?|蝗蟲，還是鄰居？','Ibn Khaldun wrote that they fell on Africa like locusts, and French colonial historians made much of it. Recent scholars see slower migration, and cities already in decline. In the great oral epic the Hilal are the heroes.','伊本‧赫勒敦說他們像蝗蟲一樣撲來，法國殖民史家大加渲染。近代學者看到的是較緩慢的遷徙，城市在那之前已經衰落。而在著名的口傳史詩裡，希拉勒人是英雄。']});
A.S.note('hilal','The Hammadids, a branch of the same family, hold eastern Algeria. Normans take Sicily between 1061 and 1091.','同族分支哈馬德王朝據有阿爾及利亞東部。1061 至 1091 年間，諾曼人奪取西西里。');
e('almorav','berb',{y:1086,m:10},'zall','alm and spa','yusu','Almoravid dynasty|穆拉比特王朝;Yusuf ibn Tashfin|尤蘇夫‧伊本‧塔什芬;Battle of Sagrajas|薩拉卡戰役;Marrakesh|馬拉喀什;Taifa|泰法諸國','The veiled men|蒙面人',
'Desert Berbers who wear veils and live on meat and milk start a movement of strict religion in the western Sahara. They found Marrakesh around 1070 and take the gold road and the coast as far as Algiers. When Castile seizes Toledo in 1085, the petty kings of Muslim Spain call for help, though it may cost them their thrones. Yusuf wins at Sagrajas, and by 1094 has swept most of the kings away.',
'撒哈拉西部一群蒙著面、以肉與奶為食的沙漠柏柏人，發起嚴守教規的運動。他們約 1070 年建立馬拉喀什，掌握黃金商路，並拿下直到阿爾及爾的海岸。1085 年卡斯提亞奪取托雷多，西班牙的穆斯林小王們明知可能丟掉王位，仍然求援。尤蘇夫在薩拉卡獲勝，到 1094 年已掃除大部分小王。',
{r:[r('alm','yusu','azou','mark','fes','gibr','zall')],set:'alm:mor mors algw spr dsah;nor:sicw sice',works:[w('Attributed to al-Mu’tamid|傳為穆塔米德所說','Al-Mu’tamid ibn Abbad, king of Seville|塞維亞王穆塔米德','Warned that the Almoravids would swallow him, he answered that he would rather herd camels in Africa than pigs in Castile. He died a prisoner in Morocco.','有人警告他會被穆拉比特人吞掉，他說寧可到非洲放駱駝，也不願在卡斯提亞養豬。最後他死於摩洛哥囚禁中。','Al-Mu’tamid ibn Abbad|穆塔米德')]});
e('almohad','berb',{y:1147},'mark','amd alm nor','tuma mumi','Almohad Caliphate|穆瓦希德王朝;Ibn Tumart|伊本‧圖馬爾特;Abd al-Mu’min|阿卜杜勒慕敏;Kingdom of Africa|諾曼非洲王國','The whole Maghreb under one Berber ruler|柏柏人統一整個馬格里布',
'Ibn Tumart comes home from study in the East, smashes wine jars and musical instruments, and declares himself Mahdi in the High Atlas. His follower Abd al-Mu’min, a potter’s son, takes Marrakesh in 1147. King Roger of Sicily has meanwhile seized Mahdia and Tripoli. By 1160 the Almohads have driven him out, and for the only time in history one Berber government rules from Tripoli to the Atlantic.',
'伊本‧圖馬爾特從東方學成歸來，砸酒罈、摔樂器，在高阿特拉斯山自稱馬赫迪。追隨者阿卜杜勒慕敏是陶匠之子，1147 年攻下馬拉喀什。其間西西里國王羅傑奪取了馬赫迪耶與的黎波里。到 1160 年，穆瓦希德人把他趕走，從的黎波里到大西洋由一個柏柏政權統治，這是歷史上唯一一次。',
{r:[r('amd','mumi','tinm','mark','fes','alg','tunis','trip'),r('nor','Roger’s fleet|羅傑的艦隊','pale','mahd')],set:'amd:mor mors algw constr tunr tripr spr;ber:dsah'});
e('navas','berb',[1212,7,16],'nava','spa amd','','Battle of Las Navas de Tolosa|托洛薩的納瓦斯戰役;Averroes|阿威羅伊;Maimonides|邁蒙尼德;Almohad Caliphate','A century of minds, and a lost battle|思想的世紀，與一場敗仗',
'The court doctor in Marrakesh is Averroes, whose commentaries bring Aristotle back to Europe. But the Almohads also make Jews and Christians convert or leave; the family of Maimonides, the great Jewish thinker, goes from Córdoba to Fez and on to Cairo. In 1212 the kings of Spain together break the Almohad army. Córdoba is lost in 1236, Seville in 1248, and the empire falls apart.',
'馬拉喀什的宮廷醫師是阿威羅伊，他的註釋讓亞里斯多德重回歐洲。但穆瓦希德人也逼迫猶太人與基督徒改宗或離開，偉大的猶太思想家邁蒙尼德一家，從哥多華輾轉到非斯，再到開羅。1212 年，西班牙諸王聯手擊潰穆瓦希德大軍。哥多華 1236 年失守，塞維亞 1248 年失守，帝國隨之瓦解。',
{r:[r('spa','Alfonso VIII and allies|阿方索八世與盟軍',[39.8,-4],'nava'),r('amd','Muhammad al-Nasir|納西爾','mark','cord','nava')],set:'spa:spr'});
e('three','berb',{y:1270},'tunis','haf mrn zay eur','','Hafsid dynasty|哈夫斯王朝;Marinid Sultanate|馬林王朝;Zayyanid dynasty|扎亞尼德王朝;Eighth Crusade|第八次十字軍東征','Three kingdoms|三個王國',
'The Almohad lands break into the three parts still seen on the map: Hafsids in Tunis, Zayyanids in Tlemcen, Marinids, who take Marrakesh in 1269, in Fez. In 1270 Louis IX of France brings a crusade to Tunis and dies there of disease. Tunis soon trades with Venice and Aragon. Granada, in Spain, holds out under its own kings until 1492.',
'穆瓦希德的土地裂成三塊，輪廓至今猶在：突尼斯的哈夫斯王朝、特萊姆森的扎亞尼德王朝，以及 1269 年攻下馬拉喀什、定都非斯的馬林王朝。1270 年，法王路易九世率十字軍來到突尼斯，病死當地。突尼斯不久便與威尼斯、亞拉岡通商。西班牙的格拉納達則由自己的國王守到 1492 年。',
{r:[r('eur','Louis IX|路易九世',[39.2,9.1],'tunis')],set:'haf:tunr constr tripr;zay:algw;mrn:mor mors;spa:sicw sice;egs:cyr'});
A.S.note('three','Sicily passes to Aragon after 1282. Cyrenaica has followed Egypt, now under its Mamluk sultans.','西西里在 1282 年後轉歸亞拉岡。昔蘭尼加則隨埃及，此時歸馬木路克蘇丹。');
e('khaldun','berb',{y:1377},'tlem','haf mrn zay','khal','Ibn Khaldun|伊本‧赫勒敦;Muqaddimah|歷史緒論;Ibn Battuta|伊本‧巴圖塔;Black Death|黑死病','The man who explained it all|看透興亡的人',
'Ibn Khaldun of Tunis loses his parents to the plague in 1348, serves and betrays rulers in Fez, Granada and Béjaïa, and sits in prison. Then he withdraws to a castle in western Algeria and writes the Muqaddimah in five months: how solidarity makes dynasties, and comfort unmakes them. Ibn Battuta of Tangier, back after nearly thirty years, has by then dictated his travels as far as China.',
'突尼斯人伊本‧赫勒敦在 1348 年的瘟疫中失去雙親，先後在非斯、格拉納達與貝賈亞替君主效力又背棄他們，還坐過牢。之後他隱居阿爾及利亞西部的城堡，五個月寫成《歷史緒論》：團結造就王朝，安逸則使它瓦解。在他之前，丹吉爾人伊本‧巴圖塔旅行近三十年歸來，口述了遠達中國的遊記。',
{works:[w('Muqaddimah (1377)|《歷史緒論》（1377）','Ibn Khaldun|伊本‧赫勒敦','He compares a dynasty to a person: it is born, matures and dies, usually within about 120 years.','他把王朝比作人：會出生、成熟、死亡，通常不出一百二十年。','Muqaddimah'),w('The Rihla (1355)|《伊本‧巴圖塔遊記》（1355）','Ibn Battuta|伊本‧巴圖塔','Of all the cities he saw, he said, his own country was the best.','他說，看過這麼多城市，還是自己的家鄉最好。','Ibn Battuta')]});
e('ceuta','cors',[1415,8,21],'ceut','por mrn spa','','Conquest of Ceuta|征服休達;Spanish conquest of Oran (1509)|1509 年西班牙征服奧蘭;Melilla|梅利利亞;Expulsion of Jews from Spain|西班牙驅逐猶太人','Europe comes across the strait|歐洲人渡過海峽',
'Portugal takes Ceuta in a day: its first step overseas. After Granada falls in 1492 Spain drives out the Jews, many to Fez, and follows across the water: Melilla in 1497, Oran in 1509, Tripoli in 1510. Ceuta and Melilla are Spanish to this day. The old dynasties cannot stop them, and the coast looks for someone who can fight at sea.',
'葡萄牙一天就攻下休達，這是它走向海外的第一步。1492 年格拉納達陷落後，西班牙驅逐猶太人，許多人逃到非斯；西班牙人隨後也渡海而來，1497 年取梅利利亞、1509 年取奧蘭、1510 年取的黎波里。休達與梅利利亞至今仍屬西班牙。舊王朝擋不住他們，沿海居民於是尋找能在海上打仗的人。',
{r:[r('por','John I|若昂一世',[38.7,-9.2],'ceut'),r('spa','Spanish fleet|西班牙艦隊','cnov','oran','trip')],set:'spa:tripr'});
e('barb','cors',{y:1516,y2:1529},'alg','ott spa zay','aruj hayr','Aruj Barbarossa|阿魯吉‧巴巴羅薩;Hayreddin Barbarossa|海雷丁‧巴巴羅薩;Regency of Algiers|阿爾及爾攝政國;Capture of Algiers (1516)|1516 年攻占阿爾及爾','The Barbarossa brothers|巴巴羅薩兄弟',
'Algiers asks two corsair brothers from Lesbos for help against the Spanish. Aruj kills the local ruler and takes the city, and dies fighting Spaniards near Tlemcen in 1518. Hayreddin offers Algiers to the Ottoman sultan and gets cannon and janissaries. In 1529 he blows up the Spanish fort in the harbour and builds a mole from the stones. Algiers becomes the capital of a new state.',
'阿爾及爾向兩位來自萊斯博斯島的海盜兄弟求援，對抗西班牙人。阿魯吉殺了當地統治者，奪下城市，1518 年在特萊姆森附近與西班牙人作戰身亡。海雷丁把阿爾及爾獻給鄂圖曼蘇丹，換得大砲與禁衛軍。1529 年，他炸掉港口的西班牙要塞，用石塊築起防波堤，阿爾及爾從此成為新國家的首都。',
{r:[r('ott','aruj',[36.9,5],'alg','tlem')],set:'ott:algw constr'});
e('charles','cors',{y:1541,m:10},'alg','spa ott haf','char hayr','Conquest of Tunis (1535)|1535 年征服突尼斯;Algiers expedition (1541)|1541 年遠征阿爾及爾;Conquest of Tunis (1574)|1574 年征服突尼斯;Siege of Tripoli (1551)|1551 年的黎波里圍城戰','The emperor and the storm|皇帝與風暴',
'Emperor Charles V takes Tunis himself in 1535 and puts a Hafsid back as his vassal. In October 1541 he lands at Algiers with a great armada, Cortés among the officers; a storm wrecks some 150 ships and he barely gets away. The Ottomans take Tripoli in 1551 from the Knights of Malta, and Tunis for good in 1574. From Algiers to Egypt the coast is now Ottoman.',
'1535 年，皇帝查理五世親自攻下突尼斯，扶持哈夫斯王公當附庸。1541 年 10 月，他率大艦隊登陸阿爾及爾，軍官中還有科爾特斯，不料一場風暴毀掉約一百五十艘船，他勉強脫身。鄂圖曼 1551 年從馬爾他騎士團手中奪取的黎波里，1574 年永久占領突尼斯。從阿爾及爾到埃及，沿海都屬鄂圖曼。',
{r:[r('spa','char',[39.5,2.7],'alg')],set:'spa:tunr;ott:tripr cyr fez'});
e('kings','cors',[1578,8,4],'alca','saa por ott','seba mans','Battle of Alcácer Quibir|馬哈贊河戰役;Saadi Sultanate|薩阿德王朝;Ahmad al-Mansur|曼蘇爾;Sebastian of Portugal|塞巴斯蒂安','The battle of three kings|三王之戰',
'The Saadis, from the south, have pushed the Portuguese out of most ports and taken Fez in 1549. King Sebastian of Portugal, 24, invades with a deposed sultan at his side. In one summer day both die, and so does the reigning sultan, of illness, in his litter. Portugal, without an heir, falls to Spain two years later. The new sultan, al-Mansur, builds with the ransoms, and in 1591 sends an army to Timbuktu.',
'來自南方的薩阿德王朝已把葡萄牙人逐出大部分港口，1549 年拿下非斯。二十四歲的葡王塞巴斯蒂安帶著被廢的蘇丹入侵。一個夏日之內，兩人都喪命，在位的蘇丹也病死轎中。葡萄牙王位後繼無人，兩年後落入西班牙手中。新蘇丹曼蘇爾用贖金大興土木，1591 年又派兵遠征廷巴克圖。',
{r:[r('por','seba',[37.1,-8.6],'tang','alca'),r('saa','Abd al-Malik|阿卜杜勒馬利克','mark','alca')],set:'saa:mor mors;ott:tunr'});
A.S.note('kings','(On the map Tunis turns Ottoman here: it fell for good in 1574.)','（突尼斯 1574 年已被鄂圖曼永久占領，地圖在這一幕變色。）');
e('captive','cors',{y:1580},'alg','ott spa','cerv','Barbary corsairs|巴巴里海盜;Barbary slave trade|巴巴里奴隸貿易;Miguel de Cervantes|塞萬提斯;Regency of Algiers','Cervantes in chains|鎖鏈中的塞萬提斯',
'A Spanish soldier going home is taken at sea in 1575 and spends five years as a slave in Algiers. He tries four times to escape before monks pay his ransom. His name is Miguel de Cervantes. Corsairs of Algiers, Tunis, Tripoli and Salé live by ships and captives; one historian estimates a million or more Europeans taken over three centuries, others think it far fewer. Christian corsairs from Malta and Livorno sell Muslims the same way.',
'1575 年，一名返鄉的西班牙士兵在海上被擄，在阿爾及爾當了五年奴隸，四度逃跑失敗，最後由修士付清贖金。他就是塞萬提斯。阿爾及爾、突尼斯、的黎波里與薩累的海盜，靠劫船擄人為生；一位史家估計三百年間有百萬以上歐洲人被擄，也有人認為遠少於此。馬爾他與利沃諾的基督徒海盜，也同樣販賣穆斯林。',
{works:[w('Don Quixote, Part One, “The Captive’s Tale” (1605)|《唐吉訶德》上卷〈俘虜的故事〉（1605）','Miguel de Cervantes|塞萬提斯','A prisoner in Algiers mentions a Spanish soldier “named de Saavedra”, who did many things for liberty: the author, walking through his own book.','阿爾及爾的俘虜提到一位姓薩維德拉的西班牙士兵，為自由做過許多事。那正是作者，走進了自己的書裡。','Miguel de Cervantes')]});
e('morisco','cors',{y:1609},'sale','spa saa','','Expulsion of the Moriscos|驅逐摩里斯科人;Republic of Salé|薩累共和國;Jan Janszoon|揚‧揚松;Turkish Abductions|冰島劫擄事件','The last Muslims of Spain|西班牙最後的穆斯林',
'Spain expels about 300,000 Moriscos, descendants of Muslims who had been baptised by force a century earlier. They bring crafts and a grudge to Tunis, Algiers and Morocco. At Salé, across the river from Rabat, exiles and renegades run a pirate republic from 1627. Its best-known admiral is a Dutchman. That year corsairs carry off some 400 people from Iceland.',
'西班牙驅逐約三十萬名摩里斯科人，他們的祖先是一世紀前被迫受洗的穆斯林。他們把手藝與怨恨帶到突尼斯、阿爾及爾與摩洛哥。1627 年起，流亡者與改宗者在薩累（與拉巴特隔河相望）建立海盜共和國，最有名的艦隊司令是荷蘭人。同年，海盜還從冰島擄走約四百人。',
{r:[r('spa','Expelled Moriscos|被逐的摩里斯科人',[39.4,-.3],'oran'),r('spa','Expelled Moriscos|被逐的摩里斯科人',[37.3,-6],'sale')]});
e('ismail','cors',{y:1672},'mekn','ala','isma','Ismail Ibn Sharif|穆萊‧伊斯梅爾;Black Guard|黑衛軍;Meknes|梅克內斯;Alawi dynasty|阿拉維王朝;English Tangier|英屬丹吉爾','The sultan of Meknes|梅克內斯的蘇丹',
'After decades of civil war the Alaouites, descendants of the Prophet from the desert oases, unite Morocco in the 1660s; the present king is of the same family. Moulay Ismail rules for 55 years with an army of Black slave soldiers, keeps the Ottomans out, takes Tangier when the English leave in 1684, and builds Meknes with thousands of captives. He asks Louis XIV for a daughter in marriage.',
'經歷數十年內戰，來自沙漠綠洲、自稱先知後裔的阿拉維家族在 1660 年代統一摩洛哥，今天的國王就出自這個家族。穆萊‧伊斯梅爾靠黑人奴隸兵統治五十五年，擋住鄂圖曼人，1684 年在英國人撤離後收回丹吉爾，並役使數千名俘虜興建梅克內斯。他還向路易十四求娶公主。',
{set:'ala:mor mors',alt:['867 children|八百六十七個孩子','European visitors told of hundreds of children and of slaves beheaded on a whim. In 2014 scientists calculated that the number was possible. Moroccan tradition remembers above all peace on the roads.','歐洲訪客說他有數百名子女，還會隨興砍奴隸的頭。2014 年有學者計算，這個子女數並非不可能。摩洛哥人記得的，則主要是道路平安。']});
e('beys','cors',{y:1711},'trip','kar tun dey ott','','Karamanli dynasty|卡拉曼利王朝;Husainid dynasty|侯賽因王朝;Regency of Algiers;Ottoman Tripolitania|鄂圖曼的黎波里塔尼亞','Three states that only salute the sultan|只在名義上臣服的三國',
'Istanbul is far away. In Algiers the soldiers elect their own dey from 1671, and from 1710 he sends the sultan’s pasha home. In Tunis a cavalry officer, Husayn ibn Ali, founds in 1705 a dynasty that lasts until 1957. In Tripoli the officer Ahmed Karamanli takes power in 1711 and has his rivals killed at a banquet. All three still pray for the sultan and send him presents.',
'伊斯坦堡天高皇帝遠。1671 年起，阿爾及爾的士兵自選德伊；1710 年起，德伊索性把蘇丹派來的帕夏送走。突尼斯的騎兵軍官侯賽因‧本‧阿里在 1705 年建立王朝，延續到 1957 年。的黎波里的軍官艾哈邁德‧卡拉曼利 1711 年奪權，在宴席上殺光對手。三國仍為蘇丹祈禱，也照樣送禮。',
{set:'dey:algw constr;tun:tunr;kar:tripr cyr fez'});
e('shores','end',{y:1804,m:2},'trip','us kar','deca yusk','First Barbary War|第一次巴巴里戰爭;Stephen Decatur|迪凱特;Battle of Derna (1805)|德爾納戰役;Treaty of Tripoli|的黎波里條約','To the shores of Tripoli|直到的黎波里海岸',
'Without the British navy to protect them, Americans lose ships and sailors, and at one point pay about a tenth or more of the federal income in tribute and ransom. Yusuf Karamanli asks for more in 1801. Jefferson sends warships. The frigate Philadelphia runs aground; Decatur slips in and burns it. In 1805 eight marines and some 400 Arabs and Greeks march from Egypt and take Derna. The marines still sing about it.',
'失去英國海軍保護後，美國商船與水手屢遭劫擄，有一段時間，付出的貢金與贖金約占聯邦歲入的十分之一以上。1801 年，尤蘇夫‧卡拉曼利還要加碼，傑佛遜便派出軍艦。巡防艦費城號擱淺被俘，迪凱特潛入港口將它燒毀。1805 年，八名陸戰隊員與約四百名阿拉伯人、希臘人從埃及行軍，攻下德爾納。陸戰隊軍歌至今還在唱這件事。',
{r:[r('us','Decatur|迪凱特',[37.07,15.4],'trip'),r('us','Eaton and Hamet Karamanli|伊頓與哈邁特‧卡拉曼利','alex','dern')]});
e('exmouth','end',[1816,8,27],'alg','eur dey','','Bombardment of Algiers (1816)|1816 年砲擊阿爾及爾;Second Barbary War|第二次巴巴里戰爭;Barbary corsairs;Yusuf Karamanli|尤蘇夫‧卡拉曼利','The end of the corsairs|海盜的終結',
'With Napoleon gone, Europe’s navies have time. In 1815 Decatur forces Algiers to free Americans without payment. On 27 August 1816 a British and Dutch fleet under Lord Exmouth fires some 50,000 shot into the harbour in nine hours and burns nearly every ship. Over 1,000 captives are freed in the city, some 3,000 in all. The states of the coast lose their income and borrow in Marseille and Livorno.',
'拿破崙倒臺，歐洲海軍有空了。1815 年，迪凱特迫使阿爾及爾無償釋放美國人。1816 年 8 月 27 日，埃克斯茅斯勳爵率英荷艦隊向港口連轟九小時，射出約五萬發砲彈，幾乎燒光所有船隻。城內釋放一千多名俘虜，前後共約三千人。沿海各國失去財源，只好向馬賽與利沃諾借錢。',
{r:[r('eur','Lord Exmouth|埃克斯茅斯',[36,-3],'alg')]});
e('whisk','end',{y:1827,m:4},'alg','dey eur','','Pierre Deval|德瓦爾（法國領事）;Hussein Dey|侯賽因德伊;Regency of Algiers;French conquest of Algeria|法國征服阿爾及利亞','A debt, and a slap|一筆債，一記拍打',
'It is France that owes money: for wheat sold to feed its armies in the 1790s. The dey asks the consul once more why his letters are not answered, does not like the reply, and hits him with his fly whisk. France blockades Algiers. In 1830 it will come with an army and stay for 132 years. That is where the next atlas, Modern North Africa, begins.',
'這回欠錢的是法國：1790 年代，它向阿爾及爾賒購小麥餵養軍隊。德伊再次質問領事，為何去信都沒有回音，對答覆不滿，便用蠅拂打了他。法國隨即封鎖阿爾及爾。1830 年，它將帶著軍隊前來，一待就是一百三十二年。接下來的故事，請看〈北非近現代〉。');
A.write('carthage',{title:'North Africa from Carthage to the Corsairs Atlas|北非：迦太基到巴巴里海盜地圖',short:'Carthage to the Corsairs|迦太基到巴巴里海盜',sub:'Tunisia, Algeria, Morocco and Libya, c. 814 BC to 1827: Hannibal, Augustine, the Berber empires, Barbarossa|突尼西亞、阿爾及利亞、摩洛哥與利比亞，約前 814 年到 1827 年：漢尼拔、奧古斯丁、柏柏帝國、巴巴羅薩',accent:'#7a4f8f',focus:[14,24],bbox:[26,40,-14,26],
views:[['all','North Africa|北非',[26.5,39.5,-13,25.5]],['ifr','Tunisia and Sicily|突尼西亞與西西里',[33,38.6,6,16]],['mor','Morocco and Spain|摩洛哥與西班牙',[29,39.7,-12,3]]],
labels:[[38.4,8.2,'Mediterranean Sea|地中海','sea'],[33.5,-12,'Atlantic Ocean|大西洋','sea'],[25.5,5,'Sahara|撒哈拉','land'],[27.5,28.5,'Egypt|埃及','land']],
phases:[['carth','#7a4f8f','Carthage|迦太基','c. 814–202 BC'],['rome','#a03a3a','Rome, Vandals, Byzantium|羅馬、汪達爾與拜占庭','146 BC–533'],['islam','#3f7f4f','Islam comes west|伊斯蘭西傳','698–909'],['berb','#4a4a6a','The Berber empires|柏柏帝國','1057–1377'],['cors','#8f3040','Spaniards, Ottomans, corsairs|西班牙人、鄂圖曼與海盜','1415–1711'],['end','#4a6fb0','The end of the old order|舊秩序的終結','1804–1827']],
intro:['This is North Africa west of Egypt, before the French came. The people underneath all the changes are the Berbers.|這是法國人到來之前、埃及以西的北非。底下那層始終不變的居民，是柏柏人。','Follow the colour of Tunisia: whoever held it could reach Sicily, and whoever held Sicily could reach it. Morocco, at the far end, usually went its own way.|請留意突尼西亞的顏色：誰拿下它，就能進攻西西里；反過來也一樣。遠在西端的摩洛哥，多半走自己的路。'],
caveats:['Before modern times rule was firm in the cities and plains and thin in mountains and desert. The Sahara is mostly shown as belonging to the Berber peoples who lived there. Granada (to 1492) and the Spanish and Portuguese forts on the coast are not drawn separately.|近代以前，城市與平原的統治較穩固，山區與沙漠則很薄弱。撒哈拉大多畫成當地柏柏各族所有。格拉納達（到 1492 年）與沿海的西、葡要塞沒有另外畫出。','Speeches in ancient books, and the numbers of armies, are what the authors wrote, not records.|古書中的演說與兵力，是作者的寫法，不是紀錄。'],
power:['Who are the Berbers?|柏柏人是誰？','The Romans called them Numidians and Moors, the Arabs Berbers. In the 11th and 12th centuries they built the largest empires the region has ever had, in the name of Islam. Today some tens of millions of people speak their languages; Morocco made Tamazight official in 2011, Algeria in 2016.|羅馬人稱他們努米底亞人與摩爾人，阿拉伯人稱柏柏人。十一、十二世紀，他們以伊斯蘭之名，建立起這一帶有史以來最大的帝國。今天仍有數千萬人說他們的語言；摩洛哥 2011 年、阿爾及利亞 2016 年將塔馬齊格特語列為官方語言。']});
