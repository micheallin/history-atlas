SRC={
 'ewLiang':('Liang Province rebellion','涼州之亂','Liang_Province_rebellion'),
 'ewJieqiao':('Battle of Jieqiao','界橋之戰','Battle_of_Jieqiao'),
 'ewWancheng':('Battle of Wancheng','宛城之戰','Battle_of_Wancheng'),
 'ewYijing':('Battle of Yijing','易京之戰','Battle_of_Yijing'),
 'ewCangting':('Battle of Cangting','倉亭之戰','Battle_of_Cangting'),
 'ewBowang':('Battle of Bowang','博望坡之戰','Battle_of_Bowang'),
 'ewYe':('Battle of Ye','鄴城之戰','Battle_of_Ye'),
 'ewNanpi':('Battle of Nanpi','南皮之戰','Battle_of_Nanpi'),
 'ewBailang':('Battle of White Wolf Mountain','白狼山之戰','Battle_of_White_Wolf_Mountain'),
 'ewJiangxia':('Battle of Jiangxia','江夏之戰','Battle_of_Jiangxia'),
 'ewHefei208':('Battle of Hefei (208)','合肥之戰（208）','Battle_of_Hefei_(208)'),
 'ewYi':('Liu Bei\'s takeover of Yi Province','劉備取益州','Liu_Bei%27s_takeover_of_Yi_Province'),
 'ewRuxu':('Battle of Ruxu (213)','濡須之戰（213）','Battle_of_Ruxu_(213)'),
 'ewRuxu217':('Battle of Ruxu (217)','濡須之戰（217）','Battle_of_Ruxu_(217)'),
 'ewMaChao':('Ma Chao','馬超','Ma_Chao'),
 'ewHanzhong':('Hanzhong Campaign','漢中之戰','Hanzhong_Campaign'),
 'ewMengDa':('Meng Da','孟達','Meng_Da'),
 'ewWei222':('Cao Pi\'s invasions of Eastern Wu','曹丕伐吳','Cao_Pi%27s_invasions_of_Eastern_Wu'),
 'ewSunQuan':('Sun Quan','孫權','Sun_Quan'),
 'ewShiting':('Battle of Shiting','石亭之戰','Battle_of_Shiting'),
 'ewZiwu':('Ziwu Campaign','子午之役','Ziwu_Campaign'),
 'ewHefei234':('Battle of Hefei (234)','合肥新城之戰（234）','Battle_of_Hefei_(234)'),
 'ewWeiYan':('Wei Yan','魏延','Wei_Yan'),
 'ewXingshi':('Battle of Xingshi','興勢之戰','Battle_of_Xingshi'),
 'ewShouchun':('Three Rebellions in Shouchun','壽春三叛','Three_Rebellions_in_Shouchun'),
 'ewDongxing':('Battle of Dongxing','東興之戰','Battle_of_Dongxing'),
 'ewHefei253':('Battle of Hefei (253)','合肥新城之戰（253）','Battle_of_Hefei_(253)'),
 'ewJiangWei':('Jiang Wei\'s Northern Expeditions','姜維北伐','Jiang_Wei%27s_Northern_Expeditions'),
 'ewCaoMao':('Cao Mao','曹髦','Cao_Mao'),
 'ewZhongHui':('Zhong Hui\'s Rebellion','鍾會之亂','Zhong_Hui%27s_Rebellion'),
 'ewSunHao':('Sun Hao','孫皓','Sun_Hao'),
 'ewXiling':('Battle of Xiling','西陵之戰','Battle_of_Xiling'),
 'ewYangHu':('Yang Hu','羊祜','Yang_Hu'),
 'ewSunJian':('Sun Jian','孫堅','Sun_Jian'),
 'ewYuanShu':('Yuan Shu','袁術','Yuan_Shu'),
 'ewLuBu':('Lü Bu','呂布','L%C3%BC_Bu'),
 'ewXian':('Emperor Xian of Han','漢獻帝','Emperor_Xian_of_Han'),
}
def R(p,f,by,g=0): d={'p':p,'f':f,'by':by}; 
def R(p,f,by,g=0):
    d={'p':p,'f':f,'by':by}
    if g: d['g']=1
    return d
E=[]
def ev(after,**k): k['_after']=after; E.append(k)

ev('liubei184',id='liangzhou184',ph='collapse',date={'y':184,'note':['winter','冬']},at='jincheng',side=['nw','han'],src=['ewLiang'],
 t=['Rebellion in Liang province','涼州之亂'],
 d=['In the far north-west, Qiang and Xiongnu tribesmen and Han frontiersmen rise in Liang province and make Bian Zhang and Han Sui their leaders. Han armies, with Dong Zhuo among the commanders, fail to crush them. The revolt drags on for years, and Ma Teng later joins it; the north-west slips out of the court\'s control.','在遙遠的西北，羌人、匈奴人與漢人邊民在涼州起事，推邊章、韓遂為首領。朝廷派兵征討（董卓也是將領之一），始終無法平定。叛亂延續多年，後來馬騰也加入，西北從此脫離朝廷掌控。'],
 r=[R(['jincheng',[35.6,105.5],[34.9,107.2]],'nw',['Bian Zhang, Han Sui','邊章、韓遂'])],set={'liang':'nw','longyou':'nw'})

ev('huaxiong',id='sunjian191',ph='warlords',date={'y':191,'approx':1},at='xiangyang',side=['sun','liubiao'],who=['sunjian','liubiao','huangzu'],src=['ewSunJian'],
 t=['Sun Jian dies at Xiangyang','孫堅戰死襄陽'],
 d=['After entering the ruins of Luoyang, Sun Jian is sent by his patron Yuan Shu to attack Liu Biao. He drives Huang Zu back and besieges Xiangyang, but while riding alone near Xian Hill he is shot dead by Huang Zu\'s men. His teenage son Sun Ce takes over his followers. Some sources date his death to 192.','孫堅進入洛陽廢墟後，奉後台袁術之命攻打劉表。他擊退黃祖、包圍襄陽，卻在峴山附近單騎行動時被黃祖部下射殺。年少的兒子孫策接手他的部眾。也有史料把他的死記在 192 年。'],
 r=[R(['luoyang','wan','xiangyang'],'sun','sunjian')],
 unc=['The year is given as 191 or 192 in different sources.','不同史料記為 191 或 192 年。'])

