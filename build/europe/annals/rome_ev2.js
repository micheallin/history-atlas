const S=require('./rome_ev1.js');const {e,w,r,g,u}=S;
const to=(f,s)=>Object.fromEntries(s.split(' ').map(k=>['g_'+k,f]));
// ---------- Caesar to Augustus
e('gaul58','caesar',-58,'bibracte',['caes','gaul','ger'],['caesar'],['bibB','galW'],
 ['Caesar goes to Gaul','凱撒進入高盧'],
 ['Allied with Pompey and Crassus, Caesar obtains the command in Gaul. The Helvetii set out to migrate west; he defeats them near Bibracte and sends them home, then drives the German king Ariovistus back over the Rhine. Instead of leaving, he keeps his army in Gaul.','凱撒與龐培、克拉蘇結盟，取得高盧指揮權。赫爾維蒂人準備向西遷徙，他在比布拉克特附近將其擊敗並遣返，接著把日耳曼王阿里奧維斯圖斯趕回萊茵河東岸。他沒有撤軍，而是繼續留駐高盧。'],
 {r:[r('caes','caesar','rome',[44.4,8.9],'geneva',[45.8,4.8],'bibracte',[47.24,6.02],[47.8,7.3]),r('gaul',['Helvetii','赫爾維蒂人'],[46.95,7.4],'geneva',[46.3,4.8],'bibracte')],
 works:[S.w('Commentaries on the Gallic War, Book 1','《高盧戰記》第一卷','Julius Caesar','凱撒','Caesar tells his own war in the third person, always calling himself “Caesar”. Historians rely on it heavily and also treat it as propaganda: its enemy numbers are far too high.','凱撒以第三人稱敘述自己的戰爭，始終自稱「凱撒」。史家高度倚賴這部書，也把它視為宣傳品，因為書中的敵軍數字過度誇大。','dbg',['Gallia est omnis divisa in partes tres','高盧全境分為三部分（拉丁文原句：Gallia est omnis divisa in partes tres）'])]});
e('britain55','caesar',{y:-55,y2:-54},'kent',['caes','brit'],['caesar'],['briC'],
 ['Two landings in Britain','兩度登陸不列顛'],
 ['Caesar bridges the Rhine as a show of force, then crosses the Channel. The first landing barely gets off the beach. In 54 BC he returns with five legions, crosses the Thames and takes hostages and promises of tribute, then leaves for good.','凱撒在萊茵河上架橋示威，隨後渡過海峽。首次登陸幾乎只停在灘頭。西元前 54 年他率五個軍團再來，渡過泰晤士河，取得人質與納貢承諾後便撤離，沒有再回來。'],
 {r:[r('caes','caesar','portus',[51.0,1.55],'kent',[51.4,-.3],[51.8,-.35])],set:{g_belg:'caes'}});
e('carrhae53','caesar',{y:-53,m:6},'carrhae',['parth','rom'],['crassus','surena'],['carB'],
 ['Carrhae: Crassus loses an army and his life','卡萊：克拉蘇喪軍喪命'],
 ['Hungry for glory to match his partners, Crassus invades Parthia across open desert. Surena’s horse archers, kept supplied with arrows by camels, shoot the legions to pieces. About 20,000 die and 10,000 are captured, and the standards are lost. Crassus is killed at a parley.','克拉蘇渴望與兩位盟友比肩的軍功，穿越開闊沙漠進攻安息。蘇雷納的騎射手由駱駝隊補充箭矢，把軍團射得潰不成軍。約兩萬人戰死、一萬人被俘，軍旗也遭奪走。克拉蘇在談判時被殺。'],
 {r:[r('rom','crassus','antioch','zeugma','carrhae'),r('parth','surena',[36.3,41.5],'carrhae')],trad:'hist',
 alt:{trad:'lit',t:['Molten gold in his mouth','灌入口中的熔金'],d:['A later story says the Parthians poured molten gold down Crassus’s throat to mock his greed. Plutarch does not have it; he tells instead that Crassus’s head was used as a prop in a performance of Euripides at the Armenian court.','後世故事說安息人把熔金灌進克拉蘇喉中，嘲諷他的貪婪。普魯塔克沒有這樣寫，他說的是克拉蘇的首級被拿到亞美尼亞宮廷，當作演出歐里庇得斯悲劇的道具。']}});
e('alesia1','caesar',{y:-52,note:['spring and summer','春夏']},'gergovia',['gaul','caes'],['vercingetorix','caesar'],['galW','aleB'],
 ['Vercingetorix unites Gaul','維欽托利聯合高盧'],
 ['A young Arvernian noble persuades most of Gaul to rise, burning its own towns to starve the Romans. Caesar storms Avaricum, where nearly everyone inside is killed, but is beaten back from Gergovia.','一名年輕的阿維爾尼貴族說服大半高盧起事，並燒毀自家城鎮，要讓羅馬人斷糧。凱撒攻破阿瓦利肯，城中居民幾乎全遭殺害，但他在格爾戈維亞受挫。'],
 {grp:'alesia',r:[r('caes','caesar',[48.2,3.3],'avaricum','gergovia'),r('gaul','vercingetorix','gergovia',[46.8,2.6],'avaricum')]});
e('alesia2','caesar',{y:-52,m:9},'alesia',['caes','gaul'],['caesar','vercingetorix'],['aleB','galW'],
 ['Alesia: the besieger is besieged','阿萊西亞：圍城者反被包圍'],
 ['Caesar shuts Vercingetorix in on a hilltop with one ring of works and builds a second ring facing outwards against the relief army. Both Gallic armies attack at once; Caesar’s cavalry decides the day. Vercingetorix gives himself up, and is executed in Rome in 46 BC.','凱撒用一圈工事把維欽托利困在山頂，又向外修築第二圈抵擋援軍。內外兩支高盧軍同時進攻，最後由凱撒的騎兵決定勝負。維欽托利投降，西元前 46 年在羅馬被處死。'],
 {grp:'alesia',zoom:[.07,.11],units:[u('gaul',47.538,4.5,'Vercingetorix on the hill','山頂的維欽托利'),u('caes',47.551,4.49,'Inner and outer lines (north)','內外兩圈工事（北）'),u('caes',47.522,4.5,'Caesar’s command post','凱撒指揮所'),u('gaul',47.525,4.45,'Relief army','高盧援軍')],
 r:[r('gaul',null,[47.525,4.45],[47.533,4.47]),r('gaul',null,[47.538,4.5],[47.53,4.485])],set:{g_gaul:'caes'}});
