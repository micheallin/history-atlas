"""Iran from the Safavids to today, 1501-2026. Run: python3 iran.py <out.js>"""
from common import *
S=Story('iran'); E=S.E
for a in [('azer',"Iranian Azerbaijan (Tabriz)","亞塞拜然省（大不里士）",[[37.8,46.6]],1.6),('kurd',"Kurdistan and Kermanshah","庫德斯坦與克爾曼沙赫",[[35.4,46.9],[34.2,47.2]],1.3),('khuz',"Khuzestan","胡齊斯坦",[[31.7,49.2]],1.4),('khorram',"Khorramshahr and the border strip","霍拉姆沙赫爾與邊境地帶",[[30.7,48.25]],.6),('tehran',"Tehran and Qom","德黑蘭與庫姆",[[35.2,51]],1.6),('isfahan',"Isfahan","伊斯法罕",[[32.6,51.7],[33,54]],1.8),('fars',"Fars and Bushehr","法爾斯與布什爾",[[29.6,52.6],[28.4,52]],1.35),('hormoz',"Hormozgan","荷姆茲甘",[[27.9,55],[27.4,57.6]],.82),('kerman',"Kerman","克爾曼",[[30.3,57]],2),('sistan',"Sistan and Baluchistan","錫斯坦與俾路支斯坦",[[28.6,60.6],[30.9,61]],1.8),('khorasan',"Khorasan (Mashhad)","呼羅珊（馬什哈德）",[[36.3,59],[34.3,58.5],[36.4,56]],1.7),('caspian',"Gilan and Mazandaran","吉蘭與馬贊德蘭",[[37.1,49.6],[36.5,52.6]],1.2),
('herat',"Herat","赫拉特",[[34.3,62.4]],1.8),('kandahar',"Kandahar","坎達哈",[[31.8,65.6]],2.2),('kabul',"Kabul","喀布爾",[[34.6,68.8]],2),('merv',"Merv and the Turkmen steppe","梅爾夫與土庫曼草原",[[37.9,61.8],[38.8,57.5]],1.9),('bukhara',"Bukhara and Samarkand","布哈拉與撒馬爾罕",[[39.7,64.6],[39.7,67]],1.9),
('georgia',"Eastern Georgia","喬治亞東部",[[41.8,44.9]],1.3),('armenia',"Yerevan and Nakhchivan","葉里溫與納希切萬",[[40,44.6]],1.1),('shirvan',"Shirvan, Karabakh and Baku","希爾凡、卡拉巴赫與巴庫",[[40.3,48.4],[39.8,46.8]],1.4),('dagestan',"Dagestan","達吉斯坦",[[42.4,47.2]],1.3),
('mosul',"Mosul","摩蘇爾",[[36.2,43]],1.6),('baghdad',"Baghdad and central Iraq","巴格達與伊拉克中部",[[33.2,43.9]],1.8),('basra',"Basra","巴斯拉",[[30.7,46.6]],1.5)]: S.region(*a[:-1],round(a[-1]*(1 if a[0]=='khorram' else 1.15 if a[0] in('basra','baghdad','mosul','georgia','armenia','dagestan') else 1.5),2))
CORE='azer kurd khuz khorram tehran isfahan fars hormoz kerman sistan khorasan caspian'
S.ctl('aq','azer kurd tehran isfahan fars kerman armenia mosul baghdad'); S.ctl('localsF','khuz khorram hormoz sistan caspian kandahar georgia shirvan dagestan basra kabul'); S.ctl('uzbek','bukhara khorasan herat merv')
for a in [('safavid',"Shah Ismail and the Safavids","伊斯邁爾一世等薩法維國王","Safavids","薩法維",'#2f8f7f','薩'),('aq',"Aq Qoyunlu princes","白羊王朝諸王","Aq Qoyunlu","白羊",'#b9b08a','羊'),('uzbek',"Uzbek khans","烏茲別克諸汗","Uzbeks","烏茲別克",'#7f9f3a','烏'),('ottoman',"Ottoman sultans","鄂圖曼蘇丹","Ottomans","鄂圖曼",'#b3352f','鄂'),('localsF',"Local rulers","地方君主","Local rulers","地方君主",'#a59f94','地'),('mughal',"Mughal emperors (India)","蒙兀兒皇帝（印度）","Mughals","蒙兀兒",'#c7772f','蒙'),
('hotak',"Mahmud and Ashraf (Hotaki Afghans)","馬哈茂德與阿什拉夫（霍塔克阿富汗人）","Hotaki Afghans","霍塔克",'#8f5f3f','霍'),('russia',"Russia and the Soviet Union","俄羅斯／蘇聯","Russia / USSR","俄／蘇",'#3f6f4f','俄'),('afshar',"Nader Shah (Afsharids)","納迪爾沙（阿夫沙爾王朝）","Nader Shah","納迪爾",'#d0703a','納'),('zand',"Karim Khan (Zand)","卡里姆汗（贊德王朝）","Zands","贊德",'#c9a03f','贊'),('qajar',"Agha Mohammad Khan and the Qajars","阿迦·穆罕默德汗等卡札爾國王","Qajars","卡札爾",'#6b4f9f','卡'),('afghan',"Rulers of Afghanistan","阿富汗歷代統治者","Afghanistan","阿富汗",'#8a7a5a','阿'),
('britain',"Britain","英國","Britain","英國",'#9f3f5f','英'),('const',"The constitutionalists","立憲派","Constitutionalists","立憲派",'#3f7fb0','憲'),('pahlavi',"Reza Shah and Mohammad Reza Shah (Pahlavi)","禮薩汗與巴勒維國王（巴勒維王朝）","Pahlavis","巴勒維",'#3f5fa8','巴'),('mosaF',"Mosaddegh and the National Front","摩薩台（民族陣線）","National Front","民族陣線",'#4f9f8f','摩'),('separ',"Pishevari and Qazi Muhammad","皮謝瓦里與卡齊·穆罕默德（自治政府）","Autonomists","自治政府",'#c0507f','自'),
('usa',"The United States","美國","United States","美國",'#3f6fbf','美'),('ir',"Khomeini, Khamenei and the Islamic Republic","何梅尼、哈米尼（伊斯蘭共和國）","Islamic Republic","伊斯蘭共和國",'#2f7d4f','伊'),('iraqF',"Iraq","伊拉克","Iraq","伊拉克",'#7a7f3a','拉'),('israel',"Israel","以色列","Israel","以色列",'#5f8fd0','以'),('protest',"Protesters and reformists","抗議民眾與改革派","Protesters","抗議民眾",'#5fa05f','民'),('cauc',"Azerbaijan, Armenia and Georgia","亞塞拜然、亞美尼亞、喬治亞（獨立國）","Caucasus states","高加索三國",'#9f8fc0','高'),('stans',"Turkmenistan and Uzbekistan","土庫曼與烏茲別克（獨立國）","Central Asian states","中亞諸國",'#b0a05f','中')]: S.fac(*a)
for a in [('tabriz',38.08,46.29,"Tabriz","大不里士"),('qazvin',36.27,50.0,"Qazvin","加茲溫"),('isfahanC',32.65,51.67,"Isfahan","伊斯法罕"),('amasya',40.65,35.83,"Amasya","阿馬西亞"),('hormuzI',27.06,56.46,"Hormuz Island","荷姆茲島"),('kandaharC',31.61,65.71,"Kandahar","坎達哈"),('rasht',37.28,49.58,"Rasht","拉什特"),('ganja',40.68,46.36,"Ganja","占賈"),('shiraz',29.59,52.58,"Shiraz","設拉子"),('mashhad',36.3,59.6,"Mashhad","馬什哈德"),('teh',35.69,51.39,"Tehran","德黑蘭"),('tbilisi',41.69,44.8,"Tbilisi (Tiflis)","提比里斯"),('turkm',37.43,47.9,"Turkmenchay","土庫曼恰伊"),('abadan',30.34,48.29,"Abadan","阿巴丹"),('qom',34.64,50.88,"Qom","庫姆"),('mahabad',36.76,45.72,"Mahabad","馬哈巴德"),('abumusa',25.87,55.03,"Abu Musa and the Tunbs","阿布穆薩島與大小通布島"),('kashan',33.95,51.37,"Fin Garden, Kashan","卡尚芬園"),('bushehr',28.92,50.84,"Bushehr","布什爾"),('najaf',32.0,44.34,"Najaf","納傑夫"),('beirut',33.89,35.5,"Beirut","貝魯特"),('damascus',33.51,36.3,"Damascus","大馬士革"),('natanz',33.72,51.73,"Natanz","納坦茲"),('baghdadC',33.31,44.37,"Baghdad","巴格達"),('saqqez',36.25,46.27,"Saqqez","薩格茲"),('islamabad',33.69,73.05,"Islamabad","伊斯蘭馬巴德"),('delhi',28.65,77.24,"Delhi","德里"),('karun',30.42,48.2,"Shatt al-Arab","阿拉伯河")]: S.place(*a)
for a in [('mervB',37.66,62.19,"Merv","梅爾夫"),('chald',39.09,44.3,"Chaldiran","查爾迪蘭"),('damghan',36.17,54.35,"Damghan","達姆甘"),('karnal',29.69,76.99,"Karnal","卡納爾"),('kermanC',30.28,57.08,"Kerman","克爾曼"),('aslan',39.43,47.4,"Aslanduz","阿斯蘭杜茲"),('heratC',34.35,62.2,"Herat","赫拉特"),('geok',38.16,57.97,"Geok Tepe","格奧克泰佩"),('khorramC',30.44,48.18,"Khorramshahr","霍拉姆沙赫爾"),('tabas',33.07,55.89,"Desert One, near Tabas","塔巴斯附近沙漠"),('halabja',35.18,45.98,"Halabja","哈拉布賈"),('gulfB',26.67,56.03,"Persian Gulf","波斯灣"),('hormuz',26.57,56.25,"Strait of Hormuz","荷姆茲海峽"),('telaviv',32.08,34.78,"Tel Aviv","特拉維夫"),('fordow',34.88,50.99,"Fordow","福爾多"),('minab',27.11,57.08,"Minab","米納布")]: S.place(*a,'battle')
for a in [('ismail',"Ismail I","伊斯邁爾一世",'safavid','1487–1524',"Founder of the Safavid state","薩法維王朝建立者"),('tahmasp',"Tahmasp I","塔赫瑪斯普一世",'safavid','r. 1524–1576',"Held the state together","守住王朝"),('abbas',"Abbas I 'the Great'","阿拔斯一世（大帝）",'safavid','r. 1588–1629',"Recovered the lost lands, built Isfahan","收復失土、營建伊斯法罕"),('husayn',"Soltan Hoseyn","蘇丹胡笙",'safavid','r. 1694–1722',"Surrendered Isfahan","獻出伊斯法罕"),('mahmud',"Mahmud Hotak","馬哈茂德·霍塔克",'hotak','d. 1725',"Took Isfahan","攻下伊斯法罕"),('mirwais',"Mirwais Hotak","米爾韋斯·霍塔克",'hotak','d. 1715',"Rose at Kandahar","在坎達哈起事"),('nader',"Nader Shah","納迪爾沙",'afshar','d. 1747',"Last great conqueror from Iran","伊朗最後一位大征服者"),('karim',"Karim Khan Zand","卡里姆汗·贊德",'zand','c. 1705–1779',"Ruled from Shiraz","以設拉子為都"),('agha',"Agha Mohammad Khan","阿迦·穆罕默德汗",'qajar','d. 1797',"Reunited Iran, made Tehran the capital","重新統一、定都德黑蘭"),('fath',"Fath-Ali Shah","法特赫·阿里沙",'qajar','r. 1797–1834',"Lost the Caucasus","失去高加索"),('abbasm',"Abbas Mirza","阿拔斯·米爾扎",'qajar','1789–1833',"Crown prince and army reformer","王儲、改革軍隊"),
('naser',"Naser al-Din Shah","納賽爾丁沙",'qajar','r. 1848–1896',"Sold concessions to foreigners","出售特許權給外國人"),('amirk',"Amir Kabir","阿米爾·卡比爾",'qajar','1807–1852',"Reforming chief minister","推動改革的首相"),('shirazi',"Mirza Shirazi","米爾扎·設拉齊",'const','1815–1895',"Issued the tobacco fatwa","發布禁菸教令"),('darcy',"William Knox D'Arcy","威廉·諾克斯·達西",'britain','1849–1917',"Holder of the oil concession","石油特許權持有人"),('mozaffar',"Mozaffar ad-Din Shah","穆札法爾丁沙",'qajar','r. 1896–1907',"Granted the constitution","頒布憲法"),('mali',"Mohammad Ali Shah","穆罕默德·阿里沙",'qajar','r. 1907–1909',"Shelled parliament","砲轟國會"),('shuster',"Morgan Shuster","摩根·舒斯特",'usa','1877–1960',"American treasurer-general","美籍財政總監"),
('reza',"Reza Shah","禮薩汗（禮薩沙）",'pahlavi','1878–1944',"Soldier who became shah","由軍人登基為王"),('mrp',"Mohammad Reza Pahlavi","穆罕默德·禮薩·巴勒維",'pahlavi','1919–1980',"The last shah","末代國王"),('mosad',"Mohammad Mosaddegh","穆罕默德·摩薩台",'mosaF','1882–1967',"Prime minister who nationalised oil","將石油收歸國有的首相"),('qavam',"Ahmad Qavam","艾哈邁德·蓋瓦姆",'pahlavi','d. 1955',"Prime minister in the 1946 crisis","1946 年危機時的首相"),('pishe',"Ja'far Pishevari","賈法爾·皮謝瓦里",'separ','d. 1947',"Head of the Azerbaijan government","亞塞拜然自治政府首腦"),('qazi',"Qazi Muhammad","卡齊·穆罕默德",'separ','d. 1947',"President at Mahabad","馬哈巴德共和國總統"),
('khom',"Ruhollah Khomeini","魯霍拉·何梅尼",'ir','d. 1989',"Leader of the revolution","革命領袖"),('bani',"Abolhassan Banisadr","阿布哈桑·巴尼薩德爾",'ir','1933–2021',"First president, impeached","首任總統，遭彈劾"),('saddam',"Saddam Hussein","薩達姆·海珊",'iraqF','1937–2006',"President of Iraq","伊拉克總統"),('carter',"Jimmy Carter","吉米·卡特",'usa','1924–2024',"US president in the hostage crisis","人質危機時的美國總統"),('montaz',"Hussein-Ali Montazeri","蒙塔澤里",'ir','1922–2009',"Heir apparent who objected to the executions","反對處決而失勢的接班人"),('khamen',"Ali Khamenei","阿里·哈米尼",'ir','1939–2026',"Supreme leader 1989–2026","最高領袖（1989–2026）"),('khatami',"Mohammad Khatami","穆罕默德·哈塔米",'protest','b. 1943',"Reformist president","改革派總統"),('ahma',"Mahmoud Ahmadinejad","馬哈茂德·艾哈邁迪內賈德",'ir','b. 1956',"President 2005–2013","總統（2005–2013）"),('mousavi',"Mir-Hossein Mousavi","米爾-侯賽因·穆薩維",'protest','b. 1942',"Candidate of the Green Movement","綠色運動候選人"),('rouhani',"Hassan Rouhani","哈桑·羅哈尼",'ir','b. 1948',"President who signed the nuclear deal","簽下核協議時的總統"),('solei',"Qasem Soleimani","卡西姆·蘇雷曼尼",'ir','1957–2020',"Quds Force commander","聖城軍指揮官"),('amini',"Mahsa (Jina) Amini","瑪莎·艾米尼（吉娜）",'protest','1999–2022',"Died in morality-police custody","在道德警察拘留中死亡"),('raisi',"Ebrahim Raisi","易卜拉欣·萊希",'ir','1960–2024',"President killed in a crash","墜機身亡的總統"),('pezesh',"Masoud Pezeshkian","馬蘇德·佩澤希齊揚",'ir','b. 1954',"President since 2024","2024 年起的總統"),('trump',"Donald Trump","唐納·川普",'usa','b. 1946',"US president","美國總統"),('netan',"Benjamin Netanyahu","班傑明·納坦雅胡",'israel','b. 1949',"Israeli prime minister","以色列總理"),('mojtaba',"Mojtaba Khamenei","穆傑塔巴·哈米尼",'ir','b. 1969',"Supreme leader since March 2026","2026 年 3 月起的最高領袖")]: S.who(*a)

