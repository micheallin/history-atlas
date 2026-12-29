// Crusades atlas: map, factions, people, places. Built by build_crusades.js
const W=t=>'https://en.wikipedia.org/wiki/'+t;
const S='https://sourcebooks.web.fordham.edu/';
const fleur='<path d="M50 6C40 22 38 32 44 46L44 60L56 60L56 46C62 32 60 22 50 6Z"/><path d="M40 60C40 44 30 32 18 34C6 36 6 54 18 56C16 48 24 44 28 50C31 54 32 58 32 60Z"/><path d="M60 60C60 44 70 32 82 34C94 36 94 54 82 56C84 48 76 44 72 50C69 54 68 58 68 60Z"/><rect x="28" y="61" width="44" height="7"/><path d="M44 69L56 69L58 82L50 94L42 82Z"/>';
const pattee=c=>`<path fill="${c}" d="M34 4H66L56 44L96 34V66L56 56L66 96H34L44 56L4 66V34L44 44Z"/>`;
const jeru='<g fill="#b8860b"><path d="M44 6H56V44H94V56H56V94H44V56H6V44H44Z"/><path d="M36 6H64V13H36ZM36 87H64V94H36ZM6 36H13V64H6ZM87 36H94V64H87Z"/><path d="M23 17H29V23H35V29H29V35H23V29H17V23H23ZM71 17H77V23H83V29H77V35H71V29H65V23H71ZM23 65H29V71H35V77H29V83H23V77H17V71H23ZM71 65H77V71H83V77H77V83H71V77H65V71H71Z"/></g>';
const F=(en,zh,sen,szh,c,em)=>({n:[en,zh],short:[sen,szh],c,...(em?{em}:{})});
const factions={
 cru:F('Crusading armies from the West','西歐十字軍（諸侯聯軍）','Crusaders','十字軍','#b5322b',{svg:pattee('#b5322b')}),
 jer:F('Kings of Jerusalem (Kingdom of Jerusalem)','鮑德溫家族與歷任國王（耶路撒冷王國）','Jerusalem','耶路撒冷王國','#b8860b',{svg:jeru}),
 ant:F('Bohemond and his heirs (Principality of Antioch)','博希蒙德家族（安條克公國）','Antioch','安條克公國','#c8622d',{txt:'安'}),
 ede:F('Baldwin, later the Courtenays (County of Edessa)','鮑德溫與考特尼家族（埃德薩伯國）','Edessa','埃德薩伯國','#d08a5a',{txt:'埃'}),
 tri:F('House of Toulouse (County of Tripoli)','土魯斯家族（的黎波里伯國）','Tripoli','的黎波里伯國','#a8487a',{txt:'黎'}),
 orders:F('Templars and Hospitallers','聖殿騎士團與醫院騎士團','Military orders','騎士團','#8c1c1c',{svg:pattee('#8c1c1c')}),
 fr:F('Kings of France','法蘭西國王（法蘭西王國）','France','法蘭西','#2f55a4',{svg:`<g fill="#2f55a4">${fleur}</g>`}),
 eng:F('Kings of England (Richard I, Edward)','理查一世與愛德華（英格蘭王國）','England','英格蘭','#a3263c',{txt:'英'}),
 hre:F('German kings and emperors (Holy Roman Empire)','歷任德意志國王與皇帝（神聖羅馬帝國）','Empire','神聖羅馬帝國','#6b6a2a',{txt:'帝'}),
 sic:F('Normans, later Hohenstaufen (Sicily)','諾曼人與霍亨斯陶芬家族（西西里）','Sicily','西西里','#7f7a4a',{txt:'西'}),
 pope:F('The popes','歷任教宗（羅馬教廷）','Papacy','教廷','#9a8a3a',{txt:'教'}),
 ven:F('Enrico Dandolo (Venice)','丹多洛（威尼斯共和國）','Venice','威尼斯','#b04a5e',{txt:'威'}),
 hun:F('Kings of Hungary','歷任國王（匈牙利王國）','Hungary','匈牙利','#6f8f5a',{txt:'匈'}),
 por:F('Afonso Henriques (Portugal)','阿方索一世（葡萄牙王國）','Portugal','葡萄牙','#4d8f6a',{txt:'葡'}),
 almo:F('Almoravid rulers of al-Andalus','安達盧斯統治者（穆拉比特王朝）','Almoravids','穆拉比特','#7d9a4a',{txt:'穆'}),
 byz:F('Komnenos to Palaiologos (Byzantine Empire)','科穆寧到巴列奧略家族（拜占庭帝國）','Byzantium','拜占庭','#7a3f98',{txt:'拜'}),
 latin:F('Baldwin of Flanders and heirs (Latin Empire)','法蘭德斯的鮑德溫（拉丁帝國）','Latin Empire','拉丁帝國','#c2506a',{txt:'拉'}),
 arm:F('Armenian lords of Cilicia','亞美尼亞諸侯（奇里乞亞）','Armenians','亞美尼亞','#b98a7a',{txt:'亞'}),
 cyp:F('House of Lusignan (Kingdom of Cyprus)','呂西尼昂家族（賽普勒斯王國）','Cyprus','賽普勒斯王國','#c79a2b',{txt:'賽'}),
 rum:F('Kilij Arslan and heirs (Seljuks of Rum)','基利傑‧阿爾斯蘭家族（羅姆蘇丹國）','Rum','羅姆','#2c8a8a',{txt:'羅'}),
 sel:F('Turkish emirs of Syria and Mosul (Seljuk)','敘利亞與摩蘇爾諸埃米爾（塞爾柱）','Seljuk emirs','塞爾柱諸侯','#4f9d7e',{txt:'塞'}),
 fat:F('Caliphs and viziers of Cairo (Fatimids)','開羅哈里發與宰相（法蒂瑪王朝）','Fatimids','法蒂瑪','#8aa84a',{txt:'法'}),
 zen:F('Zengi and Nur al-Din (Zengids)','贊吉與努爾丁（贊吉王朝）','Zengids','贊吉','#2f7d4f',{txt:'贊'}),
 ayy:F('Saladin and his family (Ayyubids)','薩拉丁家族（阿尤布王朝）','Ayyubids','阿尤布','#1f6f5c',{txt:'薩'}),
 mam:F('Baybars and the sultans of Cairo (Mamluks)','拜巴爾與歷任蘇丹（馬木路克）','Mamluks','馬木路克','#3b5d2a',{txt:'馬'}),
 mon:F('Hulegu and Kitbuqa (Mongols)','旭烈兀與怯的不花（蒙古）','Mongols','蒙古','#5a6b7a',{txt:'蒙'}),
 khw:F('Khwarazmian horsemen','花剌子模騎兵','Khwarazmians','花剌子模','#7b5a3a',{txt:'花'}),
 assn:F('Rashid al-Din Sinan (Assassins)','錫南（阿薩辛派）','Assassins','阿薩辛','#4a4a4a',{txt:'刺'}),
 haf:F('Al-Mustansir (Hafsids of Tunis)','穆斯坦綏爾（突尼斯哈夫斯王朝）','Tunis','突尼斯','#9aa05a',{txt:'突'}),
 local:F('Independent local rulers','地方獨立勢力','Local rulers','地方勢力','#a59f94')
};
const P=(f,en,zh,life,ren,rzh)=>({n:[en,zh],f,life,role:[ren,rzh]});
const people={
 urban:P('pope','Pope Urban II','教宗烏爾班二世','c. 1035–1099','Called the First Crusade at Clermont','在克萊芒號召第一次十字軍'),
 peter:P('cru','Peter the Hermit','隱士彼得','c. 1050–1131?','Preacher who led the People’s Crusade','率領平民十字軍的傳教士'),
 alexios:P('byz','Alexios I Komnenos','阿歷克塞一世‧科穆寧','c. 1057–1118','Byzantine emperor who asked the West for soldiers','向西方求援的拜占庭皇帝'),
 anna:P('byz','Anna Komnene','安娜‧科穆寧娜','1083–c. 1153','Alexios’s daughter, author of the Alexiad','阿歷克塞之女，《阿歷克塞傳》作者'),
 godfrey:P('jer','Godfrey of Bouillon','布永的戈弗雷','c. 1060–1100','First Latin ruler of Jerusalem','耶路撒冷第一位拉丁統治者'),
 baldwin1:P('jer','Baldwin I (of Boulogne)','鮑德溫一世（布洛涅的鮑德溫）','c. 1060s–1118','First count of Edessa, then first king of Jerusalem','先任埃德薩伯爵，後為耶路撒冷首任國王'),
 bohemond:P('ant','Bohemond of Taranto','塔蘭托的博希蒙德','c. 1054–1111','Norman leader and first prince of Antioch','諾曼領袖，安條克首任親王'),
 tancred:P('ant','Tancred','坦克雷德','c. 1075–1112','Bohemond’s nephew, regent of Antioch','博希蒙德的外甥，安條克攝政'),
 raymond4:P('tri','Raymond IV of Toulouse','土魯斯伯爵雷蒙四世','c. 1041–1105','Richest leader of the First Crusade; founder of Tripoli','第一次東征最富有的領袖，的黎波里伯國奠基者'),
 adhemar:P('pope','Adhemar of Le Puy','勒皮主教阿德馬爾','?–1098','Papal legate on the First Crusade','第一次東征的教宗特使'),
 kilij:P('rum','Kilij Arslan I','基利傑‧阿爾斯蘭一世','1079–1107','Seljuk sultan of Rum','羅姆蘇丹'),
 yaghi:P('sel','Yaghi-Siyan','亞吉‧西揚','?–1098','Seljuk governor of Antioch','安條克的塞爾柱總督'),
 kerbogha:P('sel','Kerbogha','凱爾波加','?–1102','Atabeg of Mosul who tried to relieve Antioch','前來救援安條克的摩蘇爾阿塔貝格'),
 iftikhar:P('fat','Iftikhar al-Dawla','伊夫提哈爾‧道萊','fl. 1099','Fatimid governor of Jerusalem in 1099','1099 年的耶路撒冷法蒂瑪總督'),
 afdal:P('fat','Al-Afdal Shahanshah','阿夫達爾（法蒂瑪宰相）','1066–1121','Vizier who ruled Fatimid Egypt','掌握埃及實權的宰相'),
 roger:P('ant','Roger of Salerno','薩萊諾的羅傑','?–1119','Regent of Antioch, killed at the Field of Blood','安條克攝政，戰死血田'),
 ilghazi:P('sel','Ilghazi','伊爾加齊','?–1122','Artuqid ruler of Mardin and Aleppo','阿爾圖格王朝的馬爾丁與阿勒坡統治者'),
 baldwin2:P('jer','Baldwin II','鮑德溫二世','?–1131','Count of Edessa, then king of Jerusalem','先任埃德薩伯爵，後為耶路撒冷國王'),
 hugues:P('orders','Hugues de Payens','于格‧德‧帕英','c. 1070–1136','First Grand Master of the Templars','聖殿騎士團首任大團長'),
 zengi:P('zen','Imad al-Din Zengi','贊吉','c. 1085–1146','Atabeg of Mosul and Aleppo who took Edessa','攻下埃德薩的摩蘇爾與阿勒坡阿塔貝格'),
 joscelin2:P('ede','Joscelin II','喬斯林二世','?–1159','Last count to rule in Edessa','最後一位統治埃德薩城的伯爵'),
 usama:P('sel','Usama ibn Munqidh','烏薩馬‧伊本‧穆恩奇德','1095–1188','Syrian nobleman whose memoirs describe the Franks','敘利亞貴族，回憶錄描寫法蘭克人'),
 bernard:P('pope','Bernard of Clairvaux','克萊爾沃的伯爾納鐸','1090–1153','Abbot who preached the Second Crusade','鼓吹第二次東征的修道院長'),
 louis7:P('fr','Louis VII','路易七世','1120–1180','King of France on the Second Crusade','參加第二次東征的法蘭西國王'),
 conrad3:P('hre','Conrad III','康拉德三世','1093–1152','German king on the Second Crusade','參加第二次東征的德意志國王'),
 afonso:P('por','Afonso Henriques','阿方索一世','c. 1109–1185','First king of Portugal','葡萄牙首任國王'),
 nur:P('zen','Nur al-Din','努爾丁','1118–1174','Zengi’s son, who united Muslim Syria','贊吉之子，統一穆斯林敘利亞'),
 baldwin3:P('jer','Baldwin III','鮑德溫三世','1130–1163','King of Jerusalem who took Ascalon','攻下阿斯卡隆的耶路撒冷國王'),
 amalric:P('jer','Amalric','阿馬爾里克','1136–1174','King of Jerusalem who invaded Egypt','多次進攻埃及的耶路撒冷國王'),
 shirkuh:P('zen','Shirkuh','謝爾庫赫','?–1169','Nur al-Din’s general, Saladin’s uncle','努爾丁部將，薩拉丁的叔父'),
 saladin:P('ayy','Saladin','薩拉丁','c. 1137–1193','Founder of the Ayyubid dynasty','阿尤布王朝建立者'),
 baldwin4:P('jer','Baldwin IV, the Leper King','鮑德溫四世（痲瘋王）','1161–1185','King of Jerusalem who beat Saladin at Montgisard','在蒙吉薩擊敗薩拉丁的耶路撒冷國王'),
 raynald:P('jer','Raynald of Châtillon','沙蒂永的雷納德','c. 1124–1187','Lord of Kerak who attacked Muslim caravans','襲擊穆斯林商隊的卡拉克領主'),
 guy:P('jer','Guy of Lusignan','呂西尼昂的居伊','c. 1150–1194','King defeated at Hattin, later lord of Cyprus','哈丁戰敗的國王，後為賽普勒斯領主'),
 raymond3:P('tri','Raymond III of Tripoli','的黎波里伯爵雷蒙三世','1140–1187','Count who advised against marching to Tiberias','反對進軍太巴列的伯爵'),
 balian:P('jer','Balian of Ibelin','伊貝林的貝里安','c. 1143–1193','Nobleman who defended and surrendered Jerusalem','守衛並談判交出耶路撒冷的貴族'),
 conradm:P('jer','Conrad of Montferrat','蒙費拉的康拉德','?–1192','Defender of Tyre, king-elect, murdered in 1192','守住泰爾，當選國王後遇刺'),
 barbarossa:P('hre','Frederick I Barbarossa','腓特烈一世（紅鬍子）','1122–1190','Emperor who drowned on the Third Crusade','第三次東征途中溺斃的皇帝'),
 richard:P('eng','Richard I, the Lionheart','理查一世（獅心王）','1157–1199','King of England, main commander of the Third Crusade','英格蘭國王，第三次東征主將'),
 philip2:P('fr','Philip II Augustus','腓力二世','1165–1223','King of France on the Third Crusade','參加第三次東征的法蘭西國王'),
 sinan:P('assn','Rashid al-Din Sinan','錫南（山中老人）','c. 1130s–1193','Leader of the Syrian Assassins','敘利亞阿薩辛派首領'),
 dandolo:P('ven','Enrico Dandolo','恩里科‧丹多洛','c. 1107–1205','Aged, blind doge of Venice on the Fourth Crusade','第四次東征中年邁失明的威尼斯總督'),
 boniface:P('cru','Boniface of Montferrat','蒙費拉的博尼法斯','c. 1150–1207','Leader of the Fourth Crusade','第四次東征領袖'),
 alexios4:P('byz','Alexios IV Angelos','阿歷克塞四世','c. 1182–1204','Prince who brought the crusaders to Constantinople','把十字軍引到君士坦丁堡的王子'),
 baldwinf:P('latin','Baldwin of Flanders','法蘭德斯的鮑德溫','1172–c. 1205','First Latin emperor of Constantinople','拉丁帝國首任皇帝'),
 villehardouin:P('cru','Geoffrey of Villehardouin','維爾阿杜安的若弗魯瓦','c. 1150–c. 1213','Knight and chronicler of the Fourth Crusade','第四次東征的騎士與編年史家'),
 pelagius:P('pope','Pelagius','貝拉基樞機','c. 1165–1230','Papal legate on the Fifth Crusade','第五次東征的教宗特使'),
 francis:P('pope','Francis of Assisi','亞西西的方濟各','c. 1181–1226','Friar who crossed the lines to meet the sultan','穿越戰線會見蘇丹的修士'),
 kamil:P('ayy','Al-Kamil','卡米勒','c. 1177–1238','Sultan of Egypt, Saladin’s nephew','埃及蘇丹，薩拉丁的姪子'),
 frederick2:P('hre','Frederick II','腓特烈二世','1194–1250','Excommunicated emperor who regained Jerusalem by treaty','遭破門卻以條約取回耶路撒冷的皇帝'),
 theobald:P('fr','Theobald I of Navarre','納瓦拉國王特奧巴爾多一世','1201–1253','Leader of the Barons’ Crusade','諸侯十字軍領袖'),
 louis9:P('fr','Louis IX (Saint Louis)','路易九世（聖路易）','1214–1270','King of France, leader of two crusades','兩度領軍東征的法蘭西國王'),
 joinville:P('fr','Jean de Joinville','尚‧德‧儒安維爾','c. 1224–1317','Louis IX’s companion and biographer','路易九世的同伴與傳記作者'),
 baybars:P('mam','Baybars','拜巴爾','c. 1220s–1277','Mamluk sultan who broke the crusader states','擊垮十字軍國家的馬木路克蘇丹'),
 shajar:P('mam','Shajar al-Durr','莎賈爾‧杜爾','?–1257','Sultan’s widow who held Egypt together in 1250','1250 年穩住埃及局勢的蘇丹遺孀'),
 qutuz:P('mam','Qutuz','古突茲','?–1260','Mamluk sultan at Ain Jalut','艾因賈魯之戰的馬木路克蘇丹'),
 kitbuqa:P('mon','Kitbuqa','怯的不花','?–1260','Mongol commander in Syria','蒙古駐敘利亞主將'),
 edward:P('eng','Lord Edward (later Edward I)','愛德華王子（後為愛德華一世）','1239–1307','English prince who crusaded in 1271–1272','1271–1272 年東征的英格蘭王子'),
 qalawun:P('mam','Qalawun','蓋拉溫','c. 1222–1290','Mamluk sultan who took Tripoli','攻下的黎波里的馬木路克蘇丹'),
 khalil:P('mam','Al-Ashraf Khalil','阿什拉夫‧哈利勒','c. 1260s–1293','Mamluk sultan who took Acre','攻下阿卡的馬木路克蘇丹'),
 beaujeu:P('orders','Guillaume de Beaujeu','紀堯姆‧德‧博熱','c. 1230–1291','Templar Grand Master killed at Acre','戰死阿卡的聖殿騎士團大團長'),
 henry2:P('cyp','Henry II of Cyprus','賽普勒斯國王亨利二世','1270–1324','Last crowned king of Jerusalem to rule at Acre','最後一位在阿卡掌權的耶路撒冷國王')
};
const places={};
const pl=(k,la,lo,en,zh,kind,x)=>places[k]={ll:[la,lo],k:kind||'city',n:[en,zh],...(x||{})};
pl('clermont',45.78,3.08,'Clermont','克萊芒');pl('cologne',50.94,6.96,'Cologne','科隆');pl('mainz',50,8.27,'Mainz','美因茲');
pl('paris',48.86,2.35,'Paris','巴黎');pl('vezelay',47.47,3.75,'Vézelay','韋茲萊');pl('metz',49.12,6.18,'Metz','梅斯');pl('bouillon',49.79,5.07,'Bouillon','布永');
pl('toulouse',43.6,1.44,'Toulouse','土魯斯');pl('marseille',43.3,5.37,'Marseille','馬賽');pl('aigues',43.57,4.19,'Aigues-Mortes','艾格莫爾特');pl('cloyes',48,1.23,'Cloyes','克盧瓦');
pl('genoa',44.41,8.93,'Genoa','熱那亞');pl('regensburg',49.02,12.1,'Regensburg','雷根斯堡');pl('vienna',48.21,16.37,'Vienna','維也納');pl('belgrade',44.82,20.46,'Belgrade','貝爾格勒');pl('nis',43.32,21.9,'Niš','尼什');
pl('bari',41.13,16.87,'Bari','巴里');pl('brindisi',40.63,17.94,'Brindisi','布林迪西');pl('messina',38.19,15.55,'Messina','墨西拿');pl('venice',45.44,12.33,'Venice','威尼斯');pl('zara',44.12,15.23,'Zara (Zadar)','札拉（扎達爾）');
pl('dyrr',41.32,19.45,'Dyrrhachium','都拉斯');pl('thess',40.64,22.94,'Thessalonica','帖撒羅尼迦');pl('const',41.01,28.95,'Constantinople','君士坦丁堡');pl('corfu',39.62,19.92,'Corfu','科孚島');
pl('dartmouth',50.35,-3.58,'Dartmouth','達特茅斯');pl('porto',41.15,-8.62,'Porto','波多');pl('lisbon',38.71,-9.14,'Lisbon','里斯本');
pl('civetot',40.69,29.5,'Civetot','西維托特','battle');pl('nicaea',40.43,29.72,'Nicaea (Iznik)','尼西亞（伊茲尼克）');pl('doryl',39.78,30.52,'Dorylaeum (Eskişehir)','多里萊烏姆（埃斯基謝希爾）','battle');
pl('philom',38.36,31.42,'Philomelion (Akşehir)','菲洛梅利翁（阿克謝希爾）');pl('iconium',37.87,32.48,'Iconium (Konya)','以哥念（科尼亞）');pl('heraclea',37.51,34.05,'Heraclea (Ereğli)','赫拉克利亞（埃雷利）');pl('caesCap',38.72,35.48,'Caesarea in Cappadocia (Kayseri)','凱撒利亞（開塞利）');
pl('marash',37.58,36.93,'Marash','馬拉什');pl('tarsus',36.92,34.89,'Tarsus','塔爾蘇斯');pl('mersivan',40.87,35.46,'Mersivan (Merzifon)','梅爾西萬（梅爾濟豐）','battle');pl('cadmus',37.68,29.28,'Mount Cadmus','卡德摩斯山','battle');pl('ephesus',37.94,27.34,'Ephesus','以弗所');pl('attalia',36.89,30.7,'Attalia (Antalya)','阿塔利亞（安塔利亞）');pl('saleph',36.38,33.93,'River Saleph (Göksu)','薩列夫河（格克蘇河）');
pl('antioch',36.2,36.165,'Antioch','安條克');pl('edessa',37.16,38.79,'Edessa (Şanlıurfa)','埃德薩（尚勒烏爾法）');pl('harran',36.86,39.03,'Harran','哈蘭','battle');pl('sarmada',36.19,36.72,'Field of Blood (Sarmada)','血田（薩爾馬達）','battle');pl('maarra',35.64,36.67,'Ma’arrat al-Numan','馬雷特努曼');pl('inab',35.75,36.43,'Inab','伊納布','battle',{cert:0,note:['Approximate position','大略位置']});
pl('aleppo',36.2,37.16,'Aleppo','阿勒坡');pl('mosul',36.34,43.13,'Mosul','摩蘇爾');pl('damascus',33.51,36.3,'Damascus','大馬士革');pl('krak',34.757,36.295,'Krak des Chevaliers','騎士堡');pl('arqa',34.52,36.04,'Arqa','阿爾卡');
pl('tripoli',34.44,35.84,'Tripoli','的黎波里');pl('sidon',33.56,35.37,'Sidon','西頓');pl('tyre',33.27,35.2,'Tyre','泰爾');pl('acre',32.925,35.0735,'Acre','阿卡');pl('ayyadieh',32.91,35.15,'Ayyadieh','阿亞迪耶',undefined,{cert:0});
pl('caesarea',32.5,34.89,'Caesarea','凱撒利亞（巴勒斯坦）');pl('arsuf',32.2,34.82,'Arsuf','阿蘇夫','battle');pl('jaffa',32.05,34.76,'Jaffa','雅法');pl('jerusalem',31.778,35.231,'Jerusalem','耶路撒冷');pl('beitnuba',31.86,35.04,'Beit Nuba','拜特努巴');pl('ascalon',31.66,34.55,'Ascalon','阿斯卡隆');pl('forbie',31.6,34.57,'La Forbie (Hiribya)','拉佛比（希爾比亞）','battle',{cert:0});pl('montgisard',31.87,34.93,'Montgisard','蒙吉薩','battle',{cert:0,note:['Near Ramla; the exact site is debated','在拉姆拉附近，確切地點仍有爭議']});
pl('jacob',33.01,35.63,'Jacob’s Ford','雅各渡口','battle');pl('sephoria',32.75,35.28,'Sephoria','塞佛里亞');pl('tiberias',32.79,35.53,'Tiberias','太巴列');pl('hattin',32.8,35.455,'Horns of Hattin','哈丁角','battle');pl('ainjalut',32.55,35.36,'Ain Jalut','艾因賈魯','battle');pl('kerak',31.18,35.7,'Kerak','卡拉克');pl('montreal',30.53,35.56,'Montreal (Shobak)','蒙特利爾堡（舒拜克）');pl('aqaba',29.53,35,'Aqaba (Ayla)','阿卡巴（艾拉）');
pl('cairo',30.05,31.25,'Cairo','開羅');pl('bilbeis',30.42,31.56,'Bilbeis','比勒拜斯');pl('damietta',31.42,31.81,'Damietta','達米埃塔');pl('mansurah',31.043,31.38,'Mansurah','曼蘇拉','battle');pl('fariskur',31.33,31.71,'Fariskur','法里斯庫爾','battle');
pl('limassol',34.68,33.04,'Limassol','利馬索');pl('carthage',36.85,10.32,'Carthage (Tunis)','迦太基（突尼斯）');pl('durnstein',48.4,15.52,'Dürnstein','杜倫施坦');
const control0={};
const rg=(k,f,en,zh,seeds,reach)=>{const c=seeds[0];places[k]={ll:c,k:'region',n:[en,zh],seeds,reach};control0[k]=f;};
rg('r_england','eng','England','英格蘭',[[52.2,-1.3],[51,-2.6],[51.3,.4],[53.2,-1.5]],1.2);
rg('r_france','fr','France','法蘭西',[[46.9,2.4],[48.6,1],[49.4,3.2],[47.6,-1],[44.6,.4],[44,3.2],[45.2,4.2],[47.5,4.6]],1.1);
rg('r_empire','hre','Holy Roman Empire','神聖羅馬帝國',[[50.3,10],[51.8,8],[52,11.5],[48.6,8.6],[48.6,12],[47.5,14.5],[50,14.5],[47,7.5],[50.2,6]],1.1);
rg('r_italyN','hre','Northern Italy','北義大利',[[45,9.5],[44.6,11],[45.3,8]],.8);
rg('r_rome','pope','Papal lands','教宗領地',[[42.4,12.5],[43.3,12.8]],.7);
rg('r_sicily','sic','Sicily and Apulia','西西里與普利亞',[[40.8,15.6],[37.5,14.2],[39,16.4],[41.2,16.5]],.9);
rg('r_hungary','hun','Hungary','匈牙利',[[47,19.3],[46.3,21.5],[47.8,21.5],[46,17.5],[46.5,24]],1.2);
rg('r_lisbon','almo','Lisbon and the Tagus','里斯本與太加斯河',[[38.9,-8.7],[39.3,-8.3]],.5);
rg('r_portugal','por','Portugal','葡萄牙',[[40.9,-8.1],[41.5,-7.8],[40.2,-8.2]],.6);
rg('r_thrace','byz','Constantinople and Thrace','君士坦丁堡與色雷斯',[[41.5,27],[41.8,25.3],[41.2,28.4]],.8);
rg('r_greece','byz','Greece','希臘',[[39.5,22],[40.8,22.6],[38.3,23.5],[37.5,22.3],[40.2,20.8]],.8);
rg('r_balkan','byz','Balkans','巴爾幹',[[43,23.5],[43.2,21.3],[43.3,26]],1);
rg('r_nicaea','rum','Bithynia (Nicaea)','比提尼亞（尼西亞）',[[40.3,30],[40.2,28.5]],.7);
rg('r_aegean','rum','Western Anatolia','安納托利亞西部',[[38.5,28],[37.5,28.3],[39.4,27.6]],.8);
rg('r_rum','rum','Central Anatolia (Rum)','安納托利亞中部（羅姆）',[[38.6,32.3],[39.6,32.8],[37.8,31.8],[38.3,30.6]],1.1);
rg('r_danish','rum','Eastern Anatolia','安納托利亞東部',[[39.7,36.6],[40.4,35.4],[38.9,35.6],[39.4,38.5]],1);
rg('r_cilicia','arm','Cilicia','奇里乞亞',[[37.2,35.4],[36.8,34.4]],.6);
rg('r_cyprus','byz','Cyprus','賽普勒斯',[[35,33.1]],1.5);
rg('r_edessa','arm','Edessa','埃德薩',[[37.3,38.9],[37.2,37.7]],.6);
rg('r_antioch','sel','Antioch','安條克',[[36.1,36.25],[35.5,36.05]],.45);
rg('r_aleppo','sel','Aleppo','阿勒坡',[[36.1,37.4],[35.5,37.1]],.65);
rg('r_mosul','sel','Mosul','摩蘇爾',[[36.3,42.6],[36.6,41]],1.1);
rg('r_damascus','sel','Damascus and Homs','大馬士革與荷姆斯',[[33.4,36.7],[34.5,36.95],[32.6,36.4]],.65);
rg('r_tripoli','local','Tripoli','的黎波里',[[34.45,36],[34.8,36.05]],.32);
rg('r_tyre','fat','Tyre, Sidon and Beirut','泰爾、西頓與貝魯特',[[33.35,35.4],[33.8,35.6]],.3);
rg('r_acre','fat','Acre and Galilee','阿卡與加利利',[[32.85,35.3],[32.35,35.05]],.38);
rg('r_jerusalem','sel','Jerusalem and Judea','耶路撒冷與猶太山地',[[31.75,35.15],[32.05,35.25]],.33);
rg('r_ascalon','fat','Ascalon and Gaza','阿斯卡隆與加薩',[[31.55,34.65]],.35);
rg('r_oultre','sel','Transjordan (Kerak)','外約旦（卡拉克）',[[31.1,35.85],[30.4,35.6]],.42);
rg('r_delta','fat','Damietta and the eastern Delta','達米埃塔與東三角洲',[[31.2,31.7],[31.05,31.35],[31,32.2]],.35);
rg('r_egypt','fat','Cairo and Egypt','開羅與埃及',[[30.1,31.2],[30.9,30.5],[29,31]],.8);
rg('r_tunis','local','Tunis','突尼斯',[[36.5,9.7],[35.6,10]],.7);
const map={geo:'crusades',bbox:[9.2,71.8,-36,60],gridStep:5,focusSpan:[4,6],views:{
 all:{n:['Europe to Egypt','全圖'],bbox:[29,52,-9,44]},eu:{n:['Whole of Europe','歐洲全貌'],bbox:[33,73.6,-24.5,46]},levant:{n:['Holy Land','聖地'],bbox:[30.8,34.2,33.6,37]},syria:{n:['Syria','敘利亞'],bbox:[32.8,37.8,34,40.5]},anatolia:{n:['Anatolia','安納托利亞'],bbox:[35.8,42,26,39]},egypt:{n:['Egypt','埃及'],bbox:[29.5,32.2,29.5,34]}},
 labels:[{ll:[66.8,2],n:['Norwegian Sea','挪威海'],k:'sea'},{ll:[34.2,26],n:['Mediterranean Sea','地中海'],k:'sea'},{ll:[43.3,34],n:['Black Sea','黑海'],k:'sea'},{ll:[42.8,15.6],n:['Adriatic Sea','亞得里亞海'],k:'sea'},{ll:[38.4,25],n:['Aegean Sea','愛琴海'],k:'sea'},{ll:[44.5,-7],n:['Atlantic Ocean','大西洋'],k:'sea'},{ll:[45.6,18.9],n:['Danube','多瑙河'],k:'river'},{ll:[35.6,39.6],n:['Euphrates','幼發拉底河'],k:'river'},{ll:[35.45,36.42],n:['Orontes','奧龍特斯河'],k:'river'},{ll:[29.5,31.2],n:['Nile','尼羅河'],k:'river'}],control0};
