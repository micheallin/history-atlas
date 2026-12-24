const {E,w,e,r,G}=require('./ev1.js');
e('ascalon53','saladin',{y:1153,m:8,d:22},'ascalon',['jer','fat'],['baldwin3'],['asc53'],
 ['Baldwin III takes Ascalon','鮑德溫三世攻下阿斯卡隆'],
 ['After a seven-month siege the last Egyptian base in Palestine falls. The defenders burn a siege tower, but the wind blows the fire back and cracks their own wall. Templars who rush into the gap are killed. The city surrenders days later, and the coast is now wholly Frankish.','圍城七個月後，埃及在巴勒斯坦的最後據點陷落。守軍放火燒攻城塔，風卻把火吹回，燒裂自家城牆；搶先衝進缺口的聖殿騎士全數被殺。數日後城市投降，整段海岸都歸法蘭克人所有。'],
 {r:[r('jer','baldwin3','jerusalem','ascalon')],set:{r_ascalon:'jer'}});
e('dam54','saladin',{y:1154,m:4},'damascus',['zen','sel'],['nur'],['nurS'],
 ['Nur al-Din enters Damascus','努爾丁進入大馬士革'],
 ['The people of Damascus, tired of a ruler who pays tribute to the Franks, open the gates to Nur al-Din. Aleppo and Damascus are united, and the crusader states now have one strong neighbour along their whole eastern border.','大馬士革居民厭倦了向法蘭克人納貢的統治者，為努爾丁打開城門。阿勒坡與大馬士革合而為一，十字軍國家的整條東部邊界從此面對同一個強鄰。'],
 {r:[r('zen','nur','aleppo',[35.13,36.75],[34.73,36.72],'damascus')],set:{r_damascus:'zen'}});
e('egypt63','saladin',{y:1163,y2:1169},'cairo',['jer','zen','fat'],['amalric','shirkuh','saladin','nur'],['egyptS','salS'],
 ['The race for Egypt','爭奪埃及'],
 ['Rival viziers in Cairo call in outside help. King Amalric invades Egypt repeatedly, while Nur al-Din sends his Kurdish general Shirkuh, who takes along his nephew Saladin. After Amalric’s last attack in 1168 the Egyptians turn to Shirkuh. He becomes vizier in 1169, dies within weeks, and Saladin succeeds him.','開羅的宰相互鬥，各自引進外援。國王阿馬爾里克多次入侵埃及，努爾丁則派庫德族將領謝爾庫赫出征，姪子薩拉丁隨行。1168 年阿馬爾里克最後一次進攻後，埃及轉而倒向謝爾庫赫。他在 1169 年出任宰相，數週後去世，由薩拉丁繼任。'],
 {r:[r('jer','amalric','jerusalem','ascalon',[31.1,33.2],[30.95,32.4],'bilbeis','cairo'),r('zen',['shirkuh','saladin'],'damascus',[31,36.2],'aqaba',[29.9,33],'cairo')]});
e('cairo71','saladin',{y:1171,m:9},'cairo',['ayy','fat'],['saladin','nur'],['salS'],
 ['Saladin ends the Fatimid caliphate','薩拉丁終結法蒂瑪哈里發國'],
 ['At Nur al-Din’s urging, Saladin has Friday prayers in Cairo said for the Sunni caliph in Baghdad. The last Fatimid caliph dies days later. Saladin is now master of Egypt, in name Nur al-Din’s deputy, in practice his rival.','在努爾丁催促下，薩拉丁讓開羅的主麻日禱告改為巴格達遜尼派哈里發祈福，末代法蒂瑪哈里發數日後去世。薩拉丁成為埃及之主，名義上是努爾丁的部屬，實際上已是對手。'],
 {set:{r_egypt:'ayy',r_delta:'ayy'}});
e('dam74','saladin',{y:1174},'damascus',['ayy','zen'],['saladin','nur','baldwin4'],['salS','bald4S'],
 ['Saladin takes Damascus; a leper becomes king','薩拉丁取得大馬士革，痲瘋少年登基'],
 ['Nur al-Din dies in May 1174 and King Amalric in July. Saladin rides from Egypt and enters Damascus without a fight. In Jerusalem the crown goes to thirteen-year-old Baldwin IV, whose tutor, William of Tyre, had noticed the first signs of leprosy.','1174 年 5 月努爾丁去世，7 月國王阿馬爾里克也去世。薩拉丁從埃及騎行而來，兵不血刃進入大馬士革。耶路撒冷由十三歲的鮑德溫四世繼位，他的老師泰爾的威廉早已察覺痲瘋病的初期徵兆。'],
 {r:[r('ayy','saladin','cairo',[29.9,33],'aqaba',[31,36.2],'damascus')],set:{r_damascus:'ayy'},
 works:[w('Historia (Deeds done beyond the Sea)','《海外史》','William of Tyre','泰爾的威廉','He tells how the boys pinched each other’s arms in play and only Baldwin never cried out. He first took it for toughness, then realised the boy could feel nothing in his right arm.','他寫道，男孩們玩耍時互相掐手臂，只有鮑德溫從不喊痛。他起初以為是能忍，後來才發現這孩子的右臂毫無知覺。','bald4S')]});
e('montg77','saladin',{y:1177,m:11,d:25},'montgisard',['jer','ayy'],['baldwin4','raynald','saladin'],['montgS','bald4S'],
 ['The Leper King beats Saladin at Montgisard','痲瘋王在蒙吉薩擊敗薩拉丁'],
 ['Saladin marches up from Egypt while most of the kingdom’s army is away in the north. Thinking the sixteen-year-old king is shut up in Ascalon, he lets his men spread out to plunder. Baldwin breaks out with Raynald and the Templars and routs him. Saladin reaches Cairo with a fraction of his army.','薩拉丁趁王國主力遠在北方，從埃及北上。他以為十六歲的國王已被困在阿斯卡隆，便放任士兵四散劫掠。鮑德溫與雷納德及聖殿騎士突圍而出，將他擊潰，薩拉丁只帶少數殘部逃回開羅。'],
 {r:[r('ayy','saladin','cairo',[31.1,33.2],'ascalon',[31.75,34.75],'montgisard'),r('jer',['baldwin4','raynald'],'jerusalem','ascalon',[31.95,34.75],'montgisard')]});
e('jacob79','saladin',{y:1179,m:8},'jacob',['ayy','orders'],['saladin','baldwin4'],['jacobS'],
 ['Saladin destroys the castle at Jacob’s Ford','薩拉丁摧毀雅各渡口的城堡'],
 ['Baldwin is building a Templar castle at a Jordan crossing only a day’s march from Damascus. Saladin offers large sums to stop the work and is refused. He then undermines the unfinished wall and storms the place before the king’s army can arrive.','鮑德溫在距大馬士革僅一日路程的約旦河渡口，為聖殿騎士團興建城堡。薩拉丁出重金要求停工，遭到拒絕，於是挖地道炸開未完工的城牆，搶在國王援軍到達前攻陷。'],
 {r:[r('ayy','saladin','damascus',[33.15,35.85],'jacob'),r('jer','baldwin4','jerusalem',[32.3,35.3],'tiberias')]});
