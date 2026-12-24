const w=(en,zh,aen,azh,sen,szh,src,quote)=>({work:[en,zh],author:[aen,azh],says:[sen,szh],...(quote?{quote}:{}),src});
const E=[];const e=(id,ph,date,at,side,who,src,t,d,x)=>E.push({id,...(x&&x.grp?{grp:x.grp}:{}),ph,date,at,side,who,src,t,d,...(x||{})});
const r=(f,by,...p)=>({p,f,...(by?{by}:{})});
const G=(o)=>({...o,g:1});
// ---------- First Crusade
e('clermont95','first',{y:1095,m:11,d:27},'clermont',['pope','byz'],['urban','alexios','adhemar'],['clermontS','first'],
 ['Urban II preaches at Clermont','烏爾班二世在克萊芒號召東征'],
 ['Seljuk Turks have taken most of Anatolia from Byzantium, and Emperor Alexios I asks the West for soldiers. On the last day of a church council, Pope Urban II calls on the knights of France to go east, help the Christians there and free Jerusalem. The answer is far larger than anyone planned for.','塞爾柱突厥人奪走了拜占庭在安納托利亞的大半土地，皇帝阿歷克塞一世向西方求援。教宗烏爾班二世在一場教會會議的最後一天，號召法蘭西騎士前往東方，援助當地基督徒並解放耶路撒冷。響應的人遠遠超出預期。'],
 {r:[G(r('byz',['Envoys of Alexios I','阿歷克塞一世的使者'],'const',[42.5,23],[45.3,13],[45.05,9.7],'clermont'))],
 unc:['No transcript of the speech survives. The five versions were written down years later and differ widely.','演說沒有逐字紀錄。現存五個版本都是數年後才寫下，內容差異很大。'],
 works:[w('Gesta Francorum Iherusalem peregrinantium','《法蘭克人耶路撒冷朝聖記》','Fulcher of Chartres','沙特爾的富歇','Fulcher was at the council. In his version Urban first scolds the clergy and demands peace at home, and only then asks for help for the Christians of the East.','富歇親身參加會議。在他的版本裡，烏爾班先訓誡教士、要求國內停戰，然後才談援助東方基督徒。','clermontS')]});
e('peter96','first',{y:1096,m:4},'cologne',['cru','byz'],['peter','alexios'],['peopleS','peterS'],
 ['The People’s Crusade sets out','平民十字軍出發'],
 ['Months before the princes are ready, the preacher Peter the Hermit gathers a huge, mostly untrained crowd at Cologne. They follow the Rhine and Danube through Hungary, fight at Zemun and Belgrade, and are badly mauled near Niš. The survivors reach Constantinople on 1 August.','諸侯還沒準備好，傳教士隱士彼得已在科隆聚集了大批多半沒受過訓練的群眾。他們沿萊茵河、多瑙河穿過匈牙利，在澤蒙與貝爾格勒生事，又在尼什附近遭重創，倖存者於 8 月 1 日抵達君士坦丁堡。'],
 {grp:'people',r:[r('cru','peter','cologne',[49.3,8.5],'regensburg','vienna',[47.5,18.7],'belgrade','nis',[42.7,23.32],[41.68,26.56],'const')],trad:'hist',
 alt:{trad:'lit',t:['Peter as the true author of the crusade','彼得才是東征的發起人'],d:['A legend already told by Albert of Aachen and William of Tyre says that Christ appeared to Peter in the Church of the Holy Sepulchre and told him to rouse the West, so that Peter, not the pope, began it all. Modern historians reject this.','亞琛的阿爾伯特與泰爾的威廉都記下一則傳說：基督在聖墓教堂向彼得顯現，要他喚起西方，因此真正的發起人是彼得，不是教宗。現代史家不採信這個說法。']},
 works:[w('The Alexiad, Book X','《阿歷克塞傳》第十卷','Anna Komnene','安娜‧科穆寧娜','She too makes Peter the starter of it all: after a failed pilgrimage he claims a divine voice has sent him to preach to the counts of France. She describes the West arriving like a migration of peoples.','她也把彼得寫成起頭的人：他朝聖失敗後，自稱奉神諭向法蘭西諸伯爵傳道。在她筆下，西方人像整個民族遷徙般湧來。','alexiad','the voice of God bids me announce to all the Counts in France')]});
e('rhine96','first',{y:1096,m:5},'mainz',['cru'],[],['rhine','peopleS'],
 ['Massacres of Jews in the Rhineland','萊茵蘭猶太人遭屠殺'],
 ['Bands that follow Peter’s army, the worst led by Count Emicho, attack the Jewish communities of Speyer, Worms, Mainz and Cologne. Several bishops try to shelter them, mostly without success. Estimates of the dead range from 2,000 to 12,000.','跟在彼得之後的幾支隊伍，以埃米科伯爵所率最為凶殘，沿途攻擊施派爾、沃姆斯、美因茲與科隆的猶太社群。幾位主教試圖庇護，多半失敗。死亡人數估計從兩千到一萬兩千不等。'],
 {grp:'people',r:[r('cru',['Count Emicho','埃米科伯爵'],[49.32,8.43],[49.63,8.36],'mainz','cologne')],
 works:[w('Hebrew chronicle of 1096','1096 年希伯來文編年史','Solomon bar Simson','所羅門‧巴爾‧西姆遜','One of the main records of the killings, kept by the victims’ own community. Many families in Mainz died by their own hands rather than accept baptism.','這是受害社群自己留下的主要紀錄之一。美因茲有許多家庭寧可自盡，也不願受洗。','rhine')]});