ev('sunjian191',id='jieqiao192',ph='warlords',date={'y':192,'approx':1},at='jieqiao',side=['yuanshao','gongsunzan'],who=['yuanshao','quyi','gongsunzan'],src=['ewJieqiao'],
 t=['Battle of Jieqiao','界橋之戰'],
 d=['Yuan Shao and Gongsun Zan fight for the north. At Jieqiao, Yuan Shao\'s general Qu Yi lets Gongsun Zan\'s famous cavalry charge into massed crossbows and shields, then counterattacks and routs them. Gongsun Zan falls back to You province, and the two keep fighting for years.','袁紹與公孫瓚爭奪北方。在界橋，袁紹部將麴義讓公孫瓚的精銳騎兵衝進盾牌與強弩陣中，再反擊擊潰對方。公孫瓚退回幽州，雙方此後仍纏鬥多年。'],
 r=[R(['ye','jieqiao'],'yuanshao','quyi'),R(['zhuo',[38.2,115.6],'jieqiao'],'gongsunzan','gongsunzan')])

ev('dongdeath',id='qingzhou192',ph='warlords',date={'y':192},at='shouzhang',side=['cao','yellow'],who=['caocao'],src=['ewEndHan'],
 t=['Cao Cao takes Yan province','曹操入主兗州'],
 d=['A huge Yellow Turban army from Qing province kills the governor of Yan. Local officials invite Cao Cao to take over. After hard fighting near Shouzhang he forces the rebels to surrender and picks the best of them to form his "Qingzhou Army". Yan becomes his first real base.','青州來的大批黃巾軍殺死兗州刺史，當地官員迎曹操接管。曹操在壽張一帶苦戰後迫使黃巾投降，挑選精銳編成「青州兵」。兗州成為他第一塊真正的根據地。'],
 r=[R([[35.2,114.6],'shouzhang'],'cao','caocao')],set={'yan':'cao'})

ev('qingzhou192',id='fengqiu193',ph='warlords',date={'y':193,'note':['spring','春']},at='fengqiu',side=['cao','yuanshu'],who=['caocao','yuanshu'],src=['ewYuanShu'],
 t=['Cao Cao drives Yuan Shu south','封丘之戰：袁術南逃'],
 d=['Yuan Shu, short of food in Nanyang, marches north and camps at Fengqiu. Cao Cao defeats him and chases him across Yu province. Yuan Shu flees to Shouchun in the Huai valley and makes it his new base, while Liu Biao takes over Nanyang.','袁術在南陽缺糧，北上屯駐封丘。曹操擊敗他並一路追擊穿過豫州。袁術逃到淮河流域的壽春另立根據地，南陽則落入劉表手中。'],
 r=[R(['fengqiu',[33.8,115.5],'shouchun'],'yuanshu','yuanshu'),R(['dingtao','fengqiu'],'cao','caocao')],set={'huainan':'yuanshu','jingN':'liubiao'})

ev('juye195',id='xianflee195',ph='warlords',date={'y':195,'note':['autumn','秋']},at='anyi',side=['han','dong'],who=['xian'],src=['ewXian'],
 t=['The emperor escapes Chang\'an','獻帝東歸'],
 d=['Dong Zhuo\'s old generals Li Jue and Guo Si fall out and fight in the streets of Chang\'an. Emperor Xian slips away with a few officials and heads east, chased by their troops. He crosses the Yellow River at night near Anyi and lives there in poverty until he can return to the ruins of Luoyang in 196.','董卓舊部李傕、郭汜反目，在長安城內混戰。漢獻帝帶著少數大臣趁機東逃，一路被追兵襲擾。他夜裡在安邑附近渡過黃河，在當地過著窮困的日子，直到 196 年才回到殘破的洛陽。'],
 r=[R(['changan',[34.6,110.0],'anyi'],'han','xian')])

ev('sunce',id='xiaopei196',ph='warlords',date={'y':196},at='xiaopei',side=['lubu','liubei','yuanshu'],who=['lubu','liubei'],src=['ewLuBu'],
 t=['Lü Bu shoots the halberd','轅門射戟'],
 d=['After Lü Bu takes Xu province, Liu Bei is left with the small town of Xiaopei. Yuan Shu sends his general Ji Ling to crush him. Lü Bu, who does not want Yuan Shu to grow too strong, invites both sides to a feast, plants a halberd at the camp gate and says he will shoot its small blade from 150 paces: if he hits it, they must stop. He hits it, and both armies withdraw.','呂布奪下徐州後，劉備只剩小沛一城。袁術派大將紀靈來攻。呂布不願袁術坐大，邀雙方赴宴，在營門立起一支戟，說要從一百五十步外射中戟上的小枝，射中就得罷兵。他一箭命中，兩軍各自退去。'],
 r=[R([[33.6,116.8],'xiaopei'],'yuanshu',['Ji Ling','紀靈']),R(['xiapi','xiaopei'],'lubu','lubu')])

ev('xiaopei196',id='wancheng197',ph='warlords',date={'y':197,'note':['spring','春']},at='wan',side=['cao','other'],who=['caocao','zhangxiu','dianwei'],src=['ewWancheng'],
 t=['Battle of Wancheng','宛城之戰'],
 d=['Zhang Xiu surrenders Wancheng to Cao Cao. Then Cao Cao takes Zhang Xiu\'s widowed aunt as a concubine, and Zhang Xiu, humiliated and afraid, launches a surprise night attack. Cao Cao escapes wounded, but his eldest son Cao Ang, his nephew Cao Anmin and his bodyguard Dian Wei are killed covering his retreat.','張繡獻宛城投降曹操。不久曹操納張繡的寡嬸為妾，張繡既感羞辱又心生恐懼，夜裡突襲曹營。曹操負傷逃脫，但長子曹昂、姪子曹安民與護衛典韋都在掩護撤退時戰死。'],
 r=[R(['xuchang','wan'],'cao','caocao'),R(['wan',[33.6,113.2]],'cao','caocao')])

