const A=require('./af.js')();const {e,w,r,u,flag}=A;
A.fac([
['loc','#b3a999','部','Peoples of the interior|內陸各族','Interior peoples|內陸各族'],
['swa','#3f8f8a','斯','The sultans of Kilwa, Mombasa and Malindi (Swahili cities)|基爾瓦、蒙巴薩、馬林迪諸蘇丹（斯瓦希里城邦）','Swahili cities|斯瓦希里城邦'],
['pt','#4f8f4a','葡','Vasco da Gama and Almeida (Portugal)|達伽馬與阿爾梅達（葡萄牙）','Portugal|葡萄牙'],
['oman','#b0563c','阿','Seyyid Said (Oman and Zanzibar)|賽義德蘇丹（阿曼與尚吉巴）','Oman / Zanzibar|阿曼／尚吉巴'],
['bug','#c9a227','布','Mutesa I (Buganda)|穆特薩一世（布干達）','Buganda|布干達'],
['bun','#8a7a3a','尼','Kabalega (Bunyoro)|卡巴雷加（布尼奧羅）','Bunyoro|布尼奧羅'],
['ger','#5a5a5a','德','Carl Peters to Lettow-Vorbeck (Germany)|彼得斯到萊托福爾貝克（德國）','Germany|德國'],
['uk','#7c6f9c','英','Lugard to Baring (Britain)|盧吉到巴靈（英國）','Britain|英國'],
['ken','#a8322d',flag('h','#000000 #bb0000 #006600'),'Kenyatta to Ruto (Kenya)|肯亞塔到魯托（肯亞）','Kenya|肯亞'],
['tan','#1f8a5a',flag('h','#1eb53a #000000 #00a3dd'),'Nyerere to Samia (Tanzania)|尼雷爾到薩米婭（坦尚尼亞）','Tanzania|坦尚尼亞'],
['uga','#d4783a',flag('h','#000000 #fcdc04 #d90000 #000000 #fcdc04 #d90000'),'Obote, Amin and Museveni (Uganda)|奧博特、阿敏與穆塞維尼（烏干達）','Uganda|烏干達'],
['lra','#2a2a2a','聖','Joseph Kony (Lord’s Resistance Army)|科尼（聖主抵抗軍）','LRA|聖主抵抗軍']]);
A.per([
['batt','swa','Ibn Battuta|伊本‧巴圖塔','1304–1369','Traveller who praised Kilwa|稱讚基爾瓦的旅行家'],
['zheng','swa','Zheng He|鄭和','1371–1433','Chinese admiral whose fleet reached Malindi|船隊抵達馬林迪的明朝太監'],
['gama','pt','Vasco da Gama|達伽馬','c. 1460s–1524','First Portuguese captain on this coast|首位來到此地的葡萄牙船長'],
['said','oman','Seyyid Said|賽義德‧本‧蘇爾坦','1791–1856','Sultan who moved his capital to Zanzibar|遷都尚吉巴的蘇丹'],
['tippu','oman','Tippu Tip|蒂普‧提卜','c. 1832–1905','Ivory and slave trader|象牙與奴隸商人'],
['mutesa','bug','Mutesa I of Buganda|穆特薩一世','c. 1837–1884','King who received Stanley|接見史坦利的國王'],
['kaba','bun','Kabalega|卡巴雷加','1853–1923','King of Bunyoro who fought the British|抗英的布尼奧羅國王'],
['peters','ger','Carl Peters|卡爾‧彼得斯','1856–1918','Adventurer who founded German East Africa|開闢德屬東非的冒險家'],
['kinj','loc','Kinjikitile Ngwale|金吉基蒂勒','d. 1905','Prophet of the Maji Maji rising|馬及馬及起義的先知'],
['lettow','ger','Paul von Lettow-Vorbeck|萊托福爾貝克','1870–1964','Undefeated German commander|不敗的德軍指揮官'],
['kenya','ken','Jomo Kenyatta|肯亞塔','c. 1897–1978','First president of Kenya|肯亞首任總統'],
['kimathi','ken','Dedan Kimathi|德丹‧基馬蒂','1920–1957','Mau Mau field marshal|茅茅元帥'],
['nyer','tan','Julius Nyerere|尼雷爾','1922–1999','First president of Tanzania|坦尚尼亞首任總統'],
['obote','uga','Milton Obote|奧博特','1925–2005','Twice president of Uganda|兩度出任烏干達總統'],
['amin','uga','Idi Amin|阿敏','c. 1925–2003','Dictator of Uganda, 1971–79|1971–79 年烏干達獨裁者'],
['muse','uga','Yoweri Museveni|穆塞維尼','born 1944','President of Uganda since 1986|1986 年起的烏干達總統'],
['kony','lra','Joseph Kony|科尼','born c. 1961','Leader of the Lord’s Resistance Army|聖主抵抗軍首領']]);
A.pl([
['shanga',-2.12,41.07,'Shanga|尚加'],['kilwa',-8.96,39.51,'Kilwa|基爾瓦'],['malindi',-3.22,40.12,'Malindi|馬林迪'],['mombasa',-4.05,39.67,'Mombasa|蒙巴薩'],['zanz',-6.16,39.19,'Zanzibar|尚吉巴'],['sofala',-20.15,34.73,'Sofala|索法拉'],['muscat',23.61,58.59,'Muscat|馬斯喀特'],['calicut',11.25,75.78,'Calicut|卡利刻特'],['bagamoyo',-6.44,38.9,'Bagamoyo|巴加莫約'],['tabora',-5.02,32.8,'Tabora|塔波拉'],['ujiji',-4.91,29.68,'Ujiji|烏吉吉'],['mengo',.3,32.56,'Mengo / Kampala|門戈／坎帕拉'],['namu',.35,32.65,'Namugongo|納穆貢戈'],['hoima',1.43,31.35,'Hoima|霍伊馬'],['nairobi',-1.29,36.82,'Nairobi|奈洛比'],['kisumu',-.1,34.75,'Kisumu|基蘇木'],['mahenge',-8.68,36.72,'Mahenge|馬亨格'],['ngara',-8.6,38.8,'Ngarambe (Matumbi hills)|恩加蘭貝（馬通比山區）'],['iringa',-7.77,35.7,'Iringa (Hehe)|伊林加（赫赫族）'],['tanga',-5.07,39.1,'Tanga|坦加','battle'],['abercorn',-8.84,31.37,'Abercorn (Mbala)|阿伯康（姆巴拉）'],['nyeri',-.42,36.95,'Nyeri|涅里'],['hola',-1.5,40.03,'Hola|霍拉'],['dar',-6.82,39.28,'Dar es Salaam|三蘭港'],['arusha',-3.37,36.68,'Arusha|阿魯沙'],['entebbe',.04,32.44,'Entebbe|恩德培'],['kagera',-1.15,31.3,'Kagera|卡蓋拉'],['gulu',2.77,32.3,'Gulu|古盧'],['luwero',.85,32.49,'Luwero|盧韋羅'],['eldoret',.52,35.27,'Eldoret|埃爾多雷特']]);
A.rg([
['kco','loc','Kenya coast|肯亞海岸',[-3.2,39.3],'KEN:Coast'],
['kce','loc','Kenya highlands|肯亞高地',[-.6,36.6],'KEN:Central;Nairobi',{p:'KEN:Rift Valley',clip:[34,-3,38,1.4]}],
['kwe','loc','Western Kenya|肯亞西部',[-.2,34.5],'KEN:Nyanza;Western'],
['kno','loc','Northern Kenya|肯亞北部',[2.6,38.2],'KEN:Rift Valley;Eastern;North Eastern'],
['zan','loc','Zanzibar and Pemba|尚吉巴與奔巴',[-5.9,39.4],'TZA:Mjini Magharibi;Unguja North;Unguja South;North Pemba;South Pemba'],
['tco','loc','Tanzania coast|坦尚尼亞海岸',[-8.4,38.8],'TZA:Tanga;Pwani;Dar es Salaam;Lindi;Mtwara'],
['tin','loc','Tanzania interior|坦尚尼亞內陸',[-6.2,34],'TZA:Arusha;Dodoma;Geita;Iringa;Kagera;Katavi;Kigoma;Kilimanjaro;Manyara;Mara;Mbeya;Morogoro;Mwanza;Njombe;Rukwa;Ruvuma;Shinyanga;Simiyu;Singida;Tabora'],
['ubu','loc','Buganda and the lakeshore|布干達與湖岸',[.3,32.2],{p:'UGA:*',clip:[31.3,-1.3,35.1,1.2]}],
['ubw','loc','Bunyoro and the west|布尼奧羅與西部',[.8,30.7],{p:'UGA:*',clip:[29,-1.6,32.2,2.2]}],
['uno','loc','Northern Uganda|烏干達北部',[2.8,32.9],'UGA:*']]);
const UG='ubu ubw uno',KE='kco kce kwe kno',TA='tco tin';
e('shanga','swa',{y:900,approx:1},'shanga','swa','','Swahili coast|斯瓦希里海岸;Shanga, Pate Island|尚加遺址;Swahili people|斯瓦希里人','The people of the coast|海岸之人',
'Farmers and fishers speaking Bantu languages build towns on the shore from the first millennium. The winds blow ships from Arabia and India half the year and back the other half, so sailors must wait, trade and marry. At Shanga a small mosque of about 800 is the oldest known in eastern Africa. Swahili comes from the Arabic for “coasts”.',
'第一個千年裡，說班圖語的農漁民在岸邊建鎮。季風半年把阿拉伯與印度的船吹來，半年吹回去，水手得等風，於是做生意、娶妻生子。尚加約 800 年的小清真寺，是東非已知最早的一座。「斯瓦希里」一詞即源自阿拉伯語的「海岸」。',
{set:'swa:kco zan tco'});
e('kilwa','swa',{y:1331},'kilwa','swa','batt','Kilwa Sultanate|基爾瓦蘇丹國;Kilwa Kisiwani|基爾瓦基西瓦尼;Ibn Battuta|伊本‧巴圖塔','Kilwa, the gold port|黃金之港基爾瓦',
'Kilwa controls the gold that comes from the Zimbabwe plateau through Sofala. Its sultan has a coral-stone palace with an eight-sided pool, mints copper coins, and eats from Chinese bowls. A few of those coins have been found in northern Australia, and nobody knows how they got there.',
'基爾瓦掌握經索法拉運出的辛巴威高原黃金。蘇丹住在有八角形水池的珊瑚石宮殿，自鑄銅幣，用中國瓷碗吃飯。幾枚這種銅幣在澳洲北部出土，沒有人知道是怎麼過去的。',
{r:[r('swa','Gold ships|運金船','sofala','kilwa','mombasa')],works:[w('The Rihla|《伊本‧巴圖塔遊記》','Ibn Battuta|伊本‧巴圖塔','He called Kilwa one of the most beautiful and well-built towns in the world.','他說基爾瓦是世上最美麗、建造最精良的城市之一。','Kilwa Kisiwani')]});
e('zhenghe','swa',{y:1418,approx:1},'malindi','swa','zheng','Zheng He|鄭和;Ming treasure voyages|鄭和下西洋','A giraffe for the Ming emperor|獻給明朝皇帝的長頸鹿',
'In 1414 and 1415 giraffes arrive at the court in Nanjing, one of them from Malindi. Officials say it is the qilin, a beast that appears only under a sage ruler. On its fifth voyage, in 1417 to 1419, Zheng He’s great fleet carries the African envoys home. A few years later China stops sending such fleets.',
'1414、1415 年，長頸鹿先後送到南京宮廷，其中一頭來自馬林迪。大臣說這是只在聖君在位時現身的「麒麟」。1417 至 1419 年第五次下西洋，鄭和船隊送非洲使者返國。幾年後，中國便不再派出這樣的船隊。',
{r:[r('swa','Zheng He’s fleet|鄭和船隊',[6,59],'malindi')],works:[w('Mingshi, “Foreign Countries” 7|《明史‧外國傳七》','Zhang Tingyu and others|張廷玉等','The official history lists Malindi (麻林) as sending a qilin in the 13th year of Yongle, met by the emperor himself at the gate.','正史記載麻林於永樂十三年遣使貢麒麟，成祖親御奉天門受禮。','History of Ming, chapter 326|明史卷三百二十六|https://zh.wikisource.org/wiki/明史/卷326')]});
e('gama','port',[1498,4,14],'malindi','pt swa','gama','Vasco da Gama|達伽馬;Malindi|馬林迪;Mombasa|蒙巴薩','Da Gama finds a pilot|達伽馬找到領航員',
'Three battered ships round the Cape. Mombasa tries to cut their cables at night; its rival Malindi gives them a pilot who takes them to India in under a month. Seven years later the Portuguese come back with cannon.',
'三艘傷痕累累的船繞過好望角而來。蒙巴薩趁夜想割斷船纜，它的對手馬林迪則提供領航員，不到一個月就把他們帶到印度。七年後，葡萄牙人帶著大砲回來。',
{r:[r('pt','gama',[-24,37],'mombasa','malindi',[2,50])],works:[w('Os Lusíadas (1572)|《盧濟塔尼亞人之歌》（1572）','Luís de Camões|賈梅士','In Portugal’s national epic, da Gama tells the history of his people to the friendly king of Malindi.','在葡萄牙的民族史詩裡，達伽馬向友善的馬林迪國王講述自己民族的歷史。','Os Lusíadas|盧濟塔尼亞人之歌')]});
e('almeida','port',{y:1505},'kilwa','pt swa','','Francisco de Almeida|阿爾梅達;Kilwa Sultanate;Battle of Mombasa (1505)|1505 年蒙巴薩之戰','The sack of Kilwa and Mombasa|洗劫基爾瓦與蒙巴薩',
'Almeida’s fleet storms Kilwa and burns Mombasa because they will not become vassals. The gold trade is broken and Kilwa never recovers. Portugal does not settle the coast; it sells passes to passing ships, and in 1593 begins Fort Jesus at Mombasa.',
'阿爾梅達的艦隊因兩城不肯臣服，強攻基爾瓦、焚毀蒙巴薩。黃金貿易中斷，基爾瓦從此一蹶不振。葡萄牙並未殖民海岸，只向過往船隻賣通行證，1593 年才開始在蒙巴薩興建耶穌堡。',
{r:[r('pt','Almeida|阿爾梅達','sofala','kilwa','mombasa')],set:'pt:kco zan tco'});
e('fortjesus','port',{y:1698,m:12},'mombasa','oman pt','','Siege of Mombasa (1696–1698)|蒙巴薩圍城戰;Fort Jesus|耶穌堡','Oman takes Fort Jesus|阿曼攻下耶穌堡',
'The Omanis have thrown the Portuguese out of Muscat and follow them south, invited by Swahili towns. The garrison of Fort Jesus holds out for almost three years while plague and hunger empty it. By the end fewer than twenty defenders are alive. Portugal keeps only Mozambique.',
'阿曼人把葡萄牙人趕出馬斯喀特後，應斯瓦希里城鎮之邀一路南追。耶穌堡守軍撐了將近三年，瘟疫與飢餓使堡內十室九空，最後活著的守軍不到二十人。葡萄牙只剩莫三比克。',
{r:[r('oman','Omani fleet|阿曼艦隊','muscat',[8,53],'mombasa')],set:'oman:kco zan tco'});
e('zanzibar','oman',{y:1840},'zanz','oman','said tippu','Said bin Sultan|賽義德‧本‧蘇爾坦;Sultanate of Zanzibar|尚吉巴蘇丹國;Tippu Tip|蒂普‧提卜;Indian Ocean slave trade|印度洋奴隸貿易','A sultan moves to the cloves|蘇丹為丁香遷都',
'Seyyid Said likes Zanzibar better than Muscat and moves his court there about 1840. Enslaved people plant cloves until the island grows most of the world’s supply. Caravans go inland to the great lakes and beyond for ivory and for slaves; tens of thousands a year pass through. “When you play the flute at Zanzibar,” the saying goes, “all Africa as far as the lakes dances.”',
'賽義德蘇丹喜愛尚吉巴勝過馬斯喀特，約 1840 年把宮廷遷來。島上奴隸種植丁香，供應世界大半用量。商隊深入內陸直抵大湖以西，取得象牙與奴隸，每年數以萬計的人經此轉賣。俗話說：「尚吉巴一吹笛，直到大湖的非洲都跟著起舞。」',
{r:[r('oman','said','muscat',[8,53],'zanz'),r('oman','tippu','bagamoyo','tabora','ujiji',[-4,26.5])]});
e('stanley','oman',[1871,11,10],'ujiji','loc','','Henry Morton Stanley|史坦利;David Livingstone|李文斯頓;Ujiji|烏吉吉','“Dr Livingstone, I presume?”|「李文斯頓博士，我想就是您吧？」',
'A New York newspaper sends Stanley to find the missionary David Livingstone, unheard of for years. Livingstone’s reports of massacres by slave traders shake Britain. In 1873 its navy forces the sultan to close the slave market of Zanzibar; a cathedral is built on the spot. After missionaries come merchants, and then flags.',
'紐約一家報紙派史坦利去找多年音訊全無的傳教士李文斯頓。李文斯頓筆下奴隸販子的屠殺震撼英國，1873 年英國海軍逼蘇丹關閉尚吉巴奴隸市場，並在原址建起教堂。傳教士之後來的是商人，再來是國旗。',
{r:[r('uk','Stanley|史坦利','bagamoyo','tabora','ujiji')]});
e('buganda','oman',{y:1875,m:4},'mengo','bug bun','mutesa kaba','Buganda|布干達;Mutesa I of Buganda|穆特薩一世;Bunyoro|布尼奧羅;Uganda Martyrs|烏干達殉道者','The king who invited everybody|誰都邀請的國王',
'North of Lake Victoria Stanley finds a kingdom with roads, a parliament of chiefs and a fleet of war canoes. King Mutesa, worried about Egypt from the north, asks for teachers of every faith and plays Muslims, Protestants and Catholics against each other. His son Mwanga fears the converts and has many burned at Namugongo in 1886. The faiths then fight a civil war.',
'史坦利在維多利亞湖北岸發現一個有道路、酋長議會與獨木舟艦隊的王國。國王穆特薩擔心北方的埃及，各種信仰的教師都歡迎，讓穆斯林、新教徒與天主教徒互相牽制。其子姆旺加害怕改宗者，1886 年在納穆貢戈燒死許多人。各教派隨後爆發內戰。',
{set:'bug:ubu;bun:ubw'});
e('split','sett',{y:1890,m:7},'zanz','ger uk oman','peters','Heligoland–Zanzibar Treaty|黑爾戈蘭尚吉巴條約;German East Africa|德屬東非;Carl Peters|卡爾‧彼得斯;Abushiri revolt|阿布希里起義','Zanzibar for an island in the North Sea|用北海小島換尚吉巴',
'Carl Peters, a 28-year-old doctor of philosophy, crosses the coast in disguise in 1884 and gets chiefs to put marks on papers in German. Bismarck lends him gunboats. Britain and Germany draw a line round Kilimanjaro to the lake. In 1890 Germany gives up its claims to Zanzibar and Uganda in exchange for Heligoland.',
'二十八歲的哲學博士彼得斯，1884 年喬裝渡海上岸，讓酋長們在德文文件上畫押，俾斯麥則借他砲艇。英、德畫了一條繞過吉力馬札羅山直到大湖的線。1890 年，德國放棄尚吉巴與烏干達，換取北海的黑爾戈蘭島。',
{set:'ger:tco tin;uk:zan kco'});
A.S.note('split','On paper the interior is now divided; in fact the Hehe under Mkwawa destroy a German column in 1891 and hold out until 1898.','內陸在紙上已瓜分完畢；實際上赫赫族的姆克瓦瓦 1891 年殲滅一支德軍縱隊，抵抗到 1898 年。');
e('uganda','sett',{y:1894,y2:1899},'mengo','uk bug bun','kaba','Uganda Protectorate|烏干達保護國;Kabalega|卡巴雷加','Uganda becomes British|烏干達歸英國',
'Captain Lugard has given his one machine gun to the Protestant side and won the civil war for it. London, after hesitating, takes over from a bankrupt company in 1894. With Ganda allies the British hunt King Kabalega of Bunyoro for five years. Buganda is rewarded with his land and keeps its king; the grudge outlives the empire.',
'盧吉上尉用手上唯一堪用的機槍支持新教派，助其打贏內戰。倫敦幾經猶豫，1894 年從破產的公司手中接管。英軍與干達人聯手，追捕布尼奧羅國王卡巴雷加五年。布干達分到他的土地，還保留自己的國王，這筆怨恨比帝國還長命。',
{r:[r('uk','British and Ganda army|英軍與干達軍','mengo','hoima')],set:'uk:'+UG});
e('railway','sett',{y:1901,m:12,d:20},'nairobi','uk','','Uganda Railway|烏干達鐵路;Tsavo Man-Eaters|察沃食人獅;White people in Kenya|肯亞白人;East Africa Protectorate|東非保護國','The Lunatic Express|瘋子快車',
'To reach Uganda, Britain lays 930 kilometres of track with some 32,000 workers from India. Two lions at Tsavo eat dozens of them. Nairobi begins as a railway camp in a swamp. To make the line pay, the government gives the cool highlands to white farmers. The Maasai are moved twice; the Kikuyu find themselves squatters on their own land.',
'為了通往烏干達，英國用三萬二千名左右的印度工人，鋪設九百三十公里鐵路。察沃的兩頭獅子吃掉其中數十人。奈洛比原是沼澤裡的鐵路營地。為了讓鐵路回本，政府把涼爽的高地分給白人農場主，馬賽人兩度被遷走，基庫尤人成了自己土地上的寄居者。',
{r:[r('uk','Uganda Railway|烏干達鐵路','mombasa','nairobi','kisumu')],set:'uk:kce kwe kno',works:[w('Out of Africa (1937)|《遠離非洲》（1937）','Karen Blixen|凱倫‧白烈森','“I had a farm in Africa, at the foot of the Ngong Hills.” A love letter to the highlands by a Danish settler, and to Kenyan readers also a portrait of whose land it was thought to be.','「我在非洲有一座農場，在恩貢山腳下。」丹麥移民寫給高地的情書；在肯亞讀者眼中，也道出當時的人認為這片地屬於誰。','Out of Africa|遠離非洲')]});
e('maji','sett',{y:1905,m:7,y2:1907},'ngara','loc ger','kinj','Maji Maji Rebellion|馬及馬及起義;Kinjikitile Ngwale|金吉基蒂勒','Maji Maji: water against bullets|馬及馬及：聖水擋子彈',
'The Germans force villages to grow cotton. A prophet at Ngarambe gives out water, maji, said to turn bullets into water, and some twenty peoples who have never acted together rise. At Mahenge thousands run at machine guns. The Germans then burn the harvest. Between 75,000 and 300,000 die, nearly all of hunger. The rising was later remembered as the first act of a nation.',
'德國人強迫村莊種棉花。恩加蘭貝的先知分發「馬及」，也就是水，說能把子彈化為水，從未合作過的約二十個民族同時起事。在馬亨格，數千人衝向機槍。德軍隨後燒毀收成，七萬五千到三十萬人死亡，幾乎都是餓死。後人把這場起義視為民族的開端。',
{r:[r('loc','Maji Maji fighters|馬及馬及戰士','ngara','mahenge'),r('ger','German columns|德軍縱隊','dar','mahenge')]});
e('lettow','sett',[1918,11,25],'abercorn','ger uk','lettow','East African campaign (World War I)|東非戰役;Paul von Lettow-Vorbeck|萊托福爾貝克;Battle of Tanga|坦加戰役;Tanganyika Territory|坦干伊加','The last German army to surrender|最後投降的德軍',
'Lettow-Vorbeck beats a landing at Tanga in 1914 with help from angry bees, then leads his African askari on a four-year retreat through three colonies. He surrenders in Northern Rhodesia two weeks after the armistice in Europe. His fame hides the cost: about 100,000 carriers on the British side alone died, and famine followed both armies. Britain takes the colony and calls it Tanganyika.',
'萊托福爾貝克 1914 年在坦加擊退登陸英軍，連激怒的蜂群都來助陣，之後帶著非洲士兵在三個殖民地間且戰且走四年。歐洲停戰兩週後，他才在北羅德西亞投降。盛名掩蓋了代價：單是英方就死了約十萬名挑夫，兩軍所過之處饑荒隨行。英國接收殖民地，改名坦干伊加。',
{r:[r('ger','lettow','tanga','mahenge',[-13,38.5],'abercorn'),r('uk','British landing|英軍登陸',[-4.8,40.8],'tanga')],set:'uk:tco tin'});
e('maumau','free',[1952,10,20],'nyeri','ken uk','kenya kimathi','Mau Mau rebellion|茅茅起義;Dedan Kimathi|德丹‧基馬蒂;Lari massacre|拉里屠殺;Hola massacre|霍拉屠殺','Mau Mau|茅茅起義',
'Landless Kikuyu swear oaths in the forest to win back the highlands. Britain declares an emergency and jails Jomo Kenyatta, who did not lead them. The fighters kill 32 settlers and about 1,800 African civilians. The British hang more than 1,000 people and hold 80,000 or many more in camps where torture is routine. In 2013 Britain expresses regret and pays 5,228 survivors.',
'失去土地的基庫尤人在森林裡立誓奪回高地。英國宣布緊急狀態，囚禁其實並未領導他們的肯亞塔。起義者殺死三十二名移民與約一千八百名非洲平民。英方絞死一千多人，把八萬人以上關進營地，刑求成了常態。2013 年英國表示遺憾，賠償五千二百二十八名倖存者。',
{set:'ken:kce',works:[w('A Grain of Wheat (1967)|《一粒麥子》（1967）','Ngũgĩ wa Thiong’o|恩古吉‧瓦‧提昂戈','On the eve of independence a village prepares to honour its hero, who knows that he was the traitor.','獨立前夕，村民準備表揚一位英雄，只有他自己知道他就是叛徒。','A Grain of Wheat|一粒麥子')]});
A.S.note('maumau','The highlands are coloured for the rising, though Britain never lost the towns.','高地以起義者顏色標示，但英國從未失去城鎮。');
e('indep','free',[1961,12,9],'dar','tan uga ken uk','nyer obote kenya','Julius Nyerere|尼雷爾;Tanganyika (1961–1964)|坦干伊加;Uganda|烏干達;Kenya|肯亞','Three flags in two years|兩年三面國旗',
'Tanganyika, led by the schoolteacher Julius Nyerere, goes first and without a shot. Uganda follows on 9 October 1962 with the king of Buganda as president and a northerner, Milton Obote, as prime minister. Kenya comes last on 12 December 1963, under Kenyatta, who tells the settlers to stay and buys back land for his friends. Asked to wait and unite, the three go separately.',
'坦干伊加由教師出身的尼雷爾領導，一槍未發率先獨立。烏干達 1962 年 10 月 9 日跟進，布干達國王當總統，北方人奧博特當總理。肯亞最晚，1963 年 12 月 12 日在肯亞塔領導下獨立，他請白人留下，買回的土地卻多落入親友之手。三國本可等待合併，最後各走各的。',
{set:'tan:tco tin;uga:'+UG+';ken:'+KE});
e('zrev','free',[1964,1,12],'zanz','tan oman','nyer','Zanzibar Revolution|尚吉巴革命;Tanzania|坦尚尼亞;Ujamaa|烏賈馬','Revolution on the clove island|丁香島上的革命',
'A month after independence, a few hundred men led by a Ugandan bricklayer overthrow the Arab sultan. Thousands of Arabs and Indians are killed. Nyerere, afraid of a Cuba next door, unites the island with the mainland in April: Tanzania. His village socialism, Ujamaa, moves millions into new villages; the economy fails, but almost everyone learns to read, and in Swahili.',
'獨立一個月後，數百人在一名烏干達籍泥水匠率領下推翻阿拉伯蘇丹，數千名阿拉伯人與印度人被殺。尼雷爾怕隔壁出現另一個古巴，4 月把島嶼與大陸合併為坦尚尼亞。他的鄉村社會主義「烏賈馬」把數百萬人遷入新村，經濟失敗了，但幾乎人人識字，用的是斯瓦希里語。',
{set:'tan:zan'});
e('amin','amin',[1971,1,25],'mengo','uga','amin obote','Idi Amin|阿敏;1971 Ugandan coup d’état|1971 年烏干達政變;Expulsion of Asians from Uganda|驅逐烏干達亞裔','Idi Amin|阿敏',
'Obote has sent his army commander to storm the palace of Buganda in 1966. Now the same man, Idi Amin, throws Obote out, and crowds dance. He murders whole regiments, judges and an archbishop. In 1972 he gives Uganda’s 80,000 or so Asians 90 days to leave with one suitcase; the shops go to soldiers and the shelves are soon empty. The dead are put at 80,000 to 500,000.',
'1966 年奧博特派陸軍司令攻打布干達王宮；如今這位司令阿敏推翻奧博特，群眾起舞慶祝。他殺害整團士兵、法官與一位大主教。1972 年，他限令約八萬名亞裔九十天內帶一只皮箱離境，商店分給軍人，貨架很快就空了。死亡估計從八萬到五十萬人。',
{works:[w('The Last King of Scotland (1998)|《最後的蘇格蘭王》（1998）','Giles Foden|吉爾斯‧佛登','A novel about an invented Scottish doctor charmed by Amin. The film won Forest Whitaker an Oscar.','小說虛構一位被阿敏迷惑的蘇格蘭醫生。改編電影讓佛瑞斯特‧惠特克獲得奧斯卡獎。','The Last King of Scotland|最後的蘇格蘭王')]});
e('entebbe','amin',[1976,7,4],'entebbe','uga','amin','Entebbe raid|恩德培突襲','Ninety minutes at Entebbe|恩德培的九十分鐘',
'A French airliner hijacked by Palestinians and Germans lands in Uganda, where Amin welcomes the hijackers. Israeli commandos fly 4,000 kilometres by night with a black Mercedes to look like Amin’s car, and free 102 hostages. Three hostages and their commander Yonatan Netanyahu, brother of a later prime minister, die. An old woman left in hospital, Dora Bloch, is murdered on Amin’s orders.',
'一架法國客機遭巴勒斯坦人與德國人劫持，降落在烏干達，阿敏歡迎劫機者。以色列突擊隊夜航四千公里，還帶了一輛黑色賓士冒充阿敏座車，救出一百零二名人質。三名人質與指揮官約納坦‧納坦雅胡（日後總理的哥哥）喪生。留在醫院的老婦朵拉‧布洛赫，隨後依阿敏命令遭殺害。',
{r:[r('uk','Israeli commandos|以色列突擊隊',[12,43.5],[3,38],'entebbe')]});
e('tzug','amin',[1979,4,11],'mengo','tan uga','nyer amin','Uganda–Tanzania War|烏干達坦尚尼亞戰爭;Fall of Kampala|坎帕拉陷落','Tanzania marches to Kampala|坦尚尼亞打進坎帕拉',
'To busy a mutinous army, Amin invades the Kagera corner of Tanzania in October 1978. Nyerere calls up buses and farmers, drives him out and keeps going. Libyan troops sent by Gaddafi cannot save the capital. It is the first time an independent African state overthrows another’s ruler. Amin dies in Saudi Arabia in 2003, never tried.',
'為了讓譁變的軍隊有事做，阿敏 1978 年 10 月入侵坦尚尼亞的卡蓋拉。尼雷爾徵用公車、動員農民，把他趕出去之後繼續前進，格達費派來的利比亞軍也救不了首都。這是獨立後的非洲國家首次推翻另一國的統治者。阿敏 2003 年死於沙烏地阿拉伯，從未受審。',
{r:[r('uga','Ugandan invasion|烏干達軍入侵','entebbe','kagera'),r('tan','Tanzanian army|坦尚尼亞軍','tabora','kagera','mengo')]});
e('museveni','amin',[1986,1,26],'mengo','uga','muse obote','Ugandan Bush War|烏干達叢林戰爭;Yoweri Museveni|穆塞維尼;Milton Obote|奧博特','Museveni comes out of the bush|穆塞維尼走出叢林',
'Obote returns through a doubtful election and his army kills on a scale like Amin’s in the Luwero triangle. A guerrilla force that began with 27 guns, including many Rwandan refugees, takes Kampala. Museveni says Africa’s problem is leaders who stay too long. He is still president forty years later.',
'奧博特靠可疑的選舉重返大位，軍隊在盧韋羅三角地帶殺人之多不亞於阿敏。一支從二十七支槍起家的游擊隊攻下坎帕拉，隊中有不少盧安達難民。穆塞維尼說，非洲的問題就是領袖賴著不走。四十年後，他仍是總統。',
{r:[r('uga','muse','luwero','mengo')]});
e('lra','now',{y:1987,y2:2006},'gulu','lra uga','kony muse','Lord’s Resistance Army|聖主抵抗軍;Joseph Kony|科尼;Lord’s Resistance Army insurgency|聖主抵抗軍叛亂','Kony’s stolen children|科尼偷走的孩子',
'In the defeated north, Joseph Kony says spirits tell him to rule by the Ten Commandments. His Lord’s Resistance Army lives by kidnapping: tens of thousands of children are made to kill, some their own parents. The army herds nearly two million Acholi into camps. Every evening thousands of children walk to town to sleep safely. Kony leaves Uganda in 2006 and has never been caught.',
'戰敗的北方，科尼自稱神靈要他以十誡治國。他的「聖主抵抗軍」靠綁架維生，數萬名兒童被迫殺人，有些殺的是自己的父母。政府軍則把近兩百萬阿喬利人趕進營地。每天傍晚，數千名孩童步行進城，只求睡個安穩覺。2006 年科尼離開烏干達，至今未落網。',
{set:'lra:uno'});
e('pev','now',{y:2008,m:1},'eldoret','ken','','2007–2008 Kenyan crisis|2007–2008 年肯亞危機;1998 United States embassy bombings|1998 年美國大使館爆炸案;International Criminal Court investigation in Kenya|國際刑事法院肯亞調查','A stolen election in Kenya|肯亞一場被偷走的選舉',
'Bombs by al-Qaeda killed more than 200 people in Nairobi and Dar es Salaam in 1998. Ten years later Kenyans turn on each other. A president is sworn in at dusk after a doubtful count, and old quarrels over highland farms break out. A church full of Kikuyu is burned near Eldoret; about 1,200 die. Kofi Annan brokers a deal, and a new constitution follows in 2010.',
'1998 年，蓋達組織在奈洛比與三蘭港的爆炸案造成兩百多人死亡。十年後，肯亞人自相殘殺。計票疑雲未散，總統就在黃昏匆匆宣誓，高地農場的舊怨隨之爆發。埃爾多雷特附近一座擠滿基庫尤人的教堂被燒，全國約一千二百人喪生。安南促成和解，2010 年頒布新憲法。',
{set:'uga:uno'});
A.S.note('pev','In Uganda the north has been quiet since Kony left in 2006.','烏干達北部則自 2006 年科尼離開後恢復平靜。');
e('genz','now',{y:2024,m:6,d:25},'nairobi','ken','','Kenya Finance Bill protests|肯亞財政法案抗議;2025 Tanzanian election protests|2025 年坦尚尼亞選舉抗議;2026 Ugandan general election|2026 年烏干達大選','The young take to the streets|年輕人走上街頭',
'Kenyans under thirty, organised on their phones and without leaders or tribes, storm parliament over a tax bill. Police shoot dozens; President Ruto withdraws the bill. In October 2025 Tanzania, long the calm one, bars its opposition from the election and shoots protesters in numbers still unknown. In January 2026 Uganda gives Museveni, 81, a seventh term.',
'三十歲以下的肯亞人靠手機串連，不分族群、沒有領袖，因一項稅法衝進國會。警察射殺數十人，總統魯托撤回法案。2025 年 10 月，一向平靜的坦尚尼亞禁止反對黨參選，並向示威者開槍，死亡人數至今不明。2026 年 1 月，八十一歲的穆塞維尼在烏干達贏得第七任。');
A.S.events.sort((a,b)=>a.date.y-b.date.y||(a.date.m||0)-(b.date.m||0)||(a.date.d||0)-(b.date.d||0));
A.write('swahili',{title:'East African Coast to Modern Atlas|東非：海岸城邦到今日',short:'Kenya, Tanzania, Uganda|東非海岸與內陸',sub:'Kenya, Tanzania and Uganda (c. 900–2026): monsoon ports, cloves and slaves, settlers, Mau Mau and Idi Amin|肯亞、坦尚尼亞與烏干達（約 900–2026）：季風港口、丁香與奴隸、白人農場、茅茅起義與阿敏',accent:'#3f8f8a',focus:[13,17],bbox:[-26,26,24,62],
views:[['all','All East Africa|全圖',[-12.5,5.5,28,43]],['coast','Swahili coast|斯瓦希里海岸',[-11,-.5,37,42.5]],['lake','Uganda and Lake Victoria|烏干達與維多利亞湖',[-3.5,4.5,29,36]]],
labels:[[-7,42,'Indian Ocean|印度洋','sea'],[-1,33,'Lake Victoria|維多利亞湖','sea'],[7.5,38.5,'Ethiopia|衣索比亞'],[-3,27,'Congo|剛果'],[-13.5,38,'Mozambique|莫三比克']],
phases:[['swa','#3f8f8a','City-states|城邦','c. 900–1418'],['port','#4f8f4a','Portugal and Oman|葡萄牙與阿曼','1498–1698'],['oman','#b0563c','Zanzibar|尚吉巴','1840–1875'],['sett','#7c6f9c','Germans, British, settlers|德國、英國與移民','1890–1918'],['free','#a8322d','Independence|獨立','1952–1964'],['amin','#d4783a','Uganda’s nightmare|烏干達的惡夢','1971–1986'],['now','#1f8a5a','Since then|此後','1987–2024']],
intro:['For most of its history the coast looked out to sea, to Arabia, Persia and India, and knew little of the great lakes behind it. Ivory and slaves tied the two together in the 19th century, and a railway finished the job.|歷史上大多時候，海岸面向大海，往來的是阿拉伯、波斯與印度，對背後的大湖所知不多。十九世紀的象牙與奴隸把兩者連在一起，鐵路則完成了最後一步。','The colours before 1890 show the coast; inland, dozens of peoples lived under their own chiefs, councils and kings.|1890 年以前主要標示海岸；內陸數十個民族各有酋長、長老會與國王。'],
caveats:['The Swahili cities and the Omani sultans held ports and islands. The coastal strip is drawn wider than it really was.|斯瓦希里城邦與阿曼蘇丹只掌握港口與島嶼，圖上的海岸帶比實際寬。','Numbers of dead under Amin and Obote, and in the Mau Mau war, are disputed.|阿敏與奧博特時期、茅茅起義的死亡人數都有爭議。'],
power:['Why did three neighbours turn out so differently?|三個鄰國為何命運不同？','Tanzania had over a hundred small peoples and one shared language, so no group could own the state. Kenya had white farms to divide, and the question of who got them never went away. Uganda had one kingdom raised above the rest by the British.|坦尚尼亞有一百多個小民族和一種共同語言，沒有哪一族能獨占國家。肯亞有白人農場可分，誰分到的問題始終未解。烏干達則有一個被英國抬高、凌駕各族的王國。','In all three, the leaders who won freedom found it hard to leave.|三國相同的是，爭來自由的領袖都很難下臺。']});
