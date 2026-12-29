"""Events January 1868 to 1878."""
from base import *
Z=[0.13,0.17]
ev('toba1','boshin',(1868,1,27),'toba',['satsuma','choshu','tokugawa','aizu'],['saigoT','hijikata'],['toba','jToba'],
 ['Toba–Fushimi, day one: shots at the bridge','鳥羽・伏見之戰：小枝橋開火'],
 ["About 15,000 shogunate troops march on Kyoto by two roads against some 5,000 from Satsuma and Chōshū. At Koeda Bridge the column is stopped at a Satsuma barrier, and around five in the afternoon Satsuma opens fire. At Fushimi, Aizu and the Shinsengumi fight until the magistrate's office falls around midnight.","約一萬五千名幕府軍分兩路進逼京都，薩長方面約五千人。幕府縱隊在小枝橋被薩摩軍擋下，下午五點左右薩摩開火。在伏見，會津與新選組激戰到午夜，奉行所陷落。"],
 grp='tobaf',zoom=Z,r=[r('tokugawa',['Takigawa Tomotaka','瀧川具舉'],'yodoC','tominomori','toba'),r('tokugawa',['Takenaka Shigekata','竹中重固'],'yodoC',[34.915,135.75],'fushimi')],
 units=[u(34.957,135.747,'satsuma','Satsuma at Koeda Bridge','薩摩軍（小枝橋）'),u(34.94,135.738,'tokugawa','Shogunate column','幕府軍縱隊'),u(34.929,135.772,'aizu','Aizu and Shinsengumi','會津藩與新選組'),u(34.941,135.773,'choshu','Satsuma and Chōshū','薩長軍')],
 works=[wk(['Mibu Gishi Den (novel, 1998–2000)','《壬生義士傳》（小說，1998–2000）'],['Asada Jirō','淺田次郎'],["After this defeat the Shinsengumi swordsman Yoshimura Kan'ichirō drags himself, badly wounded, to his old domain's storehouse in Osaka, where his childhood friend refuses him shelter and orders him to commit seppuku. This is a novelist's telling, not a record.","敗戰後，新選組隊士吉村貫一郎身負重傷來到大坂的南部藩倉庫，兒時好友卻拒絕收留，命他切腹。這是小說家的寫法，不是史料紀錄。"],JA+q('壬生義士伝'))])
ev('toba2','boshin',(1868,1,28),'tominomori',['court','satsuma','choshu','tokugawa'],['iwakura','saigoT','okubo'],['toba','jToba'],
 ['Toba–Fushimi, day two: the brocade banner','鳥羽・伏見之戰：錦旗出現'],
 ["The court names Prince Yoshiaki commander and sends out brocade banners, the sign of an imperial army. The shogunate's men are now, officially, enemies of the emperor. The sight causes confusion in their ranks, and both columns fall back toward Yodo.","朝廷任命嘉彰親王為名義上的統帥，並送出象徵官軍的錦旗。幕府軍一夕之間成了「朝敵」，部隊見旗大亂，兩路都退向淀城。"],
 grp='tobaf',zoom=Z,r=[r('court',['Satsuma troops under the banner','持錦旗的薩摩軍'],'toba','tominomori'),r('tokugawa',None,'fushimi',[34.915,135.75],'yodoC')],
 units=[u(34.98,135.747,'court','Prince Yoshiaki','嘉彰親王'),u(34.93,135.739,'satsuma','Satsuma attack','薩摩軍進攻'),u(34.912,135.727,'tokugawa','Shogunate falls back','幕府軍後撤')],
 unc=["English Wikipedia calls the banner a forgery.","英文維基直接稱這面錦旗為偽造。"],
 works=[wk(KEN,SHIBA,["In the novel the shogunate is ahead at first, until the banner appears and turns its allied domains against it.","小說寫幕府軍起初占上風，直到錦旗出現，友軍諸藩紛紛倒戈。"],uK)])
ev('toba3','boshin',{'y':1868,'m':1,'d':29,'note':['to 30 January','至 1 月 30 日']},'hashimoto',['court','satsuma','choshu','tokugawa'],['saigoT'],['jToba','toba'],
 ['Toba–Fushimi, days three and four: two betrayals','鳥羽・伏見之戰：淀城閉門、津藩倒戈'],
 ["Yodo Castle shuts its gates on the retreating army. Next day at Hashimoto, the Tsu domain's guns across the river, until then on the shogunate's side, open fire on it. The line collapses and the survivors stream back to Osaka.","淀城對撤退的幕府軍緊閉城門。隔天在橋本，原屬幕府方的津藩從對岸山崎突然開砲轟擊，防線崩潰，殘兵湧回大坂。"],
 grp='tobaf',zoom=Z,r=[r('tokugawa',None,'yodoC','hashimoto',[34.85,135.665]),r('court',['Satsuma and Chōshū','薩長軍'],'tominomori','yodoC','hashimoto')],
 units=[u(34.907,135.712,'other','Yodo shuts its gates','淀城閉門不納'),u(34.893,135.672,'other','Tsu changes sides','津藩倒戈'),u(34.878,135.695,'tokugawa','Shogunate line breaks','幕府軍潰敗',1)])
WEST={k:'court' for k in ['osakaR','omi','kii','sanyo','hiroshimaR','sanin','shikoku','owari','hokuriku','fukuokaR','nagasakiR','kumamotoR','bungo','hyuga']}
ev('flight','boshin',(1868,1,30),'osaka',['tokugawa','aizu','court'],['yoshinobu','katamori'],['jYoshinobu','jToba'],
 ['Yoshinobu slips away by sea','慶喜夜逃江戶'],
 ["That night Yoshinobu leaves Osaka Castle by the back gate with a few companions, including Matsudaira Katamori of Aizu, and abandons his army. He sails on the warship Kaiyō Maru and reaches Edo Bay on 4 February. Osaka Castle is given up without a fight, and western Japan goes over to the new government.","當晚慶喜拋下大軍，帶著會津藩主松平容保等少數人從大坂城後門離開，搭開陽丸於 2 月 4 日抵達江戶灣。大坂城不戰而降，西日本諸藩紛紛倒向新政府。"],
 r=[r('tokugawa','yoshinobu','osaka',[34.35,134.98],[33.7,134.95],[33.25,135.75],[34.2,138.4],[34.8,139.5],[35.2,139.77],'shinagawa')],set=WEST,
 unc=["Why he fled is still argued over: fear of being branded an enemy of the court, loss of control over his hardliners, or a plan to regroup in the east. English Wikipedia places the flight two days earlier.","他為何逃走至今仍有爭論：怕背上朝敵之名、壓不住主戰派，或打算回關東重整旗鼓。英文維基把時間記得早了兩天。"])
