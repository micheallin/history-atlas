"""Events 1853 to January 1868."""
from base import *
ev('perry','open',(1853,7,8),'uraga',['foreign','tokugawa'],['perry'],['perryx','bakumatsu'],
 ['The black ships arrive','黑船來航'],
 ["Commodore Perry anchors off Uraga with four warships, two of them steamers. He refuses to deal with junior officials, and on 14 July he lands at Kurihama with about 250 men to hand over a letter from the American president, promising to return for an answer. The shogunate cannot resist and asks the lords for their opinions, which opens national politics to people it had always kept out.","美國海軍准將培里率四艘軍艦（其中兩艘是蒸汽船）停泊浦賀外海。他拒絕和低階官員打交道，7 月 14 日帶約 250 人在久里濱登陸，遞交美國總統國書，並表明會再回來聽答覆。幕府無力抵抗，轉而徵詢諸大名意見，等於把一向被排除在外的人請進了國政。"],
 r=[r('foreign','perry',[34.3,139.6],[34.95,139.7],'uraga')],zoom=[0.8,1.0],units=[u(35.25,139.76,'foreign',"Perry's four ships",'培里的四艘軍艦'),u(35.215,139.71,'foreign','Landing, 14 July','7 月 14 日登陸'),u(35.685,139.753,'tokugawa','Edo','江戶')],
 unc=["Perry is said to have sent a white flag with a note telling the Japanese to use it to ask for peace if they chose war. The note's authenticity is debated.","相傳培里曾送上白旗並附信說，若選擇開戰，可用它來求和。這封信的真偽有爭議。"],
 works=[wk(DAWN,TOSON,["The novel sees these years from Magome, a post town in the mountains on the Kiso road, far from the ships and the statesmen. It opens with one of the best-known lines in modern Japanese fiction.","小說從木曾路山中的驛站馬籠看這個時代，遠離黑船與政治人物。開頭這一句是日本近代小說最有名的句子之一。"],uD,["The entire Kisoji is in the mountains.","木曾路全在山中。（木曾路はすべて山の中である）"])])
ev('kanagawa','open',(1854,3,31),'yokohama',['foreign','tokugawa'],['perry'],['perryx','bakumatsu'],
 ['Treaty of Kanagawa','日美和親條約'],
 ["Perry returns in February with a larger squadron, eventually nine ships. The Convention of Kanagawa opens Shimoda and Hakodate to American ships and allows a consul at Shimoda. Britain and Russia soon obtain treaties of their own. More than two centuries of tightly limited foreign contact are over.","培里在 2 月率更大的艦隊回來，最後增加到九艘。《日美和親條約》開放下田與箱館讓美國船停靠，並允許在下田設領事。英、俄隨後也取得條約，兩百多年的鎖國就此結束。"],
 r=[r('foreign','perry','uraga','yokohama')],
 works=[wk(['Narrative of the Expedition of an American Squadron to the China Seas and Japan (1856)','《培里艦隊遠征記》（美國官方報告，1856）'],['US Navy, from the records of Matthew C. Perry','美國海軍，依培里的紀錄編成'],["The American side of the story. It shows Japanese officials pressing again and again to hold the talks at Uraga, farther from Edo, while Perry insisted on coming closer.","美方的說法。書中描寫日本官員一再要求把會談拉回離江戶較遠的浦賀，培里則堅持往內推進。"],'https://library.brown.edu/cds/perry/Perry_Narrative.html',["…their first and last word was perpetually Uraga! Uraga!","他們開口閉口永遠是：浦賀！浦賀！"])])
ev('harris','open',(1858,7,29),'edo',['tokugawa','foreign'],['ii','harris','shoin'],['bakumatsu','restoration'],
 ['The Harris Treaty and the Ansei Purge','通商條約與安政大獄'],
 ["Great Elder Ii Naosuke has a commercial treaty signed with Townsend Harris without the emperor's approval. It opens more ports and puts foreigners under their own consuls' law. Ii then crushes his critics: more than 100 people are punished and eight die, among them the Chōshū teacher Yoshida Shōin, executed in 1859. \"Revere the emperor, expel the barbarians\" becomes a rallying cry against the shogunate.","大老井伊直弼未得天皇敕許，就與哈里斯簽下通商條約，開放更多港口，並承認領事裁判權。井伊接著整肅反對者，一百多人受罰、八人喪命，長州的吉田松陰也在 1859 年被處死。「尊王攘夷」從此成了反幕府的口號。"],
 r=[r('foreign','harris','shimoda',[35.1,139.1],'edo')])