S.SRC.update(chinadeal={'n':["RFE/RL, 'Iranian-China deal' explainer, 2020","自由歐洲電台：伊朗與中國協議解說（2020 年）"],'url':'https://www.rferl.org/a/explainer-iranian-china-deal-anger-among-iranians/30724344.html'},
 dobbins={'n':["James Dobbins, 'Engaging Iran' (USIP)","詹姆斯·多賓斯：與伊朗打交道（美國和平研究所）"],'url':'https://iranprimer.usip.org/node/36'},
 cutties={'n':["US Office of the Historian: Iran","美國國務院歷史文獻辦公室：伊朗"],'url':'https://history.state.gov/countries/iran'})
# ---------- 1 Safavids
E('ism','saf',1501,'tabriz',("A teenage sheikh makes Iran Shia","少年國王讓伊朗改奉什葉派"),
 ("Ismail, about fourteen, leads Turkmen followers called Qizilbash into Tabriz, beats the Aq Qoyunlu and is crowned shah. He makes Twelver Shiism the state religion of a mostly Sunni land, by preaching and by force. Shirvan and Yerevan come under him as well. Why it matters today: this is where Iran's Shia identity begins, and with it the religious line between Iran and most of its neighbours.",
  "約 14 歲的伊斯邁爾率領稱為「紅頭軍」的土庫曼信徒進入大不里士，擊敗白羊王朝，加冕為王。當時居民多屬遜尼派，他以宣教加強迫的方式，把十二伊瑪目什葉派定為國教。希爾凡與葉里溫也歸他管轄。對今天的影響：伊朗的什葉派身分由此開始，它與多數鄰國的宗教分界也由此開始。"),
 set={'azer armenia shirvan':'safavid'},side='safavid aq',who='ismail',src=['Ismail I|伊斯邁爾一世','Safavid conversion of Iran to Shia Islam|薩法維王朝推行什葉派'],r=[rt('safavid','ismail',[40.68,47.6],'tabriz')])
E('ism2','saf',1503,'shiraz',("The rest of Iran falls to Ismail","伊斯邁爾取得伊朗各地"),
 ("In a few years Ismail defeats the remaining Aq Qoyunlu princes and takes central and southern Iran, then Baghdad in 1508. For the first time in centuries most of the Iranian plateau has one ruler of its own. Shia scholars from Jabal Amil in Lebanon are invited to teach the new creed.",
  "幾年之內，伊斯邁爾擊敗白羊王朝剩下的諸王，取得伊朗中部與南部，1508 年再下巴格達。伊朗高原大部分地區數百年來首度有了自己的統一君主。他還從黎巴嫩的阿米勒山區請來什葉派學者傳授新教義。"),
 y2=1508,set={'kurd tehran isfahan fars kerman caspian khuz khorram hormoz sistan mosul baghdad':'safavid'},side='safavid aq',who='ismail',src=['Ismail I|伊斯邁爾一世','Safavid Iran|薩法維王朝','Safavid conversion of Iran to Shia Islam|薩法維王朝推行什葉派'],r=[rt('safavid','ismail','tabriz','isfahanC','shiraz'),rt('safavid','ismail','isfahanC','baghdadC')],
 unc=["The south coast and Khuzestan kept local rulers for a long time; the colour shows overall Safavid claims.","南部沿海與胡齊斯坦長期仍有地方君主，此處依薩法維的最高宗主權上色。"])
E('merv1','saf',1510,'mervB',("Merv: Khorasan taken from the Uzbeks","梅爾夫之戰：從烏茲別克人手中取得呼羅珊"),
 ("On 2 December 1510 Ismail defeats the Uzbeks at Merv, where their khan Muhammad Shaybani is killed. Mashhad, Herat and Merv join the Safavid state. The Uzbeks keep Bukhara and go on raiding Khorasan for generations.",
  "1510 年 12 月 2 日，伊斯邁爾在梅爾夫擊敗烏茲別克人，對方的昔班尼汗陣亡。馬什哈德、赫拉特與梅爾夫歸入薩法維版圖。烏茲別克人仍保有布哈拉，此後幾代人不斷侵擾呼羅珊。"),
 m=12,dd=2,set={'khorasan herat merv':'safavid'},side='safavid uzbek',who='ismail',src=['Battle of Merv|梅爾夫戰役'],r=[rt('safavid','ismail','isfahanC','mashhad','mervB')])
E('chal','saf',1514,'chald',("Chaldiran: cavalry against cannon","查爾迪蘭：騎兵對上大砲"),
 ("The Ottoman sultan Selim, who fears Ismail's followers in Anatolia, beats him at Chaldiran with artillery and muskets that the Safavids lack. Tabriz is occupied only briefly, but eastern Anatolia and then the Mosul area are gone, and the frontier between the two states starts to settle near today's Turkish border.",
  "鄂圖曼蘇丹塞利姆擔心伊斯邁爾在安納托利亞的信徒，於查爾迪蘭以大砲與火槍擊敗沒有砲兵的薩法維軍。大不里士只短暫被占，但安納托利亞東部與隨後的摩蘇爾一帶從此失去，兩國邊界開始在今日土耳其與伊朗的邊境一帶成形。"),
 set={'mosul':'ottoman'},side='safavid ottoman',who='ismail',src=['Battle of Chaldiran|查爾迪蘭戰役'],r=[rt('ottoman',['Selim I','塞利姆一世'],[39.7,39.5],'chald','tabriz'),rt('safavid','ismail','tabriz','chald')])
E('amas','saf',1555,'amasya',("Peace of Amasya: Iraq to the Ottomans","阿馬西亞和約：伊拉克歸鄂圖曼"),
 ("Suleiman had captured Baghdad in December 1534. After twenty more years of war Tahmasp I signs peace on 29 May 1555: the Ottomans keep Iraq and western Georgia and Armenia, while Iran keeps Tabriz, eastern Georgia, eastern Armenia, Azerbaijan and Dagestan. Tabriz is too close to the front, and the capital moves to Qazvin.",
  "蘇萊曼已於 1534 年 12 月攻占巴格達。又打了二十年後，塔赫瑪斯普一世於 1555 年 5 月 29 日簽約：鄂圖曼保有伊拉克與喬治亞、亞美尼亞西部，伊朗保有大不里士、喬治亞東部、亞美尼亞東部、亞塞拜然與達吉斯坦。大不里士離前線太近，首都遷往加茲溫。"),
 m=5,dd=29,set={'baghdad basra':'ottoman','georgia dagestan':'safavid'},side='safavid ottoman',who='tahmasp',src=['Peace of Amasya|阿馬西亞和約','Ottoman–Safavid War (1532–1555)|鄂圖曼薩法維戰爭（1532–1555 年）','Tahmasp I|塔赫瑪斯普一世'])
E('loss90','saf',1590,'tabriz',("The low point of 1590","1590 年的谷底"),
 ("Civil strife lets the Ottomans take the Caucasus and, in 1585, Tabriz, while the Uzbeks overrun much of Khorasan and Herat. The young Abbas I accepts a humiliating peace on 21 March 1590 so that he can deal with one enemy at a time.",
  "內鬥讓鄂圖曼趁機奪走高加索，1585 年又占領大不里士，烏茲別克人則攻占呼羅珊大部與赫拉特。年輕的阿拔斯一世於 1590 年 3 月 21 日接受屈辱的和約，好先集中力量對付一個敵人。"),
 m=3,dd=21,set={'azer kurd armenia georgia shirvan dagestan':'ottoman','khorasan herat merv':'uzbek'},side='safavid ottoman uzbek',who='abbas',src=['Ottoman–Safavid War (1578–1590)|鄂圖曼薩法維戰爭（1578–1590 年）','Abbas the Great|阿拔斯大帝'])
E('abb','saf',1598,'isfahanC',("Abbas the Great and Isfahan","阿拔斯大帝與伊斯法罕"),
 ("Abbas builds a paid army of gholams, soldiers of Georgian, Armenian and Circassian origin who answer to him and not to the tribes, and takes advice from the English brothers Shirley. He drives the Uzbeks out of Khorasan and Herat in 1598 and moves the capital to Isfahan, which becomes one of the great cities of its day.",
  "阿拔斯建立支薪的「古拉姆」部隊，兵源多為喬治亞、亞美尼亞與切爾克斯人，只聽命於他而不屬部族，並請教英國雪利兄弟。1598 年他把烏茲別克人趕出呼羅珊與赫拉特，再遷都伊斯法罕，使它成為當時的世界名城。"),
 set={'khorasan herat merv':'safavid'},side='safavid uzbek',who='abbas',src=['Abbas the Great|阿拔斯大帝'],r=[rt('safavid','abbas','qazvin','mashhad','heratC')],
 works=[wk(("Travels in Persia","《波斯遊記》"),("Jean Chardin","夏爾丹"),("The French jeweller lived in Isfahan in the 1660s and 1670s. His volumes are among the fullest Western descriptions of the Safavid capital.","這位法國珠寶商在 1660、1670 年代住過伊斯法罕，他的多卷遊記是西方對薩法維首都最詳盡的描寫之一。"),'Jean Chardin')])
E('abb2','saf',1603,'ganja',("The Caucasus and the north-west recovered","收復高加索與西北"),
 ("From 1603 the new army wins back Tabriz, Yerevan, Azerbaijan and eastern Georgia; the Ottomans recognise this in the treaty of 20 November 1612. It is also brutal: later campaigns in Kakheti kill tens of thousands of Georgians and deport many more to Iran.",
  "1603 年起，新軍收復大不里士、葉里溫、亞塞拜然與喬治亞東部，鄂圖曼在 1612 年 11 月 20 日的條約中承認。這段歷史也很殘酷：後來討伐卡赫季時，有數萬喬治亞人被殺，更多人被遷往伊朗。"),
 y2=1612,set={'azer kurd armenia georgia shirvan dagestan':'safavid'},side='safavid ottoman',who='abbas',src=['Ottoman–Safavid war (1603–1612)|鄂圖曼薩法維戰爭（1603–1612 年）','Abbas the Great|阿拔斯大帝'],r=[rt('safavid','abbas','isfahanC','tabriz','ganja')])
E('horm','saf',1622,'hormuzI',("Hormuz taken from the Portuguese","從葡萄牙人手中奪下荷姆茲"),
 ("With ships of the English East India Company, Abbas's army ends Portugal's century on Hormuz Island, the key to the Gulf. Soon afterwards he also retakes Baghdad from the Ottomans.",
  "阿拔斯的軍隊借助英國東印度公司的船艦，結束了葡萄牙人對荷姆茲島長達一世紀的控制，那裡是波斯灣的咽喉。不久後他又從鄂圖曼手中奪回巴格達。"),
 set={'baghdad':'safavid'},side='safavid britain',who='abbas',src=['Anglo-Persian capture of Hormuz|英波聯軍攻占荷姆茲','Ottoman–Safavid War (1623–1639)|鄂圖曼薩法維戰爭（1623–1639 年）'],y2=1624)
E('zuhab','saf',1639,'baghdadC',("Treaty of Zuhab: a border that lasted","祖哈布條約：沿用至今的邊界"),
 ("The Ottomans recapture Baghdad in 1638. The treaty of 17 May 1639 leaves Iraq to them and the Caucasus lands east of it to Iran. Why it matters today: the line drawn here is close to the present border between Iran and Iraq and Turkey, and it left many Shia Arabs and holy cities such as Najaf and Karbala on the other side.",
  "鄂圖曼於 1638 年再度攻下巴格達。1639 年 5 月 17 日的條約把伊拉克留給鄂圖曼，高加索東半部留給伊朗。對今天的影響：這條線與今日伊朗和伊拉克、土耳其的邊界相去不遠，許多什葉派阿拉伯人以及納傑夫、卡爾巴拉等聖城，也從此留在邊界另一側。"),
 m=5,dd=17,set={'baghdad':'ottoman'},side='safavid ottoman',src=['Treaty of Zuhab|祖哈布條約'])