ev('katsunuma','boshin',(1868,3,29),'katsunuma',['court','tokugawa'],['itagaki','kondo','hijikata'],['katsunuma','shinsengumi'],
 ['The Shinsengumi lose at Katsunuma','甲州勝沼之戰'],
 ["The new government's armies move east. The Shinsengumi, reorganised as a force of about 300, race for Kōfu, but Itagaki Taisuke gets there first and beats them. Kondō Isami is later captured and beheaded on 17 May. Another column advances on Edo along the Tōkaidō, the coast road, at the same time.","新政府軍向東推進。新選組改組成約三百人的部隊搶占甲府，卻被板垣退助搶先一步並擊敗。近藤勇之後被捕，5 月 17 日遭斬首。另一路新政府軍同時沿東海道向江戶推進。"],
 r=[r('tokugawa','kondo','edo',[35.65,139.3],'katsunuma'),r('court','itagaki','kyoto',[35.35,136.6],[35.55,137.6],[36.05,138.1],'kofu','katsunuma'),r('court',['Tōkaidō army','東海道軍'],'kyoto',[34.95,136.6],[34.8,137.5],'sunpu')],set={'koshin':'court','tokai':'court'})
ev('edotalks','boshin',{'y':1868,'m':4,'d':5,'note':['to 6 April','至 4 月 6 日']},'edo',['court','tokugawa'],['saigoT','katsu','yoshinobu'],['jEdo','edo'],
 ['Saigō and Katsu save Edo','西鄉與勝海舟談判'],
 ["An assault on Edo is imminent. Yamaoka Tesshū first goes to see Saigō at Sunpu; then Katsu Kaishū meets Saigō himself in Edo on two successive days. Saigō calls off the attack, and the castle is to be handed over peacefully.","江戶總攻擊迫在眉睫。山岡鐵舟先到駿府見西鄉，接著勝海舟親自在江戶與西鄉連談兩天。西鄉下令停止進攻，江戶城將和平移交。"],
 alt=dict(trad='legend',d=["The usual picture is of two great men settling everything face to face. Katsu's later accounts tend to exaggerate, and the meeting place in his memoir differs from his own diary. Some credit pressure from the British minister Parkes, but others think Saigō only used it afterwards to persuade his hardliners.","一般印象是兩位英雄面對面一談就定。勝的晚年回憶常有誇大，連會談地點都和他當時的日記不同。也有人歸功於英國公使巴夏禮施壓，但另一說認為西鄉只是事後拿來說服強硬派。"]),
 r=[r('tokugawa',['Yamaoka Tesshū','山岡鐵舟'],'edo',[35.25,139.15],'sunpu'),r('court','saigoT','sunpu',[35.15,139.05],'edo')],
 works=[wk(['Hikawa Seiwa (recollections)','《冰川清話》（氷川清話，晚年談話錄）'],['Katsu Kaishū','勝海舟'],["Katsu recalls Saigō brushing the difficult arguments aside and taking the whole matter on himself, and gives him the credit for saving the city.","勝回憶西鄉不糾纏細節，一肩扛下所有責任，並把保全江戶的功勞歸給他。"],'https://serai.jp/hobby/222969',["With that one word from Saigō, the million souls of Edo kept their lives and property, and the Tokugawa escaped destruction.","西鄉這一句話，讓江戶百萬生靈保住了性命與財產，德川家也免於滅亡。"])])
ev('oath','boshin',(1868,4,6),'kyoto',['court'],['meiji','kido'],['oath'],
 ['The Charter Oath','五條御誓文'],
 ["In the Kyoto palace, before more than 400 officials, the young emperor's five principles are read out: open deliberation, unity of high and low, freedom for all to pursue their callings, an end to bad old customs, and knowledge sought throughout the world. The new government has quietly dropped \"expel the barbarians\".","在京都御所，四百多名官員面前宣讀了天皇的五條誓言：廣開會議、上下一心、人人各遂其志、破除舊習、求知識於世界。新政府就這樣悄悄放下了「攘夷」。"])
ev('edofall','boshin',(1868,5,3),'edo',['court','tokugawa'],['yoshinobu','katsu','otori'],['jEdo','jYoshinobu','restoration'],
 ['Edo Castle is handed over','江戶無血開城'],
 ["The new government takes over Edo Castle without a fight, and Yoshinobu leaves for confinement in Mito. The Tokugawa house survives with 700,000 koku in Suruga. Not everyone accepts it: shogunate troops under Ōtori Keisuke go north, and Enomoto Takeaki keeps hold of the fleet.","新政府不流血接收江戶城，慶喜前往水戶閉門思過。德川家得以存續，但只剩駿河七十萬石。並非人人服氣：大鳥圭介率舊幕府軍北走，榎本武揚則緊抓著艦隊不放。"],
 r=[r('tokugawa','yoshinobu','edo','ueno','mito'),r('tokugawa','otori','edo',[36.55,139.85],[36.75,139.6],[37.2,139.75])],set={'kanto':'court','mitoR':'court'})
ev('shirakawa','boshin',(1868,6,20),'shirakawa',['court','aizu'],[],['jAizu'],
 ['Shirakawa, gateway to the north','白河口之戰'],
 ["Forces under Saigō Tanomo of Aizu have seized Shirakawa Castle on 10 June. Ijichi Masaharu of Satsuma attacks and takes it ten days later. For about three months the northern domains try and fail to win it back.","會津的西鄉賴母率軍在 6 月 10 日占領白河城，十天後薩摩的伊地知正治攻下該城。此後約三個月，東北諸藩屢次反攻都沒有成功。"],
 r=[r('aizu',['Saigō Tanomo','西鄉賴母'],'aizuwaka',[37.3,140.05],'shirakawa'),r('court',['Ijichi Masaharu','伊地知正治'],'edo',[36.55,139.88],'shirakawa')])
ev('ojiya','boshin',(1868,6,21),'ojiya',['alliance','court'],['kawai'],['jHokuetsu','hokuetsu'],
 ["Kawai's plea for neutrality fails",'小千谷談判破裂'],
 ["Kawai Tsugunosuke of Nagaoka has armed his small domain with modern rifles and two Gatling guns. At Jigen-ji temple he asks the government side to let Nagaoka stand apart from the war. The officer Iwamura Seiichirō refuses, and Nagaoka goes over to the northern alliance.","長岡藩的河井繼之助替小藩買進新式步槍和兩挺格林機槍。他在慈眼寺請求新政府軍允許長岡置身事外，軍監岩村精一郎拒絕，長岡於是倒向北方同盟。"],
 grp='nagaokaG',r=[r('alliance','kawai','nagaoka','ojiya')],
 works=[wk(['Tōge (novel, 1966–1968)','《山嶺》（峠，小說，1966–1968）'],SHIBA,["The novel that made Kawai famous. He sees that the age of the samurai is ending, yet he cannot stop being a retainer of Nagaoka, and leads his domain into the war he wanted to avoid.","這部小說讓河井廣為人知。他明知武士的時代即將結束，卻跳脫不了長岡家臣的身分，只能帶著藩走進自己想避免的戰爭。"],JA+q('峠_(小説)',safe='_()'))])
