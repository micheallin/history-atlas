const S=require('./lib.js')(),M=require('./modern.js');const {fac,per,pl,w,r}=S;const E=M.ev(S),s=(a,b)=>[a,b];
fac('fra','#21409a','法','Bourbons, Orléans and Bonapartes, then the Republic (France)','波旁、奧爾良與波拿巴王朝，後為共和（法國）','France','法國');
fac('gb','#b3202c','英','Wellington, Palmerston and Disraeli (Britain)','威靈頓、巴麥尊與迪斯雷利（英國）','Britain','英國');
fac('aus','#b8860b','奧','Metternich and Franz Joseph (Austria)','梅特涅與法蘭茲‧約瑟夫（奧地利）','Austria','奧地利');
fac('pru','#3a3a3a','普','Wilhelm I and Bismarck (Prussia, then Germany)','威廉一世與俾斯麥（普魯士，後為德意志帝國）','Prussia / Germany','普魯士／德國');
fac('rus','#2f7d4f','俄','The Romanov tsars (Russia)','羅曼諾夫沙皇（俄羅斯）','Russia','俄羅斯');
fac('ott','#7b5a3a','鄂','Mahmud II to Abdul Hamid II (Ottoman Empire)','馬哈茂德二世到阿卜杜勒‧哈米德二世（鄂圖曼帝國）','Ottomans','鄂圖曼');
fac('sar','#4d8f2f','薩','House of Savoy (Sardinia-Piedmont, then Italy)','薩伏依王室（薩丁尼亞—皮埃蒙特，後為義大利）','Piedmont / Italy','皮埃蒙特／義大利');
fac('ita','#a9b04a','義','Popes, dukes and the Bourbons of Naples (Italian states)','教宗、各公爵與那不勒斯波旁王室（義大利諸邦）','Italian states','義大利諸邦');
fac('ger','#8a8a5a','德','Kings and princes of the German Confederation','德意志邦聯的國王與諸侯（德意志諸邦）','German states','德意志諸邦');
fac('ned','#d9822b','荷','House of Orange (Netherlands)','奧蘭治王室（荷蘭）','Netherlands','荷蘭');
fac('bel','#8c6d1f','比','Leopold I and II (Belgium)','利奧波德一世與二世（比利時）','Belgium','比利時');
fac('neu','#8d7fa8','中','Swiss cantons and Luxembourg','瑞士各邦與盧森堡（中立小國）','Neutral states','中立小國');
fac('esp','#c8722d','西','Ferdinand VII and Isabella II (Spain)','斐迪南七世與伊莎貝拉二世（西班牙）','Spain','西班牙');
fac('car','#7d1f4a','卡','Don Carlos and Zumalacárregui (Carlists)','卡洛斯與蘇馬拉卡雷吉（卡洛斯派）','Carlists','卡洛斯派');
fac('por','#5b8a72','葡','House of Braganza (Portugal)','布拉干薩王室（葡萄牙）','Portugal','葡萄牙');
fac('swe','#4f9dbe','瑞','Bernadotte kings (Sweden–Norway)','貝爾納多特王室（瑞典—挪威）','Sweden','瑞典');
fac('nor','#b5465a','挪','Haakon VII (Norway)','哈康七世（挪威）','Norway','挪威');
fac('den','#a0526a','丹','Danish kings (Denmark)','丹麥王室（丹麥）','Denmark','丹麥');
fac('gre','#3f7fd0','希','Kolokotronis, then kings Otto and George I (Greece)','科洛科特羅尼斯，後為奧托與喬治一世（希臘）','Greece','希臘');
fac('ser','#9c3f6e','塞','Obrenović and Karađorđević princes (Serbia)','奧布雷諾維奇與卡拉喬爾傑維奇王室（塞爾維亞）','Serbia','塞爾維亞');
fac('rom','#c9a400','羅','Cuza and Carol I (Romania)','庫扎與卡羅爾一世（羅馬尼亞）','Romania','羅馬尼亞');
fac('bul','#3b8f74','保','Alexander of Battenberg and Ferdinand I (Bulgaria)','亞歷山大‧巴騰貝格與斐迪南一世（保加利亞）','Bulgaria','保加利亞');
fac('mon','#6b5b95','黑','Nicholas I (Montenegro)','尼古拉一世（蒙特內哥羅）','Montenegro','蒙特內哥羅');
fac('alb','#a03030','阿','Ismail Qemali (Albania)','伊斯梅爾‧捷馬利（阿爾巴尼亞）','Albania','阿爾巴尼亞');
fac('pol','#c2558a','波','Polish insurgents (Poland)','波蘭起義者（波蘭）','Poland','波蘭');
fac('hun','#6f9a2e','匈','Kossuth (Hungary)','科蘇特（匈牙利）','Hungary','匈牙利');
fac('rev','#d0342c','共','Republicans and revolutionaries','共和派與革命者（各地革命政府）','Revolutionaries','革命政府');
fac('egy','#8a6a3a','埃','Muhammad Ali and his heirs (Egypt)','穆罕默德‧阿里及其後裔（埃及）','Egypt','埃及');
fac('mag','#9a8f7a','北','Deys, beys and sultans of North Africa','北非各地的德伊、貝伊與蘇丹（阿爾及爾、突尼斯、摩洛哥）','Maghreb','北非諸國');
[
['metter','aus','Klemens von Metternich','梅特涅','1773–1859','Austrian minister who policed Europe until 1848','維持歐洲舊秩序到 1848 年的奧地利大臣'],
['alex1','rus','Alexander I','亞歷山大一世','1777–1825','Tsar behind the Holy Alliance','發起神聖同盟的沙皇'],
['nich1','rus','Nicholas I','尼古拉一世','1796–1855','Tsar who crushed Poland and Hungary','鎮壓波蘭與匈牙利的沙皇'],
['riego','esp','Rafael del Riego','列戈','1784–1823','Spanish officer whose mutiny restored the constitution','兵變恢復憲法的西班牙軍官'],
['pepe','ita','Guglielmo Pepe','佩佩','1783–1855','Neapolitan general of 1821, defender of Venice in 1849','1821 年的那不勒斯將領，1849 年防守威尼斯'],
['ypsil','gre','Alexander Ypsilantis','伊普西蘭提斯','1792–1828','Leader of the secret Greek society','希臘祕密會社領袖'],
['kolok','gre','Theodoros Kolokotronis','科洛科特羅尼斯','1770–1843','Klepht captain who took Tripolitsa','攻下特里波利斯的山地首領'],
['byron','gre','Lord Byron','拜倫','1788–1824','English poet who died at Missolonghi','死於邁索隆吉翁的英國詩人'],
['mali','egy','Muhammad Ali','穆罕默德‧阿里','1769–1849','Ottoman governor who made Egypt his own','把埃及變成自家基業的鄂圖曼總督'],
['ibra','egy','Ibrahim Pasha','易卜拉欣帕夏','1789–1848','Muhammad Ali’s son and general','穆罕默德‧阿里之子，領軍作戰'],
['codr','gb','Edward Codrington','科德林頓','1770–1851','Admiral at Navarino','納瓦里諾海戰的英國將領'],
['dieb','rus','Hans Karl von Diebitsch','迪比奇','1785–1831','Russian field marshal in the Balkans and Poland','在巴爾幹與波蘭作戰的俄國元帥'],
['char10','fra','Charles X','查理十世','1757–1836','Last Bourbon king of France','法國末代波旁國王'],
['louph','fra','Louis Philippe I','路易—腓力','1773–1850','“Citizen King”, overthrown in 1848','「公民國王」，1848 年遭推翻'],
['leo1','bel','Leopold I','利奧波德一世','1790–1865','First king of the Belgians','比利時首任國王'],
['zumal','car','Tomás de Zumalacárregui','蘇馬拉卡雷吉','1788–1835','Carlist commander in the Basque country','巴斯克地區的卡洛斯派統帥'],
['espar','esp','Baldomero Espartero','埃斯帕特羅','1793–1879','General who ended the first Carlist war','結束第一次卡洛斯戰爭的將軍'],
['lamart','rev','Alphonse de Lamartine','拉馬丁','1790–1869','Poet who proclaimed the Second Republic','宣告第二共和的詩人'],
['radet','aus','Joseph Radetzky','拉德茨基','1766–1858','Austrian field marshal in Italy','駐義大利的奧地利元帥'],
['chalb','sar','Charles Albert','卡洛‧阿爾貝托','1798–1849','King of Sardinia, beaten at Custoza and Novara','薩丁尼亞國王，兵敗庫斯托扎與諾瓦拉'],
['mazz','rev','Giuseppe Mazzini','馬志尼','1805–1872','Prophet of a united Italian republic','倡導統一義大利共和國的思想家'],
['garib','sar','Giuseppe Garibaldi','加里波底','1807–1882','Guerrilla general of Italian unity','義大利統一戰爭的游擊名將'],
['manin','rev','Daniele Manin','馬寧','1804–1857','President of revolutionary Venice','威尼斯革命政府領袖'],
['kossu','hun','Lajos Kossuth','科蘇特','1802–1894','Governor-president of Hungary in 1849','1849 年匈牙利攝政總統'],
['gorge','hun','Artúr Görgei','格爾蓋伊','1818–1916','Hungarian general who surrendered at Világos','在維拉戈什投降的匈牙利將領'],
['fjos','aus','Franz Joseph I','法蘭茲‧約瑟夫一世','1830–1916','Emperor of Austria from 1848','1848 年即位的奧地利皇帝'],
['nap3','fra','Napoleon III','拿破崙三世','1808–1873','President, then emperor of the French','法國總統，後稱帝'],
['raglan','gb','Lord Raglan','拉格倫勳爵','1788–1855','British commander in the Crimea','克里米亞英軍統帥'],
['night','gb','Florence Nightingale','南丁格爾','1820–1910','Nurse who reformed army hospitals','改革軍醫院的護理先驅'],
['totl','rus','Eduard Totleben','托特列邊','1818–1884','Engineer who fortified Sevastopol','塞瓦斯托波爾的防禦工程師'],
['cavour','sar','Count of Cavour','加富爾','1810–1861','Prime minister who made Italy by diplomacy','以外交促成義大利統一的首相'],
['vem2','sar','Victor Emmanuel II','維托里奧‧埃馬努埃萊二世','1820–1878','First king of united Italy','統一後首任義大利國王'],
['cuza','rom','Alexandru Ioan Cuza','庫扎','1820–1873','First prince of united Romania','羅馬尼亞統一後首任大公'],
['alex2','rus','Alexander II','亞歷山大二世','1818–1881','Tsar who freed the serfs','解放農奴的沙皇'],
['bism','pru','Otto von Bismarck','俾斯麥','1815–1898','Minister-president who united Germany','統一德意志的普魯士首相'],
['will1','pru','Wilhelm I','威廉一世','1797–1888','King of Prussia, German emperor from 1871','普魯士國王，1871 年起為德意志皇帝'],
['moltke','pru','Helmuth von Moltke','毛奇','1800–1891','Chief of the Prussian general staff','普魯士參謀總長'],
['bened','aus','Ludwig von Benedek','貝內德克','1804–1881','Austrian commander at Königgrätz','柯尼格雷茨的奧軍統帥'],
['tegett','aus','Wilhelm von Tegetthoff','特格特霍夫','1827–1871','Admiral who won at Lissa','利薩海戰得勝的海軍將領'],
['macma','fra','Patrice de MacMahon','麥克馬洪','1808–1893','Marshal at Magenta and Sedan','馬真塔與色當的法國元帥'],
['thiers','fra','Adolphe Thiers','梯也爾','1797–1877','Head of the government that crushed the Commune','鎮壓巴黎公社的政府首長'],
['osman','ott','Osman Pasha','奧斯曼帕夏','1832–1900','Defender of Plevna','普列文守將'],
['ahamid','ott','Abdul Hamid II','阿卜杜勒‧哈米德二世','1842–1918','Sultan from 1876 to 1909','1876 至 1909 年在位的蘇丹'],
['disra','gb','Benjamin Disraeli','迪斯雷利','1804–1881','British prime minister at Berlin','出席柏林會議的英國首相'],
['glads','gb','William Gladstone','格萊斯頓','1809–1898','Liberal leader who denounced the Bulgarian massacres','譴責保加利亞屠殺的自由黨領袖'],
['abatt','bul','Alexander of Battenberg','亞歷山大‧巴騰貝格','1857–1893','First prince of Bulgaria','保加利亞首任大公'],
['will2','pru','Wilhelm II','威廉二世','1859–1941','Last German emperor','末代德意志皇帝'],
['dreyf','fra','Alfred Dreyfus','德雷福斯','1859–1935','Officer wrongly convicted of treason','被冤判叛國的軍官'],
['zola','fra','Émile Zola','左拉','1840–1902','Novelist who wrote “J’Accuse…!”','寫下〈我控訴〉的小說家'],
['nich2','rus','Nicholas II','尼古拉二世','1868–1918','Last tsar','末代沙皇'],
['ferdb','bul','Ferdinand I','斐迪南一世','1861–1948','Tsar of Bulgaria from 1908','1908 年起為保加利亞沙皇'],
['ismail','alb','Ismail Qemali','伊斯梅爾‧捷馬利','1844–1919','Proclaimed Albania’s independence','宣告阿爾巴尼亞獨立'],
['franzf','aus','Archduke Franz Ferdinand','法蘭茲‧斐迪南大公','1863–1914','Heir to Austria-Hungary, killed at Sarajevo','奧匈皇儲，塞拉耶佛遇刺'],
['princ','ser','Gavrilo Princip','普林西普','1894–1918','Bosnian Serb student who shot him','行刺的波士尼亞塞族學生']
].forEach(a=>per(...a));
[
['vienna',48.21,16.37,'Vienna','維也納'],['paris',48.856,2.347,'Paris','巴黎'],['berlin',52.52,13.4,'Berlin','柏林'],['london',51.507,-.128,'London','倫敦'],['stpet',59.94,30.31,'St Petersburg','聖彼得堡'],['karls',50.23,12.87,'Carlsbad (Karlovy Vary)','卡爾斯巴德（卡羅維瓦利）'],['manch',53.48,-2.24,'Manchester','曼徹斯特'],['cadiz',36.53,-6.29,'Cádiz','加的斯'],['madrid',40.416,-3.703,'Madrid','馬德里'],['naples',40.85,14.26,'Naples','那不勒斯'],['rieti',42.4,12.86,'Rieti','列蒂','battle'],['iasi',47.16,27.59,'Iași','雅西'],['tripol',37.51,22.38,'Tripolitsa (Tripoli)','特里波利察（特里波利）','battle'],['chios',38.37,26.14,'Chios','希俄斯島'],['misso',38.37,21.43,'Missolonghi','邁索隆吉翁'],['navar',36.94,21.68,'Navarino','納瓦里諾','battle'],['adrian',41.677,26.556,'Adrianople (Edirne)','阿德里安堡（埃迪爾內）'],['constant',41.01,28.96,'Constantinople','君士坦丁堡'],['athens',37.98,23.73,'Athens','雅典'],['algiers',36.77,3.06,'Algiers','阿爾及爾'],['brux',50.85,4.35,'Brussels','布魯塞爾'],['antw',51.22,4.4,'Antwerp','安特衛普'],['warsaw',52.23,21.01,'Warsaw','華沙'],['groch',52.24,21.1,'Grochów','格羅霍夫','battle'],['nurem',49.45,11.08,'Nuremberg','紐倫堡'],['bilbao',43.26,-2.93,'Bilbao','畢爾包'],['verg',43.115,-2.415,'Vergara (Bergara)','貝爾加拉'],['konya',37.87,32.48,'Konya','科尼亞','battle'],['nezib',37.05,37.85,'Nezib (Nizip)','尼濟普','battle'],['alexan',31.2,29.9,'Alexandria','亞歷山卓'],['cairo',30.05,31.24,'Cairo','開羅'],['skibb',51.55,-9.26,'Skibbereen','斯基伯林'],['bern',46.948,7.45,'Bern','伯恩'],['cracow',50.06,19.94,'Kraków','克拉科夫'],['milan',45.464,9.19,'Milan','米蘭'],['frankf',50.11,8.68,'Frankfurt','法蘭克福'],['custoza',45.378,10.8,'Custoza','庫斯托扎','battle'],['novara',45.446,8.62,'Novara','諾瓦拉','battle'],['turin',45.07,7.69,'Turin','都靈'],['rome',41.9,12.48,'Rome','羅馬'],['venice',45.438,12.336,'Venice','威尼斯'],['pest',47.5,19.05,'Pest-Buda','佩斯—布達'],['debre',47.53,21.63,'Debrecen','德布勒森'],['vilagos',46.27,21.6,'Világos (Șiria)','維拉戈什（希里亞）'],['sinop',42.02,35.15,'Sinop','錫諾普','battle'],['alma',44.83,33.6,'The Alma','阿爾馬河','battle'],['balak',44.53,33.6,'Balaclava','巴拉克拉瓦','battle'],['sevas',44.6,33.52,'Sevastopol','塞瓦斯托波爾','battle'],['varna',43.21,27.92,'Varna','瓦爾納'],['scut',41.02,29.02,'Scutari (Üsküdar)','斯庫塔里（于斯屈達爾）'],['plomb',47.96,6.46,'Plombières','普隆比耶爾'],['magenta',45.46,8.88,'Magenta','馬真塔','battle'],['solfer',45.37,10.57,'Solferino','索爾費里諾','battle'],['bucha',44.43,26.1,'Bucharest','布加勒斯特'],['floren',43.77,11.25,'Florence','佛羅倫斯'],['quarto',44.39,8.99,'Quarto, near Genoa','夸爾托（熱那亞附近）'],['marsala',37.8,12.43,'Marsala','馬爾薩拉'],['calata',37.92,12.86,'Calatafimi','卡拉塔菲米','battle'],['palermo',38.115,13.36,'Palermo','巴勒莫'],['castelf',43.46,13.55,'Castelfidardo','卡斯泰爾菲達多','battle'],['teano',41.25,14.07,'Teano','泰阿諾'],['voltur',41.1,14.2,'The Volturno','沃爾圖諾河','battle'],['dybbol',54.907,9.755,'Dybbøl','迪博爾','battle'],['gastein',47.11,13.13,'Gastein','加施泰因'],['konig',50.29,15.74,'Königgrätz (Sadowa)','柯尼格雷茨（薩多瓦）','battle'],['lissa',43.17,16.1,'Lissa (Vis)','利薩（維斯島）','battle'],['langen',51.11,10.65,'Langensalza','朗根薩爾察','battle'],['prague',50.08,14.43,'Prague','布拉格'],['ems',50.33,7.72,'Bad Ems','巴德埃姆斯'],['metz',49.12,6.18,'Metz','梅斯'],['sedan',49.7,4.94,'Sedan','色當','battle'],['versa',48.805,2.12,'Versailles','凡爾賽'],['estella',42.67,-2.03,'Estella','埃斯特利亞'],['nevesi',43.26,18.11,'Nevesinje','內韋西涅'],['batak',41.94,24.22,'Batak','巴塔克'],['plevna',43.41,24.62,'Plevna (Pleven)','普列文','battle'],['shipka',42.75,25.32,'Shipka Pass','希普卡山口','battle'],['ststef',40.96,28.82,'San Stefano (Yeşilköy)','聖斯泰法諾（耶希爾柯伊）'],['saraj',43.86,18.43,'Sarajevo','塞拉耶佛'],['nicos',35.17,33.36,'Nicosia','尼科西亞'],['tunis',36.8,10.18,'Tunis (Bardo)','突尼斯（巴杜）'],['telkeb',30.55,31.85,'Tel el-Kebir','泰勒凱比爾','battle'],['plovdiv',42.15,24.75,'Plovdiv','普羅夫迪夫'],['slivn',42.85,23.04,'Slivnitsa','斯利夫尼察','battle'],['sofia',42.7,23.32,'Sofia','索菲亞'],['domok',39.13,22.3,'Domokos','佐莫科斯','battle'],['chania',35.51,24.02,'Chania','哈尼亞'],['karlst',59.38,13.5,'Karlstad','卡爾斯塔德'],['christ',59.91,10.75,'Christiania (Oslo)','克里斯蒂安尼亞（奧斯陸）'],['odessa',46.48,30.73,'Odessa','奧德薩'],['resen',41.09,21.01,'Resen','雷森'],['tirnovo',43.08,25.63,'Tarnovo','特爾諾沃'],['lisbon',38.72,-9.14,'Lisbon','里斯本'],['agadir',30.42,-9.6,'Agadir','阿加迪爾'],['fes',34.03,-5,'Fes','非斯'],['tripli',32.89,13.18,'Tripoli','的黎波里'],['rhodes',36.44,28.22,'Rhodes','羅得島'],['kuman',42.13,21.72,'Kumanovo','庫馬諾沃','battle'],['luleb',41.4,27.36,'Lule Burgas','呂萊布爾加茲','battle'],['thessa',40.64,22.94,'Thessaloniki','塞薩洛尼基'],['vlore',40.47,19.49,'Vlorë','夫羅勒'],['bregal',41.75,22.2,'Bregalnica','布雷加爾尼察河','battle'],['wilna',54.69,25.28,'Vilnius','維爾紐斯']
].forEach(a=>pl(...a));
const own={fran:'fra',cors:'fra',savo:'sar',alsa:'fra',belg:'ned',luxe:'ned',holl:'ned',swis:'neu',rhin:'pru',swger:'ger',hess:'ger',hann:'ger',west:'pru',saxo:'ger',hols:'den',schl:'den',denm:'den',icel:'den',bran:'pru',sile:'pru',pose:'pru',wpru:'pru',epru:'pru',cpol:'rus',krak:'pol',gal:'aus',wprov:'rus',balt:'rus',ukra:'rus',crim:'rus',donk:'rus',cauc:'rus',russ:'rus',finl:'rus',swed:'swe',norw:'swe',brit:'gb',irel:'gb',port:'por',spai:'esp',basq:'esp',pied:'sar',lomb:'aus',vene:'aus',tren:'aus',mode:'ita',roma:'ita',tusc:'ita',umbr:'ita',lazi:'ita',napl:'ita',sici:'ita',sard:'sar',malt:'gb',aust:'aus',bohe:'aus',hung:'aus',tran:'aus',carn:'aus',istr:'aus',croa:'aus',dalm:'aus',bosn:'ott',mntn:'mon',serb:'ott',nish:'ott',koso:'ott',mace:'ott',alba:'ott',epir:'ott',thes:'ott',grma:'ott',wthr:'ott',ethr:'ott',cons:'ott',gree:'ott',cret:'ott',aege:'ott',dode:'ott',bulg:'ott',rume:'ott',sdob:'ott',ndob:'ott',wall:'ott',mold:'ott',buko:'aus',bess:'rus',sbes:'rus',anat:'ott',eana:'ott',kars:'ott',cypr:'ott',syri:'ott',pale:'ott',meso:'ott',egyp:'egy',cyre:'ott',trip:'ott',tuni:'mag',alge:'mag',moro:'mag',rifm:'mag'};
const to=M(S,'e_',own,{
rhin:['Rhineland','萊茵蘭',['rhin','saar']],swger:['Bavaria, Württemberg and Baden','巴伐利亞、符騰堡與巴登',['bava','bade']],saxo:['Saxony and Thuringia','薩克森與圖林根',['saxo','thur']],sile:['Silesia','西利西亞',['sile','usil']],wpru:['West Prussia','西普魯士',['wpru','danz']],epru:['East Prussia','東普魯士',['epru','meme']],cpol:['Congress Poland','波蘭會議王國',['cpol','suwa']],gal:['Galicia','加利西亞',['wgal','egal']],wprov:['Lithuania, Belarus and Volhynia','立陶宛、白俄羅斯與沃里尼亞',['viln','lith','ebel','wbel']],balt:['Baltic provinces','波羅的海諸省',['latv','esto']],ukra:['Ukraine','烏克蘭',['kyiv','khar','sukr']],donk:['Don, Kuban and lower Volga','頓河、庫班與伏爾加河下游',['donk','volg']],russ:['Russia','俄羅斯',['smol','mosc','vorn','petr','arkh']],finl:['Finland','芬蘭',['finl','kare']],irel:['Ireland','愛爾蘭',['irel','ulst']],spai:['Spain','西班牙',['gali','astu','arag','cata','madr','extr','vale','anda','mala','bale']],basq:['Basque Country and Navarre','巴斯克與納瓦拉',['basq','nava']],aust:['Austria','奧地利',['aust']],bohe:['Bohemia and Moravia','波希米亞與摩拉維亞',['bohe','sude','mora']],hung:['Hungary','匈牙利',['hung','burg','felv','slov','ruth','bana']],tran:['Transylvania','外西凡尼亞',['tran','ntra']],anat:['Anatolia','安納托利亞',['anat','smyr']]});
S.map={geo:'europe',bbox:[18,71.8,-36,60],gridStep:5,focusSpan:[5,8],regionReach:1,views:{all:{n:['Whole of Europe','歐洲全貌'],bbox:[33,73.6,-24.5,46]},central:{n:['Central Europe','中歐'],bbox:[45,56,4,24]},italy:{n:['Italy','義大利'],bbox:[36.4,47.5,6,18.8]},balkan:{n:['Balkans','巴爾幹'],bbox:[35,48.5,14,31]},black:{n:['Black Sea','黑海'],bbox:[39.5,49,25,43]},egypt:{n:['Eastern Mediterranean','東地中海'],bbox:[28.5,42,20,44]}},
labels:[{ll:[66.8,2],n:['Norwegian Sea','挪威海'],k:'sea'},{ll:[35,18.5],n:['Mediterranean Sea','地中海'],k:'sea'},{ll:[43.3,34],n:['Black Sea','黑海'],k:'sea'},{ll:[46.5,-7],n:['Atlantic Ocean','大西洋'],k:'sea'},{ll:[56,3.3],n:['North Sea','北海'],k:'sea'},{ll:[56.6,18.6],n:['Baltic Sea','波羅的海'],k:'sea'},{ll:[43,15.2],n:['Adriatic Sea','亞得里亞海'],k:'sea'},{ll:[44,27],n:['Danube','多瑙河'],k:'river'},{ll:[50,8],n:['Rhine','萊茵河'],k:'river'}]};
// ================= Restoration
E('vienna1815','res',[1815,6,9],'vienna','aus pru rus gb fra','metter alex1','Congress of Vienna~維也納會議;Holy Alliance~神聖同盟;Free City of Cracow~克拉科夫自由市',
'Vienna draws the map again','維也納重畫地圖',
'Nine days before Waterloo the powers sign the Final Act. Russia gets most of Poland, Prussia the Rhineland and Westphalia, Austria Lombardy and Venetia. Belgium is joined to the Dutch, Norway to Sweden, and 39 German states form a loose Confederation. Kraków becomes a tiny free city. In September the rulers of Russia, Austria and Prussia form the Holy Alliance to keep things as they are.',
'滑鐵盧前九天，各國簽署《最後議定書》。俄國取得波蘭大部，普魯士得到萊茵蘭與西伐利亞，奧地利得到倫巴底與威尼西亞。比利時併入荷蘭，挪威併入瑞典，三十九個德意志邦組成鬆散的邦聯，克拉科夫成為小小的自由市。9 月，俄、奧、普三國君主組成神聖同盟，要維持現狀。',{zoom:[24,42]});
E('peterloo','res',[1819,8,16],'manch','gb','','Peterloo Massacre~彼得盧屠殺',
'Peterloo','彼得盧屠殺',
'About 60,000 people meet in Manchester to ask for the vote. The magistrates send in cavalry with drawn sabres. Around 18 people are killed and hundreds hurt. Newspapers call it “Peterloo”, a bitter joke on Waterloo.',
'約六萬人在曼徹斯特集會要求選舉權。地方官下令騎兵拔刀衝入人群，約十八人死亡，數百人受傷。報紙諷刺地稱之為「彼得盧」，取自滑鐵盧。',
{zoom:[9,16],works:[w('The Masque of Anarchy (written 1819)','〈暴政的假面〉（1819 年寫成）','Percy Bysshe Shelley','雪萊','Shelley heard the news in Italy and wrote this poem calling for mass, peaceful resistance. No one dared print it until 1832.','雪萊在義大利聽到消息後寫下此詩，呼籲群眾以和平方式抵抗。直到 1832 年才有人敢付印。','The Masque of Anarchy~暴政的假面',['Ye are many—they are few!','你們人多，他們人少！'])]});
E('carlsbad','res',{y:1819,m:9,d:20},'karls','aus ger pru','metter','Carlsbad Decrees~卡爾斯巴德決議;August von Kotzebue~科策布',
'The Carlsbad Decrees','卡爾斯巴德決議',
'German students want one nation and a constitution. In March 1819 one of them, Karl Sand, stabs the playwright Kotzebue, whom he sees as a traitor. Metternich uses the murder: the German states agree to ban the student societies, censor the press and dismiss liberal professors.',
'德意志學生要求統一與憲法。1819 年 3 月，學生桑德刺殺被他視為叛徒的劇作家科策布。梅特涅趁機說服德意志各邦查禁學生社團、檢查報刊，並開除自由派教授。',{zoom:[14,22]});
E('riego1820','res',[1820,1,1],'cadiz','esp','riego','Trienio Liberal~自由三年;Rafael del Riego~拉斐爾‧德爾‧列戈',
'A mutiny in Spain','西班牙兵變',
'Troops gathered near Cádiz to reconquer Spanish America refuse to sail. Major Riego leads them in a rising for the constitution of 1812, and in March King Ferdinand VII has to accept it. The three “liberal years” encourage plotters across southern Europe.',
'集結在加的斯附近、準備開往美洲平叛的部隊拒絕出航。列戈少校率眾起事，要求恢復 1812 年憲法，3 月國王斐迪南七世被迫接受。這「自由三年」鼓舞了整個南歐的密謀者。',{zoom:[10,16]});
E('naples1821','res',[1821,3,7],'rieti','aus ita','pepe metter','Battle of Rieti~列蒂之戰;Guglielmo Pepe~古列爾莫‧佩佩;Congress of Laibach~萊巴赫會議',
'Austria puts down Naples','奧地利鎮壓那不勒斯',
'In July 1820 officers and secret societies in Naples also win a constitution. The great powers meet at Laibach and let Austria restore the old order. Pepe’s army is beaten at Rieti on 7 March 1821, and the king takes back full power. A rising in Piedmont fails a month later.',
'1820 年 7 月，那不勒斯的軍官與祕密會社也爭得憲法。列強在萊巴赫開會，授權奧地利恢復舊秩序。1821 年 3 月 7 日，佩佩的軍隊在列蒂戰敗，國王收回全部權力。皮埃蒙特的起事也在一個月後失敗。',{zoom:[8,12],r:[r('aus',['Austrian army','奧地利軍'],[44.5,11.34],[43.1,12.4],'rieti',[41.6,13.6],'naples')]});
E('greek1821','res',[1821,3,25],'tripol','gre ott','kolok ypsil','Greek War of Independence~希臘獨立戰爭;Alexander Ypsilantis~亞歷山大‧伊普西蘭提斯;Siege of Tripolitsa~特里波利察圍城;Theodoros Kolokotronis~科洛科特羅尼斯',
'The Greeks rise','希臘人起義',
'Ypsilantis, a Greek officer in Russian service, crosses into Moldavia in March and is beaten. But the Peloponnese rises, and 25 March is kept as its national day. Kolokotronis takes Tripolitsa in the autumn; thousands of Muslims and Jews are massacred. In Constantinople the sultan’s men hang the Greek patriarch.',
'在俄軍任職的希臘人伊普西蘭提斯 3 月越界進入摩爾達維亞，兵敗。伯羅奔尼撒卻全面起義，3 月 25 日成為日後的國慶日。秋天科洛科特羅尼斯攻下特里波利察，數千名穆斯林與猶太人遭屠殺。在君士坦丁堡，蘇丹的手下吊死了希臘牧首。',
{zoom:[9,14],set:to('gre','gree'),r:[r('gre','kolok',[37.04,22.11],[37.39,22.03],'tripol')]});
E('chios1822','res',{y:1822,m:4},'chios','ott gre','','Chios massacre~希俄斯島屠殺;The Massacre at Chios~希俄斯島的屠殺（畫作）',
'The massacre of Chios','希俄斯島屠殺',
'When rebels land on the rich island of Chios, Ottoman troops kill tens of thousands of its people and sell many more as slaves. News of it turns opinion in western Europe against the sultan.',
'起義者登上富庶的希俄斯島後，鄂圖曼軍殺害數萬名島民，並將更多人賣為奴隸。消息傳開，西歐輿論轉而反對蘇丹。',
{zoom:[6,9],works:[w('The Massacre at Chios (1824)','《希俄斯島的屠殺》（1824）','Eugène Delacroix','德拉克羅瓦','A canvas more than four metres high. It shows no heroes, only exhausted families waiting for death or slavery.','這幅畫高逾四公尺，沒有英雄，只有精疲力竭、等著被殺或為奴的一家家人。','The Massacre at Chios')]});
E('spain1823','res',[1823,8,31],'cadiz','fra esp','riego','Hundred Thousand Sons of Saint Louis~聖路易的十萬子弟;Battle of Trocadero~特羅卡德羅之戰;Rafael del Riego',
'A French army ends the Spanish experiment','法軍終結西班牙的立憲',
'With the blessing of the other powers, France sends an army called “the Hundred Thousand Sons of Saint Louis”. The liberals retreat to Cádiz with the king as their captive. After the fort of Trocadero falls he is freed, breaks his promise of mercy and has Riego hanged.',
'在列強默許下，法國派出號稱「聖路易十萬子弟」的大軍。自由派挾持國王退守加的斯。特羅卡德羅要塞失守後，國王獲釋，卻背棄寬恕的承諾，把列戈處以絞刑。',{zoom:[11,16],r:[r('fra',['Duke of Angoulême','昂古萊姆公爵'],[43.36,-1.78],[42.34,-3.7],'madrid',[37.89,-4.78],'cadiz')]});
E('byron1824','res',[1824,4,19],'misso','gre ott','byron','Lord Byron~拜倫;Third siege of Missolonghi~第三次邁索隆吉翁圍城',
'Byron dies at Missolonghi','拜倫死於邁索隆吉翁',
'The most famous poet in Europe comes to Greece with money and a private brigade, and dies of fever at 36 before seeing a battle. Two years later the town’s starving defenders try to break out; most are killed. Volunteers and loans for Greece pour in.',
'全歐最知名的詩人帶著錢財與私人部隊來到希臘，還沒上戰場就在三十六歲死於熱病。兩年後，城中挨餓的守軍突圍，大多遇難。支援希臘的志願者與貸款隨之湧入。',
{zoom:[7,10],works:[w('Don Juan, Canto III: “The Isles of Greece” (1821)','《唐璜》第三章〈哀希臘〉（1821）','Lord Byron','拜倫','Written before he left for Greece. Chinese readers know it as “Ai Xila”, translated many times since the last years of the Qing.','寫於他前往希臘之前。華文讀者熟悉的〈哀希臘〉就是它，清末以來譯本很多。','Don Juan (poem)~唐璜',['The mountains look on Marathon— / And Marathon looks on the sea;','群山凝望馬拉松，馬拉松凝望大海；'])]});
E('beeth1824','res',[1824,5,7],'vienna','aus','','Symphony No. 9 (Beethoven)~貝多芬第九號交響曲',
'Beethoven’s Ninth','貝多芬第九號交響曲',
'In Metternich’s Vienna, where police read letters, the deaf Beethoven presents a symphony that ends with a choir singing Schiller’s “Ode to Joy”: all people become brothers. The tune is now the anthem of Europe.',
'在警察會拆信的梅特涅維也納，失聰的貝多芬發表新交響曲，末樂章由合唱團唱出席勒的〈歡樂頌〉：四海之內皆成兄弟。這段旋律今日是歐洲之歌。',{zoom:[12,20]});
E('decemb1825','res',[1825,12,26],'stpet','rus','nich1','Decembrist revolt~十二月黨人起義',
'The Decembrists','十二月黨人',
'Alexander I has died and it is unclear which brother follows. Officers who had seen Paris in 1814 lead about 3,000 soldiers onto Senate Square and refuse the oath to Nicholas. He has them scattered with cannon. Five leaders are hanged and many are sent to Siberia.',
'亞歷山大一世去世，由哪位弟弟繼位一度不明。見識過 1814 年巴黎的軍官率領約三千名士兵到參政院廣場，拒絕向尼古拉宣誓。尼古拉以大炮驅散他們，五名領袖被絞死，許多人流放西伯利亞。',{zoom:[12,20]});
E('navarino','res',[1827,10,20],'navar','gb fra rus ott egy','codr ibra','Battle of Navarino~納瓦里諾海戰;Greek War of Independence',
'Navarino','納瓦里諾海戰',
'The sultan has called in Muhammad Ali of Egypt, whose son Ibrahim is reconquering the Peloponnese. Britain, France and Russia send fleets to impose a truce. In Navarino Bay a shot is fired and within hours the Ottoman and Egyptian fleet is destroyed. It is the last major battle fought entirely by sailing ships.',
'蘇丹請埃及的穆罕默德‧阿里出兵，其子易卜拉欣正在收復伯羅奔尼撒。英、法、俄派艦隊前來迫使雙方停戰。納瓦里諾灣內槍聲一響，幾小時內鄂圖曼與埃及艦隊全毀。這是最後一場全由帆船進行的大海戰。',{zoom:[6,9],r:[r('gb','codr',[35.9,14.8],[36.3,19.5],'navar')]});
E('adrianople1829','res',[1829,9,14],'adrian','rus ott','dieb nich1','Russo-Turkish War (1828–1829)~俄土戰爭;Treaty of Adrianople (1829)~阿德里安堡條約',
'Russia marches to Adrianople','俄軍進抵阿德里安堡',
'Nicholas I declares war in 1828. The next year Diebitsch crosses the Balkan mountains and takes Adrianople, about 200 km from the capital. The sultan has to accept autonomy for Greece, Serbia, Moldavia and Wallachia, though he keeps formal rule.',
'尼古拉一世 1828 年宣戰。次年迪比奇越過巴爾幹山脈，攻占距首都約兩百公里的阿德里安堡。蘇丹被迫承認希臘、塞爾維亞、摩爾達維亞與瓦拉幾亞自治，但名義上仍是宗主。',{zoom:[9,14],r:[r('rus','dieb',[45.3,28],[44.12,27.26],[42.65,27.6],'adrian')]});
E('greece1830','res',[1830,2,3],'athens','gre ott gb fra rus','','London Protocol (1830)~倫敦議定書;London Conference of 1832~1832 年倫敦會議;Ioannis Kapodistrias~卡波季斯特里亞斯',
'An independent Greece','希臘獨立',
'Britain, France and Russia declare Greece an independent state. Its first governor, Kapodistrias, is murdered in 1831 and the powers send a 17-year-old Bavarian prince, Otto, as king. The kingdom holds only the south; most Greeks still live under the sultan.',
'英、法、俄宣布希臘為獨立國家。首任總督卡波季斯特里亞斯 1831 年遇刺，列強於是送來十七歲的巴伐利亞王子奧托為王。王國只有南部，多數希臘人仍受蘇丹統治。',{zoom:[8,12],set:to('gre','gree')});
E('algiers1830','res',[1830,7,5],'algiers','fra mag','char10','Invasion of Algiers in 1830~法軍入侵阿爾及爾',
'France takes Algiers','法國攻占阿爾及爾',
'The dey of Algiers once struck the French consul with a fly whisk in a quarrel over an unpaid debt. Charles X, unpopular at home, uses it as a reason for war. Algiers falls in three weeks, but conquering the country takes decades and costs a great many Algerian lives. The map shows the coast in French hands from now.',
'阿爾及爾的德伊曾為了一筆欠款，用蠅拂打了法國領事。在國內失去人心的查理十世以此開戰。阿爾及爾三週內陷落，但征服全境花了數十年，大量阿爾及利亞人喪生。本圖自此把沿海標為法國控制。',{zoom:[9,14],set:to('fra','alge'),r:[r('fra',['Bourmont','布爾蒙'],[43.12,5.93],[39.6,3.1],'algiers')]});
E('july1830','res',[1830,7,29],'paris','fra','char10 louph','July Revolution~七月革命;Liberty Leading the People~自由領導人民',
'Three days in July','光榮三日',
'Charles X dissolves parliament and muzzles the press. Parisians build barricades and in three days drive him out. The middle classes offer the crown to his cousin Louis Philippe, who calls himself king of the French, not king of France.',
'查理十世解散國會、箝制報刊。巴黎人築起街壘，三天就把他趕走。中產階級把王位交給堂親路易—腓力，他自稱「法國人的國王」，而非「法國國王」。',
{zoom:[12,20],works:[w('Liberty Leading the People (1830)','《自由領導人民》（1830）','Eugène Delacroix','德拉克羅瓦','Painted that autumn. A worker, a student and a street boy follow a bare-breasted Liberty over the dead. The new government bought it, then hid it as too inflammatory.','同年秋天所作。工人、學生與街頭少年跟著袒胸的自由女神跨過屍體。新政府買下它，又嫌它太煽動而收起來。','Liberty Leading the People')]});
E('belgium1830','res',[1830,10,4],'brux','bel ned','leo1','Belgian Revolution~比利時革命;Ten Days\' Campaign~十日戰役',
'Belgium breaks away','比利時獨立',
'On 25 August an opera about a rising against Spain sends a Brussels audience into the streets. Catholics and liberals both resent Dutch King William. After four days of street fighting his troops leave, and on 4 October Belgium declares independence. The Dutch invade in 1831 until a French army comes. The powers choose Leopold of Saxe-Coburg as king.',
'8 月 25 日，一齣描寫反抗西班牙的歌劇讓布魯塞爾觀眾衝上街頭。天主教徒與自由派都不滿荷蘭國王威廉。四天巷戰後荷軍撤走，10 月 4 日比利時宣布獨立。1831 年荷軍入侵，直到法軍前來才退。列強選薩克森—科堡的利奧波德為王。',{zoom:[5,8],set:to('bel','belg')});
E('poland1830','res',[1830,11,29],'warsaw','pol rus','nich1','November Uprising~十一月起義',
'Warsaw rises','華沙起義',
'Cadets in Warsaw fear that the tsar will send them against the French and Belgians. They attack the palace of his brother, and the city joins. In January 1831 the Polish parliament deposes Nicholas as king of Poland. That means war.',
'華沙的軍校生擔心沙皇派他們去打法國與比利時，於是攻擊沙皇兄長的宮殿，全城響應。1831 年 1 月，波蘭國會罷黜尼古拉的波蘭王位，戰爭由此開始。',{zoom:[8,12],set:to('pol','cpol')});
E('poland1831','res',[1831,9,8],'warsaw','rus pol','dieb nich1','November Uprising;Battle of Warsaw (1831)~華沙之戰（1831）;Battle of Grochów~格羅霍夫之戰;Étude Op. 10, No. 12 (Chopin)~蕭邦〈革命〉練習曲',
'Order in Warsaw','華沙陷落',
'The Poles hold the Russians at Grochów in February, but no power helps them. Diebitsch dies of cholera; his successor Paskevich storms Warsaw in September. Poland loses its constitution and its army, and thousands of Poles go into exile, many to Paris.',
'波蘭軍 2 月在格羅霍夫擋住俄軍，但沒有任何強國援助。迪比奇死於霍亂，繼任的帕斯克維奇 9 月攻入華沙。波蘭失去憲法與軍隊，數千人流亡，許多人去了巴黎。',
{zoom:[8,12],set:to('rus','cpol'),r:[r('rus',['Diebitsch, then Paskevich','迪比奇，後為帕斯克維奇'],[53.13,23.16],[52.2,22.3],'groch',[52.65,19.07],'warsaw')],works:[w('Étude in C minor, Op. 10 No. 12 (“Revolutionary”)','C 小調練習曲作品 10 之 12〈革命〉','Frédéric Chopin','蕭邦','Chopin was abroad when Warsaw fell. The study is traditionally linked to his grief, and carries the nickname “Revolutionary”.','華沙陷落時蕭邦人在國外。相傳這首練習曲寫出他的悲憤，因而有「革命」之名。','Étude Op. 10, No. 12 (Chopin)')]});
E('reform1832','res',{y:1832,m:6},'paris','fra gb','louph','June Rebellion~六月起義;Les Misérables~悲慘世界;Reform Act 1832~1832 年改革法案',
'Barricades in Paris, a vote in London','巴黎街壘，倫敦改革',
'On 5 and 6 June Paris republicans rise at a general’s funeral and are crushed; about 800 people are killed or hurt. In the same days the Reform Act becomes law in Britain. It abolishes tiny “rotten” boroughs and raises the number of voters by more than 60 per cent, to about 650,000. Reform, not revolution, becomes the British way.',
'6 月 5、6 日，巴黎共和派趁一位將軍出殯起事，遭到鎮壓，約八百人死傷。同一時間，英國《改革法案》生效，廢除人口稀少的「腐敗選區」，選民增加六成以上，達到約六十五萬人。英國選擇改革而非革命。',
{zoom:[9,16],works:[w('Les Misérables (1862)','《悲慘世界》（1862）','Victor Hugo','雨果','Hugo was caught between the barricades that night. Thirty years later he made this small, forgotten rising the climax of his novel. It is not the revolution of 1789, as many readers think.','當晚雨果就困在街壘之間。三十年後，他把這場被遺忘的小規模起義寫成小說高潮。許多讀者誤以為那是 1789 年大革命。','Les Misérables')]});
E('konya1832','res',[1832,12,21],'konya','egy ott','ibra mali','Egyptian–Ottoman War (1831–1833)~第一次土埃戰爭',
'Egypt turns on the sultan','埃及反攻蘇丹',
'Muhammad Ali wants Syria as payment for his help in Greece. Ibrahim takes Acre, Damascus and Aleppo, then beats the grand vizier near Konya. The road to Constantinople is open until Russian troops land to protect the sultan. By the peace of 1833 Egypt keeps Syria and Crete.',
'穆罕默德‧阿里要求以敘利亞酬謝他在希臘出兵。易卜拉欣攻下阿卡、大馬士革與阿勒坡，又在科尼亞附近擊敗大宰相。通往君士坦丁堡的路已經敞開，直到俄軍登陸保護蘇丹。1833 年議和，埃及保有敘利亞與克里特。',{zoom:[12,18],set:to('egy','syri pale cret'),r:[r('egy','ibra','cairo',[31.5,34.46],[32.92,35.07],[33.51,36.29],[36.2,37.16],[36.99,35.33],'konya')]});
E('carlist1833','res',{y:1833,y2:1835},'bilbao','car esp','zumal','First Carlist War~第一次卡洛斯戰爭;Tomás de Zumalacárregui~蘇馬拉卡雷吉',
'The Carlist war','卡洛斯戰爭',
'Ferdinand VII leaves his crown to his daughter Isabella, not yet three. His brother Carlos claims it in the name of old religion and local rights. The Basque country and Navarre rise for him under Zumalacárregui, who is mortally wounded before Bilbao in 1835.',
'斐迪南七世把王位傳給不滿三歲的女兒伊莎貝拉。弟弟卡洛斯以維護傳統信仰與地方權利為名爭位。巴斯克與納瓦拉在蘇馬拉卡雷吉率領下起兵，他 1835 年在畢爾包城下受致命傷。',{zoom:[7,11],set:to('car','basq')});
E('zoll1834','res',{y:1834,m:1,d:1},'nurem','pru ger','','Zollverein~德意志關稅同盟;Bavarian Ludwig Railway~巴伐利亞路德維希鐵路',
'Customs union and railway','關稅同盟與鐵路',
'Prussia gathers most German states, but not Austria, in a customs union: goods now move without tolls at every border. In December 1835 the first German steam railway opens between Nuremberg and Fürth. Trade is uniting Germany before politics does.',
'普魯士把多數德意志邦納入關稅同盟，奧地利不在其中，貨物從此不必在每道邊界繳稅。1835 年 12 月，德意志第一條蒸汽鐵路在紐倫堡與菲爾特之間通車。經濟比政治更早統一了德意志。',{zoom:[10,16]});
E('vergara','res',[1839,8,31],'verg','esp car','espar','Convention of Vergara~貝爾加拉協定;First Carlist War',
'The embrace of Vergara','貝爾加拉的擁抱',
'After six years the tired Carlist general Maroto makes peace with Espartero. The two embrace in front of their troops. The Basques are promised respect for their old rights, and Carlos goes into exile. Fighting in Catalonia ends in 1840.',
'打了六年，疲憊的卡洛斯派將領馬羅托與埃斯帕特羅議和，兩人在部隊面前擁抱。巴斯克人獲承諾保留舊有權利，卡洛斯流亡國外。加泰隆尼亞的戰事到 1840 年結束。',{zoom:[6,9],set:to('esp','basq')});
E('nezib1840','res',[1840,7,15],'nezib','egy ott gb aus rus pru','mali ibra','Egyptian–Ottoman War (1839–1841)~第二次土埃戰爭;Convention of London (1840)~倫敦公約',
'The powers send Egypt home','列強逼埃及退兵',
'The sultan attacks in 1839 and is crushed at Nezib; his fleet goes over to Egypt. Britain, Austria, Prussia and Russia step in at London in July 1840. British ships bombard Beirut and Acre, and Ibrahim has to leave Syria and Crete. In return his family rules Egypt by inheritance, until 1952.',
'蘇丹 1839 年進攻，在尼濟普慘敗，艦隊倒向埃及。1840 年 7 月，英、奧、普、俄在倫敦出面干預。英艦炮轟貝魯特與阿卡，易卜拉欣只得退出敘利亞與克里特。作為交換，他的家族世襲統治埃及，直到 1952 年。',{zoom:[13,19],set:to('ott','syri pale cret')});
E('famine1845','res',{y:1845,y2:1849},'skibb','gb','','Great Famine (Ireland)~愛爾蘭大饑荒;The Condition of the Working Class in England~英國工人階級狀況',
'The Irish famine','愛爾蘭大饑荒',
'A blight destroys the potato, the only food of the Irish poor, year after year. London trusts the market and grain is still shipped out. About a million people die and a million emigrate. Ireland still has fewer people today than before the famine.',
'馬鈴薯是愛爾蘭窮人的主食，枯萎病年復一年使它絕收。倫敦政府相信市場，穀物仍繼續外運。約一百萬人死亡，一百萬人移民。愛爾蘭人口至今仍低於饑荒之前。',
{zoom:[8,14],works:[w('The Condition of the Working Class in England (1845)','《英國工人階級狀況》（1845）','Friedrich Engels','恩格斯','Engels, a mill owner’s son, walked the slums of Manchester, where many Irish migrants lived, and wrote down what he saw.','工廠主之子恩格斯走遍曼徹斯特的貧民窟，那裡住著許多愛爾蘭移民，他寫下親眼所見。','The Condition of the Working Class in England')]});
E('cracow1846','res',{y:1846,m:11,d:16},'cracow','aus pol','','Kraków uprising~克拉科夫起義;Free City of Cracow',
'Kraków loses its freedom','克拉科夫失去自由',
'In February 1846 Polish patriots rise in Kraków, the last free scrap of Poland. Peasants in Galicia, who hate their landlords more than the Austrians, turn on the nobles and kill about a thousand. In November Austria annexes the city.',
'1846 年 2 月，波蘭愛國者在僅存的自由地克拉科夫起事。加利西亞農民痛恨地主更甚於奧地利人，反過來殺害約一千名貴族。11 月，奧地利併吞該城。',{zoom:[6,9],set:to('aus','krak')});
E('sonder1847','res',{y:1847,m:11},'bern','neu','','Sonderbund War~獨立聯盟戰爭',
'Switzerland’s last war','瑞士最後一場內戰',
'Seven Catholic cantons have formed a league against the liberal majority. General Dufour defeats them in 26 days and fewer than a hundred men die. In 1848 Switzerland becomes a federal state. Dufour later helps found the Red Cross.',
'七個天主教邦組成聯盟對抗自由派多數。迪富爾將軍二十六天就擊敗他們，死者不到一百人。1848 年瑞士成為聯邦國家。迪富爾日後參與創立紅十字會。',{zoom:[4,6]});
// ================= 1848
E('feb1848','y48',[1848,2,24],'paris','rev fra','louph lamart','French Revolution of 1848~1848 年法國革命;Sentimental Education~情感教育;The Communist Manifesto~共產黨宣言',
'Paris overthrows its king again','巴黎再度推翻國王',
'Bad harvests, unemployment and a ban on opposition banquets bring crowds onto the streets. Soldiers fire, killing dozens. Louis Philippe flees to England and the poet Lamartine proclaims a republic. All men get the vote. The news runs through Europe by railway and telegraph.',
'歉收、失業，加上政府禁止反對派宴會，群眾湧上街頭。士兵開槍打死數十人。路易—腓力逃往英國，詩人拉馬丁宣告共和，所有成年男子獲得選舉權。消息隨鐵路與電報傳遍歐洲。',
{zoom:[12,20],works:[w('The Communist Manifesto (February 1848)','《共產黨宣言》（1848 年 2 月）','Karl Marx and Friedrich Engels','馬克思與恩格斯','Printed in London in the very week of the Paris rising. It had almost no influence on the events of 1848; its fame came later.','巴黎起事的同一時期在倫敦付印。它對 1848 年的事件幾乎毫無影響，名聲是後來才有的。','The Communist Manifesto',['A spectre is haunting Europe—the spectre of communism.','一個幽靈，共產主義的幽靈，在歐洲遊蕩。']),
 w('Sentimental Education (1869)','《情感教育》（1869）','Gustave Flaubert','福樓拜','Flaubert saw the February days himself. His hero drifts through the revolution thinking of a love affair.','福樓拜親眼見過二月革命。他的主角滿腦子戀情，漫不經心地穿過革命現場。','Sentimental Education')]});
