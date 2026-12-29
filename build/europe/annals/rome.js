const S=require('./rome_ev2.js');const s=(a,b)=>[a,b];const {r}=S;
// ---- why the map changes (added after the reader asked for reasons)
[['nPan','Battle of Panium','帕尼翁之戰'],['nMac','Maccabean Revolt','馬加比起義'],['nMit','Mithridates I of Parthia','米特里達梯一世（安息）'],['nJul',"Julian's Persian expedition",'尤利安遠征波斯'],['nNis','Peace of Nisibis (299)','尼西比斯和約'],['nNed','Battle of Nedao','內道河之戰']].forEach(a=>S.src(...a));
S.pl('samarra',34.2,43.87,'Samarra','薩邁拉','battle');S.pl('nedao',45.0,19.0,'Nedao river (site uncertain)','內道河（地點不明）','battle');S.pl('seleucia',33.09,44.52,'Seleucia on the Tigris','底格里斯河畔塞琉西亞');
S.per('judas','jud','Judas Maccabeus','猶大‧馬加比','?–160 BC','Leader of the Jewish revolt','猶太起義領袖');S.per('mithri1','parth','Mithridates I','米特里達梯一世（安息王）','reigned c. 171–132 BC','King who made Parthia an empire','使安息成為帝國的國王');S.per('julian','emp','Julian','尤利安','331–363','Last pagan emperor','最後一位信奉舊神的皇帝');S.per('ardaric','ger','Ardaric','阿爾達里克','fl. c. 454','King of the Gepids','格皮德人國王');
const G=(f,x)=>Object.fromEntries(x.split(' ').map(k=>['g_'+k,f]));
S.note('africa204','Once he is recalled in 203 BC, his last foothold in the south of Italy returns to Rome.','他於西元前 203 年奉召回國後，南義大利最後的據點也重歸羅馬。');
S.note('cynos197','Further east, the Seleucid king Antiochus III has just taken Judea and its neighbours from Egypt, after winning at Panium in 200 BC.','更東方，塞琉古國王安條克三世剛從埃及手中奪走猶太一帶，他在西元前 200 年於帕尼翁獲勝。',G('seleu','judea'));
S.note('magnesia190','In the north of Italy, the Boii surrender in 191 BC and the Po valley becomes Roman for good.','在義大利北部，波伊人於西元前 191 年投降，波河流域從此歸羅馬。',G('rom','cis'));
S.note('pydna168','The Illyrian king Gentius, his ally, is beaten within a month.','盟友伊利里亞國王根修斯也在一個月內戰敗。');
S.ins('carth149',()=>S.e('maccabees','east',{y:-167,y2:-164},'jerusalem',['jud','seleu'],['judas'],['nMac'],s('The Maccabees revolt','馬加比家族起義'),
 s('King Antiochus IV bans Jewish worship and sets up a pagan altar in the Temple. A priest’s family takes to the hills, and Judas Maccabeus retakes and cleanses the Temple in 164 BC, which Hanukkah celebrates. Fighting goes on for years; by 141 BC his brother Simon rules an independent Judea.','塞琉古國王安條克四世禁止猶太禮儀，並在聖殿設立異教祭壇。一個祭司家族上山起義，猶大‧馬加比於西元前 164 年奪回並潔淨聖殿，光明節即紀念此事。戰事又持續多年，到西元前 141 年，其弟西門已統治獨立的猶太。'),{zoom:[7,10],set:G('jud','judea')}));
S.note('carth146','The coast of Tripoli stays with Rome’s allies, the kings of Numidia, who had won it from Carthage about 162 BC.','的黎波里沿岸則仍歸羅馬盟友努米底亞諸王，他們約在西元前 162 年從迦太基手中取得。');
S.ins('gracchi133',()=>S.e('parthia141','east',{y:-141},'seleucia',['parth','seleu'],['mithri1'],['nMit'],s('The Parthians take Babylonia','安息人奪取巴比倫尼亞'),
 s('While the Seleucid princes fight each other, Mithridates I of Parthia, already master of Iran, rides into Seleucia and is crowned there. The Seleucid king who comes to win it back is taken prisoner. Rome will meet the Parthians at Carrhae.','塞琉古諸王子互相爭鬥時，已掌握伊朗的安息王米特里達梯一世進入塞琉西亞加冕。前來收復失地的塞琉古國王反被俘虜。羅馬日後將在卡萊遇上安息人。'),{zoom:[12,18],r:[r('parth','mithri1',[34.8,48.5],[34.3,46],'seleucia')],set:G('parth','meso')}));
