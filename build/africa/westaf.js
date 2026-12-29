const A=require('./af.js')();const {e,w,r,u,flag}=A;
A.fac([
['fr','#3b5a9a',flag('v','#0055a4 #ffffff #ef4135'),'Ponty to de Gaulle (French West Africa)|龐蒂到戴高樂（法屬西非）','France|法國'],
['uk','#7c6f9c','英','Lugard to Macmillan (British West Africa)|盧吉到麥米倫（英屬西非）','Britain|英國'],
['ger','#5a5a5a','德','German Togoland|德屬多哥蘭','Germany|德國'],
['pt','#4f8f4a','葡','Salazar (Portuguese Guinea)|薩拉查（葡屬幾內亞）','Portugal|葡萄牙'],
['lbr','#8f5f6f',flag('h','#bf0a30 #ffffff #bf0a30 #ffffff #bf0a30','<rect x="4" y="16" width="34" height="34" fill="#002868"/>'),'Tubman, Doe and Sirleaf (Liberia)|塔布曼、多伊與瑟利夫（賴比瑞亞）','Liberia|賴比瑞亞'],
['gh','#c9a227',flag('h','#ce1126 #fcd116 #006b3f','<path d="M50 38L54 48H64L56 54L59 64L50 58L41 64L44 54L36 48H46Z" fill="#000"/>'),'Kwame Nkrumah (Ghana)|恩克魯瑪（迦納）','Ghana|迦納'],
['gn','#a8562f',flag('v','#ce1126 #fcd116 #009460'),'Sékou Touré to Doumbouya (Guinea)|杜爾到敦布亞（幾內亞）','Guinea|幾內亞'],
['ng','#2f7d4f',flag('v','#008751 #ffffff #008751'),'Gowon to Tinubu (Nigeria)|戈翁到提努布（奈及利亞）','Nigeria|奈及利亞'],
['bia','#d4783a',flag('h','#ce1126 #000000 #009e49','<circle cx="50" cy="58" r="10" fill="#fcd116"/>'),'Ojukwu (Biafra)|奧朱古（比亞法拉）','Biafra|比亞法拉'],
['ci','#d9923f',flag('v','#f77f00 #ffffff #009e60'),'Houphouët-Boigny to Ouattara (Ivory Coast)|伍弗布尼到瓦塔拉（象牙海岸）','Ivory Coast|象牙海岸'],
['fn','#8a6a3a','新','Guillaume Soro (Forces Nouvelles)|索羅（新軍）','Forces Nouvelles|新軍'],
['sn','#5f9e6f',flag('v','#00853f #fdef42 #e31b23'),'Senghor to Faye (Senegal, with the Gambia)|桑戈爾到法耶（塞內加爾；含甘比亞）','Senegal|塞內加爾'],
['ml','#8fae3a',flag('v','#14b53a #fcd116 #ce1126'),'Keïta to Goïta (Mali)|凱塔到戈伊塔（馬利）','Mali|馬利'],
['bf','#a83a4a',flag('h','#ef2b2d #009e49'),'Sankara to Traoré (Upper Volta / Burkina Faso)|桑卡拉到特拉奧雷（上伏塔／布吉納法索）','Burkina Faso|布吉納法索'],
['ne','#c98a5a',flag('h','#e05206 #ffffff #0db02b'),'Diori to Tiani (Niger)|狄奧里到提亞尼（尼日）','Niger|尼日'],
['oth','#8fa3a8','獨','Other independent states (Togo, Benin, Mauritania)|其他獨立國（多哥、貝南、茅利塔尼亞）','Other states|其他獨立國'],
['gw','#6b8f3f','幾','Amílcar Cabral’s PAIGC (Guinea-Bissau)|卡布拉爾的幾佛獨立黨（幾內亞比索）','Guinea-Bissau|幾內亞比索'],
['sl','#4f9fae',flag('h','#1eb53a #ffffff #0072c6'),'Kabbah (Sierra Leone)|卡巴（獅子山）','Sierra Leone|獅子山'],
['npf','#5a3f8f','泰','Charles Taylor (NPFL)|查爾斯‧泰勒（愛國陣線）','Taylor|泰勒'],
['ruf','#7a2f2f','聯','Foday Sankoh (RUF)|桑科（革命聯合陣線）','RUF|革命聯合陣線'],
['boko','#2a2a2a','博','Shekau (Boko Haram and ISWAP)|謝考（博科聖地與伊斯蘭國西非省）','Boko Haram|博科聖地'],
['jih','#3a4a3a','聖','Iyad Ag Ghaly (JNIM) and Islamic State Sahel|伊亞德‧阿格‧加利（JNIM）與薩赫爾伊斯蘭國','Jihadists|聖戰組織'],
['aza','#4b6e91','阿','Tuareg separatists (Azawad)|圖阿雷格獨立派（阿扎瓦德）','Azawad|阿扎瓦德']]);
A.per([
['nkr','gh','Kwame Nkrumah|恩克魯瑪','1909–1972','First leader of free Ghana|獨立迦納首任領袖'],
['toure','gn','Ahmed Sékou Touré|塞古‧杜爾','1922–1984','Said no to de Gaulle|向戴高樂說不的人'],
['houph','ci','Félix Houphouët-Boigny|伍弗布尼','1905–1993','President of Ivory Coast, 1960–93|1960–93 年象牙海岸總統'],
['sengh','sn','Léopold Sédar Senghor|桑戈爾','1906–2001','Poet and first president of Senegal|詩人、塞內加爾首任總統'],
['balewa','ng','Abubakar Tafawa Balewa|巴勒瓦','1912–1966','Prime minister of Nigeria, murdered in the first coup|死於首次政變的奈及利亞總理'],
['gowon','ng','Yakubu Gowon|戈翁','born 1934','Nigerian head of state, 1966–75|1966–75 年奈及利亞元首'],
['ojuk','bia','C. Odumegwu Ojukwu|奧朱古','1933–2011','Leader of Biafra|比亞法拉領袖'],
['cabral','gw','Amílcar Cabral|卡布拉爾','1924–1973','Agronomist who led the war against Portugal|領導抗葡戰爭的農學家'],
['doe','lbr','Samuel Doe|多伊','1951–1990','Sergeant who seized Liberia|奪權的賴比瑞亞士官'],
['taylor','npf','Charles Taylor|查爾斯‧泰勒','born 1948','Warlord and president, jailed for war crimes|軍閥兼總統，因戰爭罪入獄'],
['sankoh','ruf','Foday Sankoh|桑科','1937–2003','Leader of the RUF|革命聯合陣線首領'],
['sirl','lbr','Ellen Johnson Sirleaf|瑟利夫','born 1938','Africa’s first elected woman president|非洲首位民選女總統'],
['sank','bf','Thomas Sankara|桑卡拉','1949–1987','Revolutionary captain|革命上尉'],
['saro','ng','Ken Saro-Wiwa|薩羅威瓦','1941–1995','Writer hanged for defending Ogoniland|為奧戈尼人發聲而遭絞死的作家'],
['abacha','ng','Sani Abacha|阿巴查','1943–1998','Dictator of Nigeria, 1993–98|1993–98 年奈及利亞獨裁者'],
['gbagbo','ci','Laurent Gbagbo|巴波','born 1945','President who refused to leave|拒絕下臺的總統'],
['shekau','boko','Abubakar Shekau|謝考','d. 2021','Leader of Boko Haram|博科聖地首領'],
['ghaly','jih','Iyad Ag Ghaly|伊亞德‧阿格‧加利','born c. 1954','Tuareg rebel who became head of JNIM|由圖阿雷格反抗軍領袖成為 JNIM 首領'],
['goita','ml','Assimi Goïta|戈伊塔','born c. 1983','Ruler of Mali since 2020|2020 年起掌權的馬利軍官'],
['traore','bf','Ibrahim Traoré|特拉奧雷','born 1988','Ruler of Burkina Faso since 2022|2022 年起掌權的布吉納法索上尉'],
['tiani','ne','Abdourahamane Tiani|提亞尼','born c. 1961','Ruler of Niger since 2023|2023 年起掌權的尼日將軍']]);
A.pl([
['dakar',14.69,-17.45,'Dakar|達卡'],['thiaroye',14.75,-17.35,'Thiaroye|蒂亞魯瓦'],['conakry',9.54,-13.68,'Conakry|柯那克里'],['accra',5.56,-0.2,'Accra|阿克拉'],['lome',6.13,1.22,'Lomé|洛梅'],['lagos',6.45,3.39,'Lagos|拉哥斯'],['kaduna',10.52,7.44,'Kaduna|卡杜納'],['enugu',6.45,7.5,'Enugu|埃努古'],['umuahia',5.53,7.49,'Umuahia|烏穆阿希亞'],['uli',5.78,6.85,'Uli airstrip|烏利機場'],['ph',4.78,7.01,'Port Harcourt|哈科特港'],['nsukka',6.86,7.39,'Nsukka|恩蘇卡'],['ore',6.75,4.88,'Ore|奧雷','battle'],['aba',5.11,7.37,'Aba|阿巴'],['abidjan',5.35,-4.02,'Abidjan|阿必尚'],['bouake',7.69,-5.03,'Bouaké|布瓦凱'],['bissau',11.86,-15.6,'Bissau|比索'],['boe',11.76,-14.2,'Madina do Boé|馬迪納杜博埃'],['monrovia',6.3,-10.8,'Monrovia|蒙羅維亞'],['gbarnga',7,-9.47,'Gbarnga|邦加'],['butuo',7.35,-8.45,'Butuo|布圖奧'],['freetown',8.48,-13.23,'Freetown|自由城'],['koidu',8.64,-10.97,'Koidu (Kono diamonds)|科伊杜（科諾鑽石區）'],['ouaga',12.37,-1.52,'Ouagadougou|瓦加杜古'],['niamey',13.51,2.11,'Niamey|尼阿美'],['bamako',12.64,-8,'Bamako|巴馬科'],['kidal',18.44,1.41,'Kidal|基達爾'],['gao',16.27,-0.04,'Gao|加奧'],['timb',16.77,-3.01,'Timbuktu|廷巴克圖'],['konna',14.94,-3.89,'Konna|孔納','battle'],['tinz',19.95,2.97,'Tinzaouaten|廷扎瓦滕','battle'],['maid',11.85,13.16,'Maiduguri|邁杜古里'],['chibok',10.87,12.85,'Chibok|奇博克'],['abuja',9.06,7.49,'Abuja|阿布加'],['bori',4.67,7.37,'Bori (Ogoniland)|博里（奧戈尼地區）'],['kayes',14.45,-11.44,'Kayes|卡伊'],['meliandou',8.62,-10.06,'Méliandou|梅連杜'],['djibo',14.1,-1.63,'Djibo|吉博'],['banjul',13.45,-16.58,'Banjul|班竹'],['bouna',9.27,-3,'Bouna|布納'],['sokoto',13.06,5.24,'Sokoto|索科托']]);
A.rg([
['sen','fr','Senegal|塞內加爾',[14.6,-14.8],'SEN:Dakar;Diourbel;Fatick;Kaffrine;Kaolack;Kolda;Louga;Matam;Saint-Louis;Sédhiou;Tambacounda;Thiès;Ziguinchor;Kédougou'],
['gam','uk','The Gambia|甘比亞',[13.45,-15.6],'GMB:*'],
['mau','fr','Mauritania|茅利塔尼亞',[19.5,-10.5],'MRT:*'],
['gbi','pt','Guinea-Bissau|幾內亞比索',[12,-15],'GNB:*'],
['gui','fr','Guinea|幾內亞',[10.8,-11.3],'GIN:*'],
['sle','uk','Eastern Sierra Leone|獅子山東部',[8.2,-10.95],'SLE:Eastern'],
['slw','uk','Western Sierra Leone|獅子山西部',[8.6,-12.1],'SLE:Northern;Southern;Western Area'],
['mon','lbr','Monrovia and the coast|蒙羅維亞與海岸',[6.4,-10.5],'LBR:Montserrado;Margibi;Bomi;Grand Bassa;Grand Cape Mount'],
['lup','lbr','Upcountry Liberia|賴比瑞亞內陸',[6.4,-8.9],'LBR:Bong;Nimba;Lofa;Gbarpolu;Grand Gedeh;Grand Kru;Maryland;River Cess;River Gee;Sinoe'],
['cin','fr','Northern Ivory Coast|象牙海岸北部',[9.1,-5.6],'CIV:Savanes;Denguélé;Worodougou;Bafing;Vallée du Bandama;Zanzan'],
['cis','fr','Southern Ivory Coast|象牙海岸南部',[6.4,-5.4],'CIV:Agnéby;Bas-Sassandra;Comoé;Dix-Huit Montagnes;Fromager;Haut-Sassandra;Lacs;Lagunes;Marahoué;Moyen-Cavally;N\'zi-Comoé;Sud-Bandama;Sud-Comoé'],
['gha','uk','Gold Coast / Ghana|黃金海岸／迦納',[7.6,-1.2],'GHA:Ashanti;Brong-Ahafo;Central;Eastern;Greater Accra;Northern;Upper East;Upper West;Western'],
['vol','ger','British Togoland / Volta|英屬多哥蘭／沃爾特',[7,.45],'GHA:Volta'],
['tog','ger','Togo|多哥',[8.6,1.05],'TGO:*'],
['bnn','fr','Dahomey / Benin|達荷美／貝南',[9.4,2.3],'BEN:*'],
['bur','fr','Upper Volta / Burkina Faso|上伏塔／布吉納法索',[12.3,-1.8],'BFA:*'],
['mls','fr','Southern Mali|馬利南部',[13.3,-7.4],'MLI:Bamako;Kayes;Koulikoro;Mopti;Ségou;Wassoulou'],
['mln','fr','Northern Mali|馬利北部',[19,-1.8],'MLI:Gao;Kidal;Tombouctou'],
['nig','fr','Niger|尼日',[17,9.4],'NER:*'],
['nwn','uk','Northern Nigeria|奈及利亞北部',[11,7.3],'NGA:Kano State;Katsina State;Kaduna State;Sokoto State;Kebbi State;Zamfara State;Jigawa State;Bauchi State;Gombe State;Niger State;Federal Capital Territory;Plateau State;Nasarawa State;Benue State;Taraba State;Kogi State;Kwara State'],
['nbo','uk','Borno and Adamawa|博爾諾與阿達馬瓦',[11.5,12.7],'NGA:Borno State;Yobe State;Adamawa State'],
['nsw','uk','Western Nigeria|奈及利亞西部',[7.6,4],'NGA:Oyo State;Osun State;Ogun State;Lagos;Ekiti State;Ondo State'],
['nmw','uk','Mid-West|中西部',[6.2,5.9],'NGA:Edo State;Delta State'],
['nea','uk','Eastern Nigeria (Igbo heartland)|奈及利亞東部（伊博地區）',[5.95,7.4],'NGA:Anambra State;Enugu State;Ebonyi State;Imo State;Abia State'],
['ncs','uk','Niger Delta and the southeast coast|尼日河三角洲與東南海岸',[4.9,7.9],'NGA:Rivers State;Bayelsa State;Akwa Ibom State;Cross River State']]);
const NG='nwn nbo nsw nmw nea ncs';
e('aof','col',{y:1904},'dakar','fr uk ger lbr','','French West Africa|法屬西非;Indirect rule|間接統治','Two ways to run a colony|兩種殖民辦法',
'France puts its eight West African territories under one governor-general, who moves to Dakar. Orders go down from him to the village chief, and men must give unpaid days of work. Four old towns in Senegal elect a deputy to Paris; nobody else counts as a citizen. Britain leaves emirs and chiefs in place and governs through them. Both build railways from mine and farm to the harbour, not from country to country.',
'法國把西非各領地歸一位總督管轄，駐地移到達卡，命令一路下達到村長，男子須服無償勞役。只有塞內加爾四座老城能選議員到巴黎，其他人都不算公民。英國則保留各地酋長，透過他們治理。兩國修的鐵路都從礦區、農地直通港口，不連接彼此的國家。',
{works:[w('Things Fall Apart (1958)|《分崩離析》（1958）','Chinua Achebe|阿契貝','An Igbo village meets the first missionaries and the first district officer. The story is told from inside, for once.','一座伊博村落迎來第一批傳教士與第一位殖民官，這次故事由村裡的人來說。','Things Fall Apart|分崩離析')]});
e('ww1','col',{y:1914,m:8},'lome','uk fr ger','','Togoland campaign|多哥蘭戰役;Senegalese Tirailleurs|塞內加爾步兵;Volta-Bani War|伏塔巴尼戰爭','The first shot of the Great War in Africa|一次大戰在非洲的第一槍',
'German Togoland is taken in three weeks and split between Britain and France. France drafts some 170,000 West Africans for the trenches of Europe; about 30,000 die. In what is now Burkina Faso, villages that refuse the draft rise in 1915 and are shelled into submission.',
'德屬多哥蘭三週內失守，由英法瓜分。法國徵調約十七萬西非人到歐洲戰壕，約三萬人陣亡。在今日的布吉納法索，拒絕徵兵的村莊 1915 年起事，遭大砲轟平。',
{r:[r('uk','British column|英軍','accra','lome'),r('fr','French column|法軍',[6.4,2.3],'lome')],set:'uk:vol;fr:tog'});
e('women','col',{y:1929,m:11},'aba','uk','','Women’s War|婦女戰爭;Aba|阿巴','The Women’s War|婦女戰爭',
'A rumour that women will be taxed sets off a revolt in southeastern Nigeria. Tens of thousands of market women surround the chiefs the British have invented, sing at them, sit on them and burn native courts. Soldiers shoot more than fifty. The tax is dropped and the system of appointed chiefs is changed.',
'謠傳女性也要繳稅，奈及利亞東南部因此爆發抗爭。數萬名市場婦女包圍英國人憑空設立的酋長，對他們唱歌嘲諷、團團圍坐，燒毀土著法庭。士兵開槍打死五十多人。官方放棄徵稅，也改掉指派酋長的制度。');
e('thiaroye','col',[1944,12,1],'thiaroye','fr','','Thiaroye massacre|蒂亞魯瓦屠殺;Senegalese Tirailleurs','Thiaroye: soldiers shot for asking for their pay|蒂亞魯瓦：討薪的士兵遭槍殺',
'West Africans freed from German prison camps are waiting near Dakar to be sent home. They demand the back pay they are owed. At dawn French troops open fire. The official count was 35 dead, later 70; historians suspect many more. In 2024 France’s president called it a massacre.',
'從德國戰俘營獲釋的西非士兵，在達卡附近等候返鄉，要求補發積欠的薪餉。清晨，法軍開火。官方先說三十五人死亡，後來改為七十人，史家懷疑遠不止此。2024 年，法國總統承認這是一場屠殺。');
e('ghana','free',[1957,3,6],'accra','gh uk','nkr','Kwame Nkrumah|恩克魯瑪;Ghana|迦納;Gold Coast (British colony)|英屬黃金海岸;1948 Accra riots|1948 年阿克拉暴動','Ghana, the first to be free|迦納，第一個獨立',
'In 1948 police shoot ex-soldiers marching for their pensions in Accra, and the cocoa colony boils over. Kwame Nkrumah, back from America and London, wins an election from his prison cell. At midnight on 6 March 1957 he tells the crowd that Ghana’s freedom means nothing unless all Africa is free. British Togoland has voted to join him.',
'1948 年，阿克拉警察向爭取撫卹的退伍軍人開槍，這個可可殖民地沸騰起來。從美國與倫敦歸來的恩克魯瑪，在牢房裡贏得選舉。1957 年 3 月 6 日午夜，他告訴群眾：非洲若不能全部解放，迦納的獨立就沒有意義。英屬多哥蘭已先投票併入。',
{set:'gh:gha vol',works:[w('Independence speech, 6 March 1957|獨立演說，1957 年 3 月 6 日','Kwame Nkrumah|恩克魯瑪','The sentence every African schoolchild learns.','非洲學童都學過的一句話。','Kwame Nkrumah','Our independence is meaningless unless it is linked up with the total liberation of Africa|我們的獨立若不與全非洲的解放相連，就毫無意義')]});
e('guinea','free',[1958,10,2],'conakry','gn fr','toure','1958 Guinean constitutional referendum|1958 年幾內亞公投;Ahmed Sékou Touré|塞古‧杜爾','Guinea says no|幾內亞說不',
'De Gaulle offers his colonies a choice: self-government inside a French Community, or independence and no more help. Only Guinea votes no, by about 95 per cent. The French leave within weeks and take away files, medicines, even light fittings. Sékou Touré turns to Moscow and becomes a tyrant; tens of thousands die or vanish under him.',
'戴高樂要殖民地二選一：留在法蘭西共同體內自治，或者獨立但斷絕援助。只有幾內亞投下反對票，比例約九成五。法國人幾週內撤走，連檔案、藥品、燈具都拆光。塞古‧杜爾轉向莫斯科，後來成為暴君，在他治下數萬人死亡或失蹤。',
{set:'gn:gui'});
e('y1960','free',{y:1960},'dakar','sn ml ci ne bf oth ng','houph sengh balewa','Year of Africa|非洲年;Félix Houphouët-Boigny|伍弗布尼;Léopold Sédar Senghor|桑戈爾;CFA franc|非洲法郎;Nigeria|奈及利亞','1960: the year of Africa|1960：非洲年',
'Faced with a war in Algeria, de Gaulle lets the rest go, in most cases by handing over to men he trusts. The new states keep the franc tied to the Treasury in Paris, French bases and French advisers. On 1 October Nigeria becomes independent, with 45 million people in three regions, each run by the party of its largest people. The seeds of its war are in that sentence.',
'戴高樂深陷阿爾及利亞戰爭，索性讓其他領地獨立，多半交給他信得過的人。新國家仍使用與巴黎國庫掛鉤的法郎，保留法國基地與顧問。10 月 1 日，擁有四千五百萬人口的奈及利亞獨立，三大區各由當地最大民族的政黨把持。內戰的種子就埋在這裡。',
{set:'sn:sen;ml:mls mln;ci:cin cis;ne:nig;bf:bur;oth:tog bnn mau;ng:'+NG});
A.S.note('y1960','Sierra Leone follows in 1961 and the Gambia in 1965.','獅子山 1961 年、甘比亞 1965 年跟進。');
e('coup66','free',[1966,1,15],'kaduna','ng','balewa gowon ojuk','1966 Nigerian coup d’état|1966 年 1 月奈及利亞政變;1966 Nigerian counter-coup|1966 年 7 月反政變;1966 anti-Igbo pogrom|1966 年反伊博屠殺','Two coups and a pogrom|兩次政變與一場屠殺',
'Young majors, most of them Igbo, murder the prime minister and the leading northern politicians. An Igbo general takes over. In July northern soldiers kill him and hundreds of Igbo officers and put a 31-year-old from a small minority, Yakubu Gowon, in charge. Mobs in northern towns kill thousands of Igbo; more than a million flee east.',
'一群以伊博人為主的年輕少校，殺死總理與北方政治領袖，由一位伊博將軍接掌大權。7 月，北方士兵殺了他與數百名伊博軍官，擁立出身少數民族、年僅三十一歲的戈翁。北方城鎮暴民殺害數千名伊博人，超過一百萬人逃往東部。',
{set:'sl:sle slw;sn:gam'});
e('biafra','biaf',[1967,7,6],'nsukka','bia ng','gowon ojuk','Nigerian Civil War|奈及利亞內戰;Biafra|比亞法拉;C. Odumegwu Ojukwu|奧朱古;Midwest Invasion of 1967|1967 年中西部入侵','Biafra|比亞法拉',
'On 30 May the military governor of the east, Ojukwu, declares the Republic of Biafra. It holds most of the oil. Federal troops cross the border on 6 July expecting a quick “police action”. In August a Biafran column takes Benin City and drives to Ore, two hours from Lagos, before being pushed back.',
'5 月 30 日，東部軍事總督奧朱古宣布成立比亞法拉共和國，境內握有大部分石油。7 月 6 日聯邦軍越界，以為「警察行動」很快就能結束。8 月，比亞法拉縱隊攻占貝寧城，一路衝到離拉哥斯兩小時路程的奧雷，才被擊退。',
{grp:'bia',r:[r('ng','Federal army|聯邦軍',[7.8,7.6],'nsukka'),r('bia','Biafran column|比亞法拉縱隊','enugu',[6.34,5.62],'ore')],set:'bia:nea ncs nmw'});
e('port','biaf',[1968,5,19],'ph','ng bia','gowon ojuk','Nigerian Civil War;Capture of Port Harcourt|哈科特港之役;Biafran airlift|比亞法拉空運','The harbour falls and the hunger begins|港口失守，飢餓開始',
'Federal forces have retaken the Mid-West, Enugu and the coast. With Port Harcourt gone Biafra is an island of land. Pictures of children with swollen bellies go round the world. At night church groups fly food to Uli, a widened stretch of road. The Nigerian side says that starvation is a legitimate weapon of war. Britain and the Soviet Union arm Nigeria; France quietly helps Biafra.',
'聯邦軍已收復中西部、埃努古與海岸。哈科特港一失，比亞法拉成了陸上孤島。腹部鼓脹的孩童照片傳遍世界。教會團體趁夜把糧食空運到烏利，跑道是拓寬的公路。奈及利亞官員公開說，飢餓是正當的戰爭手段。英國與蘇聯武裝奈及利亞，法國則暗助比亞法拉。',
{grp:'bia',r:[r('ng','Third Marine Commando|第三陸戰突擊師',[4.3,8.3],'ph','aba'),r('bia','Night relief flights|夜間空投班機',[2,6.7],'uli')],set:'ng:ncs nmw'});
e('biaend','biaf',[1970,1,15],'lagos','ng bia','gowon ojuk','Nigerian Civil War;Yakubu Gowon|戈翁;Médecins Sans Frontières|無國界醫生','“No victor, no vanquished”|「沒有勝者，也沒有敗者」',
'Ojukwu flies out and his deputy surrenders. Estimates of the dead run from 500,000 to 3 million, mostly from hunger. There are no trials or massacres, but Igbo who had savings in the bank get back only twenty pounds each. French doctors who had worked in Biafra go on to found Médecins Sans Frontières.',
'奧朱古搭機出走，副手投降。死亡估計從五十萬到三百萬不等，多半餓死。戰後沒有審判也沒有屠殺，但伊博人不論存款多少，每人只能領回二十鎊。曾在比亞法拉工作的法國醫師，後來創立了無國界醫生。',
{grp:'bia',set:'ng:nea',works:[w('Half of a Yellow Sun (2006)|《半輪黃日》（2006）','Chimamanda Ngozi Adichie|阿迪契','A houseboy, two sisters and an Englishman live through Biafra, whose flag bore the half sun of the title. The author’s grandfathers died in the war.','一名小僕人、一對姊妹與一個英國人經歷比亞法拉的興亡，書名就是國旗上的半輪太陽。作者的祖父與外祖父都死於這場戰爭。','Half of a Yellow Sun|半輪黃日'),w('There Was a Country (2012)|《曾有一個國家》（2012）','Chinua Achebe|阿契貝','The novelist, who had been Biafra’s envoy, finally wrote his own account, and reopened the old quarrel over the use of hunger.','曾任比亞法拉特使的小說家，晚年終於寫下親身經歷，也重啟「以飢餓為武器」的舊爭論。','There Was a Country|曾有一個國家')]});
e('cabral','cold',[1973,9,24],'boe','gw pt','cabral','Guinea-Bissau War of Independence|幾內亞比索獨立戰爭;Amílcar Cabral|卡布拉爾','Portugal’s Vietnam|葡萄牙的越戰',
'In the mangroves of Portuguese Guinea an agronomist, Amílcar Cabral, has built the best organised guerrilla army in Africa, with schools and shops in the areas it holds. He is murdered in January 1973 by men of his own party. In September the movement declares independence anyway. The generals who fail here overthrow the dictatorship in Lisbon the next April.',
'在葡屬幾內亞的紅樹林裡，農學家卡布拉爾建立了非洲組織最嚴密的游擊隊，在占領區開辦學校與商店。1973 年 1 月他遭自己黨內的人殺害，9 月該組織仍宣布獨立。在此吃了敗仗的葡萄牙軍官，隔年 4 月推翻了里斯本的獨裁政權。',
{r:[r('gw','PAIGC guerrillas|幾佛獨立黨游擊隊','conakry','boe')],set:'gw:gbi'});
e('doe','cold',[1980,4,12],'monrovia','lbr','doe','1980 Liberian coup d’état|1980 年賴比瑞亞政變;Samuel Doe|多伊;Americo-Liberians|美裔賴比瑞亞人','A master sergeant ends 133 years|一位士官長終結一百三十三年',
'Rice has become dearer and police have shot protesters. Seventeen soldiers of up-country origin climb into the palace and kill President Tolbert in his pyjamas. Days later thirteen ministers are shot on the beach before cheering crowds. Samuel Doe, 28, favours his own Krahn people. Washington, wanting its bases, pays him well.',
'米價上漲，警察又射殺示威者。十七名內陸出身的士兵翻進總統府，殺死穿著睡衣的總統托爾伯特。幾天後，十三名高官在海灘上被槍決，圍觀群眾歡呼。二十八歲的多伊偏袒自己的克蘭族。華府為了基地，給他優厚援助。');
e('sankara','cold',[1987,10,15],'ouaga','bf','sank','Thomas Sankara|桑卡拉;1987 Burkina Faso coup d’état|1987 年布吉納法索政變;Blaise Compaoré|龔保雷','Sankara, the captain with a bicycle|桑卡拉，騎單車的上尉',
'Thomas Sankara takes power in 1983 at 33. He renames Upper Volta Burkina Faso, “land of upright people”, vaccinates 2.5 million children in weeks, sells the ministers’ Mercedes cars, promotes women and refuses to pay old debts. He also bans unions and strikes. On 15 October 1987 he is shot in a coup by his best friend, Blaise Compaoré, who rules for 27 years and is convicted of the murder in 2022.',
'桑卡拉 1983 年掌權，年僅三十三歲。他把上伏塔改名為布吉納法索，意為「正直者之國」；幾週內替二百五十萬名兒童接種疫苗，賣掉部長的賓士車，提拔女性，拒還舊債，但也禁止工會與罷工。1987 年 10 月 15 日，他死於至交龔保雷發動的政變。龔保雷統治二十七年，2022 年因謀殺案被判有罪。');
e('taylor','war90',[1989,12,24],'butuo','npf lbr','taylor doe','First Liberian Civil War|第一次賴比瑞亞內戰;Charles Taylor (Liberian politician)|查爾斯‧泰勒;ECOMOG|西非維和部隊','Christmas Eve in Nimba|寧巴的耶誕夜',
'Charles Taylor, who escaped from an American jail and trained in Libya, crosses from Ivory Coast with about a hundred men. Doe’s army kills Gio and Mano villagers in revenge and drives them into Taylor’s arms. By summer he holds nearly all the country. Neighbours send a force led by Nigeria to save Monrovia. A rival warlord has Doe tortured to death on video.',
'從美國監獄脫逃、在利比亞受訓的查爾斯‧泰勒，帶著約一百人從象牙海岸越界。多伊的軍隊屠殺吉奧與馬諾族村民報復，反把他們推向泰勒。到了夏天，他已控制幾乎全國。鄰國組成以奈及利亞為首的部隊，保住蒙羅維亞。另一名軍閥把多伊凌虐致死，還錄下影片。',
{r:[r('npf','taylor','butuo','gbarnga','monrovia'),r('ng','ECOMOG|西非維和部隊','freetown','monrovia')],set:'npf:lup'});
e('ruf','war90',{y:1991,m:3,d:23},'koidu','ruf sl npf','sankoh taylor','Sierra Leone Civil War|獅子山內戰;Revolutionary United Front|革命聯合陣線;Blood diamond|血鑽石','Diamonds pay for the war next door|鑽石供養隔壁的戰爭',
'Foday Sankoh, a former army photographer, leads fighters out of Taylor’s Liberia into a country where the government has stopped paying teachers. They promise revolution, then seize the diamond fields and children to dig and fight. Cutting off hands becomes their mark. Stones go out through Liberia, guns come back.',
'前軍中攝影師桑科，帶人從泰勒控制的賴比瑞亞攻入獅子山，當時政府連教師薪水都發不出來。他們口稱革命，實際上占領鑽石礦區，擄走孩童挖礦打仗，砍斷人手成了標誌。鑽石經賴比瑞亞運出，槍枝沿原路送回。',
{r:[r('ruf','sankoh','gbarnga','koidu')],set:'ruf:sle'});
e('ogoni','war90',[1995,11,10],'bori','ng','saro abacha','Ken Saro-Wiwa|薩羅威瓦;Ogoni Nine|奧戈尼九人;Conflict in the Niger Delta|尼日河三角洲衝突;Sani Abacha|阿巴查','A writer is hanged for the Delta|為三角洲而死的作家',
'Oil from the Niger Delta pays for Nigeria and poisons its creeks. The playwright Ken Saro-Wiwa brings 300,000 Ogoni into the streets, and Shell stops work there. After a trial with bribed witnesses General Abacha hangs him with eight others. The Commonwealth suspends Nigeria. Shell later pays 15.5 million dollars to the families without admitting guilt.',
'尼日河三角洲的石油養活了奈及利亞，也毒害當地河川。劇作家薩羅威瓦帶領三十萬奧戈尼人走上街頭，殼牌因此停工。經過證人被收買的審判，阿巴查將軍絞死他與另外八人。大英國協中止奈及利亞會籍。殼牌後來付給家屬一千五百五十萬美元，但不承認有錯。');
e('liberia97','war90',[1997,7,19],'monrovia','npf','taylor','1997 Liberian general election|1997 年賴比瑞亞大選;First Liberian Civil War;Charles Taylor (Liberian politician)','“He killed my ma, he killed my pa, but I will vote for him”|「他殺了我爸媽，我還是投給他」',
'After some 200,000 deaths in a country of under three million, Liberians vote for Charles Taylor by three to one, many because they fear what he will do if he loses. The chant of his young followers says it openly. Peace lasts two years.',
'在這個不到三百萬人的國家，約二十萬人死亡之後，賴比瑞亞人以三比一的懸殊票數選出查爾斯‧泰勒，許多人是怕他輸了會做出什麼事。他年輕支持者的口號，把這一點說得很白。和平只維持了兩年。',
{set:'npf:mon lup'});
e('freetown99','war90',[1999,1,6],'freetown','ruf sl ng uk','sankoh','Sierra Leone Civil War;Sierra Leone Civil War|獅子山內戰;Operation Barras|巴拉斯行動;British military intervention in the Sierra Leone Civil War|英軍介入獅子山','“Operation No Living Thing”|「不留活物行動」',
'The rebels enter the capital behind lines of civilians and in two weeks kill about 7,000 people. The world makes Sankoh a minister in charge of diamonds. In 2000 his men take 500 UN peacekeepers hostage; British paratroopers land, stay and turn the war. It is declared over in January 2002, with more than 50,000 dead.',
'叛軍以平民為盾攻進首都，兩週內殺害約七千人。國際社會竟安排桑科入閣，主管鑽石。2000 年他的部下劫持五百名聯合國維和人員，英國傘兵登陸後留下來扭轉戰局。2002 年 1 月宣布戰爭結束，死亡超過五萬人。',
{r:[r('ruf','Rebels|叛軍','koidu','freetown'),r('ng','ECOMOG|西非維和部隊','monrovia','freetown')]});
e('rebuild','war90',{y:2003,m:8,d:11},'monrovia','lbr','taylor sirl','Second Liberian Civil War|第二次賴比瑞亞內戰;Women of Liberia Mass Action for Peace|賴比瑞亞婦女和平運動;Ellen Johnson Sirleaf|瑟利夫;Special Court for Sierra Leone|獅子山特別法庭','Women in white|白衣婦女',
'New rebels shell Monrovia. Christian and Muslim women in white T-shirts, led by Leymah Gbowee, sit in the fish market for months, then block the doors of the peace talks. Taylor goes into exile. In 2005 Ellen Johnson Sirleaf becomes Africa’s first elected woman head of state. In 2012 Taylor gets 50 years for his crimes in Sierra Leone, the first head of state convicted by an international court since Nuremberg.',
'新的叛軍砲轟蒙羅維亞。由萊伊曼‧古博薇帶領的基督徒與穆斯林婦女身穿白衣，在魚市場靜坐數月，後來又堵住和談會場的門。泰勒流亡。2005 年，瑟利夫成為非洲首位民選女元首。2012 年，泰勒因在獅子山的罪行被判五十年徒刑，是紐倫堡之後首位遭國際法庭定罪的國家元首。',
{set:'lbr:mon lup;sl:sle'});
e('civ02','new',{y:2002,m:9,d:19},'bouake','ci fn','gbagbo','First Ivorian Civil War|第一次象牙海岸內戰;Laurent Gbagbo|巴波;Ivoirité|象牙海岸特性','The West African miracle breaks in half|西非奇蹟斷成兩半',
'Cocoa made Ivory Coast rich and drew millions of workers from the north. When prices fall, politicians invent “Ivoirité”, true Ivorian blood, to shut out rivals such as Alassane Ouattara. Northern soldiers mutiny and keep half the country. French troops stand on the line between.',
'可可讓象牙海岸致富，也吸引北方數百萬勞工。價格下跌後，政客發明「象牙海岸特性」，講究純正血統，藉此排擠瓦塔拉等對手。北方士兵兵變，占住半個國家，法軍則守在中間線上。',
{r:[r('fn','Mutineers|兵變部隊','bouna','bouake')],set:'fn:cin'});
e('civ11','new',[2011,4,11],'abidjan','ci fn fr','gbagbo','Second Ivorian Civil War|第二次象牙海岸內戰;2010 Ivorian presidential election|2010 年象牙海岸總統大選','Two presidents in one city|一座城市，兩個總統',
'Ouattara wins the 2010 election; Gbagbo has the result torn up on live television and stays in his palace while Ouattara governs from a hotel. About 3,000 people die. Rebels sweep south in days, French and UN helicopters strike, and Gbagbo is pulled from his bunker. The court in The Hague acquits him in 2019.',
'2010 年大選由瓦塔拉勝出，巴波的人馬在電視直播中撕毀開票結果。巴波賴在總統府，瓦塔拉則在飯店裡執政。約三千人喪生。北方部隊數日內席捲南方，法國與聯合國直升機攻擊，巴波被從地堡拖出來。2019 年海牙法庭判他無罪。',
{r:[r('fn','Northern forces|北方部隊','bouake','abidjan')],set:'ci:cin'});
e('boko','new',{y:2009,m:7},'maid','boko ng','shekau','Boko Haram|博科聖地;Boko Haram insurgency|博科聖地叛亂;2009 Boko Haram uprising|2009 年博科聖地起事','“Western education is forbidden”|「西式教育是禁忌」',
'In Maiduguri, where most people are poor and few can read, the preacher Mohammed Yusuf teaches that the corrupt state and its schools are sinful. Police kill him after his arrest in 2009. Under Abubakar Shekau his followers return as guerrillas and suicide bombers.',
'在多數人貧窮又不識字的邁杜古里，傳教士穆罕默德‧尤蘇夫宣揚腐敗的國家與學校都是罪惡。2009 年他被捕後遭警察殺害。信眾在謝考率領下捲土重來，成為游擊隊與自殺炸彈客。');
e('azawad','sahel',{y:2012,m:4,d:6},'gao','aza jih ml','ghaly','Mali War|馬利戰爭;Tuareg rebellion (2012)|2012 年圖阿雷格叛亂;2012 Malian coup d’état|2012 年馬利政變;Iyad Ag Ghaly|伊亞德‧阿格‧加利','Libya’s guns come home to Mali|利比亞的槍回到馬利',
'Tuareg soldiers who had served Gaddafi drive home across the desert with his weapons. Mali’s badly supplied army mutinies and topples its own president in March. The Tuareg declare the north independent as Azawad. Within weeks their jihadist allies push them aside, whip smokers and smash the tombs of Timbuktu’s saints. Librarians smuggle out hundreds of thousands of old manuscripts in tin trunks.',
'替格達費當兵的圖阿雷格人，帶著他的武器穿越沙漠回家。補給不足的馬利軍隊 3 月兵變，推翻自己的總統。圖阿雷格人宣布北部獨立，國名阿扎瓦德，幾週內卻被聖戰派盟友排擠。後者鞭打抽菸的人，砸毀廷巴克圖的聖人陵墓。圖書館員用鐵皮箱偷運出數十萬冊古抄本。',
{r:[r('aza','Tuareg fighters from Libya|從利比亞歸來的圖阿雷格人',[24.5,9.5],'kidal','gao'),r('jih','ghaly','kidal','timb')],set:'jih:mln'});
e('serval','sahel',{y:2013,m:1,d:11},'konna','fr ml jih','ghaly','Operation Serval|藪貓行動;Battle of Konna|孔納戰役;Operation Barkhane|新月沙丘行動','France comes back|法國重返',
'The jihadists take Konna on the road to Bamako. French jets strike the next day, and within three weeks Gao, Timbuktu and Kidal are retaken; crowds wave French flags. France stays with up to 5,000 men across five countries. The fighters go back to the villages, where the state offers little and its soldiers sometimes kill herders on suspicion.',
'聖戰軍攻占通往巴馬科公路上的孔納。隔天法國戰機出擊，三週內收復加奧、廷巴克圖與基達爾，民眾揮舞法國國旗。法軍留了下來，最多五千人分布五國。武裝分子則退回鄉村，那裡的政府給得很少，士兵有時還憑懷疑就殺害牧民。',
{r:[r('fr','French troops|法軍','bamako','konna','gao','kidal'),r('jih','Jihadists|聖戰軍','timb','konna')],set:'ml:mln'});
e('chibok','new',[2014,4,14],'chibok','boko ng','shekau','Chibok schoolgirls kidnapping|奇博克女學生綁架案;Boko Haram insurgency','276 girls|兩百七十六名女學生',
'Fighters drive into a school in Chibok at night and take 276 girls. #BringBackOurGirls goes round the world; ten years later more than 80 are still missing. In August Shekau declares a caliphate and holds an area about the size of Belgium. In 2015 armies of Nigeria, Chad and Niger take back the towns. The war has killed about 35,000 people directly.',
'武裝分子夜闖奇博克一所學校，擄走兩百七十六名女學生。「還我女孩」傳遍全球，十年後仍有八十多人下落不明。8 月，謝考宣布建立哈里發國，占地約有一個比利時大。2015 年，奈及利亞、查德與尼日聯軍收復城鎮。戰爭直接造成約三萬五千人死亡。',
{r:[r('boko','shekau',[11.3,13.6],'chibok')],set:'boko:nbo'});
e('ebola','new',{y:2014,y2:2016},'meliandou','gn lbr sl','sirl','Western African Ebola epidemic|西非伊波拉疫情','Ebola|伊波拉',
'A two-year-old boy dies in a Guinean village near the borders in December 2013. By the time anyone knows it is Ebola, it is in three countries whose health services were ruined by war and debt. More than 11,000 die, among them hundreds of nurses and doctors. It takes foreign soldiers, and above all villages that change how they bury their dead, to stop it.',
'2013 年 12 月，幾內亞邊境村落一名兩歲男童死亡。等到確認是伊波拉，病毒已進入三國，而這三國的醫療早被戰爭與債務掏空。超過一萬一千人死亡，包括數百名醫護。最後靠外國軍隊協助，更靠各村改變喪葬習俗，才止住疫情。',
{set:'ng:nbo'});
e('coups','sahel',{y:2020,m:8,y2:2022},'bamako','ml bf gn jih','goita traore','2020 Malian coup d’état|2020 年馬利政變;2021 Malian coup d’état|2021 年馬利政變;September 2022 Burkina Faso coup d’état|2022 年 9 月布吉納法索政變;2021 Guinean coup d’état|2021 年幾內亞政變;Assimi Goïta|戈伊塔;Ibrahim Traoré|特拉奧雷','The coup belt|政變帶',
'Presidents who cannot stop the killing are swept out by their own soldiers: Mali in 2020 and again in 2021, Guinea in 2021, Burkina Faso twice in 2022. Many people cheer. Colonel Goïta invites Russia’s Wagner group; at Moura in March 2022 soldiers and white foreigners kill at least 500 people. French troops leave Mali in August 2022.',
'無法止住殺戮的總統，一個個被自己的士兵趕下臺：馬利 2020 與 2021 年兩度，幾內亞 2021 年，布吉納法索 2022 年兩次。許多民眾歡呼。戈伊塔上校請來俄國華格納集團；2022 年 3 月在穆拉，士兵與白人傭兵殺害至少五百人。同年 8 月法軍撤出馬利。');
e('niger','sahel',[2023,7,26],'niamey','ne ml bf','tiani','2023 Nigerien coup d’état|2023 年尼日政變;Alliance of Sahel States|薩赫爾國家聯盟;Abdourahamane Tiani|提亞尼','Niger’s guards arrest the president|尼日衛隊逮捕總統',
'General Tiani, about to be replaced, locks up the elected president he is paid to protect. West African neighbours threaten to invade and do nothing. France and then the United States are told to remove their troops. In 2024 Mali, Burkina Faso and Niger form their own union, and in January 2025 they leave the regional bloc ECOWAS. In Mali, Wagner and the army have retaken Kidal in November 2023.',
'即將被撤換的提亞尼將軍，把自己奉命保護的民選總統關了起來。西非鄰國揚言出兵，最後什麼也沒做。法國與美國先後被要求撤軍。2024 年馬利、布吉納法索與尼日自組聯盟，2025 年 1 月退出西非經濟共同體。馬利方面，華格納與政府軍 2023 年 11 月收復基達爾。',
{r:[r('ml','Malian army and Wagner|馬利軍與華格納','gao','kidal')]});
e('nig25','new',[2025,12,25],'sokoto','ng boko','','2025 United States strikes in Nigeria|2025 年美軍空襲奈及利亞;Nigerian bandit conflict|奈及利亞土匪衝突;Boko Haram insurgency','Bombs on Christmas Day|耶誕節的炸彈',
'In Nigeria’s northwest, gangs on motorcycles live by cattle theft and kidnapping whole schools. President Trump says Christians are being slaughtered; Nigeria answers that Muslims die too, in larger numbers in the north. On 25 December 2025 American missiles hit camps in Sokoto said to belong to Islamic State, with the government’s consent.',
'奈及利亞西北部的摩托車匪幫，靠偷牛與綁架整所學校維生。川普說基督徒遭到屠殺；奈及利亞回應，穆斯林同樣受害，在北部死者更多。2025 年 12 月 25 日，美軍徵得政府同意，以飛彈攻擊索科托據稱屬於伊斯蘭國的營地。');
e('mali26','sahel',[2026,4,25],'bamako','jih aza ml','ghaly goita','2026 Mali offensives|2026 年馬利攻勢;Mali fuel blockade|馬利燃料封鎖;2026 in Mali|2026 年的馬利','Bamako without petrol|沒有汽油的巴馬科',
'From September 2025 JNIM burns the tanker lorries that bring fuel from the coast; schools close and queues last for days. On 25 April 2026 it attacks cities all over Mali together with the Tuareg separatists it once betrayed, and kills the defence minister. Goïta takes the ministry himself. In July more than 50 Malian and Russian soldiers die in an ambush near Gao.',
'2025 年 9 月起，JNIM 焚燒從海岸運油來的油罐車，學校停課，加油要排好幾天。2026 年 4 月 25 日，它與當年被自己出賣的圖阿雷格獨立派聯手，同時攻擊馬利各地城市，擊斃國防部長，戈伊塔自兼部長。7 月，加奧附近的伏擊造成五十多名馬利與俄國軍人死亡。',
{r:[r('jih','ghaly',[14.4,-6],'bamako'),r('jih','JNIM|JNIM','kayes','bamako'),r('aza','Tuareg separatists|圖阿雷格獨立派','tinz','kidal','gao')]});
e('now','sahel',{y:2026,m:12},'niamey','ml bf ne jih','goita traore tiani','2026 in Mali;2026 in Niger|2026 年的尼日;2026 in Burkina Faso|2026 年的布吉納法索;2026 in Guinea-Bissau|2026 年的幾內亞比索;2025 Guinea-Bissau coup d’état|2025 年幾內亞比索政變','Late 2026: soldiers in power from Conakry to Niamey|2026 年底：從柯那克里到尼阿美，軍人當家',
'The juntas of the Sahel have not brought safety: Burkina Faso has dissolved all parties and broken with France, Niger has seen its airport attacked twice and a coup attempt in August. Guinea-Bissau’s officers, who seized power in November 2025, have put off elections to 2028. The map colours each state by its government, but in Mali, Burkina Faso and western Niger much of the countryside is not in its hands. (Checked 25 December 2026.)',
'薩赫爾各軍政府並未帶來安全：布吉納法索解散所有政黨、與法國斷交；尼日機場兩度遇襲，8 月又有未遂政變。幾內亞比索軍官 2025 年 11 月奪權，把選舉延到 2028 年。地圖依各國政府著色，但在馬利、布吉納法索與尼日西部，大片鄉間並不在政府手中。（查核日期：2026 年 12 月 25 日）');
A.S.events.sort((a,b)=>a.date.y-b.date.y||(a.date.m||0)-(b.date.m||0)||(a.date.d||0)-(b.date.d||0));
A.write('westaf',{title:'West Africa since 1904|西非：獨立、政變與內戰',short:'West Africa since 1904|西非獨立與內戰',sub:'Colonies, the year of freedom, Biafra, the diamond wars and the coups of the Sahel (1904–2026)|殖民地、獨立之年、比亞法拉、鑽石戰爭與薩赫爾政變（1904–2026）',accent:'#2f7d4f',focus:[19,26],bbox:[0,30,-24,20],
views:[['all','All West Africa|全圖',[3,24,-18,16]],['nig','Nigeria|奈及利亞',[3.5,14.5,2,15.5]],['war','Liberia and Sierra Leone|賴比瑞亞與獅子山',[4,11,-14.5,-6.5]],['sah','Sahel|薩赫爾',[9,22,-13,14]]],
labels:[[26,3,'Algeria|阿爾及利亞'],[2.5,2,'Gulf of Guinea|幾內亞灣','sea'],[14,18,'Chad|查德'],[4,12.5,'Cameroon|喀麥隆']],
groups:[['bia','The Biafran war, 1967–70|比亞法拉戰爭（1967–70）']],
phases:[['col','#3b5a9a','Colonies|殖民時代','1904–1944'],['free','#c9a227','Independence|獨立','1957–1966'],['biaf','#d4783a','Biafra|比亞法拉','1967–1970'],['cold','#a83a4a','Captains and sergeants|上尉與士官','1973–1987'],['war90','#5a3f8f','Diamond wars|鑽石戰爭','1989–2003'],['new','#2f7d4f','Cocoa, Boko Haram, Ebola|可可、博科聖地與伊波拉','2002–2025'],['sahel','#3a4a3a','The Sahel|薩赫爾','2012–2026']],
intro:['Sixteen countries, most of them drawn by two European powers so that the good ports had a hinterland. Peoples were cut in half, and rivals were put in the same state.|十六個國家，多半由兩個歐洲強權畫定，為的是讓每個好港口都有腹地。民族被切成兩半，宿敵被放進同一國。','The cards follow the wars, but most of these countries have been at peace most of the time.|卡片著重戰爭，但這些國家多數時候其實是和平的。'],
caveats:['Rebel areas are shown only when a group held most of a region. Guerrilla wars are much wider than the map suggests.|只有在某勢力占有一區大部分時才變色；游擊戰的實際範圍比地圖顯示的大得多。','Events after 2025 are still moving and were checked on 25 December 2026.|2025 年以後的事件仍在變動，查核日期為 2026 年 12 月 25 日。'],
power:['Why so many coups?|為什麼政變這麼多？','The new states inherited an army, a tax office and a port, but little that made people feel the state was theirs. Whoever held the capital held everything, so losing an election could mean losing it all.|新國家接手了一支軍隊、一間稅務局和一座港口，卻很少有東西讓人民覺得國家屬於自己。誰拿下首都就拿下一切，輸掉選舉可能就等於失去全部。','The countries that escaped, such as Senegal and, since 1992, Ghana, did so by letting presidents lose and live.|躲過這種循環的國家，如塞內加爾與 1992 年以後的迦納，靠的是讓總統可以敗選，而且平安活著。']});