e('civetot','first',{y:1096,m:10,d:21},'civetot',['rum','cru'],['kilij','peter'],['peopleS'],
 ['The People’s Crusade is destroyed at Civetot','平民十字軍覆沒於西維托特'],
 ['Alexios ferries the crowd across the Bosporus and warns them to wait for the princes. They raid the country around Nicaea instead. While Peter is away in Constantinople, the Turks of Kilij Arslan ambush and slaughter them near their camp.','阿歷克塞把群眾運過博斯普魯斯海峽，並警告他們等諸侯來到。他們卻在尼西亞一帶劫掠。趁彼得回君士坦丁堡時，基利傑‧阿爾斯蘭的突厥軍在營地附近設伏，把他們殲滅。'],
 {grp:'people',r:[r('cru',['Peter’s followers','彼得的群眾'],'const',[40.77,29.5],'civetot'),r('rum',['Kilij Arslan’s troops','基利傑‧阿爾斯蘭的部隊'],'nicaea','civetot')]});
e('princes','first',{y:1096,y2:1097,note:['August to April','8 月至翌年 4 月']},'const',['cru','byz'],['godfrey','bohemond','raymond4','tancred','adhemar','baldwin1','alexios','anna'],['first','alexiad'],
 ['The princes converge on Constantinople','諸侯大軍會師君士坦丁堡'],
 ['Four main armies travel by different roads: Godfrey through Hungary, Raymond of Toulouse down the Dalmatian coast, Bohemond across the Adriatic from Apulia, and the northern French through Italy. Alexios feeds them, but demands an oath that they will return former Byzantine land. Most swear; Raymond promises only not to harm the empire.','四支主力各走各路：戈弗雷穿過匈牙利，土魯斯的雷蒙沿達爾馬提亞海岸南下，博希蒙德從普利亞渡過亞得里亞海，北法諸侯則取道義大利。阿歷克塞供應糧食，但要求他們宣誓歸還拜占庭舊土。多數人宣誓，雷蒙只答應不傷害帝國。'],
 {r:[r('cru','godfrey','bouillon',[49.4,8.6],'regensburg','vienna',[47.5,18.7],'belgrade','nis',[42.7,23.32],[41.68,26.56],'const'),r('tri','raymond4','toulouse',[44.1,4.8],[45.07,7.6],[45.45,11],[45.65,13.7],[43.9,16.2],[42.1,19.45],'dyrr','thess','const'),r('ant',['bohemond','tancred'],'bari','dyrr',[40.8,21.5],'thess','const'),r('fr',['Robert of Normandy, Stephen of Blois, Robert of Flanders','諾曼第的羅貝爾、布盧瓦的艾蒂安、法蘭德斯的羅貝爾'],'paris',[46.5,6.3],[45.05,9.7],[41.9,12.5],'bari')],
 works:[w('The Alexiad, Book X','《阿歷克塞傳》第十卷','Anna Komnene','安娜‧科穆寧娜','Writing decades later as the emperor’s daughter, she portrays the Franks as brave, greedy and unreliable. She suspects that Bohemond came less for the Holy Sepulchre than for a chance to seize Constantinople itself.','身為皇帝之女，她在數十年後落筆，把法蘭克人寫成勇猛、貪婪又不可靠，並懷疑博希蒙德不是為了聖墓，而是想伺機奪取君士坦丁堡。','comn','Never, indeed, have I seen a man so dishonest.')]});
e('nicaea97','first',{y:1097,m:6,d:19},'nicaea',['byz','cru','rum'],['kilij','alexios','godfrey','raymond4'],['nicaeaS'],
 ['Nicaea surrenders to Byzantium','尼西亞向拜占庭投降'],
 ['The combined army besieges Kilij Arslan’s capital and beats off his relief attack. Byzantine boats are hauled overland to close the lake side. The garrison then surrenders secretly to the emperor’s men, and the crusaders wake to see Byzantine flags on the walls. They are paid off but feel cheated.','聯軍包圍基利傑‧阿爾斯蘭的都城，擊退他的援軍；拜占庭又把船隻從陸上拖進湖中，封住臨湖一側。守軍於是暗中向皇帝的人投降，十字軍一早醒來，看到城上已飄著拜占庭旗幟。他們雖得到賞金，卻覺得受騙。'],
 {r:[r('cru',['The princes','諸侯聯軍'],'const',[40.77,29.9],'nicaea'),r('rum','kilij',[38.9,34],'doryl','nicaea')],set:{r_nicaea:'byz'}});
e('doryl97','first',{y:1097,m:7,d:1},'doryl',['cru','rum'],['bohemond','kilij','godfrey','raymond4','adhemar'],['doryl1'],
 ['Battle of Dorylaeum','多里萊烏姆之戰'],
 ['Kilij Arslan surrounds the vanguard under Bohemond at dawn. Bohemond makes his knights dismount and hold a circle around the camp for hours under a rain of arrows, while women carry water to the line. When Godfrey and the rear division arrive, the Turks break and flee.','基利傑‧阿爾斯蘭在拂曉包圍博希蒙德率領的前軍。博希蒙德命騎士下馬，在箭雨中圍著營地死守數小時，婦女則為前線送水。戈弗雷率後軍趕到後，突厥軍潰散。'],
 {r:[r('ant','bohemond','nicaea',[40.05,30],'doryl'),r('cru',['godfrey','raymond4'],'nicaea',[39.95,29.7],'doryl'),r('rum','kilij','iconium',[39,31.3],'doryl')]});