e('kerak83','saladin',{y:1183},'kerak',['ayy','jer'],['raynald','saladin','baldwin4'],['raynS','kerakS'],
 ['Raynald’s Red Sea raid and the wedding at Kerak','雷納德劫掠紅海，卡拉克婚禮遇圍'],
 ['Early in the year Raynald launches ships on the Red Sea that rob pilgrims and threaten the holy cities of Islam. In June Saladin gains Aleppo and rules on every side of the kingdom. In the autumn he besieges Kerak during a royal wedding. Baldwin IV, now too ill to ride, is carried there in a litter, and Saladin withdraws.','年初雷納德在紅海放船劫掠朝聖者，威脅伊斯蘭聖城。6 月薩拉丁取得阿勒坡，對王國形成包圍。秋天他趁卡拉克舉行王室婚禮時圍城；鮑德溫四世已病到無法騎馬，仍坐擔架前來救援，薩拉丁於是撤軍。'],
 {r:[r('jer','raynald','kerak','montreal','aqaba',[28.6,34.6]),r('ayy','saladin','damascus',[32,36],'kerak'),r('jer','baldwin4','jerusalem',[31.75,35.7],'kerak')],set:{r_aleppo:'ayy',r_edessa:'ayy'},
 works:[w('Chronicle of Ernoul','《埃努爾編年史》','Ernoul, squire of Balian of Ibelin','埃努爾（伊貝林的貝里安之侍從）','The bridegroom’s mother sends Saladin dishes from the feast. He asks which tower the young couple are sleeping in and orders his engines not to fire at it.','新郎的母親從婚宴中送菜給薩拉丁。他問明新婚夫婦睡在哪座塔樓，便下令投石機不得攻擊那裡。','kerakS')]});
// Hattin
e('hattin1','saladin',{y:1187,m:7,d:3},'sephoria',['ayy','jer'],['guy','raymond3','raynald','saladin'],['hattinS','raynS'],
 ['The bait: Guy marches from water into the desert','誘敵：居伊離開水源向東進軍'],
 ['Raynald has robbed another caravan during a truce, and Saladin invades. He attacks Tiberias, where Count Raymond’s wife is trapped, to draw the army out. Raymond himself advises staying at the springs of Sephoria. King Guy first agrees and then changes his mind overnight. The army marches all day in the July heat without water.','雷納德在停戰期間又搶了一支商隊，薩拉丁於是出兵。他攻擊太巴列，把雷蒙伯爵的妻子困在城中，以引誘敵軍。雷蒙本人反而主張留守塞佛里亞水源。國王居伊起初同意，當晚又改變主意，全軍在 7 月酷暑中無水行軍一整天。'],
 {grp:'hattin',zoom:[.3,.42],units:[{f:'jer',ll:[32.765,35.38],n:['Guy’s army, evening','居伊大軍（傍晚）']},{f:'ayy',ll:[32.735,35.45],n:['Saladin’s camp','薩拉丁大營']}],r:[r('jer',['guy','raynald'],'sephoria',[32.77,35.33],[32.785,35.42]),r('ayy','saladin',[32.71,35.6],[32.735,35.45],'tiberias')]});
e('hattin2','saladin',{y:1187,m:7,d:4},'hattin',['ayy','jer'],['saladin','guy','raymond3','raynald','balian'],['hattinS'],
 ['The Horns of Hattin','哈丁角決戰'],
 ['Saladin’s men light the dry grass so that smoke blows over the thirsty army. Raymond breaks through and escapes, and so does Balian. The rest are driven up the twin hill. The True Cross is lost and King Guy is taken. Saladin spares Guy, kills Raynald himself and has the captured Templars and Hospitallers beheaded.','薩拉丁軍點燃乾草，讓濃煙吹向乾渴的敵軍。雷蒙突圍而去，貝里安也脫身，其餘的人被逼上雙峰山丘。真十字架丟失，國王居伊被俘。薩拉丁饒過居伊，親手殺死雷納德，並下令把被俘的聖殿與醫院騎士斬首。'],
 {grp:'hattin',zoom:[.12,.17],units:[{f:'jer',ll:[32.8,35.455],n:['Guy’s last stand','居伊最後據守'],x:1},{f:'tri',ll:[32.83,35.49],n:['Raymond breaks out','雷蒙突圍']},{f:'ayy',ll:[32.775,35.475],n:['Saladin','薩拉丁']},{f:'ayy',ll:[32.785,35.425],n:['Saladin’s rear troops','薩拉丁後隊']}],r:[r('tri','raymond3',[32.795,35.44],[32.83,35.49]),r('jer','guy',[32.785,35.42],'hattin')],
 set:{r_acre:'ayy'},
 works:[w('The Complete History','《全史》','Ibn al-Athir, quoting Saladin’s son al-Afdal','伊本‧艾西爾，引薩拉丁之子阿夫達爾的話','Al-Afdal, seventeen and at his first battle, twice shouts that they have won. His father tells him to be quiet: they have not won until Guy’s tent falls. Then the tent falls, and Saladin dismounts and weeps for joy.','十七歲的阿夫達爾兩度大喊「我們贏了！」父親要他安靜：居伊的帳篷沒倒，就不算贏。話才說完，帳篷就倒了，薩拉丁下馬叩謝真主，喜極而泣。','hattinS','Be quiet! We have not beaten them until that tent falls.')]});
e('jer1187','saladin',{y:1187,m:10,d:2},'jerusalem',['ayy','jer'],['saladin','balian'],['jer87'],
 ['Jerusalem surrenders to Saladin','耶路撒冷向薩拉丁投降'],
 ['Acre, Jaffa and Ascalon fall within weeks. Jerusalem has fewer than fourteen knights, so Balian of Ibelin knights squires and townsmen. When the wall is breached he threatens to destroy the holy places, and Saladin agrees to a ransom. Thousands go free, but many who cannot pay are enslaved. There is no massacre as in 1099.','阿卡、雅法、阿斯卡隆數週內相繼失守。耶路撒冷剩不到十四名騎士，伊貝林的貝里安只好把侍從與市民冊封為騎士。城牆被攻破後，他揚言摧毀聖地，薩拉丁才同意以贖金換取人身自由。數千人獲釋，付不起的許多人則淪為奴隸，但沒有重演 1099 年的屠殺。'],
 {trad:'hist',r:[r('ayy','saladin','hattin','acre','jaffa','ascalon','jerusalem')],set:{r_jerusalem:'ayy',r_ascalon:'ayy',r_oultre:'ayy'},
 alt:{trad:'lit',t:['Balian the blacksmith','鐵匠貝里安'],d:['Ridley Scott’s film Kingdom of Heaven (2005) makes Balian a grieving French blacksmith who falls in love with Queen Sibylla. The real Balian was born into a leading family of the kingdom and was married to the dowager queen Maria Komnene.','雷利‧史考特的電影《王者天下》（2005）把貝里安寫成喪妻的法國鐵匠，並與西碧拉王后相戀。真正的貝里安出身王國望族，妻子是前王太后瑪麗亞‧科穆寧娜。']},
 works:[w('Kingdom of Heaven','《王者天下》','Ridley Scott, film (2005)','雷利‧史考特，電影（2005）','The siege and the bargain with Saladin follow history in outline. The hero’s origins and the love story are invented.','圍城與談判大致依循史實，主角身世與愛情則是虛構。','koh')],
 unc:['Kerak and Montreal in Transjordan held out until 1188 and 1189. The map changes them here for simplicity.','外約旦的卡拉克與蒙特利爾堡分別撐到 1188 與 1189 年，地圖為求簡化在此一併變色。']});
e('tyre1187','saladin',{y:1187,y2:1188,m:11,note:['to 1 January','至翌年 1 月 1 日']},'tyre',['jer','ayy'],['conradm','saladin'],['tyre87'],
 ['Conrad of Montferrat saves Tyre','蒙費拉的康拉德保住泰爾'],
 ['Tyre is about to give in when the Italian nobleman Conrad sails into harbour and takes command. He cuts a deep ditch across the causeway, and his ships defeat Saladin’s galleys. Saladin gives up on New Year’s Day. The one port that holds becomes the bridgehead for the next crusade.','泰爾正要投降時，義大利貴族康拉德乘船入港，接手指揮。他在連接陸地的堤道上挖出深溝，艦隊又擊敗薩拉丁的槳帆船。薩拉丁在元旦放棄圍城。這座唯一守住的港口，成為下一次東征的橋頭堡。'],
 {r:[r('jer','conradm','const',[40.1,26],[36.2,27],[34.3,31.5],'tyre'),r('ayy','saladin','jerusalem','acre','tyre')]});