ev('sakurada','open',(1860,3,24),'sakurada',['tokugawa'],['ii'],['sakurada','bakumatsu'],
 ['Assassination outside the Sakurada Gate','櫻田門外之變'],
 ["On a festival morning, 17 rōnin from Mito and one Satsuma samurai attack Ii Naosuke's procession just outside Edo Castle. His escort numbers about 60. Ii is shot in his palanquin and beheaded. The most powerful man in the shogunate has been killed at its front gate.","上巳節早晨，17 名水戶浪士與 1 名薩摩武士在江戶城外襲擊井伊直弼的隊伍，當時護衛約 60 人。井伊在轎中中彈，隨後被斬首。幕府最有權勢的人死在自家門口，威信一落千丈。"],
 unc=["Officials pretended for about a month that Ii was only injured.","幕府對外隱瞞死訊約一個月，只說井伊受傷。"],
 works=[wk(['Sakuradamongai no Hen (novel)','《櫻田門外之變》（桜田門外ノ変，小說）'],['Yoshimura Akira','吉村昭'],["Told from the side of Seki Tetsunosuke, who commanded the attackers on the spot. It follows how Mito's loyalism turned, after this killing, into a movement to overthrow the shogunate.","以襲擊現場指揮者關鐵之介為主角，寫水戶的尊王攘夷思想如何在這次暗殺後走向倒幕運動。"],'https://www.shinchosha.co.jp/book/111733/')])
ev('kazu','open',{'y':1861,'y2':1862},'magome',['tokugawa','court'],['iemochi'],['sakurada'],
 ['Princess Kazu goes east to marry the shogun','和宮下嫁將軍'],
 ["To borrow the court's prestige, the shogunate arranges for Princess Kazu, the emperor's half-sister, to marry the young shogun Iemochi. Her procession travels from Kyoto to Edo by the inland Nakasendō road. This policy of \"uniting court and shogunate\" angers the radicals.","幕府想借朝廷的威望，安排孝明天皇的異母妹和宮下嫁年輕的將軍家茂。送嫁隊伍沿內陸的中山道由京都前往江戶。這種「公武合體」政策激怒了激進派。"],
 r=[r('court',["Princess Kazu's procession",'和宮送嫁隊伍'],'kyoto',[35.35,136.6],'magome',[36.1,138.0],[36.35,138.9],'edo')],
 works=[wk(DAWN,TOSON,["Hanzō, the hero, belongs to the family that runs Magome's post station. In the novel the princess's journey is history itself pouring through a small mountain village.","主角半藏出身馬籠驛站的管理世家。在小說裡，和宮下嫁就是歷史洪流直接湧進一個小山村。"],uD)])
ev('namamugi','open',(1862,9,14),'namamugi',['satsuma','foreign'],['hisamitsu','satow'],['namamugi'],
 ['The Namamugi Incident','生麥事件'],
 ["Shimazu Hisamitsu of Satsuma is travelling with a large retinue when it meets four British riders on the Tōkaidō road. His guards cut at them: the merchant Charles Richardson dies and two men are badly wounded. Britain demands money from the shogunate and from Satsuma, and the trial of the killers.","薩摩的島津久光率大隊人馬行經東海道，遇上四名騎馬的英國人。護衛拔刀砍殺，商人理查森喪命，另兩人重傷。英國向幕府與薩摩索賠，並要求審判凶手。"],
 r=[r('satsuma','hisamitsu','edo','namamugi',[35.25,139.15],'sunpu')],
 works=[wk(['A Diplomat in Japan (memoir, 1921)','《一外交官所見的明治維新》（A Diplomat in Japan，回憶錄，1921）'],['Ernest Satow','薩道義（Ernest Satow）'],["Satow, a young interpreter newly arrived in Japan, records the intense excitement among the foreign merchants and their bold plan to strike back at once.","剛到日本的年輕翻譯官薩道義，記下外國商人群情激憤，以及他們想立刻反擊的大膽計畫。"],'https://gutenberg.org/files/43541/43541-0.txt',["On the 14th September a most barbarous murder was committed on a Shanghai merchant named Richardson.","9 月 14 日，一位名叫理查森的上海商人遭到極其野蠻的殺害。"]),
  wk(['Namamugi Jiken (novel)','《生麥事件》（小說）'],['Yoshimura Akira','吉村昭'],["Follows one roadside killing all the way to war with Britain, and asks why Satsuma then chose to make peace.","從路邊的一場砍殺一路寫到與英國開戰，追問薩摩為何隨後選擇講和。"],'https://www.shinchosha.co.jp/book/111743/')])