e('rubicon49','caesar',[-49,1],'rubicon',['caes','pomp'],['caesar','pompey'],['rubX','civC'],
 ['Caesar crosses the Rubicon','凱撒渡過盧比孔河'],
 ['The senate orders Caesar to give up his army. Around 10–11 January he leads one legion over the small river that marks the border of Italy, which means civil war. Pompey abandons Rome and sails to Greece to gather the forces of the East.','元老院命令凱撒交出軍隊。約 1 月 10 至 11 日，他率一個軍團渡過標示義大利邊界的小河，內戰就此開始。龐培放棄羅馬，渡海到希臘集結東方兵力。'],
 {r:[r('caes','caesar','ravenna','rubicon','corfin','brund'),r('pomp','pompey','rome','capua','brund','dyrr')],
 set:{...to('caes','italy south cis narb gaul sard sicw sice'),...to('pomp','africa hisps hispe hispi mace greece illy asia pontus cilic syria crete cyren')},
 unc:['Nobody knows the exact date, or for certain which modern stream is the Rubicon.','確切日期不明，也無法肯定今日哪條小河是當年的盧比孔河。'],
 works:[S.w('The Deified Julius 32','《神聖的朱利烏斯傳》32','Suetonius','蘇埃托尼烏斯','Suetonius adds a supernatural piper who sounds the charge on the far bank. Plutarch says Caesar quoted the line in Greek, as a wish: “let the die be cast”.','蘇埃托尼烏斯還寫了一個在對岸吹響進軍號的神祕人物。普魯塔克則說凱撒是用希臘文引了一句詩，語氣是「讓骰子擲下吧」。','suJ',['The die is cast.','骰子已經擲下。'])]});
e('pharsalus48','caesar',[-48,8,9],'pharsal',['caes','pomp'],['caesar','pompey'],['phaB'],
 ['Pharsalus: Caesar beats Pompey','法薩盧斯：凱撒擊敗龐培'],
 ['Outnumbered about two to one, Caesar hides a reserve line that breaks Pompey’s cavalry and rolls up his flank. Pompey flees to Egypt and is stabbed to death as he steps ashore, on the orders of the boy king’s advisers.','凱撒兵力約只有對方一半，他埋伏一列預備隊擊潰龐培的騎兵，並席捲其側翼。龐培逃往埃及，剛要上岸就被幼王的謀臣派人刺死。'],
 {r:[r('caes','caesar','brund','dyrr',[39.6,21.6],'pharsal'),r('pomp','pompey','dyrr',[40.5,21.9],'pharsal',[39.2,26.4],[34.9,32.4],[31.1,32.5])],set:to('caes','mace greece illy asia pontus cilic syria crete cyren hisps hispe hispi'),
 works:[S.w('Pharsalia (The Civil War)','《法薩利亞》（內戰記）','Lucan','盧坎','Lucan, writing under Nero, treats the battle as the death of freedom. His sympathy is with the losers, above all Cato, who later kills himself at Utica rather than accept Caesar’s mercy.','盧坎在尼祿時代寫作，把這一戰視為自由之死。他同情敗者，尤其是加圖；加圖後來在烏提卡自盡，不願接受凱撒寬恕。','https://en.wikiquote.org/wiki/Lucanus',['Victrix causa deis placuit, sed victa Catoni.','勝者之事得眾神歡心，敗者之事得加圖之心。'])]});
e('alex48','caesar',{y:-48,y2:-47},'alex',['caes','ptol'],['caesar','cleopatra'],['aleS'],
 ['Caesar and Cleopatra','凱撒與克麗奧佩脫拉'],
 ['Caesar takes Cleopatra’s side against her brother Ptolemy XIII and is besieged in the palace quarter over the winter. A fire he sets in the harbour spreads to stores of books. Relief arrives, Ptolemy drowns, and Cleopatra rules with a younger brother.','凱撒支持克麗奧佩脫拉對抗弟弟托勒密十三世，冬季被圍困在王宮區。他在港口放的火蔓延到藏書處。援軍抵達後，托勒密十三世溺死，克麗奧佩脫拉與另一個弟弟共治。'],
 {r:[r('caes','caesar',[39.2,26.4],[36.4,28.2],'alex')],unc:['How much of the Library of Alexandria burned is disputed. It did not vanish in this one fire.','亞歷山卓圖書館究竟燒毀多少仍有爭議，它並不是在這場大火中一次消失。']});
e('ides44','caesar',[-44,3,15],'rome',['lib','caes'],['caesar','brutus','cassius','antony'],['assC','ettu'],
 ['The Ides of March','三月十五日：凱撒遇刺'],
 ['Caesar has beaten the last Pompeians in Africa and Spain and been made dictator for life. About 60 senators, led by Brutus and Cassius, stab him 23 times at a meeting in Pompey’s theatre. They hope to restore the Republic, but have no plan for what comes next.','凱撒在非洲與西班牙擊敗最後的龐培派，成為終身獨裁官。約六十名元老在布魯圖斯與卡西烏斯帶領下，趁龐培劇場的會議刺了他二十三刀。他們想恢復共和，卻沒有後續計畫。'],
 {set:to('caes','africa'),
 works:[S.w('The Deified Julius 82','《神聖的朱利烏斯傳》82','Suetonius','蘇埃托尼烏斯','Suetonius says Caesar uttered no word but a groan, though some report that he said this in Greek to Brutus.','蘇埃托尼烏斯說凱撒只呻吟一聲、沒有說話，但也記下有人說他用希臘語對布魯圖斯講了這句。','suJ',['You too, my child?','還有你嗎，我的孩子？']),
 S.w('Julius Caesar (1599)','《凱撒大帝》（1599）','William Shakespeare','莎士比亞','The Latin “Et tu, Brute?” is a stage line, not a historical record. The play’s real subject is Brutus, an honourable man who does a terrible thing for a principle.','拉丁文「Et tu, Brute?」是舞台台詞，不是歷史紀錄。這齣戲真正的主角是布魯圖斯：為了原則做出可怕之事的正直之人。','ettu','Et tu, Brute? Then fall, Caesar!')]});