E('kand','saf',1649,'kandaharC',("Kandahar changes hands again","坎達哈再度易手"),
 ("Iran and Mughal India had long disputed Kandahar; its Safavid governor had handed it to the Mughals in 1638. Kabul has been Mughal since Babur took it in 1504. Abbas II takes Kandahar back in 1649 and three Mughal sieges fail to recover it.",
  "伊朗與印度蒙兀兒帝國長期爭奪坎達哈，喀布爾自 1504 年巴布爾取得後一直屬於蒙兀兒；坎達哈則在 1638 年由薩法維的總督獻給蒙兀兒。阿拔斯二世於 1649 年奪回，蒙兀兒三次圍攻都未能收復。"),
 set={'kandahar':'safavid','kabul':'mughal'},side='safavid mughal',src=['Mughal–Safavid war (1649–1653)|蒙兀兒薩法維戰爭（1649–1653 年）'])
# ---------- 2 Storm
E('hotk','storm',1709,'kandaharC',("Mirwais rises at Kandahar","米爾韋斯在坎達哈起事"),
 ("Mirwais Hotak, a Pashtun leader, kills the harsh Safavid governor Gurgin Khan and makes Kandahar independent. The court in Isfahan, weak and pressing Shiism on Sunni subjects, cannot put him down. Herat breaks away a few years later.",
  "普什圖領袖米爾韋斯·霍塔克殺死嚴苛的薩法維總督古爾金汗，坎達哈宣告自立。伊斯法罕的朝廷積弱，又向遜尼派臣民施壓改宗，無力平亂。幾年後赫拉特也脫離控制。"),
 set={'kandahar':'hotak','herat':'localsF'},side='safavid hotak',who='mirwais husayn',src=['Hotak dynasty|霍塔克王朝'])
E('isf22','storm',1722,'isfahanC',("Isfahan starves and surrenders","伊斯法罕圍城：飢餓中投降"),
 ("Mirwais's son Mahmud marches on the capital and besieges it from March to October 1722. Famine kills a great many of the inhabitants. On 23 October Shah Soltan Hoseyn gives up his crown to Mahmud, and Safavid power is broken.",
  "米爾韋斯之子馬哈茂德進軍首都，從 1722 年 3 月圍到 10 月，大批居民餓死。10 月 23 日，蘇丹胡笙把王冠讓給馬哈茂德，薩法維政權就此瓦解。"),
 m=10,dd=23,set={'isfahan fars kerman tehran':'hotak'},side='hotak safavid',who='mahmud husayn',src=['Siege of Isfahan|伊斯法罕圍城'],r=[rt('hotak','mahmud','kandaharC','kermanC','isfahanC')])
E('part','storm',1724,'rasht',("Russia and the Ottomans divide the rest","俄國與鄂圖曼瓜分其餘地區"),
 ("Peter the Great takes Derbent, Baku and the Caspian provinces in 1722–23. By a treaty of June 1724 Russia and the Ottomans share north and west Iran between them. For the first time a European power joins in dividing Iran.",
  "彼得大帝於 1722 至 1723 年取得傑爾賓特、巴庫與裏海沿岸各省。1724 年 6 月，俄國與鄂圖曼訂約瓜分伊朗北部與西部。這是歐洲強權首度參與瓜分伊朗。"),
 set={'caspian shirvan dagestan':'russia','azer kurd armenia georgia':'ottoman'},side='russia ottoman',src=['Russo-Persian War (1722–1723)|俄波戰爭（1722–1723 年）','Treaty of Constantinople (1724)|君士坦丁堡條約（1724 年）'],r=[rt('russia',['Peter the Great','彼得大帝'],[43.6,47.6],[42.05,48.3],[40.4,49.9],'rasht')],
 unc=["Shares are simplified: the Ottomans also held parts of Shirvan inland from the coast.","分界已簡化：希爾凡內陸有一部分也由鄂圖曼占領。"])
E('nad1','storm',1729,'damghan',("Nader drives out the Afghans","納迪爾趕走阿富汗人"),
 ("Nader, a warrior of humble birth from the Afshar tribe, fights for a surviving Safavid prince. He takes Mashhad, breaks the Hotaki army at Damghan in 1729 and frees Isfahan.",
  "阿夫沙爾部出身低微的戰士納迪爾，為倖存的薩法維王子作戰。他先取馬什哈德，1729 年在達姆甘擊潰霍塔克軍，收復伊斯法罕。"),
 set={'isfahan fars kerman tehran':'safavid'},side='safavid hotak',who='nader',src=['Hotak dynasty|霍塔克王朝','Nader Shah|納迪爾沙'],r=[rt('safavid','nader','mashhad','damghan','isfahanC')])
E('nad2','storm',1735,'ganja',("The lost north is won back","收復北方失土"),
 ("Nader beats the Ottomans in the west and the Caucasus and secures Herat. Russia, wanting an ally against the Ottomans, hands back its share by the treaties of Resht (1732) and Ganja (1735).",
  "納迪爾在西部與高加索擊敗鄂圖曼，並控制赫拉特。俄國想拉攏他對抗鄂圖曼，便以拉什特條約（1732 年）與占賈條約（1735 年）歸還所占土地。"),
 set={'caspian shirvan dagestan azer kurd armenia georgia herat':'safavid'},side='safavid ottoman russia',who='nader',src=['Treaty of Resht|拉什特條約','Treaty of Ganja|占賈條約','Nader Shah|納迪爾沙'])
E('nad3','storm',1736,'ganja',("Nader makes himself shah","納迪爾自立為王"),
 ("In 1736 Nader deposes the last Safavid child-king and takes the throne himself. He tries to soften the quarrel between Shia and Sunni, partly to make peace with the Ottomans, but the policy does not outlive him.",
  "1736 年納迪爾廢黜薩法維最後的幼主，自立為王。他想緩和什葉派與遜尼派的對立，部分原因是為了與鄂圖曼議和，但這項政策沒能在他死後延續。"),
 set={CORE+' caspian shirvan dagestan armenia georgia herat merv':'afshar'},side='afshar safavid',who='nader',src=['Nader Shah|納迪爾沙'])
E('delhiE','storm',1739,'karnal',("Karnal and the sack of Delhi","卡納爾之戰與洗劫德里"),
 ("After taking Kandahar in 1738 and Kabul, Nader crushes the Mughal army at Karnal on 24 February 1739 and occupies Delhi. After a riot his troops massacre the population. He leaves with the Peacock Throne and enormous treasure, keeping the lands west of the Indus.",
  "納迪爾於 1738 年攻下坎達哈，再取喀布爾，1739 年 2 月 24 日在卡納爾擊潰蒙兀兒軍並占領德里。城中發生暴動後，他的軍隊大肆屠殺居民。他帶走孔雀王座與無數財寶，並保有印度河以西的土地。"),
 m=2,dd=24,set={'kandahar kabul':'afshar'},side='afshar mughal',who='nader',src=["Nader Shah's invasion of India|納迪爾沙入侵印度",'Battle of Karnal|卡納爾戰役'],r=[rt('afshar','nader','kandaharC',[34.53,69.17],[34,71.5],'karnal','delhi')])
E('nadend','storm',1747,'mashhad',("Nader is murdered and Iran falls apart","納迪爾遇刺，伊朗四分五裂"),
 ("Nader grows cruel and suspicious, and on 20 June 1747 he is murdered during a revolt. One of his commanders, Ahmad Shah Durrani, founds an Afghan kingdom at Kandahar that soon takes Kabul and Herat. Georgia and the khanates of the Caucasus go their own way; Nader's family keeps only Khorasan.",
  "納迪爾晚年殘暴多疑，1747 年 6 月 20 日在一場叛亂中遇刺。部將艾哈邁德沙·杜蘭尼在坎達哈建立阿富汗王國，隨後取得喀布爾與赫拉特。喬治亞與高加索各汗國各自為政，納迪爾的後人只守住呼羅珊。"),
 m=6,dd=20,set={'kandahar kabul herat':'afghan','georgia armenia shirvan dagestan merv':'localsF','azer kurd khuz khorram tehran isfahan fars hormoz kerman sistan caspian':'localsF'},side='afshar afghan',who='nader',src=['Nader Shah|納迪爾沙','Durrani Empire|杜蘭尼帝國'])
E('zandE','storm',1751,'shiraz',("Karim Khan's quiet reign","卡里姆汗的太平歲月"),
 ("Karim Khan Zand wins the long contest between the chiefs and rules most of Iran, except Khorasan and Baluchistan, from Shiraz. He refuses the title of shah and calls himself the people's representative. His reign is remembered as a time of rest after decades of war.",
  "卡里姆汗·贊德在群雄爭戰中勝出，以設拉子為都，統治呼羅珊與俾路支斯坦以外的大部分伊朗。他不稱王，自稱「人民的代表」。這段時期在後人記憶中，是數十年戰亂後的喘息。"),
 y2=1779,set={'azer kurd khuz khorram tehran isfahan fars hormoz kerman caspian':'zand'},side='zand',who='karim',src=['Karim Khan Zand|卡里姆汗·贊德'],
 unc=["He controlled the north and Azerbaijan only from the early 1760s.","北方與亞塞拜然要到 1760 年代初才由他控制。"])
E('aghaE','storm',1794,'kermanC',("Agha Mohammad Khan ends the Zands","阿迦·穆罕默德汗滅贊德"),
 ("Agha Mohammad Khan, chief of the Qajar tribe, had been castrated as a boy by Nader's successor. He makes Tehran his capital in 1786 and in 1794 destroys the last Zand prince at Kerman with terrible cruelty to the city. Khorasan follows in 1796.",
  "卡札爾部首領阿迦·穆罕默德汗，幼時曾被納迪爾的繼承人閹割。他於 1786 年定都德黑蘭，1794 年在克爾曼消滅最後一位贊德君主，並殘酷報復全城。1796 年他再取呼羅珊。"),
 y2=1796,set={CORE:'qajar'},side='qajar zand',who='agha',src=['Agha Mohammad Khan Qajar|阿迦·穆罕默德汗','Lotf Ali Khan|洛特夫·阿里汗'],r=[rt('qajar','agha','teh','shiraz','kermanC'),rt('qajar','agha','teh','mashhad')])
E('tifl','storm',1795,'tbilisi',("The sack of Tiflis","洗劫提比里斯"),
 ("Georgia had put itself under Russian protection in 1783. In September 1795 Agha Mohammad Khan defeats its king, burns Tiflis and carries off thousands of captives; the khanates of Yerevan and Shirvan submit. He is murdered on campaign in 1797. Georgia turns to Russia, which annexes it in 1801 and is now Iran's neighbour.",
  "喬治亞已於 1783 年接受俄國保護。1795 年 9 月，阿迦·穆罕默德汗擊敗喬治亞國王，焚掠提比里斯並擄走數千人，葉里溫與希爾凡的汗國也稱臣。1797 年他在出征途中遇刺。喬治亞轉向俄國，1801 年遭俄國併吞，俄國從此與伊朗接壤。"),
 y2=1801,set={'armenia shirvan dagestan':'qajar','georgia':'russia'},side='qajar russia',who='agha',src=['Battle of Krtsanisi|克爾察尼西戰役','Kingdom of Kartli-Kakheti|卡特利－卡赫季王國','Agha Mohammad Khan Qajar|阿迦·穆罕默德汗'],r=[rt('qajar','agha','teh','ganja','tbilisi')])
# ---------- 3 Qajar
E('guli','qaj',1813,'aslan',("Gulistan: the first great loss","古利斯坦條約：第一次重大割地"),
 ("Crown prince Abbas Mirza fights Russia from 1804 and is routed at Aslanduz in October 1812. By the treaty of 24 October 1813 Iran gives up Dagestan, eastern Georgia and most of what is now the Republic of Azerbaijan. British and French offers of alliance had come and gone with Europe's own wars.",
  "王儲阿拔斯·米爾扎自 1804 年起與俄國作戰，1812 年 10 月在阿斯蘭杜茲慘敗。1813 年 10 月 24 日簽約，伊朗割讓達吉斯坦、喬治亞東部與今日亞塞拜然共和國大部。英、法的結盟承諾則隨歐洲戰局反覆，說變就變。"),
 m=10,dd=24,set={'shirvan dagestan':'russia'},side='qajar russia',who='abbasm fath',src=['Russo-Persian War (1804–1813)|俄波戰爭（1804–1813 年）','Treaty of Gulistan|古利斯坦條約'],r=[rt('russia',['Kotlyarevsky','科特利亞列夫斯基'],'tbilisi','ganja','aslan'),rt('qajar','abbasm','tabriz','aslan')])
E('turk','qaj',1828,'turkm',("Turkmenchay: humiliation on the Aras","土庫曼恰伊條約：以阿拉斯河為界"),
 ("A second war goes worse. Russia takes Yerevan and even Tabriz. The treaty of 22 February 1828 fixes the border at the Aras River, adds a heavy indemnity and gives Russian subjects special legal rights. Why it matters today: 'Turkmenchay' is still used as a byword for a bad deal with foreigners. In 2020 critics called a planned agreement with China a second Turkmenchay.",
  "第二次戰爭更慘，俄軍攻下葉里溫，連大不里士也失守。1828 年 2 月 22 日簽約，邊界定在阿拉斯河，另付鉅額賠款，並給予俄國臣民法律特權。對今天的影響：「土庫曼恰伊」至今仍被用來比喻喪權辱國的協議，2020 年伊朗打算與中國簽訂長期協議時，批評者就稱它是「第二個土庫曼恰伊」。"),
 m=2,dd=22,set={'armenia':'russia'},side='qajar russia',who='abbasm fath',src=['chinadeal','Treaty of Turkmenchay|土庫曼恰伊條約','Russo-Persian War (1826–1828)|俄波戰爭（1826–1828 年）'],r=[rt('russia',['Paskevich','帕斯凱維奇'],'tbilisi',[40.18,44.5],'tabriz')])
