import re
t=open('fix.py').read()
def R(a,b,n=1):
    global t
    assert t.count(a)>=1,a; t=t.replace(a,b,n)
# early
R("Saxony becomes the first Protestant power.","The elector of Saxony shelters Luther, and his land becomes the first home of the Reformation.")
R("薩克森成為首個新教勢力。","薩克森選侯庇護路德，其領地成為宗教改革最早的根據地。")
R("so Russia has no Baltic coast","so Russia has to give up the Baltic coast")
R("Brandenburg, under the “Great Elector”, comes out of the war as a power of its own, so it now gets its own colour.","Brandenburg, which already rules the duchy of Prussia, gains eastern Pomerania, so from here on it has its own colour.")
R("布蘭登堡在「大選侯」治下崛起為獨立強權，因此改用自己的顏色。","已統治普魯士公國的布蘭登堡又取得東波美拉尼亞，圖上從此改用自己的顏色。")
R("Corsica has driven out Genoa and governs itself","Most of Corsica has broken away from Genoa and governs itself")
R("科西嘉趕走熱那亞，在","科西嘉大部分地區已脫離熱那亞，在")
# franks
R("Much of Armenia comes under the emperor too.","Within a few years Armenia, long split with Persia, is united under a prince loyal to the emperor.")
R("亞美尼亞大部分也歸皇帝控制。","數年內，原本由波斯與拜占庭分治的亞美尼亞，也統一在效忠皇帝的親王之下。")
R("In 759 he also takes Narbonne, the last Muslim base in Gaul.","In 759 he also takes Narbonne and with it Septimania, Muslim-held since about 719.")
R("759 年，他又攻下穆斯林在高盧最後的據點納博訥。","759 年，他又攻下納博訥，取得穆斯林自 719 年前後占有的塞普提曼尼亞。")
R("In Spain the kings of Asturias are pushing south towards León.","In Spain the kings of Asturias are pushing south; within a generation they resettle the deserted city of León.")
R("在西班牙，阿斯圖里亞斯國王正向南推進到萊昂一帶。","在西班牙，阿斯圖里亞斯國王正向南推進，一代人之內就重新移民荒廢的萊昂城。")
R("The Croats, by now free of the Franks, have a kingdom of their own.","The Croats, by now free of the Franks, have a duchy of their own, which becomes a kingdom about 925.")
R("克羅埃西亞人此時已脫離法蘭克人，自成王國。","克羅埃西亞人此時已脫離法蘭克人，自成公國，約 925 年升格為王國。")
R("He has taken over the Italian kingdom, and the duke of Bohemia pays him homage.","The duke of Bohemia made peace with him in 950, and in 952 the king of Italy accepted him as overlord.")
R("此時他已掌握義大利王國，波希米亞公爵也向他臣服。","波希米亞公爵已於 950 年與他議和，義大利國王也在 952 年奉他為宗主。")
R("and Armenian kings hand over their countries one after another, Ani last in 1045","and Armenian kings hand over their countries: Vaspurakan in 1021, Ani in 1045")
R("亞美尼亞諸王則陸續獻出國土，最後是 1045 年的阿尼。","亞美尼亞諸王則陸續獻出國土，1021 年是瓦斯普拉坎，1045 年是阿尼。")
R("The last town, Noto, yields in 1091.","By about 1090 the whole island is theirs.")
R("最後一座城市諾托在 1091 年歸順。","約 1090 年，全島都歸他們所有。")
# hundred
R("Ponthieu, on the Channel, opens its gates within days, and one southern town after another goes over to France.","Ponthieu, on the Channel, is taken in April 1369. The people of Aquitaine, angry at the Black Prince’s taxes, have appealed to the French king.")
R("海峽邊的蓬蒂厄幾天內就開城，南方城鎮也接連倒向法國。","海峽邊的蓬蒂厄在 1369 年 4 月被攻下。亞奎丹人不滿黑太子徵稅，已向法國國王申訴。")
R("now hold the king, the capital and most of Champagne.","now hold the king and the capital, as well as Troyes and Reims in Champagne.")
R("控制了國王、首都與香檳大部分地區。","控制了國王與首都，以及香檳的特魯瓦與蘭斯。")
R("During the next year they overrun Maine.","By 1427 much of Maine is in their hands.")
R("接下來一年，他們攻占曼恩。","到 1427 年，曼恩大部分已落入他們手中。")
# napoleon
R("The conquered lands become sister republics, and Piedmont is annexed soon after.","The conquered lands become “sister republics”. Piedmont follows in 1798 and is annexed to France in 1802.")
R("征服地改建為「姊妹共和國」，皮埃蒙特不久也遭併吞。","征服地改建為「姊妹共和國」。皮埃蒙特 1798 年也步上後塵，1802 年併入法國。")
R("Joseph has to leave Madrid after eleven days.","Joseph, who entered Madrid on 20 July, has to leave it about ten days later.")
R("約瑟夫入主馬德里僅十一天就得撤離。","約瑟夫 7 月 20 日才進入馬德里，約十天後就得撤離。")
R("In Catalonia the French, long shut up in Barcelona, gain the upper hand.","In Catalonia another French army beats the Spaniards in December and frees the garrison shut up in Barcelona.")
R("在加泰隆尼亞，久困巴塞隆納的法軍也取得上風。","在加泰隆尼亞，另一支法軍也於 12 月擊敗西班牙軍，替受困巴塞隆納的守軍解圍。")
R("the Austrians return to Tyrol and the Adriatic, and allied troops march through Switzerland in December. Saxony and the north-west are under allied occupation for now.","the Austrians win back the Adriatic coast and, in 1814, Tyrol, and allied troops march through Switzerland in December. The kingdom of Westphalia collapses, and Saxony gets a Russian governor.")
R("奧地利重返提洛與亞得里亞海岸，聯軍 12 月穿越瑞士。薩克森與西北部暫由聯軍占領。","奧地利收復亞得里亞海岸，1814 年又收回提洛，聯軍 12 月穿越瑞士。威斯伐倫王國瓦解，薩克森由俄國總督管理。")
R("the Russians have held Warsaw since February","the Russians have held most of the duchy of Warsaw since early in the year")
R("華沙自 2 月起已被俄軍占領","華沙公國大部分地區年初就已被俄軍占領")
R("In January Denmark, his last loyal ally, had to give Norway to Sweden.","In January Denmark, which had sided with him, had to give Norway to Sweden.")
R("始終忠於拿破崙的丹麥，則在 1 月","與拿破崙結盟的丹麥，則在 1 月")
# rome
R("Without him the south of Italy returns to Rome.","Once he is recalled in 203 BC, his last foothold in the south of Italy returns to Rome.")
R("他一離開，南義大利便重歸羅馬。","他於西元前 203 年奉召回國後，南義大利最後的據點也重歸羅馬。")
R("The Numidian kings, Rome’s allies, keep the coast of Tripoli, which they had taken from Carthage.","The coast of Tripoli stays with Rome’s allies, the kings of Numidia, who had won it from Carthage about 162 BC.")
R("羅馬盟友努米底亞諸王，則保有從迦太基奪來的的黎波里沿岸。","的黎波里沿岸則仍歸羅馬盟友努米底亞諸王，他們約在西元前 162 年從迦太基手中取得。")
R("settled in Aquitaine since 418, are the strongest power in Gaul.","settled in Aquitaine since 418, hold the south-west of Gaul.")
R("則是高盧最強的勢力。","則占有高盧西南部。")
R("the Vandals had taken Sicily, the Visigoths were seizing Provence, and the Danube provinces were giving up one by one.","the Vandals had taken Sicily, though Odoacer soon gets most of it back for a yearly tribute; the Visigoths were winning Provence; Pannonia had been given up to the Huns, and the last Romans of Noricum are evacuated in 488.")
R("西西里已遭汪達爾人奪走，西哥德人正攻占普羅旺斯，多瑙河各省也陸續放棄。","西西里已遭汪達爾人奪走，奧多亞塞不久以納貢換回大部分；西哥德人正取得普羅旺斯；潘諾尼亞早已讓給匈人，諾里庫姆最後的羅馬居民也在 488 年撤離。")
# citations
C={
'early.js':[('worms1521','Electorate of Saxony','薩克森選侯國'),('kazan1552','Siege of Smolensk (1514)','1514 年斯摩棱斯克圍城'),('mohacs','Eastern Hungarian Kingdom','東匈牙利王國'),('augsburg','Lutheranism','路德宗'),('augsburg','Franche-Comté','弗朗什—孔泰'),('augsburg','Alsace','亞爾薩斯'),('malta1565','Livonian Order','立窩尼亞騎士團'),('moscow1612','Siege of Smolensk (1609–1611)','1609–1611 年斯摩棱斯克圍城'),('moscow1612','Ingrian War','英格利亞戰爭'),('defen','Bohemian Revolt','波希米亞起義'),('magdeburg','Polish–Swedish War (1626–1629)','波蘭—瑞典戰爭（1626–1629）'),('westph',"Thirty Years' War",'三十年戰爭'),('khmel','Duchy of Prussia','普魯士公國'),('khmel','Treaty of Roskilde','羅斯基勒條約'),('port1580','Portuguese Restoration War',None),('james1603','Union of the Crowns','英蘇王位聯合'),('poltava','Treaty of Stockholm (Great Northern War)','斯德哥爾摩條約'),('naples1734','Treaty of The Hague (1720)','海牙條約（1720）'),('naples1503','Treaty of Granada (1500)','格拉納達條約'),('nancy1477','Mary of Burgundy','勃艮第的瑪麗'),('corsica1769','French conquest of Corsica','法國征服科西嘉')],
'franks.js':[('vouille507','Clovis I','克洛維一世'),('africa533','Vandalic War','汪達爾戰爭'),('gothic536','Theudebert I','提奧德貝爾特一世'),('gothic536','Kingdom of Burgundy','勃艮第王國'),('lomb568','Pannonian Avars','阿瓦爾人'),('nineveh627','Muslim conquest of Armenia','穆斯林征服亞美尼亞'),('yarmuk636','Cyrenaica','昔蘭尼加'),('whitby664','Hen Ogledd','不列顛「舊北方」'),('pepin751','Siege of Narbonne (752–759)','納博訥圍城'),('emperor800','Pax Nicephori','尼基弗魯斯和約'),('pliska811','Krum','克魯姆'),('verdun843','Ordoño I of Asturias','奧多尼奧一世'),('simeon917','Duchy of Croatia','克羅埃西亞公國'),('lech955','Berengar II of Italy','貝倫加爾二世'),('lech955','Boleslaus I, Duke of Bohemia','波列斯拉夫一世'),('kleid1014','Bagratid Armenia','巴格拉提德亞美尼亞'),('kleid1014','Basil II','巴西爾二世'),('manzikert1071','Atsiz ibn Uwaq','阿特西茲'),('palermo1072','Roger I of Sicily','西西里的羅傑一世')],
'hundred.js':[('charles1369','County of Ponthieu','蓬蒂厄伯國'),('charles1369',"Hundred Years' War (1369–1389)",'百年戰爭（1369–1389）'),('rouen1419','Armagnac–Burgundian Civil War','阿馬尼亞克派與勃艮第派內戰'),('rouen1419','March to Reims','進軍蘭斯'),('troyes1420','March to Reims','進軍蘭斯'),('verneuil1424','The Hundred Years War, chapter 10','《百年戰爭》第 10 章','https://erenow.org/postclassical/the-hundred-years-war-england-and-france-at-war-1300-1450/10.php'),('arras1435','Congress of Arras','阿拉斯會議')],
'napoleon.js':[('vendem1795','Left Bank of the Rhine','萊茵河左岸'),('vendem1795','Partitions of Poland','瓜分波蘭'),('italy1796','Sister republic','姊妹共和國'),('italy1796','Piedmont','皮埃蒙特'),('campo1797','Treaty of Campo Formio','坎波福爾米奧條約'),('louisiana','Treaty of Amiens','亞眠條約'),('austerlitz','Peace of Pressburg (1805)','普雷斯堡和約'),('jena','Kingdom of Saxony','薩克森王國'),('jena','War of the Fourth Coalition','第四次反法同盟'),('tilsit','Kingdom of Westphalia','威斯伐倫王國'),('bailen','Capitulation of Madrid (1808)','馬德里投降（1808）'),('corunna','Battle of Molins de Rey','莫林斯—德雷伊之戰'),('wagram','Kingdom of Etruria','伊特魯里亞王國'),('wagram','Kingdom of Holland','荷蘭王國'),('leipzig','Duchy of Warsaw','華沙公國'),('leipzig','Illyrian Provinces','伊利里亞行省'),('leipzig','Campaign in north-east France (1814)','1814 年法國東北戰役'),('leipzig','Nikolai Repnin-Volkonsky','列普寧—沃爾孔斯基'),('paris1814','Treaty of Paris (1814)','巴黎條約（1814）'),('paris1814','Provisional Government of Belgium (1814–1815)','比利時臨時政府'),('vienna','Kingdom of Hanover','漢諾威王國'),('tolentino1815','Joachim Murat','若阿尚‧繆拉')],
'rome.js':[('africa204','Second Punic War','第二次布匿戰爭'),('magnesia190','Boii (Cisalpine Gaul)','波伊人'),('pydna168','Gentius','根修斯'),('carth146','Lepcis Magna (Livius.org)','大萊普提斯','https://www.livius.org/articles/place/lepcis-magna/'),('cimbri101','Gallia Narbonensis','納博訥高盧'),('pompey63','Crete and Cyrenaica','克里特與昔蘭尼加'),('pompey63','Siege of Jerusalem (63 BC)','耶路撒冷圍城'),('pompey63','Bithynia and Pontus','比提尼亞與本都'),('pharsalus48',"Caesar's civil war",'凱撒內戰'),('philippi42','Second Triumvirate','後三頭同盟'),('jesus30','Judaea (Roman province)','猶太行省'),('jesus30','Thracia','色雷斯行省'),('britain43','Ptolemy of Mauretania','茅利塔尼亞的托勒密'),('vandals439','Visigothic Kingdom','西哥德王國'),('catal451','Huns','匈人'),('catal451','Visigothic Kingdom','西哥德王國'),('sack455','Gaiseric','蓋薩里克'),('fall476','Odoacer','奧多亞塞'),('fall476','Euric','尤里克'),('fall476','Gaiseric','蓋薩里克')]}
import json
C['early.js']=[c for c in C['early.js'] if c[2]]
for f,l in C.items():
    code='\n'.join('S.cite(%s);'%(','.join(json.dumps(x,ensure_ascii=False) for x in c)) for c in l)
    i=t.index("patch('%s',"%f); j=t.index('"""',t.index('"""',i)+3)
    t=t[:j].rstrip('\n')+'\n'+code+'\n'+t[j:]
open('fix.py','w').write(t)
L=open('lib.js').read()
L=L.replace(" S.write=(id,A,out)=>{"," // add a source to a card; reuses an existing source with the same address\n S.cite=(id,t,zh,u)=>{const e=S.events.find(x=>x.id===id);if(!e)throw new Error('no event '+id);const url=u||WK(t);let k=Object.keys(S.sources).find(x=>S.sources[x].url===url);if(!k){k='c'+Object.keys(S.sources).length;S.src(k,t,zh,u)}e.src=e.src||[];if(!e.src.includes(k))e.src.push(k)};\n S.write=(id,A,out)=>{",1)
open('lib.js','w').write(L)