e('philippi42','caesar',{y:-42,m:10,note:['3 and 23 October','10 月 3 日與 23 日']},'philippi',['caes','lib'],['antony','octavian','brutus','cassius'],['phiB'],
 ['Philippi: the Republic’s last army','腓立比：共和派最後的軍隊'],
 ['Caesar’s 18-year-old heir Octavian joins Antony and Lepidus. They kill their enemies at home, Cicero among them, and hunt the assassins in Greece. In the first battle Cassius kills himself, wrongly believing all is lost. Brutus loses the second and dies by his own hand.','凱撒十八歲的繼承人屋大維與安東尼、雷比達聯手，在國內殺害政敵，西塞羅也在其中，再到希臘追擊刺客。第一戰卡西烏斯誤以為全軍已敗而自盡；第二戰布魯圖斯落敗，也自殺身亡。'],
 {r:[r('caes',['antony','octavian'],'brund','dyrr',[40.64,22.94],'philippi'),r('lib',['brutus','cassius'],[38.42,27.14],[40.2,26.4],'philippi')],set:to('anto','mace greece asia pontus cilic syria crete cyren'),
 works:[S.w('Life of Brutus','《布魯圖斯傳》','Plutarch','普魯塔克','A ghostly figure visits Brutus at night and promises to meet him again. Shakespeare borrowed the scene and turned the figure into Caesar’s ghost.','一個幽靈在夜裡來見布魯圖斯，並約好再會。莎士比亞借用這一幕，把幽靈寫成凱撒的鬼魂。','phiB',['Thy evil spirit, Brutus: I shall see thee at Philippi.','我是你的惡靈，布魯圖斯；我們腓立比再見。'])]});
e('actium31','caesar',[-31,9,2],'actium',['caes','anto'],['octavian','agrippa','antony','cleopatra'],['actB'],
 ['Actium decides who rules Rome','亞克興海戰決定羅馬主人'],
 ['Antony rules the East with Cleopatra; Octavian presents the war as a defence of Rome against a foreign queen. Agrippa blockades them at Actium. Cleopatra’s ships break out in mid-battle, Antony follows her, and his army surrenders days later.','安東尼與克麗奧佩脫拉統治東方，屋大維把戰爭說成抵抗外國女王、保衛羅馬。阿格里帕把他們封鎖在亞克興。戰鬥中克麗奧佩脫拉的船隊突圍，安東尼隨之離去，數日後陸軍投降。'],
 {r:[r('caes',['octavian','agrippa'],'brund',[39.6,19.9],'actium'),r('anto',['antony','cleopatra'],'actium',[36.3,22.3],[33.5,26],'alex')],set:to('caes','mace greece crete asia'),
 works:[S.w('Antony and Cleopatra','《安東尼與克麗奧佩脫拉》','William Shakespeare, after Plutarch','莎士比亞，取材自普魯塔克','Both make Antony a great man undone by love. Modern historians suspect the break-out had been planned, since the ships carried sails and treasure.','兩人都把安東尼寫成因愛情而毀滅的英雄。現代史家則懷疑突圍早有計畫，因為船上帶著帆與財寶。','actB')]});
e('egypt30','caesar',[-30,8],'alex',['caes','anto'],['cleopatra','antony','octavian'],['cleD'],
 ['Antony and Cleopatra die; Egypt becomes Roman','安東尼與克麗奧佩脫拉身亡，埃及歸羅馬'],
 ['Octavian enters Alexandria on 1 August. Antony stabs himself. Cleopatra dies on 10 or 12 August, aged 39. Egypt’s grain and treasure now belong to one man.','屋大維於 8 月 1 日進入亞歷山卓，安東尼持劍自刺。克麗奧佩脫拉死於 8 月 10 日或 12 日，享年三十九歲。埃及的糧食與財富從此歸一人掌握。'],
 {r:[r('caes','octavian',[36.2,36.16],[31.5,34.5],[31.1,32.5],'alex')],set:to('caes','egypt cypr cyren cilic syria pontus'),trad:'hist',
 alt:{trad:'lit',t:['The asp','毒蛇之吻'],d:['Painters and playwrights show Cleopatra holding a snake to her breast. Plutarch reports the snake only as one version, says her arm was bitten, and adds that nobody knows the truth. Poison is the other ancient explanation.','畫家與劇作家描繪克麗奧佩脫拉讓毒蛇咬胸口。普魯塔克只把毒蛇當成其中一種說法，說被咬的是手臂，並表示真相無人知道。古代的另一種解釋是服毒。']}});
// ---------- Empire
e('augustus27','empire',[-27,1,16],'rome',['emp'],['octavian','agrippa'],['augP','canW'],
 ['Octavian becomes Augustus','屋大維成為奧古斯都'],
 ['Octavian “returns” power to the senate, and it hands him the provinces with the armies and the name Augustus. The republican offices stay, but one man decides. By 19 BC his generals finish the conquest of Spain.','屋大維「歸還」權力給元老院，元老院則授予他駐軍各省與「奧古斯都」稱號。共和官職都還在，但由一人決定一切。到西元前 19 年，他的將領完成對西班牙的征服。'],
 {zoom:[24,42],set:{...to('emp','italy south cis sicw sice sard africa tripol hisps hispe hispi canta narb gaul belg illy mace greece crete asia anat pontus cilic cypr syria egypt cyren numid')},
 unc:['Client kings (Judea, parts of Anatolia and Numidia) are coloured as Roman or with their own colour in a simplified way.','附庸王國（猶太、安納托利亞部分地區、努米底亞等）的著色經過簡化。'],
 works:[S.w('The Deified Augustus 28','《神聖的奧古斯都傳》28','Suetonius','蘇埃托尼烏斯','On his rebuilding of the city: he boasted that he had found Rome built of brick and left it in marble.','談他重建羅馬城：他自豪地說，自己接手時羅馬是磚造的，留下時已是大理石之城。','suA',['He could justly boast that he had found it built of brick and left it in marble.','他有理由自誇：接手時是一座磚城，留下時是一座大理石城。']),
 S.w('Aeneid, Book 6','《艾尼亞斯紀》第六卷','Virgil','維吉爾','In the underworld Aeneas sees the souls of future Romans, Augustus among them, and is told that Rome’s art is to rule: to spare the conquered and war down the proud.','艾尼亞斯在冥府看見未來羅馬人的靈魂，奧古斯都也在其中，並得知羅馬的技藝就是統治：寬待降者，制伏驕者。','https://embed.la.utexas.edu/txlatin/2019/11/26/vergil-aeneid-book-6-42-76-450-76-847-53','parcere subiectis et debellare superbos')]});