E('march1848','y48',[1848,3,13],'vienna','aus pru rev','metter','Revolutions of 1848 in the Austrian Empire~奧地利帝國 1848 年革命;German revolutions of 1848–1849~德意志 1848 年革命;Klemens von Metternich~梅特涅',
'Metternich flees; Berlin builds barricades','梅特涅出逃，柏林築街壘',
'On 13 March crowds in Vienna force Metternich out after nearly 40 years; he escapes to England. On 18 March fighting breaks out in Berlin and about 300 people die. King Frederick William IV has to bow before the bodies and promise a constitution.',
'3 月 13 日，維也納群眾逼走掌權近四十年的梅特涅，他逃往英國。3 月 18 日柏林爆發巷戰，約三百人死亡。國王腓特烈‧威廉四世被迫向死者致哀，並答應立憲。',{zoom:[10,16]});
E('milan1848','y48',[1848,3,22],'milan','rev sar aus','radet chalb manin','Five Days of Milan~米蘭五日;First Italian War of Independence~第一次義大利獨立戰爭;Republic of San Marco~聖馬可共和國',
'Five days of Milan','米蘭五日',
'In five days of street fighting Milan drives out Radetzky’s garrison. Venice, led by Manin, proclaims a republic on the same day. Charles Albert of Piedmont declares war on Austria and Lombardy votes to join him. The Austrian army holds on in its four fortresses around Verona.',
'米蘭人巷戰五天，趕走拉德茨基的守軍。同一天，威尼斯在馬寧領導下宣布成立共和國。皮埃蒙特的卡洛‧阿爾貝托向奧地利宣戰，倫巴底投票決定加入。奧軍退守維洛納一帶的四座要塞。',{zoom:[5,8],set:{...to('sar','lomb'),...to('rev','vene')},r:[r('sar','chalb','turin',[45.13,8.45],[45.13,10.02],[45.35,10.72])]});
E('frankf1848','y48',[1848,5,18],'frankf','ger pru rev','','Frankfurt Parliament~法蘭克福國民議會;Revolutions of 1848~1848 年革命',
'A German parliament','德意志國民議會',
'Elected deputies from all the German states meet in St Paul’s Church in Frankfurt to write a constitution for one Germany. They argue for months about whether Austria belongs. In April 1849 they offer the crown to the king of Prussia, and he refuses a crown from the people. Prussian troops crush the last risings that summer.',
'德意志各邦選出的代表在法蘭克福聖保羅教堂開會，要為統一的德意志制憲。他們為奧地利是否算在內爭論數月。1849 年 4 月，他們把皇冠獻給普魯士國王，國王拒絕來自人民的皇冠。當年夏天，普軍鎮壓最後的起事。',{zoom:[8,13]});
E('june1848','y48',[1848,6,23],'paris','fra rev','nap3','June Days uprising~六月起義（1848）;French Revolution of 1848;Napoleon III~拿破崙三世',
'The June Days','六月起義',
'The republic closes the workshops that gave work to the unemployed. Eastern Paris rises, and General Cavaignac retakes it street by street. More than 10,000 people are killed or wounded. In December frightened voters elect a famous name as president: Louis-Napoléon Bonaparte, nephew of the emperor.',
'共和政府關閉收容失業者的國家工場。巴黎東部起事，卡芬雅克將軍逐街奪回，死傷超過一萬人。12 月，受驚的選民把一個響亮的姓氏選為總統：皇帝的姪子路易—拿破崙‧波拿巴。',{zoom:[10,16]});
E('custoza1848','y48',[1848,7,25],'custoza','aus sar','radet chalb','Battle of Custoza (1848)~庫斯托扎之戰（1848）;First Italian War of Independence',
'Radetzky wins at Custoza','拉德茨基在庫斯托扎得勝',
'The 81-year-old Radetzky, reinforced, breaks the Piedmontese lines and takes back Milan in August. Johann Strauss writes the Radetzky March for him. Venice alone holds out, under siege.',
'八十一歲的拉德茨基得到增援，突破皮埃蒙特軍的防線，8 月收復米蘭。老約翰‧史特勞斯為他寫下〈拉德茨基進行曲〉。只剩威尼斯在圍城中堅守。',{zoom:[5,8],set:to('aus','lomb'),r:[r('aus','radet',[45.44,10.99],'custoza',[45.13,10.02],'milan')]});
E('romerep1849','y48',[1849,2,9],'rome','rev','mazz garib','Roman Republic (1849–1850)~羅馬共和國;Giuseppe Mazzini~馬志尼',
'A republic in Rome','羅馬共和國',
'Pope Pius IX refuses to fight Austria. His minister is stabbed to death and he flees in disguise. An elected assembly ends his worldly power and proclaims a Roman Republic. Mazzini comes to lead it, Garibaldi to defend it.',
'教宗庇護九世拒絕對奧作戰。他的大臣遭刺死，教宗喬裝出逃。民選議會廢除教宗的世俗權力，宣告羅馬共和國成立。馬志尼前來領導，加里波底前來防守。',{zoom:[6,9],set:to('rev','lazi umbr roma')});
E('novara1849','y48',[1849,3,23],'novara','aus sar','radet chalb vem2','Battle of Novara (1849)~諾瓦拉之戰;First Italian War of Independence',
'Novara: a king gives up','諾瓦拉：國王退位',
'Charles Albert breaks the truce and is beaten in days. That night he abdicates in favour of his son Victor Emmanuel II. Of all the Italian rulers only Piedmont keeps its constitution of 1848, and exiles from the whole peninsula gather there.',
'卡洛‧阿爾貝托撕毀停戰協定，幾天內便告失敗。當晚他讓位給兒子維托里奧‧埃馬努埃萊二世。義大利各邦中，只有皮埃蒙特保留 1848 年的憲法，全半島的流亡者都聚集到那裡。',{zoom:[4,6],r:[r('aus','radet','milan',[45.185,9.155],[45.32,8.86],'novara')]});
E('hungary1849','y48',[1849,4,14],'debre','hun aus','kossu gorge fjos','Hungarian Revolution of 1848~匈牙利 1848 年革命;Lajos Kossuth~科蘇特;Sándor Petőfi~裴多菲',
'Hungary declares independence','匈牙利宣布獨立',
'In March 1848 Hungary wins its own government. The new emperor, 18-year-old Franz Joseph, tries to take it back, and Austria also uses Croats, Serbs and Romanians who fear Magyar rule. Görgei’s army drives the Austrians out in the spring of 1849, and at Debrecen parliament dethrones the Habsburgs.',
'1848 年 3 月，匈牙利爭得自己的政府。新即位、十八歲的皇帝法蘭茲‧約瑟夫想收回，奧地利還動員害怕馬扎爾人統治的克羅埃西亞人、塞爾維亞人與羅馬尼亞人。1849 年春，格爾蓋伊的軍隊趕走奧軍，國會在德布勒森宣布廢黜哈布斯堡王朝。',
{zoom:[6,10],set:to('hun','hung tran'),r:[r('hun','gorge',[47.9,20.37],[47.6,19.35],[47.78,19.13],[47.75,18.13])],works:[w('National Song (15 March 1848)','〈民族之歌〉（1848 年 3 月 15 日）','Sándor Petőfi','裴多菲','The poem that opened the revolution in Pest. Petőfi, 26, vanished in battle in Transylvania in July 1849.','這首詩揭開佩斯革命的序幕。1849 年 7 月，二十六歲的裴多菲在外西凡尼亞的戰役中失蹤。','Nemzeti dal~民族之歌')]});
E('romefall1849','y48',[1849,7,3],'rome','fra rev','garib mazz nap3','Roman Republic (1849–1850);Giuseppe Garibaldi~加里波底',
'French bayonets restore the pope','法軍替教宗復位',
'To please Catholic voters, President Bonaparte sends an army against another republic. Garibaldi beats it back in April, but after a month’s siege the French enter Rome. A French garrison will stay almost without a break until 1870. Austria restores papal rule in the Romagna and the Marche.',
'波拿巴總統為討好天主教選民，出兵攻打另一個共和國。4 月加里波底把法軍擊退，但一個月圍城後，法軍進入羅馬，此後駐軍幾乎不間斷，直到 1870 年。奧軍則在羅馬涅與馬爾凱恢復教宗統治。',{zoom:[5,8],set:to('ita','lazi umbr roma'),r:[r('fra',['Oudinot','烏迪諾'],[42.09,11.79],'rome')]});
E('vilagos1849','y48',[1849,8,13],'vilagos','rus aus hun','nich1 gorge kossu fjos','Surrender at Világos~維拉戈什投降;Hungarian Revolution of 1848;The 13 Martyrs of Arad~阿拉德十三烈士',
'The tsar crushes Hungary','沙皇鎮壓匈牙利',
'Franz Joseph asks Nicholas I for help and some 200,000 Russians cross the Carpathians. Görgei lays down his arms to the Russians, not the Austrians. Kossuth escapes to Turkey. On 6 October Austria executes thirteen generals at Arad and the former prime minister in Pest.',
'法蘭茲‧約瑟夫向尼古拉一世求援，約二十萬俄軍越過喀爾巴阡山。格爾蓋伊向俄軍而非奧軍投降，科蘇特逃往土耳其。10 月 6 日，奧地利在阿拉德處決十三名將領，並在佩斯處決前首相。',{zoom:[7,11],set:to('aus','hung tran'),r:[r('rus',['Paskevich','帕斯克維奇'],[49.4,21.7],[48.1,20.78],'debre')]});
E('venice1849','y48',[1849,8,22],'venice','aus rev','manin radet pepe','Republic of San Marco;Daniele Manin~馬寧',
'Venice is the last to fall','威尼斯最後陷落',
'Bombarded, hungry and struck by cholera, Venice gives up after more than a year. Manin goes into exile in Paris. Almost everywhere the old rulers are back. But serfdom in the Austrian lands is gone for good, and the idea of the nation is not.',
'遭炮轟、斷糧又爆發霍亂，威尼斯堅持一年多後投降，馬寧流亡巴黎。舊統治者幾乎全數回歸，但奧地利領土上的農奴義務永遠廢除了，民族國家的理想也留了下來。',{zoom:[4,6],set:to('aus','vene')});
E('coup1851','y48',[1851,12,2],'paris','fra','nap3','1851 French coup d\'état~1851 年法國政變;The Eighteenth Brumaire of Louis Bonaparte~路易‧波拿巴的霧月十八日',
'The nephew’s coup','姪子的政變',
'The constitution forbids a second term, so the president sends soldiers to arrest the deputies, on the anniversary of Austerlitz. Resistance costs a few hundred lives and thousands are deported. Victor Hugo flees. A year later the president is Emperor Napoleon III.',
'憲法禁止總統連任，他便在奧斯特里茨戰役紀念日派兵逮捕議員。反抗者數百人喪生，數千人遭流放，雨果逃亡國外。一年後，總統成為皇帝拿破崙三世。',
{zoom:[12,20],works:[w('The Eighteenth Brumaire of Louis Bonaparte (1852)','《路易‧波拿巴的霧月十八日》（1852）','Karl Marx','馬克思','Marx compares the nephew with the uncle. He is explaining how class conflict let a mediocre man play the hero.','馬克思拿姪子與伯父相比，說明階級鬥爭如何讓一個平庸人物扮演英雄。','The Eighteenth Brumaire of Louis Bonaparte',['the first time as tragedy, the second time as farce','第一次是悲劇，第二次是鬧劇'])]});
// ================= Crimea and unification
E('sinope1853','uni',[1853,11,30],'sinop','rus ott','nich1','Crimean War~克里米亞戰爭;Battle of Sinop~錫諾普海戰',
'Russia moves on the Danube','俄軍進占多瑙河兩公國',
'Nicholas I claims to protect all Orthodox Christians under the sultan. In July his troops occupy Moldavia and Wallachia, and in October the sultan declares war. A Russian squadron with explosive shells burns an Ottoman one at Sinope. The British and French press calls it a massacre.',
'尼古拉一世自稱有權保護蘇丹治下所有東正教徒。7 月俄軍占領摩爾達維亞與瓦拉幾亞，10 月蘇丹宣戰。俄國艦隊以爆裂彈在錫諾普燒毀鄂圖曼分艦隊，英法報紙稱之為屠殺。',{zoom:[10,16],set:to('rus','wall mold'),r:[r('rus',['Nakhimov','納希莫夫'],'sevas','sinop')]});
E('princip1854','uni',{y:1854,m:8},'varna','gb fra ott rus aus','raglan nap3','Crimean War;Franz Joseph I of Austria~法蘭茲‧約瑟夫一世',
'The allies come east','英法聯軍東來',
'Britain and France go to war in March 1854 to keep Russia away from the Straits. Austria also threatens, and Russia pulls out of the Danube principalities; Austrian troops occupy them by agreement with the sultan. Cholera kills thousands in the allied camp at Varna. Having no enemy left there, the allies sail for the Crimea.',
'1854 年 3 月，英法為阻止俄國靠近海峽而參戰。奧地利也出言威脅，俄國於是撤出多瑙河兩公國，奧軍依與蘇丹的協議進駐。聯軍在瓦爾納的營地爆發霍亂，數千人死亡。當地已無敵人，聯軍轉往克里米亞。',{zoom:[10,16],set:to('aus','wall mold')});
E('alma1854','uni',[1854,9,20],'alma','gb fra ott rus','raglan','Battle of the Alma~阿爾馬河之戰',
'The Alma','阿爾馬河之戰',
'About 60,000 allied soldiers land without tents and march on the naval base of Sevastopol. They storm the Russian position above the River Alma. Had they gone straight on they might have taken the city; they march around it and settle down to a siege.',
'約六萬聯軍不帶帳篷就登陸，向海軍基地塞瓦斯托波爾進軍，並攻下俄軍在阿爾馬河岸的陣地。若一鼓作氣，也許能直取城市；他們卻繞到南面，展開圍城。',{grp:'crimea',zoom:[2,3.4],r:[r('gb',['Raglan and Saint-Arnaud','拉格倫與聖阿爾諾'],[45.13,33.35],'alma',[44.72,33.72],'balak')]});
E('balaclava','uni',[1854,10,25],'balak','rus gb fra ott','raglan','Charge of the Light Brigade~輕騎兵衝鋒;The Charge of the Light Brigade (poem)~輕騎兵進擊',
'The Charge of the Light Brigade','輕騎兵衝鋒',
'The Russians try to cut the British supply port. Through a badly worded order, some 670 light cavalry ride down a valley with guns on three sides. About 110 are killed. The port is saved, and the mistake becomes a legend.',
'俄軍企圖切斷英軍的補給港。因為一道含糊的命令，約六百七十名輕騎兵衝進三面都是大炮的山谷，約一百一十人陣亡。港口保住了，錯誤則成了傳奇。',
{grp:'crimea',zoom:[1.2,2],works:[w('The Charge of the Light Brigade (December 1854)','〈輕騎兵進擊〉（1854 年 12 月）','Alfred, Lord Tennyson','丁尼生','The poet laureate wrote it soon after reading the newspaper report. It praises the men and admits the blunder.','桂冠詩人讀了報導後不久便寫下此詩，讚頌士兵，也承認有人犯了大錯。','The Charge of the Light Brigade (poem)',['Theirs not to reason why, / Theirs but to do and die:','他們不問緣由，他們只管赴死：'])]});
E('nightingale','uni',{y:1854,m:11},'scut','gb','night','Florence Nightingale~南丁格爾',
'Nightingale at Scutari','南丁格爾在斯庫塔里',
'Reports by telegraph in The Times tell the British public that their wounded lie in filth. Florence Nightingale arrives at Scutari with 38 nurses. In this war far more soldiers die of disease than of wounds, and she proves it with statistics that reform the army.',
'《泰晤士報》的戰地報導讓英國大眾知道傷兵躺在汙穢之中。南丁格爾帶三十八名護士抵達斯庫塔里。這場戰爭中病死的士兵遠多於戰死，她用統計證明這一點，促成軍隊改革。',{zoom:[8,14]});
E('sevast1855','uni',[1855,9,8],'sevas','fra gb sar ott rus','totl macma','Siege of Sevastopol (1854–1855)~塞瓦斯托波爾圍城戰;Sevastopol Sketches~塞瓦斯托波爾故事',
'Sevastopol falls','塞瓦斯托波爾陷落',
'The siege lasts 11 months in trenches that foreshadow 1914. Piedmont sends troops to earn a seat at the peace table. On 8 September the French storm the Malakoff bastion, and the Russians burn the city and leave. Nicholas I has died in March; his son Alexander II wants peace.',
'圍城持續十一個月，壕溝戰預示了 1914 年。皮埃蒙特也派兵，以換取和會席位。9 月 8 日法軍攻下馬拉霍夫堡壘，俄軍焚城撤離。尼古拉一世已在 3 月去世，兒子亞歷山大二世希望議和。',
{grp:'crimea',zoom:[1.2,2],works:[w('Sevastopol Sketches (1855)','《塞瓦斯托波爾故事》（1855）','Leo Tolstoy','托爾斯泰','Tolstoy, 26, served as an artillery officer in the city. These reports made his name, and he says their hero is truth.','二十六歲的托爾斯泰在城中擔任炮兵軍官。這些報導使他成名，他說故事的主角是「真實」。','Sevastopol Sketches')]});
E('paris1856','uni',[1856,3,30],'paris','fra gb rus ott aus sar','nap3 alex2 cavour','Treaty of Paris (1856)~巴黎條約（1856）;Crimean War',
'The Peace of Paris','巴黎和約',
'Russia gives the strip of Bessarabia by the Danube mouth back to Moldavia and may keep no warships on the Black Sea. The principalities return to the sultan’s suzerainty under the powers’ guarantee. The real loser is Austria: it has angered Russia and stands alone.',
'俄國把多瑙河口旁的比薩拉比亞南部交還摩爾達維亞，也不得在黑海保有軍艦。兩公國重歸蘇丹宗主權下，由列強保證。真正的輸家是奧地利：它得罪了俄國，從此孤立。',{zoom:[11,18],set:to('ott','wall mold sbes')});
E('plomb1858','uni',[1858,7,21],'plomb','fra sar','cavour nap3','Plombières Agreement~普隆比耶爾協議;Camillo Benso, Count of Cavour~加富爾',
'A secret deal at a spa','溫泉小鎮密約',
'Napoleon III meets Cavour in secret. France will help drive Austria from northern Italy if Austria can be made to look the attacker. In return France will get Savoy and Nice. The next April Austria sends Piedmont an ultimatum and walks into the trap.',
'拿破崙三世祕密會見加富爾：只要讓奧地利看起來像侵略者，法國就協助把它趕出北義，報酬是薩伏依與尼斯。隔年 4 月，奧地利向皮埃蒙特發出最後通牒，正中圈套。',{zoom:[6,10]});
E('romania1859','uni',[1859,2,5],'bucha','rom ott','cuza','Unification of Moldavia and Wallachia~摩爾達維亞與瓦拉幾亞合併;Alexandru Ioan Cuza~庫扎',
'Romania by double election','雙重選舉造就羅馬尼亞',
'The powers want Moldavia and Wallachia kept apart, each with its own prince. The two assemblies obey the letter of the rule and elect the same man, Alexandru Ioan Cuza. The united principality still pays tribute to the sultan. In 1866 Cuza is forced out and a Hohenzollern prince, Carol, replaces him.',
'列強要摩爾達維亞與瓦拉幾亞分立，各有君主。兩地議會照章行事，卻選出同一個人：庫扎。統一後的公國仍向蘇丹納貢。1866 年庫扎被迫下台，由霍亨索倫家族的卡羅爾接任。',{zoom:[7,11],set:to('rom','wall mold sbes')});
E('magenta1859','uni',[1859,6,4],'magenta','fra sar aus','nap3 macma vem2','Battle of Magenta~馬真塔之戰;Second Italian War of Independence~第二次義大利獨立戰爭',
'Magenta','馬真塔之戰',
'French troops reach the front by railway, the first use on such a scale. The Austrians, slow to attack Turin, are pushed back at Magenta, and Napoleon III and Victor Emmanuel ride into Milan. A new purple-red dye is named after the battle.',
'法軍搭鐵路趕赴前線，如此大規模的運用是首次。奧軍進攻都靈遲緩，在馬真塔被擊退，拿破崙三世與維托里奧‧埃馬努埃萊騎馬進入米蘭。一種新的紫紅色染料以此役命名。',{grp:'it59',zoom:[4,6],r:[r('fra','nap3',[44.41,8.93],[44.91,8.62],[45.32,8.42],'magenta','milan')]});
E('solferino','uni',[1859,6,24],'solfer','fra sar aus','nap3 vem2 fjos','Battle of Solferino~索爾費里諾之戰;Armistice of Villafranca~維拉弗蘭卡停戰;A Memory of Solferino~索爾費里諾回憶錄',
'Solferino, and a memory','索爾費里諾與一段回憶',
'Some 300,000 men fight for a day on the hills south of Lake Garda and about 40,000 are killed, wounded or missing. Shocked by the cost, and wary of Prussia, Napoleon III makes peace behind his ally’s back. Austria gives up Lombardy but keeps Venetia. Cavour resigns in fury.',
'約三十萬人在加爾達湖以南的丘陵激戰一天，約四萬人死傷或失蹤。拿破崙三世震驚於代價，又顧忌普魯士，背著盟友議和。奧地利交出倫巴底，但保住威尼西亞。加富爾憤而辭職。',
{grp:'it59',zoom:[4,6],set:to('sar','lomb'),r:[r('fra','nap3','milan',[45.54,10.22],'solfer')],works:[w('A Memory of Solferino (1862)','《索爾費里諾回憶錄》（1862）','Henry Dunant','杜南','A Swiss businessman who happened to be there nursed the wounded with the women of Castiglione. His book led to the Red Cross and the first Geneva Convention of 1864.','這位瑞士商人恰巧在場，與卡斯蒂廖內的婦女一起照顧傷兵。此書促成紅十字會與 1864 年第一個日內瓦公約。','A Memory of Solferino')]});
E('plebis1860','uni',{y:1860,m:3},'floren','sar ita fra','cavour vem2 nap3','United Provinces of Central Italy~中義聯合省;Treaty of Turin (1860)~都靈條約',
'Central Italy joins; Savoy and Nice are paid','中義併入，薩伏依與尼斯割讓',
'When the war began, crowds had driven out the rulers of Tuscany, Parma and Modena and the pope’s men in the Romagna. In March 1860 they vote to join Piedmont. Napoleon III agrees for his price: Savoy and Nice go to France after a vote that few think was fair. Garibaldi, born in Nice, never forgives Cavour.',
'戰爭爆發時，民眾已趕走托斯卡尼、帕爾馬、摩德納的君主，以及教宗在羅馬涅的官員。1860 年 3 月，他們投票併入皮埃蒙特。拿破崙三世同意，但要收取代價：薩伏依與尼斯在一場少有人認為公正的投票後歸法國。生於尼斯的加里波底終身不原諒加富爾。',{zoom:[7,11],set:{...to('sar','tusc mode roma'),...to('fra','savo')}});
E('thousand','uni',[1860,5,15],'calata','sar ita','garib','Expedition of the Thousand~千人遠征;Battle of Calatafimi~卡拉塔菲米之戰',
'The Thousand land in Sicily','千人軍登陸西西里',
'Garibaldi leaves Quarto at night with about a thousand volunteers in red shirts and two borrowed steamers. They land at Marsala, beat a Bourbon force at Calatafimi and take Palermo by the end of the month with the help of its people. By late July almost all Sicily is his.',
'加里波底帶著約一千名紅衫志願兵，趁夜從夸爾托乘兩艘蒸汽船出發。他們在馬爾薩拉登陸，於卡拉塔菲米擊敗波旁軍，月底在居民協助下攻占巴勒莫。到 7 月底，西西里幾乎全歸他掌握。',{grp:'thou',zoom:[6,9],set:to('sar','sici'),r:[r('sar','garib','quarto',[42.44,11.12],[38.6,11.6],'marsala','calata','palermo')]});
E('naples1860','uni',[1860,9,7],'naples','sar ita','garib','Expedition of the Thousand;Giuseppe Garibaldi',
'Garibaldi enters Naples by train','加里波底搭火車進那不勒斯',
'He crosses the Straits of Messina and marches north while the Bourbon army melts away. King Francis II withdraws behind the Volturno, and Garibaldi arrives in Naples ahead of his troops, on a train, to a delirious welcome.',
'他渡過墨西拿海峽北上，波旁軍土崩瓦解。國王法蘭切斯科二世退到沃爾圖諾河後方。加里波底甩開自己的部隊，搭火車進入那不勒斯，受到狂熱歡迎。',{grp:'thou',zoom:[6,9],set:to('sar','napl'),r:[r('sar','garib','palermo',[38.19,15.55],[38.11,15.65],[39.3,16.25],[40.35,15.6],'naples')]});
E('teano1860','uni',[1860,10,26],'teano','sar ita','garib vem2 cavour','Battle of Castelfidardo~卡斯泰爾菲達多之戰;Battle of the Volturno~沃爾圖諾河之戰;Expedition of the Thousand',
'“I greet the first King of Italy”','「向義大利首位國王致敬」',
'Cavour fears that Garibaldi will march on Rome and bring France into war. So the royal army goes south itself, beats the pope’s volunteers at Castelfidardo and takes Umbria and the Marche, leaving Rome alone. At Teano Garibaldi hands the king half of Italy, and sails home with a bag of seed.',
'加富爾擔心加里波底進軍羅馬、引來法國參戰，於是派國王的軍隊南下，在卡斯泰爾菲達多擊敗教宗的志願軍，占領翁布里亞與馬爾凱，獨獨避開羅馬。加里波底在泰阿諾把半個義大利交給國王，然後帶著一袋種子回家。',{grp:'thou',zoom:[6,9],set:to('sar','umbr'),r:[r('sar',['Cialdini, with the king','恰爾迪尼與國王'],[44.06,12.57],'castelf',[42.46,14.21],'teano'),r('sar','garib','naples','voltur','teano')]});
E('serfs1861','uni',[1861,3,3],'stpet','rus','alex2','Emancipation reform of 1861~1861 年農奴改革',
'The tsar frees the serfs','沙皇解放農奴',
'Defeat in the Crimea has shown how backward Russia is. Alexander II frees more than 23 million serfs. They may buy land, at prices set too high, and will go on paying for decades. It is the largest single act of liberation of its time, and it leaves the peasants angry.',
'克里米亞的失敗暴露了俄國的落後。亞歷山大二世解放兩千三百多萬農奴。他們可以買地，但定價過高，要付上數十年。這是當時規模最大的一次解放，農民卻仍滿腔怨氣。',{zoom:[14,22]});
E('italy1861','uni',[1861,3,17],'turin','sar','vem2 cavour','Proclamation of the Kingdom of Italy~義大利王國宣告成立;The Leopard~豹',
'The Kingdom of Italy','義大利王國',
'A parliament in Turin proclaims Victor Emmanuel king of Italy. Venice is still Austrian and Rome still the pope’s. Cavour dies in June, aged 50. In the south a peasant revolt, called banditry by the new state, takes years and thousands of lives to put down.',
'都靈的國會宣告維托里奧‧埃馬努埃萊為義大利國王。威尼斯仍屬奧地利，羅馬仍屬教宗。加富爾 6 月去世，年僅五十。南方農民起事，被新國家稱為「匪亂」，花了數年、死了數千人才平定。',
{zoom:[8,13],works:[w('The Leopard (1958)','《豹》（1958）','Giuseppe Tomasi di Lampedusa','蘭佩杜薩','A Sicilian prince watches Garibaldi’s men land and his own class give way to the newly rich. His nephew Tancredi joins the red shirts, and explains that if everything is to stay as it is, everything will have to change.','一位西西里親王看著加里波底的部隊登陸，自己的階級讓位給新富。外甥坦克雷迪加入紅衫軍，並解釋說：若要一切維持原樣，一切就得改變。','The Leopard')]});
E('iron1862','uni',[1862,9,30],'berlin','pru','bism will1','Blood and Iron (speech)~鐵與血演說;Otto von Bismarck~俾斯麥',
'Iron and blood','鐵與血',
'King Wilhelm I wants a bigger army and parliament will not pay. He appoints Bismarck, who tells the deputies that the great questions of the day will not be settled by speeches and majority votes. For four years he collects taxes without a legal budget.',
'國王威廉一世想擴軍，議會不肯撥款。他任命俾斯麥為首相。俾斯麥告訴議員：當代重大問題不是靠演說與多數決解決的。此後四年，他在沒有合法預算的情況下照樣收稅。',
{zoom:[10,16],works:[w('Speech to the budget committee, 30 September 1862','預算委員會演說（1862 年 9 月 30 日）','Otto von Bismarck','俾斯麥','He said “iron and blood”. Newspapers and later books turned it round to “blood and iron”.','他說的是「鐵與血」，後來的報紙與書籍把次序顛倒成「血與鐵」。','Blood and Iron (speech)')]});
E('jan1863','uni',[1863,1,22],'warsaw','pol rus','alex2 bism','January Uprising~一月起義',
'Poland rises once more','波蘭再度起義',
'Russia tries to draft young Polish nationalists into its army, and they take to the forests. There is no front, only hundreds of small fights, and the Russians hold the towns throughout. Bismarck offers the tsar help. By 1864 the leaders are hanged, tens of thousands sent to Siberia and even the name of Poland is removed.',
'俄國想把年輕的波蘭民族主義者抓去當兵，他們遁入森林。這場起義沒有戰線，只有數百次小規模戰鬥，城鎮始終由俄軍控制。俾斯麥主動協助沙皇。到 1864 年，領袖被絞死，數萬人流放西伯利亞，連「波蘭」之名都遭取消。',{zoom:[8,12]});
E('dybbol1864','uni',[1864,4,18],'dybbol','pru aus den','bism will1','Second Schleswig War~第二次什勒斯維希戰爭;Battle of Dybbøl~迪博爾之戰;Treaty of Vienna (1864)~維也納條約（1864）;Gastein Convention~加施泰因協定',
'War for Schleswig-Holstein','什勒斯維希—霍爾斯坦之戰',
'Schleswig and Holstein belong to the Danish king but not to Denmark, and Holstein is German. When Denmark tries to absorb Schleswig, Bismarck gets Austria to join Prussia in a war. The Prussians storm the lines of Dybbøl in April. Denmark gives up both duchies in October, about two fifths of its land. Prussia runs Schleswig and Austria Holstein, a sure source of quarrels.',
'什勒斯維希與霍爾斯坦屬於丹麥國王，卻不屬於丹麥國，而霍爾斯坦是德意志領土。丹麥企圖併入什勒斯維希時，俾斯麥拉奧地利與普魯士一同開戰。4 月普軍攻破迪博爾防線。10 月丹麥放棄兩公國，約失去五分之二的土地。普魯士管什勒斯維希，奧地利管霍爾斯坦，注定要起爭執。',{zoom:[4,6],set:{...to('pru','schl'),...to('aus','hols')},r:[r('pru',['Prince Friedrich Karl','腓特烈‧卡爾親王'],[54.32,10.13],[54.6,9.7],'dybbol')]});
E('konig1866','uni',[1866,7,3],'konig','pru aus','moltke bism will1 bened','Austro-Prussian War~普奧戰爭;Battle of Königgrätz~柯尼格雷茨之戰',
'Königgrätz','柯尼格雷茨之戰',
'Bismarck wins Italy as an ally and picks the quarrel over Holstein. Moltke sends three armies into Bohemia by five railways. Benedek’s Austrians fight well until the Crown Prince arrives on their flank after noon. Prussian breech-loading rifles fire far faster than Austrian muzzle-loaders. The war is decided in seven weeks.',
'俾斯麥與義大利結盟，再以霍爾斯坦問題挑起爭端。毛奇用五條鐵路把三個軍團送進波希米亞。貝內德克的奧軍奮戰，直到午後普魯士王儲的部隊出現在側翼。普軍的後膛槍射速遠勝奧軍的前膛槍。七週內戰爭結束。',{grp:'w66',zoom:[4,6.5],r:[r('pru',['First Army and Army of the Elbe','第一軍團與易北河軍團'],[51.05,13.74],[50.55,15.0],[50.44,15.35],'konig'),r('pru',['Crown Prince Frederick','腓特烈王儲'],[50.47,17.33],[50.42,16.16],'konig')]});
E('lissa1866','uni',[1866,7,20],'lissa','aus sar','tegett garib','Battle of Custoza (1866)~庫斯托扎之戰（1866）;Battle of Lissa (1866)~利薩海戰;Third Italian War of Independence~第三次義大利獨立戰爭',
'Italy loses twice and wins Venetia','義大利兩戰皆敗卻得威尼西亞',
'Austria beats the Italian army at Custoza on 24 June and the Italian fleet off Lissa, the first battle between ironclad fleets, where Tegetthoff rams and sinks the Re d’Italia. It does not matter: Prussia has won. Austria hands Venetia to Napoleon III, who passes it on to Italy in October.',
'6 月 24 日奧軍在庫斯托扎擊敗義大利陸軍，又在利薩外海擊敗其艦隊。這是首次鐵甲艦隊對戰，特格特霍夫撞沉「義大利國王號」。但這都不要緊，因為普魯士已經得勝。奧地利把威尼西亞交給拿破崙三世，10 月再轉交義大利。',{grp:'w66',zoom:[7,11],set:to('sar','vene'),r:[r('aus','tegett',[44.87,13.85],[43.9,14.9],'lissa')]});
E('prague1866','uni',[1866,8,23],'prague','pru aus ger','bism will1','Peace of Prague (1866)~布拉格和約;North German Confederation~北德意志邦聯;Kingdom of Hanover~漢諾威王國',
'Austria is shut out of Germany','奧地利被逐出德意志',
'Bismarck stops his king from taking Austrian land. Instead Prussia annexes the states that had sided with Austria: Hanover, Hesse-Kassel, Nassau and Frankfurt, and also Schleswig and Holstein. The states north of the Main join a North German Confederation under Prussia. The four southern states stay independent but sign secret alliances.',
'俾斯麥勸阻國王奪取奧地利土地，改而併吞曾站在奧地利一邊的漢諾威、黑森—卡塞爾、拿騷與法蘭克福，以及什勒斯維希與霍爾斯坦。美茵河以北各邦加入普魯士領導的北德意志邦聯。南方四邦保持獨立，但簽下祕密盟約。',{zoom:[8,13],set:to('pru','hann hess hols schl saxo')});
E('lux1867','uni',[1867,5,11],'london','gb pru fra neu','bism nap3','Treaty of London (1867)~倫敦條約（1867）;Luxembourg Crisis~盧森堡危機',
'Luxembourg is made neutral','盧森堡中立',
'Napoleon III tries to buy Luxembourg from the Dutch king as a reward for staying out of the war. German opinion explodes and war looks near. The powers settle it in London: the duchy keeps the Dutch king as grand duke but is neutral for ever, and the Prussian garrison leaves its fortress.',
'拿破崙三世想向荷蘭國王買下盧森堡，作為上次戰爭保持中立的報酬。德意志輿論譁然，戰爭一觸即發。列強在倫敦解決：大公國仍以荷蘭國王為大公，但永久中立，普魯士守軍撤出要塞。',{zoom:[5,8],set:to('neu','luxe')});
E('ausgl1867','uni',[1867,6,8],'pest','aus hun','fjos','Austro-Hungarian Compromise of 1867~1867 年奧匈折衷方案',
'Austria becomes Austria-Hungary','奧匈帝國成立',
'Beaten twice in seven years, Franz Joseph makes terms with the Hungarians. They get their own government and parliament, and he is crowned king in Buda. Army, foreign policy and the emperor are shared. Croatia and Transylvania go under Budapest. Czechs, Croats and Romanians ask why they get nothing.',
'七年內兩度戰敗，法蘭茲‧約瑟夫與匈牙利人妥協。匈牙利得到自己的政府與國會，他在布達加冕為王；軍隊、外交與皇帝共有。克羅埃西亞與外西凡尼亞劃歸布達佩斯。捷克人、克羅埃西亞人與羅馬尼亞人則質問自己為何一無所得。',{zoom:[8,12]});
E('spain1868','uni',{y:1868,m:9},'cadiz','esp','','Glorious Revolution (Spain)~光榮革命（西班牙）;Ems Dispatch~埃姆斯電報',
'An empty throne in Madrid','馬德里王位虛懸',
'The navy at Cádiz rebels and Queen Isabella II goes into exile. The new rulers search Europe for a king. In 1870 the choice falls on Leopold of Hohenzollern, a relative of the Prussian king. France will not be squeezed between two Hohenzollerns.',
'加的斯海軍起事，女王伊莎貝拉二世流亡。新政府在歐洲四處找國王，1870 年選中普魯士國王的親戚、霍亨索倫家族的利奧波德。法國不願被兩個霍亨索倫夾在中間。',{zoom:[10,16]});
E('ems1870','uni',[1870,7,13],'ems','pru fra','bism will1 nap3','Ems Dispatch;Franco-Prussian War~普法戰爭',
'The Ems telegram','埃姆斯電報',
'Leopold has withdrawn, but the French ambassador stops King Wilhelm on the promenade at Ems and demands that it never happen again. The king politely refuses. Bismarck shortens the report so that each side reads it as an insult and gives it to the press. France declares war on 19 July.',
'利奧波德已放棄，法國大使卻在埃姆斯的步道上攔住威廉國王，要求保證永不再提。國王客氣地拒絕。俾斯麥刪短電報，使雙方讀來都像受辱，並交給報紙。7 月 19 日法國宣戰。',{grp:'w70',zoom:[6,10]});
E('sedan1870','uni',[1870,9,1],'sedan','pru ger fra','moltke bism nap3 macma','Battle of Sedan~色當之戰;Franco-Prussian War;La Débâcle~崩潰',
'Sedan: an emperor is captured','色當：皇帝被俘',
'The southern German states fight beside Prussia. Moltke shuts one French army up in Metz and surrounds the other at Sedan, where 500 guns fire from the hills. Napoleon III surrenders with over 100,000 men. Two days later Paris proclaims a republic, which fights on.',
'德意志南方各邦與普魯士並肩作戰。毛奇把一支法軍困在梅斯，另一支圍在色當，約五百門大炮從山丘上轟擊。拿破崙三世率十萬多人投降。兩天後巴黎宣布成立共和國，繼續抗戰。',
{grp:'w70',zoom:[3.5,5.5],r:[r('pru','moltke',[49.44,7.77],[48.95,6.9],[49.02,5.6],'sedan'),r('fra','macma',[48.95,4.36],[49.4,4.7],'sedan')],works:[w('La Débâcle (1892)','《崩潰》（1892）','Émile Zola','左拉','Zola walked the battlefield and spoke to survivors. The novel follows two soldiers from Sedan to the burning of Paris.','左拉走訪戰場並訪談生還者。小說跟著兩名士兵從色當走到巴黎大火。','La Débâcle')]});
E('rome1870','uni',[1870,9,20],'rome','sar ita','vem2','Capture of Rome~攻占羅馬',
'Italy takes Rome','義大利取得羅馬',
'The French garrison has gone home to fight the Germans. Italian troops blow a hole in the wall near Porta Pia and enter after a token fight. A vote joins Rome to Italy and it becomes the capital in 1871. The pope calls himself a prisoner in the Vatican, a quarrel settled only in 1929.',
'法國駐軍已回國對德作戰。義大利軍在庇亞門附近炸開城牆，象徵性交火後進城。經公民投票，羅馬併入義大利，1871 年成為首都。教宗自稱「梵蒂岡囚徒」，這場爭執到 1929 年才解決。',{zoom:[5,8],set:to('sar','lazi')});
E('empire1871','uni',[1871,1,18],'versa','pru ger fra','bism will1','Proclamation of the German Empire~德意志帝國宣告成立;Siege of Paris (1870–1871)~巴黎圍城戰;Unification of Germany~德意志統一',
'A German Empire, proclaimed in France','在法國宣告的德意志帝國',
'While Paris starves under siege, the German princes hail Wilhelm as emperor in the Hall of Mirrors at Versailles. Bavaria, Württemberg and Baden have joined; Bavaria keeps its own king and post office. Paris gives in ten days later. Balloons had carried out the mail, and the poor had eaten rats.',
'巴黎在圍城中挨餓時，德意志諸侯在凡爾賽宮鏡廳擁立威廉為皇帝。巴伐利亞、符騰堡與巴登都已加入，巴伐利亞保留自己的國王與郵政。十天後巴黎投降。圍城期間靠氣球送信，窮人吃老鼠。',{grp:'w70',zoom:[8,13],set:to('pru','swger')});
E('frankft1871','uni',[1871,5,10],'frankf','pru fra','bism thiers','Treaty of Frankfurt (1871)~法蘭克福條約（1871）',
'Alsace-Lorraine changes hands','亞爾薩斯—洛林易手',
'France pays five billion francs and loses Alsace and part of Lorraine with Metz. The generals want the fortress line; Bismarck sees that France will never forgive it. People may choose to stay French if they leave. For the next forty years French policy looks at “the blue line of the Vosges”.',
'法國賠款五十億法郎，割讓亞爾薩斯與含梅斯在內的部分洛林。將軍們想要這條要塞線，俾斯麥則看出法國永遠不會原諒。居民可選擇保留法國籍，但必須遷走。此後四十年，法國始終望著「孚日山脈的藍線」。',{grp:'w70',zoom:[5,8],set:to('pru','alsa')});
E('commune1871','uni',[1871,5,28],'paris','fra rev','thiers macma','Paris Commune~巴黎公社;The Civil War in France~法蘭西內戰;Semaine sanglante~血腥一週',
'The Paris Commune','巴黎公社',
'When Thiers tries to remove the guns of the National Guard, Paris elects its own government, the Commune. For two months it runs the city. In the “Bloody Week” that ends on 28 May the army retakes it; the number killed is still argued over, from about 6,000 to 20,000.',
'梯也爾想收走國民自衛隊的大炮，巴黎便選出自己的政府：公社，治理全城兩個月。5 月 28 日結束的「血腥一週」中，軍隊奪回巴黎。死亡人數至今仍有爭議，從約六千到兩萬不等。',
{zoom:[10,16],works:[w('The Civil War in France (1871)','《法蘭西內戰》（1871）','Karl Marx','馬克思','Written in London within days of the fall. Marx saw in the Commune the first workers’ government, an idea that later shaped Lenin.','公社失敗後數日內在倫敦寫成。馬克思視公社為第一個工人政府，這個看法日後影響了列寧。','The Civil War in France')]});
// ================= Balkans and Bismarck
E('herzeg1875','bis',{y:1875,m:7},'nevesi','ott mon ser','','Herzegovina uprising (1875–1877)~赫塞哥維納起義;Great Eastern Crisis~東方大危機',
'Herzegovina refuses the tax','赫塞哥維納抗稅',
'After a bad harvest the tax farmers of Herzegovina still demand full payment, and Christian peasants take up arms at Nevesinje. Serbia and Montenegro help them and in 1876 go to war with the sultan. Serbia is beaten, and only a Russian threat saves Belgrade.',
'歉收之後，赫塞哥維納的包稅人仍要求全額繳稅，基督徒農民在內韋西涅拿起武器。塞爾維亞與蒙特內哥羅暗中支援，1876 年向蘇丹開戰。塞爾維亞戰敗，全靠俄國出言威脅才保住貝爾格勒。',{zoom:[6,10]});
E('spain1876','bis',[1876,2,28],'estella','esp car','','Third Carlist War~第三次卡洛斯戰爭;First Spanish Republic~西班牙第一共和;Alfonso XII~阿方索十二世',
'Spain finds a king again','西班牙重歸王政',
'After 1868 Spain tries an Italian king, then a republic with four presidents in under a year, while the Carlists rise again in the north from 1872. In December 1874 a general proclaims Isabella’s son Alfonso XII. Estella, the Carlist capital, falls in February 1876 and the pretender crosses into France.',
'1868 年後，西班牙試過義大利國王，又試共和，不到一年換了四位總統；卡洛斯派則從 1872 年起在北方再度起兵。1874 年 12 月，一位將軍擁立伊莎貝拉之子阿方索十二世。1876 年 2 月，卡洛斯派的首都埃斯特利亞陷落，覬覦王位者逃往法國。',{zoom:[8,13]});
E('april1876','bis',{y:1876,m:5},'batak','ott bul','glads ahamid','April Uprising of 1876~四月起義;Batak massacre~巴塔克屠殺;Bulgarian Horrors and the Question of the East~保加利亞的恐怖與東方問題~https://en.wikisource.org/wiki/Bulgarian_Horrors_and_the_Question_of_the_East;Under the Yoke~軛下',
'The Bulgarian horrors','保加利亞的恐怖',
'A badly armed Bulgarian rising is crushed in weeks. Irregular troops kill thousands of villagers; at Batak people are burned in the church. Reports by the journalist MacGahan shock Europe and make it impossible for Britain to defend the sultan.',
'武器簡陋的保加利亞起義數週內遭鎮壓。非正規軍屠殺數千名村民，巴塔克的居民被燒死在教堂裡。記者麥加漢的報導震驚歐洲，英國再也無法為蘇丹辯護。',
{zoom:[6,10],works:[w('Bulgarian Horrors and the Question of the East (1876)','《保加利亞的恐怖與東方問題》（1876）','William Gladstone','格萊斯頓','The retired prime minister’s pamphlet became a bestseller and demanded that Ottoman officials leave Bulgaria.','這位退休首相的小冊子成為暢銷書，要求鄂圖曼官員撤出保加利亞。','Bulgarian Horrors and the Question of the East'),
 w('Under the Yoke (1894)','《軛下》（1894）','Ivan Vazov','伐佐夫','The great Bulgarian novel of the uprising. The rebels hollow out cherry trees to make cannon, as really happened.','描寫這次起義的保加利亞名著。起義者挖空櫻桃樹做大炮，確有其事。','Under the Yoke')]});