// ---------- Third Crusade
e('acre89e','third',{y:1189,y2:1191,m:8,d:28},'acre',['jer','ayy'],['guy','saladin','conradm'],['acre89','third'],
 ['Guy besieges Acre and is besieged himself','居伊圍攻阿卡，反遭包圍'],
 ['Saladin has released Guy, but Conrad will not let him into Tyre. With a small army Guy marches to Acre and digs in outside the walls. Saladin surrounds the besiegers in turn. For nearly two years both sides are fed by sea, and hunger and disease kill thousands.','薩拉丁釋放居伊，康拉德卻不讓他進入泰爾。居伊率少量兵力前往阿卡，在城外掘壕固守，薩拉丁又從外圍包圍攻城者。近兩年間，雙方都靠海上補給，飢餓與疾病奪走數千人性命。'],
 {grp:'acre91a',r:[r('jer','guy','tyre','acre'),r('ayy','saladin','damascus','tiberias','acre')]});
e('barb90','third',{y:1190,m:6,d:10},'saleph',['hre','rum'],['barbarossa'],['third'],
 ['Frederick Barbarossa drowns','紅鬍子腓特烈溺斃'],
 ['The emperor, in his sixties, leads the largest army of the crusade overland from Regensburg and storms Iconium. Then, crossing the river Saleph in Cilicia, he drowns. Many of his men go home. His son brings about 5,000 to Antioch.','年過六旬的皇帝率領此次東征最龐大的軍隊，從雷根斯堡走陸路，攻下以哥念，卻在奇里乞亞渡過薩列夫河時溺斃。許多人就此返鄉，兒子只帶約五千人抵達安條克。'],
 {r:[r('hre','barbarossa','regensburg','vienna',[47.5,18.7],'belgrade','nis',[42.15,24.75],[41.68,26.56],[40.41,26.67],[38.35,28.5],'philom','iconium',[37.18,33.22],'saleph'),r('hre',['Frederick of Swabia','施瓦本的腓特烈'],'saleph','tarsus','antioch')]});
e('cyprus91','third',{y:1191,m:5},'limassol',['eng','byz'],['richard','philip2'],['third','cypS'],
 ['Richard sails east and conquers Cyprus','理查東航，順道征服賽普勒斯'],
 ['Richard and Philip leave Vézelay together in July 1190 and winter in Sicily. In spring a storm drives some of Richard’s ships onto Cyprus, where the self-styled emperor Isaac Komnenos seizes the survivors. Richard takes the whole island in a few weeks and marries Berengaria in Limassol.','理查與腓力於 1190 年 7 月一同離開韋茲萊，在西西里過冬。春天的風暴把理查的幾艘船吹到賽普勒斯，自立為帝的伊薩克‧科穆寧扣押倖存者。理查數週內攻占全島，並在利馬索與貝倫加麗亞成婚。'],
 {r:[r('eng','richard','vezelay',[45.76,4.84],'marseille',[43.6,8.6],[41.6,12],[39.4,14.8],'messina',[36.9,16],[35.7,20.8],[34.5,24.5],[35.7,28.3],'limassol','acre'),r('fr','philip2','vezelay',[45.76,4.84],'genoa',[42.2,10],[39.6,14.4],'messina',[36.5,16.6],[34.3,24],[33.4,31],'tyre','acre')],set:{r_cyprus:'eng'}});
e('acre91b','third',{y:1191,m:7,d:12},'acre',['eng','fr','ayy'],['richard','philip2','saladin'],['acre89','ayyS'],
 ['Acre surrenders; Richard kills the hostages','阿卡投降，理查處決人質'],
 ['With Richard’s and Philip’s siege engines the walls give way, and the garrison surrenders. Philip goes home. When Saladin delays the ransom, Richard has more than 2,000 prisoners killed in sight of the Muslim army on 20 August.','理查與腓力的攻城器械打垮城牆，守軍投降，腓力隨後回國。薩拉丁拖延贖金，理查於 8 月 20 日在穆斯林軍眼前處死兩千多名俘虜。'],
 {grp:'acre91a',set:{r_acre:'jer'},
 works:[w('The Rare and Excellent History of Saladin','《薩拉丁傳》','Baha al-Din ibn Shaddad','巴哈丁‧伊本‧沙達德','He was in Saladin’s camp. He records the killing with horror and notes that even many crusaders did not understand why Richard ordered it.','他當時就在薩拉丁營中，沉痛記下這場屠殺，並指出連許多十字軍也不明白理查為何下令。','ayyS'),
 w('Itinerarium Regis Ricardi','《理查王行紀》','Richard de Templo (1220s)','理查‧德‧坦普洛（1220 年代）','The English account defends the king: Saladin had let the deadline pass. It gives the number as 2,700.','這部英格蘭記載替國王辯護：是薩拉丁逾期未履約。書中人數為 2,700 人。','ayyS')]});
e('arsuf91','third',{y:1191,m:9,d:7},'arsuf',['eng','ayy'],['richard','saladin'],['arsufS'],
 ['Battle of Arsuf','阿蘇夫之戰'],
 ['Richard marches south along the shore, with infantry on the landward side to shield the horses and the fleet alongside with supplies. Near Arsuf Saladin attacks with his whole army. The Hospitallers at the rear can bear it no longer and charge too early. Richard throws in everyone behind them and wins.','理查沿海岸南下，步兵走在內陸側掩護戰馬，艦隊在旁補給。薩拉丁在阿蘇夫附近全軍出擊。殿後的醫院騎士忍無可忍，提前衝鋒，理查隨即投入全軍，贏得勝利。'],
 {zoom:[.13,.19],units:[{f:'orders',ll:[32.235,34.835],n:['Hospitallers (rear)','醫院騎士團（後衛）']},{f:'eng',ll:[32.21,34.828],n:['Richard','理查']},{f:'orders',ll:[32.185,34.818],n:['Templars (van)','聖殿騎士團（前鋒）']},{f:'ayy',ll:[32.215,34.88],n:['Saladin, from the woods','薩拉丁（自樹林出擊）']}],r:[r('eng','richard','acre','caesarea',[32.24,34.838],'arsuf','jaffa')],
 works:[w('The Rare and Excellent History of Saladin','《薩拉丁傳》','Baha al-Din ibn Shaddad','巴哈丁‧伊本‧沙達德','An eyewitness on the other side, he admires the discipline of the march. He saw foot soldiers walking on calmly with up to ten arrows stuck in their armour.','他在敵方親眼目睹，十分佩服這支隊伍的紀律，還看到步兵背甲上插著多達十支箭，照樣從容前進。','arsufS','These men exercised wonderful self-control')]});
e('beit92','third',{y:1191,y2:1192,note:['December, and again in June','12 月，以及翌年 6 月']},'beitnuba',['eng','ayy'],['richard','saladin'],['third','jaffaS'],
 ['Twice within reach of Jerusalem, twice back','兩度逼近耶路撒冷，兩度折返'],
 ['Richard advances to Beit Nuba, 12 miles from Jerusalem. Rain, mud and the fear of being trapped between the city and a relief army turn him back in January. In the summer he comes again and retreats again. Between marches he bargains with Saladin and even proposes that his sister marry Saladin’s brother.','理查推進到距耶路撒冷 12 英里的拜特努巴。大雨泥濘，加上擔心被城池與援軍前後夾擊，1 月只好撤退。夏天他再度前來，又再度折返。期間他與薩拉丁談判，甚至提議讓妹妹嫁給薩拉丁的弟弟。'],
 {r:[r('eng','richard','jaffa',[31.93,34.87],'beitnuba'),r('ayy','saladin',[31.84,34.98],'jerusalem')]});