e('anatolia97','first',{y:1097,note:['July to October','7 月至 10 月']},'heraclea',['cru','byz'],['baldwin1','tancred','godfrey','bohemond'],['first'],
 ['The march across Anatolia','橫越安納托利亞'],
 ['Heat, thirst and lack of fodder kill many of the horses. After Heraclea the main army swings north through Caesarea and Marash to avoid the Cilician passes, while Tancred and Baldwin of Boulogne race each other into Cilicia and quarrel over Tarsus. Behind them, Byzantine forces win back the western coast.','酷熱、乾渴與缺草使大批馬匹倒斃。過了赫拉克利亞後，主力向北繞經凱撒利亞與馬拉什，避開奇里乞亞隘口；坦克雷德與布洛涅的鮑德溫則搶進奇里乞亞，為塔爾蘇斯爭執。拜占庭軍也趁機收復西部海岸。'],
 {r:[r('cru',['Main army','主力'],'doryl','philom','iconium','heraclea','caesCap',[38.1,36.5],'marash','antioch'),r('ant','tancred','heraclea','tarsus',[36.85,36.15],'antioch'),r('ede','baldwin1','heraclea','tarsus',[37.1,36.2],'marash')],set:{r_aegean:'byz'}});
e('antsiege','first',{y:1097,y2:1098,m:10,note:['to June','至翌年 6 月']},'antioch',['cru','sel'],['bohemond','yaghi','raymond4','adhemar','godfrey'],['antS'],
 ['The siege of Antioch','圍攻安條克'],
 ['Antioch’s walls carry some 400 towers and climb a mountain, so the crusaders can only block some of the gates. Over the winter about one in seven starves to death and many desert. They still defeat two relief armies, from Damascus and from Aleppo.','安條克城牆約有四百座塔樓，並一路延伸上山，十字軍只能封住部分城門。那年冬天約有七分之一的人餓死，也有許多人逃亡，但他們仍擊退了大馬士革與阿勒坡的兩支援軍。'],
 {grp:'antioch',zoom:[.075,.11],units:[{f:'ant',ll:[36.222,36.192],n:['Bohemond','博希蒙德']},{f:'fr',ll:[36.229,36.177],n:['Northern French','北法諸侯']},{f:'tri',ll:[36.224,36.163],n:['Raymond, Adhemar','雷蒙、阿德馬爾']},{f:'cru',ll:[36.215,36.151],n:['Godfrey','戈弗雷']},{f:'sel',ll:[36.198,36.172],n:['Yaghi-Siyan (city)','亞吉‧西揚（城內）']},{f:'sel',ll:[36.19,36.185],n:['Citadel','山頂衛城']}]});
e('edessa98','first',{y:1098,m:3,d:10},'edessa',['ede','arm'],['baldwin1'],['first'],
 ['Baldwin takes over Edessa: the first crusader state','鮑德溫入主埃德薩，建立第一個十字軍國家'],
 ['Thoros, the Armenian lord of Edessa, invites Baldwin to help against the Turks and adopts him as his son. A month later a mob kills Thoros, probably with Baldwin’s knowledge, and Baldwin becomes count. The new county sends food to the army at Antioch.','埃德薩的亞美尼亞領主托羅斯邀鮑德溫協助對抗突厥人，並收他為養子。約一個月後，托羅斯被暴民殺害，鮑德溫很可能事先知情，隨即自立為伯爵。這個新伯國為安條克前線供應糧食。'],
 {r:[r('ede','baldwin1','marash',[37.05,37.4],'edessa')],set:{r_edessa:'ede'}});
e('antfall','first',{y:1098,m:6,d:3},'antioch',['ant','sel'],['bohemond','yaghi','kerbogha'],['antS'],
 ['Antioch falls by treachery','內應開門，安條克陷落'],
 ['With Kerbogha of Mosul only days away, Bohemond bribes Firouz, an Armenian guard. At night his men climb Firouz’s tower and open a gate. The crusaders massacre the inhabitants, Christians among them, and are at once trapped inside when Kerbogha arrives.','摩蘇爾的凱爾波加大軍數日內就到，博希蒙德買通亞美尼亞守衛菲魯茲。他的人趁夜爬上菲魯茲看守的塔樓，打開城門。十字軍屠殺居民，連基督徒也遭殃；凱爾波加隨即趕到，反把他們困在城裡。'],
 {grp:'antioch',r:[r('sel','kerbogha','mosul',[36.95,40.5],[36.75,38.2],'antioch')],set:{r_antioch:'ant'}});
