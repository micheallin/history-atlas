const A=require('./af.js')();const {e,w,r,u,flag}=A;
A.fac([
['dey','#b0563c','德','Hussein Dey (Regency of Algiers)|侯賽因德伊（阿爾及爾攝政國）','Algiers|阿爾及爾'],
['abd','#2f7d4f','卡','Emir Abdelkader|埃米爾阿卜杜卡迪爾','Abdelkader|阿卜杜卡迪爾'],
['fr','#3b5a9a',flag('v','#0055a4 #ffffff #ef4135'),'Bugeaud to de Gaulle (France)|比若到戴高樂（法國）','France|法國'],
['mor','#a8322d',flag('h','#c1272d','<path d="M50 32L58 60L34 43H66L42 60Z" fill="none" stroke="#006233" stroke-width="4"/>'),'The Alaouite sultans and kings (Morocco)|阿拉維王朝歷代君主（摩洛哥）','Morocco|摩洛哥'],
['tun','#c25a7c','突','The beys, then Bourguiba (Tunisia)|歷代貝伊與布爾吉巴（突尼西亞）','Tunisia|突尼西亞'],
['ott','#9a6a3a','鄂','Ottoman governors (Libya)|鄂圖曼總督（利比亞）','Ottomans|鄂圖曼'],
['tri','#8f8a3a','部','Desert tribes and oases|沙漠部族與綠洲','Desert peoples|沙漠部族'],
['sen','#4f8f8a','賽','Omar al-Mukhtar (the Senussi)|奧馬爾‧穆赫塔（賽努西教團）','Senussi|賽努西'],
['it','#5f9e3f',flag('v','#009246 #ffffff #ce2b37'),'Giolitti to Mussolini (Italy)|喬利蒂到墨索里尼（義大利）','Italy|義大利'],
['rif','#c9782b','里','Abd el-Krim (Republic of the Rif)|阿卜杜‧克里姆（里夫共和國）','Rif Republic|里夫共和國'],
['sp','#c9a23a',flag('h','#aa151b #f1bf00 #f1bf00 #aa151b'),'Primo de Rivera to Franco (Spain)|普里莫‧德里維拉到佛朗哥（西班牙）','Spain|西班牙'],
['ax','#5a5a5a','軸','Rommel (Axis armies)|隆美爾（軸心國軍）','Axis|軸心國'],
['uk','#7c6f9c','英','Montgomery (Britain and the Allies)|蒙哥馬利（英國與同盟國）','Allies|同盟國'],
['alg','#1f8a5a',flag('v','#006233 #ffffff','<circle cx="50" cy="50" r="14" fill="none" stroke="#d21034" stroke-width="6"/>'),'The FLN, Boumediene to Tebboune (Algeria)|民族解放陣線，布邁丁到塔布恩（阿爾及利亞）','Algeria|阿爾及利亞'],
['gia','#4a4a4a','武','Armed Islamist groups|伊斯蘭武裝團體','Islamist rebels|伊斯蘭武裝'],
['lib','#d4783a','利','King Idris, then Gaddafi (Libya)|伊德里斯國王與格達費（利比亞）','Libya|利比亞'],
['gnu','#3f8fae','西','Sarraj and Dbeibah (Tripoli government)|薩拉傑與德拜巴（的黎波里政府）','Tripoli|的黎波里政府'],
['haf','#8a4f2a','東','Khalifa Haftar (eastern Libya)|哈夫塔（利比亞東部）','Haftar|哈夫塔'],
['is','#2a2a2a','伊','Islamic State in Libya|利比亞伊斯蘭國','Islamic State|伊斯蘭國'],
['pol','#6b8fae','撒','Brahim Ghali and the Polisario (Western Sahara)|卜拉欣‧加利與波利薩里奧陣線（西撒哈拉）','Polisario|波利薩里奧']]);
A.per([
['husdey','dey','Hussein Dey|侯賽因德伊','1765–1838','Last ruler of Ottoman Algiers|鄂圖曼阿爾及爾末代統治者'],
['abdel','abd','Abdelkader|阿卜杜卡迪爾','1808–1883','Scholar who led resistance to France|領導抗法的學者'],
['bugeaud','fr','Thomas Robert Bugeaud|比若','1784–1849','Governor-general, author of scorched earth|推行焦土政策的總督'],
['mukh','sen','Omar al-Mukhtar|奧馬爾‧穆赫塔','1858–1931','Teacher who fought Italy for twenty years|抗義二十年的教師'],
['graz','it','Rodolfo Graziani|格拉齊亞尼','1882–1955','Italian general in Libya and Ethiopia|轉戰利比亞與衣索比亞的義大利將軍'],
['krim','rif','Abd el-Krim|阿卜杜‧克里姆','c. 1882–1963','President of the Rif Republic|里夫共和國總統'],
['rommel','ax','Erwin Rommel|隆美爾','1891–1944','Commander of the Afrika Korps|德國非洲軍統帥'],
['bour','tun','Habib Bourguiba|布爾吉巴','1903–2000','First president of Tunisia|突尼西亞首任總統'],
['benbella','alg','Ahmed Ben Bella|本貝拉','1916–2012','First president of Algeria|阿爾及利亞首任總統'],
['gaulle','fr','Charles de Gaulle|戴高樂','1890–1970','President who let Algeria go|放手讓阿爾及利亞獨立的法國總統'],
['idris','lib','Idris of Libya|伊德里斯','1890–1983','Only king of Libya|利比亞唯一的國王'],
['gadd','lib','Muammar Gaddafi|格達費','c. 1942–2011','Ruler of Libya 1969–2011|1969–2011 年統治利比亞'],
['hassan','mor','Hassan II|哈桑二世','1929–1999','King of Morocco, 1961–99|1961–99 年摩洛哥國王'],
['ghali','pol','Brahim Ghali|卜拉欣‧加利','born 1949','Leader of the Polisario|波利薩里奧領袖'],
['bena','tun','Zine El Abidine Ben Ali|班阿里','1936–2019','Tunisian president overthrown in 2011|2011 年被推翻的突尼西亞總統'],
['haftar','haf','Khalifa Haftar|哈夫塔','born 1943','Commander in eastern Libya|利比亞東部軍頭'],
['dbei','gnu','Abdul Hamid Dbeibah|德拜巴','born 1959','Prime minister in Tripoli since 2021|2021 年起的的黎波里政府總理'],
['bout','alg','Abdelaziz Bouteflika|布特弗利卡','1937–2021','President 1999–2019|1999–2019 年總統']]);
A.pl([
['algiers',36.75,3.06,'Algiers|阿爾及爾'],['oran',35.7,-0.63,'Oran|奧蘭'],['const',36.36,6.61,'Constantine|君士坦丁'],['mascara',35.4,0.14,'Mascara|馬斯卡拉'],['setif',36.19,5.41,'Sétif|塞提夫'],['tamsa',22.79,5.52,'Tamanrasset|塔曼拉塞特'],['tunis',36.8,10.18,'Tunis|突尼斯'],['bizerte',37.27,9.87,'Bizerte|比塞大'],['sidib',35.04,9.48,'Sidi Bouzid|西迪布濟德'],['kass',36.8,8.7,'Kroumirie|克魯米里山區'],['tripoli',32.89,13.19,'Tripoli|的黎波里'],['benghazi',32.12,20.07,'Benghazi|班加西'],['tobruk',32.08,23.96,'Tobruk|圖卜魯格'],['alamein',30.83,28.95,'El Alamein|艾拉敏','battle'],['kufra',24.18,23.31,'Kufra|庫夫拉'],['soluq',31.67,20.25,'Soluch|蘇魯克'],['sabha',27.04,14.43,'Sabha|塞卜哈'],['sirte',31.2,16.59,'Sirte|蘇爾特'],['misrata',32.38,15.09,'Misrata|米蘇拉塔'],['fes',34.03,-5,'Fez|非斯'],['rabat',34.02,-6.84,'Rabat|拉巴特'],['casa',33.57,-7.59,'Casablanca|卡薩布蘭加'],['algec',36.13,-5.45,'Algeciras|阿爾赫西拉斯'],['annual',35.12,-3.58,'Annual|安瓦勒','battle'],['ajdir',35.2,-3.9,'Ajdir|阿吉迪爾'],['melilla',35.29,-2.94,'Melilla|梅利利亞'],['laayoune',27.15,-13.2,'Laayoune (El Aaiún)|阿尤恩'],['tindouf',27.67,-8.15,'Tindouf|廷杜夫'],['tarfaya',27.94,-12.92,'Tarfaya|塔爾法亞'],['guerg',21.32,-17.05,'Guerguerat|蓋爾蓋拉特'],['evian',46.4,6.59,'Évian|埃維昂'],['toulon',43.12,5.93,'Toulon|土倫'],['derna',32.76,22.64,'Derna|德爾納'],['isly',34.7,-1.9,'Isly (Oujda)|伊斯利河（烏季達）','battle']]);
const NAL='DZA:Oran;Mostaganem;Relizane;Tlemcen;Aïn Témouchent;Sidi Bel Abbès;Mascara;Saïda;Tiaret;Tissemsilt;Naama;El Bayadh';
A.rg([
['alger','dey','Algiers|阿爾及爾地區',[36.2,3],'DZA:Algiers;Blida;Boumerdès;Tipasa;Médéa;Aïn Defla;Chlef;Bouïra;Tizi Ouzou;Djelfa;Laghouat'],
['oranr','dey','Oran|奧蘭地區',[34.4,0],NAL],
['constr','dey','Constantine|君士坦丁地區',[35.6,6.3],'DZA:Constantine;Annaba;Batna;Biskra;Bordj Bou Arréridj;Béjaïa;El Tarf;Guelma;Jijel;Khenchela;M\'Sila;Mila;Oum El Bouaghi;Skikda;Souk Ahras;Sétif;Tébessa'],
['dsah','tri','Algerian Sahara|阿爾及利亞撒哈拉',[28,2.5],'DZA:Adrar;Béchar;El Oued;Ghardaïa;Illizi;Ouargla;Tamanghasset;Tindouf'],
['tunr','tun','Tunisia|突尼西亞',[34.6,9.5],'TUN:*'],
['trip','ott','Tripolitania|的黎波里塔尼亞',[31.2,14],'LBY:Tripoli District;Jafara;Zawiya;Nuqat al Khams;Murqub;Misrata;Mizdah;Ghadames;Sirte'],
['cyr','ott','Cyrenaica|昔蘭尼加',[28.5,22],'LBY:Benghazi;Al Qubbah;Jabal al Akhdar;Marj;Butnan;Ajdabiya;Kufra'],
['fez','tri','Fezzan|費贊',[26.6,14.3],'LBY:Sabha;Murzuq;Ghat;Ash Shati;Wadi al Hayaa;Jufra'],
['rifr','mor','The Rif|里夫',[35.05,-4.6],'MAR:Tangier-Tetouan;Taza-Al Hoceïma-Taounate'],
['morn','mor','Morocco|摩洛哥',[32.5,-6.5],'MAR:Chaouia-Ouardigha;Doukkala Abda;Fès-méknas-boulmane;Gharb-Chrarda-Béni Hssen;Grand Casablanca;Marrakesh-Tensift-El Haouz;Meknès-Tafilalet;Oriental;Rabat-Salé-Zemmour-Zaër;Tadla-Azilal'],
['mors','mor','Southern Morocco|摩洛哥南部',[29.6,-8.8],'MAR:Suss-Massa-Draa;Guelmim-Es Semara'],
['wsn','tri','Western Sahara: north (Saguia el-Hamra)|西撒哈拉北部',[26.6,-12.6],'MAR:Laâyoune-Boujdour-Sakia El Hamra',{p:'SAH:*',clip:[-18,25,-8,29]}],
['wss','tri','Western Sahara: south (Río de Oro)|西撒哈拉南部',[23.6,-14.7],'MAR:Oued Ed-Dahab',{p:'SAH:*',clip:[-18,20,-8,25]}]]);
const ALL='alger oranr constr';
e('fan','conq',[1830,7,5],'algiers','fr dey','husdey','French conquest of Algeria|法國征服阿爾及利亞;Invasion of Algiers (1830)|1830 年入侵阿爾及爾;Hussein Dey|侯賽因德伊','A slap with a fly whisk|一把蠅拂引發的征服',
'France owes Algiers for grain bought in the 1790s. In 1827, arguing over the debt, the dey strikes the French consul with his fly whisk. King Charles X, unpopular at home, uses the insult three years later as a reason to send 34,000 soldiers. Algiers surrenders on 5 July; the king himself is overthrown within weeks. The army stays.',
'法國積欠阿爾及爾 1790 年代的糧款。1827 年雙方為債務爭執，德伊用蠅拂打了法國領事。三年後，在國內不得人心的查理十世以此為由，派出三萬四千大軍。7 月 5 日阿爾及爾投降，國王自己幾週後也被推翻，軍隊卻留了下來。',
{r:[r('fr','French fleet|法國艦隊',[40.5,4.5],'algiers')],set:'fr:alger'});
e('abdel','conq',{y:1837},'mascara','abd fr','abdel','Emir Abdelkader|阿卜杜卡迪爾;Treaty of Tafna|塔夫納條約;French conquest of Algeria','Abdelkader builds a state|阿卜杜卡迪爾建國',
'With Turkish rule gone, tribes in the west choose a 24-year-old scholar as their emir. Abdelkader sets up taxes, courts and a regular army, and in 1837 a French general signs over most of the interior to him. The same year the French storm Constantine in the east.',
'鄂圖曼統治瓦解後，西部各部族推舉二十四歲的學者為埃米爾。阿卜杜卡迪爾設立稅制、法庭與正規軍，1837 年一位法國將軍簽約，把內陸大半讓給他。同年，法軍攻下東部的君士坦丁。',
{r:[r('fr','French army|法軍',[36.9,7.76],'const')],set:'abd:oranr;fr:constr'});
e('bugeaud','conq',{y:1847,m:12},'oran','fr abd mor','abdel bugeaud','Emir Abdelkader;Thomas Robert Bugeaud|比若;Battle of Isly|伊斯利河戰役','Scorched earth|焦土',
'General Bugeaud burns crops, seizes herds and drives people off the plains; in 1845 officers smoke hundreds of villagers to death in caves at Dahra. Abdelkader shelters in Morocco until the French beat the sultan’s army at Isly. He surrenders in December 1847. In exile in Damascus in 1860 he saves thousands of Christians from a massacre, and France gives him a medal.',
'比若將軍燒毀莊稼、奪走牲畜、把居民趕離平原；1845 年，軍官在達赫拉山洞用煙燻死數百名村民。阿卜杜卡迪爾避入摩洛哥，直到法軍在伊斯利河擊敗蘇丹軍隊，才於 1847 年 12 月投降。1860 年他流亡大馬士革時，從屠殺中救出數千名基督徒，法國還頒給他勳章。',
{r:[r('fr','bugeaud','algiers','mascara','isly')],set:'fr:oranr',works:[w('Report on Algeria (1847)|《阿爾及利亞報告》（1847）','Alexis de Tocqueville|托克維爾','He supported the conquest, yet told parliament: “We have made Muslim society much more miserable, more disordered, more ignorant, and more barbarous than it had been before knowing us.”','他支持征服，卻向國會坦言：我們讓穆斯林社會比認識我們之前更悲慘、更混亂、更無知、更野蠻。','French conquest of Algeria')]});
e('settle','conq',{y:1871},'const','fr','','Mokrani Revolt|莫克拉尼起義;Pied-Noir|黑腳;Crémieux Decree|克雷米厄法令','A piece of France with two kinds of people|法國領土，兩種人',
'Algeria is ruled as French soil. Settlers from France, Spain and Italy vote; Muslims are subjects under a special code unless they give up Islamic personal law. In 1870 Jews are made citizens, Muslims are not. After famine and the defeat of France by Prussia, a third of Algeria rises in 1871. The punishment is the loss of the best land.',
'阿爾及利亞被當成法國本土治理。來自法國、西班牙、義大利的移民有投票權，穆斯林除非放棄伊斯蘭身分法，否則只是受特別法管束的屬民。1870 年猶太人獲得公民權，穆斯林沒有。饑荒加上法國敗給普魯士，1871 年三分之一的人口起事，事後的懲罰是沒收最好的土地。');
e('tunis','conq',[1881,5,12],'tunis','fr tun','','French conquest of Tunisia|法國征服突尼西亞;Treaty of Bardo|巴爾杜條約','Tunisia becomes a protectorate|突尼西亞成為保護國',
'Bankrupt Tunisia is wanted by both France and Italy. At Berlin in 1878 Britain and Germany hint that France may have it. A border raid by Kroumir tribesmen is the excuse; troops surround the bey’s palace and he signs. He keeps his throne and the French do the governing. Offended Italy joins Germany and Austria.',
'破產的突尼西亞，法國與義大利都想要。1878 年柏林會議上，英、德暗示法國可以拿走。克魯米爾部族越界劫掠成了藉口，法軍包圍貝伊宮殿，逼他簽字。貝伊保住王位，實權歸法國。義大利一怒之下，與德、奧結盟。',
{r:[r('fr','French army|法軍','const','kass','tunis')],set:'fr:tunr'});
e('sahara','conq',{y:1902},'tamsa','fr tri','','Battle of Tit|提特戰役;Tuareg people|圖阿雷格人;Spanish Sahara|西屬撒哈拉','Lines across the Sahara|在撒哈拉畫線',
'In 1881 Tuareg had wiped out a French survey party under Colonel Flatters. In 1902 a camel patrol beats the Tuareg of the Hoggar at Tit, and France pushes its Algeria deep into the desert. Spain has claimed the Atlantic coast opposite the Canaries since 1884, though it controls little beyond the forts.',
'1881 年，圖阿雷格人殲滅了弗拉特斯上校的法國測量隊。1902 年，一支駱駝巡邏隊在提特擊敗霍加爾的圖阿雷格人，法國把阿爾及利亞的範圍推進沙漠深處。西班牙自 1884 年起宣稱擁有加那利群島對岸的海岸，但實際只守著幾座堡壘。',
{r:[r('fr','Camel corps|駱駝騎兵',[27.2,2.5],'tamsa')],set:'fr:dsah;sp:wsn wss'});
e('libya','conq',[1911,10,5],'tripoli','it ott sen','mukh','Italo-Turkish War|義土戰爭;Italian Libya|義屬利比亞;Omar al-Mukhtar|奧馬爾‧穆赫塔','Italy takes Libya, and drops the first bombs|義大利奪利比亞，投下史上第一批炸彈',
'Italy wants a colony before nothing is left. It lands at Tripoli expecting a welcome and is nearly thrown back by Arabs and Turks together. On 1 November 1911 a pilot throws grenades from his plane, the first air raid in history. The Ottomans, attacked in the Balkans, give up in 1912. The Senussi brotherhood in the east does not.',
'義大利想搶在瓜分殆盡前弄到一塊殖民地，登陸的黎波里時以為會受到歡迎，卻差點被阿拉伯人與土耳其人聯手趕下海。1911 年 11 月 1 日，一名飛行員從機上丟下手榴彈，是史上首次空襲。巴爾幹戰火又起，鄂圖曼 1912 年放棄利比亞，東部的賽努西教團卻不肯罷手。',
{r:[r('it','Italian landing|義大利登陸部隊',[37,15.3],'tripoli'),r('it','Italian landing|義大利登陸部隊',[36.5,17],'benghazi')],set:'it:trip;sen:cyr'});
e('morocco','conq',[1912,3,30],'fes','fr sp mor','','Treaty of Fes|非斯條約;Agadir Crisis|阿加迪爾危機;French protectorate in Morocco|法屬摩洛哥','Morocco, the last to fall|摩洛哥，最後倒下的一個',
'Twice, in 1905 and 1911, Germany challenged France over Morocco and Europe came close to war. Now France has bought off Berlin with a piece of the Congo. Sultan Abd al-Hafid signs away his independence at Fez. Spain gets the northern strip and the far south. General Lyautey keeps the sultan on the throne and the old cities intact, and governs from new ones.',
'1905 與 1911 年，德國兩度為摩洛哥挑戰法國，歐洲險些開戰。如今法國用一塊剛果土地打發了柏林。蘇丹阿卜杜勒哈菲德在非斯簽字，交出獨立。西班牙分到北部狹長地帶與最南端。利奧泰將軍保留蘇丹與古城，在旁邊蓋新城來統治。',
{r:[r('fr','French army|法軍','casa','fes')],set:'fr:morn mors;sp:rifr'});
e('annual','col',[1921,7,22],'annual','rif sp','krim','Battle of Annual|安瓦勒戰役;Abd el-Krim|阿卜杜‧克里姆;Republic of the Rif|里夫共和國','Annual: a colonial army destroyed|安瓦勒：殖民軍全軍覆沒',
'A judge’s son from Ajdir, Abd el-Krim, tells Spanish general Silvestre not to cross a certain river. He crosses. In three weeks some 3,000 Rifians collapse a Spanish line of over 20,000 men, killing perhaps 10,000 or more. The Rif declares itself a republic with a flag and ministers. In Spain the disaster helps bring down parliamentary rule.',
'阿吉迪爾法官之子阿卜杜‧克里姆警告西班牙將軍西爾韋斯特雷不得渡過某條河，對方照渡不誤。三週內，約三千名里夫戰士擊潰兩萬多人的西軍防線，西軍死者可能上萬。里夫宣布成立共和國，有國旗也有部長。這場慘敗在西班牙，間接推倒了議會政治。',
{r:[r('rif','krim','ajdir','annual','melilla')],set:'rif:rifr'});
e('rif26','col',[1926,5,27],'ajdir','fr sp rif','krim','Rif War|里夫戰爭;Alhucemas landing|胡塞馬登陸','Two empires against one valley|兩個帝國對付一片山谷',
'When the Rif also attacks the French zone, Marshal Pétain joins Spain with a huge army. Spain drops mustard gas on villages. A landing at Alhucemas Bay, among whose officers is Francisco Franco, opens the way. Abd el-Krim surrenders to the French and is sent to the island of Réunion. Ho Chi Minh and Mao later study his war.',
'里夫軍進攻法屬區後，貝當元帥率大軍與西班牙聯手，西班牙更對村莊投放芥子毒氣。聯軍在胡塞馬灣登陸，軍官中有佛朗哥。阿卜杜‧克里姆向法軍投降，被流放留尼旺島。胡志明與毛澤東後來都研究過他的打法。',
{r:[r('sp','Spanish landing|西班牙登陸部隊',[36.2,-4.4],'ajdir'),r('fr','French army|法軍','fes','ajdir')],set:'sp:rifr'});
e('mukhtar','col',[1931,9,16],'soluq','it sen','mukh graz','Omar al-Mukhtar;Libyan genocide (1929–1934)|利比亞種族滅絕;Second Italo-Senussi War|第二次義大利賽努西戰爭','The Lion of the Desert is hanged|沙漠之獅就義',
'To cut off the guerrillas, Mussolini’s generals march some 100,000 people, nearly all the herding population of Cyrenaica, into camps where tens of thousands die, and stretch a wire fence along the Egyptian border. Omar al-Mukhtar, a Quran teacher past seventy, is wounded, captured and hanged before 20,000 of his people. Resistance ends within months.',
'為了切斷游擊隊的補給，墨索里尼的將軍把昔蘭尼加約十萬人，幾乎是全部牧民，趕進集中營，死者數以萬計，又沿埃及邊界拉起鐵絲網。年過七十的古蘭經教師奧馬爾‧穆赫塔負傷被俘，在兩萬名同胞面前絞死。抵抗在數月內結束。',
{r:[r('it','graz','benghazi','kufra')],set:'it:cyr fez',works:[w('Lion of the Desert (film, 1981)|電影《沙漠之獅》（1981）','Moustapha Akkad|穆斯塔法‧阿卡德','Paid for by Gaddafi’s government, with Anthony Quinn as Mukhtar. Italy banned it for years as an insult to its army.','由格達費政府出資，安東尼‧昆飾演穆赫塔。義大利以侮辱軍隊為由，禁映多年。','Lion of the Desert|沙漠之獅')]});
e('ww2','col',{y:1942,m:11},'alamein','uk ax','rommel','Second Battle of El Alamein|第二次艾拉敏戰役;Operation Torch|火炬行動;Tunisian campaign|突尼西亞戰役','The desert war|沙漠戰爭',
'For two years Italians, Germans and British chase each other along the Libyan coast road. In November 1942 Montgomery breaks Rommel at El Alamein, and days later Americans and British land in Morocco and Algeria. The Axis is squeezed into Tunisia and surrenders in May 1943. Italy has lost Libya. North Africans have seen that France can be beaten.',
'兩年之間，義軍、德軍與英軍沿著利比亞濱海公路互相追逐。1942 年 11 月，蒙哥馬利在艾拉敏擊潰隆美爾；幾天後，英美聯軍登陸摩洛哥與阿爾及利亞。軸心軍被擠進突尼西亞，1943 年 5 月投降。義大利失去利比亞，北非人也看見法國並非不可戰勝。',
{r:[r('uk','Montgomery|蒙哥馬利','alamein','tobruk','tripoli','tunis'),r('ax','rommel','alamein','benghazi','tunis'),r('uk','Operation Torch|火炬行動登陸',[36.3,-9],'casa'),r('uk','Operation Torch|火炬行動登陸',[37.6,1],'algiers')],set:'uk:trip cyr;fr:fez',works:[w('The Plague (1947)|《鼠疫》（1947）','Albert Camus|卡繆','Camus, a settler’s son, began this novel of an occupied, shut-in city while living in Oran. Critics have noted how few Arabs appear in it.','卡繆出身移民家庭，寓居奧蘭時構思這部封城小說。評論者早已指出，書中幾乎看不到阿拉伯人。','The Plague (novel)|鼠疫')]});
e('setif','ind',[1945,5,8],'setif','fr','','Sétif and Guelma massacre|塞提夫與蓋勒馬屠殺','Victory Day in Sétif|塞提夫的勝利日',
'On the day Germany surrenders, Algerian marchers raise their own flag. Police fire; crowds then kill about a hundred settlers. The army, the navy’s guns and settler militias answer for weeks. French officials counted about a thousand Muslim dead, Algeria says 45,000; most historians estimate between 6,000 and 30,000. For a generation of nationalists this is where the war begins.',
'德國投降當天，阿爾及利亞遊行者舉起自己的旗幟。警察開槍，群眾隨後殺死約一百名移民。陸軍、海軍艦砲與移民民兵報復了好幾週。法國官方算出約一千名穆斯林死亡，阿爾及利亞說四萬五千，多數史家估計在六千到三萬之間。對一整代民族主義者來說，戰爭從這裡開始。');
e('idris','ind',[1951,12,24],'benghazi','lib uk fr','idris','Kingdom of Libya|利比亞王國;Idris of Libya|伊德里斯','Libya: a kingdom made by the UN|利比亞：聯合國催生的王國',
'The powers cannot agree who should have Libya, so the United Nations gives it independence. The Senussi leader Idris becomes king of three provinces with barely a million people, very few graduates and, for income, scrap metal from the war and rent for American and British bases. In 1959 oil is found.',
'列強談不攏利比亞該歸誰，聯合國便讓它獨立。賽努西領袖伊德里斯成為三省之王，全國人口才約一百萬，大學畢業生寥寥可數，收入靠變賣戰場廢鐵與出租美英基地。1959 年，石油出現了。',
{set:'lib:trip cyr fez'});
e('mortun','ind',{y:1956,m:3},'tunis','tun mor fr','bour','Habib Bourguiba|布爾吉巴;Mohammed V of Morocco|穆罕默德五世;Tunisian independence|突尼西亞獨立','Morocco and Tunisia go free|摩洛哥與突尼西亞獨立',
'France exiled the sultan of Morocco to Madagascar in 1953 and made him a hero. With war already burning in Algeria, Paris cannot hold all three. It brings Mohammed V back and signs with him on 2 March; Tunisia, led by the lawyer Habib Bourguiba, follows on 20 March. Spain hands over most of its northern zone in April.',
'法國 1953 年把摩洛哥蘇丹流放馬達加斯加，反倒使他成為英雄。阿爾及利亞戰火已起，巴黎無法三面作戰，只好迎回穆罕默德五世，3 月 2 日簽約；律師布爾吉巴領導的突尼西亞 3 月 20 日跟進。西班牙 4 月也交還北部大部分地區。',
{set:'mor:rifr morn mors;tun:tunr'});
e('fln','ind',[1954,11,1],'algiers','alg fr','benbella','Algerian War|阿爾及利亞戰爭;Toussaint Rouge|血色萬聖節;Battle of Algiers (1956–1957)|阿爾及爾之戰','The Algerian war|阿爾及利亞戰爭',
'On All Saints’ Day 1954 the unknown National Liberation Front strikes some thirty places. Paris says Algeria is France. The war becomes one of ambushes, village clearances and bombs in cafés. In 1957 paratroopers win the “battle of Algiers” by torture, and lose public opinion. About two million villagers are moved into camps.',
'1954 年萬聖節，沒沒無聞的民族解放陣線同時襲擊三十處左右。巴黎說，阿爾及利亞就是法國。戰爭變成伏擊、清鄉與咖啡館炸彈。1957 年傘兵靠刑求打贏「阿爾及爾之戰」，卻輸掉輿論。約兩百萬村民被迫遷入集中安置營。',
{works:[w('The Battle of Algiers (film, 1966)|電影《阿爾及爾之戰》（1966）','Gillo Pontecorvo|龐泰科爾沃','Shot in the streets where it happened, with a former FLN chief playing himself. It has been studied by guerrillas and by the Pentagon.','在事發街頭實地拍攝，一位前民族解放陣線首領飾演自己。游擊隊與五角大廈都拿它當教材。','The Battle of Algiers|阿爾及爾之戰（電影）'),w('The Wretched of the Earth (1961)|《大地上的受苦者》（1961）','Frantz Fanon|法農','A psychiatrist in Algeria who joined the rebels argued that violence frees the colonised. The book travelled to every liberation movement.','在阿爾及利亞行醫的精神科醫師加入起義，主張暴力能使被殖民者獲得解放。此書傳遍各地解放運動。','The Wretched of the Earth|大地上的受苦者')]});
e('evian','ind',[1962,7,5],'algiers','alg fr','gaulle benbella','Évian Accords|埃維昂協議;Algerian War;Independence Day (Algeria)|阿爾及利亞獨立日','Algeria is free|阿爾及利亞獨立',
'The war topples France’s Fourth Republic and brings back de Gaulle. He decides the colony must go; generals rebel against him, and settler terrorists of the OAS try to kill him. Peace is signed at Évian in March. About 900,000 settlers flee within months; tens of thousands of harkis, Algerians who served France, are left behind and killed. Algeria counts 1.5 million dead, French historians about 400,000.',
'戰爭拖垮法國第四共和，戴高樂重掌政權。他決定放手，將領為此叛變，移民恐怖組織「祕密軍」則企圖行刺。3 月在埃維昂簽訂和約。約九十萬移民數月內逃離；替法國效力的「哈基」被丟下，數萬人遇害。阿爾及利亞稱死者一百五十萬，法國史家估計約四十萬。',
{set:'alg:alger oranr constr dsah'});
e('sand','cold',{y:1963,m:10},'tindouf','alg mor','hassan benbella','Sand War|沙地戰爭;Hassan II of Morocco|哈桑二世','The Sand War|沙地戰爭',
'Morocco says France drew the desert border to suit itself and gave Moroccan land to Algeria. Weeks of fighting change nothing on the ground, but the two neighbours will never trust each other again. The border has been closed for most of the time since.',
'摩洛哥認為，法國當年自行畫定沙漠邊界，把摩洛哥的土地劃給了阿爾及利亞。打了幾週，領土毫無變化，兩個鄰國卻從此互不信任，邊界此後大多時候都是關閉的。',
{r:[r('mor','Moroccan army|摩洛哥軍',[30.4,-5.5],'tindouf')]});
e('gaddafi','cold',[1969,9,1],'tripoli','lib','gadd idris','1969 Libyan coup d’état|1969 年利比亞政變;Muammar Gaddafi|格達費','A lieutenant of 27 takes Libya|二十七歲的尉官奪取利比亞',
'While the old king is at a spa in Turkey, a group of junior officers seizes the country with hardly a shot. Muammar Gaddafi closes the foreign bases, forces the oil companies to pay more and shows other producers how. He spends the money on housing and schools, on a system he calls neither capitalist nor communist, and on armed movements from Ireland to the Philippines.',
'老國王在土耳其療養時，一群低階軍官幾乎一槍未發就拿下全國。格達費關閉外國基地，逼石油公司多付錢，替其他產油國開了先例。他把錢花在住宅與學校、一套自稱既非資本主義也非共產主義的制度，以及從愛爾蘭到菲律賓的各路武裝。');
e('march','cold',[1975,11,6],'tarfaya','mor pol sp','hassan','Green March|綠色進軍;Madrid Accords|馬德里協定;Western Sahara conflict|西撒哈拉衝突','The Green March|綠色進軍',
'General Franco is dying. The World Court finds that Morocco’s old ties do not amount to ownership of Spanish Sahara. King Hassan II sends 350,000 unarmed Moroccans with Qurans and flags across the line. Spain leaves, splitting the land between Morocco in the north and Mauritania in the south. The Polisario, which wants independence, is backed by Algeria.',
'佛朗哥病危。國際法院認定，摩洛哥與西屬撒哈拉的歷史關係不等於主權。國王哈桑二世派三十五萬名手持古蘭經與國旗、不帶武器的民眾越界。西班牙撤離，把土地分給北邊的摩洛哥與南邊的茅利塔尼亞。主張獨立的波利薩里奧陣線，則得到阿爾及利亞支持。',
{r:[r('mor','Green March|綠色進軍','tarfaya','laayoune')],set:'mor:wsn;pol:wss'});
e('berm','cold',{y:1991,m:9},'laayoune','mor pol','hassan ghali','Moroccan Western Sahara Wall|西撒哈拉沙牆;Western Sahara conflict;MINURSO|聯合國西撒特派團','A wall of sand and a vote that never comes|一道沙牆，與遲遲不來的公投',
'Mauritania is beaten and gives up its share in 1979; Morocco takes that too. It builds a sand wall some 2,700 kilometres long, lined with mines, that leaves the Polisario about a fifth of the land. A UN ceasefire in 1991 promises a referendum. The two sides never agree on who may vote. Refugees have lived in camps near Tindouf since 1975.',
'茅利塔尼亞戰敗，1979 年放棄所占部分，也被摩洛哥拿走。摩洛哥築起約兩千七百公里長的沙牆，沿線埋雷，只留給波利薩里奧約五分之一的土地。1991 年聯合國促成停火，承諾舉行公投，雙方卻始終談不攏誰有投票權。難民從 1975 年起就住在廷杜夫附近的營地。',
{r:[r('mor','Moroccan army|摩洛哥軍','laayoune',[23.7,-15.9])],set:'mor:wss'});
e('black','cold',[1992,1,11],'algiers','alg gia','','Algerian Civil War|阿爾及利亞內戰;1991 Algerian parliamentary election|1991 年阿爾及利亞國會選舉;Black Decade|黑色十年','Algeria’s black decade|阿爾及利亞的黑色十年',
'Oil prices collapse, youths riot in 1988 and the one-party state allows elections. The Islamic Salvation Front wins the first round by a landslide. The army cancels the second. A war follows in which guerrillas slaughter whole villages and the security forces make thousands vanish. Between 100,000 and 200,000 people die by 2002. An amnesty forbids most questions.',
'油價崩跌，1988 年青年暴動，一黨專政的政府開放選舉。伊斯蘭救國陣線在第一輪大勝，軍方取消第二輪。接下來的內戰裡，游擊隊屠滅整座村莊，安全部隊則讓數千人失蹤。到 2002 年約十萬至二十萬人死亡。事後的大赦法，也禁止追問大部分真相。',
{alt:['Who did the killing?|是誰下的手？','The state blamed Islamist groups for the village massacres of 1997. Former officers and some survivors said units of the army stood by or took part. No independent inquiry was ever allowed.','政府把 1997 年的屠村歸咎於伊斯蘭武裝。一些前軍官與倖存者則說，軍隊袖手旁觀，甚至參與其中。當局從未允許獨立調查。']});
e('lockerbie','cold',{y:2003},'tripoli','lib','gadd','Pan Am Flight 103|泛美航空 103 號班機;Disarmament of Libya|利比亞棄核;Muammar Gaddafi','Gaddafi comes in from the cold|格達費重返國際社會',
'American bombs hit Tripoli in 1986; in 1988 a bomb on a jumbo jet over Lockerbie kills 270 people. Years of sanctions follow. In 2003 Libya accepts responsibility, pays the families and gives up its nuclear programme. Western leaders visit his tent. Other governments with such weapons draw their own conclusion from what happens to him eight years later.',
'1986 年美國轟炸的黎波里；1988 年一架巨無霸客機在洛克比上空爆炸，二百七十人喪生，利比亞從此受制裁多年。2003 年它承認責任、賠償家屬並放棄核武計畫，西方領袖紛紛走進他的帳篷。八年後他的下場，則讓其他擁核國家各有領會。');
e('spring','spring',[2011,1,14],'sidib','tun','bena','Mohamed Bouazizi|穆罕默德‧布瓦吉吉;Tunisian revolution|突尼西亞革命;Arab Spring|阿拉伯之春','A fruit seller sets himself on fire|一位水果小販的自焚',
'On 17 December 2010 an official in Sidi Bouzid takes Mohamed Bouazizi’s scales. He is refused a hearing and burns himself in front of the governor’s office. Protests spread by phone and Facebook, the army will not shoot, and on 14 January Ben Ali flies to Saudi Arabia after 23 years. Within weeks Egypt, Libya, Yemen, Bahrain and Syria are in the streets.',
'2010 年 12 月 17 日，西迪布濟德的官員沒收了布瓦吉吉的磅秤，他申訴無門，在省長辦公室前自焚。抗議靠手機與臉書擴散，軍隊拒絕開槍，1 月 14 日掌權二十三年的班阿里飛往沙烏地阿拉伯。數週之內，埃及、利比亞、葉門、巴林與敘利亞的人民都走上街頭。');
e('libya11','spring',[2011,10,20],'sirte','lib gnu','gadd','Libyan civil war (2011)|2011 年利比亞內戰;2011 military intervention in Libya|2011 年軍事介入利比亞;Killing of Muammar Gaddafi|格達費之死','The end of Gaddafi|格達費的末日',
'Benghazi rises in February. As tanks approach the city, the UN Security Council allows force to protect civilians, and NATO planes stop them. Tripoli falls in August. Gaddafi is found in a drain near Sirte and killed by the crowd. He leaves behind no army or parties worth the name, only militias and arsenals. The weapons travel south to Mali.',
'2 月班加西起義。戰車逼近時，聯合國安理會授權動武保護平民，北約戰機擋下了車隊。8 月的黎波里易手。格達費在蘇爾特附近的排水管被找到，遭群眾打死。他身後沒有像樣的軍隊與政黨，只剩民兵與軍火庫，武器一路南流到馬利。',
{r:[r('gnu','Rebels|反抗軍','benghazi','sirte'),r('gnu','Rebels|反抗軍','misrata','tripoli')],set:'gnu:trip cyr fez',alt:['Protection or regime change?|保護平民還是推翻政權？','Russia, China and South Africa said NATO went far beyond the UN mandate. A British parliamentary report of 2016 found that the threat to civilians had been overstated and no plan made for afterwards. Supporters answer that Benghazi would have been a massacre.','俄、中與南非認為北約大大逾越授權。2016 年英國國會報告認定，平民面臨的威脅被誇大，事後也毫無規劃。支持者則反駁，若不出手，班加西就會血流成河。']});
e('split','spring',{y:2014,y2:2016},'benghazi','haf gnu is','haftar','Libyan civil war (2014–2020)|2014–2020 年利比亞內戰;Khalifa Haftar|哈夫塔;Islamic State – Libya Province|伊斯蘭國利比亞省','Two Libyas|兩個利比亞',
'An election is disputed and the country gets two parliaments. In the east the old general Khalifa Haftar, once Gaddafi’s officer and later a resident of Virginia, fights Islamists block by block for Benghazi. Islamic State takes Sirte and beheads Christian workers on a beach. Militias from Misrata drive it out in 2016, with American air strikes. Smugglers send hundreds of thousands of people to sea.',
'選舉結果引發爭議，國家出現兩個國會。東部的老將軍哈夫塔曾是格達費部下，後來旅居美國維吉尼亞州，此時與伊斯蘭武裝逐街爭奪班加西。伊斯蘭國占領蘇爾特，在海灘上斬首基督徒勞工，2016 年才被米蘇拉塔民兵在美軍空襲支援下趕走。人蛇集團則把數十萬人送出海。',
{r:[r('haf','haftar','tobruk','benghazi'),r('gnu','Misrata militias|米蘇拉塔民兵','misrata','sirte')],set:'haf:cyr'});
e('hirak','spring',[2019,4,2],'algiers','alg','bout','2019–2021 Algerian protests|2019–2021 年阿爾及利亞抗議;Abdelaziz Bouteflika|布特弗利卡','Algeria’s Hirak|阿爾及利亞的「希拉克」運動',
'Bouteflika, silent and in a wheelchair since a stroke, is put forward for a fifth term. Every Friday, enormous and peaceful crowds say no, and the generals make him resign. The marchers want the whole system gone. The pandemic empties the streets; elections with very low turnout and many arrests follow.',
'中風後坐輪椅、不再公開說話的布特弗利卡，竟被推出競選第五任。每週五，浩大而平和的人潮上街反對，將領們只好逼他辭職。示威者要的是整個體制下臺，但疫情清空了街頭，接著是投票率極低的選舉與大批逮捕。');
e('tripoli19','spring',[2020,10,23],'tripoli','haf gnu','haftar','Western Libya campaign|利比亞西部戰役;Libyan civil war (2014–2020)','Haftar at the gates of Tripoli|哈夫塔兵臨的黎波里',
'In April 2019 Haftar marches on the capital, helped by the Emirates, Egypt and Russian mercenaries. Turkey answers with drones and Syrian fighters, and he is thrown back in 2020. A ceasefire on 23 October freezes the front at Sirte. The Tripoli government holds the northwest; Haftar the east, most of the south and most of the oil.',
'2019 年 4 月哈夫塔進軍首都，背後有阿聯、埃及與俄國傭兵。土耳其派出無人機與敘利亞戰士，2020 年把他擊退。10 月 23 日停火，戰線停在蘇爾特。的黎波里政府控制西北部，哈夫塔掌握東部、大半南部與多數油田。',
{r:[r('haf','haftar','benghazi','sabha','tripoli'),r('gnu','Counter-offensive|反攻','tripoli','sirte')],set:'haf:fez'});
e('saied','spring',[2021,7,25],'tunis','tun','','2021 Tunisian political crisis|2021 年突尼西亞政治危機;Kais Saied|賽義德','Tunisia’s democracy closes again|突尼西亞民主再度關門',
'Tunisia was the one country where the Arab Spring produced a working democracy, and its mediators won the 2015 Nobel Peace Prize. After years of unemployment and quarrelling, President Kais Saied sends a tank to shut parliament, then writes himself a constitution. Opponents are jailed. In 2024 he is re-elected with about 90 per cent on a turnout under 30.',
'突尼西亞是阿拉伯之春中唯一長出民主的國家，居中斡旋的團體還獲得 2015 年諾貝爾和平獎。連年失業與政爭之後，總統賽義德派戰車封鎖國會，再替自己寫了一部憲法，並監禁反對者。2024 年他以約九成得票連任，投票率不到三成。');
e('derna','now',[2023,9,11],'derna','haf','haftar','Derna dam collapses|德爾納潰壩;Storm Daniel|風暴丹尼爾','Two dams break above Derna|德爾納兩座水壩潰決',
'A storm drops a year’s rain in a day. Two old dams, whose cracks had been reported for years, give way at night and sweep a quarter of the city into the sea. Estimates of the dead run from about 5,900 to over 20,000. With two governments, nobody had been responsible for the repairs.',
'一場風暴在一天內降下超過一整年的雨量。兩座早就被通報有裂縫的老壩在夜裡潰決，把四分之一座城市沖進海裡。死亡估計從約五千九百人到兩萬多人不等。國家有兩個政府，卻沒有人負責維修。');
e('sahara25','now',[2025,10,31],'laayoune','mor pol','ghali','Political status of Western Sahara|西撒哈拉政治地位;Western Sahara conflict;Political status of Western Sahara|西撒哈拉政治地位','The world leans towards Morocco|世界倒向摩洛哥',
'The ceasefire broke in November 2020 after a clash at Guerguerat. Weeks later Donald Trump recognised Moroccan sovereignty, in return for Morocco’s ties with Israel; Spain and France later backed Rabat’s offer of autonomy. In October 2025 the UN Security Council calls that plan the basis for talks. The Polisario still demands a vote with independence on the ballot.',
'2020 年 11 月蓋爾蓋拉特衝突後，停火破裂。幾週後，川普承認摩洛哥主權，換取它與以色列建交；西班牙與法國後來也支持拉巴特的自治方案。2025 年 10 月，安理會把該方案列為談判基礎。波利薩里奧仍堅持公投，且選項必須包括獨立。');
e('minurso26','now',[2026,10,30],'laayoune','mor pol','ghali','MINURSO|聯合國西撒特派團;Western Sahara|西撒哈拉;Second Western Sahara War|第二次西撒哈拉戰爭;2026 in Western Sahara|2026 年的西撒哈拉','The UN leaves Western Sahara|聯合國撤出西撒哈拉',
'Every year the Security Council has renewed the mission that was to organise a referendum. This time Washington wants the word referendum out of its name and Morocco’s autonomy plan as the only basis for talks; Russia vetoes that. Russia offers one more year unchanged; the United States vetoes that. After 35 years the mission begins to close on 1 November. The UN still lists the territory as one whose people have not decided their status.',
'安理會年年延長這個負責籌辦公投的特派團。這一次，華府要求從名稱中拿掉「公投」，並以摩洛哥的自治方案為談判的唯一基礎，遭俄羅斯否決；俄羅斯提議原樣延長一年，又遭美國否決。運作三十五年的特派團 11 月 1 日開始收攤。在聯合國的名單上，這裡仍是人民尚未決定地位的領土。');
e('now','now',{y:2026,m:12},'tripoli','gnu haf','dbei haftar','2026 in Libya|2026 年的利比亞;Abdul Hamid Dbeibeh|德拜巴;Khalifa Haftar','Late 2026: Libya still has two rulers|2026 年底：利比亞仍有兩個主人',
'Dbeibah, appointed in 2021 to hold elections within the year, is still prime minister in Tripoli. In the east the ageing marshal hands over to his family: on 21 December 2026 his son Saddam is named commander in chief. The two sides reached a first deal on election rules in August, under American pressure to unite the armies. (Checked 25 December 2026.)',
'2021 年受命在年內辦選舉的德拜巴，仍在的黎波里當總理。東部的老元帥則把權力交給家族：2026 年 12 月 21 日，兒子薩達姆出任總司令。在美國推動統一軍隊的壓力下，雙方 8 月就選舉規則達成初步協議。（查核日期：2026 年 12 月 25 日）');
// independence war begins before the two protectorates are freed
{const E=A.S.events,i=E.findIndex(x=>x.id==='fln'),j=E.findIndex(x=>x.id==='mortun');const [x]=E.splice(i,1);E.splice(j,0,x)}
A.write('maghreb',{title:'Modern North Africa Atlas|北非近現代地圖',short:'Modern North Africa|北非近現代',sub:'Algeria, Tunisia, Libya, Morocco and Western Sahara from 1830 to 2026: conquest, eight years of war, and the springs that failed|阿爾及利亞、突尼西亞、利比亞、摩洛哥與西撒哈拉（1830–2026）：征服、八年戰爭，與沒能開花的春天',accent:'#1f8a5a',focus:[13,20],bbox:[17,45,-20,34],
views:[['all','All North Africa|全圖',[19,38,-18,27]],['alg','Algeria and Tunisia|阿爾及利亞與突尼西亞',[29,38,-3,12]],['lib','Libya|利比亞',[20,34,8,26]],['mor','Morocco and Western Sahara|摩洛哥與西撒哈拉',[20,37,-18,0]]],
labels:[[36,17.5,'Mediterranean Sea|地中海','sea'],[27.5,29,'Egypt|埃及'],[40,-4,'Spain|西班牙'],[19.5,-2,'Mali|馬利'],[20,-11,'Mauritania|茅利塔尼亞']],
phases:[['conq','#3b5a9a','Conquest|征服','1830–1912'],['col','#5f9e3f','Colonies and world war|殖民與世界大戰','1921–1942'],['ind','#1f8a5a','Independence|獨立','1945–1962'],['cold','#d4783a','Strongmen|強人時代','1963–2003'],['spring','#c25a7c','The Arab Spring and after|阿拉伯之春以後','2011–2021'],['now','#6b8fae','Today|今日','2023–2026']],
intro:['North Africa was taken by three European powers in eighty years and got free in little more than ten. What followed was mostly rule by armies and strongmen, until a fruit seller’s death in 2010 shook all of them.|三個歐洲國家花了八十年拿下北非，北非只用十年出頭就獨立。接下來多半是軍隊與強人統治，直到 2010 年一位水果小販之死撼動了全部政權。','Egypt is told in other stories: ancient Egypt here, later centuries under the Ottoman Empire and the Middle East conflicts.|埃及另有故事：古代見本區「古埃及」，後世見鄂圖曼帝國與中東衝突。'],
caveats:['On Western Sahara the map shows who is in control, not who has the right to it. The strip east of the sand wall, held by the Polisario, is too narrow to show.|西撒哈拉只標示實際控制者，不代表主權歸屬。沙牆以東由波利薩里奧掌握的狹長地帶太窄，未能標出。','Numbers of dead in Algeria (1945, 1954–62, 1992–2002) are disputed between governments and historians.|阿爾及利亞歷次事件（1945、1954–62、1992–2002）的死亡人數，政府與史家說法不一。'],
power:['Why did Algeria’s freedom cost so much more?|為什麼阿爾及利亞的獨立代價特別高？','Tunisia and Morocco were protectorates with their own rulers. Algeria was legally France, and nearly a million Europeans called it home. No French government could admit it was a colony.|突尼西亞與摩洛哥是保護國，還有自己的君主。阿爾及利亞在法律上就是法國，近百萬歐洲人以它為家，沒有一個法國政府敢承認它是殖民地。','The war was won by an army and a party, and both kept power afterwards. The same is true, in other ways, of Libya: there the state was one man, and when he died there was nothing underneath.|打贏戰爭的是軍隊與一個政黨，之後兩者都不肯放權。利比亞則是另一種情形：國家就是一個人，他一死，底下什麼也沒有。']});