e('danube15','empire',{y:-15,y2:-9},'carnun',['emp'],['octavian'],['augP'],
 ['The frontier moves to the Danube','邊界推到多瑙河'],
 ['Augustus’s stepsons Drusus and Tiberius conquer the Alps, Raetia and Pannonia. Drusus reaches the Elbe before he dies in 9 BC. The Danube becomes the northern border, and Germany beyond the Rhine looks likely to follow.','奧古斯都的繼子德魯蘇斯與提比略征服阿爾卑斯山區、雷蒂亞與潘諾尼亞。德魯蘇斯一度抵達易北河，於西元前 9 年去世。多瑙河成為北界，萊茵河以東的日耳曼也似乎指日可下。'],
 {r:[r('emp',['Drusus','德魯蘇斯'],[45.4,11],[47.3,11.4],[48.4,10.9],'vetera',[52.1,11.6]),r('emp',['Tiberius','提比略'],'aquil',[46.05,14.5],'carnun')],set:to('emp','noric pann rhine moes')});
e('teuto9','empire',[9,9],'teuto',['ger','emp'],['arminius','varus','octavian'],['teuB'],
 ['Three legions die in the Teutoburg Forest','三個軍團覆沒於條頓堡森林'],
 ['Arminius, a Cheruscan prince with Roman citizenship, leads Varus’s column into wooded, marshy ground. In several days of ambush the 17th, 18th and 19th legions are wiped out. Later campaigns avenge them, but Rome never again tries to hold Germany beyond the Rhine for good.','擁有羅馬公民權的切魯西貴族阿米尼烏斯，把瓦魯斯的行軍縱隊引入林木沼澤地帶。連續數日伏擊後，第十七、十八、十九軍團全數覆沒。羅馬後來雖出兵報復，卻不再試圖長期占有萊茵河以東。'],
 {r:[r('emp','varus',[52.2,8.95],'teuto'),r('ger','arminius',[51.9,9.4],'teuto')],
 works:[S.w('The Deified Augustus 23','《神聖的奧古斯都傳》23','Suetonius','蘇埃托尼烏斯','For months Augustus let his hair and beard grow and would dash his head against a door, crying out to the dead general.','奧古斯都數月不剪髮剃鬚，不時以頭撞門，對著已死的將領呼喊。','suA',['Quintilius Varus, give me back my legions!','瓦魯斯，把我的軍團還給我！'])]});
e('jesus30','empire',{y:30,label:['c. AD 30 or 33','約西元 30 年或 33 年']},'jerusalem',['emp','jud'],['jesus'],['crucS'],
 ['Jesus of Nazareth is crucified','拿撒勒人耶穌被釘十字架'],
 ['The governor Pontius Pilate has a Galilean preacher executed in Jerusalem. The empire hardly notices. His followers say that he has risen from the dead and carry the message along Rome’s roads and sea lanes.','總督彼拉多在耶路撒冷處死一位加利利傳道者，帝國幾乎沒有注意。他的門徒宣稱他已死而復活，並沿著羅馬的道路與航線傳播信仰。'],
 {set:to('emp','judea thra'),r:[r('emp',['Paul and other missionaries (later decades)','保羅等傳教者（其後數十年）'],'jerusalem','antioch',[38,31],'ephesus','corinth','rome')],
 works:[S.w('Annals 15.44','《編年史》15.44','Tacitus','塔西佗','A hostile Roman witness, writing around 116, confirms that Christus was put to death under Tiberius by Pontius Pilate.','約 116 年寫作、對基督徒沒有好感的羅馬史家，證實基督在提比略在位時被彼拉多處死。','crucS')]});
e('britain43','empire',43,'camul',['emp','brit'],['claudius'],['briR'],
 ['Claudius invades Britain','克勞狄出兵不列顛'],
 ['Aulus Plautius lands with four legions. Claudius, who needs a triumph, comes for sixteen days with elephants and enters Camulodunum. The south becomes a province; Caratacus holds out in the west until 51.','普勞提烏斯率四個軍團登陸。需要戰功的克勞狄親臨十六天，帶著戰象進入卡姆洛杜努姆。南部成為行省，卡拉塔庫斯在西部抵抗到西元 51 年。'],
 {r:[r('emp',['Aulus Plautius','普勞提烏斯'],'portus',[51.28,1.35],'londin','camul')],set:to('emp','brits maur')});
e('boudica60','empire',{y:60,y2:61},'londin',['brit','emp'],['boudica','nero'],['bouR'],
 ['Boudica burns London','布狄卡焚毀倫敦'],
 ['When the king of the Iceni dies, Roman officials seize his lands, flog his widow Boudica and rape their daughters. While the governor is away attacking Anglesey, she destroys Camulodunum, Londinium and Verulamium. He returns and beats her much larger army.','愛西尼王去世後，羅馬官員沒收其土地，鞭打遺孀布狄卡，並強暴他們的女兒。總督遠征安格爾西時，她摧毀卡姆洛杜努姆、倫敦尼恩與維魯拉米恩。總督回師後擊敗了她人數遠多於己的軍隊。'],
 {r:[r('brit','boudica',[52.6,1.2],'camul','londin',[51.75,-.35],[52.5,-1.4]),r('emp',['Suetonius Paulinus','保利努斯'],'mona','londin',[52.5,-1.4])],
 unc:['The figures of 70,000–80,000 dead on each side come from Tacitus and Dio and cannot be checked. The site of the last battle is unknown.','雙方各死七、八萬人的數字出自塔西佗與狄奧，無法查證；最後決戰的地點也不明。'],
 works:[S.w('Roman History, Book 62','《羅馬史》第六十二卷','Cassius Dio','卡西烏斯‧狄奧','The best-known portrait of Boudica was written over a century later by a man who never saw her.','布狄卡最著名的形象描寫，出自一百多年後、從未見過她的人。','dio62',['In stature she was very tall, in appearance most terrifying, in the glance of her eye most fierce, and her voice was harsh.','她身材高大，容貌令人生畏，目光極為凶猛，聲音粗厲。'])]});