e('lance98','first',{y:1098,m:6,d:28},'antioch',['ant','sel'],['kerbogha','bohemond','raymond4','adhemar'],['antS','first'],
 ['The Holy Lance and the defeat of Kerbogha','聖槍現世，擊敗凱爾波加'],
 ['A poor Provençal, Peter Bartholomew, says that Saint Andrew showed him where the lance that pierced Christ lies buried, and an iron point is dug up in the cathedral. Two weeks later the starving army marches out and routs Kerbogha, whose emirs desert him. The Fatimids use the moment to take Jerusalem from the Seljuks.','普羅旺斯窮人彼得‧巴托羅繆聲稱聖安德烈向他指示刺穿基督的聖槍埋藏處，眾人果然在教堂挖出一截鐵槍頭。兩週後，飢餓的十字軍出城迎戰，凱爾波加的埃米爾紛紛離去，全軍潰敗。法蒂瑪王朝則趁機從塞爾柱人手中奪下耶路撒冷。'],
 {grp:'antioch',set:{r_jerusalem:'fat'},works:[w('Historia Francorum qui ceperunt Iherusalem','《法蘭克人攻取耶路撒冷史》','Raymond of Aguilers','阿吉萊爾的雷蒙','Raymond, a chaplain who helped dig and carried the relic into battle, fully believes in it. Others did not: in 1099 Peter Bartholomew went through an ordeal by fire to prove it and died of his injuries.','雷蒙是隨軍神父，參與挖掘並帶著聖槍上陣，對此深信不疑。也有人不信：1099 年彼得‧巴托羅繆以火刑考驗自證，結果重傷身亡。','antS')]});
e('maarra98','first',{y:1098,m:12},'maarra',['cru','sel'],['raymond4','bohemond'],['maarraS'],
 ['Ma’arra: massacre and cannibalism','馬雷特努曼：屠城與食人'],
 ['The crusaders storm Ma’arra and kill much of the population. During or after the siege, starving soldiers eat the flesh of the dead. The leaders are still quarrelling over Antioch, and in January the rank and file force Raymond to lead them on to Jerusalem.','十字軍攻破馬雷特努曼並大肆屠殺。圍城期間或城破之後，飢餓的士兵吃了死者的肉。領袖們仍在為安條克爭吵，直到 1 月，基層士兵才逼雷蒙帶隊前往耶路撒冷。'],
 {r:[r('tri','raymond4','antioch',[35.9,36.5],'maarra')],
 unc:['Nearly a dozen Christian chronicles admit the cannibalism, but disagree on whether it came from hunger or was meant to terrify.','將近十二部基督徒編年史都承認食人一事，但對於是因為飢餓還是刻意恐嚇，說法不一。'],
 works:[w('The Crusades Through Arab Eyes','《阿拉伯人眼中的十字軍東征》','Amin Maalouf (1983)','阿敏‧馬盧夫（1983）','This modern retelling from Arab chronicles turns the usual story around: here the Franj are the barbarians, and what they did in Syria is the measure of it.','這部現代著作依阿拉伯編年史重述歷史，把慣常的敘事倒過來：「法蘭吉」才是野蠻人，他們在敘利亞的所作所為就是證明。','maalouf')]});
e('march99','first',{y:1099,note:['January to June','1 月至 6 月']},'arqa',['cru','fat'],['raymond4','godfrey','tancred'],['first'],
 ['Down the coast to Jerusalem','沿海岸南下耶路撒冷'],
 ['Raymond walks out of Ma’arra barefoot as a pilgrim. Local rulers buy peace with money and supplies. After a fruitless siege of Arqa, the army hurries past Tripoli, Beirut, Tyre and Acre, turns inland near Jaffa and sees Jerusalem on 7 June. Only about 12,000 to 14,000 are left.','雷蒙赤腳扮成朝聖者離開馬雷特努曼，沿途統治者多以金錢糧草換取和平。久攻阿爾卡不下後，大軍快速通過的黎波里、貝魯特、泰爾與阿卡，在雅法附近轉向內陸，6 月 7 日望見耶路撒冷，此時只剩約一萬兩千到一萬四千人。'],
 {r:[r('cru',['raymond4','godfrey','tancred'],'maarra',[34.95,36.4],'arqa','tripoli',[33.88,35.55],'tyre','acre','caesarea',[31.93,34.87],'jerusalem')]});