ev('wancheng197',id='yuanshu197',ph='warlords',date={'y':197},at='shouchun',side=['yuanshu','cao'],who=['yuanshu','caocao'],src=['ewYuanShu'],
 t=['Yuan Shu declares himself emperor','袁術稱帝'],
 d=['Yuan Shu, who holds the imperial seal found in Luoyang, proclaims his own dynasty at Shouchun. It is a disaster: his allies desert him, Sun Ce breaks away, Lü Bu defeats his army, and Cao Cao routs his generals at Ku county. Famine sets in, and Yuan Shu\'s realm falls apart.','持有洛陽傳國玉璽的袁術在壽春稱帝。結果眾叛親離：盟友離去，孫策與他決裂，呂布擊敗他的軍隊，曹操又在苦縣擊潰他的部將。加上饑荒，袁術的勢力迅速瓦解。'],
 r=[R(['xuchang','kuxian'],'cao','caocao')],
 alt={'trad':'fic','d':['The novel has Sun Jian find the imperial seal in a well in Luoyang and Sun Ce later trade it to Yuan Shu for troops. The Records do say Sun Jian found a seal in a well, but Pei Songzhi\'s notes already doubt the story.','小說寫孫堅在洛陽井中得到傳國玉璽，孫策後來拿它向袁術換兵。《三國志》確實記載孫堅在井中得到玉璽，但裴松之注已經對這個說法存疑。']},trad='hist')

ev('xiapi',id='yijing199',ph='warlords',date={'y':199,'note':['spring','春']},at='yijing',side=['yuanshao','gongsunzan'],who=['yuanshao','gongsunzan'],src=['ewYijing'],
 t=['Fall of Yijing','易京之戰'],
 d=['Gongsun Zan has shut himself up in Yijing, a fortress ringed by moats and hundreds of towers. Yuan Shao\'s men dig tunnels under the towers and bring them down. Seeing the end, Gongsun Zan kills his family and sets himself on fire. Yuan Shao now holds four northern provinces and turns south toward Cao Cao.','公孫瓚困守易京，城外挖了多重壕溝、築了上百座高樓。袁紹軍挖地道到樓下使其崩塌。公孫瓚自知無望，殺死家人後自焚。袁紹從此擁有北方四州，轉而南向對付曹操。'],
 r=[R(['ye',[38.0,115.6],'yijing'],'yuanshao','yuanshao')],set={'you':'yuanshao'})

ev('yijing199',id='xu200',ph='north',date={'y':200,'note':['early 200','200 年初']},at='xiaopei',side=['cao','liubei'],who=['caocao','liubei','guanyu'],src=['ewTK'],
 t=['Liu Bei rebels in Xu and is crushed','劉備據徐州，兵敗投袁'],
 d=['Sent east to stop Yuan Shu, Liu Bei kills Cao Cao\'s governor of Xu and holds the province himself. Cao Cao, though Yuan Shao is about to attack, marches east in person and scatters Liu Bei\'s army within days. Liu Bei flees north to Yuan Shao; Guan Yu, holding Xiapi with Liu Bei\'s family, surrenders to Cao Cao.','劉備奉命東進攔截袁術，卻殺了曹操任命的徐州刺史車冑，自據徐州。曹操不顧袁紹即將來攻，親自東征，幾天內就擊潰劉備。劉備北逃投奔袁紹；據守下邳、保護劉備家眷的關羽向曹操投降。'],
 r=[R(['xuchang','pengcheng','xiaopei'],'cao','caocao'),R(['xiaopei',[35.8,116.0],'ye'],'liubei','liubei')])

ev('sunquan',id='cangting201',ph='north',date={'y':201},at='cangting',side=['cao','yuanshao','liubei'],who=['caocao','yuanshao','liubei'],src=['ewCangting'],
 t=['Cangting; Liu Bei goes to Liu Biao','倉亭之戰；劉備投奔劉表'],
 d=['Cao Cao crosses the Yellow River and beats Yuan Shao again at Cangting. Then he turns south against Liu Bei, who had been stirring up trouble in Runan behind his lines. Liu Bei flees to Liu Biao in Jing province and is stationed at Xinye on the northern border.','曹操渡過黃河，在倉亭再度擊敗袁紹。接著回頭南下對付在汝南後方作亂的劉備。劉備逃往荊州投靠劉表，被安置在北邊的新野。'],
 r=[R(['guandu','cangting'],'cao','caocao'),R(['runan','xinye'],'liubei','liubei')])

ev('cangting201',id='bowang202',ph='north',date={'y':202},at='bowang',side=['liubei','cao'],who=['liubei','xiahoudun'],src=['ewBowang'],trad='hist',
 t=['Battle of Bowang','博望坡之戰'],
 d=['Liu Biao sends Liu Bei north. At Bowang, Liu Bei burns his own camp and pretends to retreat. Xiahou Dun and Yu Jin chase him, ignoring Li Dian\'s warning, and run into an ambush. Li Dian arrives in time to rescue them, and Liu Bei withdraws.','劉表派劉備北上。在博望，劉備燒掉自己的營寨假裝撤退。夏侯惇、于禁不聽李典勸阻追擊，中了埋伏。幸好李典及時趕來救援，劉備隨後撤走。'],
 alt={'trad':'fic','d':['The novel moves the battle to 208 and makes it Zhuge Liang\'s first victory, the "fire at Bowang". In the Records, Liu Bei won it himself, years before he met Zhuge Liang.','小說把這場戰役移到 208 年，寫成諸葛亮出山後的第一戰「火燒博望坡」。《三國志》中則是劉備自己打的，比他遇見諸葛亮還早好幾年。']},
 r=[R(['xinye','bowang'],'liubei','liubei'),R(['xuchang','bowang'],'cao','xiahoudun')])

ev('northunify',id='ye204',ph='north',date={'y':204},at='ye',side=['cao','yuanshao'],who=['caocao','yuanshang'],src=['ewYe'],
 t=['Cao Cao takes Ye','鄴城之戰'],
 d=['While Yuan Shang is away fighting his brother, Cao Cao besieges Ye, the Yuan capital. He digs a trench around the city and floods it with water from the Zhang River. Half the defenders starve, and after Yuan Shang fails to break through, Ye falls in the autumn. Cao Cao makes it his own headquarters.','趁袁尚出兵攻打哥哥，曹操圍攻袁氏的都城鄴。他在城外挖溝，引漳水灌城，城中餓死過半。袁尚回救失敗後，鄴城在秋天陷落。曹操把這裡當成自己的大本營。'],
 r=[R(['guandu','ye'],'cao','caocao')],set={'ji':'cao'})

ev('ye204',id='nanpi205',ph='north',date={'y':205,'note':['early 205','205 年初']},at='nanpi',side=['cao','yuanshao'],who=['caocao','yuantan'],src=['ewNanpi'],
 t=['Yuan Tan dies at Nanpi','南皮之戰'],
 d=['Yuan Tan, who had sided with Cao Cao against his brother, turns on him. Cao Cao attacks him at Nanpi and kills him. Qing province submits, and the next year Yuan Shao\'s nephew Gao Gan is defeated in Bing province.','原本聯合曹操對付弟弟的袁譚反過來與曹操為敵。曹操在南皮攻殺袁譚，青州歸降。次年袁紹的外甥高幹也在并州敗亡。'],
 r=[R(['ye','nanpi'],'cao','caocao')],set={'qing':'cao','bing':'cao'})