e('conrad92','third',{y:1192,m:4,d:28},'tyre',['assn','jer'],['conradm','sinan','richard','guy'],['third','assS'],
 ['The Assassins kill Conrad','阿薩辛派刺殺康拉德'],
 ['The barons elect Conrad king of Jerusalem. Days later two Assassins, who had lived in Tyre disguised as monks, stab him in the street. Guy, passed over, receives Cyprus instead, and his family rules there for nearly 300 years.','諸侯推選康拉德為耶路撒冷國王。數日後，兩名假扮修士潛伏泰爾的阿薩辛刺客在街上將他刺死。落選的居伊改得賽普勒斯，其家族在當地統治近三百年。'],
 {set:{r_cyprus:'cyp'},unc:['Who ordered it was never proven. One surviving killer is said to have named Richard. Ibn al-Athir accuses Saladin.','主使者始終未能證實。據說倖存的刺客供出理查，伊本‧艾西爾則指向薩拉丁。']});
e('jaffa92','third',{y:1192,m:8,d:5},'jaffa',['eng','ayy'],['richard','saladin','balian'],['jaffaS','tj92','talis'],
 ['Jaffa, and a truce','雅法之戰與停戰'],
 ['Saladin storms Jaffa. Richard arrives by sea, wades ashore and retakes the town, then beats off a second attack with a small force of knights and crossbowmen. Both men are ill or exhausted. On 2 September they agree on three years’ truce: the coast from Tyre to Jaffa stays Christian, Jerusalem stays Muslim, and pilgrims may visit it.','薩拉丁攻入雅法，理查從海上趕到，涉水登岸奪回城鎮，再以少數騎士與弩手擊退第二次進攻。兩人不是患病就是筋疲力盡，9 月 2 日議定停戰三年：泰爾到雅法的海岸歸基督徒，耶路撒冷歸穆斯林，但開放朝聖。'],
 {trad:'hist',r:[r('eng','richard','acre',[32.5,34.75],'jaffa'),r('ayy','saladin','jerusalem',[31.93,34.87],'jaffa')],
 alt:{trad:'lit',t:['The Talisman: Saladin as Richard’s doctor','《護身符》：薩拉丁化身理查的醫生'],d:['In Walter Scott’s novel Saladin enters the crusader camp disguised as a physician, cures Richard with a magic stone and later hosts a duel in the desert. In fact the two kings never met; they dealt with each other through envoys.','在華特‧司各特的小說中，薩拉丁假扮醫生潛入十字軍營，用魔石治好理查，後來還在沙漠主持決鬥。事實上兩人從未見面，一切都由使者往返。']},
 works:[w('The Rare and Excellent History of Saladin','《薩拉丁傳》','Baha al-Din ibn Shaddad','巴哈丁‧伊本‧沙達德','He was told that Richard rode along the whole Muslim line, lance in hand, and nobody dared come out to fight him. Saladin left the field in anger.','他聽人說，理查手持長矛沿著穆斯林陣線從頭騎到尾，無人敢出陣應戰，薩拉丁憤而離場。','jaffaS'),
 w('The Talisman','《護身符》','Walter Scott (1825)','華特‧司各特（1825）','The book that fixed the picture of two noble rivals for modern readers.','這部小說讓「兩位高貴對手」的形象在現代讀者心中定型。','talis')]});
e('captive92','third',{y:1192,m:12},'durnstein',['hre','eng'],['richard'],['blonS','third'],
 ['Richard is captured on the way home','理查返國途中被俘'],
 ['Shipwrecked on the Adriatic, Richard tries to cross Austria in disguise. Duke Leopold, whom he had insulted at Acre, seizes him near Vienna and hands him to Emperor Henry VI. He is freed in 1194 for an enormous ransom.','理查在亞得里亞海遇難，改扮平民穿越奧地利。曾在阿卡受他羞辱的利奧波德公爵在維也納附近將他逮捕，轉交皇帝亨利六世。英格蘭付出鉅額贖金後，他才於 1194 年獲釋。'],
 {trad:'hist',r:[r('eng','richard','acre',[34,31.5],[35.7,24],[36.3,21],'corfu',[42.3,17],[45.6,13.4],[47,14.5],'vienna','durnstein')],
 alt:{trad:'lit',t:['Blondel’s song','布隆代爾的歌聲'],d:['By about 1260 a story was going round that the minstrel Blondel searched from castle to castle, singing a song only he and Richard knew, until a voice from a tower sang the next verse.','約 1260 年起流傳一則故事：吟遊詩人布隆代爾走遍各座城堡，唱著只有他和理查知道的歌，直到某座塔裡傳出聲音接唱下一段。']},
 works:[w('Récits d’un ménestrel de Reims','《蘭斯吟遊詩人故事集》','Anonymous (c. 1260)','佚名（約 1260 年）','The earliest known version of the Blondel legend, in a book that historians treat largely as fiction.','目前所知最早的布隆代爾傳說版本，史家多把此書視為虛構。','blonS')]});
e('saldeath','third',{y:1193,m:3,d:4},'damascus',['ayy'],['saladin'],['salS','nathan'],
 ['Saladin dies and becomes a European legend','薩拉丁去世，成為歐洲人的傳奇'],
 ['Saladin dies of fever in Damascus, leaving almost no money because he had given it away. His brother al-Adil gradually takes over the divided empire. In Europe the enemy who took Jerusalem turns, within a few generations, into a model of chivalry.','薩拉丁在大馬士革因熱病去世，因慷慨施捨，幾乎沒有留下財產。弟弟阿迪勒逐步接收分裂的帝國。在歐洲，這位奪走耶路撒冷的敵人，不過幾代就變成騎士精神的典範。'],
 {works:[w('Divine Comedy, Inferno IV','《神曲‧地獄篇》第四歌','Dante Alighieri (c. 1320)','但丁（約 1320）','Dante puts him in Limbo among the virtuous pagans, standing apart from the heroes of Greece and Rome.','但丁把他放在靈薄獄，與有德的異教徒為伍，獨自站在希臘羅馬英雄之外。','danteT','e solo, in parte, vidi ’l Saladino'),
 w('Nathan the Wise','《智者納坦》','G. E. Lessing (1779)','萊辛（1779）','Set in Jerusalem during the truce. An enlightened Saladin asks a Jewish merchant which religion is true, and gets the parable of the three rings as an answer.','故事設在停戰期間的耶路撒冷。開明的薩拉丁問猶太商人哪個宗教才是真的，得到的回答是「三枚戒指」的寓言。','nathan')]});
// ---------- Fourth Crusade
e('zara02','fourth',{y:1202,m:11,d:24},'zara',['ven','cru'],['dandolo','boniface','villehardouin'],['zaraS','fourth'],
 ['Debt leads the crusade to Zara','為了還債，十字軍攻打札拉'],
 ['Venice has built a fleet for 33,500 men, but only about a third turn up and they cannot pay. Doge Dandolo offers to postpone the debt if they help him take Zara, a Catholic city that had rebelled. The people hang crosses on the walls in vain. Pope Innocent III excommunicates the army.','威尼斯為三萬三千五百人造好船隊，到場的卻只有約三分之一，付不出錢。總督丹多洛提議，只要協助攻下反叛的天主教城市札拉，債務便可延後。居民在城牆懸掛十字架求情也無用。教宗英諾森三世將全軍處以破門。'],
 {r:[r('ven',['dandolo','boniface'],'venice',[45.1,13.1],[44.4,14.2],'zara')]});