e('jer99a','first',{y:1099,m:7,d:15},'jerusalem',['cru','fat'],['godfrey','tancred','raymond4','iftikhar','peter'],['jer99','cdej','muslimJ'],
 ['Jerusalem is taken and its people massacred','攻陷耶路撒冷與大屠殺'],
 ['Timber from ships at Jaffa and from the hills near Nablus is built into siege towers. On 15 July Godfrey’s tower reaches the northern wall. The crusaders kill Muslims and Jews throughout the city; the governor bargains his way out through Raymond. Modern estimates of the dead run from 3,000 to 10,000.','十字軍用雅法船隻的器材與納布盧斯附近的木料造出攻城塔。7 月 15 日，戈弗雷的塔樓靠上北牆，城破後他們在全城殺害穆斯林與猶太人，總督則與雷蒙談妥條件脫身。現代估計死者約三千到一萬人。'],
 {grp:'jer99',trad:'hist',zoom:[.026,.038],units:[{f:'cru',ll:[31.7855,35.2355],n:['Godfrey','戈弗雷']},{f:'ant',ll:[31.784,35.225],n:['Tancred','坦克雷德']},{f:'tri',ll:[31.7695,35.229],n:['Raymond','雷蒙']},{f:'fat',ll:[31.7765,35.228],n:['Iftikhar (Tower of David)','伊夫提哈爾（大衛塔）']}],
 set:{r_jerusalem:'jer'},
 alt:{trad:'lit',t:['Tasso’s enchanted siege','塔索筆下的魔法圍城'],d:['In Tasso’s epic, demons and the sorcerer Ismen bewitch the forest so that no timber can be cut. The sorceress Armida lures away the invented hero Rinaldo, and Tancred unknowingly kills Clorinda, the Muslim warrior he loves. Only when Rinaldo returns can the city fall.','在塔索的史詩裡，惡魔與巫師伊斯梅諾對森林施咒，使人無法伐木。女巫阿爾米達誘走虛構的英雄里納爾多，坦克雷德則在不知情下殺死心愛的穆斯林女戰士克洛琳達。要等里納爾多歸來，城池才攻得下。']},
 works:[w('Historia Francorum qui ceperunt Iherusalem','《法蘭克人攻取耶路撒冷史》','Raymond of Aguilers','阿吉萊爾的雷蒙','An eyewitness who rejoices in the slaughter as God’s judgement. The image of blood at bridle height echoes the Book of Revelation and is not a measurement.','他是目擊者，把屠殺當成上帝的審判來歡慶。血深及馬韁的說法呼應《啟示錄》，並非實際丈量。','cdej','men rode in blood up to their knees and bridle reins'),
 w('The Complete History','《全史》','Ibn al-Athir','伊本‧艾西爾','Writing more than a century later, he gives 70,000 dead at al-Aqsa, far beyond what the city could hold, and blames the disunity of the Muslim princes.','他在一個多世紀後寫道，光是阿克薩清真寺就死了七萬人，遠超過城市容量；他也把失敗歸咎於穆斯林諸侯不和。','muslimJ','It was the discord between the Muslim princes, as we shall describe, that enabled the Franks to overrun the country.'),
 w('Jerusalem Delivered','《耶路撒冷的解放》','Torquato Tasso (1581)','托爾夸托‧塔索（1581）','The most famous poem about the crusade. Godfrey becomes the ideal pious commander, and history is mixed with magic and love stories.','這是關於十字軍最著名的史詩。戈弗雷成為虔誠統帥的典範，史實則與魔法、愛情交織。','tasso')]});
e('ascalon99','first',{y:1099,m:8,d:12},'ascalon',['jer','fat'],['godfrey','afdal','raymond4','tancred'],['ascB','first'],
 ['Godfrey rules Jerusalem and wins at Ascalon','戈弗雷執掌耶路撒冷，大勝阿斯卡隆'],
 ['Godfrey is chosen as ruler. Within weeks the vizier al-Afdal lands an Egyptian army at Ascalon, but the crusaders surprise its camp at dawn and destroy it. Ascalon itself stays Egyptian because Godfrey and Raymond quarrel over who should receive it. Most crusaders then go home, leaving about 300 knights.','戈弗雷獲推舉為統治者。數週內，宰相阿夫達爾率埃及軍登陸阿斯卡隆，十字軍拂曉突襲營地，將其擊潰。但戈弗雷與雷蒙爭執該由誰受降，阿斯卡隆仍留在埃及手中。多數十字軍隨後返鄉，只留下約三百名騎士。'],
 {grp:'jer99',r:[r('jer','godfrey','jerusalem',[31.75,34.75],'ascalon'),r('fat','afdal','cairo',[31.05,32.6],[31.3,34.2],'ascalon')]});
// ---------- Crusader states
e('c1101e','states',{y:1101},'mersivan',['rum','cru'],['kilij','raymond4'],['c1101'],
 ['The Crusade of 1101 is wiped out in Anatolia','1101 年十字軍在安納托利亞全軍覆沒'],
 ['Good news from Jerusalem draws a second wave. A Lombard and French army heads into northern Anatolia, hoping to free the captive Bohemond, and is destroyed near Mersivan. Two more armies are cut down near Heraclea. The Turks have learned to cooperate, and the land route stays closed.','耶路撒冷的捷報引來第二波東征。倫巴底與法蘭西軍深入安納托利亞北部，想救出被俘的博希蒙德，卻在梅爾西萬附近被殲滅；另外兩支軍隊也在赫拉克利亞附近覆沒。突厥諸侯學會了合作，陸路從此難以通行。'],
 {r:[r('cru',['Lombards, Raymond, Stephen of Blois','倫巴底人、雷蒙、布盧瓦的艾蒂安'],'const','nicaea',[39.93,32.85],[40.6,33.6],'mersivan'),r('cru',['William of Aquitaine and Welf of Bavaria','亞奎丹的威廉與巴伐利亞的韋爾夫'],'nicaea','philom','iconium','heraclea')]});
e('acre1104','states',{y:1104,m:5},'acre',['jer','fat'],['baldwin1'],['acre04'],
 ['Baldwin I wins the port of Acre','鮑德溫一世取得阿卡港'],
 ['Godfrey dies in 1100 and his brother Baldwin takes the title of king. The kingdom needs harbours to survive, so Baldwin trades privileges to Italian cities for the help of their fleets. With a Genoese fleet he takes Acre after 20 days.','戈弗雷於 1100 年去世，弟弟鮑德溫接位並稱王。王國要存活就需要港口，他以特權換取義大利城邦的艦隊協助。1104 年在熱那亞艦隊支援下，圍城 20 天後攻下阿卡。'],
 {r:[r('jer','baldwin1','jerusalem',[32.3,35.05],'acre')],set:{r_acre:'jer'}});