e('fire64','empire',[64,7],'rome',['emp'],['nero'],['fire'],
 ['The Great Fire of Rome','羅馬大火'],
 ['A fire that starts near the Circus Maximus burns for over a week and damages 10 of the city’s 14 districts. To stop rumours that he ordered it, Nero blames the Christians and has many killed in cruel spectacles.','大火從大競技場附近燒起，延燒一週以上，全城十四區有十區受災。為了平息他下令縱火的謠言，尼祿歸罪於基督徒，以殘酷的公開表演處死許多人。'],
 {trad:'hist',alt:{trad:'lit',t:['Nero sings while Rome burns','羅馬燃燒，尼祿高歌'],d:['Dio and Suetonius say that Nero put on a lyre-player’s costume and sang of the fall of Troy as he watched. Tacitus calls this a rumour and says Nero was at Antium when the fire broke out and came back to organise relief. The violin had not been invented.','狄奧與蘇埃托尼烏斯說尼祿換上琴師服裝，邊看火邊唱特洛伊的陷落。塔西佗說那是傳聞，火起時尼祿在安提烏姆，隨後回城安排救災。當時也還沒有小提琴。']},
 works:[S.w('Roman History, Book 62','《羅馬史》第六十二卷','Cassius Dio','卡西烏斯‧狄奧','Dio accuses Nero of setting the fire on purpose.','狄奧指控尼祿蓄意縱火。','dio62',['Nero ascended to the roof of the palace … and assuming the lyre-player’s garb, he sang the “Capture of Troy”.','尼祿登上宮殿屋頂……換上琴師裝束，唱起〈特洛伊的陷落〉。']),
 S.w('Quo Vadis (1896)','《你往何處去》（1896）','Henryk Sienkiewicz','顯克維奇','A Polish novel about a Roman officer and a Christian girl under Nero. It spread the picture of a mad poet-emperor burning his capital.','波蘭小說，描寫尼祿治下羅馬軍官與基督徒少女的愛情，使瘋狂詩人皇帝焚城的形象深入人心。','quo')]});
e('jerus70','empire',{y:70,note:['spring to September','春季至 9 月']},'jerusalem',['emp','jud'],['titus','josephus'],['jer70','jw'],
 ['Titus destroys Jerusalem','提圖斯摧毀耶路撒冷'],
 ['Judea has rebelled in 66 and driven out the Romans. Vespasian reconquers the country, then leaves to become emperor. His son Titus besieges a starving, divided city, breaks through its walls and burns the Temple, of which only the outer retaining walls remain.','猶太於西元 66 年起事並逐出羅馬人。維斯帕先重新征服各地後離去稱帝，兒子提圖斯圍攻饑荒又內鬥的城市，攻破城牆並焚毀聖殿，如今只剩外圍的擋土牆。'],
 {r:[r('emp','titus','alex',[31.1,32.5],[32.5,34.89],'jerusalem')],
 works:[S.w('The Jewish War','《猶太戰記》','Josephus','約瑟夫斯','A former rebel commander who had gone over to Rome and watched the siege. He claims that Titus wished to save the Temple, and counts 1.1 million dead, a figure historians reject as far too high.','作者原是起義軍將領，後來投降羅馬並目睹圍城。他說提圖斯想保全聖殿，並稱死者一百一十萬；史家認為這個數字過於誇大。','jer70')]});
e('vesuv79','empire',{y:79,note:['24 August or autumn','8 月 24 日或秋季']},'pompeii',['emp'],['plinyy','titus'],['ves'],
 ['Vesuvius buries Pompeii','維蘇威火山埋沒龐貝'],
 ['Pumice falls for hours, and then burning clouds of gas and ash roll over Pompeii and Herculaneum. The admiral Pliny the Elder sails in to rescue people and dies on the shore. The buried towns were rediscovered in the 18th century.','浮石落下數小時後，灼熱的氣體與火山灰席捲龐貝與赫庫蘭尼姆。艦隊司令老普林尼駕船救援，死在岸邊。這些被掩埋的城鎮直到十八世紀才重見天日。'],
 {r:[r('emp',['Pliny the Elder','老普林尼'],'misenum',[40.72,14.42],[40.7,14.48])],zoom:[.35,.55],
 unc:['The letter’s traditional date is 24 August, but finds such as a charcoal inscription suggest October.','書信傳統日期為 8 月 24 日，但木炭字跡等考古發現顯示可能是 10 月。'],
 works:[S.w('Letters 6.16','《書信集》6.16','Pliny the Younger','小普林尼','He was 17 and watched from across the bay. He later described his uncle’s death for the historian Tacitus.','他當時十七歲，在海灣對岸目擊，後來應史家塔西佗之請寫下舅父之死。','plinT',['I can best describe its shape by likening it to a pine tree.','要形容它的形狀，最好的比喻是一棵松樹。'])]});
e('graupius83','empire',{y:83,label:['AD 83 or 84','西元 83 年或 84 年']},'graupius',['emp','brit'],[],['agrT','briR'],
 ['Mons Graupius: the far north','格勞庇烏斯山：遠征極北'],
 ['The governor Agricola marches through Scotland and defeats the Caledonians. Within a few years Rome pulls back, because the legions are needed on the Danube.','總督阿格里科拉穿越蘇格蘭，擊敗喀里多尼亞人。但數年內羅馬便後撤，因為多瑙河需要兵力。'],
 {r:[r('emp',['Agricola','阿格里科拉'],[53.96,-1.08],[55.9,-3.6],[56.5,-3.4],'graupius')],set:to('emp','britw'),
 works:[S.w('Agricola 30','《阿格里科拉傳》30','Tacitus','塔西佗','Tacitus, the general’s own son-in-law, gives the enemy leader Calgacus the sharpest criticism of empire in Roman literature. The speech is his invention.','塔西佗是這位將領的女婿，卻讓敵方領袖卡爾加庫斯說出羅馬文學中對帝國最尖銳的批評。這篇演說是他的創作。','agr30',['To robbery, slaughter, plunder, they give the lying name of empire; they make a solitude and call it peace.','他們把搶奪、屠殺、劫掠謊稱為帝國；他們製造一片荒涼，卻稱之為和平。'])]});