ev('alliance','boshin',{'y':1868,'m':6,'d':22,'note':['to 25 June','至 6 月 25 日']},'sendai',['alliance','aizu','court'],['katamori'],['jAlliance','boshin'],
 ['The northern domains form an alliance','奧羽越列藩同盟成立'],
 ["The court has branded Aizu its enemy. On 10 June the government officer Sera Shūzō is assassinated at Fukushima, and there is no way back. Twenty-five domains sign an alliance; with Nagaoka and others in Echigo it reaches 31. Some join under pressure from stronger neighbours and will not stay long.","朝廷把會津定為朝敵。6 月 10 日，新政府參謀世良修藏在福島遭暗殺，從此沒有回頭路。二十五藩締結同盟，加上長岡等越後諸藩後達到三十一藩。但有些藩是迫於強鄰壓力才加入，撐不了多久。"],
 set={k:'alliance' for k in ['nambu','akitaR','shonai','sendaiR','yonezawa','nakadori','iwaki','niigataR','nagaokaR','tsugaru']},
 unc=["The founding is dated between 22 and 25 June. Shirakawa itself was already in government hands, although its region is coloured for the alliance.","成立日期有 6 月 22 日至 25 日等說法。白河城此時已在新政府手中，但該區域仍以同盟顏色表示。"])
ev('ueno','boshin',(1868,7,4),'ueno',['court','tokugawa'],['omura','saigoT','itagaki'],['ueno'],
 ['The Battle of Ueno','上野戰爭'],
 ["Tokugawa loyalists called the Shōgitai, 1,500 to 2,000 strong, hold the temple hill of Ueno. Ōmura Masujirō directs the attack, with Armstrong guns in support. It is over in a day. Some 300 defenders die and about a thousand houses burn.","一千五百到兩千名自稱「彰義隊」的德川舊臣據守上野寬永寺。大村益次郎指揮進攻，並以阿姆斯特朗砲支援，一天就結束。守軍約三百人陣亡，約千戶民宅燒毀。"],
 zoom=[0.06,0.08],r=[r('court','saigoT',[35.7,139.772],[35.7105,139.7735],'ueno')],units=[u(35.719,139.7755,'tokugawa',"Shōgitai at Kan'ei-ji",'彰義隊（寬永寺）'),u(35.709,139.7735,'satsuma','Satsuma attack','薩摩軍進攻')])
ev('nagaoka1','boshin',(1868,7,8),'nagaoka',['court','alliance'],['kawai','yamagata'],['jHokuetsu','hokuetsu'],
 ['Nagaoka Castle falls','長岡城陷落'],
 ["While the defenders are posted elsewhere, government troops make a surprise attack and take the castle in about half a day.","守軍主力布署在別處時，新政府軍發動奇襲，約半天就攻下城池。"],
 grp='nagaokaG',r=[r('court','yamagata',[37.12,138.25],[37.36,138.6],'nagaoka')],set={'nagaokaR':'court'})
ev('iwaki','boshin',{'y':1868,'m':8,'d':4,'note':['to 30 August','至 8 月 30 日']},'taira',['court','alliance'],[],['jIwaki','jAizu'],
 ['Landing at Hiragata','平潟登陸與磐城平之戰'],
 ["About 1,000 government troops land on the Pacific coast at Hiragata and push north, while others take Tanagura on 12 August. Iwakidaira Castle falls late on 30 August. The alliance's eastern flank is open.","約一千名新政府軍在太平洋岸的平潟登陸後北上，另一路 8 月 12 日攻下棚倉。磐城平城於 8 月 30 日深夜陷落，同盟的東側門戶洞開。"],
 r=[r('court',['Kinashi Seiichirō and Watanabe Kiyoshi','木梨精一郎、渡邊清'],'shinagawa',[35.2,139.77],[34.8,139.9],[35.6,141.1],'hiragata','taira')],set={'iwaki':'court'})
ev('akita','boshin',{'y':1868,'m':8,'d':21,'note':['fighting to November','戰鬥延續到 11 月']},'akita',['court','alliance'],[],['jAkita','jAlliance'],
 ['Akita changes sides','秋田藩倒戈'],
 ["Akita leaves the alliance, and envoys from Sendai are killed. Shōnai invades in two columns of about 1,000 men each; Morioka attacks from the east and takes Ōdate on 7 October, only to lose it two weeks later. Hirosaki, too, sides with the government.","秋田藩退出同盟，仙台使節遭殺害。庄內軍分兩路入侵，每路約千人；盛岡軍從東面進攻，10 月 7 日攻占大館，兩週後又失去。弘前藩也站到新政府一方。"],
 r=[r('alliance',['Shōnai inland column','庄內軍（山道）'],'tsurugaoka',[38.76,140.3],[39.31,140.56],'akita'),r('alliance',['Shōnai coastal column','庄內軍（海道）'],'tsurugaoka',[39.2,139.95],'akita'),r('alliance',['Morioka army','盛岡軍'],'morioka',[40.2,140.8],'odate')],set={'akitaR':'court','tsugaru':'court'})
ev('nagaoka2','boshin',{'y':1868,'m':9,'d':10,'note':['to 15 September','至 9 月 15 日']},'nagaoka',['alliance','court'],['kawai','yamagata','kuroda'],['jHokuetsu','hokuetsu'],
 ['Kawai retakes his castle, then loses all','長岡城奪還與再陷落'],
 ["Kawai's men retake the castle through the Hatchōoki marsh, a rare event that throws the government army into confusion, but he is shot in the leg. Government troops land near Niigata at once, and on 15 September they take both the port and the castle. Kawai dies of his wound on 1 October on the way into Aizu.","河井率軍穿過八丁沖沼澤奪回城池，讓新政府軍大亂，這在當時極為罕見，但他腿部中彈。新政府軍隨即在新潟附近登陸，9 月 15 日同時拿下港口與長岡城。河井 10 月 1 日在會津境內傷重不治。"],
 grp='nagaokaG',r=[r('alliance','kawai',[37.52,138.93],'nagaoka'),r('court',['Landing force','登陸部隊'],[38.05,138.75],[37.965,139.17],'niigata')],set={'niigataR':'court'},
 unc=["The cause of death is given as tetanus or gangrene. The map keeps Nagaoka under the government, since the recapture lasted only about five days.","死因有破傷風與壞疽兩說。奪回只維持約五天，因此地圖仍把長岡標為新政府。"])