ev('nanpi205',id='bailang207',ph='north',date={'y':207,'note':['autumn','秋']},at='bailang',side=['cao','yuanshao'],who=['caocao','zhangliao','yuanshang'],src=['ewBailang'],
 t=['Battle of White Wolf Mountain','白狼山之戰'],
 d=['Yuan Shang and his brother Yuan Xi have fled to the Wuhuan tribes beyond the Great Wall. Cao Cao takes a hidden route through the mountains and surprises them at White Wolf Mountain, where Zhang Liao leads the charge and the Wuhuan chief Tadun is killed. The brothers flee to Liaodong, where Gongsun Kang sends their heads to Cao Cao.','袁尚與哥哥袁熙逃往塞外的烏桓。曹操走山中小路，在白狼山出其不意，張遼率先衝鋒，斬殺烏桓首領蹋頓。袁氏兄弟逃往遼東，公孫康把他們的首級送給曹操。'],
 r=[R(['ye',[39.9,117.5],[40.6,118.7],'bailang'],'cao',['caocao','zhangliao']),R(['bailang','xiangping'],'yuanshao','yuanshang')],set={'you':'cao'})

ev('threevisits',id='jiangxia208',ph='chibi',date={'y':208,'note':['spring','春']},at='xiakou',side=['sun','liubiao'],who=['sunquan','huangzu','ganning'],src=['ewJiangxia'],
 t=['Sun Quan avenges his father','江夏之戰：孫權斬黃祖'],
 d=['Sun Quan attacks Jiangxia, held by Huang Zu, the man whose troops killed his father. Huang Zu blocks the river with chained warships; Sun Quan\'s men cut the cables and storm the city. Huang Zu is killed while fleeing. Gan Ning, who had defected from Huang Zu, plays a leading part.','孫權攻打殺父仇人黃祖據守的江夏。黃祖用鐵索連住戰船封鎖江面，吳軍砍斷纜繩攻進城中，黃祖在逃跑時被殺。從黃祖陣營投奔過來的甘寧在戰役中立下大功。'],
 r=[R(['chaisang','xiakou'],'sun',['sunquan','ganning'])])

ev('chibi',id='hefei208',ph='chibi',date={'y':208,'label':['Winter 208–209','208 年冬至 209 年']},at='hefei',side=['sun','cao'],who=['sunquan'],src=['ewHefei208'],
 t=['Sun Quan\'s first attack on Hefei','孫權首攻合肥'],
 d=['While Zhou Yu besieges Jiangling, Sun Quan leads a second army north against Hefei. The city holds out for over a hundred days in heavy rain. A Wei officer lets a fake letter announcing a huge relief army fall into Sun Quan\'s hands, and Sun Quan burns his camp and withdraws.','周瑜圍攻江陵的同時，孫權親率另一路軍北攻合肥。合肥在連日大雨中堅守一百多天。魏方故意讓孫權截獲一封謊報大批援軍將至的假信，孫權於是燒營撤退。'],
 r=[R(['jianye','hefei'],'sun','sunquan')])

ev('tongguan',id='yi211',ph='chibi',grp='yi',date={'y':211,'note':['winter','冬']},at='jiameng',side=['liubei','liuzhang'],who=['liubei','pangtong','fazheng','liuzhang'],src=['ewYi'],
 t=['Liu Bei enters Yi province','劉備入蜀'],
 d=['Liu Zhang, governor of Yi, fears Zhang Lu in Hanzhong and Cao Cao beyond him. His officers Fa Zheng and Zhang Song, who secretly favour Liu Bei, persuade him to invite Liu Bei in as an ally. Liu Bei sails up the Yangtze with Pang Tong and several thousand men, leaving Zhuge Liang and Guan Yu to hold Jing province, and is posted at Jiameng to face Zhang Lu.','益州牧劉璋畏懼漢中的張魯，更擔心張魯背後的曹操。暗中傾向劉備的部屬法正、張松勸他請劉備入蜀當援軍。劉備帶著龐統與數千人溯長江而上，留諸葛亮、關羽鎮守荊州，被安排駐守葭萌對付張魯。'],
 r=[R(['jiangling','baidi','jiangzhou',[31.0,105.7],'jiameng'],'liubei',['liubei','pangtong'])])

ev('yi211',id='ruxu213',ph='chibi',date={'y':213,'note':['early 213','213 年初']},at='ruxu',side=['cao','sun'],who=['caocao','sunquan'],src=['ewRuxu'],
 t=['Battle of Ruxu','濡須之戰'],
 d=['Cao Cao leads a large army against Ruxu, the fortified river mouth Sun Quan has built to guard the Yangtze. Neither side can win. Watching Sun Quan\'s fleet, Cao Cao is said to have remarked: "A son should be like Sun Zhongmou." After more than a month he withdraws.','曹操率大軍進攻孫權為守長江而築的濡須口。雙方相持不下。據說曹操看到孫權的船隊軍容整齊，感嘆道：「生子當如孫仲謀。」一個多月後曹操撤軍。'],
 r=[R(['hefei','ruxu'],'cao','caocao'),R(['jianye','ruxu'],'sun','sunquan')])

ev('luocheng214',id='machao213',ph='chibi',date={'y':213,'y2':214},at='jicheng',side=['nw','cao'],who=['machao'],src=['ewMaChao'],
 t=['Ma Chao\'s last stand in Longyou','馬超敗走隴右'],
 d=['After Tongguan, Ma Chao rallies the tribes of Longyou and takes Ji, killing the inspector Wei Kang. Local officers led by Yang Fu rise against him, and Xiahou Yuan arrives with a Wei army. Ma Chao loses his family and flees to Zhang Lu in Hanzhong, and in 214 goes over to Liu Bei.','潼關戰敗後，馬超在隴右號召羌胡，攻下冀城，殺了刺史韋康。楊阜等當地官員起兵反抗，夏侯淵也率魏軍趕到。馬超家人盡遭殺害，他逃往漢中投靠張魯，214 年又轉投劉備。'],
 r=[R(['jicheng',[34.0,105.8],'hanzhongc'],'nw','machao'),R(['changan','jicheng'],'cao','xiahouyuan')],set={'longyou':'cao'})