E('grib','qaj',1829,'teh',("A mob storms the Russian legation","群眾攻入俄國使館"),
 ("On 11 February 1829 a crowd in Tehran, stirred up by preachers, storms the Russian mission and kills the envoy, the playwright Alexander Griboyedov, and almost all his staff. The shah sends a prince to St Petersburg to apologise.",
  "1829 年 2 月 11 日，德黑蘭群眾在宗教人士鼓動下攻入俄國使館，殺害公使、劇作家格里博耶多夫及幾乎全部館員。國王派王子前往聖彼得堡謝罪。"),
 m=2,dd=11,side='qajar russia',who='fath',src=['Alexander Griboyedov|格里博耶多夫'])
E('kabir','qaj',1852,'kashan',("Amir Kabir, the reformer who was killed","改革者阿米爾·卡比爾之死"),
 ("As chief minister from 1848, Amir Kabir cuts court pensions, builds up the army and founds the Dar ul-Funun, Iran's first modern college. He also crushes the Babi movement, whose founder is shot in 1850. The court turns the young Naser al-Din Shah against him, and he is murdered in a bathhouse on 10 January 1852.",
  "阿米爾·卡比爾自 1848 年出任首相，削減宮廷年金、整頓軍隊，並創辦伊朗第一所現代學院「技藝學院」。他也鎮壓巴比教派，其創始人於 1850 年遭槍決。宮廷勢力挑撥年輕的納賽爾丁沙，他於 1852 年 1 月 10 日在浴室中遇害。"),
 m=1,dd=10,side='qajar',who='amirk naser',src=['Amir Kabir|阿米爾·卡比爾','Báb|巴孛'])
E('herat','qaj',1857,'bushehr',("Herat lost to a British threat","英國出兵，赫拉特得而復失"),
 ("Iran captures Herat in October 1856. Britain, guarding the road to India, lands troops at Bushehr. In the treaty of Paris of 4 March 1857 Iran leaves Herat and gives up its claim. The eastern border of today's Iran begins here.",
  "伊朗於 1856 年 10 月攻下赫拉特。英國為保住通往印度的要道，派兵在布什爾登陸。1857 年 3 月 4 日的巴黎條約中，伊朗撤出赫拉特並放棄主權主張。今日伊朗的東部國界由此開始成形。"),
 m=3,dd=4,side='qajar britain',who='naser',src=['Second Herat War|第二次赫拉特戰爭','Anglo-Persian War|英波戰爭'],r=[rt('qajar',['Morad Mirza','莫拉德·米爾扎'],'mashhad','heratC'),rt('britain',['James Outram','詹姆斯·奧特拉姆'],[25.2,57.5],[26.4,54.5],'bushehr')])
E('reut','qaj',1872,'teh',("Everything for sale: the Reuter concession","什麼都能賣：路透特許權"),
 ("On 25 July 1872 the shah gives Baron de Reuter the rights to railways, most mines, forests and more in a single contract. Protest at home and from Russia forces him to cancel it. Reuter is later compensated with a bank, the Imperial Bank of Persia. The pattern is set: a poor court sells rights to foreigners to pay for itself.",
  "1872 年 7 月 25 日，國王以一紙合約把鐵路、大部分礦產、森林等權利交給路透男爵。國內反對，俄國也抗議，他只好取消，後來以准許開設波斯帝國銀行作為補償。模式就此形成：缺錢的宮廷靠出賣權利給外國人過日子。"),
 m=7,dd=25,side='qajar britain',who='naser',src=['Reuter concession|路透特許權'])
E('akhal','qaj',1881,'geok',("Russia reaches the north-east border","俄國推進到東北邊界"),
 ("Russian troops storm the Turkmen fortress of Geok Tepe in January 1881. On 21 September Iran signs the Treaty of Akhal and recognises Russian rule over the Turkmen lands, including Merv. Bukhara is already a Russian protectorate. Iran now has Russia along its whole northern edge.",
  "俄軍於 1881 年 1 月攻下土庫曼要塞格奧克泰佩。9 月 21 日伊朗簽下阿哈爾條約，承認俄國統治包括梅爾夫在內的土庫曼地區。布哈拉此前已是俄國的保護國。伊朗的北方邊界，從此全線面對俄國。"),
 m=9,dd=21,set={'merv bukhara':'russia'},side='qajar russia',who='naser',src=['Treaty of Akhal|阿哈爾條約'],r=[rt('russia',['Skobelev','斯科別列夫'],[40,53],'geok')])
E('tob','qaj',1891,'teh',("The tobacco boycott","抵制菸草運動"),
 ("In 1890 the shah gives a British major a monopoly over growing, selling and exporting tobacco. Merchants and clergy organise. In December 1891 a fatwa issued in the name of Mirza Shirazi bans smoking, and the country obeys, reportedly even in the palace. The concession is withdrawn. Why it matters today: clergy, bazaar and public had found out that together they could beat both shah and foreigners.",
  "1890 年，國王把菸草的種植、買賣與出口專賣權交給一名英國少校。商人與教士聯手反對。1891 年 12 月，以米爾扎·設拉齊之名發布的教令禁止吸菸，全國照辦，據說連王宮裡也不例外，特許權最後撤銷。對今天的影響：教士、市集商人與民眾發現，聯合起來就能同時擊敗國王與外國人。"),
 m=12,side='const qajar britain',who='shirazi naser',src=['Tobacco Protest|菸草抗議運動'])
# ---------- 4 Constitution, oil, strongman
E('darcyE','const',1901,'teh',("Oil rights for £20,000","兩萬英鎊換來的石油權"),
 ("On 28 May 1901 Mozaffar ad-Din Shah signs over the oil of most of Iran, except the five northern provinces near Russia, to William Knox D'Arcy for sixty years. The price is £20,000 in cash, the same in shares, and 16 per cent of net profits. The shah spends borrowed Russian money on trips to Europe.",
  "1901 年 5 月 28 日，穆札法爾丁沙把除了鄰近俄國的北方五省以外、全國大部分地區的石油權利交給威廉·諾克斯·達西，為期六十年。代價是現金兩萬英鎊、等值股票，加上淨利的 16%。國王則拿向俄國借來的錢遊歷歐洲。"),
 m=5,dd=28,side='qajar britain',who='mozaffar darcy',src=["D'Arcy Concession|達西特許權",'Persian Constitutional Revolution|波斯立憲革命'])
E('const06','const',1906,'teh',("Asia's early constitution","立憲革命"),
 ("Protest at foreign customs officers, debts and arbitrary punishments grows from 1905. In summer 1906 thousands camp in the grounds of the British legation. On 5 August the shah agrees to a parliament, the Majlis, and in December the constitution is signed, days before he dies.",
  "1905 年起，民眾對外籍海關官員、外債與濫刑的不滿日益高漲。1906 年夏天，數千人進入英國使館庭院靜坐。8 月 5 日國王同意設立國會，12 月簽署憲法，幾天後就去世。"),
 m=8,dd=5,side='const qajar',who='mozaffar',src=['Persian Constitutional Revolution|波斯立憲革命','Mozaffar ad-Din Shah Qajar|穆札法爾丁沙'])
E('split07','const',1907,'teh',("Britain and Russia draw their zones","英俄劃分勢力範圍"),
 ("On 31 August 1907, without asking Iran, Britain and Russia sign a convention: the north for Russia, the south-east for Britain, a neutral strip between. Britain, once the constitutionalists' friend, now stands beside the tsar.",
  "1907 年 8 月 31 日，英、俄未徵詢伊朗就簽訂協約：北部歸俄國，東南部歸英國，中間為中立區。原本被立憲派視為朋友的英國，如今與沙皇站在一起。"),
 m=8,dd=31,side='britain russia',src=['Anglo-Russian Convention|英俄協約'],
 note=["The zones were spheres of influence, not annexations, so the map colour does not change.","這是勢力範圍而非併吞，所以地圖顏色不變。"])
E('shell08','const',1908,'teh',("Parliament under fire, oil under the ground","砲轟國會，油井噴油"),
 ("On 26 May 1908 oil is struck at Masjed Soleyman. On 23 June Mohammad Ali Shah has the Russian-officered Cossack Brigade shell the parliament. Tabriz holds out, and on 13 July 1909 fighters from Gilan and the Bakhtiari tribe enter Tehran, depose the shah and bring back the constitution.",
  "1908 年 5 月 26 日，馬斯吉德蘇萊曼噴出石油。6 月 23 日，穆罕默德·阿里沙命俄國軍官指揮的哥薩克旅砲轟國會。大不里士堅守抵抗，1909 年 7 月 13 日，吉蘭與巴赫蒂亞里部的武裝進入德黑蘭，廢黜國王，恢復憲政。"),
 y2=1909,side='const qajar russia',who='mali',src=['Persian Constitutional Revolution|波斯立憲革命','Triumph of Tehran|德黑蘭的勝利','Anglo-Persian Oil Company|英波石油公司'],r=[rt('const',['Gilan fighters','吉蘭義軍'],'rasht','qazvin','teh'),rt('const',['Sardar Asad','薩達爾·阿薩德'],'isfahanC','teh')])
E('shus','const',1911,'tabriz',("The Russian ultimatum","俄國的最後通牒"),
 ("Parliament hires an American, Morgan Shuster, to repair the finances. Russia demands his dismissal on 29 November 1911 and occupies Tabriz and the north. Shuster goes, and in December the government closes parliament under Russian pressure. The first Iranian democracy is ended largely from outside.",
  "國會聘請美國人摩根·舒斯特整頓財政。1911 年 11 月 29 日俄國下最後通牒要求解聘，並占領大不里士與北部。舒斯特離職，12 月政府在俄國壓力下關閉國會。伊朗第一次民主實驗，很大程度上是被外力終結的。"),
 m=11,dd=29,set={'azer caspian':'russia'},side='russia const usa',who='shuster',src=['Russian occupation of Tabriz|俄軍占領大不里士','William Morgan Shuster|摩根·舒斯特','Persian Constitutional Revolution|波斯立憲革命'],r=[rt('russia',['Russian army','俄軍'],'tbilisi','tabriz')],
 works=[wk(("The Strangling of Persia","《絞殺波斯》"),("W. Morgan Shuster","摩根·舒斯特"),("Published in 1912, his account blames Britain and Russia for wrecking the reforms, and is dedicated to the Persian people.","1912 年出版，指控英、俄扼殺改革，並題獻給波斯人民。"),'The Strangling of Persia')])
E('ww1','const',1917,'teh',("Neutral, invaded and starving","中立卻遭入侵與饑荒"),
 ("Iran declares neutrality in 1914, but Ottomans, Russians and British all fight on its soil. In 1914 the British government had bought 51 per cent of the Anglo-Persian Oil Company, so that its navy could burn Iranian oil. Next door, Britain conquers Iraq from the Ottomans. In 1917–19 famine and disease kill about 2 million people by the usual estimate.",
  "1914 年伊朗宣布中立，但鄂圖曼、俄國與英國照樣在境內交戰。英國政府同年買下英波石油公司 51% 股權，好讓海軍使用伊朗石油。隔壁的伊拉克，則由英軍從鄂圖曼手中奪走。1917 至 1919 年的饑荒與疾病，一般估計造成約 200 萬人死亡。"),
 y2=1919,side='britain russia ottoman qajar',src=['Persian campaign (World War I)|波斯戰場（一戰）','Persian famine of 1917–1919|1917–1919 年波斯饑荒','Anglo-Persian Oil Company|英波石油公司'],
 unc=["Mohammad Gholi Majd puts the dead at 8–10 million and blames Britain above all; most historians do not accept that figure.","學者馬吉德主張死亡 800 萬至 1,000 萬人，並主要歸咎英國；多數史家不接受這個數字。"],
 set={'mosul baghdad basra':'britain'})
E('coup21','const',1921,'teh',("Reza Khan marches on Tehran","禮薩汗進軍德黑蘭"),
 ("On 22 February 1921 Reza Khan, commander in the Cossack Brigade, seizes the capital. Four days later the new Soviet government signs a treaty of friendship giving up the tsars' privileges, though a clause lets its army return if Iran is used against it. Reza Khan becomes war minister and brings the provinces back under Tehran.",
  "1921 年 2 月 22 日，哥薩克旅的指揮官禮薩汗奪取首都。四天後，蘇俄簽訂友好條約，放棄沙俄時代的特權，但保留一條：若有人利用伊朗攻擊蘇俄，蘇軍可再度進入。禮薩汗出任戰爭部長，逐步把各省收歸德黑蘭管轄。"),
 m=2,dd=22,set={'azer caspian':'qajar'},side='pahlavi qajar britain',who='reza',src=["1921 Persian coup d'état|1921 年波斯政變",'Russo-Persian Treaty of Friendship|蘇波友好條約'],r=[rt('pahlavi','reza','qazvin','teh')],
 alt=(("Was it a British coup?","是英國策劃的政變嗎？"),("Many Iranians have long held that Britain put Reza Khan in power. Historians still argue about how much London was involved; it is almost certain that the British general Edmund Ironside advised the plotters.","許多伊朗人長久以來認為是英國把禮薩汗推上台。史家對倫敦介入多深仍有爭論，但英國將軍艾恩賽德曾為政變者出主意，幾乎可以確定。")))
E('reza25','const',1925,'teh',("From soldier to shah","從軍人到國王"),
 ("On 31 October 1925 parliament ends the Qajar dynasty, and in December Reza becomes shah, taking the name Pahlavi. He builds roads, the Trans-Iranian Railway, a university and a national army, and crushes tribes, press and rivals alike. Next door, Iraq becomes a kingdom, independent in 1932.",
  "1925 年 10 月 31 日，國會終結卡札爾王朝，12 月禮薩即位，以巴勒維為姓。他修公路、建縱貫鐵路、辦大學、練國家軍隊，同時壓制部族、報刊與所有對手。隔壁的伊拉克則成為王國，並於 1932 年獨立。"),
 m=10,dd=31,set={CORE:'pahlavi','mosul baghdad basra':'iraqF'},side='pahlavi qajar',who='reza',src=['Reza Shah|禮薩沙','Trans-Iranian Railway|伊朗縱貫鐵路','Kingdom of Iraq|伊拉克王國'])