e('const03','fourth',{y:1203,m:7,d:17},'const',['cru','ven','byz'],['alexios4','dandolo','boniface','villehardouin'],['fourth','vill'],
 ['The detour to Constantinople','轉向君士坦丁堡'],
 ['A Byzantine prince, Alexios, promises a fortune, troops and church union if the crusaders restore his father. The fleet sails to Constantinople and forces the harbour chain. The old Doge has himself put ashore first under the sea walls. The usurper flees, and Alexios is crowned, but he cannot raise the money.','拜占庭王子阿歷克塞承諾，只要十字軍助他父親復位，便奉上鉅款、軍隊並讓教會合一。艦隊駛向君士坦丁堡，衝破港口鐵鍊，年邁的總督率先在海牆下登岸。篡位者逃走，阿歷克塞加冕，卻籌不出錢。'],
 {grp:'const',r:[r('ven',['dandolo','boniface'],'zara',[42.9,16.2],[41.2,18.7],'corfu',[38.4,20.2],[36.3,21.7],[36.2,23.1],[37.9,24.6],[39.4,25],[40,26],[40.5,27.2],'const')],
 works:[w('The Conquest of Constantinople','《君士坦丁堡征服記》','Geoffrey of Villehardouin','維爾阿杜安的若弗魯瓦','One of the leaders himself, he describes how the men stared at the walls, towers and palaces. He presents the detour as a string of accidents and keeps quiet about the doubts of others.','他本身就是領袖之一，描寫眾人望著城牆、塔樓與宮殿目瞪口呆。他把轉向說成一連串偶然，對他人的質疑則避而不談。','vill','never thought there could be in all the world so rich a city')]});
e('const04','fourth',{y:1204,m:4,d:13},'const',['cru','ven','byz'],['dandolo','baldwinf','boniface'],['sackS','fourth','chon'],
 ['The sack of Constantinople','洗劫君士坦丁堡'],
 ['A palace coup kills Alexios IV, and the new emperor refuses to pay. On 12 April the crusaders tie ships together and take the walls along the Golden Horn. For three days they plunder the greatest Christian city in the world, its churches and its libraries.','宮廷政變殺死阿歷克塞四世，新皇帝拒絕付款。4 月 12 日，十字軍把船隻兩兩相連，攻上金角灣沿岸城牆，隨後三天洗劫這座世上最大的基督教城市，教堂與藏書都未能倖免。'],
 {grp:'const',zoom:[.09,.14],units:[{f:'ven',ll:[41.032,28.953],n:['Venetian ships (Golden Horn)','威尼斯艦隊（金角灣）']},{f:'cru',ll:[41.037,28.936],n:['Crusaders near Blachernae','布拉赫納附近的十字軍']},{f:'byz',ll:[41.021,28.945],n:['Emperor Alexios V','皇帝阿歷克塞五世']},{f:'byz',ll:[41.008,28.98],n:['Hagia Sophia','聖索菲亞大教堂']}],
 works:[w('Annals','《編年史》','Niketas Choniates','尼基塔斯‧科尼阿特斯','A high official who lost his house and escaped with his family. He describes mules led into Hagia Sophia to carry off the loot and a prostitute dancing on the patriarch’s throne.','他是高官，家宅被毀，帶家人逃出城外。他記下騾馬被牽進聖索菲亞大教堂馱運贓物，還有妓女坐在牧首座上唱歌跳舞。','chon','mules and saddled horses were led to the very sanctuary of the temple'),
 w('A History of the Crusades','《十字軍史》','Steven Runciman (1954)','史蒂芬‧朗西曼（1954）','The best-known modern verdict on the Fourth Crusade. Later historians stress accident and debt more than malice.','這是現代對第四次東征最有名的評語。後來的史家較強調偶然與債務，而非惡意。','sackS','There was never a greater crime against humanity than the Fourth Crusade.')]});
e('latin04','fourth',{y:1204,m:5},'const',['latin','byz','ven'],['baldwinf','boniface'],['fourth'],
 ['Byzantium is carved up','瓜分拜占庭'],
 ['Baldwin of Flanders is crowned emperor in Hagia Sophia. Boniface takes Thessalonica, French knights take Greece, and Venice takes harbours and islands. Greek nobles found successor states, the strongest at Nicaea. Only a small part of the crusade ever reaches the Holy Land.','法蘭德斯的鮑德溫在聖索菲亞加冕為帝。博尼法斯取得帖撒羅尼迦，法蘭西騎士占據希臘，威尼斯則拿走港口與島嶼。希臘貴族另立政權，以尼西亞最強。真正抵達聖地的十字軍只是少數。'],
 {grp:'const',r:[r('cru','boniface','const','thess',[38.32,23.32])],set:{r_thrace:'latin',r_greece:'latin',r_balkan:'local'},unc:['The Balkan region is shown as independent here; in fact Bulgaria had broken away from Byzantium from 1185 onwards.','巴爾幹在此才改標為獨立勢力，其實保加利亞自 1185 年起就已脫離拜占庭。']});
e('child12','fourth',{y:1212},'cloyes',['cru'],[],['childS'],
 ['The “Children’s Crusade”','「兒童十字軍」'],
 ['Two separate movements of the poor follow visionary boys. Nicholas leads people from Cologne over the Alps to Genoa, where the sea does not part for them. Stephen of Cloyes brings a crowd to Saint-Denis, and the king tells them to go home. Many of the “pueri” were probably young or landless adults, not small children.','兩股互不相干的窮人運動，各自追隨見到異象的少年。尼古拉帶人從科隆翻越阿爾卑斯山到熱那亞，海水卻沒有為他們分開；克盧瓦的艾蒂安帶群眾到聖但尼，國王要他們回家。所謂「pueri」很可能多是年輕或無地的成人，不是小孩。'],
 {trad:'hist',r:[r('hre',['Nicholas of Cologne','科隆的尼古拉'],'cologne','mainz',[47.56,7.59],[46.5,8.6],'genoa'),r('fr',['Stephen of Cloyes','克盧瓦的艾蒂安'],'cloyes',[48.94,2.36])],
 alt:{trad:'lit',t:['Sold into slavery','被賣為奴'],d:['Later chroniclers tell of 30,000 children who march to Marseille, are offered free passage by two merchants and are sold as slaves in Africa. Historian Peter Raedts showed that these details appear only in accounts written after about 1250.','後來的編年史說，三萬名兒童走到馬賽，兩名商人答應免費載運，卻把他們賣到非洲為奴。史家彼得‧雷茨指出，這些情節只見於約 1250 年以後的記載。']}});
// ---------- 13th century
e('dam19','late',{y:1218,y2:1219},'damietta',['cru','ayy'],['pelagius','kamil','francis'],['fifth','dam18','frS','nehF'],
 ['The Fifth Crusade takes Damietta; Francis meets the sultan','第五次東征攻下達米埃塔，方濟各會見蘇丹'],
 ['The new plan is to win Jerusalem by striking at Egypt. The crusaders besiege Damietta for a year and a half. During a lull Francis of Assisi walks across the lines to preach to Sultan al-Kamil, who hears him out politely and sends him back. In November 1219 the crusaders find the city full of the dead and walk in.','新的戰略是先打埃及，再換回耶路撒冷。十字軍圍攻達米埃塔一年半。休戰期間，亞西西的方濟各穿越戰線向蘇丹卡米勒傳教，蘇丹客氣聽完後送他回營。1219 年 11 月，十字軍走進城中，只見滿城死者。'],
 {grp:'fifth',trad:'hist',r:[r('cru',['pelagius'],'acre',[32.2,33.8],[31.9,32.4],'damietta'),r('ayy','kamil','cairo','mansurah','fariskur')],set:{r_delta:'cru'},
 alt:{trad:'lit',t:['Francis and the trial by fire','方濟各與火的考驗'],d:['Bonaventure’s life of Francis, written some 40 years later, has him offer to walk through fire beside the sultan’s priests to prove his faith. Giotto’s school painted the scene at Assisi. It is a later addition: Jacques de Vitry, who wrote about the visit at the time, says nothing of a fire.','文德在約四十年後所寫的傳記說，方濟各提議與蘇丹的教士一同走入火中以證明信仰，喬托畫派還把這一幕畫在亞西西。這是後來添加的情節，同時代的雅克‧德‧維特里也記下這次會面，卻沒有提到火。']}});