ev('ruxu213',id='luocheng214',ph='chibi',grp='yi',date={'y':212,'y2':214},at='luocheng',side=['liubei','liuzhang'],who=['liubei','pangtong','liuzhang'],src=['ewYi'],
 t=['Liu Bei turns on Liu Zhang; Pang Tong falls','劉備攻劉璋；龐統戰死'],
 d=['At the end of 212, Zhang Song\'s secret letters to Liu Bei are discovered and Liu Zhang executes him. Liu Bei turns south, takes Fu and receives the surrender of Mianzhu, then spends about a year besieging Luocheng. Pang Tong is killed by an arrow during the siege. The city falls in 214.','212 年底，張松與劉備的密信敗露，被劉璋處死。劉備揮軍南下，攻取涪城，綿竹守將投降，接著圍攻雒城約一年。龐統在攻城時中箭身亡。雒城於 214 年陷落。'],
 r=[R(['jiameng','fucheng','mianzhu','luocheng'],'liubei',['liubei','pangtong'])])

ev('xiaoyao',id='ruxu217',ph='tripod',date={'y':217},at='ruxu',side=['cao','sun'],who=['caocao','sunquan','lumeng'],src=['ewRuxu217'],
 t=['Second battle of Ruxu; Sun Quan submits','第二次濡須之戰；孫權請降'],
 d=['Cao Cao, now King of Wei, attacks Ruxu again. After some fighting Sun Quan offers a nominal submission, and Cao Cao withdraws. Lu Su, the main champion of the alliance with Liu Bei, dies the same year; Lü Meng replaces him on the Jing frontier and starts planning to take Jing back.','已封魏王的曹操再攻濡須。交戰一陣後孫權表示臣服，曹操撤軍。同年力主聯劉的魯肅去世，由呂蒙接手荊州前線，開始謀劃奪回荊州。'],
 r=[R(['hefei','ruxu'],'cao','caocao')])

ev('ruxu217',id='hanzhong218',ph='tripod',grp='hanzhong',date={'y':217,'y2':218},at='yangping',side=['liubei','cao'],who=['liubei','fazheng','zhangfei','machao','xiahouyuan'],src=['ewHanzhong'],
 t=['Liu Bei advances on Hanzhong','劉備進軍漢中'],
 d=['On Fa Zheng\'s advice, Liu Bei moves to take Hanzhong, the gateway to Yi province. Zhang Fei and Ma Chao push into Wudu but are driven back by Cao Hong. Liu Bei himself faces Xiahou Yuan at Yangping Pass, and for a year neither can break the other.','劉備採納法正的建議，出兵爭奪益州門戶漢中。張飛、馬超進入武都，被曹洪擊退。劉備親自在陽平關與夏侯淵對峙，一年間雙方都無法突破。'],
 r=[R(['chengdu','jiameng','yangping'],'liubei',['liubei','fazheng']),R(['jiameng',[33.2,105.6],'xiabian'],'liubei',['zhangfei','machao'])])

ev('dingjun',id='shangyong219',ph='tripod',date={'y':219},at='shangyong',side=['liubei','cao'],who=['mengda'],src=['ewMengDa'],
 t=['Shu takes Shangyong','孟達、劉封取上庸'],
 d=['After the victory in Hanzhong, Liu Bei sends Meng Da east from Zigui to take Fangling, and his adopted son Liu Feng down the Han River to join him. The Wei-appointed governor of Shangyong surrenders. The region links Hanzhong with Jing, but its commanders later refuse to help Guan Yu.','漢中勝利後，劉備派孟達從秭歸北上攻取房陵，再派養子劉封順漢水而下與他會合，上庸太守投降。這一帶連接漢中與荊州，但兩人後來拒絕支援關羽。'],
 r=[R([[31.0,110.7],'xincheng','shangyong'],'liubei','mengda'),R(['hanzhongc',[32.7,108.8],'shangyong'],'liubei',['Liu Feng','劉封'])])

ev('shu221',id='wuking221',ph='tripod',date={'y':221,'note':['autumn','秋']},at='wuchang',side=['sun','cao'],who=['sunquan','caopi'],src=['ewSunQuan'],
 t=['Sun Quan becomes King of Wu under Wei','孫權受封吳王'],
 d=['Facing Liu Bei\'s coming invasion, Sun Quan avoids a war on two fronts by declaring himself a vassal of Cao Pi, who makes him King of Wu. He moves his headquarters up the river to E, renamed Wuchang, to be closer to the western front.','面對劉備即將東征，孫權為免兩面作戰，向曹丕稱臣，受封為吳王。他把大本營西移到鄂縣，改名武昌，以便接近西線戰場。'],
 r=[R(['jianye','wuchang'],'sun','sunquan')])

ev('xiaoting',id='wei222',ph='tripod',date={'y':222,'y2':223},at='jiangling',side=['cao','sun'],who=['caopi','caoxiu','caoren','caozhen'],src=['ewWei222'],
 t=['Wei invades Wu on three fronts','曹丕三路伐吳'],
 d=['Once Liu Bei is beaten, Sun Quan refuses to send his son to Luoyang as a hostage. Cao Pi sends three armies: Cao Xiu to Dongkou, Cao Ren to Ruxu, and Cao Zhen to besiege Jiangling. Zhu Ran holds Jiangling for six months with a few thousand men, plague breaks out, and Wei withdraws in 223. Sun Quan restores the alliance with Shu.','擊敗劉備後，孫權拒絕送兒子到洛陽當人質。曹丕派出三路大軍：曹休攻洞口、曹仁攻濡須、曹真圍江陵。朱然以數千人堅守江陵六個月，魏軍中又爆發疫病，223 年撤軍。孫權隨後與蜀漢恢復同盟。'],
 r=[R(['xuchang','hefei','dongkou'],'cao','caoxiu'),R(['hefei','ruxu'],'cao','caoren'),R(['xiangyang','jiangling'],'cao','caozhen')])

ev('nanzhong',id='chushibiao227',ph='zhuge',date={'y':227},at='hanzhongc',side=['liubei'],who=['zhugeliang','liushan'],src=['ewNorth'],
 t=['The Chu Shi Biao: Zhuge Liang moves to Hanzhong','〈出師表〉：諸葛亮進駐漢中'],
 d=['With the south pacified, Zhuge Liang presents his memorial on sending out the army, the Chu Shi Biao, urging Liu Shan to trust honest officials while he campaigns. He moves the main army to Hanzhong to prepare an attack on Wei.','南方平定後，諸葛亮上〈出師表〉，勸劉禪親賢臣、遠小人，自己則領兵北伐。他把主力移到漢中，準備進攻曹魏。'],
 r=[R(['chengdu','jiameng','hanzhongc'],'liubei','zhugeliang')])