ev('nihonmatsu','boshin',(1868,9,15),'nihonmatsu',['court','alliance'],['itagaki'],['jNihonmatsu','jAizu'],
 ['Nihonmatsu and its boy soldiers','二本松陷落與少年隊'],
 ["Most of Nihonmatsu's troops are away at the Shirakawa front, and boys of about 12 to 17 help defend the town. The castle is set on fire and its chief retainer and others kill themselves. The road to Aizu is open.","二本松主力都在白河前線，十二歲到十七歲左右的少年也上陣守城。城池焚毀，家老等人自盡。通往會津的路打開了。"],
 r=[r('court','itagaki','shirakawa',[37.03,140.38],[37.43,140.5],'nihonmatsu'),r('court',['Hiragata force','平潟軍'],'taira',[37.44,140.57],'nihonmatsu')],set={'nakadori':'court'},
 unc=["Deaths are given as 218 or 420.","死者有 218 人與 420 人兩種數字。"])
ev('bonari','boshin',(1868,10,6),'bonari',['court','aizu','tokugawa'],['itagaki','otori'],['jAizu','aizu'],
 ['Breakthrough at Bonari Pass','母成峠突破'],
 ["Itagaki and Ijichi want a quick campaign. They strike at lightly held Bonari Pass, break the old shogunate troops there and drive more than 40 km. On the morning of 8 October they are inside the castle town.","板垣與伊地知主張速戰速決，選擇守備薄弱的母成峠突破，擊潰舊幕府軍後急行四十多公里，10 月 8 日早晨已衝進城下町。"],
 grp='aizuG',zoom=[0.35,0.45],r=[r('court',['Itagaki and Ijichi','板垣退助、伊地知正治'],'nihonmatsu','bonari',[37.557,140.105],[37.513,139.99],'aizuwaka')],
 units=[u(37.625,140.245,'tokugawa',"Ōtori's force beaten",'大鳥隊戰敗',1),u(37.488,139.93,'aizu','Tsuruga Castle','鶴城')])
ev('byakko','boshin',(1868,10,8),'iimori',['aizu','court'],['katamori'],['jByakko','jAizu','aizu'],
 ['The White Tigers on Mount Iimori','白虎隊與會津圍城'],
 ["Aizu throws in even its reserve of teenage boys, the Byakkotai. One unit is beaten at Tonoguchihara; some of the survivors climb Mount Iimori and kill themselves. Only Iinuma Sadakichi lives. Twenty-one members of Saigō Tanomo's family also die by their own hands. The castle holds out for a month under shellfire.","會津連少年後備隊「白虎隊」都派上陣。其中一隊在戶之口原戰敗，部分倖存者爬上飯盛山自盡，只有飯沼貞吉獲救。西鄉賴母一族也有二十一人自盡。鶴城則在砲火下撐了一個月。"],
 alt=dict(trad='legend',d=["The famous version says the boys saw smoke and killed themselves because they wrongly believed the castle had fallen. Iinuma's own account, found around 2010, describes an argument between those who wanted to reach the castle and those who wanted to charge; they are thought to have chosen death to avoid capture.","著名的版本說，少年們看到濃煙，誤以為城已陷落才自盡。2010 年前後發現的飯沼手記則說，他們爭論該設法回城還是衝向敵軍；一般推測，最後是為了不被俘虜才選擇死亡。"]),
 unc=["Nineteen are honoured on the hill, but some accounts put the number who died there that day at only six.","山上祭祀十九人，但也有資料說當天死在那裡的只有六人。"],
 grp='aizuG',zoom=[0.08,0.11],units=[u(37.512,139.985,'aizu','Byakkotai beaten','白虎隊戰敗',1),u(37.488,139.93,'aizu','Castle under siege','鶴城被圍')],
 r=[r('aizu',['Byakkotai','白虎隊'],[37.512,139.985],'iimori'),r('court','itagaki',[37.516,139.99],[37.5,139.94],'aizuwaka')])
ev('aizufall','boshin',(1868,11,6),'aizuwaka',['aizu','court','alliance'],['katamori','itagaki'],['aizu','jAizu','jAlliance'],
 ['Aizu surrenders','會津投降'],
 ["Yonezawa gave up on 19 October and Sendai on the 27th. Out of allies, Matsudaira Katamori surrenders. Morioka and Shōnai give in within days. Nearly 3,000 Aizu people are dead, and the domain ceases to exist.","米澤 10 月 19 日、仙台 27 日先後投降，失去盟友的松平容保開城。盛岡與庄內也在幾天內投降。會津方面死者近三千人，會津藩從此消失。"],
 grp='aizuG',set={k:'court' for k in ['aizuR','yonezawa','sendaiR','shonai','nambu']})
ev('ezo1','boshin',{'y':1868,'m':12,'d':4,'note':['to 28 December','至 12 月 28 日']},'goryokaku',['ezo','court'],['enomoto','hijikata','otori','brunet'],['hakodate','jHakodate'],
 ["Enomoto's fleet takes southern Ezo",'榎本艦隊攻占箱館'],
 ["Enomoto has slipped out of Edo Bay with eight ships and picked up survivors of the northern war at Sendai, among them Ōtori and Hijikata; French officers led by Jules Brunet are with him. About 3,000 men land at Washinoki, occupy the star fort of Goryōkaku on 9 December and take Matsumae. Then a storm at Esashi wrecks their flagship, the Kaiyō Maru.","榎本率八艘船駛出江戶灣，在仙台接走東北戰敗的殘部，包括大鳥與土方，布呂內等法國軍官也同行。約三千人在鷲之木登陸，12 月 9 日進占星形要塞五稜郭，隨後攻下松前。但旗艦開陽丸在江差遇暴風雨沉沒。"],
 grp='hakoG',r=[r('ezo','enomoto','shinagawa',[35.2,139.77],[34.8,139.9],[35.6,141.2],[38.1,141.8],[39.6,142.4],[41.6,141.6],[42.3,140.9],'washinoki'),r('ezo','otori','washinoki','goryokaku'),r('ezo','hijikata','goryokaku',[41.62,140.4],'matsumae','esashi')],set={'ezoR':'ezo'},
 unc=["English Wikipedia gives many Hakodate dates in the old lunar calendar without saying so. Dates here are converted to the Western calendar.","英文維基的箱館戰爭日期有不少其實是舊曆，卻沒有註明；本圖一律換算成西曆。"])