S.note('cimbri101','The southern coast of Gaul had become a Roman province around 120 BC.','高盧南部沿海則在西元前 120 年前後就成為羅馬行省。',{g_cis:null});
S.note('pompey63','Pontus becomes a province with Syria. Metellus conquers Crete in the same years, Cyrene had come to Rome by a king’s will, and Judea keeps its own ruler under Roman supervision.','本都與敘利亞一同設為行省。梅特盧斯也在這幾年征服克里特；昔蘭尼則早由國王遺贈給羅馬；猶太保有自己的統治者，但受羅馬監督。',{g_meso:null,g_judea:null});
S.note('britain55','The Belgae of northern Gaul had submitted to him in 57 BC.','高盧北部的比利時諸部，已於西元前 57 年向他屈服。');
S.note('pharsalus48','Spain had surrendered to Caesar in 49 BC; now Greece and the eastern provinces go over to him as well.','西班牙已在西元前 49 年向凱撒投降，如今希臘與東方各省也改投他。');
S.note('philippi42','The winners share out the empire: Antony takes the East, Octavian most of the West.','勝利者瓜分帝國：安東尼取得東方，屋大維取得西方大部。');
S.events.find(x=>x.id==='cynos197').src.push('nPan');S.events.find(x=>x.id==='tetrarchy293').src.push('nNis');
S.note('jesus30','Judea has been under Roman governors since AD 6; Thrace becomes a province in 46.','猶太自西元 6 年起由羅馬總督管轄，色雷斯則在 46 年成為行省。');
S.note('britain43','In North Africa, Mauretania is annexed after Caligula has had its king killed.','在北非，卡利古拉殺死茅利塔尼亞國王後，該國也遭併吞。');
S.note('tetrarchy293','In 298 Galerius beats the Persians, and by the peace of 299 Rome wins back northern Mesopotamia.','298 年伽列里烏斯擊敗波斯，依 299 年和約，羅馬奪回美索不達米亞北部。');
S.ins('adrian378',()=>S.e('julian363','late',[363,6,26],'samarra',['sas','emp'],['julian'],['nJul'],s('Julian dies in Persia; Mesopotamia is lost','尤利安戰死波斯，羅馬失去美索不達米亞'),
 s('Julian, the last emperor to worship the old gods, marches to the gates of Ctesiphon but cannot take it. On the way back he is killed by a spear near Samarra. His successor Jovian, with a starving army, buys a safe retreat by handing over Nisibis and the lands beyond the Tigris.','最後一位信奉舊神的皇帝尤利安進軍到泰西封城下，卻無法攻取，回程時在薩邁拉附近被長矛刺死。繼任的約維安率領飢餓的軍隊，只好交出尼西比斯與底格里斯河對岸的土地，換取安全撤退。'),{zoom:[12,18],r:[r('emp','julian','antioch','carrhae',[35.1,40.4],'ctesi','samarra')],set:G('sas','meso')}));
{const a=S.events.find(x=>x.id==='adrian378'),b=S.events.find(x=>x.id==='theod395');const m=a.set;delete m.g_meso;b.set=m;delete a.set}
S.note('vandals439','Of the peoples who had entered Spain, the Suebi stay in the north-west; the Visigoths, Rome’s allies in Gaul, take over the rest during the next decades.','進入西班牙的各族中，蘇維匯人留在西北部；羅馬在高盧的盟友西哥德人，則在往後數十年占有其餘地區。');
S.note('catal451','By now the Huns rule Pannonia and Dacia, and the Visigoths, settled in Aquitaine since 418, hold the south-west of Gaul.','此時匈人統治潘諾尼亞與達契亞；418 年起定居亞奎丹的西哥德人，則占有高盧西南部。');
S.ins('sack455',()=>S.e('nedao454','late',{y:454},'nedao',['ger','hun'],['ardaric'],['nNed'],s('The empire of the Huns falls apart','匈人帝國瓦解'),
 s('Attila’s sons quarrel over his peoples like property. Led by Ardaric, king of the Gepids, the subject peoples rise, kill the eldest son, Ellac, and scatter the Huns. Gepids and Ostrogoths settle in the lands along the middle Danube.','阿提拉諸子把臣服的各族當成財產爭奪。在格皮德國王阿爾達里克率領下，各族起兵殺死長子埃拉克，擊散匈人。格皮德人與東哥德人在多瑙河中游定居。'),{zoom:[10,15],set:G('ger','pann dacia')}));