ev('strait63','joi',{'y':1863,'m':6,'d':25,'note':['fighting to July','戰鬥延續到 7 月']},'shimonoseki',['choshu','foreign'],['takasugi'],['shimonoseki','bakumatsu'],
 ['Chōshū opens fire on foreign ships','長州砲擊外國船'],
 ["Emperor Kōmei has ordered the foreigners expelled, and Chōshū acts on the deadline. Its guns fire on American, French and Dutch ships in the Shimonoseki Strait. USS Wyoming hits back on 16 July, and a French force lands on 20 July. Takasugi Shinsaku forms the Kiheitai, a militia that takes commoners as well as samurai.","孝明天皇下令攘夷，長州在期限當天就動手，在下關海峽砲擊美、法、荷船隻。7 月 16 日美艦懷俄明號還擊，20 日法軍登陸。高杉晉作組成「奇兵隊」，不分武士平民都能加入。"],
 r=[r('foreign',['McDougal (USS Wyoming)','麥杜格（懷俄明號）'],'yokohama',[34.9,139.6],[33.0,135.5],[32.5,132.4],[33.3,132.1],[33.85,131.4],'shimonoseki')])
ev('kagoshima63','joi',{'y':1863,'m':8,'d':15,'note':['to 17 August','至 8 月 17 日']},'kagoshima',['satsuma','foreign'],['hisamitsu','kuper'],['kagoshima'],
 ['Britain bombards Kagoshima','薩英戰爭'],
 ["Seven British warships under Admiral Kuper come to demand satisfaction for Namamugi. They seize three Satsuma steamers, and fighting breaks out. About 500 houses burn, but the British lose 13 dead, including the flagship's captain, and withdraw without landing. Satsuma pays £25,000 borrowed from the shogunate, never repays it, and begins a friendship with Britain.","庫柏率七艘英國軍艦前來為生麥事件討公道，扣押三艘薩摩汽船後雙方開火。城下約五百戶民宅燒毀，但英軍也有 13 人陣亡，連旗艦艦長都戰死，最後沒有登陸就撤走。薩摩向幕府借兩萬五千英鎊賠款，從未歸還，此後反而與英國交好。"],
 r=[r('foreign','kuper','yokohama',[34.9,139.6],[33.6,137.5],[32.0,133.5],[30.85,131.0],[31.15,130.7],'kagoshima')])
ev('aug18','joi',(1863,9,30),'kyoto',['aizu','satsuma','choshu'],['katamori'],['jAug18'],
 ['Chōshū is thrown out of Kyoto','八一八政變'],
 ["Aizu and Satsuma, with moderate courtiers, take control of the palace and strip Chōshū of its guard post. Aizu brings about 1,800 men and Satsuma about 150. Seven radical nobles, including Sanjō Sanetomi, leave with more than 1,000 Chōshū troops. Satsuma and Chōshū are now bitter enemies.","會津與薩摩聯合朝中穩健派控制御所，解除長州的宮門警備。會津出兵約 1,800 人，薩摩約 150 人。三條實美等七位激進公卿隨一千多名長州兵離京，史稱「七卿落難」。薩摩與長州從此結下深仇。"],
 r=[r('choshu',['Seven nobles and Chōshū troops','七卿與長州軍'],'kyoto',[34.72,135.2],[34.6,134.3],[34.25,133.2],[33.9,132.0],'yamaguchi')])