e('dacia106','empire',{y:101,y2:106},'sarmiz',['emp','dac'],['trajan','decebalus'],['dacW'],
 ['Trajan conquers Dacia','圖拉真征服達契亞'],
 ['In two wars Trajan bridges the Danube and takes the mountain capital of King Decebalus, who kills himself to avoid capture. Dacian gold pays for Trajan’s Forum, and his Column in Rome tells the story in a spiral of carved scenes. In 106 Rome also annexes the Nabataean kingdom in Arabia.','圖拉真兩度出征，在多瑙河上架橋，攻下德凱巴魯斯王的山中都城，國王為免被俘而自盡。達契亞的黃金支付了圖拉真廣場的費用，羅馬城的圖拉真柱以螺旋浮雕記述整場戰爭。106 年羅馬也兼併阿拉伯的納巴泰王國。'],
 {r:[r('emp','trajan','carnun',[44.82,20.46],[44.62,22.67],'sarmiz')],set:to('emp','dacia')});
e('ctesi116','empire',{y:114,y2:117},'ctesi',['emp','parth'],['trajan','hadrian'],['parW'],
 ['Trajan reaches the Persian Gulf','圖拉真抵達波斯灣'],
 ['Trajan occupies Armenia and Mesopotamia and enters the Parthian capital Ctesiphon in 116. The empire is now at its largest. Revolts break out behind him, he falls ill, and dies on the way home in 117. His successor Hadrian gives up the eastern conquests.','圖拉真占領亞美尼亞與美索不達米亞，116 年進入安息首都泰西封，帝國版圖達到最大。但後方叛亂四起，他染病返國，117 年死於途中。繼任者哈德良放棄東方新征服地。'],
 {r:[r('emp','trajan','antioch',[39.8,41.5],'edessa',[36.34,43.13],'ctesi',[30.5,47.8])],set:to('emp','armen meso palm'),
 works:[S.w('Roman History, Book 68','《羅馬史》第六十八卷','Cassius Dio','卡西烏斯‧狄奧','On the shore of the Gulf Trajan watches a ship leave for India and says that he would have gone there too, if he were still young.','圖拉真在海灣邊看著一艘船駛往印度，說自己若還年輕，也一定會去。','parW')]});
e('wall122','empire',{y:117,y2:122},'wall',['emp'],['hadrian'],['hadW'],
 ['Hadrian stops the expansion','哈德良停止擴張'],
 ['Hadrian returns Mesopotamia and Armenia to local rulers and travels round his provinces. In 122 work begins on a wall about 117 km long across northern Britain. The empire turns from conquest to defence.','哈德良把美索不達米亞與亞美尼亞交還當地統治者，並巡視各省。122 年開始在不列顛北部修築約一百一十七公里的長城。帝國由征服轉為防守。'],
 {r:[r('emp','hadrian','rome',[45.8,4.8],'vetera','londin','wall')],set:{g_armen:'local',g_meso:'parth'}});
// ---------- Late empire
e('marcus166','late',{y:166,y2:180},'carnun',['emp','ger'],['marcus'],['marW','med'],
 ['Plague and war under Marcus Aurelius','馬可‧奧里略時代的瘟疫與戰爭'],
 ['Soldiers returning from the East bring an epidemic. Germanic tribes cross the Danube and reach Aquileia in northern Italy. The philosopher-emperor spends most of his last ten years in camp on the frontier and dies there in 180.','東征歸來的士兵帶回瘟疫。日耳曼諸部渡過多瑙河，一度打到義大利北部的阿奎萊亞。這位哲學家皇帝晚年十餘年大多在邊境軍營度過，180 年逝於當地。'],
 {r:[r('ger',['Marcomanni and Quadi','馬科曼尼人與夸迪人'],[48.9,16.8],'carnun',[46.4,15.9],'aquil'),r('emp','marcus','rome','aquil','carnun',[48.2,18.3])],
 works:[S.w('Meditations','《沉思錄》','Marcus Aurelius','馬可‧奧里略','Private notes in Greek, never meant for readers. A note says one book was written “in the country of the Quadi” and another at Carnuntum, in the middle of this war.','以希臘文寫給自己的私人筆記，本來沒有打算公開。其中注明一卷寫於「夸迪人之地」，另一卷寫於卡農圖姆，正是這場戰爭期間。','med')]});
e('caracalla212','late',212,'rome',['emp'],[],['conA'],
 ['Everyone free becomes a Roman','自由人都成為羅馬公民'],
 ['The emperor Caracalla grants citizenship to nearly all free people of the empire. What the Italians had to fight for in 91 BC now covers everyone from Britain to Syria.','皇帝卡拉卡拉把公民權授予帝國境內幾乎所有自由人。西元前 91 年義大利人必須起兵爭取的東西，如今從不列顛到敘利亞人人都有。'],
 {zoom:[24,42],works:[S.w('Roman History, Book 78','《羅馬史》第七十八卷','Cassius Dio','卡西烏斯‧狄奧','Dio, a senator at the time, says the real motive was money: citizens paid taxes that others did not.','當時身為元老的狄奧說，真正的動機是錢：公民要繳外人不必繳的稅。','conA')]});
e('crisis260','late',{y:260,note:['spring','春季']},'edessa',['sas','emp','gemp'],['valerian','shapur'],['edeB','cri3'],
 ['An emperor is captured alive','皇帝被生擒'],
 ['Between 235 and 285 more than twenty emperors rise and fall. In 260 Shapur I of Persia captures Valerian near Edessa, the first Roman emperor taken prisoner. Gaul, Britain and Spain break away under Postumus, and Palmyra takes charge of the East.','235 至 285 年間，二十多位皇帝起落。260 年波斯的沙普爾一世在埃德薩附近俘虜瓦勒良，這是首位被生擒的羅馬皇帝。高盧、不列顛與西班牙隨波斯圖穆斯脫離，帕米拉則掌管東方。'],
 {r:[r('emp','valerian','antioch','zeugma','edessa'),r('sas','shapur','ctesi',[36.3,41.5],'edessa')],set:{...to('gemp','gaul belg brits britw hispi hispe hisps canta rhine'),...to('sas','meso armen'),...to('palm','palm syria cilic judea')},
 works:[S.w('Deaths of the Persecutors','《迫害者之死》','Lactantius','拉克坦提烏斯','This Christian author claims Shapur used Valerian as a footstool for mounting his horse. The story is hostile and unproven; Persian reliefs show Valerian standing or kneeling before the king.','這位基督徒作者說沙普爾把瓦勒良當成上馬的墊腳凳。故事帶有敵意且無從證實；波斯浮雕上的羅馬皇帝則是站立或跪在王前。','edeB')]});