const sources={};const so=(k,t,zh,u)=>sources[k]={n:[t,t+'（'+zh+'）'],url:u||W(encodeURIComponent(t.replace(/ /g,'_')).replace(/%2C/g,','))};
[['first','First Crusade','第一次十字軍'],['clermontS','Council of Clermont','克萊芒會議'],['peopleS','People\'s Crusade','平民十字軍'],['rhine','Rhineland massacres','萊茵蘭屠殺'],['nicaeaS','Siege of Nicaea','尼西亞圍城'],['doryl1','Battle of Dorylaeum (1097)','多里萊烏姆之戰'],['antS','Siege of Antioch','安條克圍城'],['maarraS','Siege of Ma\'arra','馬雷特努曼圍城'],['jer99','Siege of Jerusalem (1099)','耶路撒冷圍城'],['ascB','Battle of Ascalon','阿斯卡隆之戰'],['c1101','Crusade of 1101','1101 年十字軍'],['acre04','Siege of Acre (1104)','阿卡圍城'],['harranS','Battle of Harran','哈蘭之戰'],['tripS','Siege of Tripoli','的黎波里圍城'],['sidonS','Siege of Sidon','西頓圍城'],['montS','Montreal (castle)','蒙特利爾堡'],['ager','Battle of the Field of Blood','血田之戰'],['templars','Knights Templar','聖殿騎士團'],['venC','Venetian Crusade','威尼斯十字軍'],['zengiS','Imad al-Din Zengi','贊吉'],['usamaS','Usama ibn Munqidh','烏薩馬'],['ede44','Siege of Edessa (1144)','埃德薩圍城'],['second','Second Crusade','第二次十字軍'],['doryl2','Battle of Dorylaeum (1147)','第二次多里萊烏姆之戰'],['cadS','Battle of Mount Cadmus','卡德摩斯山之戰'],['lisS','Siege of Lisbon','里斯本圍城'],['dam48','Siege of Damascus (1148)','大馬士革圍城'],['inabS','Battle of Inab','伊納布之戰'],['asc53','Siege of Ascalon','阿斯卡隆圍城'],['nurS','Nur al-Din Zengi','努爾丁'],['egyptS','Crusader invasions of Egypt','十字軍入侵埃及'],['salS','Saladin','薩拉丁'],['montgS','Battle of Montgisard','蒙吉薩之戰'],['bald4S','Baldwin IV of Jerusalem','鮑德溫四世'],['jacobS','Siege of Jacob\'s Ford','雅各渡口圍城'],['raynS','Raynald of Châtillon','沙蒂永的雷納德'],['kerakS','Siege of Kerak (1183)','卡拉克圍城'],['hattinS','Battle of Hattin','哈丁之戰'],['jer87','Siege of Jerusalem (1187)','耶路撒冷圍城'],['tyre87','Siege of Tyre (1187)','泰爾圍城'],['third','Third Crusade','第三次十字軍'],['acre89','Siege of Acre (1189–1191)','阿卡圍城'],['ayyS','Massacre at Ayyadieh','阿亞迪耶屠殺'],['arsufS','Battle of Arsuf','阿蘇夫之戰'],['jaffaS','Battle of Jaffa (1192)','雅法之戰'],['tj92','Treaty of Jaffa (1192)','雅法條約'],['cypS','Kingdom of Cyprus','賽普勒斯王國'],['assS','Order of Assassins','阿薩辛派'],['blonS','Blondel de Nesle','布隆代爾'],['fourth','Fourth Crusade','第四次十字軍'],['zaraS','Siege of Zara','札拉圍城'],['sackS','Sack of Constantinople','君士坦丁堡之劫'],['childS','Children\'s Crusade','兒童十字軍'],['fifth','Fifth Crusade','第五次十字軍'],['dam18','Siege of Damietta (1218–1219)','達米埃塔圍城'],['frS','Francis of Assisi','亞西西的方濟各'],['sixth','Sixth Crusade','第六次十字軍'],['tj29','Treaty of Jaffa (1229)','雅法條約'],['barons','Barons\' Crusade','諸侯十字軍'],['jer44','Siege of Jerusalem (1244)','耶路撒冷圍城'],['forbS','Battle of Forbie','拉佛比之戰'],['seventh','Seventh Crusade','第七次十字軍'],['mansS','Battle of Mansurah (1250)','曼蘇拉之戰'],['farS','Battle of Fariskur (1250)','法里斯庫爾之戰'],['aleS','Siege of Aleppo (1260)','阿勒坡圍城'],['ainS','Battle of Ain Jalut','艾因賈魯之戰'],['recS','Reconquest of Constantinople','收復君士坦丁堡'],['bayS','Baybars','拜巴爾'],['ant68','Siege of Antioch (1268)','安條克圍城'],['eighth','Eighth Crusade','第八次十字軍'],['krakS','Fall of Krak des Chevaliers','騎士堡陷落'],['edwS','Lord Edward\'s crusade','愛德華王子的十字軍'],['trip89','Fall of Tripoli (1289)','的黎波里陷落'],['acre91','Siege of Acre (1291)','阿卡圍城'],['ruadS','Fall of Ruad','魯阿德島陷落'],
 ['tasso','Jerusalem Delivered','《耶路撒冷的解放》'],['talis','The Talisman (Scott novel)','《護身符》'],['koh','Kingdom of Heaven (film)','電影《王者天下》'],['nathan','Nathan the Wise','《智者納坦》'],['maalouf','The Crusades Through Arab Eyes','《阿拉伯人眼中的十字軍東征》'],['peterS','Peter the Hermit','隱士彼得'],['odo','Odo of Deuil','德伊的奧多'],['lyx','De expugnatione Lyxbonensi','《里斯本攻克記》'],['eleanor','Eleanor of Castile','卡斯提亞的埃莉諾']
].forEach(a=>so(...a));
so('alexiad','Alexiad, Book X (Fordham)','《阿歷克塞傳》第十卷',S+'basis/AnnaComnena-Alexiad10.asp');
so('comn','Anna Comnena on the First Crusade (Fordham)','安娜‧科穆寧娜選文',S+'source/comnena-cde.asp');
so('cdej','Latin accounts of 1099 (Fordham)','1099 年拉丁文記載選',S+'source/cde-jlem.asp');
so('muslimJ','Muslim accounts of 1099 (UW–Milwaukee)','1099 年穆斯林記載選','https://sites.uwm.edu/carlin/?p=1017');
so('usama2','Usama on the Franks (Fordham)','烏薩馬論法蘭克人',S+'source/Usamah2.asp');
so('usamaD','Usama, excerpts (UC Davis)','烏薩馬回憶錄選','https://medieval.ucdavis.edu/20B/Usamah.html');
so('chon','Niketas Choniates on 1204 (Fordham)','尼基塔斯‧科尼阿特斯選文',S+'source/choniates1.asp');
so('vill','Villehardouin, Conquest of Constantinople (Gutenberg)','維爾阿杜安《君士坦丁堡征服記》','https://www.gutenberg.org/files/6032/6032-0.txt');
so('joinS','Joinville, Life of Saint Louis (Fordham)','儒安維爾《聖路易傳》',S+'basis/joinville.asp');
so('danteT','Inferno IV, Italian text (World of Dante)','《地獄篇》第四歌義大利原文','https://worldofdante.iath.virginia.edu/comedy/dante/inferno.xml/1.4');
so('joinT','Joinville, Life of Saint Louis (Indiana University)','儒安維爾《聖路易傳》印第安納大學版','https://dmdhist.sitehost.iu.edu/joinville.htm');
so('tyreT','Fall of Acre, quoting Pernoud’s translation','阿卡陷落，引佩爾努譯文','https://defendingcrusaderkingdoms.blogspot.com/2018/02/true-tales-of-knights-templar-10-fall.html');
so('nehF','Francis and the sultan (NEH Humanities)','方濟各與蘇丹','https://www.neh.gov/humanities/2010/septemberoctober/curio/fast-track-sainthood');
module.exports={factions,people,places,map,sources};