S.note('sack455','The Vandal fleet also takes Sardinia.','汪達爾艦隊也奪取薩丁尼亞。');
S.note('fall476','Little was left to lose: the Vandals had taken Sicily, though Odoacer soon gets most of it back for a yearly tribute; the Visigoths were winning Provence; Pannonia had been given up to the Huns, and the last Romans of Noricum are evacuated in 488.','此時西部已所剩無幾：西西里已遭汪達爾人奪走，奧多亞塞不久以納貢換回大部分；西哥德人正取得普羅旺斯；潘諾尼亞早已讓給匈人，諾里庫姆最後的羅馬居民也在 488 年撤離。',{g_pann:null,g_dacia:null});
S.cite("africa204","Second Punic War","第二次布匿戰爭");
S.cite("magnesia190","Boii (Cisalpine Gaul)","波伊人");
S.cite("pydna168","Gentius","根修斯");
S.cite("carth146","Lepcis Magna (Livius.org)","大萊普提斯","https://www.livius.org/articles/place/lepcis-magna/");
S.cite("cimbri101","Gallia Narbonensis","納博訥高盧");
S.cite("pompey63","Crete and Cyrenaica","克里特與昔蘭尼加");
S.cite("pompey63","Siege of Jerusalem (63 BC)","耶路撒冷圍城");
S.cite("pompey63","Bithynia and Pontus","比提尼亞與本都");
S.cite("pharsalus48","Caesar's civil war","凱撒內戰");
S.cite("philippi42","Second Triumvirate","後三頭同盟");
S.cite("jesus30","Judaea (Roman province)","猶太行省");
S.cite("jesus30","Thracia","色雷斯行省");
S.cite("britain43","Ptolemy of Mauretania","茅利塔尼亞的托勒密");
S.cite("vandals439","Visigothic Kingdom","西哥德王國");
S.cite("catal451","Huns","匈人");
S.cite("catal451","Visigothic Kingdom","西哥德王國");
S.cite("sack455","Gaiseric","蓋薩里克");
S.cite("fall476","Odoacer","奧多亞塞");
S.cite("fall476","Euric","尤里克");
S.cite("fall476","Gaiseric","蓋薩里克");
// ---- end
S.write('rome',{meta:{title:s('Rome Atlas','羅馬興亡地圖'),short:s('Rome','羅馬'),sub:s('From the Punic Wars to the last western emperor (264 BC – AD 476): campaigns, changing borders, and what ancient historians and later writers say','從布匿戰爭到西羅馬末代皇帝（前 264–476）：戰役路線、版圖變化，以及古代史家與後世作家怎麼說'),accent:'#a3263c'},
map:S.map,groups:{cannae:s('Battle of Cannae','坎尼之戰'),alesia:s('The revolt of 52 BC','前 52 年高盧大起義')},
traditions:{hist:{n:s('History','史實'),short:s('History','史實'),c:'#2f6f8f',d:s('What historians accept, based on Polybius, Livy, Caesar, Tacitus, inscriptions and archaeology, mostly as summarised on English Wikipedia. Disputed points are flagged on the card.','史家依波利比烏斯、李維、凱撒、塔西佗等著作與銘文、考古整理的共識，主要依英文維基百科條目彙整。有爭議處會在卡片上註明。')},lit:{n:s('Legend and literature','傳說與文學'),short:s('Legend','傳說'),c:'#b5532d',d:s('Stories that ancient or later writers added and that the evidence does not support, such as Regulus’s torture or the salt on Carthage.','古代或後世作者添加、缺乏證據支持的故事，例如雷古魯斯受刑、迦太基撒鹽。')}},
phases:[['p1','#2c6e8a','First Punic War','第一次布匿戰爭','264–226 BC','前 264–前 226'],['p2','#7a3f98','Hannibal’s war','漢尼拔戰爭','219–202 BC','前 219–前 202'],['east','#b8860b','Master of the Mediterranean','稱霸地中海','197–141 BC','前 197–前 141'],['crisis','#8c4a2f','Crisis of the Republic','共和危機','133–63 BC','前 133–前 63'],['caesar','#c0392b','Caesar to Actium','從凱撒到亞克興','58–30 BC','前 58–前 30'],['empire','#8e1b3a','The Empire','帝國盛世','27 BC – AD 122','前 27–122'],['late','#5a5a6e','Crisis and fall','危機與滅亡','166–476','166–476']].map(p=>({id:p[0],c:p[1],n:[p[2],p[3]],span:[p[4],p[5]]})),
intro:[s('Each event is told first as historians understand it. An orange box shows a legend or a later invention. The famous works on a card say who wrote about the event and what they claimed.','每個事件先講史家理解的經過；傳說或後世杜撰放在橘色框裡。卡片上的「名著」欄列出誰寫過這件事、怎麼說。'),s('Almost all our sources are Roman or Greek. Carthage, Gaul and the Germanic peoples left no history of their own, so their side is missing or told by their enemies.','現存史料幾乎都出自羅馬人與希臘人。迦太基、高盧與日耳曼人沒有留下自己的史書，他們的立場不是缺席，就是由敵人代述。')],
caveats:[s('Regions are rough areas with one owner each. Provinces were often created years after a conquest, and client kingdoms are simplified. Changes between two events are shown at the nearest event.','區域只是大概範圍，每區只標一個控制者。行省往往在征服多年後才設立，附庸王國也經過簡化；兩個事件之間的變化併入最近的事件。'),s('Ancient army sizes and casualties are often exaggerated. Where possible the cards give modern estimates.','古代史料的兵力與傷亡常有誇大，卡片盡量採用現代估計。'),s('Squares with one character are labels, not historical flags.','單字方旗只是標示，不是歷史旗幟。'),s('Quotations come from published English translations; the Chinese versions are our own renderings of them. Where only the gist is given, no quotation marks are used.','引文取自已出版的英譯本，中文為本圖自譯；只寫大意的地方不加引文框。'),s('Dates before Caesar’s calendar reform (45 BC) follow the traditional Roman date and may be off by weeks or months.','凱撒改曆（前 45 年）以前的日期沿用傳統羅馬曆，與實際季節可能相差數週到數月。')],
power:{title:s('Why Rome rose and fell','羅馬為何興起又衰落'),body:[s('Rome lost battles as often as its enemies did, but it could replace its armies. Its Italian allies supplied soldiers instead of tribute, and defeated peoples could in time become citizens.','羅馬打敗仗的次數不比敵人少，但它有能力重建軍隊。義大利同盟以兵員代替貢金，被征服者日後也能成為公民。'),s('Conquest then broke the Republic: soldiers looked to their generals for land and pay. Augustus solved this by becoming the only general. When the frontier had to be defended on several sides at once, and tax lands such as Africa were lost, the western half could no longer pay its army.','征服也拖垮了共和：士兵只向將領要土地與薪餉。奧古斯都的辦法是讓自己成為唯一的將領。等到邊境必須同時多面防守，又失去非洲等稅源之後，西部再也養不起軍隊。')]}
},process.argv[2]);