e('mans21','late',{y:1221,m:8},'mansurah',['ayy','cru'],['pelagius','kamil'],['fifth'],
 ['The Nile defeats the Fifth Crusade','尼羅河擊敗第五次東征'],
 ['Al-Kamil offers to return Jerusalem if the crusaders leave Egypt, but the legate Pelagius refuses more than once. In July 1221 the army marches on Cairo as the Nile rises. The Egyptians open the sluices and the crusaders are stuck in the mud. They must give up Damietta to get home alive.','卡米勒提議，只要十字軍撤出埃及就歸還耶路撒冷，教宗特使貝拉基卻一再拒絕。1221 年 7 月，大軍趁尼羅河漲水時進軍開羅，埃及人打開水閘，十字軍陷在泥濘中，只好交出達米埃塔換取生路。'],
 {grp:'fifth',r:[r('cru','pelagius','damietta','fariskur','mansurah'),r('ayy','kamil','cairo',[30.7,31.2],'mansurah')],set:{r_delta:'ayy'}});
e('fred29','late',{y:1229,m:2,d:18},'jerusalem',['hre','ayy'],['frederick2','kamil'],['sixth','tj29'],
 ['Frederick II regains Jerusalem by treaty','腓特烈二世以條約取回耶路撒冷'],
 ['The emperor goes on crusade while excommunicated by the pope. Instead of fighting he negotiates with al-Kamil, who needs peace with his own relatives. Jerusalem, Bethlehem and Nazareth are handed over for ten years, while the Muslims keep the Haram al-Sharif. People on both sides are furious.','皇帝在被教宗破門的狀態下東征。他不打仗，而是與卡米勒談判；卡米勒正忙於應付自家親族，需要和平。耶路撒冷、伯利恆與拿撒勒交還基督徒十年，穆斯林保留聖殿山。雙方陣營都有人怒不可遏。'],
 {r:[r('hre','frederick2','brindisi',[39.2,19],[36.2,21.3],[34.5,25],[35.6,28.5],'limassol','acre','jaffa','jerusalem')],set:{r_jerusalem:'jer'},
 unc:['No complete text of the treaty survives. Christian and Muslim writers disagree on whether the walls of Jerusalem could be rebuilt.','條約全文已失傳。耶路撒冷城牆能否重建，基督徒與穆斯林的記載說法不同。']});
e('barons39','late',{y:1239,y2:1241},'ascalon',['cru','jer','ayy'],['theobald'],['barons'],
 ['The Barons’ Crusade','諸侯十字軍'],
 ['A raid near Gaza ends in disaster and Jerusalem is lost for a time. But Damascus and Cairo are at war with each other, and Theobald of Navarre and then Richard of Cornwall sell their support for land. By 1241 the kingdom is larger than at any time since 1187, almost without a battle won.','加薩附近的突襲以慘敗收場，耶路撒冷也一度失守。但大馬士革與開羅正互相交戰，納瓦拉的特奧巴爾多與康瓦爾的理查先後以支持換取土地。到 1241 年，王國幾乎沒打贏一仗，版圖卻是 1187 年以來最大。'],
 {r:[r('cru','theobald','marseille',[40.5,6.8],[37.5,10.9],[36.2,14.5],[34.4,24],[33.2,32],'acre','jaffa','ascalon')],set:{r_ascalon:'jer'}});
e('jer44e','late',{y:1244,m:8,d:23},'jerusalem',['khw','jer'],[],['jer44'],
 ['The Khwarazmians sack Jerusalem','花剌子模騎兵洗劫耶路撒冷'],
 ['Horsemen whose own empire has been destroyed by the Mongols are hired by the sultan of Egypt. They break into Jerusalem in July, smash the tombs of its kings and take the citadel on 23 August. Of 6,000 Christians who leave, only 300 reach Jaffa. No crusader ever holds the city again.','這群騎兵的帝國已被蒙古人摧毀，轉而受埃及蘇丹雇用。他們 7 月闖入耶路撒冷，砸毀歷代國王陵墓，8 月 23 日攻下衛城。離城的六千名基督徒只有三百人抵達雅法。十字軍從此再也沒有掌握這座城市。'],
 {grp:'y1244',r:[r('khw',['Khwarazmian horsemen','花剌子模騎兵'],'edessa',[35.13,36.9],[33.9,36.2],'tiberias','jerusalem')],set:{r_jerusalem:'ayy'}});
e('forbie44','late',{y:1244,m:10,d:17},'forbie',['ayy','jer','orders'],['baybars'],['forbS'],
 ['The army of the kingdom dies at La Forbie','王國大軍覆沒於拉佛比'],
 ['The Franks and the Ayyubid princes of Damascus, Homs and Kerak fight side by side against Egypt and the Khwarazmians. The allies are crushed in two days, and the kingdom loses most of the knights it has left. It is a defeat on the scale of Hattin.','法蘭克人與大馬士革、荷姆斯、卡拉克的阿尤布諸侯並肩對抗埃及與花剌子模軍。聯軍兩天內被擊潰，王國僅存的騎士大多陣亡，損失可比哈丁。'],
 {grp:'y1244',r:[r('jer',['Walter of Brienne','布里安的戈蒂耶'],'acre','jaffa','ascalon','forbie'),r('ayy',['Egyptian army','埃及軍'],'cairo',[31.1,33.2],[31.4,34.35],'forbie')]});
e('dam49','late',{y:1249,m:6,d:5},'damietta',['fr','ayy'],['louis9','joinville'],['seventh','mansS'],
 ['Louis IX lands at Damietta','路易九世登陸達米埃塔'],
 ['The most carefully prepared of all crusades sails from Louis’s new port of Aigues-Mortes and winters in Cyprus. The king wades ashore in Egypt. The garrison of Damietta panics and leaves the city empty. In Palestine, Egypt had already retaken Ascalon in 1247.','這是籌備最周詳的一次東征，從路易新建的艾格莫爾特港出發，在賽普勒斯過冬。國王親自涉水登陸埃及，達米埃塔守軍驚慌棄城。而在巴勒斯坦，埃及早在 1247 年就奪回了阿斯卡隆。'],
 {grp:'seventh',r:[r('fr','louis9','aigues',[41.5,5.6],[38.3,7.6],[37.5,10.8],[36.3,14],[34.6,22],[34.2,29],'limassol',[33,32.4],'damietta')],set:{r_delta:'fr',r_ascalon:'ayy'}});