e('harran04','states',{y:1104,m:5,d:7},'harran',['sel','ede','ant'],['baldwin2','bohemond','tancred'],['harranS'],
 ['Defeat at Harran','哈蘭之敗'],
 ['The Turkish lords of Mosul and Mardin lure the men of Edessa and Antioch into a long pursuit and crush them. Count Baldwin of Edessa is captured. It is the first great defeat of the new states and ends their advance towards the Euphrates plain.','摩蘇爾與馬爾丁的突厥諸侯佯退，誘使埃德薩與安條克聯軍長途追擊，再予以痛擊，埃德薩伯爵鮑德溫被俘。這是新興十字軍國家的第一場大敗，也終止了他們向幼發拉底平原的擴張。'],
 {r:[r('ede','baldwin2','edessa','harran'),r('ant',['bohemond','tancred'],'antioch',[36.6,37.3],'edessa','harran'),r('sel',['Jikirmish and Sokman','傑克爾米什與索克曼'],'mosul',[36.85,40.07],'harran')],unc:['Sources disagree about the site; many historians place the battle nearer Raqqa.','史料對戰場位置說法不一，許多史家認為更靠近拉卡。']});
e('tripoli09','states',{y:1109,m:7,d:12},'tripoli',['tri','local','fat'],['baldwin1','tancred','raymond4'],['tripS'],
 ['Tripoli falls: the fourth crusader state','的黎波里陷落，第四個十字軍國家成形'],
 ['Raymond of Toulouse began the siege in 1102 and died before it ended. In 1109 his son Bertrand arrives with Genoese ships and all the Frankish rulers join him. The city is sacked and its great library burned. The Egyptian fleet comes hours too late.','土魯斯的雷蒙於 1102 年開始圍城，未及成功便去世。1109 年，兒子貝特朗帶著熱那亞艦隊到來，各國法蘭克統治者齊來助陣。城市遭劫掠，著名的圖書館被焚，埃及艦隊遲到了幾個小時。'],
 {r:[r('tri',['Bertrand of Toulouse','土魯斯的貝特朗'],[34.95,35.5],'tripoli'),r('jer','baldwin1','jerusalem','acre','sidon','tripoli')],set:{r_tripoli:'tri'}});
e('sidon10','states',{y:1110,y2:1115},'sidon',['jer','fat'],['baldwin1'],['sidonS','montS'],
 ['Sidon, and a castle beyond the Jordan','攻下西頓，並在約旦河東築堡'],
 ['In 1110 King Sigurd of Norway arrives with 60 ships and helps Baldwin take Sidon. In 1115 Baldwin builds the castle of Montreal east of the Dead Sea. From there the Franks can tax or raid the road between Cairo and Damascus.','1110 年挪威國王西居爾率 60 艘船抵達，協助鮑德溫攻下西頓。1115 年鮑德溫又在死海以東興建蒙特利爾堡，從此法蘭克人可以對開羅與大馬士革之間的商路徵稅或劫掠。'],
 {r:[r('cru',['King Sigurd of Norway','挪威國王西居爾'],[34.4,33.9],[33.2,34.7],'sidon'),r('jer','baldwin1','jerusalem','kerak','montreal')],set:{r_oultre:'jer'}});
e('ager19','states',{y:1119,m:6,d:28},'sarmada',['sel','ant'],['ilghazi','roger','baldwin2'],['ager'],
 ['The Field of Blood','血田之戰'],
 ['Roger of Antioch refuses to wait for help and camps in a valley with few ways out. Ilghazi’s army surrounds him by night and destroys his force of about 700 knights and 3,000 foot. Ilghazi does not go on to Antioch, and King Baldwin II hurries north to save it.','安條克的羅傑不肯等待援軍，在一處難以脫身的山谷紮營。伊爾加齊的軍隊趁夜包圍，殲滅了他約七百名騎士與三千步兵。伊爾加齊沒有乘勝進攻安條克，國王鮑德溫二世趕往北方穩住局勢。'],
 {r:[r('ant','roger','antioch','sarmada'),r('sel','ilghazi','aleppo','sarmada'),r('jer','baldwin2','jerusalem','tripoli','antioch')]});
e('templar20','states',{y:1120,approx:1},'jerusalem',['orders','jer'],['hugues','baldwin2','bernard'],['templars'],
 ['The Templars are founded','聖殿騎士團成立'],
 ['Hugues de Payens and a few knights vow to protect pilgrims on the roads. Baldwin II gives them quarters in the al-Aqsa mosque, which the Franks call the Temple of Solomon, and that gives them their name. Together with the Hospitallers they become the only standing armies of the crusader states.','于格‧德‧帕英與幾名騎士立誓保護朝聖路上的旅人。鮑德溫二世把阿克薩清真寺的一側撥給他們，法蘭克人稱那裡為所羅門聖殿，騎士團因此得名。他們與醫院騎士團後來成為十字軍國家僅有的常備軍。'],{});