ev('tengu','joi',{'y':1864,'m':5,'y2':1865},'tsukuba',['other','tokugawa'],['takeda','yoshinobu'],['mito','jTengu'],
 ['The Tengu party marches west','天狗黨西上'],
 ["Mito radicals rise at Mount Tsukuba on 2 May 1864 to force the expulsion of foreigners. After a civil war at home, about a thousand of them march west under Takeda Kōunsai. They fight their way through Shimonita and Wada Pass and cross the mountains in winter, but the army sent against them is under Yoshinobu, himself a son of Mito. They surrender in January 1865 and about 350 are beheaded.","水戶激進派 1864 年 5 月 2 日在筑波山舉兵，要求攘夷。藩內內戰之後，約千人由武田耕雲齋率領西上，在下仁田、和田峠接連突圍，又在寒冬翻山越嶺，前來討伐的卻是出身水戶的慶喜。1865 年 1 月投降後，約三百五十人被斬首。"],
 r=[r('other','takeda','tsukuba','mito',[36.75,140.35],[36.5,139.4],'shimonita','wada','magome',[35.49,136.57],[35.77,136.45],'tsuruga')],
 unc=["The number executed is given as 352 or 353.","處決人數有 352 與 353 兩種記載。"],
 works=[wk(DAWN,TOSON,["The marchers pass through Magome. The novel notes their discipline: they paid the post towns for what they used.","隊伍途經馬籠。小說寫到他們紀律嚴明，沿途費用都照付給驛站。"],JA+q('天狗党の乱'))])
ev('ikedaya','joi',(1864,7,8),'ikedaya',['tokugawa','aizu','choshu'],['kondo','hijikata','katamori'],['shinsengumi','jIkedaya'],
 ['The Shinsengumi raid the Ikedaya','池田屋事件'],
 ["The Shinsengumi, swordsmen policing Kyoto under Aizu, hunt for loyalist plotters. Around ten at night Kondō Isami finds them at the Ikedaya inn and goes in with five to ten men. By the unit's own claim nine are killed and four arrested. The raid makes the Shinsengumi famous and pushes Chōshū toward open war.","新選組是在會津藩手下維持京都治安的劍客集團。當晚十點左右，近藤勇在池田屋找到聚會的尊攘志士，只帶五到十人就衝進去。據新選組自己的說法，斬殺九人、逮捕四人。新選組一戰成名，長州則被逼向開戰。"],
 alt=dict(trad='legend',d=["The familiar version says the raid stopped a plot to burn Kyoto and carry off the emperor, and that the spy Yamazaki Susumu slipped in disguised as a medicine seller. The plot appears only in shogunate-side records, and the disguise comes from Shiba's novel Ryōma ga Yuku.","大家熟悉的版本說，這次突襲阻止了火燒京都、劫走天皇的陰謀，密探山崎烝還事先扮成賣藥郎潛入。其實陰謀只見於幕府方的紀錄，扮裝潛入的情節則出自司馬的小說《龍馬行》。"]),
 works=[wk(KEN,SHIBA,["Makes Hijikata, until then in Kondō's shadow, the hero. Fans treat it as the bible of Shinsengumi fiction.","把原本活在近藤陰影下的土方寫成主角。書迷視之為新選組小說的聖經。"],uK),
  wk(['Shinsengumi Shimatsuki (1928)','《新選組始末記》（1928）'],['Shimozawa Kan','子母澤寬'],["Before this book the Shinsengumi were usually remembered as villains, or as fools who resisted the Restoration. It began to turn that view around.","在這本書之前，新選組多半被當成惡徒，或是抗拒維新的傻瓜。是它開始扭轉世人的看法。"],EN+'Shinsengumi')])