e('aurelian274','late',{y:271,y2:274},'palmyra',['emp','palm','gemp'],['aurelian','zenobia'],['aurP','cri3'],
 ['Aurelian puts the empire back together','奧勒良重新統一帝國'],
 ['Queen Zenobia of Palmyra has added Egypt and much of Anatolia to her realm. Aurelian builds new walls for Rome, gives up Dacia, defeats Zenobia at Emesa and captures her, then beats the Gallic emperor Tetricus at Châlons.','帕米拉女王芝諾比亞已取得埃及與安納托利亞大部。奧勒良為羅馬城修築新城牆，放棄達契亞，在埃美薩擊敗並擒獲芝諾比亞，接著在沙隆擊敗高盧皇帝泰特里庫斯。'],
 {r:[r('emp','aurelian','rome',[44.82,20.46],[41.01,28.95],[38,34.5],'antioch',[34.73,36.71],'palmyra'),r('emp',['Aurelian, 274','奧勒良（274 年）'],'rome',[45.8,4.8],'chalons')],set:{...to('emp','gaul belg brits britw hispi hispe hisps canta rhine palm syria cilic judea'),g_dacia:'goth'}});
e('tetrarchy293','late',293,'nicom',['emp'],['diocletian'],['tet'],
 ['Four emperors share the work','四帝共治'],
 ['Diocletian ends half a century of chaos by dividing the task among two senior and two junior emperors, based near the frontiers at cities such as Trier, Milan and Nicomedia. Rome itself is no longer where power sits. From 303 he launches the harshest persecution of Christians.','戴克里先把統治工作分給兩位正帝與兩位副帝，結束半世紀的混亂。他們駐在靠近邊境的特里爾、米蘭、尼科美底亞等城，羅馬城不再是權力中心。303 年起他發動最嚴厲的基督徒迫害。'],
 {zoom:[24,42],set:to('emp','meso')});
e('milvian312','late',[312,10,28],'milvian',['emp'],['constantine'],['milB'],
 ['Constantine wins at the Milvian Bridge','君士坦丁在米爾維安大橋獲勝'],
 ['Constantine marches from Gaul on his rival Maxentius, who drowns in the Tiber. In 313 Constantine and Licinius agree to let Christians, and everyone else, worship freely. Within a lifetime Christianity goes from persecuted sect to favoured religion.','君士坦丁從高盧進軍，對手馬克森提烏斯溺死於台伯河。313 年他與李錫尼同意讓基督徒與所有人自由信仰。短短一代人之間，基督教從受迫害的教派變成受扶持的宗教。'],
 {r:[r('emp','constantine','trier',[45.1,7],'milan',[45.44,11],[43.1,12.4],'milvian')],trad:'hist',
 alt:{trad:'lit',t:['The sign in the sky','天上的記號'],d:['Lactantius, writing within a few years, tells of a dream the night before the battle, telling Constantine to mark the shields with a heavenly sign. Eusebius, decades later, adds a cross of light above the sun with the words “By this, conquer”, and says Constantine swore to him that it was true.','拉克坦提烏斯在數年內寫下：戰前一夜君士坦丁夢見指示，要在盾牌畫上天國的記號。數十年後優西比烏斯加上太陽上方的光之十字與「憑此得勝」的字樣，並說君士坦丁曾向他發誓真有其事。']}});
e('const330','late',[330,5,11],'const',['emp'],['constantine'],['conS'],
 ['Constantinople, the new Rome','新羅馬君士坦丁堡'],
 ['Sole ruler since 324, Constantine dedicates a new capital on the site of old Byzantium, between Europe and Asia. It will outlive the western empire by almost a thousand years.','324 年起獨掌大權的君士坦丁，在歐亞交界的舊拜占庭城址啟用新都。它將比西部帝國多存在將近一千年。'],{zoom:[24,42]});
e('adrian378','late',[378,8,9],'adrian',['goth','east'],['valens'],['adrB'],
 ['Adrianople: the Goths destroy an army','阿德里安堡：哥德人殲滅羅馬軍'],
 ['Goths fleeing the Huns are let across the Danube in 376, then starved and cheated by Roman officials until they revolt. Valens attacks without waiting for western help, on a burning August afternoon. He and up to two thirds of his army die.','哥德人為躲避匈人，376 年獲准渡過多瑙河，卻遭羅馬官員剋扣糧食與欺壓而起事。瓦倫斯不等西部援軍，在 8 月酷熱的午後進攻，他與多達三分之二的部隊戰死。'],
 {r:[r('goth',['Fritigern’s Goths','弗里提根的哥德人'],[44.1,27.3],[42.5,26.5],'adrian'),r('east','valens','const','adrian')],set:{...to('east','thra moes asia anat pontus cilic cypr syria judea egypt cyren palm mace greece crete'),...to('west','italy south cis sicw sice sard africa tripol numid maur hisps hispe hispi canta narb gaul belg brits britw noric pann illy rhine'),g_meso:'sas'},
 works:[S.w('Res Gestae, Book 31','《史記》第三十一卷','Ammianus Marcellinus','阿米阿努斯‧馬爾切利努斯','A former officer ends his history with this defeat. He gives two versions of the emperor’s death: killed by an arrow, or burned in a farmhouse by Goths who did not know who was inside.','這位退役軍官以此敗仗結束全書。他記下皇帝之死的兩種說法：中箭而亡，或在農舍中被不知情的哥德人燒死。','amm31',['The annals record no such massacre of a battle except the one at Cannae.','史書所載的戰役中，除了坎尼，再沒有這樣的大屠殺。'])]});
e('theod395','late',{y:380,y2:395},'milan',['east','west'],['theodosius'],['theP'],
 ['A Christian empire, then two empires','基督教帝國，然後是兩個帝國'],
 ['Theodosius settles the Goths as allies, makes Nicene Christianity the official faith in 380 and is the last man to rule both halves. At his death in January 395 his sons Arcadius and Honorius take East and West.','狄奧多西安置哥德人為同盟，380 年把尼西亞派基督教定為正統，也是最後一位兼治東西兩部的皇帝。395 年 1 月他去世後，兩個兒子阿卡狄烏斯與霍諾留分掌東西。'],{zoom:[24,42]});
