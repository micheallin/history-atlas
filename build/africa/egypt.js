const A=require('./af.js')();const {e,w,r,u,flag}=A;
A.fac([
['up','#d9b44a','上','Narmer and the kings of Upper Egypt|那爾邁與上埃及諸王','Upper Egypt|上埃及'],
['low','#b0563c','下','Chiefs of Lower Egypt|下埃及首領','Lower Egypt|下埃及'],
['egy','#d4a017','埃','The pharaohs (united Egypt)|法老（統一的埃及）','Egypt|埃及'],
['her','#8a8f3c','赫','Khety and the kings of Herakleopolis|赫蒂諸王（赫拉克雷奧波利斯）','Herakleopolis|赫拉克雷奧波利斯'],
['the','#c9782b','底','The Theban kings|底比斯諸王','Thebes|底比斯'],
['hyk','#7a4f8f','西','Khyan and Apepi (the Hyksos)|希安與阿佩皮（西克索人）','Hyksos|西克索'],
['nub','#6b3f2a','庫','The rulers of Kush (Nubia)|庫施統治者（努比亞）','Kush|庫施'],
['can','#7f9a6a','迦','City-kings of Canaan and Syria|迦南與敘利亞諸城之王','Canaan and Syria|迦南與敘利亞'],
['hit','#4b6e91','赫','Muwatalli II (Hittites)|穆瓦塔里二世（西臺）','Hittites|西臺'],
['sea','#3f8f8a','海','The Sea Peoples|海上民族','Sea Peoples|海上民族'],
['lib','#a07fb0','利','Libyan tribes, later Libyan pharaohs|利比亞部族（後來出了法老）','Libyans|利比亞人'],
['ass','#8f3040','亞','Esarhaddon and Ashurbanipal (Assyria)|以撒哈頓與亞述巴尼拔（亞述）','Assyria|亞述'],
['bab','#55608f','巴','Nebuchadnezzar II (Babylon)|尼布甲尼撒二世（巴比倫）','Babylon|巴比倫'],
['per','#5a7f4f','波','Cambyses (Persia)|岡比西斯（波斯）','Persia|波斯']]);
A.per([
['narmer','up','Narmer|那爾邁','c. 3100 BC','King shown uniting Egypt|被描繪為統一埃及的國王'],
['djoser','egy','Djoser|左塞爾','r. c. 2670 BC','Builder of the Step Pyramid|階梯金字塔的主人'],
['khufu','egy','Khufu|古夫','r. c. 2600 BC','Builder of the Great Pyramid|大金字塔的主人'],
['pepi','egy','Pepi II|佩皮二世','r. c. 2278–2184 BC','Last long reign of the Old Kingdom|古王國最後一位長壽君主'],
['mentu','the','Mentuhotep II|孟圖霍特普二世','r. c. 2055–2004 BC','Theban who reunited Egypt|再度統一埃及的底比斯王'],
['sen3','egy','Senusret III|辛努塞爾特三世','r. c. 1870–1831 BC','Conqueror of Lower Nubia|征服下努比亞的法老'],
['apepi','hyk','Apepi|阿佩皮','r. c. 1575–1540 BC','Hyksos king at Avaris|阿瓦里斯的西克索王'],
['kamose','the','Kamose|卡摩斯','r. c. 1555–1550 BC','Theban king who attacked the Hyksos|進攻西克索的底比斯王'],
['ahmose','the','Ahmose I|雅赫摩斯一世','r. c. 1550–1525 BC','Founder of the New Kingdom|新王國的開創者'],
['hat','egy','Hatshepsut|哈特謝普蘇特','r. c. 1479–1458 BC','Woman who ruled as king|以國王身分統治的女性'],
['tut3','egy','Thutmose III|圖特摩斯三世','r. 1479–1425 BC','Empire builder|帝國的締造者'],
['akh','egy','Akhenaten|阿肯那頓','r. c. 1353–1336 BC','King who worshipped one sun disc|獨尊日輪的國王'],
['tutank','egy','Tutankhamun|圖坦卡門','r. c. 1332–1323 BC','Boy king|少年法老'],
['ram2','egy','Ramesses II|拉美西斯二世','r. 1279–1213 BC','Longest-reigning king of the New Kingdom|新王國在位最久的法老'],
['muwa','hit','Muwatalli II|穆瓦塔里二世','r. c. 1295–1272 BC','Hittite king at Kadesh|卡疊什之戰的西臺王'],
['ram3','egy','Ramesses III|拉美西斯三世','r. 1186–1155 BC','Beat off the Sea Peoples|擊退海上民族的法老'],
['shosh','lib','Shoshenq I|舍順克一世','r. c. 943–922 BC','Libyan general who became pharaoh|當上法老的利比亞裔將領'],
['piye','nub','Piye|皮耶','r. c. 744–714 BC','Kushite conqueror of Egypt|征服埃及的庫施王'],
['taharqa','nub','Taharqa|塔哈爾卡','r. 690–664 BC','Kushite pharaoh who fought Assyria|對抗亞述的庫施法老'],
['ashb','ass','Ashurbanipal|亞述巴尼拔','r. 669–631 BC','Assyrian king whose army sacked Thebes|洗劫底比斯的亞述王'],
['psam','egy','Psamtik I|普薩美提克一世','r. 664–610 BC','Reunited Egypt from Sais|從賽易斯重新統一埃及'],
['necho','egy','Necho II|尼科二世','r. 610–595 BC','Fought Babylon for Syria|與巴比倫爭奪敘利亞'],
['camb','per','Cambyses II|岡比西斯二世','r. 530–522 BC','Persian conqueror of Egypt|征服埃及的波斯王']]);
A.pl([
['memphis',29.85,31.25,'Memphis|孟菲斯'],['giza',29.98,31.13,'Giza|吉薩'],['thebes',25.72,32.61,'Thebes (Luxor)|底比斯（路克索）'],['hiera',25.1,32.78,'Hierakonpolis|希拉孔波利斯'],['hera',29.08,30.93,'Herakleopolis|赫拉克雷奧波利斯'],['avaris',30.79,31.82,'Avaris|阿瓦里斯'],['amarna',27.65,30.9,'Akhetaten (Amarna)|阿肯塔頓（阿瑪納）'],['elephantine',24.09,32.89,'Elephantine (Aswan)|象島（亞斯文）'],['semna',21.5,30.95,'Semna|塞姆納'],['abusimbel',22.34,31.63,'Abu Simbel|阿布辛貝'],['kerma',19.6,30.41,'Kerma|凱爾邁'],['napata',18.53,31.83,'Napata|納帕塔'],['megiddo',32.58,35.18,'Megiddo|米吉多','battle'],['kadesh',34.56,36.52,'Kadesh|卡疊什','battle'],['byblos',34.12,35.65,'Byblos|比布魯斯'],['gaza',31.5,34.46,'Gaza|加薩'],['sharuhen',31.28,34.48,'Sharuhen|沙魯亨'],['piram',30.8,31.84,'Pi-Ramesses|培爾-拉美西斯'],['tanis',30.98,31.88,'Tanis|塔尼斯'],['sais',30.96,30.77,'Sais|賽易斯'],['jerusalem',31.78,35.23,'Jerusalem|耶路撒冷'],['carch',36.83,38.02,'Carchemish|卡爾凱美什','battle'],['pelusium',31.04,32.55,'Pelusium|佩魯西姆','battle'],['deir',25.73,32.6,'Deir el-Medina|德爾麥迪那'],['saqqara',29.87,31.22,'Saqqara|薩卡拉'],['punt',15.6,39.5,'Punt (probable area)|朋特（可能位置）'],['wadi',29.9,32.6,'Red Sea coast|紅海岸']]);
A.rg([
['delta','-low','Nile Delta|尼羅河三角洲',[30.8,31.1],'EGY:Alexandria;Beheira;Kafr el-Sheikh;Gharbia;Monufia;Dakahlia;Damietta;Al Sharqia;Ismailia;Port Said;Qalyubia;Suez'],
['mem','-low','Memphis and Faiyum|孟菲斯與法尤姆',[29.4,30.9],'EGY:Cairo;Giza;Faiyum;Beni Suef'],
['mid','-up','Middle Egypt|中埃及',[27.5,30.9],'EGY:Minya;Asyut'],
['upp','-up','Upper Egypt|上埃及',[25.6,32.5],'EGY:Sohag;Qena;Luxor;Aswan'],
['wdes','-lib','Western Desert|西部沙漠',[27.4,27.5],'EGY:Matrouh;New Valley'],
['edes','-up','Eastern Desert|東部沙漠',[26.3,33.6],'EGY:Red Sea'],
['sinai','-can','Sinai|西奈',[29.6,33.8],'EGY:North Sinai;South Sinai'],
['lnub','-nub','Lower Nubia|下努比亞',[21.3,31],{p:'SDN:Northern',clip:[29.3,20.2,34,22.4]}],
['unub','-nub','Upper Nubia|上努比亞',[19,31],{p:'SDN:Northern',clip:[29.3,17.2,33,20.2]},{p:'SDN:River Nile',clip:[31.5,18.2,34.5,20.2]}],
['canaan','-can','Canaan|迦南',[31.9,35],'ISR:*','PSX:*'],
['amur','-can','Lebanon and Amurru|黎巴嫩與阿姆魯',[34.2,36],'LBN:*','SYR:Tartus;Latakia'],
['syr','-can','Inland Syria|敘利亞內陸',[34.8,37.2],'SYR:Homs;Hama;Idlib;Aleppo;Damascus;Rif Dimashq;Quneitra;Daraa']]);
e('narmer','old',{y:-3100,approx:1},'hiera','up low','narmer','Narmer Palette|那爾邁調色板;Narmer|那爾邁;Early Dynastic Period (Egypt)|早王朝時期','Narmer and the two crowns|那爾邁統一上下埃及',
'A carved slate palette from Hierakonpolis shows King Narmer striking down an enemy, wearing the white crown of the south on one side and the red crown of the delta on the other. It is the classic picture of one king ruling the whole river. Scholars argue whether it records a single conquest or the end of a longer process. The map changes to one colour here.',
'希拉孔波利斯出土的石板上，國王那爾邁舉棒擊敵，一面戴南方的白冠，另一面戴三角洲的紅冠，是「一王統治整條河」的經典畫面。學者仍在爭論，它記錄的是一次征服，還是漫長過程的終點。地圖從這一幕起變成同一色。',
{r:[r('up','narmer','hiera','thebes','memphis',[30.8,31.2])],set:'egy:delta mem mid upp edes'});
e('djoser','old',{y:-2650,approx:1},'saqqara','egy','djoser','Pyramid of Djoser|左塞爾金字塔;Djoser|左塞爾;Imhotep|印何闐','The first pyramid|第一座金字塔',
'For his tomb at Saqqara King Djoser stacks six stone platforms, one on another. The Step Pyramid is the oldest large building of cut stone in Egypt. Tradition credits his official Imhotep, later worshipped as a god of healing.',
'左塞爾王在薩卡拉建陵墓，把六層石臺往上疊，成了階梯金字塔，是埃及最早的大型切石建築。傳統上認為設計者是大臣印何闐，後人把他奉為醫療之神。');
e('khufu','old',{y:-2560,approx:1},'giza','egy','khufu','Great Pyramid of Giza|吉薩大金字塔;Diary of Merer|梅勒日記;Khufu|古夫','The Great Pyramid, and the diary of a man who built it|大金字塔，與一位工頭的日誌',
'Khufu’s pyramid rises about 146 metres, the tallest human structure for more than 3,700 years. In 2013 papyri were found on the Red Sea coast: the logbook of an inspector named Merer, whose crew shipped limestone from Tura to Giza. They are the oldest inscribed papyri known, and show organised, supplied work teams rather than the slaves of legend.',
'古夫金字塔高約 146 公尺，此後三千七百多年都是世界最高的人造建築。2013 年，紅海岸出土一批紙草，是監工梅勒的工作日誌，記下他的隊伍怎樣把石灰岩從圖拉運到吉薩。這是目前已知最早的有字紙草，呈現的是有組織、有配給的工班，不是傳說中的奴隸。',
{works:[w('Histories, Book II|《歷史》第二卷','Herodotus|希羅多德','Writing some 2,000 years later, he heard that Khufu closed the temples and drove 100,000 men in shifts for twenty years. Archaeology does not support so large a number.','希羅多德在約兩千年後聽人說，古夫關閉神廟，驅使十萬人輪班做了二十年。考古發現並不支持這麼大的數字。','Khufu')]});
e('pepi','old',{y:-2181,approx:1},'memphis','egy her the','pepi','Pepi II Neferkare|佩皮二世;First Intermediate Period of Egypt|第一中間期;4.2-kiloyear event|4.2 千年氣候事件','The Old Kingdom comes apart|古王國解體',
'Pepi II is said to have reigned for 94 years. By the end, provincial governors have become hereditary lords. After him the kings at Memphis lose control; low Nile floods around this time may have brought famine. Power splits between Herakleopolis in the north and Thebes in the south, which is why the map divides.',
'相傳佩皮二世在位九十四年。到了晚年，地方總督已成世襲領主。他死後，孟菲斯的國王失去控制；當時尼羅河水量偏低，可能引發饑荒。權力分成北方的赫拉克雷奧波利斯與南方的底比斯，地圖因此一分為二。',
{set:'her:delta mem mid;the:upp edes',works:[w('Tomb of Ankhtifi|安克提菲墓銘','Ankhtifi, a southern governor|南方總督安克提菲','He boasts that he fed his people while all of Upper Egypt was dying of hunger. A governor who speaks like a king shows how weak the king had become.','他誇口說，整個上埃及都在餓死人的時候，自己養活了百姓。總督用國王的口氣說話，可見王權多弱。','Ankhtifi|安克提菲')]});
e('mentu','mid',{y:-2040,approx:1},'thebes','the her','mentu','Mentuhotep II|孟圖霍特普二世;Middle Kingdom of Egypt|中王國','Thebes wins: the Middle Kingdom|底比斯獲勝，中王國開始',
'After generations of civil war, Mentuhotep II of Thebes defeats Herakleopolis and rules the whole country. He takes the name “He who unites the Two Lands”. Thebes, until now a provincial town, becomes a royal city.',
'經過幾代內戰，底比斯的孟圖霍特普二世擊敗赫拉克雷奧波利斯，統治全國，取了「統一兩地者」這個王名。原本只是地方城鎮的底比斯，從此成為王城。',
{r:[r('the','mentu','thebes',[27.2,31.2],'hera')],set:'egy:delta mem mid upp edes'});
e('sen3','mid',{y:-1860,approx:1},'semna','egy nub','sen3','Senusret III|辛努塞爾特三世;Semna (Nubia)|塞姆納;Lower Nubia|下努比亞','Forts on the second cataract|第二瀑布的要塞',
'Nubia has gold. Senusret III drives south in several campaigns, digs a channel round the first cataract for his ships and builds massive mud-brick forts at Semna. A stone there forbids Nubians to pass north except to trade. Lower Nubia turns Egyptian on the map; the kingdom of Kerma beyond it stays free.',
'努比亞出產黃金。辛努塞爾特三世多次南征，在第一瀑布旁開鑿水道讓船通過，又在塞姆納一帶築起巨大的泥磚要塞。當地石碑規定，努比亞人除非來做買賣，否則不得北上。下努比亞因此變成埃及的顏色，更南的凱爾邁王國仍然獨立。',
{r:[r('egy','sen3','thebes','elephantine','semna')],set:'egy:lnub',works:[w('Semna boundary stela|塞姆納界碑','Senusret III|辛努塞爾特三世','The king tells his heirs that whoever keeps this border is his true son, and whoever gives it up is not.','國王告誡後代：守得住這條邊界的才是我的兒子，守不住的就不是。','Senusret III')]});
e('hyksos','mid',{y:-1650,approx:1},'avaris','hyk the nub','apepi','Hyksos|西克索人;Second Intermediate Period of Egypt|第二中間期;Avaris|阿瓦里斯;Kerma culture|凱爾邁文化','Foreign kings in the delta|三角洲來了外族國王',
'People from the Levant have been settling in the delta for generations. As the central government weakens, their leaders make themselves kings at Avaris. Egyptians call them “rulers of foreign lands”, in Greek Hyksos. Horses, chariots and the composite bow come into use in this period. In the south Kush takes the forts, and Thebes is squeezed between the two.',
'黎凡特一帶的人已經在三角洲定居了好幾代。中央衰弱後，他們的首領在阿瓦里斯稱王，埃及人稱之為「異邦的統治者」，希臘文轉為「西克索」。馬匹、戰車與複合弓在這個時期傳入。南方的庫施也占下要塞，底比斯被夾在中間。',
{set:'hyk:delta mem mid sinai;the:upp edes;nub:lnub',alt:['Manetho: a sudden invasion|曼內托：突然入侵','The priest Manetho, quoted by Josephus, wrote that invaders seized Egypt without a battle, burned cities and razed temples. Excavation at Avaris points to long immigration instead of a single invasion.','祭司曼內托的說法由約瑟夫斯轉引：外族不戰而取埃及，焚城毀廟。阿瓦里斯的考古則顯示那是長期移民，並非一次入侵。']});
e('kamose','new',{y:-1550,approx:1},'thebes','the hyk nub','kamose apepi','Kamose|卡摩斯;Carnarvon Tablet|卡納文木板;Seqenenre Tao|塞格嫩拉','Thebes strikes back|底比斯反攻',
'King Seqenenre’s mummy bears terrible axe wounds, probably from war with the Hyksos. His successor Kamose sails north to the walls of Avaris. On the way he catches a messenger carrying a letter from Apepi, inviting the king of Kush to attack Thebes from behind and share Egypt.',
'底比斯王塞格嫩拉的木乃伊頭上有可怕的斧傷，很可能死於對西克索的戰爭。繼位的卡摩斯率船隊北上，直抵阿瓦里斯城下。途中截獲信使，搜出阿佩皮寫給庫施王的信，邀他從背後攻打底比斯，平分埃及。',
{r:[r('the','kamose','thebes',[27.5,30.9],'avaris'),r('hyk','Apepi’s messenger|阿佩皮的信使','avaris',[28.3,28.9],[23.5,30.5],'kerma')],set:'the:mid',
works:[w('Kamose stela|卡摩斯石碑','Kamose|卡摩斯','The king asks what use his strength is, sitting between an Asiatic and a Nubian, each holding his slice of Egypt.','國王質問：一個亞洲人、一個努比亞人各占埃及一塊，我坐在中間，空有力量又有何用？','Carnarvon Tablet')]});
e('ahmose','new',{y:-1530,approx:1},'avaris','the hyk','ahmose','Ahmose I|雅赫摩斯一世;New Kingdom of Egypt|新王國;Ahmose, son of Ebana|埃巴納之子雅赫摩斯','The Hyksos are driven out|趕走西克索人',
'Ahmose I takes Avaris, then besieges Sharuhen near Gaza for three years so that no enemy can return. He marches into Nubia as well. A marine named Ahmose, son of Ebana, had his war record carved in his tomb; it is our best eyewitness. The New Kingdom begins with an army that has learned to fight abroad.',
'雅赫摩斯一世攻下阿瓦里斯，再圍困加薩附近的沙魯亨三年，斷了敵人回來的路，接著又進軍努比亞。水兵「埃巴納之子雅赫摩斯」把戰功刻在墓中，是最好的目擊紀錄。新王國就此開始，手上有一支學會在境外作戰的軍隊。',
{r:[r('the','ahmose','thebes','memphis','avaris','sharuhen'),r('the','ahmose','thebes','elephantine','semna')],set:'egy:delta mem mid upp edes sinai lnub'});
e('hat','new',{y:-1470,approx:1},'thebes','egy','hat','Hatshepsut|哈特謝普蘇特;Land of Punt|朋特','A woman rules as king|女性以國王身分統治',
'Regent for her young stepson, Hatshepsut soon takes the full titles of a king and is shown with the royal false beard. Her reign is mostly peaceful. Reliefs in her temple show ships bringing myrrh trees, gold and baboons from Punt, a land somewhere near the southern Red Sea. After her death many of her images are hacked out.',
'哈特謝普蘇特原是年幼繼子的攝政，不久便取得國王的全部頭銜，雕像上還戴著法老的假鬍子。她在位期間大致太平。神廟浮雕描繪船隊從朋特帶回沒藥樹、黃金與狒狒，朋特應在紅海南端附近。她死後，許多肖像遭到鑿毀。',
{r:[r('egy','Hatshepsut’s ships|哈特謝普蘇特的船隊','thebes',[26.1,34.3],[20,38.4],'punt')],set:'egy:unub'});
A.S.note('hat','The upper Nile as far as the fourth cataract had been conquered under her father Thutmose I, so Upper Nubia is coloured Egyptian from here.','她的父親圖特摩斯一世在位時已打到第四瀑布一帶，因此上努比亞從這一幕起標為埃及。');
e('megiddo','new',{y:-1457,approx:1},'megiddo','egy can','tut3','Battle of Megiddo (15th century BC)|米吉多戰役;Thutmose III|圖特摩斯三世','Megiddo: the first battle with a written plan|米吉多：第一場留下作戰紀錄的戰役',
'Canaanite kings led by Kadesh gather at Megiddo. Thutmose III’s officers beg him to take the easy roads. He leads the army through the narrow Aruna pass, comes out where nobody waits, and wins. The city holds out for months. In some seventeen campaigns he takes tribute up to the Euphrates; the map shows vassal kings under Egypt, not provinces.',
'以卡疊什為首的迦南諸王在米吉多集結。將領懇求圖特摩斯三世走好走的路，他卻率軍穿過狹窄的阿魯納隘口，從沒有人防守的地方殺出，大獲全勝，城池又撐了好幾個月才降。他前後約十七次出征，貢賦遠及幼發拉底河。地圖上標的是臣服埃及的諸王，不是直轄省份。',
{r:[r('egy','tut3',[30.85,32.3],'gaza','megiddo'),r('can','King of Kadesh|卡疊什王','kadesh','megiddo')],set:'egy:canaan amur syr',
works:[w('Annals of Thutmose III, Karnak|卡納克神廟《圖特摩斯三世年代記》','Scribe Tjaneni|書吏恰內尼','The scribe says the capture of Megiddo was worth the capture of a thousand towns, and lists the loot down to each horse and chariot.','書吏說，拿下米吉多等於拿下一千座城，並把戰利品一匹馬、一輛車地列出來。','Battle of Megiddo (15th century BC)')]});
e('akh','new',{y:-1346,approx:1},'amarna','egy hit','akh','Akhenaten|阿肯那頓;Amarna letters|阿瑪納書信;Amarna|阿瑪納','One god, a new capital, and letters nobody answers|一位神、一座新都，和沒人回的求救信',
'Amenhotep IV drops the great god Amun, renames himself Akhenaten for the sun disc Aten and builds a capital on empty desert. Clay letters found there show vassals in Syria begging for soldiers: the ruler of Byblos writes again and again. The Hittites push south and the northern vassals slip away.',
'阿蒙霍特普四世拋開大神阿蒙，為日輪神阿頓改名阿肯那頓，在荒漠上蓋起新都。當地出土的泥板書信裡，敘利亞的屬國不斷討救兵，比布魯斯的統治者更是一寫再寫。西臺人趁勢南下，北方屬國逐一流失。',
{r:[r('hit','Suppiluliuma I|蘇庇路里烏瑪一世','carch','kadesh')],set:'hit:syr',works:[w('Great Hymn to the Aten|《阿頓大頌歌》','Attributed to Akhenaten|相傳為阿肯那頓所作','A hymn that praises one creator for every living thing. Readers have long noticed how close it comes to Psalm 104.','頌歌讚美唯一的造物主養育萬物。很早就有人注意到，它與《聖經》詩篇 104 篇十分相近。','Great Hymn to the Aten|阿頓大頌歌')]});
e('tut','new',{y:-1323,approx:1},'thebes','egy','tutank','Tutankhamun|圖坦卡門;Discovery of the tomb of Tutankhamun|圖坦卡門墓的發現','The boy who put the old gods back|恢復舊神的少年',
'Tutankhamun comes to the throne at about nine. His advisers bring back Amun and leave Amarna. He dies at about nineteen and is buried in a small tomb that robbers barely touch. When Howard Carter opens it in 1922, a minor king becomes the most famous of all.',
'圖坦卡門約九歲即位，大臣們恢復阿蒙信仰，離開阿瑪納。他約十九歲去世，葬在一座小墓，幾乎沒被盜。1922 年霍華德‧卡特打開墓室，讓這位並不重要的國王，成了最有名的法老。');
e('kadesh','new',{y:-1274,m:5},'kadesh','egy hit','ram2 muwa','Battle of Kadesh|卡疊什戰役;Ramesses II|拉美西斯二世','Kadesh: both kings claim to win|卡疊什：兩邊都說自己贏',
'Ramesses II marches north to take Kadesh back. Two planted Bedouin tell him the Hittites are far away; in fact they are behind the town. Thousands of chariots smash one Egyptian division and reach the camp. Reinforcements save him. He covers his temples with the tale of his victory, but Kadesh stays Hittite.',
'拉美西斯二世北上，要奪回卡疊什。兩名假扮逃兵的貝都因人騙他說西臺軍還很遠，其實敵人就在城後。數千輛戰車衝垮一個埃及師團，直搗營地，靠援軍趕到才脫險。他把「大勝」刻滿神廟，但卡疊什仍在西臺手中。',
{r:[r('egy','ram2','piram','gaza','kadesh'),r('hit','muwa','carch',[35.2,36.9],'kadesh')],works:[w('Poem of Pentaur|《彭陶爾之詩》','Egyptian court poet|埃及宮廷詩人','The king, alone among the enemy, calls on Amun and scatters them single-handed. The Hittite version, found at Hattusa, says Ramesses withdrew and lost ground.','詩裡國王孤身陷陣，呼求阿蒙，獨力殺散敵軍。在西臺首都哈圖沙出土的版本則說，拉美西斯撤退並丟了土地。','Battle of Kadesh')]});
e('treaty','new',{y:-1259,approx:1},'piram','egy hit','ram2','Egyptian–Hittite peace treaty|埃及西臺和約;Abu Simbel|阿布辛貝','A peace treaty that survives in both languages|兩種文字都留下來的和約',
'Fifteen years later Egypt and the Hittites swear brotherhood, promise help against attack and agree to hand back fugitives. It is the earliest treaty known from both sides, on Egyptian temple walls and on clay tablets from Hattusa. Canaan stays Egyptian and inland Syria Hittite.',
'十五年後，埃及與西臺結為兄弟之邦，約定互相援助、遣返逃人。這是已知最早兩方文本俱存的和約，一份刻在埃及神廟，一份寫在哈圖沙的泥板上。迦南歸埃及，敘利亞內陸歸西臺。',
{set:'hit:syr amur'});
e('sea','late',{y:-1175,approx:1},'tanis','egy sea','ram3','Battle of the Delta|三角洲戰役;Sea Peoples|海上民族;Ramesses III|拉美西斯三世;Late Bronze Age collapse|青銅時代晚期崩潰','The Sea Peoples|海上民族來襲',
'Around the eastern Mediterranean cities burn; the Hittite empire disappears. Ramesses III says a league of peoples from the islands came by land and sea, and that he trapped their ships in the river mouths. Egypt survives but soon loses Canaan, where the Peleset, very likely the Philistines, settle.',
'東地中海各地城市焚毀，西臺帝國消失。拉美西斯三世說，來自海島的各族聯手，水陸並進，被他困在河口殲滅。埃及撐了下來，但不久就失去迦南，其中的「佩雷塞特人」很可能就是非利士人，在當地定居。',
{r:[r('sea','Sea Peoples|海上民族',[35.2,32.8],[32.3,31.8]),r('sea','Sea Peoples|海上民族','carch','byblos','gaza')],set:'can:canaan syr amur',
works:[w('Medinet Habu inscriptions|哈布城神廟銘文','Ramesses III|拉美西斯三世','“No land could stand before their arms.” The reliefs show ox-carts with women and children: it was a migration as well as an attack.','「沒有一國擋得住他們的武器。」浮雕上有載著婦孺的牛車，可見這既是進攻，也是遷徙。','Sea Peoples')]});
e('strike','late',{y:-1157,approx:1},'deir','egy','ram3','Deir el-Medina strikes|德爾麥迪那罷工;Deir el-Medina|德爾麥迪那','The first recorded strike|史上最早有紀錄的罷工',
'The craftsmen who cut the royal tombs are paid in grain, and the grain is weeks late. They put down their tools and sit in the temples. A papyrus in Turin keeps their words: they came because of hunger and thirst. Prices rise, tomb robbery spreads, and Ramesses III is the target of a murder plot in his own harem.',
'開鑿王陵的工匠領的是糧食，配給卻遲了好幾週。他們放下工具，到神廟靜坐。杜林博物館的紙草留下他們的話：我們是因為又餓又渴才來的。此時物價上漲、盜墓成風，拉美西斯三世更在自己後宮遭人密謀行刺。');
e('split','late',{y:-1069,approx:1},'tanis','egy the nub','','Third Intermediate Period of Egypt|第三中間期;Story of Wenamun|文納蒙歷險記;High Priest of Amun|阿蒙大祭司','Kings in the north, priests in the south|北方是國王，南方是祭司',
'When the last Ramesses dies, a new dynasty rules from Tanis in the delta, while the high priests of Amun command the army and the south from Thebes. The viceroy of Kush has broken away. On the map Upper Egypt goes to Thebes and Nubia is free again.',
'最後一位拉美西斯死後，新王朝在三角洲的塔尼斯統治，底比斯的阿蒙大祭司則掌握軍隊與南方。庫施總督也早已脫離中央。地圖上，上埃及歸底比斯，努比亞重獲獨立。',
{set:'the:upp edes;nub:lnub unub',works:[w('Story of Wenamun|《文納蒙歷險記》','Unknown scribe|佚名書吏','An envoy sent to buy cedar at Byblos is robbed, mocked and made to pay cash. A generation earlier Egypt’s name would have been enough.','使者奉命到比布魯斯買雪松，遭搶、受嘲弄，還得付現。若在早年，光是埃及的名號就夠用了。','Story of Wenamun')]});
e('shosh','late',{y:-925,approx:1},'jerusalem','lib can','shosh','Shoshenq I|舍順克一世;Twenty-second Dynasty of Egypt|第二十二王朝;Sack of Jerusalem (10th century BC)|洗劫耶路撒冷','A Libyan general becomes pharaoh|利比亞裔將領當上法老',
'Libyan soldiers have served in the delta for generations, and about 943 BC their chief Shoshenq I takes the throne without a known battle. He puts a son in as high priest at Thebes, which brings the south back. Then he raids Palestine. The Bible says a king Shishak carried off the treasures of Jerusalem; most scholars take him to be Shoshenq.',
'利比亞裔軍人在三角洲服役已好幾代，約前 943 年，首領舍順克一世登上王位，沒有留下交戰紀錄。他派兒子到底比斯當大祭司，收回南方，接著出兵巴勒斯坦。《聖經》說「示撒」王搬走了耶路撒冷的財寶，多數學者認為就是他。',
{r:[r('lib','shosh','tanis','gaza','jerusalem','megiddo')],set:'lib:delta mem mid upp edes sinai'});
e('piye','late',{y:-727,approx:1},'memphis','nub lib','piye','Piye|皮耶;Twenty-fifth Dynasty of Egypt|第二十五王朝','The Black pharaohs: Kush conquers Egypt|黑法老：庫施征服埃及',
'Egypt has broken into rival Libyan princes. From Napata, King Piye of Kush, a devout worshipper of Amun, sails north, takes city after city and storms Memphis from the river. The princes come to kiss the ground. He goes home, but his successors settle in Egypt and rule from Nubia to the sea.',
'埃及已分裂成多個利比亞裔小王。庫施王皮耶是虔誠的阿蒙信徒，從納帕塔順流北上，一城一城拿下，並從河面強攻孟菲斯。各地王公前來伏地稱臣。他打完便回國，後繼者則長駐埃及，統治從努比亞直到海邊。',
{r:[r('nub','piye','napata','elephantine','thebes','hera','memphis')],set:'nub:delta mem mid upp edes',works:[w('Victory Stela of Piye|皮耶凱旋碑','Piye|皮耶','Entering the stables of a defeated king, he is angrier about the starved horses than about the war.','他走進戰敗國王的馬廄，看見馬匹挨餓，比打仗本身還要生氣。','Piye')]});
e('assyria','late',{y:-671},'memphis','ass nub','taharqa','Assyrian conquest of Egypt|亞述征服埃及;Taharqa|塔哈爾卡;Esarhaddon|以撒哈頓','Assyria takes Memphis|亞述攻下孟菲斯',
'Taharqa has been encouraging revolts against Assyria in Palestine. Esarhaddon crosses Sinai with camels carrying water, wins three battles in fifteen days and takes Memphis with the royal family. He leaves local princes in charge under oath. Taharqa escapes south to Thebes.',
'塔哈爾卡一直在巴勒斯坦煽動反抗亞述。以撒哈頓用駱駝運水穿越西奈，十五天內連贏三仗，攻下孟菲斯，俘虜王室成員，再讓地方王公立誓代管。塔哈爾卡逃往南方的底比斯。',
{r:[r('ass',"Esarhaddon|以撒哈頓",'jerusalem','gaza',[30.5,32.4],'memphis'),r('nub','taharqa','memphis','thebes')],set:'ass:delta mem mid sinai canaan amur syr'});
e('thebes','late',{y:-663},'thebes','ass nub','ashb','Sack of Thebes|底比斯遭洗劫;Tantamani|坦沃塔瑪尼;Ashurbanipal|亞述巴尼拔','The sack of Thebes|底比斯遭洗劫',
'Taharqa’s successor Tantamani retakes Memphis for a moment. Ashurbanipal’s army comes back, chases him and plunders Thebes, the richest temple city in the world, carrying off even two obelisks. Kushite rule in Egypt is finished; the dynasty goes on in Nubia for another thousand years.',
'塔哈爾卡的繼承人坦沃塔瑪尼一度收復孟菲斯。亞述巴尼拔的軍隊捲土重來，一路追擊，洗劫了當時最富庶的神廟之城底比斯，連兩座方尖碑都搬走。庫施在埃及的統治結束，王朝退回努比亞，又延續了一千年。',
{r:[r('ass','ashb','memphis',[27.2,31.2],'thebes'),r('nub','Tantamani|坦沃塔瑪尼','thebes','napata')],set:'ass:upp edes',works:[w('Book of Nahum 3:8|《聖經‧那鴻書》3:8','The prophet Nahum|先知那鴻','Threatening Nineveh, he asks: “Art thou better than populous No?” No is Thebes. Its fall was still a byword for ruin.','先知警告尼尼微時問道：你比人口眾多的「挪」強嗎？「挪」就是底比斯，它的陷落已成為毀滅的代名詞。','Sack of Thebes')]});
e('psam','late',{y:-656},'sais','egy ass','psam','Psamtik I|普薩美提克一世;Twenty-sixth Dynasty of Egypt|第二十六王朝','Sais reunites Egypt|賽易斯重新統一埃及',
'Psamtik of Sais began as an Assyrian vassal. With Greek and Carian mercenaries he removes the other princes, and in 656 BC his daughter is adopted as the next high priestess at Thebes, which brings over the south without a fight. Assyria, busy elsewhere, lets go. The dynasty opens the country to Greek traders.',
'賽易斯的普薩美提克本是亞述屬臣。他靠希臘與卡里亞傭兵除掉其他王公；前 656 年，女兒被底比斯的女祭司收為繼承人，南方不戰而歸。亞述忙於別處，只好放手。這個王朝也讓希臘商人進入埃及。',
{r:[r('egy','psam','sais','memphis'),r('egy','Princess Nitocris|公主尼托克麗絲','memphis','thebes')],set:'egy:delta mem mid upp edes sinai;can:canaan;ass:amur syr'});
e('necho','late',{y:-605},'carch','egy bab','necho','Battle of Carchemish|卡爾凱美什戰役;Necho II|尼科二世;Battle of Megiddo (609 BC)|前 609 年米吉多戰役','Necho loses Syria to Babylon|尼科把敘利亞輸給巴比倫',
'As Assyria collapses, Necho II marches up to help it and to keep Syria for himself, killing King Josiah of Judah on the way in 609 BC. Four years later the Babylonian prince Nebuchadnezzar destroys his army at Carchemish. Egypt is pushed back behind Sinai.',
'亞述崩潰之際，尼科二世北上援救，也想把敘利亞據為己有，前 609 年途中殺了猶大王約西亞。四年後，巴比倫王子尼布甲尼撒在卡爾凱美什殲滅他的軍隊，埃及退回西奈以南。',
{r:[r('egy','necho','memphis','gaza','megiddo','carch'),r('bab','Nebuchadnezzar|尼布甲尼撒',[36.2,40.5],'carch')],set:'bab:syr amur canaan',works:[w('Histories, Book IV|《歷史》第四卷','Herodotus|希羅多德','Necho sent Phoenician ships round Africa. They said the sun stood on their right as they sailed west, which Herodotus refused to believe. South of the equator it is exactly what they would have seen.','尼科派腓尼基船隊環繞非洲。水手說往西航行時太陽在右手邊，希羅多德不信；但在赤道以南，看到的正是這樣。','Necho II')]});
e('cambyses','late',{y:-525},'pelusium','per egy','camb','Battle of Pelusium|佩魯西姆戰役;Cambyses II|岡比西斯二世;Achaemenid conquest of Egypt|阿契美尼德征服埃及','Persia takes Egypt|波斯征服埃及',
'Cambyses crosses the desert with water supplied by Arab chiefs and beats the last king of Sais, Psamtik III, at Pelusium. Memphis falls and Egypt becomes a Persian province. Except for a few generations, foreigners will wear its crown until modern times: Persians, Greeks, Romans, Arabs and Turks. The stories of Persia, Greece, Rome and the caliphate carry on from here.',
'岡比西斯靠阿拉伯酋長供水穿越沙漠，在佩魯西姆擊敗賽易斯王朝末代國王普薩美提克三世。孟菲斯陷落，埃及成為波斯行省。此後除了短短幾代，直到近代，埃及的主人都是外來者：波斯人、希臘人、羅馬人、阿拉伯人與土耳其人。後續請看波斯、希臘、羅馬與阿拉伯帝國等故事。',
{r:[r('per','camb','gaza','pelusium','memphis')],set:'per:delta mem mid upp edes sinai canaan amur syr',alt:['Herodotus: the mad king and the Apis bull|希羅多德：瘋王與聖牛','Herodotus says Cambyses stabbed the sacred Apis bull and mocked the gods. An Egyptian inscription shows an Apis buried with honours in his name, so the story probably comes from hostile priests.','希羅多德說岡比西斯刺死聖牛阿比斯、嘲弄神明。但埃及銘文記載，他在位時有一頭聖牛以他的名義隆重下葬，因此這個故事多半出自敵視他的祭司。']});
A.write('egypt',{title:'Ancient Egypt Atlas|古埃及地圖',short:'Ancient Egypt|古埃及',sub:'From Narmer to the Persian conquest (c. 3100–525 BC): one river, three great ages, and the times in between when it broke apart|從那爾邁到波斯征服（約前 3100–前 525 年）：一條河、三個盛世，以及中間分裂的年代',accent:'#b8860b',focus:[13,14],bbox:[12,39,20,44],
views:[['all','Egypt and its neighbours|埃及與鄰邦',[15,37.5,24,42]],['egy','Egypt|埃及',[21.8,32,25,36]],['lev','Levant|黎凡特',[29,37.3,30,41]],['nub','Nubia|努比亞',[16.5,25,27,38]]],
labels:[[33.6,29,'Mediterranean Sea|地中海','sea'],[23.5,37,'Red Sea|紅海','sea'],[23.5,27,'Sahara|撒哈拉'],[36.6,41,'Mitanni, later Assyria|米坦尼，後為亞述']],
phases:[['old','#c9a227','Old Kingdom|古王國','c. 3100–2181 BC'],['mid','#8a8f3c','Middle Kingdom and Hyksos|中王國與西克索','c. 2040–1650 BC'],['new','#c9782b','New Kingdom|新王國','c. 1550–1259 BC'],['late','#8f3040','Decline and foreign kings|衰落與外來王朝','c. 1175–525 BC']],
intro:['Egypt is a river with a desert on each side. When one king controlled the river, the country was rich and safe; when he lost it, Egypt split in the same places again and again: the delta, the middle valley and the south.|埃及就是一條河，兩旁是沙漠。國王掌握整條河時，國家富裕安全；一旦失去控制，總是在同樣的地方裂開：三角洲、中段河谷與南方。','Each time the map changes colour, the card says who took the land and why.|每次地圖變色，卡片都會說明是誰拿走、為什麼。'],
caveats:['Dates before 664 BC are approximate; scholars’ chronologies differ by decades, and by more than a century for the earliest kings.|前 664 年以前的年代都是約數，各家年表相差可達數十年，最早的國王甚至相差一百多年。'],
power:['Why did Egypt last so long, and why did it fall?|埃及為何長久，又為何衰落？','The Nile fed the people, carried the stone and tied the country together; desert and rapids kept enemies out. For most of two thousand years few armies could reach it.|尼羅河養活百姓、運送石材，也把全國連成一體；沙漠與急流擋住敵人。將近兩千年間，能打進來的軍隊寥寥無幾。','Horses, iron and ships changed that. After about 1100 BC Libyans, Kushites, Assyrians and Persians all came in, often because rival Egyptian princes could not agree on a king.|馬匹、鐵器與船隻改變了局面。約前 1100 年以後，利比亞人、庫施人、亞述人、波斯人接連進來，往往正是因為埃及各地王公無法共推一位國王。']});