ev('kinmon','joi',(1864,8,20),'kyoto',['choshu','aizu','satsuma','tokugawa'],['katamori','saigoT','yoshinobu'],['kinmon'],
 ['Battle at the palace gates','禁門之變'],
 ["A Chōshū army of about 3,000 tries to force its way back to court. It attacks the Hamaguri Gate, held by Aizu, and Satsuma troops come to Aizu's aid. Chōshū is beaten, and fires destroy some 28,000 houses. Having fought its way to the palace, Chōshū is declared an enemy of the court.","長州派約三千人上京，想奪回朝中地位，猛攻會津守衛的蛤御門，薩摩軍趕來支援會津。長州戰敗，京都約兩萬八千戶房屋毀於大火。因為打到御所門口，長州被定為「朝敵」。"],
 r=[r('choshu',['Chōshū army','長州軍'],[35.016,135.675],[35.02,135.72],'kyoto')],zoom=[0.13,0.17],
 units=[u(35.0235,135.7575,'aizu','Aizu at the Hamaguri Gate','會津守蛤御門'),u(35.031,135.762,'satsuma','Satsuma reinforcements','薩摩援軍'),u(35.016,135.675,'choshu','Chōshū from Tenryū-ji','長州軍（天龍寺）'),u(34.935,135.76,'choshu','Chōshū from Fushimi','長州軍（伏見）')])
ev('strait64','joi',{'y':1864,'m':9,'d':5,'note':['peace on 8 September','9 月 8 日停戰']},'shimonoseki',['foreign','choshu'],['kuper','takasugi','satow'],['shimonoseki'],
 ['Four nations bombard Shimonoseki','四國艦隊砲擊下關'],
 ["Ships of Britain, France, the Netherlands and the United States silence Chōshū's batteries. Takasugi Shinsaku negotiates peace, and a $3 million indemnity falls on the shogunate. After Satsuma, Chōshū too has learned that the foreigners cannot simply be driven out.","英、法、荷、美聯合艦隊壓制長州砲台。高杉晉作出面談和，三百萬美元的賠款則落到幕府頭上。繼薩摩之後，長州也明白外國人不是說趕就能趕走的。"],
 r=[r('foreign','kuper','yokohama',[34.9,139.6],[33.0,135.5],[32.5,132.4],[33.3,132.1],[33.85,131.4],'shimonoseki')])
ev('choshu1','joi',{'y':1864,'m':11,'note':['army dismissed January 1865','1865 年 1 月撤兵']},'hiroshima',['tokugawa','choshu'],['saigoT'],['jChoshu','bakumatsu'],
 ['First Chōshū expedition','第一次長州征討'],
 ["The court orders Chōshū punished, and an army of many domains gathers under Tokugawa Yoshikatsu of Owari. It never has to fight: three senior Chōshū retainers commit seppuku, the lords apologise and the army is dismissed.","朝廷下令追討長州，諸藩聯軍由尾張的德川慶勝統率集結，但並未真正開戰。長州三位家老切腹，藩主父子謝罪，大軍隨即解散。"],
 r=[r('tokugawa',['Tokugawa Yoshikatsu','德川慶勝'],'osaka',[34.8,134.6],[34.65,133.7],'hiroshima')])
ev('kozanji','joi',(1865,1,12),'kozanji',['choshu'],['takasugi','yamagata'],['jKozanji','restoration'],
 ['Takasugi takes Chōshū back','高杉晉作功山寺舉兵'],
 ["Takasugi rises at Kōzan-ji temple with only about 80 men and raids the domain's office at Shimonoseki. The Kiheitai and other militias join in, win at Ōda and Edō, and by March the anti-shogunate party again runs Chōshū.","高杉在功山寺起事時身邊只有約八十人，先襲擊下關的藩廳機構。奇兵隊等諸隊隨後加入，在大田、繪堂獲勝，到 3 月反幕派重新掌握長州。"],
 zoom=[0.7,0.9],units=[u(33.998,130.985,'choshu','Takasugi rises','高杉起事'),u(34.22,131.32,'choshu','Kiheitai wins','奇兵隊獲勝')],
 r=[r('choshu','takasugi','kozanji','shimonoseki'),r('choshu',['Kiheitai and other militias','奇兵隊等諸隊'],'shimonoseki',[34.08,131.15],'odaedo','hagi')],
 works=[wk(['Yo ni Sumu Hibi (novel, 1969–1970)','《世間漫長的日子》（世に棲む日日，小說，1969–1970）'],SHIBA,["A novel in two halves: first the teacher Yoshida Shōin, then his pupil Takasugi, founder of the Kiheitai and fighter against the shogunate.","小說分前後兩部：先寫老師吉田松陰，再寫學生高杉晉作如何創立奇兵隊、投身倒幕。"],JA+q('世に棲む日日'))])