e('sack410','late',[410,8,24],'rome',['goth','west'],['alaric'],['sac410'],
 ['The Visigoths sack Rome','西哥德人洗劫羅馬'],
 ['On the last night of 406, by tradition, Vandals, Alans and Suebi cross the Rhine, and troops are leaving Britain. Alaric’s Goths, denied land and pay, enter Rome on 24 August 410 and plunder it for three days. The city had not fallen to a foreign enemy for almost 800 years.','傳統說法是 406 年最後一夜，汪達爾人、阿蘭人與蘇維匯人渡過萊茵河；駐軍也陸續撤離不列顛。阿拉里克的哥德人求地求餉不成，於 410 年 8 月 24 日進入羅馬，劫掠三天。這座城近八百年未曾落入外敵之手。'],
 {r:[r('goth','alaric',[41.7,26.5],'athens',[41.3,19.5],'aquil','ravenna','rome',[39.3,16.25])],set:{...to('local','brits britw'),...to('vand','hisps hispi canta')},
 works:[S.w('Letters','《書信》','Jerome','耶柔米','Writing from Bethlehem, he mourns for friends in Rome.','他在伯利恆寫信，哀悼羅馬的友人。','sac410',['The city which had taken the whole world was itself taken.','曾經征服全世界的城市，如今自己被征服了。']),
 S.w('The City of God','《上帝之城》','Augustine of Hippo','奧古斯丁','Begun soon afterwards to answer those who blamed Christianity for the disaster. Earthly cities rise and fall, he argues; only the city of God lasts.','事後不久動筆，回應把災禍歸咎於基督教的人。他主張地上的城有興有衰，只有上帝之城永存。','sac410')]});
e('vandals439','late',{y:429,y2:439},'carthage',['vand','west'],['genseric'],['sac455'],
 ['The Vandals take Carthage','汪達爾人奪取迦太基'],
 ['Genseric ships his people from Spain to Africa and in 439 seizes Carthage, with the grain and taxes that feed Italy. A kingdom at Carthage once again has a fleet that threatens Rome.','蓋薩里克率族人從西班牙渡海到非洲，439 年奪取迦太基，也奪走供養義大利的糧食與稅收。迦太基再度成為擁有艦隊、威脅羅馬的王國。'],
 {r:[r('vand','genseric',[36.01,-5.6],[35.8,-5.8],[35.7,-.6],'cirta','carthage')],set:{...to('vand','africa numid tripol'),...to('goth','hisps hispi hispe canta'),...to('local','maur')}});
e('catal451','late',[451,6],'catal',['west','goth','hun'],['aetius','attila'],['catB'],
 ['Attila is stopped in Gaul','阿提拉在高盧受阻'],
 ['Attila crosses the Rhine and besieges Orléans. Aetius builds a coalition of Romans, Visigoths, Franks and Alans and fights him in Champagne. The Visigothic king Theodoric is killed, but Attila withdraws. He raids Italy the next year and dies in 453.','阿提拉渡過萊茵河，圍攻奧爾良。埃提烏斯聯合羅馬人、西哥德人、法蘭克人與阿蘭人，在香檳地區迎戰。西哥德王狄奧多里克戰死，但阿提拉撤退；翌年他劫掠義大利，453 年去世。'],
 {r:[r('hun','attila',[47,19.5],[48.8,12],[50,8.2],[49.12,6.18],'orleans','catal'),r('west','aetius','milan',[45.2,5.7],'orleans','catal'),r('goth',['Theodoric I','狄奧多里克一世'],[43.6,1.44],'orleans','catal')],set:{g_pann:'hun',g_dacia:'hun',g_gaul:'goth',g_belg:'frank',g_rhine:'frank'},
 unc:['The battlefield, somewhere between Troyes and Châlons, has not been found. The regions in Gaul are heavily simplified: Romans, Goths, Franks and Burgundians shared the land.','戰場在特魯瓦與沙隆之間，至今未能確認。高盧各區經過大幅簡化，當時羅馬人、哥德人、法蘭克人與勃艮第人交錯共處。'],
 works:[S.w('Getica','《哥德史》','Jordanes','約達尼斯','Written a century later from a Gothic point of view, with numbers no one believes.','一個世紀後從哥德人立場寫成，其中的數字沒有人相信。','jorT',['A brook flowing between low banks through the plain was greatly increased by blood from the wounds of the slain.','平原上一條低岸小溪，因死傷者的血而暴漲。'])]});
e('sack455','late',{y:455,m:6},'rome',['vand','west'],['genseric'],['sac455'],
 ['The Vandals sack Rome','汪達爾人洗劫羅馬'],
 ['Genseric sails up the Tiber and strips the city for two weeks. Pope Leo is said to have persuaded him to spare lives and buildings. The word “vandalism” was coined only in the French Revolution.','蓋薩里克沿台伯河而上，洗劫羅馬兩週。據說教宗良一世說服他不殺人、不毀屋。「汪達爾主義」一詞到法國大革命時才出現。'],
 {r:[r('vand','genseric','carthage',[39,10.8],[41.7,12.2],'rome')],set:to('vand','sard')});
e('fall476','late',[476,9,4],'ravenna',['odo','west'],['odoacer','romulus'],['romP','odoP'],
 ['The last emperor in the West','西部最後一位皇帝'],
 ['The soldier Odoacer deposes the boy Romulus Augustulus, gives him a pension and sends the imperial insignia to Constantinople. Few people at the time think an age has ended. In the East, emperors rule for another thousand years.','軍人奧多亞塞廢黜少年皇帝羅慕路斯‧奧古斯都，給他一筆年金，並把皇帝標誌送往君士坦丁堡。當時很少有人覺得一個時代已經結束。東部的皇帝還將統治近千年。'],
 {r:[r('odo','odoacer',[45.18,9.15],'ravenna')],set:{...to('odo','italy south cis'),...to('vand','sicw sice'),g_narb:'goth',g_noric:'local',g_illy:'local',g_pann:'ger',g_dacia:'ger'},
 unc:['Julius Nepos, whom the East still recognised, lived in Dalmatia until 480, so some historians date the end to that year.','東部仍承認的尤利烏斯‧尼波斯在達爾馬提亞活到 480 年，因此有些史家以那一年為終點。'],
 works:[S.w('The Decline and Fall of the Roman Empire (1776–1789)','《羅馬帝國衰亡史》（1776–1789）','Edward Gibbon','吉朋','Gibbon thinks that the surprise is not that Rome fell but that it lasted so long.','吉朋認為，該驚訝的不是羅馬為何滅亡，而是它竟能維持這麼久。','gibT',['The decline of Rome was the natural and inevitable effect of immoderate greatness.','羅馬的衰落，是過度龐大所帶來的自然而不可避免的結果。'])]});
module.exports=S;