E('veil36','const',1936,'mashhad',("Hats, veils and a shrine","帽子、頭巾與聖陵"),
 ("In 1935 troops fire on people protesting in the Goharshad Mosque in Mashhad against Western hats and secular policies, killing many. On 8 January 1936 the shah bans the veil, and police pull scarves from women's heads. Why it matters today: the state had made women's dress its business. In the 1980s it would do so again, the other way round.",
  "1935 年，民眾在馬什哈德的高哈爾沙德清真寺抗議強制戴西式帽子與世俗化政策，軍隊開槍，造成多人死亡。1936 年 1 月 8 日，國王下令禁止面紗與頭巾，警察當街扯下婦女的頭巾。對今天的影響：國家開始管女性穿什麼；1980 年代它會再管一次，只是方向相反。"),
 m=1,dd=8,side='pahlavi',who='reza',src=['Goharshad Mosque rebellion|高哈爾沙德清真寺事件','Kashf-e hijab|禁止面紗令'],
 unc=["The dead at Goharshad are put at anything from dozens to 800–1,200 in a British report and 2,000–5,000 in an Iranian one; both reports may be slanted.","清真寺事件的死亡人數差距很大：少則數十人，英國報告稱 800 至 1,200 人，伊朗方面的研究稱 2,000 至 5,000 人，兩份報告都可能有偏頗。"])
E('inv41','const',1941,'abadan',("Occupied again","再度被占領"),
 ("On 25 August 1941 Britain and the Soviet Union invade, to secure oil and a supply road to Russia and to remove German influence. The army collapses within days. Reza Shah abdicates on 16 September and goes into exile; his son Mohammad Reza, aged 21, takes the throne. Soviet troops hold the north and British troops the south-west.",
  "1941 年 8 月 25 日，英、蘇聯手入侵，目的是確保石油與通往蘇聯的補給線，並清除德國勢力。伊朗軍隊幾天內瓦解。9 月 16 日禮薩沙退位流亡，21 歲的兒子穆罕默德·禮薩繼位。蘇軍占領北部，英軍控制西南部。"),
 m=8,dd=25,set={'azer caspian khorasan':'russia','khuz khorram kurd':'britain'},side='britain russia pahlavi',who='reza mrp',src=['Anglo-Soviet invasion of Iran|英蘇入侵伊朗'],r=[rt('britain',['British army','英軍'],[30.5,47.8],'abadan'),rt('britain',['British army','英軍'],'baghdadC',[34.3,47.1]),rt('russia',['Soviet army','蘇軍'],[40.2,44.5],'tabriz')])
# ---------- 5 Last shah
E('cris46','shah',1946,'mahabad',("The Azerbaijan crisis","亞塞拜然危機"),
 ("British troops leave after the war, but the Soviets stay past the deadline and back two breakaway governments: Pishevari's in Tabriz (November 1945) and a Kurdish republic at Mahabad (22 January 1946). It is one of the first cases before the UN Security Council and one of the first tests of the Cold War. Soviet troops leave in May.",
  "戰後英軍撤離，蘇軍卻逾期不走，並扶植兩個分離政府：皮謝瓦里在大不里士的政府（1945 年 11 月），以及馬哈巴德的庫德共和國（1946 年 1 月 22 日）。這是聯合國安理會最早處理的案件之一，也是冷戰最早的考驗之一。蘇軍於 5 月撤出。"),
 m=1,dd=22,set={'azer':'separ','caspian khorasan khuz khorram kurd':'pahlavi'},side='separ russia pahlavi usa',who='pishe qazi qavam',src=['Iran crisis of 1946|1946 年伊朗危機',"Azerbaijan People's Government|亞塞拜然人民政府",'Republic of Mahabad|馬哈巴德共和國'],
 unc=["The Kurdish republic held only a small area around Mahabad, shown here with Azerbaijan.","庫德共和國只控制馬哈巴德周邊的小片地區，此處與亞塞拜然合併標示。"])
E('cris46b','shah',1946,'tabriz',("Tehran takes the north-west back","德黑蘭收回西北"),
 ("Prime minister Qavam had offered Moscow an oil deal; once the Soviet army is gone, Iranian troops enter Tabriz and Mahabad in December 1946 and both governments fall. Qazi Muhammad is hanged the next year. Parliament then refuses the Soviet oil deal.",
  "首相蓋瓦姆先以石油協議換取莫斯科撤軍；蘇軍離開後，伊朗軍隊於 1946 年 12 月進入大不里士與馬哈巴德，兩個政府相繼瓦解。隔年卡齊·穆罕默德被處絞刑。國會隨後否決了給蘇聯的石油協議。"),
 m=12,set={'azer':'pahlavi'},side='pahlavi separ',who='qavam qazi mrp',src=['Iran crisis of 1946|1946 年伊朗危機','Republic of Mahabad|馬哈巴德共和國',"Azerbaijan People's Government|亞塞拜然人民政府"],r=[rt('pahlavi','qavam','teh','tabriz','mahabad')])
E('oil51','shah',1951,'abadan',("The oil is ours","石油收歸國有"),
 ("In March 1951 parliament nationalises the oil industry, and Mohammad Mosaddegh becomes prime minister to carry it out. Britain, whose government had collected more from the oil company in tax than Iran received in royalties, leads a boycott and goes to court. Sales collapse and the economy suffers, but Mosaddegh is a hero to many at home and abroad.",
  "1951 年 3 月，國會將石油業收歸國有，穆罕默德·摩薩台出任首相執行。過去英國政府向石油公司收的稅，曾比伊朗分到的權利金還多；這時英國帶頭抵制並訴諸國際法庭。石油賣不出去，經濟受創，但摩薩台在國內外許多人心中是英雄。"),
 m=3,side='mosaF britain',who='mosad mrp',src=['Mohammad Mosaddegh|穆罕默德·摩薩台','Abadan Crisis|阿巴丹危機','Anglo-Persian Oil Company|英波石油公司'])
E('coup53','shah',1953,'teh',("The coup of 19 August 1953","1953 年 8 月 19 日政變"),
 ("Britain's MI6 and America's CIA plan Mosaddegh's removal; Washington fears a communist takeover. A first attempt fails and the shah flees abroad. On 19 August paid crowds, royalist officers and genuine opponents bring the government down, with 200 to 300 dead. The shah returns, stronger than before. The CIA confirmed its role in papers released in 2013. Why it matters today: for many Iranians this is the proof that America prefers an obedient Iran to a democratic one.",
  "英國軍情六處與美國中情局策劃推翻摩薩台，華府擔心共產黨奪權。第一次行動失敗，國王逃往國外。8 月 19 日，收買來的群眾、保王派軍官與真正的反對者合力推翻政府，死亡 200 至 300 人。國王回國，權力更大。2013 年公開的文件證實中情局的角色。對今天的影響：對許多伊朗人來說，這證明美國寧要聽話的伊朗，也不要民主的伊朗。"),
 m=8,dd=19,side='usa britain pahlavi mosaF',who='mosad mrp',src=["1953 Iranian coup d'état|1953 年伊朗政變"],
 alt=(("How much was foreign, how much Iranian?","外力與內因各占多少？"),("Some historians stress that Mosaddegh had lost allies such as Ayatollah Kashani, had dissolved parliament after a disputed referendum, and that Iranians themselves turned on him. Others hold that without the CIA and MI6 the coup would not have happened.","有些史家強調，摩薩台已失去卡沙尼等盟友，又以有爭議的公投解散國會，是伊朗人自己也倒戈。另一些史家則認為，沒有中情局與軍情六處，政變不會發生。")),
 works=[wk(("All the Shah's Men","《國王的人馬》"),("Stephen Kinzer","史蒂芬·金澤"),("Published in 2003, it tells the coup as the root of later anger at the United States.","2003 年出版，把這場政變描寫為日後反美情緒的根源。"),"All the Shah's Men")])
E('savak','shah',1957,'teh',("SAVAK, and the first reactor plans","薩瓦克與最早的核子計畫"),
 ("In 1957 the shah creates SAVAK, a secret police trained with American and Israeli help and feared for torture. The same year, under Washington's Atoms for Peace programme, Iran starts nuclear research with American support. Both would come back to haunt all sides.",
  "1957 年國王成立秘密警察薩瓦克，由美國與以色列協助訓練，以刑求惡名昭彰。同年，伊朗在華府「原子能和平用途」計畫下，由美國支持展開核子研究。兩件事日後都讓各方付出代價。"),
 side='pahlavi usa israel',who='mrp',src=['SAVAK|薩瓦克','Nuclear program of Iran|伊朗核計畫'])
E('white','shah',1963,'qom',("White Revolution, and a cleric's anger","白色革命與一位教士的憤怒"),
 ("On 26 January 1963 a referendum approves the shah's reforms: land for peasants, votes for women, schools for villages. The opposition boycotts it. Ruhollah Khomeini, a cleric in Qom, attacks the shah as a tyrant who serves America and Israel. His arrest on 5 June sets off riots that the army puts down; whether tens or hundreds died is unclear.",
  "1963 年 1 月 26 日，公投通過國王的改革：分田給農民、女性投票權、農村識字教育。反對派抵制投票。庫姆的教士魯霍拉·何梅尼抨擊國王是替美國與以色列做事的暴君。6 月 5 日他被捕，引發暴動並遭軍隊鎮壓，死者是數十人還是數百人，至今不清楚。"),
 m=1,dd=26,side='pahlavi ir',who='mrp khom',src=['White Revolution|白色革命','1963 demonstrations in Iran|1963 年伊朗示威'])
E('exile','shah',1964,'najaf',("Khomeini goes into exile","何梅尼流亡"),
 ("In 1964 Khomeini denounces a law that lets American military staff in Iran escape Iranian courts, and is expelled, first to Turkey and then to Najaf in Iraq. In lectures there in early 1970 he argues that a senior Islamic jurist should govern. Few outside his circle take notice.",
  "1964 年，何梅尼痛批讓駐伊朗美軍人員不受伊朗法院管轄的法律，因而被驅逐，先到土耳其，再到伊拉克的納傑夫。1970 年初他在當地講課，主張應由資深的伊斯蘭法學家治國。當時圈外少有人注意。"),
 side='ir pahlavi',who='khom',src=['Ruhollah Khomeini|魯霍拉·何梅尼','Islamic Government|《伊斯蘭政府》'],
 works=[wk(("Islamic Government","《伊斯蘭政府》"),("Ruhollah Khomeini","魯霍拉·何梅尼"),("The nineteen lectures became the blueprint for 'guardianship of the jurist', the principle behind Iran's supreme leader.","這十九場演講成為「法學家監護」的藍圖，也就是伊朗最高領袖制度的依據。"),'Islamic Government'),
 wk(("Gharbzadegi (Westoxification)","《西化病》"),("Jalal Al-e Ahmad","賈拉勒·阿勒艾哈邁德"),("This essay of 1962 compared blind copying of the West to a disease, and gave the revolution one of its key words.","這本 1962 年的小書把盲目模仿西方比作疾病，為革命提供了關鍵詞。"),'Gharbzadegi')])
E('gulf71','shah',1971,'abumusa',("Policeman of the Gulf","波斯灣的警察"),
 ("In October 1971 the shah celebrates 2,500 years of monarchy at Persepolis with kings and presidents. On 30 November, as Britain leaves the Gulf, his navy occupies Abu Musa and the two Tunbs near the Strait of Hormuz. The United Arab Emirates still claims the islands.",
  "1971 年 10 月，國王在波斯波利斯大肆慶祝君主制 2,500 年，各國元首雲集。11 月 30 日，英國撤出波斯灣之際，他的海軍占領荷姆茲海峽旁的阿布穆薩島與大小通布島。阿拉伯聯合大公國至今仍主張這些島嶼的主權。"),
 m=11,dd=30,side='pahlavi',who='mrp',src=['2,500-year celebration of the Persian Empire|波斯帝國 2,500 年慶典','Seizure of Abu Musa and the Greater and Lesser Tunbs|伊朗占領阿布穆薩島與大小通布島'],r=[rt('pahlavi','mrp',[27.2,56.2],'abumusa')])
E('boom','shah',1975,'karun',("Oil boom, one party and a river border","石油暴富、一黨制與界河"),
 ("Oil prices jump in 1973 and money pours in, along with inflation, shanty towns and tens of thousands of foreign experts. In 1975 the shah turns Iran into a one-party state. The same year he and Saddam Hussein sign the Algiers Agreement, which runs the border down the middle of the Shatt al-Arab.",
  "1973 年油價大漲，財富湧入，通貨膨脹、貧民區與數萬名外國專家也跟著來。1975 年國王把伊朗改為一黨制。同年他與薩達姆·海珊簽訂阿爾及爾協議，把阿拉伯河的邊界劃在河道中央。"),
 side='pahlavi iraqF',who='mrp saddam',src=['Iranian Revolution|伊朗革命','1975 Algiers Agreement|1975 年阿爾及爾協議','Rastakhiz Party|復興黨（伊朗）'])
E('y78','shah',1978,'teh',("1978: a year of funerals","1978 年：一場接一場的葬禮"),
 ("A newspaper insult to Khomeini in January brings protests in Qom, and each round of mourning brings new ones. On 19 August arson at the Cinema Rex in Abadan kills around 400. On 8 September troops fire on a crowd in Jaleh Square. Strikes stop the oil, and in December millions march.",
  "1 月，報紙刊文侮辱何梅尼，引發庫姆抗議，之後每一輪悼念又帶來新的示威。8 月 19 日，阿巴丹雷克斯戲院遭縱火，約 400 人死亡。9 月 8 日，軍隊在賈萊廣場向群眾開火。罷工使石油停產，12 月有數百萬人上街。"),
 side='ir pahlavi',who='khom mrp',src=['Iranian Revolution|伊朗革命','Cinema Rex fire|雷克斯戲院縱火案','Black Friday (1978)|黑色星期五（1978 年）'],
 alt=(("What people believed at the time","當時人們相信的說法"),("The opposition blamed SAVAK for the cinema fire and spoke of thousands dead in Jaleh Square, and most people believed it. Later evidence points to Islamist arsonists, and to 64 civilians killed in the square, with 30 security men by one count.","反對派指控戲院是薩瓦克放的火，並宣稱賈萊廣場死了數千人，多數人都相信。後來的證據指向伊斯蘭激進分子縱火；廣場上有 64 名平民喪生，另有研究說還有 30 名軍警死亡。")))