ev('ezo2','boshin',(1869,1,27),'hakodate',['ezo'],['enomoto','otori','brunet','hijikata'],['jHakodate','hakodate'],
 ['A government chosen by ballot','投票選出總裁'],
 ["A ballot makes Enomoto head of the Hakodate government, with Ōtori commanding the army and Brunet as his second. The Meiji government refuses to recognise it.","經投票，榎本成為箱館政權總裁，大鳥統領陸軍，布呂內為副手。明治政府拒絕承認。"],
 grp='hakoG',unc=["\"Republic of Ezo\" is the common modern name. Japanese accounts usually call it the Hakodate government.","「蝦夷共和國」是今日通行的稱呼，日文資料多稱「箱館政權」。"])
ev('miyako','boshin',(1869,5,6),'miyako',['ezo','court'],['hijikata'],['hakodate','jHakodate'],
 ['The raid on Miyako Bay','宮古灣海戰'],
 ["The government's trump card is the ironclad Kōtetsu, bought from the United States. The Kaiten, with Shinsengumi aboard, steams into Miyako Bay to capture her, but the ironclad's Gatling gun beats off the attack. The Kaiten's captain, Kōga Gengo, is killed.","新政府的王牌是向美國買來的鐵甲艦甲鐵號。回天丸載著新選組隊士衝進宮古灣想奪艦，卻被對方的格林機槍擊退，艦長甲賀源吾陣亡。"],
 grp='hakoG',r=[r('ezo',['Kōga Gengo','甲賀源吾'],'hakodate',[41.55,140.75],[41.4,141.6],[40.3,142.2],'miyako'),r('court',['Imperial fleet','新政府艦隊'],'shinagawa',[35.2,139.77],[34.8,139.9],[35.6,141.2],[38.3,142.0],'miyako')])
ev('futamata','boshin',(1869,5,20),'otobe',['court','ezo'],['hijikata'],['jHakodate','hakodate'],
 ['The government lands at Otobe','乙部登陸與二股口之戰'],
 ["Government troops land at Otobe on the west coast, the first of about 7,000. Hijikata holds the pass at Futamata, but Yafurai on the coast road behind him falls on 9 June and he has to pull back to Goryōkaku.","新政府軍在西岸乙部登陸，後續總兵力約七千人。土方死守二股口，但背後沿海的矢不來 6 月 9 日失守，他只好退回五稜郭。"],
 grp='hakoG',zoom=[0.7,0.9],r=[r('court',['Government army','新政府軍'],'otobe','futamata'),r('court',['Coastal column','沿海縱隊'],'otobe','esashi',[41.62,140.35],[41.745,140.6]),r('ezo','hijikata','futamata','goryokaku')],
 units=[u(41.9,140.44,'ezo','Hijikata at Futamata','土方守二股口'),u(41.97,140.135,'court','Landing, 20 May','5 月 20 日登陸'),u(41.745,140.6,'ezo','Yafurai falls','矢不來失守',1)])
ev('goryofall','boshin',{'y':1869,'m':6,'d':20,'note':['surrender on 27 June','6 月 27 日投降']},'goryokaku',['court','ezo'],['kuroda','enomoto','hijikata','otori'],['jHakodate','hakodate','shinsengumi'],
 ['Hijikata dies; Goryōkaku surrenders','土方戰死，五稜郭開城'],
 ["The government attacks Hakodate by land and sea before dawn. Hijikata is shot dead near the Ippongi barrier that morning. A week later Goryōkaku surrenders and the Boshin War is over. Enomoto is imprisoned, then pardoned, and later holds ministerial posts in the Meiji government.","新政府軍天未亮就從海陸總攻箱館。當天早晨，土方在一本木關門附近中彈身亡。一週後五稜郭開城，戊辰戰爭結束。榎本入獄後獲赦，日後還當上明治政府的大臣。"],
 grp='hakoG',zoom=[0.09,0.12],units=[u(41.7765,140.703,'ezo','Benten battery','弁天砲台'),u(41.776,140.727,'ezo','Hijikata killed','土方戰死',1)],
 r=[r('ezo','hijikata','goryokaku',[41.776,140.727]),r('court',['Government army','新政府軍'],[41.752,140.698],'hakodate')],set={'ezoR':'court'},
 works=[wk(KEN,SHIBA,["The novel's last act. As the city is overwhelmed, Hijikata rides for the enemy headquarters with a handful of men and falls in a volley.","小說的最後一幕：城市已被淹沒，土方帶著寥寥數人衝向敵軍本營，在齊射中倒下。"],uK)])
ev('tokyo','state',(1869,7,25),'edo',['court'],['meiji','kido','okubo'],['restoration','seikanron','han'],
 ['Tokyo, and the lords give up their lands','定都東京與版籍奉還'],
 ["Edo was renamed Tokyo, \"eastern capital\", in September 1868, and in 1869 the emperor takes up residence there. Satsuma, Chōshū, Tosa and Hizen lead the lords in offering their lands back to the throne, which formally accepts on 25 July. For now the lords stay on as governors.","江戶在 1868 年 9 月改名東京，1869 年天皇遷居於此。薩摩、長州、土佐、肥前帶頭請求把領地奉還天皇，7 月 25 日正式獲准。藩主們暫時改任知藩事，留在原地。"],
 r=[r('court','meiji','kyoto',[34.95,136.6],[34.75,137.5],'sunpu',[35.25,139.15],'edo')])
ev('hokkaido','state',(1869,9,20),'sapporo',['court','ainu'],[],['hokk','shimoda'],
 ['Ezo becomes Hokkaido','蝦夷地改名北海道'],
 ["Worried about Russia, the government renames the northern island, sets up a Colonisation Office and builds Sapporo from nothing. Settlers and soldier-farmers follow. The Ainu lose hunting and fishing grounds, and an 1899 law calls them former natives. The islands of Kunashiri and Etorofu had been recognised as Japanese in the treaty with Russia of 1855.","政府擔心俄國南下，把北方大島改名北海道，設置開拓使，從荒野中建起札幌，移民與屯田兵陸續進駐。愛努人失去獵場與漁場，1899 年的法律還稱他們為「舊土人」。國後、擇捉兩島則早在 1855 年日俄條約中劃歸日本。"],
 r=[r('court',['Colonisation Office settlers','開拓使與移民'],'hakodate',[42.35,140.4],'sapporo')],set={'ezoN':'court','kurilS':'court'})
