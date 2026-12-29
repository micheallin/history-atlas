import re
def patch(f,code,mark="S.write("):
    t=open(f).read()
    if '// ---- why the map changes' in t: t=re.sub(r'// ---- why the map changes.*?// ---- end\n','',t,flags=re.S)
    i=t.index('\n'+mark)+1
    open(f,'w').write(t[:i]+'// ---- why the map changes (added after the reader asked for reasons)\n'+code.strip()+'\n// ---- end\n'+t[i:])
patch('early.js',r"""
[['nThorn','Second Peace of Thorn (1466)','第二次托倫和約'],['nNancy','Battle of Nancy','南錫之戰'],['nGar','Battle of Garigliano (1503)','加里利亞諾河之戰'],['nGus','Gustav Vasa','古斯塔夫‧瓦薩'],['nSto','Stockholm Bloodbath','斯德哥爾摩慘案'],['nIbe','Iberian Union','伊比利聯盟'],['nJam','James VI and I','詹姆斯一世'],['nRes','Portuguese Restoration War','葡萄牙復國戰爭'],['nAnd','Truce of Andrusovo','安德魯索沃停戰'],['nCan','Siege of Candia','干地亞圍城'],['nKar','Treaty of Karlowitz','卡洛維茨和約'],['nBit','Battle of Bitonto','比通托之戰'],['nCor','Battle of Ponte Novu','蓬特諾伏之戰'],['nCri','Annexation of the Crimean Khanate by the Russian Empire','俄羅斯併吞克里米亞汗國'],['nCyp','Catherine Cornaro','卡特琳娜‧科納羅']].forEach(a=>src(...a));
[['thorn',53.01,18.6,'Thorn (Toruń)','托倫'],['nancy',48.69,6.18,'Nancy','南錫','battle'],['garig',41.23,13.77,'Garigliano river','加里利亞諾河','battle'],['stock',59.33,18.07,'Stockholm','斯德哥爾摩'],['candia',35.34,25.13,'Candia (Heraklion)','干地亞（伊拉克利翁）'],['karlo',45.2,19.93,'Karlowitz','卡洛維茨'],['bitonto',41.11,16.69,'Bitonto','比通托','battle'],['ponte',42.49,9.28,'Ponte Novu','蓬特諾伏','battle'],['bakh',44.75,33.86,'Bakhchysarai','巴赫奇薩賴']].forEach(a=>pl(...a));
[['charbold','bur','Charles the Bold','大膽查理','1433–1477','Last Valois duke of Burgundy','瓦盧瓦王朝末代勃艮第公爵'],['cordoba','spa','Gonzalo de Córdoba','貢薩洛‧德‧科爾多瓦','1453–1515','Spain’s “Great Captain”','西班牙的「大將軍」'],['gvasa','swe','Gustav Vasa','古斯塔夫‧瓦薩','1496–1560','King who took Sweden out of the union','使瑞典脫離聯盟的國王'],['james1','eng','James VI and I','詹姆斯一世（蘇格蘭的六世）','1566–1625','First king of both Scotland and England','首位兼任蘇格蘭與英格蘭國王者'],['john4','por','John IV','若昂四世','1604–1656','Duke of Braganza who became king','成為國王的布拉干薩公爵'],['charles3','spa','Charles of Bourbon','波旁的卡洛斯','1716–1788','Conqueror of Naples, later king of Spain','攻取那不勒斯，後為西班牙國王'],['paoli','ita','Pasquale Paoli','帕斯誇萊‧保利','1725–1807','Leader of independent Corsica','獨立科西嘉的領袖']].forEach(a=>per(...a));
S.ins('bosworth',()=>{
e('thorn1466','ren',[1466,10,19],'thorn',['pol','ord'],[],['nThorn'],s('The Teutonic Knights lose half of Prussia','條頓騎士團失去半個普魯士'),
 s('Danzig and other towns have rebelled against the Knights and asked the king of Poland for protection. After thirteen years of war the order cedes West Prussia to Poland and keeps the east only as a vassal of the Polish king. In 1525 its last grand master in Prussia turns Lutheran and makes the east a duchy, still under Poland.','但澤等城市反抗騎士團，請求波蘭國王保護。經過十三年戰爭，騎士團把西普魯士割給波蘭，只能以波蘭國王附庸的身分保有東部。1525 年，末任大團長改信路德派，把東部改為公國，仍奉波蘭為宗主。'),{zoom:[9,14],set:to('pol','eprus wprus')});
e('nancy1477','ren',[1477,1,5],'nancy',['bur','swi','hab'],['charbold'],['nNancy'],s('Charles the Bold is killed; the Habsburgs inherit','大膽查理戰死，哈布斯堡繼承家業'),
 s('The dukes of Burgundy have built a rich state between France and Germany. The last of them dies fighting the Swiss and Lorrainers at Nancy. His only child, Mary, marries Maximilian of Habsburg the same year. France seizes the duchy itself, but the Low Countries pass to the Habsburgs by marriage, not by conquest.','歷任勃艮第公爵在法德之間建立了富裕的國家。末代公爵在南錫與瑞士、洛林軍作戰時陣亡。獨生女瑪麗同年嫁給哈布斯堡的馬克西米連。法國奪走勃艮第公國本土，低地諸國則因這樁婚姻，而非征服，轉歸哈布斯堡。'),{zoom:[10,14],r:[r('bur','charbold',[49.6,6.13],'nancy'),r('swi',['Swiss and Lorrainers','瑞士與洛林軍'],[47.56,7.59],[48.3,6.95],'nancy')],set:to('hab','belg holl')});
});
S.note('granada','At the other end of the Mediterranean, Venice had already made the last queen of Cyprus give up her island in 1489.','在地中海另一端，威尼斯已於 1489 年迫使賽普勒斯末代女王讓出島嶼。',to('ven','cypr'));
S.events.find(x=>x.id==='granada').src.push('nCyp');
S.note('italy1494','','',{m_belg:null,m_holl:null});
S.note('gama1498','','',{m_naple:null});
S.ins('sistine',()=>e('naples1503','ren',[1503,12,29],'garig',['spa','fra'],['cordoba'],['nGar','itaW'],s('Spain wins Naples','西班牙奪得那不勒斯'),
 s('France and Spain agree to share the kingdom of Naples, then fight over the shares. In the winter mud Gonzalo de Córdoba throws a bridge over the Garigliano and surprises the French. Naples belongs to Spain for the next two centuries.','法國與西班牙原本約定瓜分那不勒斯王國，隨即為分法開戰。貢薩洛‧德‧科爾多瓦在冬季泥濘中架橋渡過加里利亞諾河，突襲法軍。此後兩百年，那不勒斯屬於西班牙。'),{zoom:[7,10],r:[r('spa','cordoba',[41.45,15.0],[41.5,13.83],'garig',[41.21,13.57])],set:to('spa','naple')}));
S.note('worms1521','The elector of Saxony shelters Luther, and his land becomes the first home of the Reformation.','薩克森選侯庇護路德，其領地成為宗教改革最早的根據地。');
S.ins('pavia1525',()=>e('vasa1523','ref',[1523,6,6],'stock',['swe','den'],['gvasa'],['nGus','nSto'],s('Sweden leaves the Danish union','瑞典脫離丹麥聯盟'),
 s('Denmark, Norway and Sweden have shared one king, on and off, since 1397. In November 1520 Christian II of Denmark has over 80 Swedish nobles and churchmen beheaded in Stockholm. Gustav Vasa, whose father is among them, raises the peasants of Dalarna, wins with ships from Lübeck and is elected king. Finland goes with Sweden.','自 1397 年起，丹麥、挪威與瑞典時斷時續共戴一王。1520 年 11 月，丹麥國王克里斯蒂安二世在斯德哥爾摩處決八十多名瑞典貴族與教士。父親也遇害的古斯塔夫‧瓦薩號召達拉納農民起兵，在呂貝克船隊援助下獲勝，獲選為王。芬蘭隨瑞典一同脫離。'),{zoom:[10,14],r:[r('swe','gvasa',[61,14.55],[59.86,17.64],'stock')],set:to('swe','swed finl')}));
S.note('mohacs','Transylvania becomes a principality under the sultan.','外西凡尼亞成為臣屬蘇丹的公國。',{m_swed:null,m_finl:null,m_cypr:null});
S.note('copernic','','',{m_eprus:null,m_wprus:null});
S.note('kazan1552','Smolensk had already been taken from Lithuania in 1514.','斯摩棱斯克則早在 1514 年就已從立陶宛手中奪得。');
S.note('augsburg','Much of northern Germany is now Lutheran. Franche-Comté goes to Philip as well; Alsace, coloured with it here, stays divided among many lords.','德意志北部此時多已改信路德派。弗朗什—孔泰也歸腓力；圖上與它同區的亞爾薩斯，實際上仍分屬許多領主。');
S.note('malta1565','Charles V had given the island to the Knights in 1530, after they lost Rhodes. In the Baltic, the Livonian Knights, attacked by Ivan the Terrible, dissolved their order in 1561 and put most of their land under Poland–Lithuania.','騎士團失去羅得島後，查理五世於 1530 年把馬爾他賜給他們。在波羅的海，立窩尼亞騎士團遭伊凡雷帝進攻，1561 年解散，大部分土地改歸波蘭—立陶宛。');
S.ins('armada',()=>e('port1580','fai',[1580,8,25],'lisbon',['spa','por'],['philip2','alba'],['nIbe'],s('Philip II becomes king of Portugal','腓力二世兼任葡萄牙國王'),
 s('Young King Sebastian of Portugal was killed invading Morocco in 1578 and left no children; nor did the old cardinal who followed him. Philip, whose mother was a Portuguese princess, claims the crown, and Alba’s army beats a rival outside Lisbon. Portugal keeps its own laws and empire but shares its king with Spain.','葡萄牙年輕國王塞巴斯蒂昂 1578 年入侵摩洛哥時戰死，沒有子女；繼位的老樞機主教同樣無後。母親是葡萄牙公主的腓力要求繼位，阿爾瓦的軍隊在里斯本城外擊敗競爭者。葡萄牙保有自己的法律與帝國，但與西班牙共戴一王。'),{zoom:[10,14],r:[r('spa','alba',[38.88,-6.97],[38.52,-8.89],'lisbon')],set:to('spa','port')}));
S.ins('quixote',()=>e('james1603','fai',[1603,3,24],'london',['eng','sco'],['elizab','james1'],['nJam'],s('One king for England and Scotland','英格蘭與蘇格蘭共戴一王'),
 s('Elizabeth dies unmarried. Her nearest heir is James VI of Scotland, great-grandson of Henry VIII’s sister, and he rides south to be crowned without a shot being fired. Two kingdoms now have one king; one parliament follows only in 1707.','伊莉莎白終身未婚而逝。最近的繼承人是蘇格蘭國王詹姆斯六世，亨利八世姊姊的曾孫；他南下加冕，未費一槍一彈。兩個王國從此共戴一王，到 1707 年才合併為一個國會。'),{zoom:[12,16],r:[r('eng','james1',[55.95,-3.19],[53.96,-1.08],'london')],set:to('eng','scot')}));
S.note('quixote','','',{m_port:null,m_scot:null});
S.note('moscow1612','Poland has retaken Smolensk in 1611, and Sweden keeps the mouth of the Neva by the peace of 1617, so Russia has to give up the Baltic coast.','波蘭已於 1611 年奪回斯摩棱斯克，瑞典則依 1617 年和約保有涅瓦河口，俄羅斯失去波羅的海出海口。');
S.note('defen','Silesia joins the revolt.','西利西亞也加入叛亂。');
S.note('magdeburg','Sweden has already won Livonia from Poland in the 1620s, and Pomerania is its landing base.','瑞典在 1620 年代已從波蘭手中奪得立窩尼亞，波美拉尼亞則是它的登陸基地。');
S.ins('westph',()=>e('port1640','thi',[1640,12,1],'lisbon',['por','spa'],['john4'],['nRes'],s('Portugal breaks away from Spain','葡萄牙脫離西班牙'),
 s('Spain’s wars bring Portugal taxes and Dutch attacks on its colonies. While a revolt in Catalonia ties down the Spanish army, a group of nobles seizes the palace in Lisbon and proclaims the duke of Braganza king. Spain accepts it only in 1668.','西班牙的戰爭為葡萄牙帶來重稅，也使殖民地遭荷蘭攻擊。趁加泰隆尼亞叛亂牽制西班牙軍隊，一群貴族奪下里斯本王宮，擁立布拉干薩公爵為王。西班牙到 1668 年才承認。'),{zoom:[10,14],set:to('por','port')}));
S.note('westph','Brandenburg, which already rules the duchy of Prussia, gains eastern Pomerania, so from here on it has its own colour.','已統治普魯士公國的布蘭登堡又取得東波美拉尼亞，圖上從此改用自己的顏色。',{m_port:null});
S.note('khmel','To gain allies, Poland gives up its overlordship of East Prussia to Brandenburg in 1657. Denmark loses Scania to Sweden in 1658.','為爭取盟友，波蘭於 1657 年放棄對東普魯士的宗主權，讓給布蘭登堡。1658 年，丹麥把斯堪尼割給瑞典。');
S.note('fire1666','','',{m_lukr:null,m_smol:null});
S.ins('versaill',()=>{
e('andrus1667','abs',{y:1667,m:2,d:9},'kiev',['rus','pol','cos'],[],['nAnd'],s('Ukraine is divided along the Dnieper','烏克蘭沿聶伯河一分為二'),
 s('Thirteen years of war between Russia and Poland end in a truce. Russia keeps Smolensk, the left bank of the Dnieper and, for two years as agreed, Kiev, which it never gives back. The Cossacks are not asked.','俄羅斯與波蘭交戰十三年後停戰。俄羅斯保有斯摩棱斯克與聶伯河左岸，基輔約定只占兩年，卻從未歸還。沒有人徵詢哥薩克的意見。'),{zoom:[11,16],set:to('rus','lukr smol')});
e('candia1669','abs',[1669,9,27],'candia',['ott','ven'],[],['nCan'],s('Venice loses Crete after 21 years of siege','圍城二十一年後，威尼斯失去克里特'),
 s('Ottoman troops landed in 1645 and have besieged the capital since 1648, one of the longest sieges in history. When French help sails home, the Venetian commander surrenders on terms and leaves with his men.','鄂圖曼軍 1645 年登陸，1648 年起圍攻首府，是史上最長的圍城戰之一。法國援軍撤走後，威尼斯指揮官談妥條件投降，率部離去。'),{zoom:[8,12],r:[r('ott',['Köprülü Ahmed Pasha','科普魯律‧艾哈邁德帕夏'],'const',[39.3,25.4],[36.5,24.6],'candia')],set:to('ott','crete')});
});
S.note('versaill','','',{m_crete:null});
S.ins('blenheim',()=>e('karlow1699','abs',[1699,1,26],'karlo',['hab','ott','ven','pol'],['eugene'],['nKar'],s('The Ottomans give up Hungary','鄂圖曼放棄匈牙利'),
 s('After Vienna, the emperor, Poland, Venice and later Russia go on the attack together. Buda falls in 1686, and in 1697 Eugene of Savoy destroys the sultan’s army at Zenta. At Karlowitz the Ottomans sign away large territories for the first time: Hungary and Transylvania go to the Habsburgs.','維也納解圍後，皇帝、波蘭、威尼斯以及後來加入的俄羅斯聯手反攻。1686 年布達陷落，1697 年薩伏依的歐根親王在森塔殲滅蘇丹軍隊。鄂圖曼在卡洛維茨首次簽約割讓大片領土，匈牙利與外西凡尼亞歸哈布斯堡。'),{zoom:[10,15],r:[r('hab','eugene','vienna',[47.5,19.04],[45.93,20.09],'karlo')],set:to('hab','hung trans')}));
S.note('blenheim','','',{m_hung:null,m_trans:null});
S.note('utrecht','Sardinia also goes to Austria and Sicily to the duke of Savoy.','薩丁尼亞也歸奧地利，西西里則歸薩伏依公爵。',{m_swiss:null});
S.note('poltava','Prussia buys Stettin from beaten Sweden in 1720.','1720 年，普魯士從戰敗的瑞典手中買下斯德丁。',to('pru','pomer'));
S.ins('silesia',()=>e('naples1734','enl',[1734,5,25],'bitonto',['spa','hab','ita'],['charles3'],['nBit'],s('Naples gets a king of its own again','那不勒斯重新有了自己的國王'),
 s('While Austria is busy with a war over the Polish throne, a Spanish army under the king’s 18-year-old son Charles beats the Austrians at Bitonto. He keeps Naples and Sicily as a separate kingdom. Savoy had already had to swap Sicily for Sardinia in 1720, and its dukes are now kings of Sardinia.','奧地利忙於波蘭王位戰爭時，西班牙國王十八歲的兒子卡洛斯率軍在比通托擊敗奧軍，把那不勒斯與西西里建為獨立王國。薩伏依則已於 1720 年被迫以西西里換取薩丁尼亞，公爵從此稱薩丁尼亞國王。'),{zoom:[9,13],r:[r('spa','charles3',[43.77,11.25],'rome','naples','bitonto')],set:to('ita','naple sard')}));
S.note('silesia','','',{m_pomer:null,m_naple:null,m_sard:null});
S.ins('poland1772',()=>e('corsica1769','enl',{y:1769,m:5,d:9},'ponte',['fra','ita'],['paoli'],['nCor'],s('France takes Corsica','法國取得科西嘉'),
 s('Most of Corsica has broken away from Genoa and governs itself under Pasquale Paoli. Genoa signs its claim over to France in 1768, and a French army beats the islanders at Ponte Novu. On 15 August a boy is born in Ajaccio, a French subject by a few months: Napoleon Bonaparte.','科西嘉大部分地區已脫離熱那亞，在帕斯誇萊‧保利領導下自治。1768 年熱那亞把權利讓給法國，法軍在蓬特諾伏擊敗島民。8 月 15 日，阿雅克肖誕生一名男嬰，只差幾個月就不會是法國臣民：拿破崙‧波拿巴。'),{zoom:[5,7],set:to('fra','corsica')}));
S.note('poland1772','','',{m_corsica:null});
S.ins('estates',()=>e('crimea1783','enl',[1783,4,19],'bakh',['rus','tat','ott'],['cath2'],['nCri','catS'],s('Russia annexes the Crimea','俄羅斯併吞克里米亞'),
 s('Beaten by Russia, the sultan had to give up his overlordship of the Crimean Tatars in 1774. Catherine puts her own candidate on the khan’s throne, then makes him resign and annexes the country. Russia now has harbours on the Black Sea.','蘇丹敗給俄羅斯後，1774 年被迫放棄對克里米亞韃靼人的宗主權。凱薩琳先扶植自己人當可汗，再迫使他退位，把當地併入俄羅斯，從此擁有黑海港口。'),{zoom:[9,13],set:to('rus','crim')}));
S.note('estates','','',{m_crim:null});
S.cite("worms1521","Electorate of Saxony","薩克森選侯國");
S.cite("kazan1552","Siege of Smolensk (1514)","1514 年斯摩棱斯克圍城");
S.cite("mohacs","Eastern Hungarian Kingdom","東匈牙利王國");
S.cite("augsburg","Lutheranism","路德宗");
S.cite("augsburg","Franche-Comté","弗朗什—孔泰");
S.cite("augsburg","Alsace","亞爾薩斯");
S.cite("malta1565","Livonian Order","立窩尼亞騎士團");
S.cite("moscow1612","Siege of Smolensk (1609–1611)","1609–1611 年斯摩棱斯克圍城");
S.cite("moscow1612","Ingrian War","英格利亞戰爭");
S.cite("defen","Bohemian Revolt","波希米亞起義");
S.cite("magdeburg","Polish–Swedish War (1626–1629)","波蘭—瑞典戰爭（1626–1629）");
S.cite("westph","Thirty Years' War","三十年戰爭");
S.cite("khmel","Duchy of Prussia","普魯士公國");
S.cite("khmel","Treaty of Roskilde","羅斯基勒條約");
S.cite("james1603","Union of the Crowns","英蘇王位聯合");
S.cite("poltava","Treaty of Stockholm (Great Northern War)","斯德哥爾摩條約");
S.cite("naples1734","Treaty of The Hague (1720)","海牙條約（1720）");
S.cite("naples1503","Treaty of Granada (1500)","格拉納達條約");
S.cite("nancy1477","Mary of Burgundy","勃艮第的瑪麗");
S.cite("corsica1769","French conquest of Corsica","法國征服科西嘉");
""")
t=open('early.js').read()
t=t.replace(" Catherine takes the Crimea in 1783.","").replace("凱薩琳於 1783 年又併吞克里米亞。","").replace("（1453–1789）","（1453–1789）")
t=t.replace("法西兩國爭奪義大利到 1559 年，那不勒斯歸西班牙。","法西兩國爭奪義大利到 1559 年。").replace("France and Spain fight over Italy until 1559; Naples becomes Spanish.","France and Spain fight over Italy until 1559.")
t=t.replace(", and gives up Kiev and the left bank of the Dnieper in 1667.",".").replace("波蘭—立陶宛聯邦雖存續下來卻已殘破，1667 年割讓基輔與聶伯河左岸。","波蘭—立陶宛聯邦雖存續下來，卻已殘破。").replace(" By 1699 the Habsburgs hold nearly all Hungary.","").replace("到 1699 年，哈布斯堡已掌握幾乎整個匈牙利。","")
open('early.js','w').write(t)