E('plevna1877','bis',[1877,12,10],'plevna','rus rom bul ott','osman alex2','Russo-Turkish War (1877–1878)~俄土戰爭（1877–1878）;Siege of Plevna~普列文圍城;Battle of Shipka Pass~希普卡山口之戰;Romanian War of Independence~羅馬尼亞獨立戰爭',
'Plevna','普列文',
'Russia goes to war in April 1877, and Romania declares independence and joins it. Osman Pasha digs in at Plevna and with repeating rifles holds up the whole campaign for five months. Bulgarian volunteers and Russians hold the Shipka Pass, at one point throwing rocks. Plevna starves out on 10 December.',
'1877 年 4 月俄國開戰，羅馬尼亞宣布獨立並加入。奧斯曼帕夏在普列文築壕固守，以連發步槍拖住整場戰役五個月。保加利亞志願兵與俄軍死守希普卡山口，一度以石塊砸敵。12 月 10 日，普列文因斷糧失守。',{grp:'w77',zoom:[7,11],set:to('rus','bulg'),r:[r('rus',['Grand Duke Nicholas','尼古拉大公'],[43.9,25.97],[43.62,25.35],'plevna'),r('rus',['Gurko','古爾科'],[43.62,25.35],'tirnovo','shipka')]});
E('ststef1878','bis',[1878,3,3],'ststef','rus ott bul ser mon rom','ahamid alex2','Treaty of San Stefano~聖斯泰法諾條約;Russo-Turkish War (1877–1878)',
'San Stefano: a Bulgaria too big','聖斯泰法諾：過大的保加利亞',
'The Russians cross the Balkans in midwinter and halt at San Stefano, within sight of Constantinople. The treaty creates a Bulgaria reaching to the Aegean and into Macedonia, sure to be Russia’s friend. Serbia, Montenegro and Romania are to be fully independent. Russia takes back southern Bessarabia, gives Romania the Dobruja, and keeps Kars and Ardahan. Britain sends its fleet.',
'俄軍隆冬越過巴爾幹山，停在望得見君士坦丁堡的聖斯泰法諾。條約劃出一個直達愛琴海、囊括馬其頓的保加利亞，勢必親俄。塞爾維亞、蒙特內哥羅與羅馬尼亞完全獨立。俄國收回比薩拉比亞南部，把多布羅加給羅馬尼亞，並保有卡爾斯與阿爾達漢。英國派出艦隊。',{grp:'w77',zoom:[9,14],set:{...to('bul','bulg rume mace wthr sdob'),...to('ser','serb nish'),...to('rom','ndob'),...to('rus','sbes kars')},r:[r('rus',['Gurko and Skobelev','古爾科與斯科別列夫'],'sofia','plovdiv','adrian','ststef')]});
E('berlin1878','bis',[1878,7,13],'berlin','pru gb aus rus ott bul','bism disra','Congress of Berlin~柏林會議;Treaty of Berlin (1878)~柏林條約;Cyprus Convention~賽普勒斯協定',
'The Congress of Berlin','柏林會議',
'Bismarck plays “honest broker” and the powers cut Bulgaria in three. Macedonia and Thrace go back to the sultan, and the land south of the mountains becomes Eastern Rumelia, a province under a Christian governor. Austria may occupy Bosnia, and Britain gets Cyprus as a base. Russia feels cheated, and every Balkan state wants what it did not get.',
'俾斯麥自任「誠實的掮客」，列強把保加利亞切成三塊。馬其頓與色雷斯交還蘇丹，山脈以南成為由基督徒總督治理的東魯米利亞省。奧地利可占領波士尼亞，英國取得賽普勒斯作為基地。俄國自覺受騙，巴爾幹各國也都惦記著沒到手的土地。',{grp:'w77',zoom:[13,20],set:{...to('ott','rume mace wthr'),...to('gb','cypr')}});
E('bosnia1878','bis',[1878,8,19],'saraj','aus ott','fjos','Austro-Hungarian campaign in Bosnia and Herzegovina in 1878~奧匈進占波士尼亞;The Bridge on the Drina~德里納河之橋',
'Austria marches into Bosnia','奧匈進占波士尼亞',
'Vienna expects a parade. Instead Muslims and some Serbs fight for three months, and Sarajevo is taken house by house on 19 August. In law Bosnia is still the sultan’s; in fact an Austrian governor rules it.',
'維也納以為只是閱兵式行軍，穆斯林與部分塞族人卻抵抗了三個月，8 月 19 日奧軍逐屋攻下塞拉耶佛。法理上波士尼亞仍屬蘇丹，實際上由奧地利總督統治。',
{zoom:[5,8],set:to('aus','bosn'),r:[r('aus',['Filipović','菲利波維奇'],[45.15,18.0],[44.2,17.9],'saraj')],works:[w('The Bridge on the Drina (1945)','《德里納河之橋》（1945）','Ivo Andrić','安德里奇','The novel follows one bridge at Višegrad for four centuries. In 1878 the townspeople watch new officials arrive who measure, count and number everything.','小說寫維舍格勒一座橋的四百年。1878 年，鎮民看著新官員到來，丈量、清點，什麼都要編號。','The Bridge on the Drina')]});
E('alex1881','bis',[1881,3,13],'stpet','rus','alex2','Assassination of Alexander II of Russia~亞歷山大二世遇刺;Triple Alliance (1882)~三國同盟;Dual Alliance (1879)~德奧同盟',
'The tsar is murdered; Bismarck ties his knots','沙皇遇刺，俾斯麥結網',
'Members of the People’s Will kill Alexander II with a hand-thrown bomb, on the day he had approved a small step towards elected advice. His son turns to repression, and mobs attack Jews across the south. Bismarck, who fears a French-Russian alliance above all, binds Austria (1879), Russia (1881) and Italy (1882) to Germany.',
'民意黨成員以手擲炸彈殺死亞歷山大二世，當天他才批准一小步民選諮議改革。其子轉向高壓統治，南方暴民攻擊猶太人。俾斯麥最怕法俄結盟，先後把奧地利（1879）、俄國（1881）與義大利（1882）綁在德國身邊。',{zoom:[14,22]});
E('tunis1881','bis',[1881,5,12],'tunis','fra mag','','French conquest of Tunisia~法國征服突尼西亞;Treaty of Bardo~巴杜條約',
'France takes Tunisia','法國取得突尼西亞',
'Bismarck had told the French at Berlin to take their consolation in Tunis. Using a border raid as a pretext, 28,000 soldiers march in from Algeria and the bey signs under their guns. Italy, which had wanted Tunisia, is so angry that it joins Germany and Austria.',
'俾斯麥在柏林暗示法國人到突尼斯找補償。法國以邊境劫掠為由，兩萬八千人從阿爾及利亞開入，貝伊在槍口下簽約。原本覬覦突尼西亞的義大利大怒，因此投向德奧。',{zoom:[7,11],set:to('fra','tuni')});
E('thess1881','bis',[1881,7,2],'constant','gre ott','','Convention of Constantinople (1881)~君士坦丁堡協定（1881）',
'Greece gains Thessaly','希臘取得色薩利',
'The Berlin congress had promised Greece a better frontier. After three years of delay and threats, the powers make the sultan hand over most of Thessaly and the area of Arta, without a war.',
'柏林會議曾答應改善希臘邊界。拖延與威脅了三年後，列強迫使蘇丹交出色薩利大部與阿爾塔一帶，沒有動武。',{zoom:[6,10],set:to('gre','thes')});
E('egypt1882','bis',[1882,9,13],'telkeb','gb egy ott','glads','Anglo-Egyptian War~英埃戰爭;Suez Canal~蘇伊士運河',
'Britain occupies Egypt','英國占領埃及',
'The Suez Canal, opened in 1869, is the road to India, and Egypt cannot pay its European debts. Colonel Urabi leads a movement under the slogan “Egypt for the Egyptians”. British ships shell Alexandria, and Wolseley’s dawn attack at Tel el-Kebir ends it in an hour. The British say they will soon leave. They stay for over seventy years.',
'1869 年開通的蘇伊士運河是通往印度的要道，埃及卻還不起歐洲債務。烏拉比上校高呼「埃及是埃及人的」。英艦炮轟亞歷山卓，沃爾斯利在泰勒凱比爾拂曉進攻，一小時內結束戰鬥。英國說很快就走，結果待了七十多年。',{zoom:[8,13],set:to('gb','egyp'),r:[r('gb',['Wolseley','沃爾斯利'],[35.0,32.0],[31.26,32.3],[30.6,32.27],'telkeb','cairo')]});
E('congo1884','bis',{y:1884,m:11,d:15},'berlin','pru fra gb bel por','bism','Berlin Conference~柏林西非會議',
'Africa on the table in Berlin','柏林會議瓜分非洲規則',
'Fourteen states meet for three months to set rules for claiming African land. No African is invited. King Leopold II of Belgium comes away with the Congo as his private property; forced labour for rubber there will kill millions. By 1914 Europeans control about 90 per cent of Africa.',
'十四國開會三個月，訂定占取非洲土地的規則，沒有邀請任何非洲人。比利時國王利奧波德二世把剛果變成私產，日後為採橡膠而強迫勞動，造成數百萬人死亡。到 1914 年，歐洲人控制了約九成的非洲土地。',{zoom:[24,40]});
E('slivn1885','bis',[1885,11,19],'slivn','bul ser','abatt','Bulgarian unification~保加利亞統一;Serbo-Bulgarian War~塞保戰爭;Battle of Slivnitsa~斯利夫尼察之戰;Arms and the Man~武器與人',
'Bulgaria unites','保加利亞統一',
'On 18 September 1885 rebels in Plovdiv arrest the governor and join Eastern Rumelia to Bulgaria. The tsar, not consulted, calls his officers home. Serbia wants payment and attacks. The young Bulgarian army marches across the country and wins at Slivnitsa in three days. The powers accept the union.',
'1885 年 9 月 18 日，普羅夫迪夫的起事者逮捕總督，把東魯米利亞併入保加利亞。事前未獲知會的沙皇召回俄國軍官。塞爾維亞要求補償並進攻。年輕的保加利亞軍橫越全國趕來，三天內在斯利夫尼察得勝。列強承認統一。',
{zoom:[6,10],set:to('bul','rume'),r:[r('ser',['King Milan','米蘭國王'],[43.02,22.78],'slivn'),r('bul','abatt','plovdiv','sofia','slivn')],works:[w('Arms and the Man (1894)','《武器與人》（1894）','George Bernard Shaw','蕭伯納','A comedy set in this war. A hired Swiss officer carries chocolate instead of cartridges, and laughs at romantic ideas of battle.','以這場戰爭為背景的喜劇。受僱的瑞士軍官不帶子彈帶巧克力，嘲笑浪漫的戰爭幻想。','Arms and the Man')]});
E('pilot1890','bis',[1890,3,18],'berlin','pru','will2 bism','Otto von Bismarck;Dropping the Pilot~領航員下船;Wilhelm II~威廉二世',
'The pilot is dropped','領航員下船',
'Wilhelm II, 31, wants to rule himself and forces Bismarck to resign. Within months Germany lets its treaty with Russia lapse. Bismarck had always said the trick was to be one of three among five powers. The young emperor thinks he can do without it.',
'三十一歲的威廉二世想親政，迫使俾斯麥辭職。幾個月內，德國就讓對俄條約失效。俾斯麥向來認為，五強之中必須站在三國那一邊；年輕皇帝以為不需要。',
{zoom:[12,20],works:[w('“Dropping the Pilot”, Punch, 29 March 1890','〈領航員下船〉，《笨拙》週刊，1890 年 3 月 29 日','John Tenniel','坦尼爾','The cartoonist who drew Alice in Wonderland shows the emperor lounging at the rail while the old pilot walks down the ladder.','為《愛麗絲夢遊仙境》畫插圖的坦尼爾，畫出皇帝倚著船欄，看老領航員走下舷梯。','Dropping the Pilot')]});
// ================= towards war
E('francorus','war',[1894,1,4],'stpet','fra rus','','Franco-Russian Alliance~法俄同盟',
'Republic and tsar join hands','共和國與沙皇聯手',
'What Bismarck feared comes true. A French fleet visits Kronstadt and the tsar stands bareheaded for the Marseillaise, a song banned in Russia. By January 1894 a military pact is in force: if Germany attacks one, the other will fight. French loans build Russian railways.',
'俾斯麥害怕的事成真了。法國艦隊訪問喀琅施塔得，沙皇脫帽聆聽在俄國遭禁的〈馬賽曲〉。1894 年 1 月軍事協定生效：德國若攻擊一方，另一方就參戰。法國貸款替俄國修建鐵路。',{zoom:[20,34]});
E('olymp1896','war',[1896,4,6],'athens','gre','','1896 Summer Olympics~1896 年夏季奧運;Pierre de Coubertin~顧拜旦',
'The Olympic Games return','奧運會重生',
'Baron Pierre de Coubertin revives the games in Athens. About 240 men from 14 nations compete in a restored marble stadium. A Greek water carrier, Spyridon Louis, wins the new race from Marathon and becomes a national hero.',
'顧拜旦男爵在雅典復興奧運會。約兩百四十名男選手代表十四國，在修復的大理石體育場競技。希臘送水人斯皮里宗‧路易斯贏得從馬拉松出發的新賽事，成為民族英雄。',{zoom:[8,13]});
E('crete1897','war',{y:1897,y2:1898},'domok','ott gre gb fra rus','','Greco-Turkish War (1897)~希土戰爭（1897）;Cretan State~克里特自治國',
'A lost war and a free Crete','敗戰，克里特卻自治',
'Christians in Crete rise and Greece sends troops. In a month the Ottoman army, trained by Germans, chases the Greeks out of Thessaly as far as Domokos; the powers save Greece from worse. After rioters in Candia kill British soldiers and hundreds of Christians in 1898, the sultan’s troops must leave Crete. A Greek prince governs it under the powers.',
'克里特的基督徒起義，希臘出兵相助。由德國人訓練的鄂圖曼軍一個月內把希軍逐出色薩利，直追到佐莫科斯，靠列強調停才止住。1898 年坎迪亞暴民殺害英國士兵與數百名基督徒，蘇丹部隊被迫撤離克里特，由希臘王子在列強監督下治理。',{zoom:[7,11],set:to('gre','cret'),r:[r('ott',['Edhem Pasha','埃德海姆帕夏'],[40.07,22.2],[39.64,22.42],'domok')]});
E('jaccuse','war',[1898,1,13],'paris','fra','zola dreyf','Dreyfus affair~德雷福斯事件;J\'Accuse...!~我控訴',
'“J’Accuse…!”','〈我控訴〉',
'In 1894 Captain Dreyfus, a Jewish officer, was sent to Devil’s Island for selling secrets he had not sold. The army knows the real traitor and hides it. Zola’s open letter fills the front page of L’Aurore and splits France for years. Dreyfus is cleared only in 1906. Theodor Herzl, who reported on the case, is already calling for a Jewish state.',
'1894 年，猶太裔上尉德雷福斯因從未做過的洩密被送往魔鬼島。軍方知道真正的叛徒是誰，卻加以掩蓋。左拉的公開信登上《震旦報》頭版，使法國分裂多年，德雷福斯到 1906 年才獲平反。採訪過此案的赫茨爾已在呼籲建立猶太國家。',
{zoom:[12,20],works:[w('“J’Accuse…!”, L’Aurore, 13 January 1898','〈我控訴〉，《震旦報》，1898 年 1 月 13 日','Émile Zola','左拉','Zola named the officers he accused so that they would have to sue him and the facts would come out in court. He was convicted and fled to England.','左拉點名指控軍官，逼他們提告，好讓真相在法庭上曝光。他被判有罪，逃往英國。','J\'Accuse...!')]});
E('entente1904','war',[1904,4,8],'london','gb fra','','Entente Cordiale~英法協約',
'The Entente Cordiale','英法協約',
'In 1898 Britain and France nearly fought over Fashoda on the Nile. Now they settle their colonial quarrels: Britain a free hand in Egypt, France in Morocco. It is not an alliance. But the German navy, growing since 1898, soon turns it into something close to one.',
'1898 年，英法差點為尼羅河上的法紹達開戰。如今兩國了結殖民地糾紛：英國在埃及、法國在摩洛哥各得自由行動。這不是同盟，但德國從 1898 年起擴建海軍，很快就讓它近似同盟。',{zoom:[12,20]});
E('russia1905','war',[1905,1,22],'stpet','rus','nich2','Bloody Sunday (1905)~血腥星期日;1905 Russian Revolution~1905 年俄國革命;Battleship Potemkin~波坦金戰艦',
'Bloody Sunday','血腥星期日',
'Workers carrying icons walk to the Winter Palace with a petition, and soldiers shoot more than a hundred dead. Strikes and mutinies spread while Russia is losing a war with Japan. In October Nicholas II grants a parliament, the Duma, then spends years taking its powers away.',
'工人捧著聖像走向冬宮請願，士兵開槍打死一百多人。罷工與兵變蔓延，俄國同時正在對日戰爭中失利。10 月尼古拉二世同意設立國會「杜馬」，之後又花數年削減它的權力。',
{zoom:[14,22],works:[w('Battleship Potemkin (1925)','《波坦金戰艦》（1925）','Sergei Eisenstein','愛森斯坦','The film shows the mutiny of June 1905 off Odessa. Its famous massacre on the great steps is the director’s invention, though people were shot elsewhere in the city.','影片描寫 1905 年 6 月奧德薩外海的兵變。著名的階梯屠殺是導演的虛構，不過當時城內別處確有人遭槍殺。','Battleship Potemkin')]});
E('norway1905','war',[1905,10,26],'karlst','nor swe','','Dissolution of the union between Norway and Sweden~挪威與瑞典解除聯合',
'Norway leaves Sweden in peace','挪威和平脫離瑞典',
'Norway wants its own consuls abroad and the Swedish king says no. On 7 June 1905 the parliament in Christiania declares the union dissolved. In a referendum 368,208 vote yes and 184 no. Both armies mobilise, but talks at Karlstad settle it. A Danish prince becomes King Haakon VII.',
'挪威要求自派領事，瑞典國王不准。1905 年 6 月 7 日，克里斯蒂安尼亞的國會宣布聯合解散。公投中三十六萬八千二百零八票贊成，一百八十四票反對。兩國都動員了軍隊，但在卡爾斯塔德談判解決。丹麥王子即位為哈康七世。',{zoom:[8,13],set:to('nor','norw')});
E('bosnia1908','war',[1908,10,6],'saraj','aus ott bul ser rus','fjos ferdb ahamid','Young Turk Revolution~青年土耳其黨革命;Bosnian Crisis~波士尼亞危機;Bulgarian Declaration of Independence~保加利亞宣布獨立',
'Bosnia is annexed','奧匈併吞波士尼亞',
'In July officers in Macedonia force Abdul Hamid II to restore the constitution. Before the new Turkey can ask for Bosnia back, Austria annexes it; the day before, Bulgaria had declared full independence. Serbia is furious. Russia, weak after 1905, must accept when Germany threatens. In St Petersburg they swear it will not happen again.',
'7 月，馬其頓的軍官迫使阿卜杜勒‧哈米德二世恢復憲法。新土耳其還來不及要回波士尼亞，奧匈就把它併吞；前一天，保加利亞宣布完全獨立。塞爾維亞大怒。1905 年後元氣大傷的俄國在德國威脅下只能接受。聖彼得堡的人發誓絕不再退讓。',{zoom:[8,13]});
E('portugal1910','war',[1910,10,5],'lisbon','por','','5 October 1910 revolution~1910 年 10 月 5 日革命;Lisbon Regicide~里斯本弒君事件',
'Portugal becomes a republic','葡萄牙成為共和國',
'King Carlos and his heir had been shot dead in a Lisbon square in 1908. On 4 October 1910 sailors and soldiers rise, a warship shells the palace, and the 20-year-old King Manuel II leaves for England. Portugal is the third republic in Europe, after Switzerland and France.',
'1908 年，國王卡洛斯與王儲在里斯本廣場遭槍殺。1910 年 10 月 4 日，水兵與士兵起事，軍艦炮轟王宮，二十歲的國王曼努埃爾二世逃往英國。葡萄牙成為歐洲第三個共和國，前兩個是瑞士與法國。',{zoom:[7,11]});
E('libya1911','war',{y:1911,m:9,d:29},'tripli','sar ott','','Italo-Turkish War~義土戰爭',
'Italy attacks Libya','義大利進攻利比亞',
'Italy is 50 years old and wants an empire. It lands at Tripoli and the other ports in October. On 1 November an Italian pilot drops the first bombs from an aeroplane. Arabs and a few Turkish officers, among them Mustafa Kemal, keep the invaders near the coast.',
'建國五十年的義大利也想要帝國。10 月，義軍在的黎波里等港口登陸。11 月 1 日，一名義大利飛行員投下史上首批飛機炸彈。阿拉伯人與少數土耳其軍官（包括穆斯塔法‧凱末爾）把入侵者擋在海岸一帶。',{zoom:[10,16],set:to('sar','trip cyre'),r:[r('sar',['Italian fleet','義大利艦隊'],[37.5,15.1],[35.2,14.9],'tripli')]});
E('morocco1912','war',[1912,3,30],'fes','fra esp mag pru','will2','Agadir Crisis~阿加迪爾危機;Treaty of Fes~非斯條約;Spanish protectorate in Morocco~西屬摩洛哥保護國',
'Morocco, and a German gunboat','摩洛哥與德國炮艇',
'In July 1911 Germany sends the gunboat Panther to Agadir to demand a price for French control of Morocco. London backs Paris openly, and Berlin settles for a slice of the Congo. By the Treaty of Fes the sultan accepts a French protectorate, and Spain gets a strip in the north.',
'1911 年 7 月，德國派炮艇「豹號」到阿加迪爾，為法國控制摩洛哥索取代價。倫敦公開支持巴黎，柏林最後只拿到一塊剛果土地。依《非斯條約》，蘇丹接受法國保護，西班牙得到北部一條狹長地帶。',{zoom:[8,13],set:{...to('fra','moro'),...to('esp','rifm')}});
E('rhodes1912','war',[1912,5,4],'rhodes','sar ott','','Italo-Turkish War;Italian Islands of the Aegean~義屬愛琴海群島',
'Italy takes Rhodes','義大利占領羅得島',
'To make the sultan give up Libya, Italy lands on Rhodes and takes the other islands of the Dodecanese. In October, with a Balkan war starting, the Ottomans sign at Ouchy. Italy is meant to give the islands back, and never does.',
'為逼蘇丹放棄利比亞，義大利登陸羅得島，並占領多德卡尼斯群島其他島嶼。10 月巴爾幹戰爭將起，鄂圖曼在烏契簽約。義大利本應歸還島嶼，卻始終沒有歸還。',{zoom:[6,10],set:to('sar','dode')});
E('kumanovo','war',[1912,10,24],'kuman','ser bul gre mon ott','ferdb','First Balkan War~第一次巴爾幹戰爭;Battle of Kumanovo~庫馬諾沃之戰;Battle of Kirk Kilisse~克爾克拉雷利之戰;Balkan League~巴爾幹同盟',
'Four small states against the sultan','四小國聯手對抗蘇丹',
'Bulgaria, Serbia, Greece and Montenegro forget their quarrels long enough to attack together in October 1912. On the same day the Serbs win at Kumanovo and the Bulgarians at Kirk Kilisse. Skopje, seat of the medieval Serbian tsar, falls two days later. The Muslims of Kosovo and Macedonia flee or are killed in great numbers.',
'1912 年 10 月，保加利亞、塞爾維亞、希臘與蒙特內哥羅暫時擱下宿怨，聯手進攻。同一天，塞軍在庫馬諾沃得勝，保軍在克爾克拉雷利得勝。兩天後，中世紀塞爾維亞沙皇的都城史高比耶陷落。科索沃與馬其頓的穆斯林大批逃亡或遇害。',{grp:'balk',zoom:[7,11],set:to('ser','koso mace'),r:[r('ser',['Crown Prince Alexander','亞歷山大王儲'],[43.32,21.9],[42.45,21.8],'kuman',[42.0,21.43],[41.03,21.33])]});
E('thessa1912','war',[1912,11,9],'thessa','gre bul ott','ferdb','First Balkan War;Battle of Lule Burgas~呂萊布爾加茲之戰;Siege of Ioannina~約阿尼納圍城;Battle of Sarantaporo~薩蘭塔波羅之戰',
'Greeks in Thessaloniki, Bulgarians before the capital','希軍進塞薩洛尼基，保軍逼近首都',
'The Bulgarians win a five-day battle at Lule Burgas and are stopped only at the last lines before Constantinople. Thessaloniki surrenders to the Greek army on 9 November, only just ahead of the Bulgarians. The Greek fleet takes the Aegean islands. Ioannina in Epirus falls in March 1913.',
'保軍在呂萊布爾加茲打贏五天的會戰，直到君士坦丁堡前最後一道防線才被擋住。11 月 9 日塞薩洛尼基向希軍投降，保軍只晚了一步。希臘艦隊攻占愛琴海島嶼。伊庇魯斯的約阿尼納於 1913 年 3 月陷落。',{grp:'balk',zoom:[7,11],set:{...to('gre','grma aege epir'),...to('bul','wthr ethr')},r:[r('bul',['Dimitriev','迪米特里耶夫'],[42.05,26.6],[41.73,27.22],'luleb',[41.14,28.46]),r('gre',['Crown Prince Constantine','康斯坦丁王儲'],[39.75,22.2],[40.52,22.2],'thessa')]});
E('albania1912','war',[1912,11,28],'vlore','alb ser gre ott aus','ismail','Independent Albania~獨立的阿爾巴尼亞;Albanian Declaration of Independence~阿爾巴尼亞獨立宣言;First Balkan War',
'Albania declares independence','阿爾巴尼亞宣布獨立',
'Serbian and Greek troops are closing in on both sides. At Vlorë Ismail Qemali raises the double-headed eagle and declares Albania free. Austria and Italy, which want to keep Serbia from the sea, make the powers recognise it in 1913, but nearly half of all Albanians are left outside its borders.',
'塞軍與希軍從兩側逼近。伊斯梅爾‧捷馬利在夫羅勒升起雙頭鷹旗，宣告阿爾巴尼亞獨立。不願塞爾維亞取得出海口的奧匈與義大利，促使列強在 1913 年予以承認，但近半數阿爾巴尼亞人被留在國界之外。',{grp:'balk',zoom:[5,8],set:to('alb','alba')});
E('adrian1913','war',[1913,3,26],'adrian','bul ser ott','ferdb','Siege of Adrianople (1912–1913)~阿德里安堡圍城;Treaty of London (1913)~倫敦條約（1913）',
'Adrianople falls','阿德里安堡陷落',
'After five months Bulgarian and Serbian troops storm the great fortress. By the Treaty of London in May the sultan gives up everything in Europe west of a line from Enos to Midia. The allies now have to share it, and Bulgaria and Serbia both want Macedonia.',
'圍城五個月後，保軍與塞軍攻下這座大要塞。依 5 月的《倫敦條約》，蘇丹放棄埃內茲到米迪耶一線以西的全部歐洲領土。盟國接著要分贓，而保加利亞與塞爾維亞都要馬其頓。',{grp:'balk',zoom:[7,11]});
E('second1913','war',[1913,6,29],'bregal','bul ser gre rom ott','ferdb','Second Balkan War~第二次巴爾幹戰爭;Battle of Bregalnica~布雷加爾尼察之戰',
'Bulgaria attacks its allies','保加利亞攻擊盟友',
'On the night of 29 June Bulgarian troops attack the Serbs and Greeks without a declaration of war. They are beaten in ten days. Then Romania walks in from the north almost unopposed, and the Turks take Adrianople back.',
'6 月 29 日夜裡，保軍不宣而戰，攻擊塞軍與希軍，十天內便告失敗。接著羅馬尼亞從北面幾乎毫無阻礙地開入，土耳其人也收復阿德里安堡。',{grp:'balk',zoom:[7,11],set:to('ott','ethr'),r:[r('bul',['Savov','薩沃夫'],[42.02,23.1],'bregal'),r('rom',['Romanian army','羅馬尼亞軍'],[43.75,24.45],[43.2,23.55])]});
E('bucha1913','war',[1913,8,10],'bucha','bul ser gre rom mon','ferdb','Treaty of Bucharest (1913)~布加勒斯特條約（1913）;Second Balkan War',
'The Peace of Bucharest','布加勒斯特和約',
'Serbia keeps most of Macedonia and nearly doubles in size. Greece keeps Thessaloniki, and Crete is now formally Greek. Romania takes southern Dobruja. Bulgaria is left with a strip of the Aegean coast and a wish for revenge. A proud Serbia is now the chief worry of Vienna.',
'塞爾維亞保有馬其頓大部，領土幾乎加倍。希臘保有塞薩洛尼基，克里特也正式歸希臘。羅馬尼亞取得南多布羅加。保加利亞只剩一段愛琴海岸與復仇之心。志得意滿的塞爾維亞，成了維也納最大的心病。',{grp:'balk',zoom:[7,11],set:to('rom','sdob')});
E('sarajevo','war',[1914,6,28],'saraj','aus ser','franzf princ','Assassination of Archduke Franz Ferdinand~塞拉耶佛事件;Gavrilo Princip~普林西普',
'Two shots in Sarajevo','塞拉耶佛兩聲槍響',
'The heir to Austria-Hungary visits Sarajevo on the Serbian national day. A first bomb misses. Later his driver takes a wrong turn and stops in front of Gavrilo Princip, 19, who fires twice. Franz Ferdinand and his wife Sophie die. The weapons came from officers in Belgrade. A month later all the great powers but Italy are at war.',
'奧匈皇儲在塞爾維亞的民族紀念日訪問塞拉耶佛。第一枚炸彈沒有命中。之後司機轉錯彎，恰好停在十九歲的普林西普面前，他開了兩槍，法蘭茲‧斐迪南與妻子蘇菲身亡。武器來自貝爾格勒的軍官。約一個月後，除義大利外，列強全部捲入戰爭。',{zoom:[6,10]});
S.write('nineteenth',{meta:{title:s('Nineteenth-Century Europe Atlas','十九世紀歐洲地圖'),short:s('Nineteenth Century','十九世紀歐洲'),sub:s('From the Congress of Vienna to Sarajevo (1815–1914): revolutions, the making of Italy and Germany, and the Balkan wars','從維也納會議到塞拉耶佛（1815–1914）：革命、義大利與德意志的統一，以及巴爾幹戰爭'),accent:'#6b3f8f'},
map:S.map,groups:{crimea:s('The Crimea, 1854–55','克里米亞戰場，1854–55 年'),it59:s('War in Lombardy, 1859','1859 年倫巴底戰爭'),thou:s('Garibaldi’s Thousand, 1860','1860 年千人遠征'),w66:s('The war of 1866','1866 年普奧戰爭'),w70:s('The Franco-Prussian War','普法戰爭'),w77:s('The Russo-Turkish War','俄土戰爭'),balk:s('The Balkan Wars, 1912–13','1912–13 年巴爾幹戰爭')},
traditions:{hist:{n:s('History','史實'),short:s('History','史實'),c:'#2f6f8f',d:s('What historians accept, based on treaties, letters and newspapers of the time, mostly as summarised on English Wikipedia.','史家依當時的條約、書信與報刊整理的共識，主要依英文維基百科條目彙整。')}},
phases:[['res','#4d6a8a','Restoration and revolt','復辟與反抗','1815–1847'],['y48','#c0392b','1848','一八四八','1848–1852'],['uni','#2f7d4f','Italy and Germany','義大利與德意志統一','1853–1871'],['bis','#8a5a2b','Bismarck and the Balkans','俾斯麥與巴爾幹','1872–1890'],['war','#5a4a78','Towards war','走向大戰','1891–1914']].map(p=>({id:p[0],c:p[1],n:[p[2],p[3]],span:[p[4],p[4]]})),
intro:[s('Each event is told as historians understand it. The famous works on a card say who wrote or painted it and what they claimed.','每個事件都依史家的理解敘述。卡片上的「名著」欄列出誰寫過或畫過這件事、怎麼說。'),s('Colours show who held an area in fact. Moldavia, Serbia and Egypt were in law still the sultan’s for much of the century; the cards say when that changed.','顏色表示實際控制者。摩爾達維亞、塞爾維亞與埃及在本世紀大半時間名義上仍屬蘇丹，何時改變，卡片上會說明。')],
caveats:[s('Regions are rough areas with one owner each, so small states and exact frontiers are simplified. The Ionian Islands, British until 1864, are not shown.','區域只是大概範圍，每區只標一個控制者，小邦與精確國界都經簡化。1864 年以前屬英國的愛奧尼亞群島沒有標出。'),s('Numbers killed in risings and massacres are often disputed; the text gives ranges or round figures from the linked articles.','起義與屠殺的死亡人數常有爭議，文中採用連結條目的範圍或概數。'),s('Dates follow the Western calendar. Russian and Balkan sources of the time are 12 or 13 days behind.','日期採西曆。當時俄國與巴爾幹史料的日期晚 12 或 13 天。'),s('Squares with one character are labels, not historical flags.','單字方旗只是標示，不是歷史旗幟。'),s('Quotations are from published English texts; the Chinese versions are our own.','引文取自已出版的英文文本，中文為本圖自譯。')],
power:{title:s('Why the peace of 1815 lasted, and why it broke','1815 年的和平為何能維持，又為何破裂'),body:[s('For forty years the powers met and talked before they fought. All of them feared revolution more than one another. The Crimean War ended that: Austria lost Russia’s friendship, and Cavour and Bismarck used the gap.','四十年間，列強遇事先開會再談打仗，因為他們怕革命勝過怕彼此。克里米亞戰爭終結了這一切：奧地利失去俄國的友誼，加富爾與俾斯麥則利用這個空隙。'),s('After 1871 the strongest state sat in the middle of Europe with an enemy on its western border. Bismarck kept France alone. After him two alliances faced each other, and the weak spot was the Balkans, where a retreating Ottoman Empire left land that Austria, Russia and four young nations all wanted.','1871 年後，最強的國家位在歐洲正中央，西邊有個仇敵。俾斯麥讓法國孤立；他下台後，兩大同盟對峙，弱點則在巴爾幹：鄂圖曼帝國節節後退，留下的土地是奧匈、俄國與四個年輕國家都想要的。')]}
},process.argv[2]);