e('tyre24','states',{y:1124,m:7,d:7},'tyre',['jer','ven','fat'],['baldwin2'],['venC'],
 ['A Venetian fleet helps take Tyre','威尼斯艦隊助攻泰爾'],
 ['Venice destroys an Egyptian fleet off Ascalon and then blockades Tyre from the sea while the kingdom’s army besieges it by land. King Baldwin II is a prisoner at the time. In return Venice receives its own quarter in the city. Only Ascalon is now left to Egypt on this coast.','威尼斯先在阿斯卡隆外海擊潰埃及艦隊，再從海上封鎖泰爾，王國軍隊則從陸上圍攻；當時國王鮑德溫二世還在敵人手中。威尼斯因此在城內獲得專屬街區。這段海岸只剩阿斯卡隆仍屬埃及。'],
 {r:[r('ven',['Doge Domenico Michiel','總督多梅尼科‧米凱爾'],'venice',[43.7,14.3],[41.3,18.2],[38.6,19.8],[36,21.5],[34.4,26],[33.6,31],[31.9,34.1],'tyre'),r('jer',['Army of the kingdom','王國軍隊'],'acre','tyre')],set:{r_tyre:'jer'}});
e('zengi28','states',{y:1128},'aleppo',['zen','sel'],['zengi'],['zengiS'],
 ['Zengi joins Mosul and Aleppo','贊吉統一摩蘇爾與阿勒坡'],
 ['Zengi becomes atabeg of Mosul in 1127 and of Aleppo in 1128. For the first time since the crusaders came, one strong ruler faces Edessa and Antioch. He spends most of his energy, however, on trying to take Muslim Damascus.','贊吉在 1127 年成為摩蘇爾的阿塔貝格，1128 年又取得阿勒坡。自十字軍到來以後，埃德薩與安條克首次面對一位強大的對手。不過他大部分心力都用在爭奪同為穆斯林的大馬士革。'],
 {r:[r('zen','zengi','mosul',[36.95,40.3],[36.8,38],'aleppo')],set:{r_mosul:'zen',r_aleppo:'zen'}});
e('usama40','states',{y:1140,approx:1},'jerusalem',['jer','sel'],['usama'],['usamaS','usama2','usamaD'],
 ['Neighbours: a Syrian nobleman among the Franks','比鄰而居：敘利亞貴族眼中的法蘭克人'],
 ['Between wars the two sides trade, make truces and even become friends. The Syrian nobleman Usama ibn Munqidh visits Frankish lands as an envoy from Damascus and later writes down what he saw in his memoirs.','戰爭之間，雙方通商、締約，甚至結為朋友。敘利亞貴族烏薩馬‧伊本‧穆恩奇德以大馬士革使者身分造訪法蘭克人的地區，後來把見聞寫進回憶錄。'],
 {r:[r('sel','usama','damascus',[33.1,35.7],'acre','jerusalem')],
 works:[w('Kitab al-I‘tibar (The Book of Contemplation)','《沉思錄》','Usama ibn Munqidh','烏薩馬‧伊本‧穆恩奇德','He admires the Franks’ courage and little else. In one story a Frankish doctor cuts off a knight’s leg with an axe and kills him. In another, Templar friends clear a place for Usama to pray and pull away a newcomer who tries to turn him to the east.','他佩服法蘭克人的勇氣，其餘不敢恭維。有則故事說，法蘭克醫生叫人用斧頭砍斷騎士的腿，結果把人治死；另一則說，聖殿騎士朋友讓他在清真寺祈禱，還拉開一個硬要他面向東方的新來者。','usama2','animals possessing the virtues of courage and fighting, but nothing else')]});
// ---------- Second Crusade
e('edessa44','second',{y:1144,m:12,d:24},'edessa',['zen','ede'],['zengi','joscelin2'],['ede44'],
 ['Zengi captures Edessa','贊吉攻陷埃德薩'],
 ['Count Joscelin II has taken his army away on campaign. Zengi mines the walls and enters on Christmas Eve. Latin prisoners are killed, but native Christians are spared. The first crusader state is also the first to fall. Zengi is murdered two years later, and his son Nur al-Din inherits Aleppo.','伯爵喬斯林二世正率軍在外。贊吉挖掘地道破壞城牆，在聖誕夜攻入。拉丁俘虜遭處死，當地基督徒則獲赦免。最早建立的十字軍國家也最先滅亡。兩年後贊吉遇刺，兒子努爾丁繼承阿勒坡。'],
 {r:[r('zen','zengi','mosul',[37.2,40.5],'edessa')],set:{r_edessa:'zen'}});
e('vezelay46','second',{y:1146,m:3,d:31},'vezelay',['fr','pope'],['bernard','louis7','conrad3'],['second'],
 ['Bernard preaches the Second Crusade','伯爾納鐸號召第二次東征'],
 ['After the news from Edessa, Pope Eugene III calls a new crusade and Bernard of Clairvaux preaches it at Vézelay, where Louis VII takes the cross. In Germany Bernard also stops a monk who is stirring up attacks on Jews, and persuades King Conrad III to go.','埃德薩淪陷的消息傳來，教宗歐日尼三世再度號召東征，由克萊爾沃的伯爾納鐸在韋茲萊佈道，路易七世當場領受十字。伯爾納鐸又前往德意志，制止一名煽動攻擊猶太人的修士，並說服國王康拉德三世參加。'],
 {r:[r('pope','bernard','vezelay',[48.6,7.7],'mainz','cologne')]});