patch('franks.js',r"""
[['nOng','Battle of Ongal','翁加爾之戰'],['nCar','Battle of Carthage (698)','迦太基之戰'],['nSic','Muslim conquest of Sicily','穆斯林征服西西里'],['nEmi','Emirate of Crete','克里特酋長國'],['nMag','Hungarian conquest of the Carpathian Basin','馬扎爾人征服喀爾巴阡盆地'],['nCon','Conrad II, Holy Roman Emperor','康拉德二世'],['nTug','Tughril','圖格里勒'],['nHas','Battle of Hastings','黑斯廷斯之戰'],['nPal','Siege of Palermo (1071–1072)','巴勒莫圍城']].forEach(a=>src(...a));
[['ongal',45.1,29,'Ongal (Danube delta)','翁加爾（多瑙河三角洲）','battle'],['verecke',48.81,23.17,'Verecke Pass','韋雷茨凱山口'],['payerne',46.82,6.94,'Payerne','帕耶訥'],['baghdad',33.31,44.37,'Baghdad','巴格達'],['hast',50.91,.49,'Hastings','黑斯廷斯','battle'],['mazara',37.65,12.59,'Mazara','馬扎拉']].forEach(a=>pl(...a));
[['asparuh','bul','Asparuh','阿斯巴魯赫','?–c. 700','Founder of Bulgaria on the Danube','在多瑙河畔建立保加利亞的可汗'],['arpad','avar','Árpád','阿爾帕德','c. 845–c. 907','Leader of the Magyars','馬扎爾人領袖'],['conrad2','hre','Conrad II','康拉德二世','c. 990–1039','Emperor who inherited Burgundy','繼承勃艮第的皇帝'],['tughril','selj','Tughril','圖格里勒','c. 993–1063','First Seljuk sultan','首位塞爾柱蘇丹'],['william1','norm','William the Conqueror','征服者威廉','c. 1028–1087','Duke who won England','奪得英格蘭的公爵'],['roger1','norm','Roger I of Sicily','西西里的羅傑一世','c. 1031–1101','Guiscard’s brother, count of Sicily','吉斯卡爾之弟，西西里伯爵']].forEach(a=>per(...a));
S.note('vouille507','Clovis had also beaten the Alemanni of the upper Rhine.','上萊茵的阿勒曼尼人此前也已敗於克洛維。');
S.note('africa533','Sardinia, a Vandal possession, falls with it.','汪達爾人占有的薩丁尼亞也一併收復。');
S.note('gothic536','Meanwhile the Franks have swallowed the kingdom of the Burgundians in 534, and the hard-pressed Goths hand them Provence and the Alpine lands to keep them quiet.','同時，法蘭克人已於 534 年吞併勃艮第王國；處境艱難的哥德人又把普羅旺斯與阿爾卑斯山區讓給他們，以求安撫。');
S.note('lomb568','The Avars, nomads from the steppe, take over the land they leave.','他們離開後，草原游牧民族阿瓦爾人占據潘諾尼亞。');
S.note('nineveh627','Within a few years Armenia, long split with Persia, is united under a prince loyal to the emperor.','數年內，原本由波斯與拜占庭分治的亞美尼亞，也統一在效忠皇帝的親王之下。');
S.note('yarmuk636','Cyrenaica follows soon after.','昔蘭尼加不久也隨之失守。');
S.note('whitby664','By now Anglian kings rule the north, where British kings had ruled around 500.','500 年前後由不列顛諸王統治的北方，此時已歸盎格魯人國王。');
S.ins('guadal711',()=>{
e('bulgar681','fai',{y:680,y2:681},'ongal',['bul','byz'],['asparuh'],['nOng'],s('The Bulgars found a state south of the Danube','保加爾人在多瑙河以南建國'),
 s('Slavic tribes have settled much of the Balkans while the empire fought Persians and Arabs. Now Khan Asparuh leads the Bulgars, horsemen from the steppe, across the Danube and beats the emperor’s army. In 681 Constantinople makes peace and pays tribute. Bulgars and Slavs slowly become one people.','帝國忙於對抗波斯人與阿拉伯人時，斯拉夫諸部已在巴爾幹大片定居。此時阿斯巴魯赫汗率草原騎馬民族保加爾人渡過多瑙河，擊敗皇帝的軍隊。681 年，君士坦丁堡議和並納貢。保加爾人與斯拉夫人逐漸融為一族。'),{zoom:[9,14],r:[r('bul','asparuh',[47,33],'ongal',[43.4,27.1]),r('byz',['Constantine IV','君士坦丁四世'],'const',[43.2,28.5],'ongal')],set:{...to('bul','bulga'),...to('slav','serbi')}});
e('carth698','fai',{y:698},'carthage',['arab','byz'],[],['nCar'],s('The Arabs destroy Carthage','阿拉伯人摧毀迦太基'),
 s('Hasan ibn al-Nu’man takes the last great Roman city of Africa, loses it to a fleet from Constantinople and takes it again for good. He pulls down its walls and builds Tunis next to it. Within about ten years the Berbers of the west are under the caliph as well, and many of them join the army that will cross to Spain. Armenia too has passed to the caliphs.','哈桑‧伊本‧努爾曼攻下羅馬在非洲最後的大城，一度被君士坦丁堡艦隊奪回，隨後再度攻占。他拆毀城牆，在旁興建突尼斯。約十年內，西部的柏柏人也歸哈里發統治，許多人日後加入渡海進攻西班牙的軍隊。亞美尼亞也已歸入哈里發之手。'),{zoom:[12,18],r:[r('arab',['Hasan ibn al-Nu’man','哈桑‧伊本‧努爾曼'],[32.9,13.2],[35.68,10.1],'carthage')],set:to('arab','afric maghr armen')});
});
S.note('siege717','','',{f_bulga:null,f_afric:null,f_maghr:null,f_armen:null,f_serbi:null});
S.note('pepin751','In 759 he also takes Narbonne and with it Septimania, Muslim-held since about 719.','759 年，他又攻下納博訥，取得穆斯林自 719 年前後占有的塞普提曼尼亞。');
S.note('emperor800','Istria and the Croats of Dalmatia also obey him, while Constantinople keeps the coastal towns.','伊斯特里亞與達爾馬提亞的克羅埃西亞人也服從他，沿海城鎮則仍屬君士坦丁堡。');
S.note('pliska811','With the Avars gone, the Bulgars also hold the plains north of the Danube.','阿瓦爾人消失後，保加爾人也占有多瑙河以北的平原。');
S.ins('verdun843',()=>e('sicily827','div',{y:827,note:['June','6 月']},'mazara',['arab','byz'],[],['nSic','nEmi'],s('Sicily and Crete are lost to Muslim fleets','西西里與克里特落入穆斯林艦隊之手'),
 s('A rebel Byzantine admiral, Euphemius, invites the emir of Tunisia to Sicily, and the guests stay. Palermo falls in 831, Syracuse in 878, the last strongholds around 902. About the same time exiles from Muslim Spain seize Crete and raid the whole Aegean from there.','拜占庭海軍叛將尤菲米烏斯邀請突尼西亞的埃米爾來西西里，客人從此不走。831 年巴勒莫陷落，878 年敘拉古失守，最後的據點約在 902 年淪陷。約略同時，穆斯林西班牙的流亡者奪取克里特，從那裡劫掠整個愛琴海。'),{zoom:[12,18],r:[r('arab',['Asad ibn al-Furat','阿薩德‧伊本‧富拉特'],[35.83,10.64],'mazara',[37.07,15.29])],set:to('arab','sicil crete')}));
S.note('verdun843','In Spain the kings of Asturias are pushing south; within a generation they resettle the deserted city of León.','在西班牙，阿斯圖里亞斯國王正向南推進，一代人之內就重新移民荒廢的萊昂城。',{f_sicil:null,f_crete:null});
S.ins('simeon917',()=>e('magyar895','div',{y:895,approx:1},'verecke',['avar','bul'],['arpad','simeon'],['nMag'],s('The Magyars cross the Carpathians','馬扎爾人越過喀爾巴阡山'),
 s('Hired by Byzantium to attack Bulgaria, the Magyars are struck from behind by Pechenegs, whom Simeon has called in. They lose their pastures by the Black Sea and move over the mountains into the plain where Avars and Franks once ruled. It is Hungary to this day.','馬扎爾人受拜占庭雇用攻打保加利亞，卻遭西美昂引來的佩切涅格人從背後襲擊。他們失去黑海邊的牧場，翻山進入阿瓦爾人與法蘭克人曾統治的平原，也就是今日的匈牙利。'),{zoom:[9,14],r:[r('avar','arpad',[47.5,31],[48.9,26],'verecke',[47.3,19.2])],set:to('avar','panno wall')}));
S.note('simeon917','He also subdues the Serbs. The Croats, by now free of the Franks, have a duchy of their own, which becomes a kingdom about 925.','他也征服了塞爾維亞人。克羅埃西亞人此時已脫離法蘭克人，自成公國，約 925 年升格為王國。',{f_panno:null,f_wall:null,...to('slav','dalma')});
S.note('lech955','The duke of Bohemia made peace with him in 950, and in 952 the king of Italy accepted him as overlord.','波希米亞公爵已於 950 年與他議和，義大利國王也在 952 年奉他為宗主。',{f_burgu:null,f_provn:null});
S.note('kleid1014','The Serbian lands submit as well, and Armenian kings hand over their countries: Vaspurakan in 1021, Ani in 1045.','塞爾維亞各地也臣服，亞美尼亞諸王則陸續獻出國土，1021 年是瓦斯普拉坎，1045 年是阿尼。');
S.ins('civitate1053',()=>{
e('burg1033','div',[1033,2,2],'payerne',['hre'],['conrad2'],['nCon'],s('The emperor inherits Burgundy and Provence','皇帝繼承勃艮第與普羅旺斯'),
 s('After Charlemagne’s empire broke up, its south-east became a kingdom of its own, from the Swiss lakes to Arles. Its last king, Rudolf III, dies childless in 1032 and leaves it to the emperor. Conrad II has himself crowned in Payerne. The duchy of Burgundy around Dijon stays French.','查理曼帝國瓦解後，東南部自成一個從瑞士湖區延伸到亞爾的王國。末代國王魯道夫三世 1032 年去世，沒有子女，王國留給皇帝。康拉德二世在帕耶訥加冕。以第戎為中心的勃艮第公國則仍屬法國。'),{zoom:[10,14],set:to('hre','burgu provn')});
});
S.ins('manzikert1071',()=>{
e('tughril1055','ele',{y:1055,m:12},'baghdad',['selj','arab'],['tughril'],['nTug'],s('The Seljuk Turks enter Baghdad','塞爾柱突厥人進入巴格達'),
 s('In two decades Tughril’s nomads have conquered Persia. Now the caliph, tired of the Shia commanders who control him, lets him into Baghdad and later names him sultan. The caliph keeps the prayers, the Turk has the power. The next frontier is Byzantine Armenia.','圖格里勒的游牧大軍二十年間征服波斯。哈里發厭倦了控制他的什葉派將領，讓圖格里勒進入巴格達，後來封他為蘇丹。哈里發保有宗教名義，實權則歸突厥人。下一條前線就是拜占庭的亞美尼亞。'),{zoom:[12,18],r:[r('selj','tughril',[35.6,51.4],[34.3,47.1],'baghdad')],set:to('selj','mesop')});
e('hast1066','ele',[1066,10,14],'hast',['norm','ags'],['william1'],['nHas'],s('Normans conquer England','諾曼人征服英格蘭'),
 s('Edward the Confessor dies without children, and Duke William of Normandy says that he was promised the crown. At Hastings his cavalry and archers beat King Harold, who has just marched back from defeating the Norwegians in the north. By 1070 the north is crushed too. The Viking story tells it at length.','懺悔者愛德華無後而逝，諾曼第公爵威廉聲稱王位早已許諾給他。國王哈羅德剛在北方擊敗挪威人便急行南返，在黑斯廷斯敗於威廉的騎兵與弓箭手。到 1070 年，北方也遭鎮壓。詳情見「維京時代」。'),{zoom:[8,12],r:[r('norm','william1',[50.19,1.63],'hast',[51.5,-.1])],set:to('norm','engla north')});
});
S.note('manzikert1071','Over the next few years a Turkish warlord also takes Jerusalem and Damascus from the Egyptians.','此後數年，一名突厥將領又從埃及人手中奪走耶路撒冷與大馬士革。',{f_mesop:null,f_engla:null,f_north:null,f_sicil:null});
S.ins('canossa1077',()=>e('palermo1072','ele',{y:1072,m:1},'palermo',['norm','arab'],['roger1','guiscard'],['nPal','norI'],s('Normans take Palermo','諾曼人攻下巴勒莫'),
 s('Rival emirs in Sicily call in Norman help in 1061, and the Normans stay, as they did on the mainland. Robert Guiscard and his brother Roger win Palermo after five months by land and sea. The people may keep their faith. By about 1090 the whole island is theirs.','1061 年，西西里互相爭鬥的埃米爾請來諾曼人助陣，諾曼人就像在義大利本土一樣，來了便不走。羅伯特‧吉斯卡爾與弟弟羅傑從海陸圍攻五個月，奪下巴勒莫，居民可保留信仰。約 1090 年，全島都歸他們所有。'),{zoom:[6,9],r:[r('norm','roger1',[38.1,15.65],[37.6,14.5],'palermo'),r('norm','guiscard',[38.9,16.2],[38.6,14.5],'palermo')],set:to('norm','sicil')}));
S.cite("vouille507","Clovis I","克洛維一世");
S.cite("africa533","Vandalic War","汪達爾戰爭");
S.cite("gothic536","Theudebert I","提奧德貝爾特一世");
S.cite("gothic536","Kingdom of Burgundy","勃艮第王國");
S.cite("lomb568","Pannonian Avars","阿瓦爾人");
S.cite("nineveh627","Muslim conquest of Armenia","穆斯林征服亞美尼亞");
S.cite("yarmuk636","Cyrenaica","昔蘭尼加");
S.cite("whitby664","Hen Ogledd","不列顛「舊北方」");
S.cite("pepin751","Siege of Narbonne (752–759)","納博訥圍城");
S.cite("emperor800","Pax Nicephori","尼基弗魯斯和約");
S.cite("pliska811","Krum","克魯姆");
S.cite("verdun843","Ordoño I of Asturias","奧多尼奧一世");
S.cite("simeon917","Duchy of Croatia","克羅埃西亞公國");
S.cite("lech955","Berengar II of Italy","貝倫加爾二世");
S.cite("lech955","Boleslaus I, Duke of Bohemia","波列斯拉夫一世");
S.cite("kleid1014","Bagratid Armenia","巴格拉提德亞美尼亞");
S.cite("kleid1014","Basil II","巴西爾二世");
S.cite("manzikert1071","Atsiz ibn Uwaq","阿特西茲");
S.cite("palermo1072","Roger I of Sicily","西西里的羅傑一世");
""")
t=open('franks.js').read()
t=t.replace("；諾曼人自 1066 年起也已統治英格蘭。","。");t=re.sub(r"; Normans have ruled England since 1066",'',t)
open('franks.js','w').write(t)