ev('satcho','joi',(1866,3,7),'kyoto',['satsuma','choshu','tosa'],['saigoT','kido','ryoma','nakaoka','okubo'],['jSatcho','satcho','ryoma'],
 ['The Satsuma–Chōshū alliance','薩長同盟'],
 ["In Kyoto the two enemies come to terms. Satsuma's Saigō Takamori and Komatsu Tatewaki promise Kido Takayoshi of Chōshū that if war comes they will send troops to Kyoto and Osaka, and that they will work to clear Chōshū's name. Sakamoto Ryōma and Nakaoka Shintarō have acted as go-betweens. Days later shogunate agents attack Ryōma at the Teradaya inn, and he escapes.","兩個死對頭在京都談成合作。薩摩的西鄉隆盛、小松帶刀向長州的木戶孝允承諾，一旦開戰會派兵到京坂，並設法替長州洗刷罪名。居中牽線的是坂本龍馬與中岡慎太郎。幾天後龍馬在寺田屋遭幕吏襲擊，僥倖逃脫。"],
 alt=dict(trad='legend',d=["Popular memory makes the alliance almost entirely Ryōma's work. Records show him as a trusted go-between who confirmed Kido's written summary on the back of the letter, but Komatsu's part is judged at least as important, and Nakaoka mediated too.","一般印象把同盟幾乎全算成龍馬的功勞。史料中的他是受雙方信任的中間人，在木戶寫下六條內容的書信背面簽名確認；但小松帶刀的角色被認為至少同樣重要，中岡也一直居中奔走。"]),
 unc=["No minutes were kept, and dates a few days either way have been proposed. Historians disagree on whether the pact already aimed to overthrow the shogunate.","會談沒有留下紀錄，日期另有前後幾天的說法。盟約當時是否已以倒幕為目標，史家看法不一。"],
 r=[r('choshu','kido','yamaguchi',[33.9,132.0],[34.25,133.2],[34.6,134.3],'osaka','kyoto')],
 works=[wk(RYO,SHIBA,["The great scene of the novel: each side is too proud to speak first, until Ryōma turns on Saigō and shames him into the pact. The popular image of Ryōma owes much to this book.","全書的高潮：兩邊都拉不下臉先開口，直到龍馬當面責備西鄉，盟約才成立。今天大眾心中的龍馬形象，多半來自這部小說。"],'https://booklive.jp/review/list/title_id/211678/vol_no/006',["Isn't Chōshū to be pitied?","長州不是太可憐了嗎？（長州が可哀そうではないか）"])])
ev('four1','joi',(1866,7,18),'suooshima',['tokugawa','choshu'],['takasugi'],['choshu2','jChoshu'],
 ['Second Chōshū expedition: the island','四境戰爭：大島口'],
 ["The shogunate attacks Chōshū again. Its warships open fire and its troops land on Suō-Ōshima. Within days Chōshū militia land by night and take the island back. Chōshū has about 4,000 men against a coalition put at 100,000 or more.","幕府再度出兵長州，軍艦先行砲擊，部隊登陸周防大島；幾天後長州諸隊趁夜登陸奪回全島。長州兵力約四千，對手號稱十萬以上。"],
 grp='four',r=[r('tokugawa',['Shogunate and Matsuyama troops','幕府軍與松山藩兵'],[33.9,132.65],'suooshima'),r('choshu',['Second Kiheitai','第二奇兵隊'],[33.95,132.05],'suooshima')],zoom=[0.6,0.8],
 units=[u(33.9,132.33,'tokugawa','Shogunate landing','幕府軍登陸'),u(33.95,132.09,'choshu','Chōshū counter-landing','長州軍反攻登陸')])