E('rev79','rev',1979,'teh',("The shah leaves, Khomeini lands","國王出走，何梅尼歸來"),
 ("Ill with cancer and unsure of his allies, the shah flies out on 16 January 1979. Khomeini returns on 1 February to a crowd of millions. On 11 February the army declares itself neutral and the monarchy is over. Liberals, leftists, bazaar merchants and clergy had all joined in, each expecting a different Iran.",
  "國王罹癌，又不確定盟友是否可靠，於 1979 年 1 月 16 日飛離伊朗。2 月 1 日何梅尼返國，數百萬人夾道。2 月 11 日軍方宣布中立，王朝終結。自由派、左派、市集商人與教士都參加了革命，但各自期待的是不同的伊朗。"),
 m=2,dd=11,set={CORE:'ir'},side='ir pahlavi',who='khom mrp',src=['Iranian Revolution|伊朗革命','Ruhollah Khomeini|魯霍拉·何梅尼'],r=[rt('pahlavi','mrp','teh',[31,40]),rt('ir','khom',[38,34],'teh')],
 works=[wk(("Persepolis","《我在伊朗長大》"),("Marjane Satrapi","瑪嘉·莎塔碧"),("Her autobiographical comic shows the revolution, the war and the compulsory veil through the eyes of a girl from a left-wing Tehran family.","這部自傳漫畫透過德黑蘭左翼家庭一個小女孩的眼睛，描寫革命、戰爭與強制頭巾。"),'Persepolis (comics)')])
E('vf','rev',1979,'qom',("A republic with a guardian","有「監護人」的共和國"),
 ("In a referendum on 30–31 March 98.2 per cent vote for an Islamic Republic, the only choice offered besides no. The Revolutionary Guard Corps is founded in spring. The constitution approved in December has an elected president and parliament, but above them stands a senior cleric, the supreme leader, who commands the armed forces. Why it matters today: this double structure is still how Iran is run.",
  "3 月 30 至 31 日公投，98.2% 贊成成立伊斯蘭共和國，選票上只有贊成與反對。春天成立伊斯蘭革命衛隊。12 月通過的憲法有民選總統與國會，但上面還有一位資深教士擔任最高領袖，並統率武裝部隊。對今天的影響：伊朗至今仍按這套雙軌制度運作。"),
 m=12,side='ir',who='khom',src=['1979 Iranian Islamic Republic referendum|1979 年伊朗伊斯蘭共和國公投','Constitution of Iran|伊朗憲法','Islamic Revolutionary Guard Corps|伊斯蘭革命衛隊','Guardianship of the Islamic Jurist|法學家監護'])
E('host','rev',1979,'teh',("444 days: the embassy hostages","444 天：美國大使館人質危機"),
 ("The shah is let into the United States for cancer treatment, and many in Tehran fear a second 1953. On 4 November 1979 students storm the American embassy and take 66 people; 52 are held for 444 days. Khomeini supports them and the moderate government resigns. Washington breaks off relations in April 1980. They have never been restored.",
  "國王獲准赴美治療癌症，德黑蘭許多人擔心 1953 年重演。1979 年 11 月 4 日，學生攻占美國大使館，抓走 66 人，其中 52 人被關了 444 天。何梅尼表態支持，溫和派政府辭職。1980 年 4 月華府斷交，至今沒有恢復。"),
 m=11,dd=4,side='ir usa',who='khom carter',src=['Iran hostage crisis|伊朗人質危機','Interim Government of Iran (1979)|伊朗臨時政府（1979 年）','cutties'])
E('eagle','rev',1980,'tabas',("Eagle Claw fails in the desert","鷹爪行動敗在沙漠"),
 ("On 24 April 1980 American helicopters sent to free the hostages suffer breakdowns and a sandstorm, and the mission is called off; as the force withdraws, one hits a transport plane and eight servicemen die. The hostages leave on 20 January 1981, minutes after President Carter's term ends.",
  "1980 年 4 月 24 日，美軍派直升機營救人質，途中接連故障又遇沙塵暴，任務取消；撤退時一架直升機撞上運輸機，八名軍人喪生。人質在 1981 年 1 月 20 日獲釋，就在卡特總統卸任後幾分鐘。"),
 m=4,dd=24,side='usa ir',who='carter',src=['Operation Eagle Claw|鷹爪行動','Iran hostage crisis|伊朗人質危機'],r=[rt('usa','carter',[25.3,58.5],'tabas')])
E('war80','rev',1980,'khorramC',("Iraq invades","伊拉克入侵"),
 ("On 22 September 1980 Saddam Hussein attacks. He wants the whole Shatt al-Arab back and fears that the revolution will spread to Iraq's Shia. Khorramshahr falls on 26 October after house-to-house fighting. Iran, cut off from American spare parts, answers with volunteers. The war gives the new rulers a nation behind them.",
  "1980 年 9 月 22 日，薩達姆·海珊發動進攻。他想奪回整條阿拉伯河，也怕革命蔓延到伊拉克的什葉派。霍拉姆沙赫爾經逐屋巷戰後於 10 月 26 日失守。伊朗得不到美製武器零件，只能靠志願兵抵擋。戰爭也讓全國團結到新政權身後。"),
 m=9,dd=22,set={'khorram':'iraqF'},side='iraqF ir',who='saddam bani khom',src=['Iran–Iraq War|兩伊戰爭','Battle of Khorramshahr (1980)|霍拉姆沙赫爾戰役（1980 年）'],r=[rt('iraqF','saddam',[30.55,47.75],'khorramC')])
E('terror81','rev',1981,'teh',("The revolution eats its rivals","革命吞噬對手"),
 ("Universities are closed from 1980 for a purge, and covering the hair becomes law. In June 1981 parliament removes President Banisadr. The People's Mojahedin turn to armed revolt; a bomb on 28 June kills Chief Justice Beheshti and around seventy others. Thousands of opponents are executed in the following months. The clergy now rule alone.",
  "1980 年起大學關閉整肅，女性戴頭巾也成為法律。1981 年 6 月，國會罷黜總統巴尼薩德爾。人民聖戰者組織轉為武裝反抗；6 月 28 日的炸彈炸死首席大法官貝赫什提等約七十人。之後數月，數千名反對者被處決。教士從此獨攬大權。"),
 m=6,dd=28,side='ir',who='bani khom',src=['Haft-e Tir bombing|哈夫特提爾爆炸案','Cultural Revolution in Iran|伊朗文化大革命','Aftermath of the Iranian Revolution|伊朗革命的餘波',"People's Mojahedin Organization of Iran|伊朗人民聖戰者組織",'Abolhassan Banisadr|巴尼薩德爾'])
E('kho82','rev',1982,'khorramC',("Khorramshahr freed, and the war goes on","收復霍拉姆沙赫爾，戰爭卻繼續"),
 ("On 24 May 1982 Iran retakes Khorramshahr and soon nearly all its land. Khomeini rejects a ceasefire and orders the war carried into Iraq to bring down Saddam. Six more years of trenches follow. Iran also sends Revolutionary Guards to Lebanon, where Israel has just invaded, and helps found Hezbollah.",
  "1982 年 5 月 24 日，伊朗收復霍拉姆沙赫爾，隨後幾乎收回全部失土。何梅尼拒絕停火，下令打進伊拉克推翻薩達姆，結果又打了六年壕溝戰。以色列此時剛入侵黎巴嫩，伊朗派革命衛隊前往，並協助創立真主黨。"),
 m=5,dd=24,set={'khorram':'ir'},side='ir iraqF',who='khom saddam',src=['Battle of Khorramshahr (1982)|霍拉姆沙赫爾戰役（1982 年）','Iran–Iraq War|兩伊戰爭','Hezbollah|真主黨'],r=[rt('ir',['Revolutionary Guards','革命衛隊'],[31.3,48.7],'khorramC'),rt('ir',['Revolutionary Guards','革命衛隊'],'teh','damascus','beirut')])
E('contra','rev',1986,'beirut',("Barracks bombs and secret missiles","軍營爆炸案與祕密飛彈"),
 ("On 23 October 1983 truck bombs in Beirut kill 241 American and 58 French soldiers; Washington blames Hezbollah and Iran, which Iran denies. Yet from 1985 the Reagan administration secretly sells missiles to Iran, hoping to free hostages in Lebanon, and passes profits to the Contra rebels in Nicaragua. The scandal breaks in November 1986.",
  "1983 年 10 月 23 日，貝魯特的卡車炸彈炸死 241 名美軍與 58 名法軍，華府指責真主黨與伊朗，伊朗否認。但自 1985 年起，雷根政府為了救出黎巴嫩的人質，祕密賣飛彈給伊朗，還把所得轉給尼加拉瓜的反抗軍「康特拉」。醜聞於 1986 年 11 月曝光。"),
 side='usa ir',src=['1983 Beirut barracks bombings|1983 年貝魯特軍營爆炸案','Iran–Contra affair|伊朗門事件'])
E('hal88','rev',1988,'halabja',("Poison gas at Halabja","哈拉布賈毒氣攻擊"),
 ("Iraq had used chemical weapons against Iranian troops for years, with little protest abroad. On 16 March 1988, after Iranian and Kurdish forces enter Halabja in Iraq, Saddam's air force gasses the town and kills 3,200 to 5,000 people. Why it matters today: the memory that the world looked away still feeds Iran's insistence on relying on itself.",
  "伊拉克多年來對伊朗軍隊使用化學武器，國際上少有抗議。1988 年 3 月 16 日，伊朗與庫德武裝進入伊拉克的哈拉布賈後，薩達姆的空軍以毒氣攻擊該鎮，造成 3,200 至 5,000 人死亡。對今天的影響：國際社會當年袖手旁觀的記憶，至今仍支撐著伊朗凡事靠自己的主張。"),
 m=3,dd=16,side='iraqF ir',who='saddam',src=['Halabja massacre|哈拉布賈大屠殺','Iran–Iraq War|兩伊戰爭'])
E('air655','rev',1988,'gulfB',("Flight 655 and the end of the war","655 號班機與戰爭結束"),
 ("Both sides have been attacking tankers, and the US Navy has joined in to guard shipping. On 3 July 1988 the cruiser Vincennes shoots down an Iranian airliner, killing all 290 aboard. Washington calls it a mistake and later pays compensation without admitting fault; many Iranians believe it was deliberate. Within weeks Khomeini accepts the ceasefire. About half a million are dead and the border is where it was.",
  "雙方互相攻擊油輪，美國海軍以護航為由介入。1988 年 7 月 3 日，巡洋艦文森尼斯號擊落一架伊朗客機，機上 290 人全部罹難。華府稱是誤認，後來支付賠償但不承認過失；許多伊朗人認為是故意的。幾週後何梅尼接受停火。戰爭約五十萬人喪生，邊界卻回到原點。"),
 m=7,dd=3,side='usa ir iraqF',who='khom saddam',src=['Iran Air Flight 655|伊朗航空 655 號班機','Tanker war|油輪戰爭','Operation Praying Mantis|螳螂行動','Iran–Iraq War|兩伊戰爭'])
E('ex88','rev',1988,'teh',("The prison executions","監獄大處決"),
 ("From July 1988, after the People's Mojahedin attack from Iraq, commissions in the prisons question political prisoners and send those who fail to the gallows. Most estimates are between 2,800 and 5,000. Ayatollah Montazeri, Khomeini's chosen successor, protests in writing and loses his place.",
  "1988 年 7 月，人民聖戰者組織從伊拉克發動攻擊後，各監獄的委員會逐一審問政治犯，不合格者即送絞架。多數估計為 2,800 至 5,000 人。何梅尼指定的接班人蒙塔澤里書面抗議，因此失去接班地位。"),
 m=7,side='ir',who='montaz khom',src=['1988 executions of Iranian political prisoners|1988 年伊朗處決政治犯'],
 unc=["The People's Mojahedin say 30,000 were killed. Officials long kept silent about the executions, and some have since defended them.","人民聖戰者組織稱有 3 萬人遇害。官方長期避談，後來也有官員公開辯護。"])
# ---------- 7 after Khomeini
E('kh89','nuke',1989,'teh',("Khamenei becomes supreme leader","哈米尼繼任最高領袖"),
 ("Khomeini dies on 3 June 1989, months after calling for the killing of the novelist Salman Rushdie. The Assembly of Experts picks President Ali Khamenei, though he is not yet a cleric of the highest rank, and the constitution is changed to fit. He stays for almost 37 years and relies more and more on the Revolutionary Guards, who grow into a power in business as well as war.",
  "1989 年 6 月 3 日何梅尼去世，幾個月前他才下教令要求處死小說家魯西迪。專家會議選出總統阿里·哈米尼繼任，他當時還不是最高階教士，憲法也為此修改。他在位將近 37 年，愈來愈倚重革命衛隊，使衛隊在商業與軍事上都坐大。"),
 m=6,dd=4,side='ir',who='khamen khom',src=['Ali Khamenei|阿里·哈米尼','Satanic Verses controversy|《魔鬼詩篇》爭議','Constitution of Iran|伊朗憲法','Islamic Revolutionary Guard Corps|伊斯蘭革命衛隊'])
E('ussr91','nuke',1991,'teh',("New neighbours in the north","北方換了鄰居"),
 ("The Soviet Union breaks up in 1991. The lands lost in 1813, 1828 and 1881 become the independent states of Georgia, Armenia, Azerbaijan and Turkmenistan. For the first time in two centuries Iran has no land border with Russia. In the same year an American-led coalition drives Iraq out of Kuwait, and US forces stay in the Gulf.",
  "1991 年蘇聯解體，1813、1828 與 1881 年失去的土地，成為喬治亞、亞美尼亞、亞塞拜然、土庫曼等獨立國家。兩個世紀以來，伊朗首度不再與俄國陸地相鄰。同年美國領軍把伊拉克趕出科威特，美軍從此留駐波斯灣。"),
 m=12,set={'georgia armenia shirvan':'cauc','merv bukhara':'stans'},side='cauc stans russia',src=['Dissolution of the Soviet Union|蘇聯解體','Gulf War|波斯灣戰爭'])