ev('haihan','state',(1871,8,29),'edo',['court'],['saigoT','okubo','kido','meiji'],['han','restoration'],
 ['The domains are abolished','廢藩置縣'],
 ["Backed by about 8,000 troops gathered in Tokyo, the government tells the lords that their domains no longer exist. The 261 domains become prefectures, merged into about 75 within months. The lords are paid off with stipends. Centuries of rule by local lords end without a battle.","政府以集結在東京的約八千名兵力作後盾，直接宣布藩不復存在。261 個藩改為縣，幾個月內合併成七十多個，藩主改領俸祿。大名統治地方數百年，就這樣不戰而終。"],
 set={k:'court' for k in ['satsumaR','amamiR','choshuR','tosaR','sagaR','hamadaR','kokuraR']},
 works=[wk(DAWN,TOSON,["Hanzō had believed the Restoration would bring back an older Japan. Instead the state closes the Kiso forests to the villagers, and he loses his post for protesting. He ends his life mad, locked up by his own family.","半藏原以為維新會帶回古代的日本，結果政府把木曾山林收歸國有、禁止村民伐木，他因抗議丟了職務，最後發狂，被家人關到病死。"],uD)])
ev('ryukyu1872','state',(1872,10,16),'shuri',['ryukyu','court'],['shotai'],['ryuhan'],
 ['The king of Ryukyu is made a Japanese lord','琉球國王被改封為藩王'],
 ["Ryukyu has paid tribute to China since 1372 and has been under Satsuma's control since 1609. When Satsuma is abolished, Tokyo declares the kingdom a domain and Shō Tai its lord. He goes on sending tribute to China, and keeps ruling until police and troops arrive in 1879.","琉球從 1372 年起向中國朝貢，1609 年起又受薩摩藩控制。薩摩藩廢除後，東京宣布把王國改為琉球藩，尚泰改稱藩王。他仍照常向清朝進貢，也繼續治理琉球，直到 1879 年軍警抵達為止。"],
 r=[r('ryukyu',['Ryukyuan envoys','琉球使節'],'shuri',[28.4,129.9],'kagoshima','edo')])
ev('conscript','state',(1873,1,10),'edo',['court'],[],['jConscript','restoration'],
 ['Every man a soldier','徵兵令'],
 ["The conscription law calls up men of twenty by lottery for three years. War is no longer the samurai's privilege. Peasants hate it too: the decree's phrase \"blood tax\" is taken literally and riots break out, while household heads, heirs, officials and those who can pay 270 yen are exempt.","徵兵令規定年滿二十歲的男子抽籤服役三年，打仗不再是武士的特權。農民同樣反感：告諭裡的「血稅」被當真以為要抽血，引發暴動；而戶主、繼承人、官員和付得起 270 圓的人都能免役。"])
ev('seikan','state',{'y':1873,'m':10},'edo',['court'],['saigoT','okubo','iwakura','itagaki','kido','eto'],['seikanron','iwakura'],
 ['The government splits over Korea','征韓論與明治六年政變'],
 ["Much of the leadership has spent nearly two years abroad with the Iwakura Mission. Meanwhile Saigō has offered to go to Korea as envoy, even if it means his death and a war. Ōkubo and Iwakura, back from Europe, call this premature and too costly, and have the decision reversed. Saigō and Itagaki resign, and Saigō goes home to Kagoshima.","政府高層不少人隨岩倉使節團出國近兩年。其間西鄉自願出使朝鮮，即使因此喪命、引發戰爭也在所不惜。從歐美歸來的大久保與岩倉認為時機未到、代價太高，推翻了決定。西鄉與板垣辭職，西鄉回到鹿兒島。"],
 r=[r('satsuma','saigoT','edo',[34.8,139.5],[33.0,135.5],[31.0,131.5],[31.1,130.75],'kagoshima')],
 unc=["Whether Saigō wanted a war or a firm settlement with Korea is still debated.","西鄉究竟是想開戰還是想與朝鮮確立邦交，史家至今爭論不休。"],
 works=[wk(TOBU,SHIBA,["The novel turns on the break between two old friends. Ōkubo is cold, silent and without private greed; Saigō stays hard to grasp to the end, and Shiba admits he cannot fully understand him.","小說的主軸是兩位摯友的決裂。大久保冷靜寡言、沒有私欲；西鄉則從頭到尾難以捉摸，連司馬自己都承認無法完全理解。"],uT)])
ev('saga','state',{'y':1874,'m':2,'d':16,'note':['castle retaken 1 March','3 月 1 日收復佐賀城']},'saga',['shizoku','court'],['eto','okubo'],['saga'],
 ['The Saga Rebellion','佐賀之亂'],
 ["Etō Shinpei, until recently in the government, leads thousands of former samurai in revolt. Ōkubo takes charge of putting it down, and Saga Castle is recovered within two weeks. Etō is caught on 28 March and executed in April.","不久前還在政府任職的江藤新平，率數千名舊武士起兵。大久保主持平亂，兩週內收復佐賀城。江藤 3 月 28 日被捕，4 月處決。"],
 r=[r('court','okubo',[33.6,130.4],'saga')],set={'sagaR':'shizoku'})
ev('taiwan1874','state',(1874,5,22),'mudan',['court','ryukyu'],['saigoJ','okubo'],['tw1874','mudanin'],
 ['The first expedition abroad: Taiwan','出兵臺灣（牡丹社事件）'],
 ["In 1871 Paiwan people in southern Taiwan killed 54 shipwrecked sailors from Miyako in the Ryukyus. Tokyo uses this to send some 3,600 men under Saigō's younger brother. Most of the more than 500 Japanese dead fall to disease. China pays compensation, and Japan reads this as proof that the Ryukyuans are its subjects.","1871 年，琉球宮古島的船民漂流到臺灣南部，五十四人遭排灣族人殺害。東京以此為由，派西鄉隆盛的弟弟率約三千六百人出兵。日軍死亡五百多人，多半病死。清朝付出撫卹，日本則把這解讀為中國承認琉球人是日本國民。"],
 r=[r('court','saigoJ','nagasaki',[30.0,127.0],[26.0,123.0],'mudan')],
 unc=["China said that it paid relief and the cost of buildings, not that it gave up any claim to Ryukyu. The two governments went on arguing until the war of 1894.","清朝認為付的是撫卹與房舍費用，並沒有放棄對琉球的主張。兩國為此爭執到 1894 年甲午戰爭。"])
ev('karafuto1875','state',(1875,5,7),'etorofu',['court','foreign'],['enomoto'],['spb'],
 ['Sakhalin for the Kurils','樺太千島交換條約'],
 ["Enomoto Takeaki, once the rebel president in Hakodate, signs for Japan in Saint Petersburg. Russia gets all of Sakhalin, which the 1855 treaty had left undivided, and Japan gets the whole Kuril chain. More than 800 Sakhalin Ainu are moved to Hokkaido, where many die of disease.","當年的箱館政權總裁榎本武揚，如今代表日本在聖彼得堡簽約：1855 年條約沒有劃分的樺太（庫頁島）全歸俄國，千島群島全歸日本。八百多名樺太愛努人被遷到北海道，許多人後來病死。"],
 set={'karafutoR':'foreign','kurilN':'court'})
