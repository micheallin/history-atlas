const A=require('./oc.js')();const {e,w,r}=A;const REG=require('./ocreg.js');
A.fac([
['nge','#7a8f3f','園','The first gardeners (New Guinea and nearby islands)|最早的園耕者（新幾內亞與近海島嶼）','First gardeners|園耕者'],
['abo','#a9713a','原','First peoples of Australia|澳洲原住民族','First Australians|澳洲原住民'],
['lap','#b0563c','拉','The Lapita voyagers|拉皮塔航海者','Lapita|拉皮塔人'],
['mel','#4f8f5f','美','Island peoples of Melanesia|美拉尼西亞各島','Melanesia|美拉尼西亞各島'],
['mic','#3f7f9f','密','Island peoples of Micronesia|密克羅尼西亞各島','Micronesia|密克羅尼西亞各島'],
['cha','#8f6fa8','查','Matåʻpang (the CHamoru)|馬塔龐（查莫洛人）','CHamoru|查莫洛人'],
['pol','#2f8f8a','玻','Island peoples of Polynesia|玻里尼西亞各島','Polynesia|玻里尼西亞各島'],
['tui','#b5322b','東','The Tuʻi Tonga (Tonga)|圖伊東加（東加）','Tonga|東加'],
['sau','#5f6fa8','紹','The Saudeleur lords (Pohnpei)|紹德雷爾諸王（波納佩）','Saudeleur|紹德雷爾王朝'],
['rnu','#8a6d3b','拉','Hotu Matuʻa’s people (Rapa Nui)|霍圖‧馬圖阿的子孫（拉帕努伊）','Rapa Nui|拉帕努伊人'],
['tah','#c2703a','大','Purea and Pōmare (Tahiti)|普蕾亞與波馬雷（大溪地）','Tahiti|大溪地'],
['hwn','#c9a227','夏','Kamehameha I (Hawaii)|卡美哈梅哈一世（夏威夷）','Hawaii|夏威夷'],
['mao','#3f8f8a','毛','Māori|毛利人','Māori|毛利人'],
['spa','#d4a03a','西','Magellan to Mendaña (Spain)|麥哲倫到門達尼亞（西班牙）','Spain|西班牙'],
['dut','#d9622b','荷','Le Maire, Tasman, Roggeveen (Dutch Republic)|勒梅爾、塔斯曼、羅赫芬（荷蘭）','Dutch|荷蘭'],
['bri','#8f2f3f','英','Wallis, Cook and Bligh (Britain)|瓦利斯、庫克與布萊（英國）','Britain|英國'],
['fra','#21409a','法','Bougainville and La Pérouse (France)|布干維爾與拉彼魯茲（法國）','France|法國']]);
A.per([
['roy','mel','Roi Mata|羅伊‧馬塔','c. 1600','Chief who made peace in Vanuatu|平息萬那杜戰亂的酋長'],
['iso','sau','Isokelekel|伊索克雷克爾','legendary','Invader who ended the Saudeleur|推翻紹德雷爾王朝的外來者'],
['hot','rnu','Hotu Matuʻa|霍圖‧馬圖阿','legendary','First settler and chief of Rapa Nui|拉帕努伊傳說中的首位酋長'],
['mag','spa','Ferdinand Magellan|麥哲倫','c. 1480–1521','Captain who crossed and named the Pacific|橫渡並命名太平洋的船長'],
['men','spa','Álvaro de Mendaña|門達尼亞','1542–1595','Searched for Solomon’s gold|尋找所羅門黃金的人'],
['isa','spa','Isabel Barreto|伊莎貝爾‧巴雷托','c. 1567–1612','Took command of the fleet in 1595|1595 年接掌船隊的女子'],
['qui','spa','Pedro Fernandes de Queirós|基羅斯','1563–1614','Pilot who dreamed of a southern Jerusalem|夢想南方耶路撒冷的領航員'],
['lem','dut','Jacob Le Maire and Willem Schouten|勒梅爾與斯豪滕','fl. 1616','Rounded Cape Horn|繞過合恩角的荷蘭人'],
['tas','dut','Abel Tasman|塔斯曼','1603–1659','Dutch East India Company captain|荷蘭東印度公司船長'],
['sanv','spa','Diego Luis de San Vitores|桑維托雷斯','1627–1672','Jesuit who founded the Guam mission|在關島建立傳教區的耶穌會士'],
['mata','cha','Matåʻpang|馬塔龐','d. 1680','CHamoru chief who killed him|殺死神父的查莫洛酋長'],
['rog','dut','Jacob Roggeveen|羅赫芬','1659–1729','Reached Rapa Nui at Easter|復活節當天抵達拉帕努伊的人'],
['pur','tah','Purea|普蕾亞','fl. 1767–1769','Chiefly woman who received the Europeans|接待歐洲人的女貴族'],
['bgv','fra','Louis-Antoine de Bougainville|布干維爾','1729–1811','Called Tahiti the New Cythera|稱大溪地為新基西拉島的船長'],
['tup','tah','Tupaia|圖帕伊亞','c. 1725–1770','Priest and navigator who sailed with Cook|隨庫克出航的祭司與領航者'],
['coo','bri','James Cook|庫克','1728–1779','Three voyages across the Pacific|三次橫越太平洋的船長'],
['kal','hwn','Kalaniʻōpuʻu|卡拉尼奧普','c. 1729–1782','King of Hawaiʻi island|夏威夷島國王'],
['lap','fra','La Pérouse|拉彼魯茲','1741–c. 1788','Vanished with two ships|與兩艘船一起失蹤的船長'],
['chr','bri','Fletcher Christian|克里斯欽','1764–1793','Leader of the mutiny on the Bounty|邦蒂號叛變首領'],
['bli','bri','William Bligh|布萊','1754–1817','Captain of the Bounty|邦蒂號船長'],
['kam','hwn','Kamehameha I|卡美哈梅哈一世','c. 1736–1819','United the Hawaiian Islands|統一夏威夷群島的國王'],
['kaa','hwn','Kaʻahumanu|卡阿胡瑪努','c. 1768–1832','Queen who broke the kapu|打破禁忌制度的王后'],
['pom','tah','Pōmare II|波馬雷二世','c. 1774–1821','King who turned Tahiti Christian|讓大溪地改信基督教的國王'],
['tau','tui','Tāufaʻāhau (George Tupou I)|陶法阿豪（喬治‧圖普一世）','c. 1797–1893','Founder of modern Tonga|近代東加的建國者']]);
A.pl([
['kuk',-5.78,144.33,'Kuk Swamp|庫克沼澤'],['mat',-5.6,150.7,'Talasea obsidian, New Britain|新不列顛塔拉塞黑曜石產地'],['muss',-1.45,149.6,'Mussau|穆紹島'],['taiwan',23,121,'Taiwan|臺灣'],['luzon',18,121.7,'Northern Luzon|呂宋北部'],['guam',13.45,144.75,'Guam|關島'],['saipan',15.18,145.75,'Saipan|塞班'],['reef',-10.25,166.2,'Reef Islands|礁島'],['teouma',-17.8,168.4,'Teouma|特烏馬墓地'],['lapsite',-21.0,164.7,'Lapita beach|拉皮塔海灘'],['bourewa',-18.1,177.3,'Bourewa, Fiji|斐濟布雷瓦'],['nuku',-21.17,184.85,'Nukuleka|努庫萊卡'],['mulif',-13.85,188,'Mulifanua|穆利法努阿'],['tahiti',-17.6,210.5,'Tahiti|大溪地'],['raiatea',-16.84,208.64,'Taputapuātea, Raʻiātea|賴阿特阿島塔普塔普阿泰阿'],['mitia',-19.87,202.3,'Mitiaro and Atiu|米蒂亞羅與阿蒂烏'],['nukuh',-8.9,219.9,'Nuku Hiva|努庫希瓦'],['fatu',-9.95,220.9,'Tahuata|塔瓦塔'],['hawi',19.6,204.5,'Hawaiʻi island|夏威夷島'],['oahu',21.35,202.1,'Oʻahu|歐胡島'],['rapanui',-27.12,250.65,'Rapa Nui|拉帕努伊'],['samer',-2,255,'towards South America|往南美洲'],['aotea',-39,176,'Aotearoa (New Zealand)|奧特亞羅瓦（紐西蘭）'],['mua',-21.18,184.88,'Muʻa, Tongatapu|東加塔布島穆阿'],['nanmadol',6.84,158.33,'Nan Madol|南馬都爾'],['kosrae',5.32,163,'Kosrae|科斯雷'],['retoka',-17.63,168.1,'Eretoka|埃雷托卡島'],['kuwae',-16.83,168.53,'Kuwae|庫瓦埃火山'],['yapi',9.53,138.12,'Yap|雅浦島'],['palau',7.4,134.55,'Palau|帛琉'],['isabel',-7.6,158.6,'Santa Isabel|聖伊莎貝爾島'],['ndeni',-10.7,165.85,'Nendö (Santa Cruz)|內多島（聖克魯斯）'],['espir',-15.15,166.9,'Big Bay, Espiritu Santo|聖靈島大灣'],['niua',-15.95,186.22,'Niuatoputapu|紐阿托普塔普'],['nomuka',-20.25,185.2,'Nomuka, Haʻapai|哈派群島諾穆卡'],['kealake',19.48,204.07,'Kealakekua Bay|凱阿拉凱夸灣'],['kauai',22,200.4,'Kauaʻi|考艾島'],['balade',-20.3,164.5,'Balade|巴拉德'],['vanik',-11.68,166.9,'Vanikoro|瓦尼科羅'],['tofua',-19.75,184.93,'Tofua|托富阿島'],['tubuai',-23.38,210.5,'Tubuai|圖布艾'],['pitc',-25.07,229.9,'Pitcairn|皮特肯島'],['nuuanu',21.35,202.2,'Nuʻuanu Pali|努烏阿努斷崖','battle'],['kailua',19.64,204,'Kailua-Kona|凱盧阿—科納'],['lifuka',-19.8,185.65,'Lifuka, Haʻapai|哈派群島利富卡'],['matavai',-17.49,210.5,'Matavai Bay|馬塔韋灣'],['nz1',-40.8,172.9,'Golden Bay|黃金灣']]);
A.rg(REG({oz:'-abo',nzl:'-',ngu:'nge',pap:'nge',bis:'nge',bou:'nge',wpa:'-nge',son:'nge',sol:'nge'},''));
A.e('kuk','deep',{y:-4900,approx:1},'kuk','nge abo','','Kuk Swamp|庫克沼澤;Papua New Guinea|巴布亞紐幾內亞;Prehistory of Australia|澳洲史前史','Bananas in the highlands|高地上的香蕉園',
'People have lived in New Guinea and Australia for some 50,000 years or more; the two were one land until the sea rose. In a highland swamp at Kuk, people drain the ground and plant bananas and taro nearly 7,000 years ago. It is one of the few places on Earth where farming was invented independently. On the open ocean to the east, no one lives at all.',
'人類住在新幾內亞與澳洲至少約五萬年，兩地原本相連，直到海面上升。大約七千年前，高地庫克沼澤的人已經挖溝排水，種植香蕉與芋頭。世界上獨立發明農耕的地方沒幾處，這裡是其中之一。而東邊的大洋上，此時還沒有任何人居住。');
e('marianas','deep',{y:-1500,approx:1},'saipan','mic','','Mariana Islands|馬里亞納群島;Chamorro people|查莫洛人;Austronesian peoples|南島民族','Two thousand kilometres of open sea|兩千公里的大海',
'Austronesian-speaking peoples, whose ancestors spread out from Taiwan, cross the open sea to the Marianas around 1500 BC. It is the first settlement of remote Oceania, and one of the longest ocean crossings anyone had yet made. They bring red pottery decorated with patterns filled with lime. Their descendants are the CHamoru.',
'說南島語的人，祖先由臺灣向外擴散。約西元前 1500 年，他們橫越大海來到馬里亞納群島，這是人類首次定居遙遠的大洋洲，也是當時最長的渡海之一。他們帶來紅色陶器，紋飾中填著石灰。後代就是查莫洛人。',
{r:[r('mic','Austronesian settlers|南島移民','taiwan','luzon','saipan')],set:'cha:nmi gua'});
e('lapita','deep',{y:-1350,approx:1},'muss','lap nge','','Lapita culture|拉皮塔文化;Austronesian peoples','Pots with faces|畫著人臉的陶罐',
'In the Bismarck Archipelago a new people appears on the beaches: houses on stilts over the lagoon, pigs, dogs, chickens, outrigger canoes and pottery stamped with toothed combs, sometimes showing a face. Archaeologists call them Lapita. They mix with the older islanders, trade volcanic glass from New Britain over great distances, and look east.',
'俾斯麥群島的海灘上出現一群新來的人：房子架在潟湖上，養豬、狗、雞，划著帶舷外浮木的獨木舟，陶器用齒狀工具壓印花紋，有時是一張臉。考古學家稱他們為拉皮塔人。他們與島上原有居民通婚混居，把新不列顛的黑曜石賣到遠方，並且望向東方。',
{r:[r('lap','Austronesian voyagers|南島航海者',[-1,130],[-1.8,142],'muss'),r('lap','obsidian traders|黑曜石商人','mat','muss')],set:'lap:bis'});
e('remote','deep',{y:-1100,approx:1},'teouma','lap','','Lapita culture;Teouma|特烏馬;Vanuatu|萬那杜;New Caledonia|新喀里多尼亞','Over the edge of the known world|越過已知世界的邊緣',
'Beyond the main Solomon Islands the next land is out of sight. Lapita canoes cross the gap and within a few generations reach the Santa Cruz group, Vanuatu and New Caledonia, where no human has ever stood. At Teouma in Vanuatu they bury their dead without heads, sometimes with skulls set in pots. A beach in New Caledonia later gives the culture its name.',
'過了索羅門主群島，下一塊陸地就看不見了。拉皮塔人的獨木舟越過缺口，幾代之內抵達聖克魯斯、萬那杜與新喀里多尼亞，都是從未有人踏足的地方。在萬那杜的特烏馬，他們埋葬無頭的死者，有時把頭骨放進陶罐。日後新喀里多尼亞的一處海灘，成了這個文化的名稱由來。',
{r:[r('lap','Lapita canoes|拉皮塔船隊','muss',[-8.5,160],'reef','teouma','lapsite')],set:'lap:tem van nca'});
e('tongafirst','deep',{y:-850,approx:1},'nuku','lap','','Nukuleka|努庫萊卡;Lapita culture;Polynesia|玻里尼西亞;Fiji|斐濟','The cradle of Polynesia|玻里尼西亞的搖籃',
'Lapita people reach Fiji, then Tonga and Samoa. Nukuleka on Tongatapu, settled around the ninth century BC, is claimed as the first village in Polynesia. Here the great movement stops. For well over a thousand years nobody goes further, and in Tonga and Samoa a new language, a new society and a new kind of canoe take shape. These people are now Polynesians.',
'拉皮塔人抵達斐濟，接著是東加與薩摩亞。東加塔布島的努庫萊卡約在西元前九世紀有人定居，據稱是玻里尼西亞的第一座村落。大遷徙在此停住，一千多年沒有人再往前走。東加與薩摩亞逐漸有了新的語言、新的社會、新的船。這些人，就是玻里尼西亞人。',
{r:[r('lap','Lapita canoes|拉皮塔船隊','teouma','bourewa','nuku','mulif')],set:'lap:fij ton sam asa wal niu'});
e('micro','deep',{y:1,approx:1},'nanmadol','mic mel','','Federated States of Micronesia|密克羅尼西亞聯邦;Marshall Islands|馬紹爾群島;Kiribati|吉里巴斯','Atolls appear and are settled|環礁浮現，人也來了',
'As sea level falls slightly, more coral atolls stand above the waves. Settlers coming up from the Solomons and Vanuatu region spread through Chuuk, Pohnpei, the Marshalls and the Gilberts around two thousand years ago. On islands a few metres high they dig pits down to the fresh water to grow giant taro, and learn to read the sea by the way swells bend.',
'海面微微下降，更多珊瑚環礁露出海面。大約兩千年前，來自索羅門與萬那杜一帶的移民散布到楚克、波納佩、馬紹爾與吉爾伯特群島。島嶼只高出海面幾公尺，他們就挖坑挖到淡水層來種巨型芋頭，並學會從湧浪彎曲的樣子讀懂大海。',
{r:[r('mic','settlers from the south|南方來的移民','reef',[1.5,173],'nanmadol',[7.4,151.8])],set:'mic:yap chu poh mar gil nau ban pal;mel:bis bou son sol tem van nca;pol:ton sam asa wal niu;mel:fij;nge:ngu pap wpa',unc:['Dates for the settlement of individual islands vary between studies.','各島何時有人定居，不同研究的年代不一。']});
e('east','stars',{y:1025,y2:1120,approx:1},'tahiti','pol','','Polynesia;Polynesian navigation|玻里尼西亞航海術;Polynesians|玻里尼西亞人','The long pause ends|漫長的停頓結束了',
'After a pause of well over a thousand years the Polynesians sail again. In double-hulled canoes, carrying taro, breadfruit, pigs and chickens, they cross to the Cook and Society Islands. Navigators steer by rising stars, by the feel of swells, by the clouds that gather over land and by birds that fly home at dusk. Nothing is written down; everything is sung and memorised.',
'停了一千多年之後，玻里尼西亞人再度啟航。雙體獨木舟載著芋頭、麵包樹苗、豬與雞，航向庫克群島與社會群島。領航者憑升起的星星、湧浪的觸感、聚在陸地上空的雲，以及黃昏歸巢的鳥辨別方向。這些知識沒有文字，全靠吟誦與記憶。',
{r:[r('pol','Polynesian navigators|玻里尼西亞領航者','mulif','mitia','tahiti','raiatea')],set:'pol:coo soc'});
e('triangle','stars',{y:1200,approx:1},'raiatea','pol hwn rnu','hot','Polynesian navigation;Hawaii|夏威夷;Easter Island|復活節島;Hotu Matuʻa|霍圖‧馬圖阿','The far corners|三個最遠的角落',
'Within about two or three centuries Polynesians find almost every habitable island in a triangle of ocean larger than any continent but Asia: the Marquesas, Hawaii far to the north, Rapa Nui far to the east. Newer radiocarbon dates put most of this around AD 1000 to 1250, later than people used to think. Rapa Nui remembers a chief, Hotu Matuʻa, who landed with his family at Anakena beach.',
'大約兩三百年間，玻里尼西亞人找到了一片廣大三角形海域中幾乎所有能住人的島嶼：馬克薩斯、遙遠北方的夏威夷、遙遠東方的拉帕努伊。較新的碳十四定年把這段過程多半放在西元 1000 到 1250 年間，比從前認為的晚。拉帕努伊人記得，酋長霍圖‧馬圖阿帶著家人在阿納凱納海灘上岸。',
{r:[r('pol','to the Marquesas|往馬克薩斯','raiatea','nukuh'),r('hwn','to Hawaii|往夏威夷','nukuh','hawi'),r('rnu','hot','nukuh',[-20,235],'rapanui')],set:'pol:mqs tua aus pit;hwn:haw;rnu:rap',unc:['Settlement dates are still debated; older books give dates several centuries earlier.','定居年代仍有爭論，較舊的書常早上好幾百年。']});
e('kumara','stars',{y:1230,approx:1},'nukuh','pol','','Pre-Columbian transoceanic contact theories|前哥倫布時期越洋接觸說;Polynesians','A sweet potato from America|來自美洲的番薯',
'The sweet potato is a plant of the Americas, yet it was growing in Polynesia centuries before Columbus, and its Polynesian name, kumara, resembles words used in the Andes. A genetic study published in 2020 found that eastern Polynesians carry a small share of ancestry from Indigenous people of what is now Colombia, from contact around AD 1200. Who sailed to whom is not known.',
'番薯原產美洲，卻在哥倫布之前好幾百年就長在玻里尼西亞，而且玻里尼西亞語的「庫馬拉」與安地斯地區的用詞相似。2020 年發表的一項遺傳研究發現，東玻里尼西亞人帶有少量今日哥倫比亞一帶原住民的血統，時間約在西元 1200 年前後。究竟是誰航向誰，仍不清楚。',
{r:[A.S.g(r('pol','contact with South America|與南美洲接觸','nukuh','samer'))],unc:['Contact is widely accepted; its direction and route are not known.','接觸本身已廣獲接受，方向與路線則不明。']});
e('nzl','stars',{y:1300,approx:1},'aotea','mao pol','','Māori people|毛利人;Māori history|毛利歷史;Polynesian navigation','The last big land on Earth|地球上最後的大塊陸地',
'Between about 1250 and 1300 canoes from eastern Polynesia turn southwest and find Aotearoa, New Zealand, the last large habitable land in the world to be settled. It is cold, enormous and full of flightless birds that have never seen a person. The settlers become the Māori. (Their own story is told in the New Zealand atlas.)',
'約 1250 到 1300 年間，東玻里尼西亞的船隊轉向西南，找到奧特亞羅瓦，也就是紐西蘭。這是世界上最後一塊有人定居的大片宜居土地，寒冷、廣大，滿是從沒見過人、也不會飛的鳥。這批移民成為毛利人。（後續請看紐西蘭故事。）',
{r:[r('mao','the great canoes|大船隊','raiatea','mitia','aotea')],set:'mao:nzl'});
e('tuitonga','chiefs',{y:1200,approx:1},'mua','tui','','Tuʻi Tonga Empire|東加帝國;Haʻamonga ʻa Maui|哈阿蒙加三石門','A sea empire from Tonga|東加的海上霸權',
'The Tuʻi Tonga, sacred king of Tonga, sends chiefs and fleets of double canoes across the western Polynesian seas. Tribute in fine mats, pearl shell and red feathers comes in to his capital at Muʻa. About this time a coral stone gateway, the Haʻamonga ʻa Maui, is raised, with uprights five metres tall. Historians argue about how far this was rule and how far marriage and trade.',
'東加的神聖國王圖伊東加，派酋長與雙體船隊往來西玻里尼西亞各海域，細蓆、珍珠貝與紅羽毛等貢品源源送進都城穆阿。大約此時，東加人立起珊瑚石門「哈阿蒙加」，石柱高五公尺。這究竟是統治，還是聯姻與貿易網，史家看法不一。',
{r:[r('tui','Tongan fleets|東加船隊','mua','mulif'),r('tui','Tongan fleets|東加船隊','mua','niua',[-13.3,183.8])],set:'tui:ton wal sam'});
e('samoafree','chiefs',{y:1250,approx:1},'mulif','pol tui','','Tuʻi Tonga Empire;Samoa|薩摩亞','“Well fought, brave warriors”|「打得好，勇士」',
'Samoan tradition tells how the brothers Tuna and Fata drove the Tongans to the beach and out to sea. The departing king is said to have called back, “Mālie toa, mālie tau”: well done, warriors, well fought. From those words come the names of Samoa’s royal line, Malietoa. The date is a guess from genealogies.',
'薩摩亞傳說，圖納與法塔兄弟把東加人一路趕到海灘，逐出海上。據說離去的東加王回頭喊道：「Mālie toa, mālie tau」，意思是「幹得好，勇士；打得好」。薩摩亞王族馬列托亞的名號便由此而來。年代是依族譜推估的。',
{r:[r('pol','Tuna and Fata|圖納與法塔','mulif',[-14.6,187.6])],set:'pol:sam',unc:['Known from oral tradition; the year is an estimate.','出自口傳歷史，年份為推估。']});
e('nanmadol','chiefs',{y:1180,approx:1},'nanmadol','sau','iso','Nan Madol|南馬都爾;Saudeleur dynasty|紹德雷爾王朝','A city on the reef|礁石上的城市',
'On a lagoon beside Pohnpei the Saudeleur dynasty builds Nan Madol: nearly a hundred artificial islets separated by canals, with walls of basalt columns stacked like logs. Tradition says two sorcerer brothers flew the stones into place. The lords live there with their priests and make their subjects bring food by canoe. In legend a warrior named Isokelekel, from Kosrae, later overthrows them.',
'紹德雷爾王朝在波納佩島旁的潟湖上興建南馬都爾：將近一百座人工小島以水道相隔，圍牆是把玄武岩柱像原木一樣疊起來。傳說兩位會法術的兄弟讓石頭飛到定位。統治者與祭司住在城中，命百姓划船送糧。傳說後來來自科斯雷的戰士伊索克雷克爾推翻了他們。',
{r:[A.S.g(r('mic','iso','kosrae','nanmadol'))],set:'sau:poh'});
e('moai','chiefs',{y:1400,approx:1},'rapanui','rnu','','Moai|摩艾石像;Easter Island;Rapa Nui people|拉帕努伊人','The faces of Rapa Nui|拉帕努伊的石像',
'The clans of a small, windy island carve almost a thousand giant figures of their ancestors, most of them from the soft rock of one volcano, and set the finest on platforms looking inland over the villages. Trees were cut or eaten by rats until none were left. The old tale that the people then destroyed themselves is now doubted: recent studies find a small, steady population until Europeans came.',
'在多風的小島上，各氏族雕出將近一千尊巨大的祖先像，大多取自同一座火山的軟岩，再把最好的立在石台上，面向內陸看顧村落。島上的樹遭砍伐，也被老鼠啃食，最後一棵不剩。過去說島民因此自我毀滅，如今備受質疑：近年研究認為，直到歐洲人到來前，人口一直不多但穩定。',
{alt:['The collapse story|「崩潰說」','In Jared Diamond’s book Collapse (2005) Rapa Nui is the clearest case of a society that destroyed itself by using up its forest, followed by war and hunger.','戴蒙的《大崩壞》（2005）把拉帕努伊當成最鮮明的例子：社會耗盡森林而自我毀滅，繼之以戰爭與饑荒。']});
e('kuwae','chiefs',{y:1452,y2:1453,approx:1},'kuwae','mel','','Kuwae|庫瓦埃;1452/1453 mystery eruption|1452／1453 年神祕火山爆發;Vanuatu','An island blown apart|炸成碎片的島',
'Between Epi and Tongoa in Vanuatu lies a drowned crater. Local stories tell of a land called Kuwae that broke up and sank, and of a boy who survived. Ice in Greenland and Antarctica records a huge eruption somewhere in the tropics in the 1450s, and Kuwae was long the main suspect. Newer work has cast doubt on the match.',
'萬那杜的埃皮島與湯戈阿島之間，有一座沉在海底的火山口。當地傳說有一塊叫庫瓦埃的土地碎裂沉沒，只有一名少年活了下來。格陵蘭與南極的冰層記錄了 1450 年代熱帶某處的一次巨大噴發，庫瓦埃長期是頭號嫌疑犯，但較新的研究對此提出懷疑。',
{unc:['Whether Kuwae caused the 1450s ice-core signal is disputed.','庫瓦埃是否就是 1450 年代冰芯訊號的來源，尚有爭議。']});
e('yap','chiefs',{y:1500,approx:1},'palau','mic','','Rai stones|雅浦石幣;Palau|帛琉','Money too heavy to carry|重到搬不動的錢',
'Yap has no limestone, so its men sail some 400 kilometres to Palau, quarry great discs with a hole in the middle, and bring them home on rafts and canoes. The value of a stone depends on its size and on its story: how hard the voyage was, who died. It rarely moves when it changes owners. People simply remember whose it is, even one that sank on the way.',
'雅浦島沒有石灰岩，男人們於是航行約四百公里到帛琉，鑿出中間有孔的大石盤，用木筏與獨木舟運回家。石幣的價值看大小，也看來歷：航程多艱苦、有誰喪命。易主時石頭通常不動，大家記得是誰的就好，連半路沉到海底的那一塊也算數。',
{r:[r('mic','Yapese sailors|雅浦水手','palau','yapi')]});
e('roymata','chiefs',{y:1600,approx:1},'retoka','mel','roy','Roy Mata|羅伊‧馬塔;Vanuatu','The chief who ended the wars|結束戰爭的酋長',
'In the islands of central Vanuatu people tell of Roi Mata, a chief who ended years of fighting by giving everyone a totem, an animal or a plant, and forbidding war between people who shared one. He was poisoned by his brother, the story says, and buried on little Eretoka with many followers. In 1967 the archaeologist José Garanger dug where the story pointed and found the grave, with dozens of bodies around it.',
'萬那杜中部各島流傳酋長羅伊‧馬塔的故事：他讓每個人歸屬一種動物或植物圖騰，同圖騰的人不得互相攻打，結束了多年戰亂。傳說他被弟弟毒死，與許多隨從一起葬在小島埃雷托卡。1967 年，考古學家加朗熱照著故事所指的地點開挖，果真找到墓葬，周圍有數十具遺骸。');
e('magellan','contact',[1521,3,6],'guam','spa cha','mag','Magellan expedition|麥哲倫遠征;Mariana Islands;Chamorro people','Three months without land|三個月不見陸地',
'Ferdinand Magellan’s starving crew cross the ocean he has named Pacific, eating leather and rats, and miss almost every island in it. At last they reach Guam. The CHamoru come aboard and take whatever they like, including a small boat; Magellan burns houses and kills seven men, and calls the place the Islands of Thieves. It is the first recorded meeting of Pacific Islanders and Europeans.',
'麥哲倫的船員餓著肚子橫越這片他命名為「太平」的海洋，靠皮革與老鼠充飢，卻幾乎錯過了海上所有島嶼。最後抵達關島。查莫洛人上船隨意取物，連小艇也划走；麥哲倫燒屋並殺死七人，把這裡叫做「盜賊群島」。這是太平洋島民與歐洲人首次有紀錄的相遇。',
{r:[r('spa','mag',[-20,254],[-15,215],[2,185],'guam',[11,127])],works:[w('Report on the First Voyage Around the World|首次環球航行記','Antonio Pigafetta|安東尼奧‧皮加費塔','He says they were three months and twenty days without fresh food, eating biscuit that was only dust full of worms, ox hides and sawdust.','他記下三個月又二十天沒有新鮮食物，吃的是生滿蟲的餅乾屑、牛皮與鋸木屑。','Magellan expedition')]});
e('mendana','contact',[1568,2,7],'isabel','spa mel','men','Álvaro de Mendaña de Neira|門達尼亞;Solomon Islands|索羅門群島','Looking for King Solomon’s gold|尋找所羅門王的黃金',
'Mendaña sails from Peru to look for the rich southern land of Inca and Spanish rumour. He lands on an island he names Santa Isabel and explores its neighbours for six months. There is no gold worth the name, and his men’s demands for food lead to fighting. Back home the islands are nevertheless given King Solomon’s name, and then nobody can find them again for two centuries.',
'門達尼亞從祕魯出航，尋找印加與西班牙傳聞中富庶的南方大陸。他登上一座島，命名為聖伊莎貝爾，並在鄰近島嶼探索六個月。沒找到像樣的黃金，部下強索糧食還引發衝突。消息傳回後，這些島仍被冠上所羅門王之名，此後兩百年再也沒人找得到。',
{r:[r('spa','men',[-10,254],[-6.5,210],'isabel')]});
e('marquesas','contact',{y:1595,m:7,y2:1595},'fatu','spa pol','men isa qui','Álvaro de Mendaña de Neira;Pedro Fernandes de Queirós|基羅斯;Santa Cruz Islands|聖克魯斯群島','A colony that lasted two months|只撐了兩個月的殖民地',
'Mendaña returns with four ships of settlers. He names the Marquesas after a viceroy’s family, and there some 200 islanders are killed. Missing the Solomons, he founds a colony on Nendö in the Santa Cruz group. Murder, fever and war with the islanders end it, and Mendaña dies. His widow Isabel Barreto takes command, and the pilot Queirós brings the survivors to Manila.',
'門達尼亞率四艘載滿移民的船再度出航，以總督家族之名命名馬克薩斯群島，在那裡約有二百名島民被殺。他沒找到索羅門，改在聖克魯斯的內多島建殖民地，結果毀於仇殺、熱病以及與島民的戰爭，他本人也病死。遺孀伊莎貝爾‧巴雷托接掌船隊，由領航員基羅斯把倖存者帶到馬尼拉。',
{r:[r('spa','men',[-6,254],'fatu',[-11,200],'ndeni'),r('spa',['isa','qui'],'ndeni',[3,158],'guam',[13,125])]});
delete A.S.events[A.S.events.length-1].date.y2;
e('quiros','contact',{y:1606,m:5},'espir','spa mel','qui','Pedro Fernandes de Queirós;Vanuatu;Luís Vaz de Torres|托雷斯','New Jerusalem|新耶路撒冷',
'Queirós comes back to find the great southern continent and win its souls. On a large island he is sure he has done it: he names it La Austrialia del Espíritu Santo, plans a city called New Jerusalem and makes knights of his whole crew. The people of Big Bay want them gone. After a few weeks Queirós sails off; his second ship, under Torres, goes on past New Guinea.',
'基羅斯回來尋找南方大陸，要拯救那裡的靈魂。他在一座大島上認定找到了，命名為「聖靈的南方之地」，規劃一座叫新耶路撒冷的城市，還把全體船員封為騎士。大灣的居民只想趕他們走。幾週後基羅斯離去，由托雷斯率領的第二艘船則繼續航行，穿過新幾內亞南岸。',
{r:[r('spa','qui',[-13,254],[-18,215],'ndeni','espir'),r('spa','Torres|托雷斯','espir',[-11.3,152],[-9.9,143])]});
e('schouten','contact',{y:1616,m:5},'niua','dut tui','lem','Willem Schouten|斯豪滕;Tonga|東加','The Dutch come round the Horn|荷蘭人繞過合恩角',
'To dodge the Dutch East India Company’s monopoly, Le Maire and Schouten find a new way into the Pacific and name Cape Horn after Schouten’s home town. In northern Tonga they fire on a sailing canoe and then trade nails and beads for coconuts. In Java the Company seizes their ship anyway, refusing to believe their route exists.',
'為了避開荷蘭東印度公司的壟斷，勒梅爾與斯豪滕找到進入太平洋的新航路，以斯豪滕的家鄉命名合恩角。他們在東加北部先朝一艘帆船獨木舟開火，之後又拿釘子與珠子換椰子。到了爪哇，公司不相信有這條航路，照樣沒收他們的船。',
{r:[r('dut','lem',[-26,254],[-15,215],'niua',[-4,156],[-1,135])]});
e('tasman','contact',[1643,1,21],'nuku','dut tui','tas','Abel Tasman|塔斯曼;Tonga;Tuʻi Tonga Empire','Tasman and the peaceful Tongans|塔斯曼與和善的東加人',
'Fresh from losing four men in New Zealand, Abel Tasman anchors off Tonga. Here nobody carries weapons; the people bring pigs and yams and he gives nails and cloth. By now the Tuʻi Tonga is a sacred figure, while a junior line holds the power. Tasman then threads the reefs of Fiji in bad weather, and no European comes to these islands again for a long time.',
'塔斯曼剛在紐西蘭折損四人，來到東加下錨。這裡無人攜帶武器，居民送來豬與山藥，他回贈釘子與布料。此時圖伊東加已是神聖象徵，實權落在旁系手中。接著他在惡劣天候下穿過斐濟礁群，此後很久都沒有歐洲人再來。',
{r:[r('dut','tas','nz1',[-34,180],'nuku','nomuka',[-16.7,180.6],[-5,160])]});
e('guamwar','contact',[1672,4,2],'guam','spa cha','sanv mata','Spanish–Chamorro Wars|西班牙查莫洛戰爭;Diego Luis de San Vitores|桑維托雷斯;Chamorro people','The first Pacific colony|太平洋第一個殖民地',
'The Jesuit San Vitores opened a mission on Guam in 1668. He baptises the sick baby of the chief Matåʻpang against the father’s will, and Matåʻpang kills him. Spanish soldiers fight the CHamoru for nearly thirty years and herd them into villages around churches. War and above all disease cut the people from tens of thousands to a few thousand. Guam is now a stop on the Manila galleon run.',
'耶穌會士桑維托雷斯 1668 年在關島開設傳教區。他不顧酋長馬塔龐反對，替其生病的女嬰施洗，馬塔龐於是殺了他。西班牙士兵與查莫洛人斷續打了近三十年，把居民趕進圍著教堂的村莊。戰爭加上更致命的疾病，使人口從數萬銳減到數千。關島成了馬尼拉大帆船的中途站。',
{r:[r('spa','Spanish from Guam|西班牙人由關島出兵','guam','saipan')],set:'spa:gua'});
e('nmiconq','contact',{y:1695,m:7},'saipan','spa cha','','Spanish–Chamorro Wars;Mariana Islands','The last stand at Aguiguan|阿吉關島的最後抵抗',
'José de Quiroga takes the northern Marianas. The people of Tinian make their last stand on the cliffs of little Aguiguan. When it falls, the islands north of Guam are emptied and the survivors moved to Guam. The wars are over, and all the Marianas are Spanish.',
'基羅加攻取北馬里亞納。天寧島居民退守小島阿吉關的懸崖，作最後抵抗。陷落之後，關島以北諸島的居民陸續被遷往關島，北方島嶼人煙漸絕。戰爭結束，整個馬里亞納群島都歸西班牙。',
{r:[r('spa','José de Quiroga|基羅加','guam',[14.85,145.55],'saipan')],set:'spa:nmi'});
e('easter','contact',[1722,4,5],'rapanui','dut rnu','rog','Jacob Roggeveen|羅赫芬;Easter Island;Moai','Easter Sunday|復活節星期日',
'Three Dutch ships under Jacob Roggeveen sight an unknown island on Easter Sunday and name it for the day. The stone giants are still standing and people kneel before them with fires. During the landing nervous sailors open fire and kill about a dozen islanders. Roggeveen cannot see how a people without big trees or thick rope could have raised such figures.',
'羅赫芬率三艘荷蘭船，在復活節星期日望見一座陌生島嶼，就以這一天命名。石像仍然矗立，島民在前面生火跪拜。登陸時緊張的水手開槍，打死約十二名島民。羅赫芬想不通，沒有大樹、也沒有粗繩的人，怎麼立得起這樣的巨像。',
{r:[r('dut','rog',[-30,255],'rapanui',[-15,215],[-14,189])]});
e('wallis','cook',[1767,6,18],'matavai','bri tah','pur','Samuel Wallis|瓦利斯;Tupaia (navigator)|圖帕伊亞','Cannon at Tahiti|大溪地的砲聲',
'HMS Dolphin under Samuel Wallis arrives at Tahiti, a green island with tens of thousands of people. Hundreds of canoes surround the ship; stones fly; the British answer with cannon. Then peace is made, the chiefly woman Purea entertains the captain, and sailors pull nails out of the ship to trade for sex. Wallis claims the island for King George, which nobody on shore takes seriously.',
'瓦利斯率海豚號來到大溪地，這座綠島住著數萬人。數百艘獨木舟圍住大船，石塊齊飛，英國人以大砲還擊。雙方隨後講和，女貴族普蕾亞款待船長，水手則拔下船上的釘子去換取性交易。瓦利斯宣布該島歸喬治國王所有，岸上沒人當真。',
{r:[r('bri','Samuel Wallis|瓦利斯',[-19,254],[-19,222],'matavai')],set:'tah:soc'});
e('bougain','cook',{y:1768,m:4},'tahiti','fra tah','bgv','Louis Antoine de Bougainville|布干維爾;Bougainville Island|布干維爾島','The New Cythera|新基西拉島',
'Bougainville stays nine days and goes home with a Tahitian, Ahutoru, and a dream. His book makes Tahiti the island of love and natural goodness, and Parisian philosophers use it to scold their own society. He also learns on board that the botanist’s assistant, Jean Baret, is a woman, Jeanne: she will be the first known to sail round the world.',
'布干維爾只停留九天，帶走一名大溪地人阿胡托魯，也帶走一個夢。他的書把大溪地寫成愛與純真之島，巴黎哲人拿它來數落自己的社會。他還在途中得知，植物學家的助手「尚‧巴雷」其實是女子尚娜，後來她成為已知第一位環繞世界航行的女性。',
{r:[r('fra','bgv',[-18,254],[-18,222],'tahiti',[-14.3,189],'espir',[-6,155],[-3,140])],works:[w('Voyage around the World (1771)|環球航行記（1771）','Louis-Antoine de Bougainville|布干維爾','He names the island New Cythera, after the birthplace of Venus, and describes a garden of Eden without want. In the same book he later admits that Tahitian society knew rank and cruel wars.','他以維納斯的誕生地稱此島為新基西拉，描寫成不虞匱乏的伊甸園；同書稍後又承認，大溪地社會有嚴格階級與殘酷戰爭。','Louis Antoine de Bougainville')]});
e('tupaia','cook',{y:1769,m:7},'raiatea','bri tah','coo tup','First voyage of James Cook|庫克第一次航行;Tupaia (navigator);Polynesian navigation','The man who carried the map in his head|把海圖裝在腦中的人',
'James Cook comes to Tahiti to watch Venus cross the Sun. The priest Tupaia joins his ship, pilots it through the islands and dictates a chart naming more than seventy islands across an area as wide as Europe or wider. In New Zealand the Māori understand his speech, and the scientists begin to see that one people has settled the whole ocean. He dies in Batavia in 1770.',
'庫克到大溪地觀測金星凌日。祭司圖帕伊亞登船同行，替他在群島間領航，並口述海圖，列出七十多座島，範圍不小於整個歐洲。到了紐西蘭，毛利人聽得懂他說的話，學者們才開始明白，同一個民族住遍了這片大洋。1770 年他病逝於巴達維亞。',
{r:[r('bri',['coo','tup'],'matavai','raiatea',[-22.5,209],[-38,178.5])]});
e('cook2','cook',{y:1774},'balade','bri mel tui','coo','Second voyage of James Cook|庫克第二次航行;New Caledonia;Vanuatu;Tonga','No southern continent|沒有南方大陸',
'On his second voyage Cook crosses the Antarctic Circle and proves that the rich southern continent of the geographers does not exist. Between icy seasons he charts the tropics: Rapa Nui, where many statues have now fallen, the Marquesas, Tonga, which he calls the Friendly Islands, the New Hebrides, and New Caledonia, named for Scotland. A new clock gives him his longitude.',
'庫克第二次航行越過南極圈，證明地理學家想像的富饒南方大陸並不存在。在兩次冰海航程之間，他測繪熱帶各島：石像已倒下許多的拉帕努伊、馬克薩斯、被他稱為「友誼群島」的東加、新赫布里底，以及以蘇格蘭古名命名的新喀里多尼亞。一具新式鐘錶讓他算得出經度。',
{r:[r('bri','coo',[-45,235],'rapanui','fatu','tahiti','nomuka',[-16.5,167.4],'balade',[-38,174])]});
e('cookdeath','cook',[1779,2,14],'kealake','hwn bri','coo kal','Death of James Cook|庫克之死;Third voyage of James Cook|庫克第三次航行;Kamehameha I|卡美哈梅哈一世','Death at Kealakekua|凱阿拉凱夸灣之死',
'Cook has been welcomed in Hawaii during the festival of the god Lono, perhaps even as Lono. He leaves, a mast breaks, he comes back out of season. A boat is stolen; he goes ashore to seize King Kalaniʻōpuʻu as a hostage. Word comes that the British have shot a chief. On the beach a crowd closes in and Cook is stabbed to death with four marines and a number of Hawaiians.',
'庫克在羅諾神的祭典期間抵達夏威夷，受到隆重歡迎，或許還被當成羅諾本人。他離開後桅杆折斷，在不對的時節折返。有人偷走小艇，他上岸要扣押國王卡拉尼奧普當人質，此時傳來英軍射殺酋長的消息。群眾在海灘上圍攏，庫克遭刺死，四名陸戰隊員與多名夏威夷人也喪命。',
{r:[r('bri','coo','tahiti','kauai',[23,203],'kealake')],alt:['Was he taken for a god?|他真的被當成神嗎？','Marshall Sahlins argued that Hawaiians received Cook as Lono. Gananath Obeyesekere answered that this was a European myth, and that Hawaiians knew perfectly well he was a man. The quarrel became a classic of anthropology.','人類學家薩林斯主張夏威夷人把庫克當成羅諾神；奧貝賽克拉反駁說，那是歐洲人編的神話，夏威夷人清楚知道他是凡人。這場爭論成了人類學的經典。']});
e('laperouse','cook',{y:1788},'vanik','fra','lap','Jean-François de Galaup, comte de Lapérouse|拉彼魯茲;Vanikoro|瓦尼科羅','Any news of La Pérouse?|有拉彼魯茲的消息嗎？',
'Two French ships leave Botany Bay in March 1788 and are never seen again. Louis XVI is said to have asked for news of them on his way to the guillotine. In 1826 the trader Peter Dillon hears of French swords in the Santa Cruz islands and traces them to the reefs of Vanikoro, where both ships had been wrecked in a storm.',
'兩艘法國船 1788 年 3 月離開植物學灣，從此音訊全無。據說路易十六在走向斷頭台時還問起他們的消息。1826 年，商人狄龍在聖克魯斯一帶見到法國劍，循線追到瓦尼科羅的礁石：兩艘船當年就在暴風中撞毀於此。',
{r:[r('fra','lap',[-34,151.2],[-22,164],'vanik')]});
e('bounty','cook',[1789,4,28],'tofua','bri tah','bli chr','Mutiny on the Bounty|邦蒂號叛變;Pitcairn Islands|皮特肯群島','Mutiny on the Bounty|邦蒂號叛變',
'Three weeks out of Tahiti with a cargo of breadfruit plants, Fletcher Christian puts Captain Bligh and 18 men into an open boat. Bligh sails it more than 6,000 kilometres to Timor. Christian, eight mutineers and a group of Tahitian men and women hide on empty Pitcairn and burn the ship. Within a few years most of the men have killed each other. Their descendants still live there.',
'邦蒂號載著麵包樹苗離開大溪地三週後，克里斯欽把布萊船長與十八人趕上一艘無篷小艇。布萊駕著小艇航行六千多公里抵達帝汶。克里斯欽與八名叛變者帶著一群大溪地男女，躲到無人的皮特肯島，並把船燒掉。幾年之內，男人們幾乎自相殘殺殆盡。他們的後代至今仍住在島上。',
{r:[r('bri','bli','tofua',[-17.5,178.5],[-12.5,145],[-10.2,123.6]),r('bri','chr','tofua','tubuai','tahiti','pitc')],set:'bri:pit',works:[w('A Narrative of the Mutiny on board His Majesty’s Ship “Bounty” (1790)|邦蒂號叛變記（1790）','William Bligh|布萊','Bligh blames the charms of Tahiti: he supposes the men hoped for a happier life there than they could have in England.','布萊把原因歸給大溪地的誘惑，推測船員以為在那裡能過得比在英國快樂。','Mutiny on the Bounty')]});
e('nuuanu','kings',{y:1795,m:5},'nuuanu','hwn','kam','Kamehameha I;Unification of Hawaii|夏威夷統一;Battle of Nuʻuanu|努烏阿努之戰','Over the cliff|斷崖之戰',
'Kamehameha, a nephew of the king Cook met, has guns, cannon and two British sailors to serve them. He takes Maui and Molokaʻi, lands on Oʻahu and drives its defenders up the Nuʻuanu valley to a cliff three hundred metres high, where hundreds fall or are pushed. In 1810 the ruler of Kauaʻi submits. The islands are one kingdom, and will stay one for 83 years.',
'卡美哈梅哈是庫克所見國王的姪子，他有火槍、大砲，還有兩名替他操砲的英國水手。攻下茂宜與摩洛凱後，他登陸歐胡島，把守軍一路逼上努烏阿努谷的斷崖，崖高約三百公尺，數百人墜落或被推下。1810 年考艾島的統治者歸順，群島合為一國，此後維持了八十三年。',
{r:[r('hwn','kam','hawi',[20.8,203.5],[21.1,203],'nuuanu')]});
e('pomare','kings',[1815,11,12],'tahiti','tah bri','pom','Pōmare II|波馬雷二世;London Missionary Society|倫敦傳道會','Tahiti turns to a new god|大溪地改奉新神',
'Missionaries of the London Missionary Society landed from the Duff in 1797 and for years converted hardly anyone. Pōmare II, driven off by his rivals, decides that their god may be the stronger. After his victory at Te Feipī he spares the beaten side, breaks up the old temples and gives Tahiti a code of laws. Tahitian teachers then carry the new faith from island to island.',
'倫敦傳道會的傳教士 1797 年乘達夫號上岸，多年來幾乎無人信教。被對手趕走的波馬雷二世，判斷他們的神或許更強。他在特費皮之戰獲勝後寬待敗方，拆毀舊神廟，並為大溪地頒布法典。此後大溪地教師把新信仰一島接一島傳開。',
{r:[r('tah','Tahitian teachers|大溪地教師','tahiti','mitia',[-19.05,190.1])],set:'tah:tua'});
e('kapu','kings',{y:1819,m:11},'kailua','hwn','kaa kam','ʻAi Noa|艾諾阿（破除禁忌）;Kaʻahumanu|卡阿胡瑪努;Kamehameha I','The meal that ended a religion|一頓飯終結了一個宗教',
'Kamehameha dies in May 1819. Under the kapu, men and women may not eat together, on pain of death. In November the queens Kaʻahumanu and Keōpūolani sit down to eat with the young king Liholiho. Nothing happens to them. Temples are pulled down and those who resist are beaten in battle. A few months later the first American missionaries arrive in a kingdom that has already abolished its gods.',
'卡美哈梅哈 1819 年 5 月去世。依照「卡普」禁忌，男女不得同席用餐，違者處死。11 月，卡阿胡瑪努與凱奧普奧拉尼兩位王后，和年輕國王利霍利霍同桌進食，結果什麼事也沒發生。神廟被拆，反抗者兵敗。幾個月後，首批美國傳教士抵達，這個王國早已自行廢除了眾神。');
e('tupou','kings',[1845,12,4],'lifuka','tui','tau','George Tupou I|喬治‧圖普一世;Tonga;Tuʻi Tonga Empire','One king for Tonga|東加終於有了一個國王',
'After half a century of civil war Tāufaʻāhau, a warrior of Haʻapai and a Methodist convert, has beaten his rivals and is proclaimed king as George Tupou. He later frees the commoners from forced labour, forbids the sale of land to foreigners and in 1875 grants a constitution. His dynasty still reigns: Tonga will be the one island kingdom of the Pacific never to become a colony.',
'經過半世紀內戰，出身哈派、改信衛理公會的戰士陶法阿豪擊敗群雄，被擁立為王，稱喬治‧圖普。他後來讓平民免於強制勞役，禁止把土地賣給外國人，並在 1875 年頒布憲法。王朝延續至今，東加也成為太平洋島國中唯一從未淪為殖民地的王國。',
{r:[r('tui','tau','lifuka','mua')]});
A.S.events.sort((a,b)=>a.date.y-b.date.y||(a.date.m||0)-(b.date.m||0)||(a.date.d||0)-(b.date.d||0));
const P={deep:0,stars:1,chiefs:2,contact:3,cook:4,kings:5};
A.write('voyagers',{geo:'oceania',grid:20,title:'Pacific Voyagers Atlas|太平洋航海者地圖',short:'Pacific Voyagers|太平洋航海者',sub:'From the first gardens of New Guinea to the island kingdoms (c. 4900 BC–AD 1845): how people without writing or metal settled a third of the globe|從新幾內亞最早的園圃到島嶼王國（約西元前 4900–西元 1845）：沒有文字與金屬的人，如何住遍地球三分之一的海面',accent:'#2f8f8a',focus:[22,34],bbox:[-50,30,112,255],
views:[['all','Whole Pacific|全太平洋',[-48,28,114,254]],['mel','Melanesia|美拉尼西亞',[-24,2,138,182]],['mic','Micronesia|密克羅尼西亞',[-4,20,130,178]],['pol','Polynesia|玻里尼西亞',[-30,24,180,252]]],
labels:[[5,195,'Pacific Ocean|太平洋','sea'],[-16,155,'Coral Sea|珊瑚海','sea'],[-37,163,'Tasman Sea|塔斯曼海','sea'],[14,132,'Philippine Sea|菲律賓海','sea'],[-2,113,'Borneo|婆羅洲'],[13,123,'Philippines|菲律賓']],
phases:[['deep','#b0563c','First islanders|最早的島民','c. 4900 BC–AD 1'],['stars','#2f8f8a','By the stars|循著星星','c. 1025–1300'],['chiefs','#8a6d3b','Chiefs and stones|酋長與巨石','c. 1180–1500'],['contact','#d4a03a','Strangers in big ships|大船上的陌生人','1521–1722'],['cook','#8f2f3f','The age of Cook|庫克的時代','1767–1789'],['kings','#c9a227','Island kingdoms|島嶼王國','1795–1845']],
intro:['The Pacific covers about a third of the globe. Its islands were the last habitable places people reached, and they reached them in canoes, against the wind, on purpose.|太平洋約占地球表面三分之一。這裡的島嶼是人類最後抵達的宜居之地，而且是划著獨木舟、逆著風、有計畫地抵達。','For most of this story there are no written records. It rests on pottery, bones, language, plants and what islanders remember, so dates before 1521 are approximate.|這段歷史大半沒有文字紀錄，靠的是陶器、骨骸、語言、作物與島民的記憶，因此 1521 年以前的年代都是約數。'],
caveats:['Small islands are drawn with a patch of sea around them so that they can be seen. The shading does not mean anyone owned that water.|小島周圍加畫了一圈海面，否則看不見；上色不代表有人擁有那片海域。','Shading before the kingdoms shows which people lived where, not a state.|王國出現以前的顏色只表示哪一群人住在哪裡，不代表有國家。','Voyaging routes are schematic; the actual tracks of ancient canoes are unknown.|航海路線為示意，古代獨木舟實際走的路線已不可考。'],
power:['How do you find an island?|怎麼找到一座島？','You sail out against the prevailing wind, so that if you find nothing the wind will take you home. That is why settlement ran from west to east, the hard way, and why it was exploration and not drift.|逆著盛行風出航，找不到島時，風就會送你回家。所以移民由西向東走困難的方向，可見是探索而不是漂流。','What the Europeans added in 1521 was not discovery but the map, the gun and disease. Within a century of steady contact many islands had lost most of their people.|1521 年起，歐洲人帶來的不是「發現」，而是地圖、槍砲與疾病。頻繁接觸後不到百年，許多島嶼失去大半人口。']});