E('khat','nuke',1997,'teh',("Khatami and the reform years","哈塔米與改革年代"),
 ("On 23 May 1997 about 70 per cent vote for Mohammad Khatami, a mild cleric who promises rule of law and a dialogue among civilisations. New papers appear, but judges and the Guards push back. In July 1999 police raid a Tehran student dormitory after a protest about a closed newspaper, and six days of riots are put down.",
  "1997 年 5 月 23 日，約七成選民投給溫和教士穆罕默德·哈塔米，他承諾法治與文明對話。新報紙紛紛出現，但司法機關與革命衛隊反制。1999 年 7 月，學生抗議報紙遭關閉，警方突襲德黑蘭的學生宿舍，引發六天騷亂，最後遭鎮壓。"),
 m=5,dd=23,y2=1999,side='protest ir',who='khatami khamen',src=['Mohammad Khatami|穆罕默德·哈塔米','1997 Iranian presidential election|1997 年伊朗總統選舉','1999 Iranian student protests|1999 年伊朗學生抗議'])
E('axis02','nuke',2002,'natanz',("Axis of evil, and the secret at Natanz","邪惡軸心與納坦茲的祕密"),
 ("Iran had helped against the Taliban in 2001, but on 29 January 2002 President Bush puts it in an 'axis of evil' with Iraq and North Korea. In August an exile group reveals the hidden enrichment plant at Natanz. Iran says it wants only electricity and has the right to enrich; the UN's inspectors find that it broke its reporting duties, and Security Council sanctions follow from 2006.",
  "2001 年伊朗曾協助對付塔利班，但 2002 年 1 月 29 日，小布希總統把它與伊拉克、北韓並列為「邪惡軸心」。8 月，流亡組織揭露納坦茲的祕密鈾濃縮廠。伊朗表示只為發電，且有權濃縮；聯合國核查人員認定它違反申報義務，安理會自 2006 年起制裁。"),
 m=1,dd=29,side='usa ir',who='khatami khamen',src=['Axis of evil|邪惡軸心','Nuclear program of Iran|伊朗核計畫','Fatwa against nuclear weapons|反對核武的教令','Views on the nuclear program of Iran|各方對伊朗核計畫的看法','dobbins'],
 alt=(("What each side says about the bomb","各方對核武的說法"),("Iran: the programme is peaceful, and Khamenei issued a religious ruling against nuclear weapons. Israel and the United States: the secrecy and the level of enrichment only make sense for a weapon. US intelligence in 2007 judged that Iran had a weapons programme and halted it in 2003.","伊朗：計畫是和平用途，哈米尼並曾頒布反對核武的教令。以色列與美國：如此保密、濃縮度又這麼高，只有造武器才說得通。美國情報界 2007 年則判斷，伊朗曾有武器計畫，但已於 2003 年停止。")))
E('iraq03','nuke',2003,'baghdadC',("America removes Iran's enemy","美國替伊朗除掉宿敵"),
 ("In March 2003 the United States invades Iraq and topples Saddam. American troops now stand on both sides of Iran, in Iraq and Afghanistan. But elections bring Iraq's Shia majority to power, many of its leaders old exiles in Iran, and Iran's Quds Force arms militias there. US combat troops leave at the end of 2011.",
  "2003 年 3 月，美國入侵伊拉克，推翻薩達姆。美軍從此在伊拉克與阿富汗，一左一右夾著伊朗。但選舉使占多數的什葉派掌權，不少領袖曾流亡伊朗，伊朗聖城軍也武裝當地民兵。美軍於 2011 年底撤出。"),
 m=3,dd=20,set={'mosul baghdad basra':'usa'},side='usa iraqF ir',who='saddam solei',src=['2003 invasion of Iraq|2003 年入侵伊拉克','Iran–Iraq relations|伊朗與伊拉克關係','Qasem Soleimani|卡西姆·蘇雷曼尼'],r=[rt('usa',['US-led coalition','美國領軍聯軍'],[29.4,47.7],[31,46.3],'baghdadC')])
E('green09','nuke',2009,'teh',("Where is my vote?","我的選票在哪裡？"),
 ("On 13 June 2009 the hardline president Ahmadinejad is declared winner with 63 per cent. Supporters of Mir-Hossein Mousavi, wearing green, fill the streets and call the count a fraud. The death of a young woman, Neda Agha-Soltan, is seen around the world on video. The movement is crushed, and Mousavi is put under house arrest in 2011.",
  "2009 年 6 月 13 日，強硬派總統艾哈邁迪內賈德宣告以 63% 得票連任。穆薩維的支持者穿著綠色上街，指控計票舞弊。年輕女子妮達中彈身亡的影片傳遍全世界。運動遭到鎮壓，穆薩維於 2011 年起被軟禁。"),
 m=6,dd=13,side='protest ir',who='mousavi ahma khamen',src=['2009 Iranian presidential election protests|2009 年伊朗大選抗議','Mahmoud Ahmadinejad|艾哈邁迪內賈德','Mir-Hossein Mousavi|穆薩維'])
E('syria','nuke',2013,'damascus',("Fighting far from home","在遠方作戰"),
 ("When Syria's ruler Bashar al-Assad faces revolt from 2011, Iran sends money, officers and militias, openly helped by Hezbollah from 2013. Tehran calls its network from Lebanon to Yemen the 'axis of resistance' against Israel and America. Many Arabs see it as interference, and many Iranians ask why their money goes abroad. US troops had left Iraq in 2011, and militias close to Iran grow there in the war against Islamic State.",
  "2011 年起敘利亞統治者阿薩德面對反抗，伊朗送去金錢、軍官與民兵，真主黨 2013 年起公開參戰。德黑蘭把從黎巴嫩到葉門的盟友稱為對抗以色列與美國的「抵抗軸心」。許多阿拉伯人視之為干涉，不少伊朗人也質疑錢為何花在國外。美軍已於 2011 年撤出伊拉克，親伊朗民兵在對抗伊斯蘭國的戰爭中壯大。"),
 set={'mosul baghdad basra':'iraqF'},side='ir',who='solei khamen',src=['Iranian intervention in the Syrian civil war|伊朗介入敘利亞內戰','Axis of Resistance|抵抗軸心','Qasem Soleimani|卡西姆·蘇雷曼尼'],r=[rt('ir','solei','teh','baghdadC','damascus','beirut')])
E('jcpoa','nuke',2015,'natanz',("The nuclear deal","伊朗核協議"),
 ("On 14 July 2015 Iran and six powers sign in Vienna. Iran cuts its enriched uranium by 97 per cent to 300 kilograms, enriches no higher than 3.67 per cent and accepts strict inspection; in return sanctions are lifted from January 2016. Crowds celebrate in Tehran. Israel's Netanyahu calls it 'a bad mistake of historic proportions', and hardliners in Iran dislike it too.",
  "2015 年 7 月 14 日，伊朗與六強在維也納簽署協議。伊朗把濃縮鈾減少 97%，只留 300 公斤，濃縮度不超過 3.67%，並接受嚴格核查；制裁則自 2016 年 1 月起解除。德黑蘭街頭歡慶。以色列總理納坦雅胡稱這是歷史性錯誤，伊朗強硬派也不滿。"),
 m=7,dd=14,side='ir usa',who='rouhani khamen netan',src=['Iran nuclear deal|伊朗核協議','Reactions to the Iran nuclear deal|各方對核協議的反應','Hassan Rouhani|哈桑·羅哈尼'])
E('out18','nuke',2018,'teh',("America walks out","美國退出協議"),
 ("On 8 May 2018 President Trump leaves the deal, saying that it does not stop missiles or militias and will run out. Inspectors had reported that Iran was keeping to it. Heavy sanctions return, the currency falls, and from 2019 Iran steps by step breaks the limits, eventually reaching 60 per cent enrichment.",
  "2018 年 5 月 8 日，川普總統退出協議，理由是它管不到飛彈與民兵，而且會到期。核查人員當時的報告是伊朗遵守協議。嚴厲制裁重啟，貨幣貶值，伊朗自 2019 年起逐步突破限制，後來把濃縮度提高到 60%。"),
 m=5,dd=8,side='usa ir',who='trump rouhani',src=['United States withdrawal from the Iran nuclear deal|美國退出伊朗核協議','Nuclear program of Iran|伊朗核計畫'])
E('nov19','nuke',2019,'teh',("Bloody November","血腥十一月"),
 ("On 15 November 2019 the government raises petrol prices by at least half overnight. Protests spread to the poorest towns and turn against the whole system. The internet is cut for about a week while security forces shoot. Amnesty counted over 300 dead; Reuters, quoting officials, reported about 1,500, which the government rejected.",
  "2019 年 11 月 15 日，政府一夜之間把汽油漲價至少五成。抗議蔓延到最貧困的城鎮，矛頭指向整個體制。政府斷網約一週，安全部隊開槍鎮壓。國際特赦組織統計超過 300 人死亡；路透社引述官員說法稱約 1,500 人，政府否認。"),
 m=11,dd=15,side='protest ir',who='rouhani khamen',src=['2019–2020 Iranian protests|2019–2020 年伊朗抗議'])
# ---------- 8 now
E('solE','now',2020,'baghdadC',("Soleimani is killed, and a passenger jet shot down","蘇雷曼尼遇襲與客機誤擊"),
 ("On 3 January 2020 an American drone kills Qasem Soleimani at Baghdad airport. Washington says he was planning attacks; a UN expert calls the strike unlawful. Iran fires missiles at US bases in Iraq on 8 January, and hours later its air defence shoots down a Ukrainian airliner leaving Tehran, killing all 176 aboard. After three days of denial it admits this.",
  "2020 年 1 月 3 日，美軍無人機在巴格達機場擊殺卡西姆·蘇雷曼尼。華府稱他正策劃攻擊，聯合國專家則認為此舉違法。1 月 8 日伊朗以飛彈攻擊駐伊拉克美軍基地，幾小時後防空部隊擊落一架剛飛離德黑蘭的烏克蘭客機，176 人全部罹難。當局否認三天後才承認。"),
 m=1,dd=3,side='usa ir',who='solei trump khamen',src=['Assassination of Qasem Soleimani|蘇雷曼尼遇刺事件','Ukraine International Airlines Flight 752|烏克蘭國際航空 752 號班機'])
E('mahsa','now',2022,'saqqez',("Woman, Life, Freedom","女性、生命、自由"),
 ("Mahsa Amini, a 22-year-old Kurdish woman arrested by the morality police over her headscarf, dies on 16 September 2022. Witnesses speak of beating; the authorities blame an earlier illness. From her home town Saqqez protest spreads to the whole country, led by young women who burn their scarves. At least 551 are killed according to a rights group, and several men are hanged. Afterwards many women simply stop covering their hair.",
  "22 歲的庫德族女子瑪莎·艾米尼因頭巾問題被道德警察逮捕，2022 年 9 月 16 日死亡。目擊者說她遭毆打，當局則歸因於舊疾。抗議從家鄉薩格茲蔓延全國，由燒掉頭巾的年輕女性帶頭。人權組織統計至少 551 人遇害，另有數名男子被處絞刑。此後許多女性乾脆不再戴頭巾。"),
 m=9,dd=16,side='protest ir',who='amini khamen raisi',src=['Mahsa Amini protests|瑪莎·艾米尼抗議','Death of Mahsa Amini|瑪莎·艾米尼之死'])
E('y24','now',2024,'telaviv',("Iran and Israel strike each other directly","伊朗與以色列首度直接互攻"),
 ("After Hamas attacks Israel on 7 October 2023, Iran's allies join the fight. On 1 April 2024 Israel bombs Iran's consulate in Damascus, and on 13 April Iran fires some 300 drones and missiles at Israel, its first direct attack; most are shot down. President Raisi dies in a helicopter crash on 19 May, and the reformist Pezeshkian is elected in July. Israel kills the Hamas leader in Tehran and Hezbollah's chief in Beirut; on 1 October Iran fires about 200 missiles. In December Assad falls, and the network built over decades is badly damaged.",
  "2023 年 10 月 7 日哈瑪斯攻擊以色列後，伊朗的盟友加入戰局。2024 年 4 月 1 日，以色列轟炸伊朗駐大馬士革領事館；4 月 13 日伊朗首次直接攻擊以色列，發射約 300 架無人機與飛彈，多數被攔截。5 月 19 日總統萊希墜機身亡，7 月改革派佩澤希齊揚當選。以色列先後在德黑蘭與貝魯特擊殺哈瑪斯與真主黨領袖，10 月 1 日伊朗再射約 200 枚飛彈。12 月阿薩德垮台，經營數十年的盟友網絡受到重創。"),
 m=4,dd=13,side='ir israel',who='raisi pezesh khamen netan',src=['April 2024 Iranian strikes on Israel|2024 年 4 月伊朗襲擊以色列','October 2024 Iranian strikes on Israel|2024 年 10 月伊朗襲擊以色列','Ebrahim Raisi|易卜拉欣·萊希','2024 Iranian presidential election|2024 年伊朗總統選舉','Fall of the Assad regime|阿薩德政權垮台'],r=[rt('ir',['Revolutionary Guards','革命衛隊'],[34.3,47.1],'telaviv'),rt('israel',['Israeli air force','以色列空軍'],'telaviv','damascus')])