ev('chushibiao227',id='mengda228',ph='zhuge',date={'y':228,'note':['early 228','228 年初']},at='xincheng',side=['cao','other'],who=['simayi','mengda'],src=['ewMengDa'],
 t=['Sima Yi crushes Meng Da','司馬懿斬孟達'],
 d=['Meng Da, who had gone over to Wei after Guan Yu\'s fall, plans to switch back to Shu. Sima Yi marches from Wan without waiting for orders, covering the distance in eight days, takes Xincheng after a siege of sixteen days and beheads Meng Da before Shu or Wu can help.','在關羽敗亡後投降曹魏的孟達，打算再回歸蜀漢。司馬懿不等朝廷命令就從宛城出兵，八天趕到，圍城十六天攻下新城，在蜀、吳援軍到達前斬殺孟達。'],
 r=[R(['wan','xincheng'],'cao','simayi')])

ev('chencang',id='shiting228',ph='zhuge',date={'y':228,'note':['autumn','秋']},at='shiting',side=['sun','cao'],who=['luxun','caoxiu'],src=['ewShiting'],
 t=['Battle of Shiting','石亭之戰'],
 d=['The Wu official Zhou Fang sends Cao Xiu letters pretending he will defect, even cutting off his hair to show sincerity. Cao Xiu marches deep into Wu territory with 100,000 men, and Lu Xun ambushes him at Shiting. Cao Xiu escapes only because reinforcements hold the pass behind him, and dies soon after.','東吳鄱陽太守周魴寫信向曹休詐降，甚至剪髮表示誠意。曹休率十萬大軍深入吳境，在石亭遭陸遜伏擊。靠後方援軍守住隘口才得以逃脫，不久病死。'],
 r=[R(['shouchun','hefei','shiting'],'cao','caoxiu'),R(['wuchang','shiting'],'sun','luxun')])

ev('shiting228',id='wudu229',ph='zhuge',date={'y':229,'note':['spring','春']},at='xiabian',side=['liubei','cao'],who=['chenshi','zhugeliang'],src=['ewNorth'],
 t=['Shu takes Wudu and Yinping','第三次北伐：取武都、陰平'],
 d=['In his third expedition, Zhuge Liang sends Chen Shi to take the commanderies of Wudu and Yinping, and leads a force to block the Wei general Guo Huai, who withdraws. It is a modest gain, but it secures Hanzhong\'s western flank, and Liu Shan restores Zhuge Liang to the post of chancellor that he gave up after Jieting.','第三次北伐時，諸葛亮派陳式攻取武都、陰平二郡，自己率軍牽制魏將郭淮，郭淮退兵。戰果不大，但鞏固了漢中西翼。劉禪恢復諸葛亮在街亭之敗後自請辭去的丞相之位。'],
 r=[R(['hanzhongc','yangping','xiabian'],'liubei','chenshi'),R(['xiabian','yinping'],'liubei','chenshi')])

ev('wu229',id='ziwu230',ph='zhuge',date={'y':230,'note':['autumn','秋']},at='ziwu',side=['cao','liubei'],who=['caozhen','simayi'],src=['ewZiwu'],
 t=['Wei invades Shu; stopped by rain','子午之役：大雨阻魏軍'],
 d=['Cao Zhen persuades Cao Rui to strike first. He marches south through the Ziwu valley while Sima Yi comes up the Han River and others take the Xie valley. Then it rains for more than thirty days, washing out the mountain roads. The Wei court recalls the armies, and Cao Zhen falls ill and dies the next year.','曹真說服魏明帝曹叡先發制人。他率軍從子午谷南下，司馬懿溯漢水西上，另一路走斜谷。結果大雨連下三十多天，山路斷絕。魏廷下令撤軍，曹真次年病逝。'],
 r=[R(['changan','ziwu',[33.4,108.0]],'cao','caozhen'),R(['wan','xincheng',[32.8,108.6]],'cao','simayi')])

ev('ziwu230',id='mumen231',ph='zhuge',date={'y':231},at='mumen',side=['liubei','cao'],who=['zhugeliang','simayi','zhanghe'],src=['ewNorth'],
 t=['Fourth expedition; Zhang He killed at Mumen','第四次北伐；張郃戰死木門'],
 d=['Zhuge Liang besieges Qishan again, using his new "wooden oxen" to carry supplies. Sima Yi, now in command, avoids open battle. When rain stops the grain from arriving, Zhuge Liang withdraws, and the veteran Wei general Zhang He, ordered to pursue, is shot in the knee at Mumen and dies.','諸葛亮再圍祁山，用新製的「木牛」運糧。改由司馬懿領軍的魏軍避戰不出。後來因雨運糧不繼，諸葛亮撤兵；奉命追擊的魏國老將張郃在木門被射中膝蓋而死。'],
 r=[R(['hanzhongc',[33.6,106.0],'qishan'],'liubei','zhugeliang'),R(['changan','qishan'],'cao','simayi'),R(['qishan','mumen'],'cao','zhanghe')])

ev('mumen231',id='hefei234',ph='zhuge',date={'y':234,'note':['summer','夏']},at='hefei',side=['sun','cao'],who=['sunquan','luxun'],src=['ewHefei234'],
 t=['Wu attacks Hefei in step with Zhuge Liang','孫權配合北伐攻合肥新城'],
 d=['As agreed with Shu, Sun Quan attacks Hefei New City while Zhuge Liang marches on Wuzhang Plains, and Lu Xun moves toward Xiangyang. When Cao Rui comes in person with a relief army, Sun Quan withdraws without taking the city.','依照與蜀漢的約定，孫權在諸葛亮出兵五丈原時進攻合肥新城，陸遜則向襄陽進軍。魏明帝親率援軍到來，孫權未能破城就撤退了。'],
 r=[R(['jianye','ruxu','hefei'],'sun','sunquan'),R(['wuchang',[31.4,113.4],[32.0,112.5]],'sun','luxun')])