ev('y1876','state',{'y':1876,'m':10,'d':24,'note':['and the days after','及其後數日']},'kumamoto',['shizoku','court'],[],['shinpuren','jShizoku','restoration'],
 ['Three risings in one autumn','神風連、秋月、萩之亂'],
 ["Former samurai have lost their swords, and in 1876 their stipends are forcibly turned into bonds. In Kumamoto about 200 men of the Shinpūren storm the garrison at night and kill its commander and the governor; by morning they are defeated. Akizuki and Hagi, led by Maebara Issei, rise within days and are put down.","舊武士失去佩刀的權利，1876 年俸祿又被強制換成公債。在熊本，「神風連」約兩百人夜襲鎮台，殺死司令官與縣令，隔天早晨就被擊潰。幾天內秋月以及前原一誠率領的萩也起兵，都被平定。"],
 r=[r('shizoku',['Akizuki rebels','秋月叛軍'],'akizuki',[33.62,130.95])],set={'sagaR':'court'},
 works=[wk(['Runaway Horses (novel, second part of The Sea of Fertility)','《奔馬》（小說，《豐饒之海》第二部）'],['Mishima Yukio','三島由紀夫'],["Mishima tells the Shinpūren rising in detail. Some of it is his own invention, such as the divination with peach branches: no member left a record of how they asked the gods.","三島在書中詳細描寫神風連之亂。部分情節是他的創作，例如用桃枝占卜，因為沒有任何成員留下占卜方式的紀錄。"],EN+q('Shinpūren_rebellion'))])
ev('sein1','seinan',{'y':1877,'m':1,'d':29,'note':['march begins mid-February','2 月中旬出兵']},'kagoshima',['saigo','court'],['saigoT','kirino','beppu'],['satsuma','jSeinan'],
 ['Saigō marches out of Kagoshima','西鄉起兵'],
 ["The academy Saigō founded in Kagoshima has 132 branches. When the government quietly removes weapons from the arsenal, students raid the stores. A police agent confesses under torture to a plot to kill Saigō. In mid-February Saigō sets out for Tokyo at the head of an army.","西鄉在鹿兒島創辦的私學校有 132 所分校。政府悄悄運走軍火，學生便襲擊火藥庫。一名警察在刑求下供稱有暗殺西鄉的計畫。2 月中旬，西鄉率軍出發，目標東京。"],
 grp='seinanG',r=[r('saigo','saigoT','kagoshima',[31.95,130.6],'hitoyoshi','yatsushiro','kumamoto')],set={'satsumaR':'saigo'},
 unc=["The police agent later took back his confession, so whether there was a real plot is unknown.","該名警察事後翻供，是否真有暗殺計畫不得而知。"])
ev('sein2','seinan',{'y':1877,'m':2,'d':22,'note':['siege to mid-April','圍城至 4 月中旬']},'kumamoto',['saigo','court'],['tani','kirino','saigoT'],['satsuma','jSeinan'],
 ['The siege of Kumamoto Castle','熊本城圍城'],
 ["About 14,000 of Saigō's men surround some 4,000 soldiers and police under Tani Tateki. The assault fails and a siege begins, which costs Saigō the time he needed. Nearby the young officer Nogi Maresuke loses his regiment's colours.","薩軍約一萬四千人包圍谷干城率領的約四千名軍警。強攻失敗後轉為圍城，西鄉因此失去最需要的時間。附近的戰鬥中，年輕軍官乃木希典丟了聯隊軍旗。"],
 grp='seinanG',zoom=[0.25,0.33],units=[u(32.806,130.706,'court',"Tani's garrison",'谷干城守軍'),u(32.775,130.715,'saigo','Satsuma assault','薩軍攻城'),u(32.897,130.685,'court','Nogi loses the colours','乃木失軍旗',1)],
 r=[r('saigo','kirino',[32.73,130.69],'kumamoto')],set={'kumamotoR':'saigo'})
ev('sein3','seinan',{'y':1877,'m':3,'d':4,'note':['to 20 March','至 3 月 20 日']},'tabaru',['court','saigo'],['yamagata','kirino'],['tabaru','satsuma','jSeinan'],
 ['Tabaruzaka','田原坂之戰'],
 ["The relief army has to break through at Tabaruzaka. For more than two weeks both sides fight in heavy rain. Satsuma's muzzle-loaders get wet and ammunition runs short, so its men fight with swords. Shinohara Kunimoto falls on the first day. On 20 March the line breaks. The government counts about 2,400 dead on this front.","援軍必須打通田原坂。雙方在大雨中激戰兩週多，薩軍的前膛槍受潮、彈藥短缺，只能拔刀衝鋒。篠原國幹首日戰死。3 月 20 日防線終於崩潰，政府軍在此戰死約 2,400 人。"],
 grp='seinanG',zoom=[0.2,0.26],r=[r('court','yamagata',[32.98,130.53],[32.935,130.6],'tabaru')],units=[u(32.935,130.61,'court','Government army','政府軍'),u(32.905,130.668,'saigo','Satsuma line','薩軍防線'),u(32.885,130.615,'saigo','Shinohara killed','篠原國幹戰死',1)])
ev('sein4','seinan',{'y':1877,'m':3,'d':19,'note':['castle relieved mid-April','4 月中旬解圍']},'yatsushiro',['court','saigo'],['kuroda','tani'],['satsuma','jSeinan'],
 ["A landing in Saigō's rear",'衝背軍登陸八代'],
 ["A second government army lands at Yatsushiro Bay, behind the besiegers, and grows to about 8,000 men. Kuroda Kiyotaka and Yamakawa Hiroshi, once a commander on the losing side at Aizu, relieve the castle in mid-April after more than fifty days.","另一支政府軍在圍城軍背後的八代灣登陸，最後增加到約八千人。4 月中旬，黑田清隆與山川浩（當年會津戰敗方的將領）為熊本城解圍，圍城歷時五十多天。"],
 grp='seinanG',r=[r('court','kuroda',[32.65,129.5],[32.42,129.85],[32.45,130.35],'yatsushiro',[32.745,130.68],'kumamoto')],set={'kumamotoR':'court'},
 unc=["The relief is dated 12 or 14 April.","解圍日期有 4 月 12 日與 14 日兩種記載。"])