ev('four2','joi',{'y':1866,'m':7,'d':27,'note':['and the weeks after','及其後數週']},'hamada',['choshu','tokugawa'],['omura'],['jChoshu'],
 ['Second Chōshū expedition: the eastern roads','四境戰爭：藝州口與石州口'],
 ["On the Hiroshima road, Hikone and Takada troops are shattered at the Oze River, then the front settles into stalemate. On the Sea of Japan side Ōmura Masujirō leads his men through neutral Tsuwano and takes Hamada, whose lord, a brother of Yoshinobu, flees as the castle burns.","在廣島方面，彥根、高田藩兵在小瀨川幾乎被殲滅，之後戰線僵持。在日本海側，大村益次郎率軍穿過中立的津和野藩攻下濱田，藩主（慶喜的弟弟）棄城而逃，城池焚毀。"],
 grp='four',r=[r('tokugawa',['Hikone and Takada troops','彥根、高田藩兵'],'hiroshima','ozegawa'),r('choshu','omura','hagi',[34.47,131.77],'hamada')],set={'hamadaR':'choshu'},
 unc=["The sources used here do not agree clearly on the month Hamada Castle fell, so no exact day is given.","濱田城陷落的月份，本圖所用資料記載不夠明確，因此不標確切日期。"])
ev('four3','joi',{'y':1866,'m':7,'d':28,'note':['Kokura burned 9 September','9 月 9 日小倉城焚毀']},'kokura',['choshu','tokugawa'],['takasugi','yamagata','iemochi'],['jChoshu'],
 ['Second Chōshū expedition: across the strait','四境戰爭：小倉口'],
 ["Chōshū crosses the strait and lands at Tanoura and later Dairi. Kumamoto troops stop it once, then go home, as do the other domains. On 29 August the shogun Iemochi dies at Osaka and the shogunate's commander abandons the front. Kokura burns its own castle and retreats. One domain has beaten the shogunate, and everyone knows it.","長州軍渡過海峽，先後在田野浦、大里登陸。熊本藩兵曾擋住他們，隨後與各藩一起撤兵。8 月 29 日將軍家茂病死大坂，幕府總督離開前線，小倉藩自焚城池後撤退。一個藩打敗了幕府，全日本都看見了。"],
 grp='four',r=[r('choshu','takasugi','shimonoseki',[33.95,130.985],[33.91,130.925],'kokura')],zoom=[0.2,0.26],
 units=[u(33.948,130.99,'choshu','Landing at Tanoura','田野浦登陸'),u(33.905,130.93,'choshu','Landing at Dairi','大里登陸'),u(33.885,130.875,'tokugawa','Kokura Castle burned','小倉城自焚',1)],set={'kokuraR':'choshu'})
ev('succession','fall',{'y':1867,'m':1},'kyoto',['tokugawa','court'],['yoshinobu','meiji'],['restoration','bakumatsu'],
 ['A new shogun and a new emperor','新將軍與新天皇'],
 ["Yoshinobu has become the fifteenth shogun. Weeks later Emperor Kōmei dies. His son Mutsuhito, the future Emperor Meiji, is fourteen. The nobles who want the shogunate gone now have room to act.","慶喜就任第十五代將軍。幾週後孝明天皇去世，繼位的睦仁（後來的明治天皇）才十四歲。想推翻幕府的公卿從此有了活動空間。"])
ev('eight','fall',{'y':1867,'m':7,'approx':1},'nagasaki',['tosa'],['ryoma','yodo'],['jHassaku','ryoma'],
 ["Ryōma's plan for a new government",'坂本龍馬的建國構想'],
 ["Ryōma and Gotō Shōjirō of Tosa sail from Nagasaki for Kyoto. Tosa takes up the idea that the shogun should hand power back peacefully, and its retired lord Yamauchi Yōdō puts it to Yoshinobu. In late 1867 Ryōma sets out his own plan for a new government; two copies in his handwriting survive.","龍馬與土佐的後藤象二郎從長崎乘船前往京都。土佐主張由將軍和平交還政權，由前藩主山內容堂向慶喜提出。1867 年底龍馬寫下自己的新政府綱領，親筆原件有兩份留存至今。"],
 alt=dict(trad='legend',t=['The "Eight Proposals from the Ship"','船中八策'],d=["The story says Ryōma drew up eight famous proposals on board the ship. No original exists, and people who were there never mention it. Research in the 2010s concluded that the text grew out of Meiji-era biographies; the name itself first appears in 1916.","相傳龍馬在船上擬定了著名的「船中八策」。但沒有原件，當事人也從未提過。2010 年代的研究認為，它是明治以後的傳記逐步寫出來的，「船中八策」這個名稱到 1916 年才出現。"]),
 r=[r('tosa','ryoma','nagasaki',[32.6,129.65],[33.4,129.3],[33.9,130.2],'shimonoseki',[33.9,132.0],[34.25,133.2],[34.6,134.3],'osaka','kyoto')])
