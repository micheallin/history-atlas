const A=require('./oc.js')();const {e,w,r,flag}=A;const REG=require('./ocreg.js');
A.fac([
['mel','#6f8f5f','美','Island peoples of Melanesia|美拉尼西亞各島','Melanesia|美拉尼西亞各島'],
['mic','#5f8fae','密','Island peoples of Micronesia|密克羅尼西亞各島','Micronesia|密克羅尼西亞各島'],
['pol','#5fa39b','玻','Island peoples of Polynesia|玻里尼西亞各島','Polynesia|玻里尼西亞各島'],
['tah','#c2703a','大','Queen Pōmare IV (Tahiti)|波馬雷四世女王（大溪地）','Tahiti|大溪地'],
['hwn','#c9a227','夏','Queen Liliʻuokalani (Hawaii)|利留卡拉尼女王（夏威夷）','Hawaii|夏威夷'],
['ton','#b5322b','東','George Tupou I and his heirs (Tonga)|喬治‧圖普一世與後繼諸王（東加）','Tonga|東加'],
['cak','#4f8f7f','薩','Seru Cakobau (Kingdom of Fiji)|薩空鮑（斐濟王國）','Fiji|斐濟'],
['bri','#8f2f3f','英','British governors (British Empire)|英國總督（大英帝國）','Britain|英國'],
['fra','#21409a',flag('v','#0055a4 #ffffff #ef4135'),'French governors (France)|法國總督（法國）','France|法國'],
['ger','#4a4a4a','德','Wilhelm Solf (German Empire)|索爾夫（德意志帝國）','Germany|德國'],
['usa','#2f5d9b','美','The United States|美國','United States|美國'],
['spa','#d4a03a','西','Spain|西班牙','Spain|西班牙'],
['dut','#d9622b','荷','The Netherlands|荷蘭','Netherlands|荷蘭'],
['jap','#c0504a','日','Imperial Japan|日本帝國','Japan|日本'],
['aus','#c9a227','澳','Australia|澳洲','Australia|澳洲'],
['nz','#3f8f8a','紐','New Zealand|紐西蘭','New Zealand|紐西蘭'],
['con','#7f6f9f','共','British–French condominium (New Hebrides)|英法共管（新赫布里底）','Condominium|英法共管'],
['chl','#8b3f66','智','Chile|智利','Chile|智利'],
['idn','#c62f2f','印','Sukarno and Suharto (Indonesia)|蘇卡諾與蘇哈托（印尼）','Indonesia|印尼'],
['wsm','#a34a2a','薩','Mataʻafa to Laʻauli (Samoa)|馬塔阿法到拉奧利（薩摩亞）','Samoa|薩摩亞'],
['nru','#b0883a','諾','Hammer DeRoburt (Nauru)|德羅伯特（諾魯）','Nauru|諾魯'],
['fji','#2f7f8f','斐','Ratu Mara to Rabuka (Fiji)|馬拉到蘭布卡（斐濟）','Fiji|斐濟'],
['png','#8a4f2a','巴','Somare to Marape (Papua New Guinea)|索馬雷到馬拉佩（巴布亞紐幾內亞）','Papua New Guinea|巴布亞紐幾內亞'],
['bou','#3f6fb0','布','Francis Ona to Toroama (Bougainville)|奧納到托羅阿馬（布干維爾）','Bougainville|布干維爾'],
['slb','#2f8f5f','索','Solomon Islands governments|索羅門群島政府','Solomon Islands|索羅門群島'],
['tuv','#4f9bc4','吐','Tuvalu|吐瓦魯','Tuvalu|吐瓦魯'],
['kir','#5f8f4f','吉','Ieremia Tabai (Kiribati)|塔拜（吉里巴斯）','Kiribati|吉里巴斯'],
['vut','#6a6f3a','萬','Walter Lini (Vanuatu)|利尼（萬那杜）','Vanuatu|萬那杜'],
['mhl','#5f6fa8','馬','Marshall Islands|馬紹爾群島','Marshall Islands|馬紹爾群島'],
['fsm','#c07a4a','聯','Federated States of Micronesia|密克羅尼西亞聯邦','Micronesia (FSM)|密克羅尼西亞聯邦'],
['plw','#8f8f3f','帛','Palau|帛琉','Palau|帛琉'],
['kan','#4f9f4f','卡','Ataï to Tjibaou (the Kanak)|阿塔伊到吉巴烏（卡納克人）','Kanak|卡納克人']]);
A.per([
['pom4','tah','Pōmare IV|波馬雷四世','1813–1877','Queen of Tahiti|大溪地女王'],
['cako','cak','Seru Epenisa Cakobau|薩空鮑','1815–1883','King who gave Fiji to Queen Victoria|把斐濟獻給維多利亞女王的國王'],
['atai','kan','Ataï|阿塔伊','c. 1833–1878','Leader of the 1878 rising|1878 年起義領袖'],
['rls','pol','Robert Louis Stevenson|史蒂文森','1850–1894','Novelist who settled in Samoa|定居薩摩亞的小說家'],
['mataafa','pol','Mataʻafa Iosefo|馬塔阿法‧約瑟夫','1832–1912','Samoan paramount chief|薩摩亞大酋長'],
['lili','hwn','Liliʻuokalani|利留卡拉尼','1838–1917','Last queen of Hawaii|夏威夷末代女王'],
['solf','ger','Wilhelm Solf|索爾夫','1862–1936','Governor of German Samoa|德屬薩摩亞總督'],
['lealo','wsm','Tupua Tamasese Lealofi III|圖普阿‧塔馬塞塞','1901–1929','Mau leader shot on Black Saturday|黑色星期六中槍的馬烏運動領袖'],
['leahy','aus','Mick Leahy|米克‧萊希','1901–1979','Gold prospector in the highlands|闖進高地的探金者'],
['vouza','slb','Jacob Vouza|沃扎','1892–1984','Scout tortured on Guadalcanal|在瓜島遭刑求的偵察員'],
['jfk','usa','John F. Kennedy|甘迺迪','1917–1963','Commander of PT-109|PT-109 艇長'],
['rober','nru','Hammer DeRoburt|德羅伯特','1922–1992','First president of Nauru|諾魯首任總統'],
['somare','png','Michael Somare|索馬雷','1936–2021','Father of Papua New Guinea|巴布亞紐幾內亞國父'],
['tabai','kir','Ieremia Tabai|塔拜','born 1950','First president of Kiribati|吉里巴斯首任總統'],
['lini','vut','Walter Lini|利尼','1942–1999','Priest and first prime minister|牧師出身的首任總理'],
['stev','vut','Jimmy Stevens|吉米‧史蒂文斯','d. 1994','Leader of the Santo secession|聖托島分離運動領袖'],
['rab','fji','Sitiveni Rabuka|蘭布卡','born 1948','Colonel of the 1987 coups, premier again since 2022|1987 年政變上校，2022 年再任總理'],
['bain','fji','Frank Bainimarama|姆拜尼馬拉馬','born 1954','Commander of the 2006 coup|2006 年政變的司令'],
['tjib','kan','Jean-Marie Tjibaou|吉巴烏','1936–1989','Kanak independence leader|卡納克獨立運動領袖'],
['ona','bou','Francis Ona|奧納','c. 1953–2005','Surveyor who shut the Panguna mine|關閉潘古納礦場的測量員'],
['tor','bou','Ishmael Toroama|托羅阿馬','born 1969','Former rebel commander, president|前反抗軍指揮官，自治政府主席'],
['fiam','wsm','Fiamē Naomi Mataʻafa|菲亞梅‧馬塔阿法','born 1957','Samoa’s first woman prime minister|薩摩亞首位女總理'],
['sog','slb','Manasseh Sogavare|索加瓦雷','born 1955','Switched the Solomons to Beijing|帶索羅門與北京建交的總理'],
['mar','png','James Marape|馬拉佩','born 1971','Prime minister of Papua New Guinea|巴布亞紐幾內亞總理']]);
A.pl([
['papeete',-17.53,210.43,'Papeete|帕皮提'],['balade',-20.3,164.5,'Balade|巴拉德'],['noumea',-22.27,166.45,'Nouméa|努美阿'],['foa',-21.71,165.83,'La Foa|拉福阿'],['rapanui',-27.12,250.65,'Rapa Nui|拉帕努伊'],['callao',-12.05,254.9,'the coast of Peru|祕魯方向'],['chile',-29,254.9,'towards Chile|往智利'],['bris',-27.4,153.1,'Brisbane|布里斯本'],['mackay',-21.15,149.2,'Mackay|麥凱'],['tanna',-19.5,169.3,'Tanna|塔納島'],['malaita',-9,161,'Malaita|馬萊塔'],['levuka',-17.68,178.84,'Levuka|萊武卡'],['suva',-18.14,178.44,'Suva|蘇瓦'],['port',-9.48,147.15,'Port Moresby|摩士比港'],['kokopo',-4.34,152.27,'Kokopo and Rabaul|科科波與拉包爾'],['apia',-13.83,188.24,'Apia|阿皮亞'],['pago',-14.28,189.3,'Pago Pago|帕果帕果'],['honolulu',21.31,202.14,'Honolulu|檀香山'],['pearl',21.36,202.05,'Pearl Harbor|珍珠港','battle'],['guam',13.45,144.75,'Guam|關島'],['manila',14.6,121,'Manila|馬尼拉'],['banaba',-.86,169.53,'Banaba|巴納巴島'],['nauru',-.53,166.93,'Nauru|諾魯'],['nuku',-21.14,184.8,'Nukuʻalofa|努瓜婁發'],['vila',-17.74,168.31,'Port Vila|維拉港'],['truk',7.42,151.8,'Truk (Chuuk)|特魯克（楚克）'],['ponape',6.96,158.2,'Pohnpei|波納佩'],['auck',-36.85,174.76,'Auckland|奧克蘭'],['welling',-41.29,174.78,'Wellington|威靈頓'],['goroka',-5.9,145,'Central Highlands|中央高地'],['tokyo',30,140,'from Japan|日本方向'],['guadal',-9.42,160.05,'Guadalcanal|瓜達康納爾','battle'],['honiara',-9.43,159.95,'Honiara|荷尼阿拉'],['midway',28.2,182.6,'Midway|中途島','battle'],['tarawa',1.42,172.98,'Tarawa|塔拉瓦'],['kwaj',9.1,167.4,'Kwajalein|瓜加林'],['saipan',15.18,145.75,'Saipan|塞班','battle'],['tinian',15.07,145.64,'Tinian|天寧島'],['bikini',11.6,165.38,'Bikini|比基尼'],['ronge',11.15,166.84,'Rongelap|朗格拉普'],['kiri',1.87,202.6,'Christmas Island (Kiritimati)|聖誕島（吉里蒂馬蒂）'],['moru',-21.83,221.1,'Moruroa|穆魯羅瓦'],['jaya',-2.55,140.7,'Jayapura|查亞普拉'],['funa',-8.52,179.2,'Funafuti|富納富提'],['santo',-15.5,167.17,'Luganville, Santo|聖托島盧甘維爾'],['majuro',7.1,171.38,'Majuro|馬久羅'],['koror',7.34,134.48,'Koror|科羅'],['ouvea',-20.55,166.57,'Ouvéa|烏韋阿島'],['pang',-6.32,155.5,'Panguna|潘古納'],['arawa',-6.22,155.57,'Arawa|阿拉瓦'],['hunga',-20.55,184.62,'Hunga Tonga–Hunga Haʻapai|洪加東加火山'],['kolom',-8.1,157.05,'Kolombangara|科隆班加拉島'],['canb',-35.3,149.1,'Canberra|坎培拉']]);
A.rg(REG({haw:'hwn',nmi:'spa',gua:'spa',pal:'mic',yap:'mic',chu:'mic',poh:'mic',mar:'mic',nau:'mic',ban:'mic',gil:'mic',lin:'',ngu:'mel',pap:'mel',bis:'mel',bou:'mel',wpa:'-dut',son:'mel',sol:'mel',tem:'mel',van:'mel',nca:'kan',fij:'mel',ton:'ton',pit:'bri',nzl:'-bri',oz:'-bri',soc:'tah',tua:'tah'},'pol'));
e('tahiti42','grab',[1842,9,9],'papeete','fra tah','pom4','Franco-Tahitian War|法國大溪地戰爭;Pōmare IV|波馬雷四世','A protectorate at gunpoint|砲口下的保護國',
'A French admiral, already sent to take the Marquesas, demands a fine from Queen Pōmare IV for expelling Catholic missionaries. While she is away, chiefs sign a request for French protection. When France then annexes the island outright, Tahitians fight in the mountains for almost three years. In 1847 the queen returns to reign under French orders. Full annexation follows in 1880.',
'法國海軍將領剛占領馬克薩斯，又以驅逐天主教傳教士為由，向波馬雷四世女王索取賠款。女王不在時，幾名酋長簽下請求法國保護的文件。法國進一步宣布併吞後，大溪地人在山中抵抗將近三年。1847 年女王回來，在法國指揮下繼續當王；1880 年大溪地正式被併吞。',
{r:[r('fra','French squadron|法國艦隊','callao',[-9.5,220.5],'papeete')],set:'fra:soc tua mqs'});
e('nc53','grab',[1853,9,24],'balade','fra kan','','New Caledonia|新喀里多尼亞','An island for convicts|流放囚犯的島',
'On the orders of Napoleon III a French admiral annexes New Caledonia, partly to get there before Britain. From 1864 it is a penal colony: some 22,000 convicts are shipped here, then thousands of rebels of the Paris Commune. Nickel is found the same year. The Kanak, who have lived here for three thousand years, are pushed into reserves.',
'法國海軍將領奉拿破崙三世之命併吞新喀里多尼亞，部分是為了搶在英國之前。1864 年起這裡成為流放地，約二萬二千名囚犯被送來，後來還有數千名巴黎公社成員。同年發現鎳礦。住了三千年的卡納克人，則被趕進保留區。',
{r:[r('fra','French navy|法國海軍',[-24,175],'noumea','balade')],set:'fra:nca'});
e('rapanui62','grab',{y:1862,m:12},'rapanui','chl pol','','Blackbirding|擄賣島民（黑奴販運）;Easter Island|復活節島;Rapa Nui people|拉帕努伊人','Slavers at Rapa Nui|奴隸船來到拉帕努伊',
'Ships from Peru seize about 1,500 people from Rapa Nui, half the population, including the men who could read the island’s script, rongorongo. Few survive, and those sent home bring smallpox. By 1877 only 111 people are left. The script has never been read since. In 1888 Chile annexes the island and later rents nearly all of it to a sheep company.',
'祕魯來的船隻從拉帕努伊擄走約一千五百人，占全島一半，包括懂得島上文字「朗格朗格」的人。倖存者寥寥無幾，被送回來的又帶來天花。到 1877 年，全島只剩一百一十一人，那種文字從此無人能讀。1888 年智利併吞該島，後來幾乎把全島租給一家牧羊公司。',
{r:[r('chl','Peruvian slave ships|祕魯奴隸船','rapanui','callao')]});
e('blackb','grab',{y:1863,m:8},'tanna','bri mel','','Blackbirding|擄賣島民（黑奴販運）;South Sea Islanders|南海島民','Blackbirding|「獵黑鳥」',
'The schooner Don Juan lands 67 islanders at Brisbane to pick cotton. Over the next forty years about 62,000 people, mostly from the New Hebrides and Solomons, are brought to cut sugar cane in Queensland. Some sign on freely; many are tricked or kidnapped; thousands die. In the first years of the new Australia most are deported, because the country is to be white.',
'縱帆船唐璜號載著六十七名島民抵達布里斯本，要他們去採棉花。此後四十年，約六萬二千人被帶到昆士蘭砍甘蔗，多半來自新赫布里底與索羅門。有人自願簽約，許多人是被騙或被擄，數千人死去。澳洲聯邦成立後，又因為要當「白人國家」，把其中大半驅逐出境。',
{r:[r('bri','recruiting ships|招工船','tanna','bris'),r('bri','recruiting ships|招工船','malaita','mackay')]});
e('cakobau','grab',{y:1871,m:6},'levuka','cak','cako','Seru Epenisa Cakobau|薩空鮑;Kingdom of Fiji|斐濟王國','The King of Fiji|斐濟之王',
'Cakobau of Bau has fought his way to the top of the Fijian chiefs, given up cannibalism for Christianity, and is now crowned king with a cabinet full of European cotton planters. He owes a huge and dubious debt to the United States, the planters despise his law, and the hill people do not accept him.',
'巴烏島的薩空鮑一路打成斐濟最強的酋長，放棄食人習俗，改信基督教，如今加冕為王，內閣裡坐滿歐洲棉花農場主。他欠美國一筆來路可疑的巨債，農場主看不起他的法律，山區居民也不承認他。',
{set:'cak:fij'});
e('fiji74','grab',[1874,10,10],'levuka','bri cak','cako','Seru Epenisa Cakobau;Colony of Fiji|斐濟殖民地','A gift to Queen Victoria|獻給維多利亞女王的禮物',
'Unable to govern, Cakobau and the chiefs sign Fiji over to Britain, and he sends the Queen his war club. A visit to Sydney follows. His party comes home with measles, and about 40,000 people die, up to a third of all Fijians. Governor Gordon then forbids the sale of Fijian land and Fijian plantation labour, a decision that will shape everything after.',
'薩空鮑無力治理，與眾酋長簽字把斐濟交給英國，並把自己的戰棍獻給女王。隨後他訪問雪梨，一行人帶回麻疹，約四萬人病死，占斐濟人口多達三分之一。總督戈登於是禁止出售斐濟人的土地，也不准徵用斐濟人到農場做工，這個決定影響了後來的一切。',
{set:'bri:fij',works:[w('Deed of Cession, 10 October 1874|割讓契約，1874 年 10 月 10 日','Cakobau and the chiefs of Fiji|薩空鮑與斐濟眾酋長','The chiefs give the islands to the Queen and her heirs, relying on her justice and generosity.','眾酋長把群島獻給女王及其繼承人，並仰賴她的公正與慷慨。','Colony of Fiji')]});
e('atai','grab',{y:1878,m:6},'foa','kan fra','atai','1878 Kanak revolt|1878 年卡納克起義;New Caledonia','Ataï’s war|阿塔伊之戰',
'French cattle trample the yam gardens and settlers take the valleys. The chief Ataï is said to have emptied a bag of good earth and then a bag of stones before the governor: this is what we had, this is what you leave us. The rising kills about 200 Europeans. Ataï is killed by a Kanak ally of the French; his head goes to a Paris museum and comes home only in 2014.',
'法國人的牛群踩爛山藥園，移民占走山谷。傳說酋長阿塔伊在總督面前倒出一袋沃土，再倒出一袋石頭：這是我們原有的，這是你們留給我們的。起義殺死約二百名歐洲人。阿塔伊被親法的卡納克人所殺，頭顱送進巴黎博物館，直到 2014 年才回家。',
{r:[r('fra','French troops|法軍','noumea','foa')]});
e('girmit','grab',[1879,5,14],'levuka','bri','','Girmityas|契約勞工（吉爾米提亞）;Indo-Fijians|印度裔斐濟人;Colony of Fiji','The ship from Calcutta|加爾各答來的船',
'Because Fijians may not be worked on the plantations, 463 Indians come ashore from the Leonidas to cut cane on five-year contracts, which they call girmit, from “agreement”. By 1916 more than 60,000 have come, and most stay. They remember the lines where they lived as narak, hell. By the 1940s their descendants outnumber Fijians, yet they can only rent the land.',
'由於不准用斐濟人到農場做工，利奧尼達斯號載來四百六十三名印度人，簽五年約砍甘蔗。他們把合約叫「吉爾米特」，是英文「協議」的轉音。到 1916 年共來了六萬多人，大多留下。他們稱當年住的工寮為「地獄」。1940 年代，他們的後代人數超過斐濟人，卻只能租地耕種。',
{r:[r('bri','the Leonidas|利奧尼達斯號',[-8,112],[-11,132],[-11,150],'levuka')]});
e('ng84','grab',{y:1884,m:11},'port','bri ger dut','','German New Guinea|德屬新幾內亞;Territory of Papua|巴布亞領地;Papua New Guinea|巴布亞紐幾內亞','An island cut in three|切成三塊的島',
'The western half of New Guinea has been claimed by the Dutch since 1828. In 1883 Queensland, nervous about Germany, tried to annex the rest and London said no. Now Germany raises its flag in the north and the Bismarck Archipelago, and Britain hurriedly proclaims a protectorate in the south. Hardly any of the island’s people are told. The straight lines are still on the map.',
'新幾內亞西半部自 1828 年起由荷蘭宣稱主權。1883 年昆士蘭擔心德國，搶著要併吞其餘部分，倫敦不准。如今德國在北岸與俾斯麥群島升旗，英國匆忙宣布南岸為保護地。島上居民幾乎沒人被告知。當年畫的直線，至今仍在地圖上。',
{r:[r('ger','German New Guinea Company|德國新幾內亞公司','kokopo',[-5.4,145.8]),r('bri','British navy|英國海軍','bris','port')],set:'ger:ngu bis bou son mar;bri:pap'});
A.S.note('ng84','The next years bring the Marshalls, Bougainville and the northern Solomons under Germany too.','接下來兩年，馬紹爾、布干維爾與索羅門北部也歸德國。');
e('apia89','grab',{y:1889,m:3},'apia','ger usa bri pol','mataafa rls','1889 Apia cyclone|1889 年阿皮亞氣旋;Second Samoan Civil War|第二次薩摩亞內戰;Robert Louis Stevenson|史蒂文森','Seven warships and a hurricane|七艘軍艦與一場颶風',
'Germany, the United States and Britain back rival Samoan chiefs, and their warships stare at each other in Apia harbour. When the storm comes, no captain will be the first to leave. Six German and American ships are wrecked and some 200 sailors drown; only HMS Calliope fights her way out. Samoans form human chains in the surf to save men of both sides.',
'德國、美國與英國各自扶植薩摩亞酋長，軍艦在阿皮亞港內對峙。風暴來襲時，沒有一位艦長肯先離港。六艘德美軍艦全毀，約二百名水兵溺斃，只有英艦卡利俄佩號衝出外海。薩摩亞人在浪中手拉手組成人鏈，雙方的人都救。',
{works:[w('A Footnote to History (1892)|歷史的註腳（1892）','Robert Louis Stevenson|史蒂文森','The author of Treasure Island, who settled near Apia, tells how three consuls and their quarrels ruined a country. He writes that the hurricane did more than any diplomat to stop the war.','《金銀島》作者定居阿皮亞附近，記述三國領事如何以爭吵毀掉一個國家，並認為制止戰爭的是颶風，而非外交官。','1889 Apia cyclone')]});
e('hawaii93','grab',[1893,1,17],'honolulu','usa hwn','lili','Overthrow of the Hawaiian Kingdom|推翻夏威夷王國;Liliʻuokalani|利留卡拉尼','The queen gives way|女王讓步',
'Queen Liliʻuokalani plans a new constitution to take back the power that sugar planters forced from her brother. A committee of businessmen, most of American descent, seizes the government while marines from USS Boston stand by. To avoid bloodshed she yields, she writes, to the superior force of the United States. President Cleveland calls it a wrong, but nothing is undone.',
'利留卡拉尼女王打算頒布新憲法，取回蔗糖大亨從她哥哥手中逼走的權力。一群多為美國裔的商人組成委員會奪取政府，美艦波士頓號的陸戰隊在旁待命。為避免流血，她寫下自己是向「美國的優勢武力」讓步。克里夫蘭總統承認這是錯事，卻沒有挽回。',
{works:[w('Hawaii’s Story by Hawaii’s Queen (1898)|夏威夷女王自述夏威夷的故事（1898）','Liliʻuokalani|利留卡拉尼','Her own account of the overthrow, her trial and her imprisonment in a room of the palace, written to persuade Americans not to annex her country. She also wrote the song Aloha ʻOe.','她親筆記述政變、受審與被囚禁在王宮一室的經過，想說服美國人不要併吞她的國家。名曲〈珍重再見〉也出自她手。','Liliʻuokalani')]});
e('y1898','grab',{y:1898,m:8},'honolulu','usa spa','lili','Newlands Resolution|紐蘭茲決議案;Capture of Guam|攻占關島;Annexation of Hawaii|兼併夏威夷','The American ocean|美國的海洋',
'War with Spain makes the Pacific useful to Washington. In June a cruiser fires on Guam; the Spanish governor, who has not heard there is a war, comes out to apologise for having no powder to return the salute. In August the flag of Hawaii is lowered at the palace. More than 21,000 Hawaiians had signed petitions against annexation.',
'與西班牙開戰，讓華府看見太平洋的用處。6 月，美國巡洋艦朝關島開砲，島上西班牙官員還不知道已經開戰，竟出來道歉說沒有火藥可以回禮。8 月，夏威夷國旗在王宮前降下。先前曾有二萬一千多名夏威夷人連署反對兼併。',
{r:[r('usa','USS Charleston|查爾斯頓號','honolulu','guam','manila')],set:'usa:haw gua'});
e('ger99','grab',{y:1899},'ponape','ger spa usa','solf mataafa','German–Spanish Treaty (1899)|1899 年德西條約;Tripartite Convention|三國公約;Second Samoan Civil War','The last sale|最後一批大拍賣',
'Spain, beaten and broke, sells the Carolines, Palau and the northern Marianas to Germany for 25 million pesetas. In December Germany and the United States split Samoa down the middle, and Britain is paid off with Tonga and the northern Solomons. The German governor Wilhelm Solf rules by flattering the chiefs and moving out those who object.',
'西班牙戰敗又破產，把加羅林、帛琉與北馬里亞納以二千五百萬比塞塔賣給德國。12 月，德國與美國把薩摩亞從中間分成兩半，英國則換得東加與索羅門北部的權利。德國總督索爾夫的統治術，是奉承酋長，並把反對者流放出去。',
{set:'ger:nmi pal yap chu poh sam;usa:asa;bri:son sol tem'});
e('phosphate','grab',{y:1900,m:5},'banaba','bri ger mic','','Banaba|巴納巴島;Phosphate mining in Nauru|諾魯磷礦開採;Nauru|諾魯','A doorstop worth a fortune|價值連城的門擋',
'A chemist in Sydney tests a stone used to prop open an office door. It came from Nauru and is almost pure phosphate, the best fertiliser on Earth. The same company finds more on Banaba and has two islanders sign away the mining rights for 999 years at 50 pounds a year. Over eighty years most of both islands is dug up and shipped to the farms of Australia and New Zealand.',
'雪梨一名化學師化驗了一塊拿來擋辦公室門的石頭。它來自諾魯，幾乎是純磷酸鹽，世上最好的肥料。同一家公司在巴納巴島找到更多，讓兩名島民以每年五十鎊的代價，簽字讓出九百九十九年的採礦權。此後八十年，兩座島大半被挖走，運往澳洲與紐西蘭的農場。',
{r:[r('bri','Pacific Islands Company|太平洋群島公司','nauru','banaba')],set:'ger:nau;bri:ban gil tuv lin tok niu coo'});
A.S.note('phosphate','By now Britain has also taken the Gilbert and Ellice Islands, the Cooks and Niue.','此時吉爾伯特與埃利斯群島、庫克群島和紐埃，也都已歸英國。');
e('tonga00','grab',[1900,5,18],'nuku','bri ton','','Tonga|東加','The kingdom that was only protected|只受保護、沒被併吞的王國',
'Tonga signs a treaty of friendship with Britain, which takes charge of its foreign affairs but not of its throne. Alone among the peoples of the Pacific the Tongans keep their own king, their own law and all of their own land. New Zealand is given the Cook Islands and Niue the following year.',
'東加與英國簽訂友好條約，外交交給英國，王位仍是自己的。太平洋各民族中，只有東加人保住了自己的國王、自己的法律與全部土地。隔年，庫克群島與紐埃劃歸紐西蘭。',
{set:'nz:coo niu'});
e('condo','grab',[1906,10,20],'vila','con mel','','New Hebrides|新赫布里底;Vanuatu|萬那杜','The pandemonium|「共管」變「大亂」',
'Neither France nor Britain will let the other have the New Hebrides, so they rule them together: two flags of exactly equal height, two police forces, two kinds of prison, two school systems and a joint court whose first judge is a deaf Spaniard. People call the Condominium the Pandemonium. Islanders are citizens of neither country.',
'英法兩國都不肯把新赫布里底讓給對方，乾脆共同統治：兩面旗必須等高，兩套警察、兩種監獄、兩種學校，外加一個聯合法院，首任院長是位耳背的西班牙人。大家把「共管」（Condominium）戲稱為「大亂」（Pandemonium）。島民則兩國國籍都沒有。',
{set:'con:van;aus:oz pap'});
A.S.note('condo','To the south-west the Australian colonies have been one federation since 1901; it now runs Papua.','西南方的澳洲各殖民地已在 1901 年合組聯邦，如今由它管理巴布亞。');
e('ww1','mand',{y:1914,m:9},'kokopo','aus nz jap ger','solf','Australian occupation of German New Guinea|澳洲占領德屬新幾內亞;Occupation of German Samoa|占領德屬薩摩亞;South Seas Mandate|南洋託管地','The German Pacific vanishes|德國的太平洋消失了',
'Within weeks of the outbreak of war New Zealand takes Samoa without a shot, Australians win a skirmish near Rabaul and take New Guinea and Nauru, and the Japanese navy sails into the Marshalls, Carolines and northern Marianas. After the war the League of Nations tells the conquerors to keep the islands as a “sacred trust”. Nobody asks the islanders.',
'開戰才幾週，紐西蘭兵不血刃拿下薩摩亞；澳洲人在拉包爾附近打贏一場小戰，占領新幾內亞與諾魯；日本海軍則開進馬紹爾、加羅林與北馬里亞納。戰後國際聯盟讓戰勝國以「神聖的託付」之名繼續保有這些島，沒有人問過島民。',
{r:[r('nz','New Zealanders|紐西蘭軍','welling','noumea','suva','apia'),r('aus','Australians|澳軍','bris','port','kokopo'),r('jap','Japanese navy|日本海軍','tokyo','saipan','truk','ponape',[7,171])],set:'nz:sam nzl;aus:ngu bis bou nau;jap:nmi pal yap chu poh mar'});
A.S.note('ww1','(New Zealand has been a self-governing dominion since 1907.)','（紐西蘭自 1907 年起是自治領。）');
e('talune','mand',[1918,11,7],'apia','nz wsm','','Samoa|薩摩亞;Spanish flu|西班牙流感;Mau movement|馬烏運動','The ship nobody stopped|沒有人攔下的船',
'The steamer Talune arrives from Auckland with influenza on board, and the New Zealand administrator lets it dock. In two months more than a fifth of the people of Samoa die, one of the worst losses anywhere in the world. In American Samoa, a few hours away, the governor closes the port and nobody dies. In 2002 a New Zealand prime minister apologises.',
'輪船塔盧恩號從奧克蘭駛來，船上有流感病人，紐西蘭行政官仍准它靠岸。兩個月內，薩摩亞超過五分之一的人死去，是全世界最慘重的損失之一。幾小時航程外的美屬薩摩亞，總督封港，無人死亡。2002 年，紐西蘭總理為此道歉。',
{r:[r('nz','the Talune|塔盧恩號','auck','suva','apia')]});
e('mau','mand',[1929,12,28],'apia','nz wsm','lealo','Mau movement;Tupua Tamasese Lealofi III|圖普阿‧塔馬塞塞‧萊阿洛菲三世;Samoa','Black Saturday in Apia|阿皮亞的黑色星期六',
'The Mau, a movement in blue turbans, refuses taxes and wants Samoa for the Samoans. During a peaceful march New Zealand police open fire, one with a machine gun. The high chief Tupua Tamasese is shot while calling for calm. As many as eleven Samoans die, and a constable. His last message asks that his blood not be avenged: let it make for peace.',
'「馬烏」運動的成員纏著藍頭巾，拒繳稅款，主張薩摩亞是薩摩亞人的。一次和平遊行中，紐西蘭警察開槍，還動用機槍。大酋長塔馬塞塞正高呼冷靜時中彈。多達十一名薩摩亞人死亡，另有一名警員喪命。他臨終交代，不要為他的血報仇，讓它換來和平。',
{works:[w('Dying words, December 1929|臨終遺言，1929 年 12 月','Tupua Tamasese Lealofi III|圖普阿‧塔馬塞塞','He says his blood has been spilt for Samoa and that he is proud to give it; it must not be avenged, for it was spilt in maintaining peace.','他說自己的血是為薩摩亞而流，他引以為傲；不可為此復仇，因為這是為維護和平而流的血。','Tupua Tamasese Lealofi III')]});
e('highland','mand',{y:1930},'goroka','aus mel','leahy','Mick Leahy|米克‧萊希;Papua New Guinea','A million people nobody knew about|外界不知道的一百萬人',
'Maps show the middle of New Guinea as empty mountains. The Australian gold prospector Mick Leahy climbs over the rim and looks down on valley after valley of gardens, home to around a million people. Many take the pale strangers for ghosts of dead relatives. Leahy films the meeting; he also shoots people. It is one of the last great first contacts in history.',
'地圖上，新幾內亞中央只有空白的山。澳洲探金者米克‧萊希翻過山脊，眼前是一座又一座布滿園圃的山谷，住著約一百萬人。許多人以為這些膚色蒼白的陌生人是死去親人的鬼魂。萊希用攝影機拍下相遇，也開槍殺人。這是史上最後幾次大規模的「首度接觸」之一。',
{r:[r('aus','leahy',[-6.7,147],'goroka')]});
e('pearl','war',[1941,12,7],'pearl','jap usa','','Attack on Pearl Harbor|珍珠港事件;Guam|關島;Japanese occupation of Nauru|日本占領諾魯','War from the mandates|戰爭從南洋託管地出發',
'Japan bombs the American fleet in Hawaii and on the same day attacks Guam from Saipan. By mid-1942 it holds Guam, Rabaul, the Gilberts, Nauru, Bougainville, the northern coast of New Guinea and much of the Solomons. Islanders are put to forced labour, or, like most Nauruans, shipped away to Truk. (The whole war is told in the atlas of Imperial Japan.)',
'日本轟炸夏威夷的美國艦隊，同一天又從塞班進攻關島。到 1942 年中，關島、拉包爾、吉爾伯特、諾魯、布干維爾、新幾內亞北岸與索羅門大部都落入日軍手中。島民被迫做苦工，或像多數諾魯人那樣被運往特魯克。（整場戰爭請看「帝國日本」。）',
{r:[r('jap','Japanese carriers|日本航艦部隊',[33,160],[30,195],'pearl'),r('jap','South Seas Force|南海支隊','saipan','guam','kokopo')],set:'jap:gua bis bou son sol gil nau ban ngu'});
A.S.note('pearl','The colours show the greatest extent, reached in 1942.','地圖畫的是 1942 年達到的最大範圍。');
e('guadal','war',[1942,8,7],'guadal','usa jap slb','vouza','Guadalcanal campaign|瓜達康納爾島戰役;Coastwatchers|海岸監視員;Battle of Midway|中途島海戰','Guadalcanal|瓜達康納爾',
'Two months after sinking four Japanese carriers at Midway, US marines land to take an airfield being built on Guadalcanal. Six months of hunger, jungle and night battles follow. Coastwatchers and Solomon Islanders report every move; the scout Jacob Vouza, bayoneted and left for dead, crawls back to give warning. About 19,000 Japanese die, most of hunger and disease. The tide turns here.',
'在中途島擊沉四艘日本航空母艦兩個月後，美國陸戰隊登陸瓜達康納爾，搶下日軍正在修建的機場。此後六個月是飢餓、叢林與夜戰。海岸監視員與索羅門島民回報日軍一舉一動；偵察員沃扎被刺刀捅傷、棄置等死，仍爬回來示警。約一萬九千名日軍喪生，多半死於飢餓與疾病。戰局在此逆轉。',
{r:[r('usa','US Marines|美國陸戰隊','welling','suva','guadal'),r('jap','“Tokyo Express”|「東京特快」','kokopo','guadal')]});
e('pt109','war',[1943,8,2],'kolom','usa jap slb','jfk','Coastwatchers;Solomon Islands|索羅門群島;John F. Kennedy|甘迺迪','A message on a coconut|刻在椰子上的求救信',
'By February 1943 the Japanese have left Guadalcanal, and the Americans climb the Solomons island by island. At night a destroyer cuts the patrol boat PT-109 in two. Its young commander, John F. Kennedy, tows a burned man ashore by the strap of his life jacket held in his teeth. Two islanders, Biuku Gasa and Eroni Kumana, find the crew and carry his message, scratched on a coconut.',
'1943 年 2 月日軍撤離瓜島，美軍沿索羅門群島一島一島北上。夜裡，一艘驅逐艦把巡邏艇 PT-109 撞成兩截。年輕艇長甘迺迪用牙齒咬住救生衣的帶子，把燒傷的部下拖上岸。兩名島民加薩與庫馬納找到船員，把他刻在椰子上的求救訊息送了出去。',
{r:[r('usa','jfk','guadal','kolom')],set:'usa:sol'});
e('tarawa','war',[1943,11,20],'tarawa','usa jap','','Battle of Tarawa|塔拉瓦戰役;Operation Hailstone|冰雹行動','Seventy-six hours|七十六小時',
'The first island of the central Pacific drive is three kilometres long. The tide is too low for the landing craft, and marines wade in under fire. In 76 hours about 1,000 Americans and nearly all of the 4,700 Japanese and Korean defenders and labourers die. Three months later carriers wreck the great base at Truk, and the Marshalls fall.',
'中太平洋攻勢的第一座島只有三公里長。潮水太低，登陸艇過不了礁盤，陸戰隊員頂著砲火涉水上岸。七十六小時內，約一千名美軍陣亡，四千七百名日軍守兵與朝鮮勞工幾乎全數死亡。三個月後，航艦機群重創特魯克大基地，馬紹爾群島也被攻下。',
{r:[r('usa','US Marines|美國陸戰隊','honolulu','tarawa','kwaj')],set:'usa:mar;bri:gil'});
e('saipan','war',[1944,6,15],'saipan','usa jap','','Battle of Saipan|塞班島戰役;Guam;Northern Mariana Islands|北馬里亞納群島','The cliffs of Saipan|塞班的懸崖',
'The Marianas put Tokyo within reach of American bombers, so Japan fights for them to the last. Saipan falls after 24 days and some 29,000 Japanese soldiers’ deaths. Told that the Americans will torture them, hundreds of civilians jump from the northern cliffs. Guam is retaken in July and August; the CHamoru have lived through forced marches and massacres.',
'拿下馬里亞納，美國轟炸機就飛得到東京，日本因此死守到底。塞班島二十四天後陷落，約二萬九千名日軍喪生。平民聽說美軍會凌虐俘虜，數百人從北端懸崖跳下。7、8 月間美軍收復關島，查莫洛人已歷經強迫行軍與屠殺。',
{r:[r('usa','US fleet|美國艦隊','kwaj','saipan','guam')],set:'usa:nmi gua'});
e('tinian','war',[1945,8,6],'tinian','usa jap','','Tinian|天寧島;South Seas Mandate;Trust Territory of the Pacific Islands|太平洋群島託管地','The bomb leaves from Tinian|原子彈從天寧島起飛',
'Before dawn the B-29 Enola Gay takes off from Tinian, for the moment one of the busiest airfields in the world, and drops an atomic bomb on Hiroshima. With the surrender Japan loses every island. In 1947 Washington gets Micronesia as a “strategic” trust territory, the only one of its kind; the old rulers return everywhere else.',
'黎明前，B-29 轟炸機艾諾拉‧蓋號從天寧島起飛，在廣島投下原子彈，當時這裡是全世界最繁忙的機場之一。日本投降後失去所有島嶼。1947 年，華府以唯一的「戰略」託管地名義取得密克羅尼西亞；其他地方則由原來的統治者回來接管。',
{r:[r('usa','Enola Gay|艾諾拉‧蓋號','tinian',[30.5,133.5])],set:'usa:pal yap chu poh;aus:ngu bis bou nau;bri:son sol ban'});
e('bravo','atom',[1954,3,1],'bikini','usa mic','','Bikini Atoll|比基尼環礁;Castle Bravo|城堡行動 Bravo 試爆;Marshall Islands|馬紹爾群島','The day the sun rose twice|太陽升起兩次的那天',
'In 1946 the 167 people of Bikini were asked to leave “for the good of mankind”. Between 1946 and 1958 the United States explodes 67 nuclear devices in the Marshalls. Castle Bravo is a thousand times stronger than Hiroshima and more than twice as strong as planned. White ash falls on Rongelap, where children play in it, and on a Japanese fishing boat. Bikini is still not resettled.',
'1946 年，比基尼一百六十七名居民被要求「為了全人類的福祉」離開。1946 到 1958 年，美國在馬紹爾群島引爆六十七枚核裝置。「Bravo」的威力是廣島原子彈的一千倍，也是預估的兩倍多。白色灰燼落在朗格拉普，孩子們拿來玩耍；也落在一艘日本漁船上。比基尼至今未能重新住人。',
{r:[r('usa','fallout|輻射落塵','bikini','ronge')]});
e('grapple','atom',[1957,5,15],'kiri','bri mic','','Operation Grapple|格拉普行動;Kiribati|吉里巴斯','Britain’s hydrogen bomb|英國的氫彈',
'To stay a great power Britain tests its hydrogen bombs at Malden and Christmas Island. Servicemen are told to sit on the beach with their backs to the flash and their hands over their eyes; some say they saw the bones in their fingers. Gilbertese workers and Fijian soldiers are there too. Many veterans spend the rest of their lives asking for recognition.',
'英國為了維持大國地位，在莫爾登島與聖誕島試爆氫彈。官兵奉命坐在沙灘上背對閃光、雙手遮眼，有人說看見了自己手指的骨頭。吉爾伯特工人與斐濟士兵也在場。許多退伍軍人餘生都在爭取國家承認他們所受的傷害。');
e('hawaii59','atom',[1959,8,21],'honolulu','usa','','Hawaii Admission Act|夏威夷加入聯邦法;Hawaii|夏威夷','The fiftieth star|第五十顆星',
'By a vote of 94 to 6 per cent Hawaii chooses statehood, and becomes the 50th state. The ballot offered only two choices, state or territory; independence was not on it. By now Native Hawaiians are a minority in their own islands. In 1993 the US Congress formally apologises for the overthrow of 1893.',
'夏威夷以九成四對六成四的比數選擇建州，成為美國第五十州。選票上只有「州」與「領地」兩個選項，沒有獨立。此時夏威夷原住民在自己的島上已是少數。1993 年，美國國會為 1893 年的政變正式道歉。');
A.S.events[A.S.events.length-1].d[1]='夏威夷以百分之九十四對六的比例選擇建州，成為美國第五十州。選票上只有「州」與「領地」兩個選項，沒有獨立。此時夏威夷原住民在自己的島上已是少數。1993 年，美國國會為 1893 年的政變正式道歉。';
e('samoa62','free',[1962,1,1],'apia','wsm nz','','Samoa;Mau movement','The first to be free|第一個獨立',
'More than thirty years after Black Saturday, Western Samoa becomes the first Pacific island country to regain independence. The two high chiefs are joint heads of state, and at first only chiefs, the matai, may vote. The Cook Islands choose self-government in free association with New Zealand in 1965, and Niue follows in 1974.',
'黑色星期六過後三十多年，西薩摩亞成為第一個恢復獨立的太平洋島國。兩位大酋長同任國家元首，起初只有「馬他伊」（酋長）能投票。庫克群島 1965 年選擇與紐西蘭自由聯合、自行治理，紐埃在 1974 年跟進。',
{set:'wsm:sam'});
e('westp','free',{y:1969,m:7},'jaya','idn dut mel','','Act of Free Choice|自由選擇法（西巴布亞公投）;Papua conflict|巴布亞衝突','An act of no choice|沒有選擇的「自由選擇」',
'The Dutch prepared western New Guinea for independence, and in December 1961 its people raised the Morning Star flag. Indonesia threatened war and in 1963 took over. The promised vote is now held: 1,025 men picked by the authorities, some under open threat, agree unanimously to join Indonesia. The United Nations takes note. A guerrilla war has gone on ever since.',
'荷蘭人原本準備讓新幾內亞西部獨立，1961 年 12 月當地人升起晨星旗。印尼以開戰相逼，1963 年接管該地。承諾過的表決如今舉行：由當局挑選的一千零二十五名代表，有人還受到公然威脅，一致同意併入印尼。聯合國「知悉」此事。游擊戰從此持續至今。',
{r:[r('idn','Indonesian army|印尼軍隊',[-3.7,128.2],[-2.9,132.3],'jaya')],set:'idn:wpa'});
e('moruroa','atom',[1966,7,2],'moru','fra pol','','French Polynesia|法屬玻里尼西亞;France and weapons of mass destruction|法國核試驗;Moruroa|穆魯羅瓦環礁','De Gaulle’s mushroom cloud|戴高樂的蕈狀雲',
'Having lost Algeria and its desert test site, France moves its bombs to the Tuamotus. In thirty years it carries out 193 tests at Moruroa and Fangataufa, the first 46 or so in the open air. Protest ships sail, New Zealand sends a frigate, and Australia and New Zealand sue. A last series in 1995 sets off riots in Papeete. The tests end for good in January 1996.',
'失去阿爾及利亞與沙漠試驗場後，法國把核彈搬到土木土群島。三十年間，它在穆魯羅瓦與方加陶法進行一百九十三次試爆，前四十多次都在大氣層中。抗議船出航，紐西蘭派出巡防艦，澳紐兩國還告上國際法院。1995 年重啟試爆引發帕皮提暴動。1996 年 1 月，核試永遠結束。',
{r:[r('fra','French test force|法國核試部隊','papeete','moru')]});
e('nauru68','free',[1968,1,31],'nauru','nru aus','rober','Nauru;Hammer DeRoburt|德羅伯特;Phosphate mining in Nauru','The richest little island|最有錢的小島',
'The people of Nauru refuse an offer to be moved to an island off Queensland, and become the smallest republic in the world. They buy out the phosphate company, and in the 1970s their income per head is among the highest on Earth: no taxes, free everything, an airline, a skyscraper in Melbourne. The phosphate is mostly gone by the 1990s, and so is the money.',
'諾魯人拒絕集體遷到昆士蘭外海小島的提議，成為世界上最小的共和國。他們買下磷礦公司，1970 年代平均所得名列全球前茅：不用繳稅，樣樣免費，有自己的航空公司，在墨爾本還有一棟摩天大樓。到 1990 年代，磷礦差不多挖完，錢也沒了。',
{set:'nru:nau'});
e('fiji70','free',[1970,10,10],'suva','fji bri ton','','Fiji|斐濟;Tonga;Pacific Islands Forum|太平洋島國論壇','Fiji and Tonga on their own|斐濟與東加自主',
'Ninety-six years to the day after cession, Fiji becomes independent under Ratu Mara. Its constitution shares out seats by race. Tonga has ended British protection in June. In August 1971 the new states meet Australia and New Zealand in Wellington as the South Pacific Forum, so that they can talk about what the colonial powers will not discuss, French bombs above all.',
'割讓滿九十六年的同一天，斐濟在馬拉領導下獨立，憲法按種族分配席次。東加已在 6 月結束英國保護。1971 年 8 月，新國家與澳紐在威靈頓成立「南太平洋論壇」，好談殖民國不願談的事，尤其是法國的核彈。',
{set:'fji:fij'});
e('png75','free',[1975,9,16],'port','png aus','somare','Papua New Guinea;Michael Somare|索馬雷','Eight hundred languages, one flag|八百種語言，一面國旗',
'Papua New Guinea leaves Australian rule without a war of independence. Michael Somare says the Australian flag is being lowered, not torn down. The new state has more than 800 languages, villages that met the outside world only forty years ago, and one giant copper mine, on Bougainville, whose people have declared their own independence two weeks before.',
'巴布亞紐幾內亞不靠獨立戰爭就脫離澳洲統治。據說典禮上特別強調，澳洲國旗是被「降下」，不是被扯下。這個新國家有八百多種語言，有些村落四十年前才首次接觸外界，還有一座巨大的銅礦在布干維爾，而當地人兩週前剛自行宣布獨立。',
{set:'png:ngu pap bis bou'});
A.S.events[A.S.events.length-1].d[0]=A.S.events[A.S.events.length-1].d[0].replace('Michael Somare says the Australian flag is being lowered, not torn down.','Michael Somare, a former teacher and radio announcer, becomes prime minister.');
A.S.events[A.S.events.length-1].d[1]=A.S.events[A.S.events.length-1].d[1].replace('據說典禮上特別強調，澳洲國旗是被「降下」，不是被扯下。','當過教師與電台播音員的索馬雷出任總理。');
e('y7879','free',[1978,7,7],'honiara','slb tuv kir bri','tabai','Solomon Islands;Tuvalu|吐瓦魯;Kiribati;Banaba','Britain goes home|英國人回家了',
'The Solomon Islands become independent, then Tuvalu in October, after the Polynesian Ellice Islanders vote to leave the Micronesian Gilberts. In July 1979 the Gilberts become Kiribati under a president of 29, Ieremia Tabai: some 800 square kilometres of land in a patch of ocean the size of India. The exiled Banabans, moved to Fiji in 1945, wanted their ruined island separate, and lost.',
'索羅門群島獨立；10 月輪到吐瓦魯，因為玻里尼西亞裔的埃利斯人投票決定與密克羅尼西亞裔的吉爾伯特分家。1979 年 7 月，吉爾伯特成為吉里巴斯，總統塔拜才二十九歲：陸地約八百平方公里，散布在印度那麼大的海域上。1945 年被遷到斐濟的巴納巴人，想讓殘破的家鄉單獨分出，沒有成功。',
{set:'slb:son sol tem;tuv:tuv;kir:gil ban lin'});
A.S.note('y7879','(The map already shows all three.)','（地圖已同時畫出三國。）');
e('vanu80','free',[1980,7,30],'santo','vut con','lini stev','Coconut War|椰子戰爭;Vanuatu;Walter Lini|利尼','The Coconut War|椰子戰爭',
'Weeks before independence Jimmy Stevens, a bearded prophet of land rights with American libertarian backers and a wink from some French officials, blocks the airport of Santo with coconut trees and declares his own state. The British and French troops sent there do nothing. Walter Lini, an Anglican priest, raises the flag of Vanuatu anyway and borrows soldiers from Papua New Guinea, who end it in weeks.',
'獨立前幾週，蓄著大鬍子、鼓吹土地權的史蒂文斯，在美國自由至上主義者資助與部分法國官員默許下，用椰子樹堵住聖托島機場，宣布建國。英法派來的軍隊袖手旁觀。聖公會牧師利尼照樣升起萬那杜國旗，向巴布亞紐幾內亞借兵，幾週內就平定了。',
{r:[r('png','Papua New Guinea soldiers|巴布亞紐幾內亞士兵','port','vila','santo')],set:'vut:van'});
e('compact','free',[1986,11,3],'ponape','fsm mhl plw usa','','Compact of Free Association|自由聯合協定;Federated States of Micronesia|密克羅尼西亞聯邦;Palau|帛琉','Free, in association|獨立，但「自由聯合」',
'The American trust territory breaks up. The northern Marianas choose to be a US commonwealth. The Marshall Islands and the Federated States of Micronesia become independent in free association: American money and the right to live in the United States, in return for the Pentagon’s right to shut out other militaries. Palau, whose constitution bans nuclear weapons, votes again and again before it joins in 1994.',
'美國託管地解體。北馬里亞納選擇成為美國的自治邦；馬紹爾群島與密克羅尼西亞聯邦獨立，並與美國「自由聯合」：美國給錢，也讓他們赴美居住，條件是五角大廈有權把其他國家的軍隊擋在外面。帛琉憲法禁止核武，前後表決多次，1994 年才加入。',
{set:'mhl:mar;fsm:yap chu poh'});
e('fiji87','trou',[1987,5,14],'suva','fji','rab','1987 Fijian coups d\'état|1987 年斐濟政變;Sitiveni Rabuka|蘭布卡;Indo-Fijians','Masked men in parliament|蒙面人闖進國會',
'A month after Fiji elects its first government with a majority of Indo-Fijian members, Lieutenant Colonel Sitiveni Rabuka leads ten masked soldiers into parliament and marches it out. After a second coup he declares a republic and leaves the Commonwealth. Tens of thousands of Indo-Fijians emigrate. In 2023, prime minister again by election, Rabuka publicly apologises.',
'斐濟選出首個以印度裔議員占多數的政府，才過一個月，蘭布卡中校就率十名蒙面士兵闖進國會，把議員押走。第二次政變後，他宣布成立共和國，並脫離大英國協。數萬名印度裔移民海外。2023 年，經由選舉再度出任總理的蘭布卡公開道歉。');
e('ouvea','trou',[1988,5,5],'ouvea','fra kan','tjib','Ouvéa cave hostage taking|烏韋阿岩洞人質事件;Jean-Marie Tjibaou|吉巴烏;Matignon Agreements (1988)|馬提尼翁協議（1988）','The cave on Ouvéa|烏韋阿的岩洞',
'Three days before the French presidential vote is decided, commandos storm a cave where Kanak militants hold gendarmes hostage. Nineteen militants and two soldiers die; some of the Kanak were killed after surrendering. The shock brings both sides to Paris. Jean-Marie Tjibaou shakes the loyalist Jacques Lafleur’s hand and agrees to ten years of peace. A year later a Kanak who thinks him a traitor shoots him.',
'法國總統大選決選投票前三天，突擊隊強攻卡納克武裝人員挾持憲兵的岩洞。十九名武裝人員與兩名士兵喪生，部分卡納克人是投降後才被殺。震驚之下，雙方坐上巴黎的談判桌。吉巴烏與親法派領袖拉弗勒握手，同意十年和平。一年後，一名視他為叛徒的卡納克人開槍殺了他。',
{r:[r('fra','French commandos|法國突擊隊','noumea','ouvea')]});
e('bou88','trou',{y:1988,m:12},'pang','bou png','ona','Bougainville conflict|布干維爾衝突;Panguna mine|潘古納礦場;Francis Ona|奧納','The mine that started a war|引爆戰爭的礦場',
'Panguna earns almost half of Papua New Guinea’s exports, while its waste kills the Jaba River and the villagers see little of the money. Francis Ona, who once worked as a surveyor for the mine, blows up its power lines with stolen explosives. The mine shuts in 1989 and never reopens. Port Moresby blockades the island, cutting off even medicine.',
'潘古納礦場占巴布亞紐幾內亞出口近一半，廢料卻毒死了賈巴河，村民也分不到多少錢。曾在礦場當測量員的奧納，用偷來的炸藥炸毀輸電塔。礦場 1989 年關閉，從此沒有重開。摩士比港政府封鎖全島，連藥品都進不去。',
{r:[r('png','PNG Defence Force|巴布亞紐幾內亞國防軍','port','arawa','pang')],set:'bou:bou'});
e('palau94','free',[1994,10,1],'koror','plw usa','','Palau;Compact of Free Association','The last trust territory|最後一塊託管地',
'Palau becomes independent, and the United Nations Trusteeship Council, with nothing left to look after, suspends its work. The new state’s constitution was the first in the world to ban nuclear weapons. In 1999 Palau opens relations with Taiwan, one of the shrinking number of countries to keep them.',
'帛琉獨立，聯合國託管理事會再也沒有東西可管，於是停止運作。帛琉憲法是世界上第一部明文禁止核武的憲法。1999 年，帛琉與臺灣建交，至今仍是為數漸少的邦交國之一。',
{set:'plw:pal'});
e('peace98','trou',[2001,8,30],'arawa','bou png nz','ona','Bougainville conflict;Autonomous Region of Bougainville|布干維爾自治區;Francis Ona','Peace talks led by women and unarmed soldiers|女性與徒手士兵促成的和平',
'The war has killed up to 15,000 or 20,000 people, more than any in the Pacific since 1945. In 1997 the government hires British mercenaries, and its own army throws them out. New Zealand hosts talks; Bougainville’s women, who hold the land there, press the fighters; the truce is watched by soldiers without guns. The final agreement promises autonomy and, within twenty years, a vote on independence.',
'這場戰爭估計奪走一萬五千到二萬條人命，是 1945 年以來太平洋最慘烈的一場。1997 年政府雇用英國傭兵，反被自己的軍隊趕走。紐西蘭居中安排談判；在當地擁有土地傳承權的女性向戰士施壓；停火由不帶槍的士兵監督。最後的協議承諾給予自治，並在二十年內就獨立舉行公投。',
{set:'png:bou'});
e('nauru01','trou',{y:2001,m:9},'nauru','nru aus','','Nauru Regional Processing Centre|諾魯離岸收容中心;Tampa affair|坦帕號事件;Nauru','An island for rent|出租的島',
'Nauru is bankrupt. Australia, which has just turned away a ship of rescued refugees, offers money if the island will hold asylum seekers in a camp. Closed in 2008 and reopened in 2012, the camp becomes the country’s main income and a byword for despair. The first Pacific island to be dug away for others is now used to keep others out.',
'諾魯破產了。澳洲剛把一艘載著獲救難民的船擋在門外，便出錢請諾魯設營收容尋求庇護者。營區 2008 年關閉，2012 年重開，成為全國主要收入，也成了絕望的代名詞。這座當年為別人挖空自己的島，如今又替別人把人擋在外面。',
{r:[r('aus','Australian navy|澳洲海軍',[-10.4,125],[-9.9,143],'nauru')]});
e('ramsi','trou',[2003,7,24],'honiara','slb aus','','Regional Assistance Mission to Solomon Islands|索羅門群島區域援助團;Solomon Islands','Helping a friend|「幫朋友一把」',
'From 1998 militants of Guadalcanal drive out settlers from Malaita, a Malaitan militia seizes the capital in 2000, and the state falls apart. At its request police and soldiers from Australia, New Zealand and their Pacific neighbours land in Honiara. They collect some 3,700 guns and arrest the worst warlords. The mission stays fourteen years and costs billions.',
'1998 年起，瓜達康納爾武裝分子驅趕馬萊塔移民；2000 年馬萊塔民兵奪取首都，國家瓦解。在政府請求下，澳洲、紐西蘭與太平洋鄰國的軍警登陸荷尼阿拉，收繳約三千七百支槍，逮捕最凶狠的軍閥。援助團一待十四年，花費數十億澳元。',
{r:[r('aus','RAMSI|區域援助團','bris','honiara')]});
e('fiji06','trou',[2006,12,5],'suva','fji','bain','2006 Fijian coup d\'état|2006 年斐濟政變;Frank Bainimarama|姆拜尼馬拉馬;2000 Fijian coup d\'état|2000 年斐濟政變','A coup to end coups|終結政變的政變',
'In 2000 the businessman George Speight held Fiji’s first Indo-Fijian prime minister hostage for 56 days. Now the army commander who put Speight in prison, Frank Bainimarama, overthrows a government he says is too soft on such people. He rules by decree, abolishes race-based seats, calls everyone a Fijian, wins two elections and in 2022 loses one and goes.',
'2000 年，商人史貝特把斐濟首位印度裔總理挾持了五十六天。如今，當年把史貝特關進監獄的軍隊司令姆拜尼馬拉馬，推翻了他認為對這種人太寬容的政府。他以命令治國，廢除按種族分配的席次，規定全體國民都叫斐濟人，贏了兩次選舉，2022 年敗選後交出政權。');
e('tonga06','trou',[2006,11,16],'nuku','ton','','2006 Nukuʻalofa riots|2006 年努瓜婁發暴動;Tonga','The king lets go|國王放手',
'King Tupou IV is dead and parliament goes home without passing reform. Crowds burn much of the business district of Nukuʻalofa, and eight people die. Soldiers from Australia and New Zealand help restore order. The new king agrees to give up most of his powers, and in 2010 Tongans for the first time elect a majority of their parliament. After 165 years the commoners have a say.',
'國王圖普四世去世，國會沒通過改革就休會。群眾燒毀努瓜婁發大半商業區，八人死亡，澳紐派兵協助恢復秩序。新國王同意交出大部分權力。2010 年，東加人首次選出國會多數席次。立國一百六十五年後，平民終於能作主。',
{r:[r('nz','New Zealand and Australian troops|紐澳部隊','auck','nuku')]});
e('paris','sea',[2015,12,12],'funa','tuv kir mhl','','Paris Agreement|巴黎協定;Climate change in Tuvalu|吐瓦魯的氣候變遷;Marshall Islands','“1.5 to stay alive”|「守住 1.5 度才能活命」',
'Tuvalu’s highest point is less than five metres above the sea. At the climate conference in Paris the smallest countries, led by the Marshall Islands’ foreign minister Tony deBrum, build a coalition and get 1.5 degrees written into the agreement. Kiribati has bought land in Fiji, just in case. The world’s average passes 1.5 degrees for a whole year in 2024.',
'吐瓦魯最高點不到海拔五公尺。在巴黎氣候大會上，馬紹爾群島外長德布魯姆帶頭，讓最小的國家組成聯盟，把「1.5 度」寫進協定。吉里巴斯已在斐濟買地，以備不時之需。2024 年，全球平均升溫首度整年超過 1.5 度。');
e('ncref','sea',[2021,12,12],'noumea','fra kan','','2021 New Caledonian independence referendum|2021 年新喀里多尼亞獨立公投;2018 New Caledonian independence referendum|2018 年新喀里多尼亞獨立公投;Nouméa Accord|努美阿協議','Three votes|三次公投',
'The Nouméa Accord of 1998 promised up to three votes on independence. In 2018, 43 per cent say yes; in 2020, almost 47 per cent. Then Covid kills hundreds, many of them Kanak, who ask for time to mourn. Paris holds the third vote anyway. The independence parties stay away, turnout is 44 per cent, and 96.5 per cent vote no. France calls the matter settled. They do not.',
'1998 年《努美阿協議》承諾最多可辦三次獨立公投。2018 年有四成三贊成獨立，2020 年將近四成七。隨後新冠疫情奪走數百條人命，許多是卡納克人，他們請求延期服喪，巴黎仍照原定日期舉行。獨派抵制，投票率僅四成四，九成六五反對獨立。法國說此事已定，獨派不承認。');
e('bouref','sea',{y:2019,m:12},'arawa','bou png','','2019 Bougainvillean independence referendum|2019 年布干維爾獨立公投;Autonomous Region of Bougainville','98 per cent|百分之九十八',
'The promised vote is held on Bougainville. Of the valid votes, 176,928 are for independence and 3,043 for more autonomy: 98.31 per cent. People weep and sing at the counting. But the vote is not binding; the parliament in Port Moresby has the last word, and other provinces are watching.',
'承諾過的公投在布干維爾舉行。有效票中，十七萬六千九百二十八票支持獨立，三千零四十三票選擇擴大自治，獨立派占 98.31%。開票時人們又哭又唱。但公投沒有拘束力，最後決定權在摩士比港的國會，而其他省分都在看著。');
e('china22','sea',{y:2022,m:4},'honiara','slb aus','sog','China–Solomon Islands relations|中國索羅門群島關係;Solomon Islands','A pact that alarms Canberra|讓坎培拉心驚的協定',
'In September 2019 the Solomon Islands dropped Taiwan for China, and Kiribati followed within days. Malaita objected, and in November 2021 rioters burned Honiara’s Chinatown. Now a leaked draft shows that prime minister Sogavare is signing a security pact letting Chinese police and ships come at his request. Washington reopens its embassy after 30 years. In 2024 Nauru switches to Beijing too.',
'2019 年 9 月，索羅門群島與臺灣斷交、改與中國建交，幾天後吉里巴斯跟進。馬萊塔省反對，2021 年 11 月暴民焚燒荷尼阿拉的唐人街。如今外洩草案顯示，總理索加瓦雷要簽一份安全協定，讓中國警察與船艦可應邀前來。美國時隔三十年重開大使館。2024 年，諾魯也轉向北京。');
e('samoa21','sea',[2021,7,23],'apia','wsm','fiam','2021 Samoan constitutional crisis|2021 年薩摩亞憲政危機;Fiamē Naomi Mataʻafa|菲亞梅‧娜奧米‧馬塔阿法','Sworn in under a tent|在帳篷裡宣誓就職',
'After an election decided by one seat, the prime minister of 22 years will not go. Fiamē Naomi Mataʻafa, daughter of the first prime minister, finds the doors of parliament locked and takes her oath in a tent on the lawn. For two months Samoa has two governments. In July the Court of Appeal rules that the tent counted. She is Samoa’s first woman premier.',
'一席之差的選舉後，在位二十二年的總理不肯下台。首任總理之女菲亞梅‧馬塔阿法發現國會大門上了鎖，就在草坪的帳篷裡宣誓。薩摩亞有兩個月同時存在兩個政府。7 月，上訴法院裁定帳篷宣誓有效，她成為薩摩亞首位女總理。');
e('hunga','sea',[2022,1,15],'hunga','ton','','2022 Hunga Tonga–Hunga Haʻapai eruption and tsunami|2022 年洪加東加火山爆發與海嘯;Tonga','The loudest sound in a century|百年來最大的聲響',
'An undersea volcano 65 kilometres from the capital of Tonga explodes with a force not seen since Krakatoa. The plume reaches 57 kilometres, into the mesosphere; the boom is heard in Alaska; pressure waves circle the globe several times. Ash covers the kingdom, tsunami waves sweep the smaller islands and the only cable is cut. Thanks to warning and high ground, only a handful of people die in Tonga.',
'距東加首都六十五公里的海底火山爆發，威力是喀拉喀托火山以來僅見。噴煙衝到五十七公里高的中氣層，巨響傳到阿拉斯加，氣壓波繞行地球數圈。火山灰覆蓋全國，海嘯掃過小島，唯一的海底電纜斷裂。幸好預警及時、居民往高處避難，東加只有數人喪生。');
e('falepili','sea',[2024,8,28],'funa','tuv aus','','Australia–Tuvalu Falepili Union|澳洲吐瓦魯「法勒皮利」聯盟;Obligations of States in respect of Climate Change (ICJ)|各國氣候義務諮詢意見（國際法院）|https://www.icj-cij.org/case/187;Thousands applied for this world-first visa|千人申請全球首創簽證（SBS）|https://www.sbs.com.au/news/article/first-tuvaluans-arrive-in-australia-under-the-new-falepili-treaty/fzy0g06j7','A visa for a sinking country|沉沒之國的簽證',
'A treaty between Australia and Tuvalu comes into force. Up to 280 Tuvaluans a year may move to Australia for good; Tuvalu stays a state whatever the sea does; and Australia gets a say in its security deals. More than 8,700 people, most of the population, enter the first ballot, and the first families arrive in January 2026. In July 2025, on Vanuatu’s initiative, the International Court of Justice says states must act on climate.',
'澳洲與吐瓦魯的條約生效：每年最多二百八十名吐瓦魯人可永久移居澳洲；不論海平面如何，吐瓦魯都仍是國家；澳洲則對其安全協議有發言權。八千七百多人登記首次抽籤，占全國人口大半，首批家庭 2026 年 1 月抵達。2025 年 7 月，在萬那杜推動下，國際法院表示各國有義務因應氣候變遷。',
{r:[r('tuv','first families|首批家庭','funa',[-20,165],[-37.6,150.2])]});
e('nc24','sea',[2024,5,13],'noumea','fra kan','','2024 New Caledonia unrest|2024 年新喀里多尼亞騷亂;Bougival Accord|布吉瓦爾協議','Nouméa burns|努美阿大火',
'Paris votes to let more recent arrivals vote in provincial elections. To the Kanak this means being outnumbered for ever. Barricades go up, hundreds of businesses burn and 14 people die. France declares a state of emergency, bans TikTok and flies seven independence activists to prisons 17,000 kilometres away. The law is shelved, but about a tenth of the economy is gone.',
'巴黎國會表決放寬選舉資格，讓較晚移入的居民也能在省級選舉投票。對卡納克人來說，這等於永遠淪為少數。街頭築起路障，數百家商號被燒，十四人死亡。法國宣布緊急狀態，封鎖 TikTok，並把七名獨派人士送往一萬七千公里外的本土監獄。法案擱置，經濟卻已縮水約一成。',
{r:[r('fra','French reinforcements|法國增援部隊',[-24,150],'noumea')]});
e('samoa25','sea',[2025,8,29],'apia','wsm','fiam','2025 Samoan general election|2025 年薩摩亞大選','Samoa votes early|薩摩亞提前投票',
'Fiamē’s own party has split, her budget has been voted down and she calls an election a year early. The FAST party she once led wins without her under Laʻauli Leuatea Schmidt, who becomes prime minister; her new party keeps only a few seats. Next month the Pacific leaders meet in Honiara and leave all outside partners, China, Taiwan and the United States included, off the guest list.',
'菲亞梅的政黨分裂，預算案遭否決，她只好提前一年改選。她領導過的 FAST 黨在拉奧利‧施密特率領下少了她照樣獲勝，施密特出任總理，她的新政黨只剩幾席。次月，太平洋領袖在荷尼阿拉開會，把中國、臺灣與美國在內的所有外部夥伴都排除在邀請名單外。');
e('nc26','sea',{y:2026,m:6,y2:2026},'noumea','fra kan','','Bougival Accord;New Caledonia: the Pacific territory waits on a French election|新喀里多尼亞等待法國大選（洛伊研究所）|https://lowyinstitute.org/the-interpreter/new-caledonia-the-pacific-territory-waits-on-a-french-election;Provincial elections of 28 June 2026|2026 年 6 月 28 日省級選舉（vie-publique）|https://www.vie-publique.fr/en-bref/303820-nouvelle-caledonie-elections-provinciales-le-28-juin-2026','A state that was not|沒有成立的「國家」',
'The Bougival accord of July 2025 would have made New Caledonia a “state” inside France. The main independence front, the FLNKS, rejects it, others follow, and by April 2026 Paris drops it. Long-delayed elections are held on 28 June: the independence parties win 26 of 54 seats and the loyalists 24, who govern with the help of a small centre party. Everyone now waits for France’s presidential election of 2027.',
'2025 年 7 月的布吉瓦爾協議，本要讓新喀里多尼亞成為法國境內的一個「國家」。獨派主力 FLNKS 拒絕，其他黨派跟著退出，2026 年 4 月巴黎放棄。一延再延的選舉 6 月 28 日舉行：五十四席中獨派拿下二十六席，親法派二十四席，後者靠中間小黨支持執政。各方都在等 2027 年的法國總統大選。');
delete A.S.events[A.S.events.length-1].date.y2;
e('bou26','sea',[2026,12,2],'port','png bou','tor mar','Autonomous Region of Bougainville|布干維爾自治區;PNG PM pledges pathway for Bougainville independence|巴布亞紐幾內亞總理承諾布干維爾獨立進程（NIT）|https://nit.com.au/02-12-2026/27849/png-pm-pledges-pathway-for-bougainville-independence;Bougainville leaders reaffirm 2030 roadmap|布干維爾領袖重申 2030 年路線圖（PINA）|https://pina.com.fj/2026/12/21/bougainville-leaders-reaffirm-2030-independence-roadmap-after-png-parliament-rejection/','Parliament says no to Bougainville|國會對布干維爾說不',
'Seven years after the referendum, the parliament of Papua New Guinea finally votes on Bougainville’s independence: 25 for, 81 against, far short of the three-quarters needed. Prime Minister Marape offers fifteen years of self-government and then another vote. President Toroama’s side refuses. On 16 December its leaders reaffirm self-government from September 2027 and independence on 1 September 2030, by peaceful means.',
'公投七年後，巴布亞紐幾內亞國會終於就布干維爾獨立表決：二十五票贊成，八十一票反對，遠低於所需的四分之三。總理馬拉佩提議先自治十五年再表決一次。托羅阿馬一方拒絕。12 月 16 日，布干維爾領袖重申以和平方式推進：2027 年 9 月起自治，2030 年 9 月 1 日獨立。');
e('now','sea',{y:2026,m:12},'suva','fji slb aus','rab','WRIT ISSUED: Fijians face dual vote|斐濟宣布大選與修憲公投（PINA）|https://pina.com.fj/2026/12/21/writ-issued-fijians-face-dual-vote-on-government-and-new-constitution-on-03-february/;2026 in Australia|2026 年的澳洲;Pacific Islands News Roundup|太平洋島國新聞彙整（Pacific Islands Report）|https://pireport.org/2026/12/24/pacific-islands-news-roundup-december-17-december-23-2026/','Late 2026: everyone is courting the islands|2026 年底：人人都來討好島國',
'Fiji’s parliament is dissolved on 20 December. On 3 February 2027 Fijians will elect a government and vote on a new constitution, with the coup leader of 1987 as prime minister. Australia has signed security agreements this year with Vanuatu, Fiji and, on 25 November, the Solomon Islands, all to keep China’s forces at a distance. The islands are small; the ocean between them is not. (Checked 28 December 2026.)',
'斐濟國會 12 月 20 日解散。2027 年 2 月 3 日，斐濟人將選出新政府，同時就新憲法公投，而現任總理正是 1987 年的政變領袖。澳洲今年陸續與萬那杜、斐濟，以及 11 月 25 日與索羅門群島簽訂安全協議，用意都是讓中國軍力保持距離。島很小，島與島之間的海可不小。（查核日期：2026 年 12 月 28 日）',
{r:[r('aus','security agreements|安全協議','canb','honiara'),r('aus','security agreements|安全協議','canb','suva')]});
A.S.events.sort((a,b)=>a.date.y-b.date.y||(a.date.m||0)-(b.date.m||0)||(a.date.d||0)-(b.date.d||0));
A.S.events.push(A.S.events.splice(A.S.events.findIndex(x=>x.id==='now'),1)[0]);
A.write('pacific',{geo:'oceania',grid:20,title:'Pacific Islands Atlas|太平洋島國地圖',short:'Pacific Islands|太平洋島國',sub:'From the first protectorates to today (1842–2026): sugar, phosphate, atomic bombs, independence and the rising sea|從最早的保護國到今天（1842–2026）：蔗糖、磷礦、原子彈、獨立與上升的海面',accent:'#2f7f8f',focus:[20,30],bbox:[-50,34,112,255],
views:[['all','Whole Pacific|全太平洋',[-46,30,114,254]],['mel','Melanesia|美拉尼西亞',[-24,2,138,182]],['mic','Micronesia|密克羅尼西亞',[-4,20,130,178]],['pol','Polynesia|玻里尼西亞',[-28,24,180,252]]],
labels:[[8,190,'Pacific Ocean|太平洋','sea'],[-16,154,'Coral Sea|珊瑚海','sea'],[-37,163,'Tasman Sea|塔斯曼海','sea'],[-2,113,'Borneo|婆羅洲'],[13,123,'Philippines|菲律賓']],
phases:[['grab','#8f2f3f','The islands are taken|島嶼被瓜分','1842–1906'],['mand','#3f8f8a','Mandates|託管地','1914–1930'],['war','#c0504a','Pacific War|太平洋戰爭','1941–1945'],['atom','#4a4a4a','The nuclear Pacific|核子太平洋','1954–1996'],['free','#2f8f5f','Independence|獨立','1962–1994'],['trou','#c07a4a','Coups and conflicts|政變與衝突','1987–2006'],['sea','#4f9bc4','Rising sea, rival powers|海面上升，大國競逐','2015–2026']],
intro:['In sixty years nearly every island in the Pacific got a foreign flag. In the thirty years after 1962 most of them took it down again, some have not, and a few never wanted to.|六十年內，太平洋幾乎每座島都插上了外國旗。1962 年後的三十年，多數島把它降了下來；有些至今沒有，也有少數從沒想過要降。','Hawaii, New Caledonia, French Polynesia, Guam and western New Guinea are part of this story because the question is still being asked there.|夏威夷、新喀里多尼亞、法屬玻里尼西亞、關島與新幾內亞西部也在這個故事裡，因為在那些地方，這個問題還在問。'],
caveats:['Small islands are drawn with a patch of sea around them so that they can be seen; the patches are not sea borders.|小島周圍加畫了一圈海面，否則看不見；那不是海域界線。','In the Pacific War whole island groups change colour at once. Many Japanese garrisons, among them Rabaul and Truk, were bypassed and held out until 1945.|太平洋戰爭以整個島群換色；拉包爾、特魯克等許多日軍據點其實是被繞過，一直守到 1945 年。','On Bougainville the colour from 1988 to 2001 shows the rebellion; government troops held parts of the island for much of that time.|布干維爾 1988 至 2001 年的顏色代表反抗勢力，其間政府軍也長期控制部分地區。','Death tolls for epidemics and for the Bougainville war are estimates. Last checked 28 December 2026.|疫病與布干維爾戰爭的死亡人數都是估計。最後查核日期為 2026 年 12 月 28 日。'],
power:['Why do great powers want tiny islands?|大國為什麼要小島？','First for what could be dug, grown or caught there: phosphate, copra, sugar, people. Then for where they are: coaling stations, airfields, places far enough from home to test a bomb.|起先是為了能挖、能種、能抓的東西：磷礦、椰乾、蔗糖和人。後來是為了位置：加煤站、機場，以及離本國夠遠、可以試炸彈的地方。','Now each small state has a vote at the United Nations and an ocean zone larger than most countries. That is why Beijing, Washington and Canberra all send delegations, and why the islanders have learned to ask all of them about the climate first.|如今每個小國在聯合國都有一票，也擁有比多數國家還大的海域。所以北京、華府與坎培拉都派代表團來，島民也學會先問他們一句：氣候怎麼辦？']});