ev('wuzhang',id='weiyan234',ph='zhuge',grp='wz234',date={'y':234,'note':['autumn','秋']},at='hanzhongc',side=['liubei'],who=['weiyan','yangyi'],src=['ewWeiYan'],
 t=['After Zhuge Liang: Wei Yan and Yang Yi','魏延與楊儀之爭'],
 d=['Zhuge Liang had ordered a quiet withdrawal. Wei Yan, who wanted to fight on, refuses to serve under the chief clerk Yang Yi, rushes ahead and burns the plank roads behind him. Both send accusing reports to Chengdu. Wei Yan\'s soldiers desert him, and Ma Dai catches and kills him. Yang Yi brings the army home.','諸葛亮遺命悄悄撤軍。主張繼續作戰的魏延不肯受長史楊儀節制，搶先南撤並燒毀身後的棧道。兩人都上表向成都指控對方。魏延部眾逃散，被馬岱追上斬殺，楊儀率大軍返回。'],
 alt={'trad':'fic','d':['The novel adds Zhuge Liang\'s lamp ritual to extend his life, which Wei Yan accidentally knocks over, and a sealed plan that has Ma Dai kill Wei Yan as he shouts "Who dares to kill me?"','小說加上諸葛亮在五丈原點七星燈禳星續命、被魏延闖帳踢翻的情節，以及錦囊妙計：魏延高喊「誰敢殺我」時，馬岱應聲斬之。']},trad='hist',
 r=[R(['wuzhang',[33.7,107.4],'hanzhongc'],'liubei','yangyi'),R(['wuzhang',[33.9,107.2],[33.5,107.1]],'liubei','weiyan')])
# grp the existing wuzhang into wz234 later

ev('liaodong',id='xingshi244',ph='jin',date={'y':244,'note':['spring','春']},at='xingshi',side=['cao','liubei'],who=['caoshuang','wangping'],src=['ewXingshi'],
 t=['Battle of Xingshi','興勢之戰'],
 d=['To build his reputation, the Wei regent Cao Shuang invades Hanzhong through the Luo valley with 60,000–70,000 men. Wang Ping holds the passes at Xingshi with a much smaller force until Fei Yi brings reinforcements. Short of supplies in the mountains, Cao Shuang retreats, losing many men and pack animals.','魏國輔政大臣曹爽為建立聲望，率六、七萬人經駱谷攻漢中。王平以少數兵力據守興勢山隘，直到費禕率援軍趕到。曹爽在山中補給斷絕，只得撤退，損失大批人馬與牲口。'],
 r=[R(['changan',[33.9,108.0],'xingshi'],'cao','caoshuang'),R(['hanzhongc','xingshi'],'liubei','wangping')])

ev('gaoping',id='wangling251',ph='jin',date={'y':251},at='shouchun',side=['cao'],who=['simayi','wangling'],src=['ewShouchun'],
 t=['The first Shouchun rebellion','壽春第一叛：王淩'],
 d=['Wang Ling, commander at Shouchun, plots to replace the young emperor with a prince who could stand up to the Sima family. Sima Yi sails down with an army before he is ready. Wang Ling surrenders and takes poison on the way to the capital. Sima Yi dies later the same year, and his son Sima Shi takes over.','壽春的都督王淩密謀另立能對抗司馬氏的宗室為帝。司馬懿在他準備好之前就率軍沿水路南下，王淩投降，在押往京城途中服毒自盡。同年稍後司馬懿去世，長子司馬師接掌大權。'],
 r=[R(['luoyang',[33.6,115.8],'shouchun'],'cao','simayi')])

ev('wangling251',id='dongxing252',ph='jin',date={'y':252,'label':['Winter 252–253','252 年冬至 253 年初']},at='dongxing',side=['sun','cao'],who=['zhugeke'],src=['ewDongxing'],
 t=['Battle of Dongxing','東興之戰'],
 d=['Sun Quan dies in 252, and Zhuge Ke becomes regent of Wu. Wei sends armies against the Dongxing dyke that Zhuge Ke has just rebuilt. In the snow, the Wu general Ding Feng\'s men strip off their armour and charge with short weapons, routing the Wei troops, many of whom drown when a pontoon bridge collapses.','孫權於 252 年去世，諸葛恪成為東吳輔政大臣。魏軍進攻他剛修好的東興堤。大雪中，吳將丁奉的部下脫去鎧甲，手持短兵衝鋒，擊潰魏軍，浮橋斷裂，魏兵大量溺死。'],
 r=[R(['hefei','dongxing'],'cao',['Hu Zun','胡遵']),R(['jianye','dongxing'],'sun',['zhugeke','dingfeng'])])

ev('dongxing252',id='hefei253',ph='jin',date={'y':253},at='hefei',side=['sun','cao'],who=['zhugeke'],src=['ewHefei253'],
 t=['Zhuge Ke fails at Hefei and is killed','諸葛恪攻合肥失敗被殺'],
 d=['Encouraged by Dongxing, Zhuge Ke leads some 200,000 men against Hefei New City. Its small garrison holds out for months, disease spreads through his camp, and he has to retreat. Back in Jianye he is blamed for the disaster, and that winter Sun Jun has him killed at a banquet.','東興大勝後，諸葛恪率約二十萬人攻打合肥新城。城中守軍雖少卻堅守數月，吳軍營中疫病流行，只得撤退。回到建業後他被追究戰敗之責，當年冬天孫峻在宴席上將他殺害。'],
 r=[R(['jianye','ruxu','hefei'],'sun','zhugeke')])

ev('hefei253',id='guanqiu255',ph='jin',date={'y':255,'note':['early 255','255 年初']},at='shouchun',side=['cao'],who=['guanqiujian','simashi'],src=['ewShouchun'],
 t=['The second Shouchun rebellion','壽春第二叛：毌丘儉'],
 d=['After Sima Shi deposes the emperor Cao Fang, Guanqiu Jian and Wen Qin rise at Shouchun. Sima Shi marches against them although he has just had eye surgery. The rebels are defeated, Guanqiu Jian is killed, and Wen Qin flees to Wu. Sima Shi dies of his eye wound weeks later, and his brother Sima Zhao takes his place.','司馬師廢黜魏帝曹芳後，毌丘儉與文欽在壽春起兵。司馬師剛割除眼瘤，仍帶病親征。叛軍兵敗，毌丘儉被殺，文欽逃往東吳。數週後司馬師因眼疾惡化去世，由弟弟司馬昭接掌大權。'],
 r=[R(['luoyang',[33.4,115.5],'shouchun'],'cao','simashi')])