ev('taisei','fall',(1867,11,9),'nijo',['tokugawa','court','tosa'],['yoshinobu','yodo'],['jYoshinobu','restoration'],
 ['The shogun returns power to the emperor','大政奉還'],
 ["Yoshinobu petitions to hand government back to the court, which accepts the next day. The Tokugawa still hold far more land than anyone else, and he can expect a leading place in whatever replaces the shogunate. At the same moment Satsuma and Chōshū obtain a secret order to overthrow him.","慶喜上表把政權交還朝廷，隔天獲准。德川家的領地仍遠多於任何人，他大可期待在新體制中繼續居首。就在同時，薩摩與長州拿到了討幕的密敕。"],
 unc=["The authenticity of the secret order is contested. English Wikipedia dates the return of power to 8 November.","討幕密敕的真偽有爭議。英文維基把大政奉還記為 11 月 8 日。"],
 works=[wk(SHOG,SHIBA,["A tragedy of talent: a man of clear mind and great energy, feared and hoped for by friend and foe alike, who in the end has to bury the shogunate himself.","才子的悲劇：頭腦清晰、行動力過人，敵我雙方對他又怕又期待，最後卻得親手埋葬幕府。"],'https://books.bunshun.jp/ud/book/num/9784167105655')])
ev('ryomadeath','fall',(1867,12,10),'omiya',['tosa','tokugawa'],['ryoma','nakaoka'],['ryoma'],
 ['Sakamoto Ryōma is murdered','坂本龍馬遇刺'],
 ["Assassins attack Ryōma at the Ōmiya in Kyoto. He dies at 31, and Nakaoka Shintarō dies two days later.","刺客在京都近江屋襲擊龍馬。龍馬身亡，時年 31 歲，中岡慎太郎兩天後不治。"],
 alt=dict(trad='legend',d=["At first the Shinsengumi were blamed, and Kondō Isami was executed on that charge. In 1870 former members of another patrol, the Mimawarigumi, confessed. Who struck the blow has never been proven.","起初眾人都怪新選組，近藤勇更因此罪名被處死。1870 年，另一支治安隊「見迴組」的舊成員供認犯案。真正下手的是誰，始終無法證實。"]))
ev('coup','fall',(1868,1,3),'kyoto',['satsuma','tosa','court','tokugawa'],['iwakura','okubo','saigoT','yodo','yoshinobu','meiji'],['jOsei','restoration'],
 ['The restoration of imperial rule','王政復古大號令'],
 ["Troops of Satsuma, Tosa, Hiroshima, Owari and Echizen seal the palace gates. Iwakura Tomomi and his allies proclaim imperial rule and abolish the shogunate and the regency. That night, over Yamauchi Yōdō's protest, they decide that Yoshinobu must give up his court rank and lands. He withdraws to Osaka Castle.","薩摩、土佐、廣島、尾張、越前五藩的兵封鎖宮門，岩倉具視等人宣布王政復古，廢除幕府與攝政關白。當晚的小御所會議上，他們不顧山內容堂反對，決定要慶喜辭官並交出領地。慶喜退往大坂城。"],
 unc=["The tale of Iwakura silencing Yōdō with a thunderous rebuke first appears in a 1906 biography.","岩倉在會議上厲聲喝斥容堂的故事，最早見於 1906 年的傳記。"],
 r=[r('tokugawa','yoshinobu','nijo',[34.9,135.7],'osaka')],set={'kyotoR':'court'})