ev('sein5','seinan',{'y':1877,'m':4,'d':19,'note':['Hitoyoshi falls 1 June','6 月 1 日人吉陷落']},'mifune',['court','saigo'],['yamagata','kirino','saigoT'],['jSeinan','satsuma'],
 ['Beaten on the plain, back to the hills','城東會戰與退守人吉'],
 ["On the plain east of Kumamoto about 8,000 of Saigō's men face some 30,000. They lose Mifune and withdraw to Hitoyoshi, which falls on 1 June. From there the army moves into Hyūga (Miyazaki) and makes it its new base.","在熊本城東的平原上，約八千薩軍對上約三萬政府軍。薩軍失去御船，退往人吉，6 月 1 日人吉也陷落。薩軍接著轉進日向（宮崎），作為新的根據地。"],
 grp='seinanG',r=[r('saigo','saigoT','mifune',[32.6,131.05],[32.35,130.95],'hitoyoshi'),r('court',['Yamada Akiyoshi','山田顯義'],'yatsushiro','hitoyoshi')],set={'hyuga':'saigo'})
ev('sein6','seinan',{'y':1877,'m':7,'d':24,'note':['to 16 August','至 8 月 16 日']},'nobeoka',['court','saigo'],['yamagata','saigoT','kirino'],['jSeinan','satsuma'],
 ['Hyūga: the ring closes','日向敗退與和田越決戰'],
 ["Miyakonojō falls on 24 July and Miyazaki on the 31st. North of Nobeoka about 3,000 to 3,500 men make a stand against 50,000 and lose. On 16 August Saigō orders his army to disband.","7 月 24 日都城失守，31 日宮崎失守。在延岡以北的和田越，三千多名薩軍對抗五萬人而戰敗。8 月 16 日西鄉下令解散全軍。"],
 grp='seinanG',r=[r('saigo','saigoT','miyazaki','nobeoka'),r('court','yamagata','kagoshima','miyakonojo','miyazaki','nobeoka')],set={'satsumaR':'court','hyuga':'court'})
ev('sein7','seinan',{'y':1877,'m':8,'d':17,'note':['Kagoshima on 1 September','9 月 1 日回到鹿兒島']},'enodake',['saigo','court'],['saigoT','kirino','beppu'],['jSeinan','satsuma'],
 ['Over the mountain and home','突圍可愛岳，重返鹿兒島'],
 ["Surrounded, Saigō breaks out over Mount Enodake with a few hundred men, capturing food and ammunition on the way, and vanishes into the mountains. Two weeks later he is back in Kagoshima and digging in on Shiroyama.","被團團包圍的西鄉帶著幾百人越過可愛岳突圍，還奪走政府軍的糧食與彈藥，隨後消失在群山之中。兩週後，他回到鹿兒島，據守城山。"],
 grp='seinanG',r=[r('saigo','saigoT','enodake',[32.71,131.31],[32.35,131.2],[31.99,130.97],[31.75,130.75],'kagoshima')],
 unc=["The breakout party is put at anything from 300 to 600 men.","突圍人數從三百到六百人說法不一。"])
ev('shiroyama','seinan',(1877,9,24),'shiroyama',['saigo','court'],['saigoT','beppu','kirino','yamagata'],['shiroyama','satsuma','jSeinan'],
 ['Shiroyama: the last stand','城山之戰'],
 ["Some 350 to 500 men face an army of about 30,000, backed by warships. The final assault begins at four in the morning. Saigō is hit in the hip and stomach; Beppu Shinsuke cuts off his head, and the rest charge and die. By about seven it is over. Each side has lost more than 6,000 dead in the war, and an army of conscripts has beaten the samurai.","三百五十到五百人對上約三萬大軍，還有軍艦支援砲擊。清晨四點發動總攻擊，西鄉髖部與腹部中彈，別府晉介斬下他的首級，其餘人衝鋒戰死，七點左右一切結束。整場戰爭雙方各戰死六千多人，徵兵組成的軍隊打敗了武士。"],
 alt=dict(trad='legend',d=["The classic death scene has Saigō say \"Shinsuke, I think this place will do\" and commit seppuku, with Beppu as his second. The examination of the body found no such wound. Historian Mark Ravina argues that the seppuku story is largely legend.","經典場面是西鄉說「晉介，到這裡就好了吧」，然後切腹，由別府介錯。但驗屍並未發現切腹的傷口，史家拉維納（Mark Ravina）認為，切腹之說大半是傳說。"]),
 grp='seinanG',zoom=[0.05,0.07],units=[u(31.5985,130.55,'saigo','Shiroyama','城山薩軍'),u(31.608,130.553,'court','Government ring','政府軍包圍圈'),u(31.594,130.57,'court','Warships shell the hill','軍艦砲擊')],
 works=[wk(TOBU,SHIBA,["The last volume follows Saigō, Kirino, Murata and Beppu to their deaths, and then Ōkubo to his the next year. An age ends with both friends gone.","最後一卷寫西鄉、桐野、村田、別府一一死去，隔年大久保也遇刺。兩位摯友都走了，一個時代隨之落幕。"],'https://books.bunshun.jp/ud/book/num/9784167663049'),
  wk(['Teichū Kōron (essay)','《丁丑公論》（評論）'],['Fukuzawa Yukichi','福澤諭吉'],["Fukuzawa did not approve of taking up arms, but he praised Saigō's spirit of resistance and argued that the government should have found a use for him.","福澤不贊成武力反抗，但高度肯定西鄉的「抵抗精神」，並認為政府本該有辦法起用這樣的人。"],JA+q('丁丑公論'),["Saigō is a man of the whole nation. Small as Japan may be, and strict as its laws may be, was there really no room for one man?","西鄉乃天下之人物。日本雖狹，國法雖嚴，豈無容一人之餘地？"]),
  wk(['The Last Samurai (film, 2003)','《末代武士》（電影，2003）'],['Edward Zwick (director)','愛德華・茲維克（導演）'],["The rebel leader Katsumoto is based on Saigō, and the American hero very loosely on French officers who fought beside Enomoto, so the film folds the Boshin War into 1877. The real Saigō supported modernisation and used firearms.","片中的叛軍領袖勝元以西鄉為原型，美國主角則略取材自當年與榎本並肩作戰的法國軍官，等於把戊辰戰爭和 1877 年揉在一起。真實的西鄉支持近代化，也使用槍砲。"],EN+'The_Last_Samurai')])
ev('okubodeath','seinan',(1878,5,14),'kioi',['shizoku','court'],['okubo'],['jKioi','satsuma'],
 ['Ōkubo is assassinated','紀尾井坂之變'],
 ["Six former samurai led by Shimada Ichirō kill Ōkubo Toshimichi in Tokyo in the morning, blaming him for arbitrary rule. Kido died in 1877, so all three great leaders of the Restoration are now gone within about a year. The age of samurai revolts is over.","島田一郎等六名舊武士早晨在東京殺害大久保利通，指責他獨斷專行。木戶已在 1877 年去世，「維新三傑」在大約一年內全部離世。武士叛亂的時代到此結束。"])