ev('jiangwei',id='duanggu256',ph='jin',date={'y':256},at='duangu',side=['cao','liubei'],who=['jiangwei','dengai'],src=['ewJiangWei'],
 t=['Battle of Duangu','段谷之戰'],
 d=['A year after his great victory at Didao, Jiang Wei attacks again, but the reinforcements he was promised fail to arrive. Deng Ai, who had seized the high ground in time, defeats him at Duangu. Shu loses many men, and Jiang Wei asks to be demoted.','在狄道大捷的次年，姜維再度北伐，但約好的援軍沒有到。及時搶占高地的鄧艾在段谷擊敗他，蜀軍損失慘重，姜維自請降職。'],
 r=[R(['qishan','duangu'],'liubei','jiangwei'),R(['didao',[34.9,104.6],'duangu'],'cao','dengai')])

ev('duanggu256',id='zhugedan257',ph='jin',date={'y':257,'y2':258},at='shouchun',side=['cao','sun'],who=['zhugedan','simazhao'],src=['ewShouchun'],
 t=['The third Shouchun rebellion','壽春第三叛：諸葛誕'],
 d=['Zhuge Dan rebels at Shouchun and asks Wu for help. Wu sends Wen Qin and a large army into the city. Sima Zhao surrounds Shouchun with some 260,000 men and beats off every Wu relief force. Starving, the defenders quarrel; Zhuge Dan kills Wen Qin, and in early 258 the city falls and Zhuge Dan is killed.','諸葛誕在壽春起兵並向東吳求援，東吳派文欽率大軍入城。司馬昭以約二十六萬人包圍壽春，擊退東吳所有援軍。城中缺糧，守將內鬨，諸葛誕殺了文欽。258 年初壽春陷落，諸葛誕被殺。'],
 r=[R(['luoyang',[33.4,115.5],'shouchun'],'cao','simazhao'),R(['jianye','hefei','shouchun'],'sun',['Wen Qin','文欽'])])

ev('zhugedan257',id='caomao260',ph='jin',date={'y':260},at='luoyang',side=['cao'],who=['caomao','simazhao'],src=['ewCaoMao'],
 t=['Emperor Cao Mao is killed','曹髦之死'],
 d=['The young emperor Cao Mao, tired of being a puppet, tells his ministers, "Everyone on the street knows what Sima Zhao intends," and leads a few hundred palace servants out to attack him. Jia Chong orders his men to stop the emperor, and an officer runs him through with a spear. Sima Zhao blames the officer and puts another puppet, Cao Huan, on the throne.','年輕的魏帝曹髦不甘當傀儡，對大臣說：「司馬昭之心，路人所知也。」率數百名宮中侍從出宮討伐。賈充命部下阻擋，部將成濟一矛刺死皇帝。司馬昭把罪責推給成濟，另立曹奐為帝。'])

ev('shufall',id='zhonghui264',ph='jin',grp='shu263',date={'y':264,'note':['early 264','264 年初']},at='chengdu',side=['cao','liubei'],who=['zhonghui','jiangwei','dengai'],src=['ewZhongHui'],
 t=['Zhong Hui\'s rebellion in Chengdu','鍾會之亂'],
 d=['Zhong Hui has Deng Ai arrested for acting on his own, then, encouraged by Jiang Wei, plans to rule Shu himself. His officers, afraid they will be killed, mutiny. Zhong Hui and Jiang Wei die in the fighting, and Deng Ai is murdered on his way back as a prisoner.','鍾會以專擅之罪逮捕鄧艾，接著在姜維慫恿下打算據蜀自立。部將擔心被殺，發動兵變，鍾會與姜維都死於亂軍中。鄧艾也在被押解途中遇害。'],
 r=[R(['jiange','chengdu'],'cao','zhonghui')])

ev('zhonghui264',id='sunhao264',ph='jin',date={'y':264},at='jianye',side=['sun'],who=['sunhao'],src=['ewSunHao'],
 t=['Sun Hao becomes emperor of Wu','孫皓即位'],
 d=['After the fall of Shu, Wu\'s ministers want an adult ruler and choose Sun Quan\'s grandson Sun Hao. He soon becomes known for cruelty and extravagance, and moves the capital to Wuchang and back again. Wu, now alone against a much larger enemy, is weakened from within.','蜀漢滅亡後，東吳大臣希望擁立年長的君主，選了孫權之孫孫皓。孫皓很快以殘暴奢侈出名，還把都城遷到武昌又遷回來。獨自面對強大敵人的東吳從內部開始衰弱。'])

ev('jin266',id='yanghu269',ph='jin',date={'y':269,'y2':274,'approx':1},at='xiangyang',side=['jin','sun'],who=['yanghu','lukang'],src=['ewYangHu'],
 t=['Yang Hu and Lu Kang face each other','羊祜與陸抗對峙'],
 d=['The Jin commander Yang Hu at Xiangyang and the Wu commander Lu Kang at Jiangling guard the frontier for years. Yang Hu wins over the border people with fair treatment and builds up supplies for a future invasion; Lu Kang keeps the defences strong. The two famously treat each other as honourable opponents: Lu Kang is said to have drunk medicine Yang Hu sent him without fear of poison.','坐鎮襄陽的晉將羊祜與鎮守江陵的吳將陸抗對峙多年。羊祜以德政收攏邊民，囤積糧草準備日後伐吳；陸抗則維持堅固的防線。兩人互相敬重的故事很有名：據說陸抗收到羊祜送來的藥，毫不懷疑有毒就喝下。'])

ev('yanghu269',id='xiling272',ph='jin',date={'y':272},at='xiling',side=['sun','jin'],who=['lukang','yanghu'],src=['ewXiling'],
 t=['Battle of Xiling','西陵之戰'],
 d=['Bu Chan, the Wu commander at Xiling, defects to Jin. Lu Kang quickly surrounds the city with long siege walls, then beats off the Jin relief army under Yang Zhao while Yang Hu\'s attack on Jiangling fails. Xiling is retaken and Bu Chan executed. It is Wu\'s last great victory.','東吳西陵守將步闡投降晉朝。陸抗迅速築起長圍包圍西陵，擊退楊肇率領的晉軍援兵，羊祜進攻江陵也無功而返。陸抗收復西陵，處死步闡。這是東吳最後一場大勝。'],
 r=[R(['jiangling','xiling'],'sun','lukang'),R(['xiangyang',[31.2,111.6],'xiling'],'jin',['Yang Zhao','楊肇']),R(['xiangyang','jiangling'],'jin','yanghu')])