patch('hundred.js',r"""
src('nFla','Philip the Bold','勇敢者腓力');src('nRoo','Battle of Roosebeke','羅斯貝克之戰');
S.note('charles1369','Ponthieu, on the Channel, is taken in April 1369. The people of Aquitaine, angry at the Black Prince’s taxes, have appealed to the French king.','海峽邊的蓬蒂厄在 1369 年 4 月被攻下。亞奎丹人不滿黑太子徵稅，已向法國國王申訴。');
S.ins('mad1392',()=>e('fland1384','car',[1384,1,30],'ghent',['bur','fla','fra'],[],['nFla','nRoo'],s('Flanders passes to Burgundy by marriage','法蘭德斯因聯姻歸勃艮第'),
 s('The weavers of Ghent have risen against their count, and a French army crushed them at Roosebeke in 1382. When the count dies, Flanders goes to his daughter Margaret and her husband Philip the Bold, duke of Burgundy and uncle of the French king. The duchy now has two rich halves and policies of its own.','根特織工反抗伯爵，1382 年在羅斯貝克遭法軍擊潰。伯爵去世後，法蘭德斯由女兒瑪格麗特與夫婿勇敢者腓力繼承；腓力是勃艮第公爵，也是法國國王的叔父。勃艮第從此擁有兩塊富庶領地，也開始有自己的盤算。'),{set:to('bur','fland')}));
S.note('rouen1419','The Burgundians, who seized Paris in May 1418, now hold the king and the capital, as well as Troyes in Champagne, where the queen had claimed the regency with their help.','勃艮第派 1418 年 5 月奪取巴黎後，控制了國王與首都，以及香檳的特魯瓦；王后先前在他們協助下，到那裡自任攝政。');
S.note('troyes1420','Paris and Champagne, held by his Burgundian allies, now obey him as regent.','由勃艮第盟友控制的巴黎與香檳，從此奉他為攝政。');
S.note('verneuil1424','By 1427 much of Maine is in their hands.','到 1427 年，曼恩大部分已落入他們手中。');
S.note('arras1435','The land he gains includes Ponthieu and the towns on the Somme.','他得到的土地包括蓬蒂厄與索姆河沿岸城鎮。',{h_fland:null});
S.cite("charles1369","County of Ponthieu","蓬蒂厄伯國");
S.cite("charles1369","Hundred Years' War (1369–1389)","百年戰爭（1369–1389）");
S.cite("rouen1419","Armagnac–Burgundian Civil War","阿馬尼亞克派與勃艮第派內戰");
S.cite("rouen1419","Isabeau of Bavaria","巴伐利亞的伊莎博");
S.cite("troyes1420","March to Reims","進軍蘭斯");
S.cite("verneuil1424","The Hundred Years War, chapter 10","《百年戰爭》第 10 章","https://erenow.org/postclassical/the-hundred-years-war-england-and-france-at-war-1300-1450/10.php");
S.cite("arras1435","Congress of Arras","阿拉斯會議");
""")
patch('napoleon.js',r"""
[['nSuv','Alexander Suvorov','蘇沃洛夫'],['nMal','Siege of Malta (1798–1800)','馬爾他圍城'],['nAlx','French invasion of Egypt and Syria','法軍入侵埃及與敘利亞'],['nKie','Treaty of Kiel','基爾條約'],['nTol','Battle of Tolentino','托倫蒂諾之戰']].forEach(a=>src(...a));
[['novi',44.76,8.79,'Novi','諾維','battle'],['alexan',31.2,29.9,'Alexandria','亞歷山卓'],['tolen',43.21,13.29,'Tolentino','托倫蒂諾','battle']].forEach(a=>pl(...a));
per('suvorov','rus','Alexander Suvorov','蘇沃洛夫','1730–1800','Russian field marshal who never lost a major battle','從未在大會戰落敗的俄國元帥');
S.note('vendem1795','French troops also hold the German Rhineland. Russia’s share is Lithuania and western Ukraine, some of it taken in 1793.','法軍也占有德意志的萊茵蘭。俄羅斯分得立陶宛與烏克蘭西部，其中部分在 1793 年已取得。');
S.note('italy1796','The conquered lands become “sister republics”. Piedmont follows in 1798 and is annexed to France in 1802.','征服地改建為「姊妹共和國」。皮埃蒙特 1798 年也步上後塵，1802 年併入法國。');
S.note('campo1797','Austria also gets Venice’s lands in Istria and Dalmatia.','威尼斯在伊斯特里亞與達爾馬提亞的領土也歸奧地利。');
S.ins('brumaire',()=>e('suvorov1799','bon',[1799,8,15],'novi',['rus','aus','fra'],['suvorov'],['nSuv'],s('Suvorov drives the French out of Italy','蘇沃洛夫把法軍逐出義大利'),
 s('With Bonaparte cut off in Egypt, Britain, Austria and Russia form a new coalition. The 69-year-old Suvorov takes command of the allies in Italy and in four months undoes the gains of 1796–97: Milan, Turin, the Trebbia, Novi. France had also turned Switzerland into a dependent republic in 1798; there the Russians fail, and the tsar calls them home.','波拿巴受困埃及時，英、奧、俄組成新的反法同盟。六十九歲的蘇沃洛夫指揮義大利聯軍，四個月內就推翻法國 1796 至 1797 年的戰果：米蘭、都靈、特雷比亞、諾維接連得手。法國也已在 1798 年把瑞士變成附庸共和國；俄軍在那裡失利，沙皇將其召回。'),
 {zoom:[8,12],r:[r('rus','suvorov',[45.44,10.99],[45.46,9.19],[45.07,7.69],'novi')],set:{...to('aus','lomb pied emil'),...to('fcl','swiss')}}));
S.note('brumaire','','',{n_lomb:null,n_pied:null,n_emil:null,n_swiss:null});
S.ins('amiens',()=>e('egypt1801','bon',{y:1801,m:9,d:2},'alexan',['gb','ott','fra'],[],['nAlx','nMal'],s('The French army in Egypt surrenders','埃及法軍投降'),
 s('Bonaparte left his army behind in 1799. Without a fleet it can get no help. A British force lands at Aboukir in March 1801, an Ottoman army comes from Syria, Cairo gives up in June and Alexandria in September. The British keep the Rosetta Stone. They already hold Malta, where hunger made the French garrison surrender in September 1800.','波拿巴 1799 年丟下軍隊離開。沒有艦隊，這支軍隊得不到任何援助。1801 年 3 月英軍在阿布基爾登陸，鄂圖曼軍從敘利亞開來，開羅 6 月投降，亞歷山卓 9 月投降。英國人留下羅塞塔石碑。他們已占有馬爾他，當地法國守軍因飢餓在 1800 年 9 月投降。'),
 {zoom:[14,20],r:[r('gb',['Abercromby, then Hutchinson','阿伯克龍比，後為哈欽森'],[36.2,28.8],'aboukir','cairo','alexan'),r('ott',['Ottoman army','鄂圖曼軍'],[32.9,35.1],[31.1,33.8],'cairo')],set:{...to('ott','egypt'),...to('gb','malt')}}));
S.note('amiens','','',{n_egypt:null});
S.note('louisiana','One reason is Malta, which Britain had promised to give back and does not.','導火線之一是馬爾他：英國答應歸還，卻不肯撤走。',{n_malt:null});
S.note('austerlitz','Venetia, with Istria and Dalmatia, joins Napoleon’s kingdom of Italy; Tyrol goes to his ally Bavaria.','威尼西亞連同伊斯特里亞與達爾馬提亞併入拿破崙的義大利王國，提洛則給了盟友巴伐利亞。');
S.note('jena','The French occupy Prussia, Hanover and Hesse; Saxony changes sides and becomes a kingdom.','法軍占領普魯士、漢諾威與黑森；薩克森改投法國，升格為王國。');
S.note('tilsit','The north-west becomes the kingdom of Westphalia for his brother Jérôme.','西北部成立威斯伐倫王國，交給弟弟熱羅姆。');
S.note('bailen','Joseph, who entered Madrid on 20 July, has to leave it about ten days later.','約瑟夫 7 月 20 日才進入馬德里，約十天後就得撤離。');
S.note('corunna','In Catalonia another French army beats the Spaniards in December and frees the garrison shut up in Barcelona.','在加泰隆尼亞，另一支法軍也於 12 月擊敗西班牙軍，替受困巴塞隆納的守軍解圍。');
S.note('wagram','France also annexes lands outright: Tuscany already in 1808, Holland in 1810, when his brother Louis proves too independent.','法國還直接併吞各地：1808 年已併托斯卡尼，1810 年因弟弟路易太有主見而併荷蘭。');
S.note('leipzig','One after another his satellites fall away: the German princes change sides, the Russians have held most of the duchy of Warsaw since early in the year, the Dutch rise in November, the Austrians win back the Adriatic coast and, in 1814, Tyrol, and allied troops march through Switzerland in December. The kingdom of Westphalia collapses, and Saxony gets a Russian governor.','附庸國接連脫離：德意志諸侯倒戈，華沙公國大部分地區年初就已被俄軍占領，荷蘭人 11 月起事，奧地利收復亞得里亞海岸，1814 年又收回提洛，聯軍 12 月穿越瑞士。威斯伐倫王國瓦解，薩克森由俄國總督管理。');
S.note('paris1814','France goes back to its old borders: the Italian princes return, Austria takes Lombardy and Venetia, and the allies occupy Belgium and the Rhineland. In January Denmark, which had sided with him, had to give Norway to Sweden.','法國退回舊疆界：義大利君主復位，奧地利取得倫巴底與威尼西亞，聯軍占領比利時與萊茵蘭。與拿破崙結盟的丹麥，則在 1 月被迫把挪威割給瑞典。');
S.events.find(x=>x.id==='paris1814').src.push('nKie');
S.note('vienna','Hanover is restored, and what is left of Saxony keeps its king.','漢諾威復國，剩下的薩克森仍保有國王。');
S.ins('ligny',()=>e('tolentino1815','fal',[1815,5,3],'tolen',['aus','fcl','ita'],['murat'],['nTol'],s('Murat loses Naples','繆拉失去那不勒斯'),
 s('Napoleon’s brother-in-law Murat kept Naples in 1814 by changing sides. When Napoleon returns he changes back and calls on all Italians to unite. The Austrians beat him at Tolentino and the Bourbon king returns. Murat tries to land again in October and is shot.','拿破崙的妹夫繆拉 1814 年靠倒戈保住那不勒斯。拿破崙一回來，他又再度變節，號召全義大利人統一。奧軍在托倫蒂諾擊敗他，波旁國王復位。10 月他企圖再次登陸，被捕槍決。'),
 {zoom:[7,10],r:[r('fcl','murat',[40.85,14.26],[41.9,12.6],[43.62,13.51],'tolen'),r('aus',['Bianchi','比安基'],[43.77,11.25],[42.96,12.7],'tolen')],set:to('ita','naples')}));
S.note('helena','','',{n_naples:null});
S.cite("vendem1795","Left Bank of the Rhine","萊茵河左岸");
S.cite("vendem1795","Partitions of Poland","瓜分波蘭");
S.cite("italy1796","Sister republic","姊妹共和國");
S.cite("italy1796","Piedmont","皮埃蒙特");
S.cite("campo1797","Treaty of Campo Formio","坎波福爾米奧條約");
S.cite("louisiana","Treaty of Amiens","亞眠條約");
S.cite("austerlitz","Peace of Pressburg (1805)","普雷斯堡和約");
S.cite("jena","Kingdom of Saxony","薩克森王國");
S.cite("jena","War of the Fourth Coalition","第四次反法同盟");
S.cite("tilsit","Kingdom of Westphalia","威斯伐倫王國");
S.cite("bailen","Capitulation of Madrid (1808)","馬德里投降（1808）");
S.cite("corunna","Battle of Molins de Rey","莫林斯—德雷伊之戰");
S.cite("wagram","Kingdom of Etruria","伊特魯里亞王國");
S.cite("wagram","Kingdom of Holland","荷蘭王國");
S.cite("leipzig","Duchy of Warsaw","華沙公國");
S.cite("leipzig","Illyrian Provinces","伊利里亞行省");
S.cite("leipzig","Campaign in north-east France (1814)","1814 年法國東北戰役");
S.cite("leipzig","Nikolai Repnin-Volkonsky","列普寧—沃爾孔斯基");
S.cite("paris1814","Treaty of Paris (1814)","巴黎條約（1814）");
S.cite("paris1814","Provisional Government of Belgium (1814–1815)","比利時臨時政府");
S.cite("vienna","Kingdom of Hanover","漢諾威王國");
S.cite("tolentino1815","Joachim Murat","若阿尚‧繆拉");
""")
patch('rome.js',r"""
[['nPan','Battle of Panium','帕尼翁之戰'],['nMac','Maccabean Revolt','馬加比起義'],['nMit','Mithridates I of Parthia','米特里達梯一世（安息）'],['nJul',"Julian's Persian expedition",'尤利安遠征波斯'],['nNis','Peace of Nisibis (299)','尼西比斯和約'],['nNed','Battle of Nedao','內道河之戰']].forEach(a=>S.src(...a));
S.pl('samarra',34.2,43.87,'Samarra','薩邁拉','battle');S.pl('nedao',45.0,19.0,'Nedao river (site uncertain)','內道河（地點不明）','battle');S.pl('seleucia',33.09,44.52,'Seleucia on the Tigris','底格里斯河畔塞琉西亞');
S.per('judas','jud','Judas Maccabeus','猶大‧馬加比','?–160 BC','Leader of the Jewish revolt','猶太起義領袖');S.per('mithri1','parth','Mithridates I','米特里達梯一世（安息王）','reigned c. 171–132 BC','King who made Parthia an empire','使安息成為帝國的國王');S.per('julian','emp','Julian','尤利安','331–363','Last pagan emperor','最後一位信奉舊神的皇帝');S.per('ardaric','ger','Ardaric','阿爾達里克','fl. c. 454','King of the Gepids','格皮德人國王');
const G=(f,x)=>Object.fromEntries(x.split(' ').map(k=>['g_'+k,f]));
S.note('africa204','Once he is recalled in 203 BC, his last foothold in the south of Italy returns to Rome.','他於西元前 203 年奉召回國後，南義大利最後的據點也重歸羅馬。');
S.note('cynos197','Further east, the Seleucid king Antiochus III has just taken Judea and its neighbours from Egypt, after winning at Panium in 200 BC.','更東方，塞琉古國王安條克三世剛從埃及手中奪走猶太一帶，他在西元前 200 年於帕尼翁獲勝。',G('seleu','judea'));
S.note('magnesia190','In the north of Italy, the Boii surrender in 191 BC and the Po valley becomes Roman for good.','在義大利北部，波伊人於西元前 191 年投降，波河流域從此歸羅馬。',G('rom','cis'));
S.note('pydna168','The Illyrian king Gentius, his ally, is beaten within a month.','盟友伊利里亞國王根修斯也在一個月內戰敗。');
S.ins('carth149',()=>e2('maccabees','east',{y:-167,y2:-164},'jerusalem',['jud','seleu'],['judas'],['nMac'],s('The Maccabees revolt','馬加比家族起義'),
 s('King Antiochus IV bans Jewish worship and sets up a pagan altar in the Temple. A priest’s family takes to the hills, and Judas Maccabeus retakes and cleanses the Temple in 164 BC, which Hanukkah celebrates. Fighting goes on for years; by 141 BC his brother Simon rules an independent Judea.','塞琉古國王安條克四世禁止猶太禮儀，並在聖殿設立異教祭壇。一個祭司家族上山起義，猶大‧馬加比於西元前 164 年奪回並潔淨聖殿，光明節即紀念此事。戰事又持續多年，到西元前 141 年，其弟西門已統治獨立的猶太。'),{zoom:[7,10],set:G('jud','judea')}));
S.note('carth146','The coast of Tripoli stays with Rome’s allies, the kings of Numidia, who had won it from Carthage about 162 BC.','的黎波里沿岸則仍歸羅馬盟友努米底亞諸王，他們約在西元前 162 年從迦太基手中取得。');
S.ins('gracchi133',()=>e2('parthia141','east',{y:-141},'seleucia',['parth','seleu'],['mithri1'],['nMit'],s('The Parthians take Babylonia','安息人奪取巴比倫尼亞'),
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
S.ins('adrian378',()=>e2('julian363','late',[363,6,26],'samarra',['sas','emp'],['julian'],['nJul'],s('Julian dies in Persia; Mesopotamia is lost','尤利安戰死波斯，羅馬失去美索不達米亞'),
 s('Julian, the last emperor to worship the old gods, marches to the gates of Ctesiphon but cannot take it. On the way back he is killed by a spear near Samarra. His successor Jovian, with a starving army, buys a safe retreat by handing over Nisibis and the lands beyond the Tigris.','最後一位信奉舊神的皇帝尤利安進軍到泰西封城下，卻無法攻取，回程時在薩邁拉附近被長矛刺死。繼任的約維安率領飢餓的軍隊，只好交出尼西比斯與底格里斯河對岸的土地，換取安全撤退。'),{zoom:[12,18],r:[r('emp','julian','antioch','carrhae',[35.1,40.4],'ctesi','samarra')],set:G('sas','meso')}));
{const a=S.events.find(x=>x.id==='adrian378'),b=S.events.find(x=>x.id==='theod395');const m=a.set;delete m.g_meso;b.set=m;delete a.set}
S.note('vandals439','Of the peoples who had entered Spain, the Suebi stay in the north-west; the Visigoths, Rome’s allies in Gaul, take over the rest during the next decades.','進入西班牙的各族中，蘇維匯人留在西北部；羅馬在高盧的盟友西哥德人，則在往後數十年占有其餘地區。');
S.note('catal451','By now the Huns rule Pannonia and Dacia, and the Visigoths, settled in Aquitaine since 418, hold the south-west of Gaul.','此時匈人統治潘諾尼亞與達契亞；418 年起定居亞奎丹的西哥德人，則占有高盧西南部。');
S.ins('sack455',()=>e2('nedao454','late',{y:454},'nedao',['ger','hun'],['ardaric'],['nNed'],s('The empire of the Huns falls apart','匈人帝國瓦解'),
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
""".replace('e2(','S.e('))
t=open('rome.js').read()
if 'const {r}=S' not in t: open('rome.js','w').write(t.replace("const s=(a,b)=>[a,b];","const s=(a,b)=>[a,b];const {r}=S;",1))