E('war12','now',2025,'fordow',("The Twelve-Day War","十二日戰爭"),
 ("On 13 June 2025, one day after the UN nuclear agency finds Iran in breach of its duties, Israel bombs nuclear sites and kills generals and scientists. Iran answers with missiles. On 22 June American B-2s drop bunker-busters on Fordow and hit Natanz and Isfahan. A ceasefire comes on 24 June. In September UN sanctions return.",
  "2025 年 6 月 13 日，聯合國核子機構認定伊朗違反義務的隔天，以色列轟炸核設施，並擊殺多名將領與科學家，伊朗以飛彈還擊。6 月 22 日，美軍 B-2 轟炸機以鑽地彈攻擊福爾多，並打擊納坦茲與伊斯法罕。6 月 24 日停火。9 月聯合國制裁恢復。"),
 m=6,dd=13,side='israel usa ir',who='netan trump khamen',src=['Twelve-Day War|十二日戰爭','2025 United States strikes on Iranian nuclear sites|2025 年美國攻擊伊朗核設施','Nuclear program of Iran|伊朗核計畫'],r=[rt('israel','netan','telaviv',[33.5,43.5],'teh'),rt('usa','trump',[33.8,40],'fordow'),rt('ir',['Revolutionary Guards','革命衛隊'],[34.3,47.1],'telaviv')],
 alt=(("Self-defence or aggression?","自衛還是侵略？"),("Israel said that Iran was close to a bomb and that it had to act first. Iran said that it was attacked during negotiations and never sought a weapon. How far the programme was set back is disputed: Trump said the sites were 'obliterated', later reports were more cautious.","以色列稱伊朗即將造出核彈，必須先下手。伊朗則說自己在談判期間遭到攻擊，且從未尋求核武。計畫被拖延多久也有爭議：川普說設施已「徹底摧毀」，之後的報導較為保留。")))
E('jan26','now',2026,'teh',("The winter uprising and the massacre","冬季抗爭與血腥鎮壓"),
 ("On 28 December 2025, with the currency in free fall, shopkeepers in Tehran's Grand Bazaar close up and march. The unrest reaches the whole country. On 8 and 9 January 2026 the internet goes dark and security forces shoot into crowds. It is by far the deadliest crackdown since the revolution. On 11 February President Pezeshkian apologises to the nation.",
  "2025 年 12 月 28 日，貨幣崩跌，德黑蘭大市集的店家關門上街，抗議蔓延全國。2026 年 1 月 8、9 日，網路中斷，安全部隊向群眾開槍，是革命以來死傷最慘重的鎮壓。2 月 11 日，總統佩澤希齊揚向全國道歉。"),
 m=1,dd=8,side='protest ir',who='pezesh khamen',src=['2025–2026 Iranian protests|2025–2026 年伊朗抗議','2025–2026 Iran massacres|2025–2026 年伊朗屠殺事件'],
 unc=["The dead: the government says 3,117; the rights group HRANA confirmed 7,015 names; other estimates pass 30,000. The blackout makes checking hard.","死亡人數：政府稱 3,117 人；人權組織 HRANA 已確認 7,015 人；另有估計超過 3 萬人。斷網使查證相當困難。"])
E('war26','now',2026,'teh',("28 February 2026: Khamenei is killed","2026 年 2 月 28 日：哈米尼遇襲身亡"),
 ("While nuclear talks are still going on, the United States and Israel open a war with hundreds of air strikes. Ali Khamenei and other leaders are killed in the first hours. The same day a school in Minab is hit and 156 civilians die, 120 of them pupils; investigations point to an American missile. Iran fires at Israel, at US bases and at Gulf states. On 8 March his son Mojtaba is announced as the new leader. The system does not fall.",
  "核子談判仍在進行，美國與以色列卻以數百次空襲開戰。阿里·哈米尼等領導人在最初幾小時內身亡。同一天，米納布一所學校遭擊中，156 名平民死亡，其中 120 人是學童，多項調查指向美軍飛彈。伊朗向以色列、美軍基地與波斯灣國家還擊。3 月 8 日宣布由其子穆傑塔巴繼任最高領袖，體制並未垮台。"),
 m=2,dd=28,side='usa israel ir',who='khamen mojtaba trump netan',src=['2026 Iran war|2026 年伊朗戰爭','Assassination of Ali Khamenei|哈米尼遇刺事件','2026 Minab school attack|米納布學校攻擊事件','Mojtaba Khamenei|穆傑塔巴·哈米尼'],r=[rt('israel','netan','telaviv',[33.5,43.5],'teh'),rt('usa','trump',[24,60.5],'minab'),rt('usa','trump',[26,52],'teh'),rt('ir',['Revolutionary Guards','革命衛隊'],'shiraz',[26.2,50.6]),rt('ir',['Revolutionary Guards','革命衛隊'],[34.3,47.1],'telaviv')],
 alt=(("Why the war? Each side's case","為何開戰？各方說法"),("Washington and Israel named the nuclear programme, Iran's support for Hamas and Hezbollah and the killing of protesters, and called on Iranians to overthrow their rulers. Iran denied that it had planned any attack. The UN secretary-general and many states condemned the strikes, and critics call them a war of aggression against international law. The Security Council also condemned Iran's attacks on the Gulf states.","美國與以色列的理由是核計畫、伊朗支持哈瑪斯與真主黨，以及屠殺抗議者，並呼籲伊朗人推翻政權。伊朗否認打算攻擊。聯合國秘書長與許多國家譴責空襲，批評者認為這是違反國際法的侵略戰爭。安理會也譴責伊朗攻擊波斯灣國家。")))
E('hormuzE','now',2026,'hormuz',("The Strait of Hormuz closes","荷姆茲海峽封鎖"),
 ("About a quarter of the world's seaborne oil used to pass here. Iran warns off and attacks ships and lays mines, and tanker traffic drops almost to nothing. Brent crude peaks at 126 dollars a barrel. A ceasefire arranged by Pakistan starts on 8 April; talks in Islamabad fail, and on 13 April the US Navy blockades Iran's ports in turn.",
  "全球約四分之一的海運石油原本經過這裡。伊朗警告並攻擊船隻、布設水雷，油輪往來幾乎歸零，布蘭特原油一度衝到每桶 126 美元。巴基斯坦斡旋的停火於 4 月 8 日生效；伊斯蘭馬巴德會談破局後，美國海軍自 4 月 13 日起反過來封鎖伊朗港口。"),
 m=3,side='ir usa',who='mojtaba trump',src=['2026 Strait of Hormuz crisis|2026 年荷姆茲海峽危機','2026 Iran war ceasefire|2026 年伊朗戰爭停火','2026 United States naval blockade of Iran|2026 年美國海上封鎖伊朗','Islamabad Talks|伊斯蘭馬巴德會談'])
E('memo26','now',2026,'islamabad',("A signed peace that lasts three weeks","簽了字卻只撐三週的和平"),
 ("On 17 June Presidents Trump and Pezeshkian sign the Islamabad Memorandum to end the war and reopen the strait. Three ships are attacked, Trump declares the deal over on 8 July, and strikes resume; the blockade returns on 14 July.",
  "6 月 17 日，川普與佩澤希齊揚兩位總統簽署《伊斯蘭馬巴德備忘錄》，宣布結束戰爭、重開海峽。後來三艘商船遇襲，川普於 7 月 8 日宣布協議作廢，攻擊重啟，7 月 14 日恢復海上封鎖。"),
 m=6,dd=17,side='usa ir',who='trump pezesh',src=['2026 Iran war ceasefire|2026 年伊朗戰爭停火','2026 Iran war|2026 年伊朗戰爭','2026 United States naval blockade of Iran|2026 年美國海上封鎖伊朗'])
E('dec26','now',2026,'hormuz',("Where things stand: late December 2026","目前的情況：2026 年 12 月下旬"),
 ("After a quieter August, fighting picks up again in September. Iran keeps the strait largely shut and demands an end to the blockade, while the United States says that Iran must open it first. Tankers are still being hit in December, and a car bomb near Tehran on 20 December kills a weapons scientist. There is no settlement. This story stops here; what comes next is not yet history.",
  "8 月稍歇之後，9 月戰火再起。伊朗讓海峽大致維持封閉，要求先解除封鎖；美國則要求伊朗先開放海峽。12 月仍有油輪遇襲，12 月 20 日德黑蘭附近的汽車炸彈炸死一名武器科學家。至今沒有和解。故事停在這裡，接下來的事還不是歷史。"),
 m=12,side='ir usa israel',who='mojtaba pezesh trump',src=['2026 Iran war|2026 年伊朗戰爭','2026 Strait of Hormuz crisis|2026 年荷姆茲海峽危機'],
 unc=["Checked on 25 December 2026. The war is still going on, and claims from all sides are hard to verify.","資料查核至 2026 年 12 月 25 日。戰事仍在進行，各方說法難以查證。"])
if __name__=='__main__':
    S.EV.sort(key=lambda e:(e['date']['y'],e['date'].get('m',0) if e['date']['y']==1979 else 0))
    S.write(sys.argv[1],{'id':'iran','title':["Iran: how it came to this","伊朗：怎麼走到今天"],'short':["Iran, 1501–2026","伊朗近五百年"],'sub':["From the Safavid shahs to the Islamic Republic and the war of 2026","從薩法維王朝到伊斯蘭共和國，再到 2026 年的戰爭"],'accent':'#2f7d4f'},
    {'geo':'islam','bbox':[20,46,32,80],'gridStep':5,'focusSpan':[7,10],'regionReach':1.6,
     'views':{'all':{'n':["Whole region","全區"],'bbox':[22,45,33,79]},'iran':{'n':["Iran","伊朗"],'bbox':[24.5,40.5,43,64]},'cauc':{'n':["Caucasus","高加索"],'bbox':[36.5,44,41,51]},'gulf':{'n':["Persian Gulf","波斯灣"],'bbox':[23.5,33,45,60]},'levant':{'n':["Iraq and the Levant","伊拉克與黎凡特"],'bbox':[29,38,33,49]}},
     'labels':[{'ll':[41.5,50.7],'n':["Caspian Sea","裏海"],'k':'sea'},{'ll':[27.3,51],'n':["Persian Gulf","波斯灣"],'k':'sea'},{'ll':[24.6,59.2],'n':["Gulf of Oman","阿曼灣"],'k':'sea'},{'ll':[43.3,36],'n':["Black Sea","黑海"],'k':'sea'},{'ll':[34,33.2],'n':["Mediterranean Sea","地中海"],'k':'sea'}]},
    {},
    {'hist':{'n':["History as reconstructed today","今日史學與報導的整理"],'short':["Record","紀錄"],'c':'#2f6f8f','d':["What documents, investigations and most historians support.","文件、調查與多數史家支持的說法。"]},'tale':{'n':["Another side's account","各方的不同說法"],'short':["Other views","各方說法"],'c':'#b5532d','d':["What the other sides say, or what people believed at the time.","其他各方的主張，或當時人們相信的說法。"]}},
    [ph('saf','#2f8f7f',"A Shia kingdom","什葉派王國成形","1501–1709","1501–1709 年"),ph('storm','#d0703a',"Collapse and conquest","崩潰與征服","1709–1801","1709–1801 年"),ph('qaj','#6b4f9f',"Squeezed by empires","列強進逼","1804–1892","1804–1892 年"),ph('const','#3f7fb0',"Constitution, oil and a strongman","立憲、石油與強人","1901–1941","1901–1941 年"),ph('shah','#3f5fa8',"The last shah","末代國王","1941–1978","1941–1978 年"),ph('rev','#2f7d4f',"Revolution and war","革命與戰爭","1979–1988","1979–1988 年"),ph('nuke','#8f7a2f',"Reform, reactors, sanctions","改革、核子與制裁","1989–2019","1989–2019 年"),ph('now','#a03f3f',"Breaking point","臨界點","2020–2026","2020–2026 年")],
    [["Iran was not always run by clerics or at odds with America. This story follows, step by step, how it got there.","伊朗並非一直由教士統治，也並非一直與美國為敵。這個故事一步步說明它怎麼走到今天。"],["Look out for the lines marked 'Why it matters today'. Where the sides disagree, open the second tab of the card to see each version.","留意內文裡的「對今天的影響」。各方說法不同時，切換卡片上的「各方說法」就能對照。"]],
    [["The last scenes describe a war that is still going on. They were checked on 25 December 2026; figures and claims may change.","最後幾幕描述的是仍在進行的戰爭，查核至 2026 年 12 月 25 日，數字與說法日後可能變動。"],["Most links lead to English Wikipedia articles, which cite the studies and news reports used. For events since 2020 they rest mainly on journalism, not on opened archives.","出處多連到英文維基百科條目，條目內列有所用的研究與報導。2020 年以後的事主要依據新聞報導，檔案尚未公開。"],["Regions are rough shapes, coloured by who held overall control. Allies and militias abroad are not coloured as Iranian land.","區域只是大概輪廓，依最高控制者上色；境外的盟友與民兵不會塗成伊朗領土。"],["Dates are Gregorian from 1582 on. Single Chinese characters in the emblems are labels, not historical symbols.","1582 年以後採格里曆。徽記中的漢字只是標示，並非歷史圖案。"]],
    {'title':["So how did Iran end up like this?","所以，伊朗為什麼會變成這樣？"],'body':[["Religion: in 1501 the state itself made the country Shia, so clergy and nation grew together. When kings lost respect, the clergy were the one network left in every town.","宗教：1501 年起由國家推行什葉派，教士與國族從此一起成長。國王失去人心時，教士是唯一遍布每個城鎮的網絡。"],["Foreign pressure: land lost to Russia, zones drawn by Britain and Russia, occupation in two world wars, and the coup of 1953 left a deep distrust of outsiders.","外力：割地給俄國、英俄劃分勢力範圍、兩次大戰遭占領，再加上 1953 年政變，讓人對外國深深不信任。"],["Oil and autocracy: oil money let the last shah modernise fast and rule without listening. When he fell, only the mosques were organised.","石油與獨裁：石油收入讓末代國王能快速現代化，也能不聽民意。他倒台時，只有清真寺有組織。"],["Revolution and war: the hostage crisis cut ties with America, and eight years of war with Iraq put the Revolutionary Guards at the centre of the state.","革命與戰爭：人質危機切斷了與美國的關係，八年兩伊戰爭則讓革命衛隊成為國家核心。"],["Today: sanctions and corruption hurt daily life, protest is met with bullets, and the nuclear dispute has led to open war. Historians weigh these causes differently; none of them alone explains it.","今天：制裁與貪腐拖垮生活，抗議換來子彈，核爭議則演變成公開戰爭。史家對各項原因的輕重看法不一，但沒有哪一項能單獨解釋一切。"]]},
    "Iran, 1501-2026. Generated by build/mideast/iran.py")