e('mans50','late',{y:1250,m:2,d:8},'mansurah',['ayy','fr','orders'],['louis9','baybars','shajar','joinville'],['mansS','seventh'],
 ['The trap at Mansurah','曼蘇拉的陷阱'],
 ['The sultan has died, and his widow Shajar al-Durr keeps it secret. The king’s brother Robert of Artois crosses the canal by a ford and, against orders, charges into the town. Baybars has left the gate open on purpose. Robert, William of Salisbury and nearly all the Templars die in the streets.','蘇丹已死，遺孀莎賈爾‧杜爾秘不發喪。國王的弟弟阿圖瓦的羅貝爾經淺灘渡過運河，違令衝入城中。拜巴爾故意開著城門，羅貝爾、索爾茲伯里的威廉與幾乎所有聖殿騎士都死在巷戰裡。'],
 {grp:'seventh',zoom:[.1,.15],units:[{f:'fr',ll:[31.078,31.405],n:['Louis IX’s camp','路易九世營地']},{f:'fr',ll:[31.064,31.448],n:['Robert of Artois crosses','羅貝爾渡河']},{f:'mam',ll:[31.034,31.375],n:['Baybars (in the town)','拜巴爾（城內）']}],r:[r('fr',['Robert of Artois','阿圖瓦的羅貝爾'],[31.078,31.405],[31.082,31.44],[31.064,31.448],[31.043,31.39])],
 works:[w('Life of Saint Louis','《聖路易傳》','Jean de Joinville (1309)','尚‧德‧儒安維爾（1309）','He fought beside the king and wrote it down in old age. He remembers Greek fire flying at night like a dragon, with a noise like thunder, and the king weeping in his tent at every shot.','他與國王並肩作戰，晚年寫下回憶。他記得希臘火在夜空中像龍一樣飛來，聲如雷鳴，國王每聽到一次就在帳中流淚禱告。','joinS','It looked like a dragon flying through the air.')]});
e('faris50','late',{y:1250,m:4,d:6},'fariskur',['ayy','fr','mam'],['louis9','baybars','joinville'],['farS','seventh'],
 ['Louis IX is taken prisoner; the Mamluks seize power','路易九世被俘，馬木路克奪權'],
 ['Starving and sick, the French retreat towards Damietta and are captured with their king. While the ransom is being settled, the slave-soldiers of the new sultan, Baybars among them, murder him. Egypt passes to the Mamluks. Louis pays, gives back Damietta and stays four years in Acre repairing fortresses.','法軍飢病交迫，往達米埃塔撤退時連同國王一起被俘。贖金還在商議，新蘇丹就被自己的奴隸兵殺害，拜巴爾也在其中，埃及從此由馬木路克統治。路易付了贖金，交還達米埃塔，在阿卡停留四年修築要塞。'],
 {grp:'seventh',r:[r('fr','louis9','mansurah','fariskur'),r('ayy',['Egyptian army','埃及軍'],'mansurah',[31.2,31.5],'fariskur')],set:{r_egypt:'mam',r_delta:'mam'}});
e('mongol60','late',{y:1260,note:['January to March','1 月至 3 月']},'aleppo',['mon','ayy'],['kitbuqa'],['aleS','ainS'],
 ['The Mongols overrun Syria','蒙古席捲敘利亞'],
 ['Two years after destroying Baghdad, Hulegu’s army takes Aleppo and then Damascus, and the Ayyubid states in Syria collapse. The prince of Antioch and the king of Armenia side with the Mongols. The Franks of Acre decide to stay neutral.','旭烈兀摧毀巴格達兩年後，大軍攻下阿勒坡，再取大馬士革，敘利亞的阿尤布諸國瓦解。安條克親王與亞美尼亞國王投靠蒙古，阿卡的法蘭克人則決定保持中立。'],
 {grp:'y1260',r:[r('mon',['Hulegu','旭烈兀'],'mosul',[36.95,40.3],'edessa','aleppo'),r('mon','kitbuqa','aleppo',[34.73,36.72],'damascus')],set:{r_aleppo:'mon',r_damascus:'mon',r_mosul:'mon',r_edessa:'mon'}});
e('ainjalut60','late',{y:1260,m:9,d:3},'ainjalut',['mam','mon'],['qutuz','baybars','kitbuqa'],['ainS','bayS'],
 ['Ain Jalut: the Mamluks stop the Mongols','艾因賈魯：馬木路克擋下蒙古'],
 ['Hulegu withdraws most of his army after the Great Khan’s death. The Mamluks march through Frankish land with Acre’s permission. Baybars lures the Mongols with a feigned retreat, and Kitbuqa is killed. On the way home Sultan Qutuz is murdered and Baybars takes the throne of Egypt and Syria.','大汗去世後，旭烈兀帶走大部分兵力。馬木路克軍獲阿卡同意，借道法蘭克人領地。拜巴爾佯退誘敵，怯的不花陣亡。回程途中蘇丹古突茲遇刺，拜巴爾登上埃及與敘利亞的寶座。'],
 {grp:'y1260',r:[r('mam',['qutuz','baybars'],'cairo',[31.1,33.2],[31.5,34.47],'acre','ainjalut'),r('mon','kitbuqa','damascus','tiberias','ainjalut')],set:{r_aleppo:'mam',r_damascus:'mam',r_jerusalem:'mam',r_ascalon:'mam',r_oultre:'mam'}});
e('const61','late',{y:1261,m:7,d:25},'const',['byz','latin'],[],['recS'],
 ['The Greeks retake Constantinople','希臘人收復君士坦丁堡'],
 ['A small force from Nicaea finds the city almost undefended while the Venetian fleet is away, slips in by night and takes it. The Latin Empire ends after 57 years, and Michael VIII Palaiologos restores Byzantium, much weaker than before.','尼西亞的一支小部隊發現威尼斯艦隊外出、城防空虛，趁夜潛入奪城。拉丁帝國立國 57 年後滅亡，米海爾八世‧巴列奧略復興拜占庭，但國力已大不如前。'],
 {r:[r('byz',['Alexios Strategopoulos','阿歷克塞‧斯特拉特戈普洛斯'],'nicaea',[40.75,29.6],[41.2,28.5],'const')],set:{r_thrace:'byz'}});
e('ant68e','late',{y:1268,m:5,d:18},'antioch',['mam','ant'],['baybars'],['ant68','bayS'],
 ['Baybars destroys Antioch','拜巴爾毀滅安條克'],
 ['Year after year Baybars takes Frankish towns: Caesarea, Arsuf, Safed, Jaffa. Antioch falls in four days. Thousands are killed and many more enslaved, and the city never recovers. The principality had lasted 170 years.','拜巴爾年年攻取法蘭克人的城鎮：凱撒利亞、阿蘇夫、采法特、雅法。安條克四天便陷落，數千人遇害，更多人淪為奴隸，城市從此一蹶不振。這個公國存在了 170 年。'],
 {r:[r('mam','baybars','cairo',[31.1,33.2],'jaffa','damascus',[34.73,36.72],[35.4,36.4],'antioch')],set:{r_antioch:'mam'},
 works:[w('Letter to Bohemond VI','致博希蒙德六世書','Baybars’s secretary','拜巴爾的書記官','The prince was away in Tripoli, so the sultan wrote to tell him what he had missed: knights under the horses’ feet, churches burning, his people sold.','親王當時人在的黎波里，蘇丹便寫信告訴他錯過了什麼：騎士倒在馬蹄下，教堂燃燒，子民被拍賣。','ant68','thou wouldst have cried out “Would to Heaven that I were become dust!”')]});
e('tunis70','late',{y:1270,m:8,d:25},'carthage',['fr','haf'],['louis9','joinville'],['eighth'],
 ['Louis IX dies at Tunis','路易九世病逝突尼斯'],
 ['On his second crusade Louis sails to Tunis, perhaps hoping to convert its ruler. Disease sweeps the camp in the summer heat, and the king dies on a bed of ashes. His brother Charles of Anjou makes peace in return for payments. Louis is declared a saint in 1297.','路易第二次東征卻駛向突尼斯，或許是希望當地統治者改宗。盛夏中疫病橫掃軍營，國王死在鋪灰的床上。弟弟安茹的查理以賠款為條件議和。1297 年路易被封為聖人。'],
 {r:[r('fr','louis9','aigues',[41.5,6],[39.2,9.05],'carthage')],set:{r_tunis:'haf'},
 works:[w('Life of Saint Louis','《聖路易傳》','Jean de Joinville (1309)','尚‧德‧儒安維爾（1309）','Joinville refused to go this time. He said he should stay and protect his own people, and that those who had urged the king to go had sinned: France was at peace, and the king was so weak that Joinville had carried him in his arms.','儒安維爾這次拒絕隨行。他說自己該留下來保護領地百姓，又說勸國王出征的人犯了大罪，因為法蘭西當時太平，而國王虛弱到要由他抱著走。','joinT','To my mind they committed a deadly sin who encouraged his going')]});