e('lisbon47','second',{y:1147,m:10,d:24},'lisbon',['por','cru','almo'],['afonso'],['lisS','lyx'],
 ['Crusaders on the way east take Lisbon','路過的十字軍攻下里斯本'],
 ['A fleet of English, Flemish and German crusaders leaves Dartmouth and puts in at Porto. Afonso Henriques of Portugal offers them the plunder of Lisbon if they help him take it. The city gives in after 17 weeks. It is one of the few successes of the Second Crusade.','一支由英格蘭、法蘭德斯與德意志人組成的艦隊從達特茅斯出發，停靠波多。葡萄牙的阿方索一世承諾，只要助他攻下里斯本，城中財物任由他們取走。圍城 17 週後，守軍投降。這是第二次東征少有的勝利。'],
 {r:[r('cru',['English, Flemish and German fleet','英格蘭、法蘭德斯與德意志艦隊'],'dartmouth',[48.6,-6],[44,-9.3],'porto',[39.6,-9.8],'lisbon'),r('por','afonso','porto',[40.2,-8.4],[39.25,-8.7],'lisbon')],set:{r_lisbon:'por'},
 works:[w('De expugnatione Lyxbonensi','《里斯本攻克記》','An eyewitness, probably a priest named Raol','目擊者，可能是名為拉烏爾的神父','A letter from inside the siege camp. It records the bargaining with the king and the quarrels over loot, and it is our main source for the siege.','這是從圍城營地寄出的長信，記下與國王的討價還價及分贓爭執，也是今日了解此役的主要史料。','lyx')]});
e('doryl47','second',{y:1147,m:10,d:25},'doryl',['rum','hre'],['conrad3'],['doryl2','second'],
 ['Conrad’s Germans are routed near Dorylaeum','康拉德的德意志軍在多里萊烏姆潰敗'],
 ['Conrad does not wait for the French and marches straight into the Anatolian plateau. Short of water and shot at by horse archers, his army turns back and dissolves. Conrad himself is wounded.','康拉德不等法軍，直接進入安納托利亞高原。部隊缺水，又不斷遭騎射手攻擊，回撤時潰散，康拉德本人也中箭受傷。'],
 {r:[r('hre','conrad3','regensburg','vienna',[47.5,18.7],'belgrade','nis',[41.68,26.56],'const','nicaea','doryl')]});
e('cadmus48','second',{y:1148,m:1,d:6},'cadmus',['rum','fr'],['louis7'],['cadS','second','odo'],
 ['Louis VII is caught on Mount Cadmus','路易七世在卡德摩斯山遇襲'],
 ['The French take the coastal road by Ephesus. In the mountains the vanguard goes too far ahead, and the Turks fall on the baggage train in the gap. Louis fights alone with his back to a rock. He reaches Attalia and sails on with his knights; most of the infantry are left behind and lost.','法軍改走經以弗所的沿海路線。翻越山區時，前鋒走得太遠，突厥軍趁隙攻擊中段輜重。路易背靠岩石獨自奮戰才脫險。他抵達阿塔利亞後帶騎士搭船離開，留下的步兵大多喪命。'],
 {r:[r('fr','louis7','metz','regensburg','vienna',[47.5,18.7],'belgrade','nis',[41.68,26.56],'const',[40.2,28.3],'ephesus','cadmus','attalia',[35.9,31.5],[35.9,34.8],'antioch')],
 works:[w('De profectione Ludovici VII in Orientem','《路易七世東行記》','Odo of Deuil','德伊的奧多','The king’s chaplain praises Louis’s courage and blames Byzantine treachery for the disaster. Historians now think he exaggerated the emperor’s guilt.','國王的隨軍神父盛讚路易勇敢，並把慘敗歸咎於拜占庭背信。現代史家認為他誇大了皇帝的責任。','odo')]});
e('damascus48','second',{y:1148,m:7,d:24},'damascus',['sel','jer','fr','hre'],['baldwin3','louis7','conrad3','nur'],['dam48','second'],
 ['The four-day siege of Damascus','四天就收場的大馬士革之圍'],
 ['The two kings and Baldwin III attack Damascus, although it had been Jerusalem’s ally against Aleppo. They fight through the orchards on the west and then move to the waterless east side. With Nur al-Din approaching, they retreat after four days, each party blaming the others.','兩位國王與鮑德溫三世決定攻打大馬士革，雖然它曾是耶路撒冷對抗阿勒坡的盟友。他們先穿過西側果園，又移往缺水的東側。努爾丁逼近，四天後便撤軍，各方互相指責。'],
 {r:[r('jer',['baldwin3','louis7','conrad3'],'acre','tiberias',[33.1,35.8],'damascus'),r('zen','nur','aleppo',[34.73,36.72],'damascus')]});
e('inab49','second',{y:1149,m:6,d:29},'inab',['zen','ant'],['nur'],['inabS'],
 ['Nur al-Din kills the prince of Antioch at Inab','努爾丁在伊納布擊斃安條克親王'],
 ['Prince Raymond of Antioch marches with a small force and Assassin allies and is surrounded. He dies in the battle, and Antioch loses its lands east of the Orontes. Nur al-Din now presents himself as leader of the holy war.','安條克親王雷蒙率少數兵力與阿薩辛盟友出戰，遭到包圍而陣亡，安條克失去奧龍特斯河以東的土地。努爾丁從此以聖戰領袖自居。'],
 {r:[r('zen','nur','aleppo','inab'),r('ant',['Raymond of Poitiers','普瓦捷的雷蒙'],'antioch','inab')]});
module.exports={E,w,e,r,G};