e('krak71','late',{y:1271,m:4,d:8},'krak',['mam','orders'],['baybars'],['krakS'],
 ['Krak des Chevaliers surrenders','騎士堡投降'],
 ['Baybars breaks into the outer ward of the strongest Hospitaller castle in five weeks. According to the story, a forged letter from their superior then tells the garrison to give up. They are allowed to leave for Tripoli.','拜巴爾花了五週攻入醫院騎士團最堅固的城堡外圍。相傳他接著送上一封偽造的上級命令，要守軍投降，守軍因而獲准離開，前往的黎波里。'],
 {r:[r('mam','baybars','damascus',[34.73,36.72],'krak')]});
e('edward72','late',{y:1271,y2:1272},'acre',['eng','mam'],['edward','baybars'],['edwS','eleanor'],
 ['Lord Edward’s crusade','愛德華王子東征'],
 ['Edward of England arrives in Acre with a small force. He raids Nazareth, brings in Mongol help and mediates local quarrels, but he can do little more. A truce of ten years is signed in May 1272. In June an assassin wounds him with a dagger thought to be poisoned. He recovers and sails home to become king.','英格蘭的愛德華率小部隊抵達阿卡，突襲拿撒勒，聯絡蒙古援軍，調停當地紛爭，但能做的不多。1272 年 5 月簽訂十年停戰。6 月，刺客以疑似淬毒的匕首刺傷他。他康復後返國，成為國王。'],
 {trad:'hist',r:[r('eng','edward','carthage',[37.3,11.4],[37.8,12.3],[36.2,14.5],[34.4,24],[34.3,31.5],'acre',[32.7,35.3])],
 alt:{trad:'lit',t:['Eleanor sucks out the poison','埃莉諾吸出毒液'],d:['A famous story says that his wife Eleanor of Castile saved him by sucking the poison from the wound. The account closest to the event has her led away weeping while a surgeon cuts out the infected flesh.','著名故事說，妻子卡斯提亞的埃莉諾親口吸出傷口毒液救了他。但較可信的記載是，她哭著被人帶開，由外科醫生割除感染的肉。']}});
e('tripoli89','late',{y:1289,m:4,d:26},'tripoli',['mam','tri'],['qalawun'],['trip89'],
 ['Qalawun takes Tripoli','蓋拉溫攻陷的黎波里'],
 ['Venice, Genoa and the local nobles are quarrelling over Tripoli when Sultan Qalawun attacks. The city falls after 180 years of Frankish rule. Those who flee to a small island off the harbour are hunted down there. The old town is torn down and rebuilt inland.','威尼斯、熱那亞與當地貴族正為的黎波里爭執時，蘇丹蓋拉溫來攻。這座被法蘭克人統治 180 年的城市陷落，逃往港外小島的人也被追殺。舊城遭拆毀，改在內陸重建。'],
 {r:[r('mam','qalawun','cairo',[31.1,33.2],[31.5,34.47],'damascus',[34.73,36.72],'tripoli')],set:{r_tripoli:'mam'}});
e('acre1291a','late',{y:1291,m:4,d:5},'acre',['mam','orders','cyp'],['khalil','beaujeu','henry2'],['acre91'],
 ['The last siege: al-Ashraf Khalil before Acre','最後的圍城：阿什拉夫‧哈利勒兵臨阿卡'],
 ['Newly arrived Italian crusaders have murdered Muslim merchants in Acre, and that gives the sultan his reason. His son and successor Khalil brings armies from Egypt and Syria and a great number of siege engines. King Henry sails over from Cyprus in May with 700 men and tries to negotiate, without success.','新來的義大利十字軍在阿卡殺害穆斯林商人，給了蘇丹出兵的理由。繼位的兒子哈利勒調集埃及與敘利亞大軍及大批攻城器械。國王亨利 5 月從賽普勒斯帶七百人來援，談判未果。'],
 {grp:'acre1291',r:[r('mam','khalil','cairo',[31.1,33.2],[31.5,34.47],[32.3,35],'acre'),r('mam',['Armies of Damascus and Hama','大馬士革與哈馬軍'],'damascus','tiberias','acre'),r('cyp','henry2',[35.12,33.94],'acre')]});
e('acre1291b','late',{y:1291,m:5,d:18},'acre',['mam','orders','cyp'],['khalil','beaujeu','henry2'],['acre91'],
 ['The fall of Acre','阿卡陷落'],
 ['At dawn on 18 May, to the sound of drums on 300 camels, the Mamluks attack the whole length of the wall. They take the Accursed Tower, and the Templar master Guillaume de Beaujeu is mortally wounded. Crowds fight for places on the ships. The Templars hold their fortress by the sea for ten more days until it collapses.','5 月 18 日拂曉，三百頭駱駝背上的戰鼓齊鳴，馬木路克軍全線攻城，奪下「詛咒之塔」，聖殿騎士團大團長紀堯姆‧德‧博熱重傷不治。人群在碼頭爭搶船位。聖殿騎士在海邊要塞又守了十天，直到塔樓崩塌。'],
 {grp:'acre1291',zoom:[.032,.048],units:[{f:'mam',ll:[32.931,35.094],n:['Khalil','哈利勒']},{f:'cyp',ll:[32.9275,35.08],n:['Accursed Tower: Henry II','詛咒之塔：亨利二世']},{f:'orders',ll:[32.9345,35.0765],n:['Templars, Hospitallers','聖殿與醫院騎士團']},{f:'orders',ll:[32.9215,35.0672],n:['Templar fortress','聖殿騎士團要塞']}],set:{r_acre:'mam'},
 works:[w('Deeds of the Cypriots','《賽普勒斯人事蹟》','The “Templar of Tyre”','「泰爾的聖殿騎士」','Probably not a Templar himself, he served the master, translated his Arabic letters, and saw the city fall. He tells how his master, hit under the arm, was turning back; when men begged him to stay he said that he was not running away but mortally hurt, and showed them the wound.','作者多半不是聖殿騎士，但在大團長手下做事，替他翻譯阿拉伯文書信，並親眼看見城破。他記下大團長腋下中箭後轉身離開，眾人求他別走，他說自己不是逃，是受了致命傷，並讓他們看傷口。','tyreT','I am not fleeing, I am hurt to death -- see the wound.')]});
e('end1291','late',{y:1291,m:8},'tyre',['mam','orders','cyp'],['khalil','henry2'],['acre91','ruadS'],
 ['The mainland is lost','大陸據點盡失'],
 ['Tyre is abandoned without a fight. Sidon, Beirut, Haifa, Tortosa and the Templar castle of Atlit are given up or taken by August. The Templars cling to the islet of Ruad until 1302. The kings of Cyprus go on calling themselves kings of Jerusalem, and new crusades are planned for generations, but none regains the Holy Land.','泰爾不戰而棄，西頓、貝魯特、海法、塔爾圖斯與聖殿騎士團的阿特利特堡到 8 月也陸續放棄或失守。聖殿騎士在魯阿德小島撐到 1302 年。賽普勒斯國王仍自稱耶路撒冷國王，後世不斷有人籌劃東征，卻再也沒有收復聖地。'],
 {r:[r('mam',['Mamluk columns','馬木路克各路軍'],'acre','tyre','sidon',[33.89,35.52]),r('orders',['Templars','聖殿騎士團'],'sidon',[34.3,34.9],[34.856,35.86]),r('cyp',['Refugees','難民'],'acre',[33.9,34.3],[35.12,33.94])],set:{r_tyre:'mam'}});
module.exports=E;
