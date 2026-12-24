const YS=['History of Yuan','《元史》'],YSA=['Song Lian and others, 1370','宋濂等，1370 年'],SH=['The Secret History of the Mongols','《蒙古秘史》'],SHA=['Anonymous, mid 13th century','佚名，十三世紀中葉'],MP=['The Travels of Marco Polo','《馬可波羅遊記》'],MPA=['Marco Polo and Rustichello, c. 1300','馬可波羅、魯斯蒂謙，約 1300 年'];
A.meta={id:'yuan',title:['Mongol Empire and Yuan Atlas','蒙古帝國與元代地圖'],short:['Mongols and Yuan','元（蒙古帝國）'],sub:['From Genghis Khan to the flight from Dadu (1206–1368): how the steppe took half of Eurasia, and how Yuan lost China','從成吉思汗到元順帝北逃（1206–1368）：草原如何拿下半個歐亞，元朝又如何失去中國'],accent:'#2f5f7a'};
A.map={geo:'eurasia',bbox:[-9.5,61,13,145.5],gridStep:10,focusSpan:[12,18],views:{all:{n:['Whole empire','全帝國'],bbox:[-8,60,14,144]},east:{n:['East Asia','東亞'],bbox:[18,52,92,142]},west:{n:['Western campaigns','西征'],bbox:[28,58,14,82]},china:{n:['China','中國'],bbox:[21,42.5,99,123]}},
labels:[{ll:[42,51],n:['Caspian Sea','裏海'],k:'sea'},{ll:[43,34.5],n:['Black Sea','黑海'],k:'sea'},{ll:[15,64],n:['Arabian Sea','阿拉伯海'],k:'sea'},{ll:[17,115.5],n:['South China Sea','南海'],k:'sea'},{ll:[39.5,135],n:['Sea of Japan','日本海'],k:'sea'},{ll:[43.4,106],n:['Gobi','戈壁']},{ll:[30.25,116.6],n:['Yangtze','長江'],k:'river'}]};
A.traditions={hist:{n:['History','史實'],short:['History','史實'],c:'#2f6f8f',d:['Based mainly on English Wikipedia, with gaps filled from standard chronologies. What famous works say is shown separately on the event.','以英文維基百科為主，不足處以通行年表補上。名著的說法另外列在事件裡。']}};
A.phases=[{id:'rise',c:'#a3842c',n:['Genghis Khan','成吉思汗'],span:['1206–1227','1206–1227']},{id:'world',c:'#c0452f',n:['Conquest of the world','橫掃歐亞'],span:['1229–1260','1229–1260']},{id:'kublai',c:'#3d6fb0',n:['Kublai\'s Yuan','忽必烈與大元'],span:['1260–1294','1260–1294']},{id:'yuan',c:'#2e8b57',n:['Yuan at peace','元代中期'],span:['1301–1344','1301–1344']},{id:'fall',c:'#5b4f99',n:['The fall of Yuan','元末群雄'],span:['1351–1370','1351–1370']}];
A.groups={khw:['The Khwarazm war','花剌子模之戰'],west:['Batu\'s western campaign','拔都西征'],hulegu:['Hulegu\'s campaign','旭烈兀西征'],japan:['Invasions of Japan','征日本']};
F(`mongol #2f5f9a 蒙 | Mongol Empire | 大蒙古國
yuan #2f7f9a 元 | Borjigin clan (Yuan) | 孛兒只斤氏（元） | Yuan | 元
jochi #c9862b 金帳 | Batu's line (Golden Horde) | 拔都系（金帳汗國） | Golden Horde | 金帳汗國
ilkhan #7a4b8a 伊兒 | Hulegu's line (Ilkhanate) | 旭烈兀系（伊兒汗國） | Ilkhanate | 伊兒汗國
chagatai #6d8f3a 察 | Chagatai and Kaidu | 察合台與海都系 | Chagatai | 察合台汗國
jin #7a4b2a 金 | Wanyan clan (Jin) | 完顏氏（金） | Jin | 金
song #c0392b 宋 | Zhao clan (Song) | 趙氏（宋） | Song | 宋
xia #b8860b 夏 | Li clan (Xia) | 李氏（西夏） | Xia | 西夏
qara #8f8f7a 西遼 | Qara Khitai | 西遼
khw #4f8a5a 花 | Khwarazmian Empire | 花剌子模
rus #5c6f8a 羅斯 | Rus' principalities | 羅斯諸公國 | Rus' | 羅斯
europe #9a8f80 | Poland and Hungary | 波蘭與匈牙利
cuman #b08d57 欽察 | Cumans (Kipchaks) | 欽察人 | Cumans | 欽察
abbasid #3a3a3a 阿 | Abbasid Caliphate | 阿拔斯王朝 | Abbasids | 阿拔斯
seljuk #a0523a | Caucasus and Anatolia | 高加索與安那托利亞
mamluk #a8322a 埃及 | Ayyubids, then Mamluks of Egypt | 埃宥比王朝，後為埃及馬木路克 | Mamluks | 馬木路克
delhi #9aa83a | Delhi and northern India | 德里蘇丹國
dali #7fa070 大理 | Dali | 大理
tibet #9c6b8f | Tibet | 吐蕃
goryeo #a8452e 高麗 | Goryeo | 高麗
japan #b0506a 日 | Kamakura Japan | 鎌倉日本 | Japan | 日本
viet #b5732d 越 | Dai Viet | 大越
pagan #8a6a3a 蒲甘 | Pagan (Burma) | 蒲甘（緬甸） | Pagan | 蒲甘
java #3a9a8a 爪哇 | Singhasari and Majapahit | 新柯沙里、滿者伯夷 | Java | 爪哇
hongjin #d0432f 紅 | Red Turbans | 紅巾軍
chenyl #8a5a2b 漢 | Chen Youliang (Han) | 陳友諒（漢） | Chen Youliang | 陳友諒
zhangsc #5f9a8a 吳 | Zhang Shicheng (Wu) | 張士誠（吳） | Zhang Shicheng | 張士誠
mingyz #7a7a3a 夏 | Ming Yuzhen (Xia) | 明玉珍（夏） | Ming Yuzhen | 明玉珍
zhu #d1452b 明 | Zhu Yuanzhang (Ming) | 朱元璋（明） | Ming | 明`);
REG(`mongolia mongol 5.0 47.0,104.6 47.2,102.8 47.8,109.6 46.4,97.6 44.2,104.0 45.0,111.6 48.8,114.6 49.6,99.6 | Mongolia | 蒙古高原
manchuria jin 4.2 44.6,125.6 43.6,121.6 46.0,127.0 41.4,122.6 47.4,130.0 44.6,130.0 | Manchuria | 遼東與東北
uyghur qara 3.4 42.8,88.6 42.9,89.5 43.0,93.4 44.0,87.4 41.7,83.6 | Uyghurs (Gaochang) | 畏兀兒（高昌）
semirech qara 4.2 44.2,78.4 42.8,75.3 44.4,80.6 46.4,82.8 45.6,75.8 | Seven Rivers (Qara Khitai) | 七河（西遼）
kashgaria qara 3.2 38.8,78.4 39.5,76.0 37.1,79.9 40.9,80.2 | Kashgar and Khotan | 喀什噶爾、于闐
xiar xia 3.4 38.8,103.4 38.5,106.3 38.4,100.4 40.0,97.4 39.8,107.6 36.8,102.0 | Western Xia | 西夏
zhongdu jin 2.4 40.4,115.4 39.9,116.4 40.2,113.2 39.9,118.8 41.6,117.8 | Zhongdu (Dadu) | 中都（大都）
northchina jin 2.6 36.6,115.2 37.9,112.5 38.0,115.4 36.4,117.6 36.8,120.2 35.4,115.6 | North China Plain | 華北
henan jin 2.4 34.0,113.6 34.8,114.3 34.6,111.8 33.4,116.6 33.0,113.0 | Henan | 河南
shaanxi jin 2.6 34.8,108.0 34.3,109.0 36.4,109.0 34.6,105.6 | Shaanxi | 陝西
huai song 2.0 32.0,118.2 32.5,117.0 32.4,119.4 33.4,119.4 31.2,115.6 | Huai and Nanjing | 江淮（集慶）
huguang song 2.8 29.6,112.4 30.4,112.2 32.0,112.1 30.6,114.3 28.2,112.9 26.8,111.6 | Huguang | 湖廣
zhejiang song 2.2 30.2,120.0 30.3,120.2 31.4,120.6 29.0,120.4 | Zhejiang | 兩浙
jiangxi song 2.4 27.8,115.8 28.7,115.9 27.0,115.0 26.2,118.6 | Jiangxi and Fujian | 江西、福建
lingnan song 3.0 23.6,112.0 23.1,113.3 22.8,108.3 25.2,110.3 24.0,116.0 19.6,109.8 | Lingnan | 嶺南
sichuan song 2.8 30.4,104.8 30.7,104.1 29.6,106.5 32.0,106.4 28.8,104.4 | Sichuan | 四川
yunnan dali 3.0 25.2,101.6 25.6,100.2 25.0,102.7 26.6,104.6 23.6,101.0 | Yunnan (Dali) | 雲南（大理）
tibetr tibet 5.0 31.0,91.0 29.7,91.1 31.6,96.0 32.4,87.0 34.6,95.0 30.8,81.6 | Tibet | 吐蕃
korea goryeo 2.4 37.6,127.4 37.9,126.6 39.4,126.2 35.8,128.4 35.2,127.0 | Goryeo | 高麗
japanr japan 3.4 35.4,137.2 34.9,135.6 35.4,139.4 34.2,132.6 33.0,130.8 38.4,140.6 | Japan | 日本
vietr viet 2.4 20.6,105.6 21.0,105.8 19.0,105.4 22.2,104.6 | Dai Viet | 大越
burma pagan 3.4 21.6,95.4 21.2,94.9 23.4,96.2 18.8,95.6 | Pagan (Burma) | 蒲甘（緬甸）
javar java 2.6 -7.5,111.2 -7.5,112.5 -7.0,109.4 -8.0,113.8 -6.6,107.0 | Java | 爪哇
transox khw 3.4 40.6,66.4 39.7,64.4 39.7,67.0 42.6,68.3 40.4,71.6 | Transoxiana | 河中
khwarazm khw 3.2 42.0,60.4 42.3,59.2 41.4,60.6 39.4,58.4 | Khwarazm | 花剌子模本土
khorasan khw 4.0 35.8,61.0 36.2,58.8 37.7,62.2 34.4,62.2 33.6,65.0 36.8,66.9 | Khorasan and Afghanistan | 呼羅珊、阿富汗
persia khw 5.0 33.0,53.4 35.6,51.4 32.7,51.7 29.6,52.5 36.8,49.6 30.3,57.1 | Persia | 波斯
indus delhi 4.6 29.6,73.4 31.5,74.3 28.6,77.2 30.2,71.5 25.6,68.6 26.6,81.0 | Punjab and Delhi | 旁遮普與德里
iraq abbasid 2.8 33.0,44.6 33.3,44.4 31.4,46.6 34.6,42.6 | Iraq (Baghdad) | 伊拉克（巴格達）
caucasus seljuk 3.6 40.4,42.6 41.7,44.8 39.9,41.3 38.1,46.3 39.0,35.5 40.4,49.0 | Caucasus and eastern Anatolia | 高加索與東安那托利亞
syria mamluk 3.0 34.8,37.4 36.2,37.2 33.5,36.3 32.0,35.6 | Syria | 敘利亞
egypt mamluk 3.4 30.0,31.0 30.0,31.2 28.0,30.8 | Egypt | 埃及
kipchak cuman 6.4 49.4,53.0 48.4,46.0 50.4,60.0 48.4,68.0 51.6,72.0 46.6,41.6 52.6,51.4 47.4,33.6 | Kipchak steppe | 欽察草原
russia rus 4.2 55.8,38.2 56.1,40.4 54.6,39.7 58.0,33.0 57.6,43.6 | Northern Rus' | 羅斯北部
kievr rus 3.6 50.4,29.6 50.4,30.5 51.5,31.3 49.8,24.0 | Kiev and Galicia | 基輔與加利奇
poland europe 3.0 51.4,18.8 50.1,19.9 51.2,17.0 52.4,20.0 | Poland | 波蘭
hungary europe 3.0 47.0,20.0 47.5,19.1 46.6,22.6 45.6,17.0 | Hungary | 匈牙利`);
SITE(`onon 48.6,110.6 city ~ | Upper Onon River | 斡難河源 | Khentii, Mongolia | 今蒙古肯特省
karakorum 47.20,102.83 city | Karakorum | 哈拉和林 | Kharkhorin, Mongolia | 今蒙古哈爾和林
zhongduc 39.90,116.40 city | Zhongdu / Dadu | 中都／大都 | Beijing | 今北京
yehuling 40.9,114.75 battle ~ | Yehuling | 野狐嶺 | Near Zhangjiakou, Hebei | 今河北張家口一帶
balasagun 42.75,75.25 city | Balasagun | 八剌沙袞 | Tokmok, Kyrgyzstan | 今吉爾吉斯托克馬克
otrar 42.85,68.30 battle | Otrar | 訛答剌 | Southern Kazakhstan | 今哈薩克南部
bukhara 39.77,64.42 city | Bukhara | 不花剌（布哈拉）
samarkand 39.65,66.98 city | Samarkand | 撒馬爾罕
urgench 42.32,59.15 battle | Gurganj | 玉龍傑赤 | Konye-Urgench, Turkmenistan | 今土庫曼舊烏爾根奇
nishapur 36.21,58.80 city | Nishapur | 你沙不兒
indusr 33.1,71.95 battle ~ | Indus River | 申河（印度河） | Near Kalabagh, Pakistan | 今巴基斯坦卡拉巴格一帶
kalka 47.25,37.50 battle ~ | Kalka River | 迦勒迦河 | Donetsk region, Ukraine | 今烏克蘭頓內次克一帶
xingqing 38.47,106.27 city | Zhongxing (Xingqing) | 中興府（興慶府） | Yinchuan | 今銀川
caizhou 33.0,114.35 battle | Caizhou | 蔡州
kaifeng 34.80,114.31 city | Kaifeng | 開封
ryazan 54.40,40.43 battle | Ryazan | 梁贊
vladimir 56.13,40.41 battle | Vladimir | 弗拉基米爾
kiev 50.45,30.52 battle | Kiev | 基輔
legnica 51.15,16.22 battle | Legnica | 列格尼卡
mohi 47.98,20.91 battle | Mohi | 蒂薩河畔莫希
sarai 47.2,47.3 city ~ | Sarai | 薩萊 | Lower Volga | 今窩瓦河下游
dali 25.69,100.16 city | Dali | 大理
alamut 36.44,50.59 battle | Alamut | 阿剌模忒 | Northern Iran | 今伊朗北部
baghdad 33.34,44.40 battle | Baghdad | 報達（巴格達）
aleppo 36.20,37.16 city | Aleppo | 阿勒坡
ainjalut 32.55,35.36 battle | Ain Jalut | 阿音札魯特 | Jezreel Valley | 今以色列耶斯列谷
diaoyu 30.00,106.31 battle | Diaoyu Fortress | 釣魚城
shangdu 42.36,116.18 city | Shangdu (Xanadu) | 上都 | Zhenglan Banner, Inner Mongolia | 今內蒙古正藍旗
ganzhou 38.93,100.45 battle ~ | Near Ganzhou | 甘州一帶
hakata 33.60,130.40 battle | Hakata Bay | 博多灣
takashima 33.43,129.76 battle | Takashima | 鷹島 | Imari Bay, Nagasaki | 今長崎伊萬里灣
happo 35.15,128.70 city | Happo | 合浦 | Changwon, South Korea | 今韓國昌原
xiangyang 32.02,112.14 battle | Xiangyang | 襄陽
linan 30.25,120.17 city | Lin'an (Hangzhou) | 臨安（杭州）
yashan 22.18,113.08 battle | Yashan | 崖山
pagan 21.17,94.86 city | Pagan | 蒲甘
ngasaung 24.3,97.4 battle ~ | Ngasaunggyan | 牙嵩延 | Near Yingjiang, Yunnan | 今雲南盈江一帶
thanglong 21.03,105.85 city | Thang Long | 昇龍 | Hanoi | 今河內
bachdang 20.94,106.63 battle | Bach Dang River | 白藤江
quanzhou 24.90,118.60 city | Quanzhou | 泉州
majapahit -7.56,112.38 city | Majapahit | 滿者伯夷 | Trowulan, East Java | 今東爪哇
hangzhou 30.25,120.17 city | Hangzhou | 杭州
tongguan 34.60,110.24 city | Tong Pass | 潼關
huangling 34.85,115.3 city ~ | Huangling Ridge | 黃陵岡 | Near Lankao, Henan | 今河南蘭考一帶
yingzhou 32.90,115.81 battle | Yingzhou | 潁州 | Fuyang, Anhui | 今安徽阜陽
gaoyou 32.78,119.44 battle | Gaoyou | 高郵
nanjing 32.05,118.78 city | Jiqing (Nanjing) | 集慶（南京）
poyang 29.2,116.2 battle | Lake Poyang | 鄱陽湖
suzhou 31.30,120.60 city | Pingjiang (Suzhou) | 平江（蘇州）
yingchang 43.4,117.6 city ~ | Yingchang | 應昌 | Hexigten Banner, Inner Mongolia | 今內蒙古克什克騰旗`);
WHO(`genghis mongol c.1162–1227 | Genghis Khan | 成吉思汗 | United the steppe and founded the empire | 統一草原、建立帝國
jebe mongol ?–1223 | Jebe | 哲別 | General called "the Arrow" | 人稱「箭」的名將
subutai mongol c.1175–1248 | Subutai | 速不台 | Planned campaigns from China to Hungary | 從中國打到匈牙利的戰略家
kuchlug qara ?–1218 | Kuchlug | 屈出律 | Naiman prince who seized Qara Khitai | 奪取西遼的乃蠻王子
muhammad khw ?–1220 | Muhammad II of Khwarazm | 摩訶末 | Shah who provoked the Mongols | 招來蒙古西征的花剌子模沙
jalal khw 1199–1231 | Jalal al-Din | 札蘭丁 | Fought on after his father fled | 父親逃亡後繼續抗戰
ogedei mongol 1186–1241 | Ögedei | 窩闊台 | Second Great Khan | 第二任大汗
yelu mongol 1190–1244 | Yelü Chucai | 耶律楚材 | Khitan adviser who set up taxes and offices | 建立稅制與官制的契丹謀臣
batu jochi c.1205–1255 | Batu | 拔都 | Conqueror of Rus', founder of the Golden Horde | 征服羅斯、建立金帳汗國
henry europe c.1196–1241 | Henry II the Pious | 亨利二世（虔誠者） | Duke of Silesia, killed at Legnica | 戰死列格尼卡的西里西亞公爵
mongke mongol 1209–1259 | Möngke | 蒙哥 | Fourth Great Khan | 第四任大汗
hulegu ilkhan 1217–1265 | Hulegu | 旭烈兀 | Took Baghdad, founded the Ilkhanate | 攻陷巴格達、建立伊兒汗國
mustasim abbasid 1213–1258 | Al-Musta'sim | 穆斯台綏木 | Last caliph of Baghdad | 巴格達末代哈里發
kitbuqa ilkhan ?–1260 | Kitbuqa | 怯的不花 | Mongol general killed at Ain Jalut | 戰死阿音札魯特的蒙古將領
baybars mamluk c.1223–1277 | Baybars | 拜巴爾 | Mamluk commander, later sultan | 馬木路克將領，後為蘇丹
kublai yuan 1215–1294 | Kublai Khan | 忽必烈 | Founder of Yuan | 元朝開國皇帝
ariq mongol c.1219–1266 | Ariq Böke | 阿里不哥 | Kublai's brother and rival | 與忽必烈爭位的弟弟
marcopolo yuan 1254–1324 | Marco Polo | 馬可波羅 | Venetian who served Kublai | 自稱在元朝任職的威尼斯人
tokimune japan 1251–1284 | Hojo Tokimune | 北條時宗 | Regent of Japan during the invasions | 抗元時的日本執權
bayan yuan 1236–1295 | Bayan | 伯顏 | Took Lin'an | 攻下臨安的統帥
tranhungdao viet 1228–1300 | Tran Hung Dao | 陳興道（陳國峻） | Beat the Yuan twice in Vietnam | 兩度擊敗元軍的越南名將
kaidu chagatai c.1235–1301 | Kaidu | 海都 | Fought Kublai for thirty years | 與忽必烈對抗三十年
wijaya java ?–1309 | Raden Wijaya | 克塔拉亞薩（韋查耶） | Founder of Majapahit, who tricked the Yuan army | 利用元軍建立滿者伯夷
guanhanqing yuan c.1241–1320 | Guan Hanqing | 關漢卿 | Greatest Yuan playwright | 元雜劇大家
toghon yuan 1320–1370 | Toghon Temür | 妥懽帖睦爾（元順帝） | Last Yuan emperor in China | 元朝在中國的末代皇帝
toqto yuan 1314–1356 | Toqto'a | 脫脫 | Last capable chancellor | 元末最後的能臣
zhuyz zhu 1328–1398 | Zhu Yuanzhang | 朱元璋 | Beggar monk who founded Ming | 由遊方僧成為明朝開國皇帝
chenyouliang chenyl 1320–1363 | Chen Youliang | 陳友諒 | Zhu's strongest rival | 朱元璋最強的對手
zhangshicheng zhangsc 1321–1367 | Zhang Shicheng | 張士誠 | Salt smuggler who ruled Suzhou | 據蘇州稱王的鹽販
xuda zhu 1332–1385 | Xu Da | 徐達 | Led the northern expedition | 北伐主帥`);
SRC(`gk Genghis Khan | 成吉思汗
sh The Secret History of the Mongols | 蒙古秘史
mj Mongol conquest of the Jin dynasty | 蒙古滅金
qk Mongol conquest of the Qara Khitai | 蒙古滅西遼
kh Mongol invasion of the Khwarazmian Empire | 蒙古征花剌子模
ka Battle of the Kalka River | 迦勒迦河之戰
mx Mongol conquest of Western Xia | 蒙古滅西夏
og Ögedei Khan | 窩闊台
kk Karakorum | 哈拉和林
yl Yelü Chucai | 耶律楚材
eu Mongol invasion of Europe | 蒙古入侵歐洲
kv Siege of Kiev (1240) | 基輔圍城戰
lg Battle of Legnica | 列格尼卡戰役
mo Battle of Mohi | 莫希之戰
dl Dali Kingdom | 大理國
bg Siege of Baghdad (1258) | 巴格達圍城戰
aj Battle of Ain Jalut | 阿音札魯特戰役
dy Siege of Diaoyu Castle | 釣魚城之戰
to Toluid Civil War | 蒙古帝國內戰
yd Yuan dynasty | 元朝
db Khanbaliq | 元大都
kb Kubla Khan | 忽必烈汗（柯立芝詩）
jp Mongol invasions of Japan | 元寇
mp Marco Polo | 馬可波羅
xy Battle of Xiangyang | 襄陽之戰
ms Mongol conquest of the Song dynasty | 蒙古滅南宋
bm First Mongol invasion of Burma | 元緬戰爭
vn Mongol invasions of Vietnam | 蒙越戰爭
bd Battle of Bach Dang (1288) | 白藤江之戰
jv Mongol invasion of Java | 元征爪哇
kd Kaidu | 海都
de The Injustice to Dou E | 竇娥冤
rt Red Turban Rebellions | 紅巾之亂
po Battle of Lake Poyang | 鄱陽湖之戰
tt Toghon Temür | 元順帝
hw Hongwu Emperor | 明太祖
x1 Qocho | 高昌回鶻
x2 Sakya Pandita | 薩迦班智達
x3 Chormaqan | 綽兒馬罕
x4 Hulegu Khan | 旭烈兀
x5 Khwarazm | 花剌子模
x6 Goryeo under Mongol rule | 高麗臣屬元朝時期
x7 Zhang Shicheng | 張士誠
x8 Chen Youliang | 陳友諒
x9 Ming Yuzhen | 明玉珍
x10 https://zh.wikisource.org/wiki/%E6%98%8E%E5%8F%B2/%E5%8D%B7125 | History of Ming, ch. 125 (Chinese text) | 《明史》卷125 徐達常遇春列傳
x11 https://zh.wikisource.org/wiki/%E6%98%8E%E5%8F%B2/%E5%8D%B7129 | History of Ming, ch. 129 (Chinese text) | 《明史》卷129 廖永忠列傳
x12 Tang He | 湯和`);
E('kurultai1206','rise',1206,'onon','mongol','genghis jebe','gk sh',['Temüjin becomes Genghis Khan','鐵木真稱成吉思汗'],['After twenty years of feuds Temüjin has beaten or absorbed every rival on the steppe. An assembly on the Onon River gives him the title Genghis Khan. He breaks up the tribes into units of a thousand under loyal men.','歷經二十年爭戰，鐵木真擊敗或吸收了草原上所有對手。斡難河畔的大會尊他為成吉思汗。他打散舊部落，改編為千戶，由親信統領。'],
{works:[W(SH,SHA,['The Mongols\' own epic begins with a blue-grey wolf and a fallow doe, and tells how the boy whose father was poisoned was left to starve. Jebe enters the story by admitting that he had shot the khan\'s horse.','蒙古人自己的史詩從蒼狼與白鹿說起，寫父親被毒死後孤兒寡母遭族人拋棄。名將哲別的登場，是當面承認自己射傷了大汗的馬。'],null,null,'https://en.wikipedia.org/wiki/The_Secret_History_of_the_Mongols'),W(['The Legend of the Condor Heroes','《射鵰英雄傳》'],['Jin Yong, 1957–1959','金庸，1957–1959 年'],['Jin Yong lets his hero Guo Jing grow up beside the Mongols and learn archery from Jebe.','金庸讓主角郭靖在蒙古長大，向哲別學射箭。'],null,null,'https://en.wikipedia.org/wiki/The_Legend_of_the_Condor_Heroes')]});
E('jin1211','rise',[1211,1215],'yehuling','mongol jin','genghis','mj gk x1',['War on Jin; Zhongdu falls','攻金，中都陷落'],['The Mongols destroy the main Jin army at Yehuling in 1211 and raid across north China. Zhongdu, now Beijing, falls in June 1215. Most of the army then leaves for the west, and Jin is left to hold on in Henan. The Uyghurs of Gaochang had already joined Genghis of their own accord in 1209.','1211 年蒙古軍在野狐嶺殲滅金軍主力，隨後縱橫華北。1215 年 6 月攻下中都（今北京）。大軍接著西去，金國退守河南。高昌的畏兀兒則早在 1209 年就主動歸附成吉思汗。'],{r:[R('mongol','genghis','onon 44.5,113.5 yehuling zhongduc')],set:'mongol:zhongdu,manchuria,uyghur',unc:['The Uyghurs submitted peacefully in 1209–1211 and are changed here together.','畏兀兒在 1209–1211 年間和平歸附，這裡一起變更。']});
E('qara1218','rise',1218,'balasagun','mongol qara','jebe kuchlug','qk',['Jebe takes Qara Khitai','哲別滅西遼'],['Kuchlug, an old enemy, has usurped the throne of Qara Khitai and persecutes Muslims. Jebe announces freedom of worship, and the towns rise for him. The empire falls with little fighting.','宿敵屈出律篡奪西遼王位並迫害穆斯林。哲別宣布信仰自由，各城紛紛響應，幾乎不費力就拿下西遼。'],{r:[R('mongol','jebe','47.2,97 44.4,82 balasagun kashgaria')],set:'mongol:semirech,kashgaria'});
E('otrar1219','rise',{y:1219,y2:1220},'otrar','mongol khw','genghis muhammad','kh',['Otrar, Bukhara, Samarkand','花剌子模之戰：訛答剌與撒馬爾罕'],['The governor of Otrar has a Mongol trade caravan killed, and the shah kills an envoy. Genghis answers with a full invasion. One column crosses the Kyzylkum desert and appears behind the enemy at Bukhara. Samarkand falls within days.','訛答剌守將殺害蒙古商隊，國王又殺使者。成吉思汗全面進攻，其中一路穿越沙漠，突然出現在敵後的布哈拉。撒馬爾罕幾天內就陷落。'],
{grp:'khw',r:[R('mongol','genghis','46,84 otrar 41.2,65.6 bukhara samarkand'),R('khw','muhammad','samarkand nishapur 36.9,53.6')],set:'mongol:transox',works:[W(['History of the World Conqueror','《世界征服者史》'],['Ata-Malik Juvayni, c. 1260','志費尼，約 1260 年'],['Juvayni, a Persian who served the Mongols, has Genghis tell the rich men of Bukhara that he is the punishment of God, sent for their great sins. He was born after the war, and the speech may be shaped for effect.','在蒙古任職的波斯人志費尼寫道，成吉思汗對布哈拉的富人說，自己是上帝降下的懲罰，因為他們犯了大罪。志費尼在戰後才出生，這段話可能經過文學加工。'],null,null,'https://en.wikipedia.org/wiki/Siege_of_Bukhara')]});
E('indus1221','rise',{y:1221},'indusr','mongol khw','genghis jalal','kh',['Khorasan destroyed; the Indus','呼羅珊浩劫與申河之戰'],['Gurganj, Merv, Nishapur and Herat are destroyed one after another. Jalal al-Din beats a Mongol force at Parwan but is trapped against the Indus. He rides his horse off the bank and escapes to India.','玉龍傑赤、木鹿、你沙不兒、也里相繼被毀。札蘭丁一度在八魯灣擊敗蒙古軍，最後被逼到申河邊，躍馬入水逃往印度。'],
{grp:'khw',r:[R('mongol','genghis','samarkand 36.7,66.9 34.8,67.8 indusr'),R('mongol',['Tolui','拖雷'],'bukhara 37.66,62.19 nishapur'),R('mongol',['Jochi, Chagatai, Ögedei','朮赤、察合台、窩闊台'],'otrar urgench')],set:'mongol:khwarazm,khorasan',unc:['Chroniclers give death tolls in the millions for single cities. These are impossible, but the destruction was real.','史書為單一城市記下上百萬死者，數字並不可能，但破壞確實極為慘重。']});
E('kalka1223','rise',{y:1223,m:5,d:31},'kalka','mongol rus cuman','jebe subutai','ka',['Battle of the Kalka River','迦勒迦河之戰'],['Jebe and Subutai have ridden right round the Caspian Sea with some 20,000 men. Rus\' princes and Cumans chase them for days, string themselves out, and are destroyed. The Mongols then turn for home.','哲別與速不台率約兩萬騎兵繞行裏海一圈。羅斯諸公與欽察人追擊多日、陣形拉長，結果被全殲。蒙古軍隨後東返。'],
{r:[R('mongol','subutai','nishapur 35.6,51.4 41.7,44.8 45.4,41.4 kalka 50.5,47.5 48.5,60')],works:[W(['Novgorod First Chronicle','《諾夫哥羅德第一編年史》'],['13th century','十三世紀'],['The Rus\' chronicler says that for their sins an unknown people came, and no one knew who they were, where they came from or what their language was.','羅斯的編年史家寫道，因為世人的罪孽，來了一支陌生的民族，沒有人知道他們是誰、從哪裡來、說什麼語言。'],null,null,'https://en.wikipedia.org/wiki/Novgorod_First_Chronicle')]});
E('xia1227','rise',[1226,1227],'xingqing','mongol xia','genghis','mx gk',['Xia destroyed; Genghis Khan dies','滅西夏，成吉思汗去世'],['Xia had refused to send troops west. Genghis Khan destroys it, but dies in August 1227 before the capital gives in. The place of his grave has never been found.','西夏曾拒絕派兵助戰。成吉思汗率軍滅之，但在都城投降前，他已於 1227 年 8 月去世。他的墓至今沒有找到。'],{r:[R('mongol','genghis','karakorum 41.8,101.1 38.9,100.5 xingqing')],set:'mongol:xiar',works:[W(SH,SHA,['The Secret History says that he had fallen from his horse while hunting and refused to turn back.','《蒙古秘史》說他出征途中圍獵墜馬受傷，仍不肯退兵。'],null,null,'https://en.wikipedia.org/wiki/The_Secret_History_of_the_Mongols')],unc:['Causes given for his death range from the fall to fever to an arrow wound.','死因說法不一，有墜馬、熱病、箭傷等。']});
E('jin1234','world',[1230,1234],'caizhou','mongol jin song','ogedei','mj og',['Ögedei destroys Jin','窩闊台滅金'],['Ögedei and his brother Tolui close in on Kaifeng from two sides. The last Jin emperor hangs himself at Caizhou in February 1234 as Mongol and Song troops break in.','窩闊台與弟弟拖雷分路夾擊開封。1234 年 2 月，蒙宋聯軍攻破蔡州，金哀宗自縊。'],{r:[R('mongol','ogedei','zhongduc 37.9,112.5 kaifeng caizhou'),R('mongol',['Tolui','拖雷'],'34.4,107.2 32.8,109.4 kaifeng')],set:'mongol:northchina,henan,shaanxi'});
E('karakorum1235','world',1235,'karakorum','mongol','ogedei yelu','kk og yl',['Karakorum and a government','營建哈拉和林'],['Ögedei builds a walled capital and a network of post stations. His Khitan adviser Yelü Chucai shows him that taxing Chinese farmers pays better than turning their fields into pasture.','窩闊台築起有城牆的都城，建立驛站網。契丹謀臣耶律楚材讓他明白，向漢地農民收稅，比把農田變成牧場划算得多。'],
{works:[W(YS,YSA,['The History of Yuan gives Yelü Chucai this argument for bringing in scholars as officials.','《元史》記下耶律楚材勸窩闊台任用讀書人的理由。'],'制器者必用良工，守成者必用儒臣。','To make tools you must use good craftsmen; to keep what has been won you must use scholars.',ws('元史/卷146')),W(['Journey of William of Rubruck','《魯布魯克東行紀》'],['William of Rubruck, 1255','魯布魯克，1255 年'],['The Flemish friar who visited in 1254 found the city smaller than the abbey town of Saint-Denis, but with twelve temples, two mosques, a church and a silver tree that poured four drinks.','1254 年到訪的方濟會修士嫌它比聖德尼還小，卻也記下十二座寺廟、兩座清真寺、一座教堂，以及一棵會流出四種飲料的銀樹。'],null,null,'https://en.wikipedia.org/wiki/Karakorum')]});
E('rus1237','world',[1236,1240],'kiev','mongol jochi rus cuman','batu subutai mongke','kv eu',['The conquest of Rus\'','征服羅斯'],['Batu and Subutai cross the Volga and attack in winter, using frozen rivers as roads. Ryazan and Vladimir burn in 1237–1238. Kiev is stormed on 6 December 1240.','拔都與速不台渡過窩瓦河，趁冬天以結冰的河道為路進軍。1237–1238 年焚毀梁贊與弗拉基米爾，1240 年 12 月 6 日攻陷基輔。'],
{grp:'west',r:[R('jochi','batu','50,60 53,49 ryazan vladimir'),R('jochi','batu','48.4,44 51.5,31.3 kiev')],set:'jochi:kipchak,russia,kievr',works:[W(['Tale of the Destruction of Ryazan','《拔都滅梁贊記》'],['Anonymous Rus\' tale','佚名，羅斯戰爭故事'],['Its hero Evpaty Kolovrat attacks the whole Mongol army with 1,700 men. When he falls, Batu honours the body. He is probably a legend.','故事主角葉夫帕季・科洛夫拉特以一千七百人衝擊整支蒙古大軍，戰死後連拔都也敬重他。他很可能是傳說人物。'],null,null,'https://en.wikipedia.org/wiki/Evpaty_Kolovrat')]});
E('legnica1241','world',{y:1241,m:4,d:9},'legnica','mongol jochi europe','henry batu','lg eu',['Battle of Legnica','列格尼卡戰役'],['A Mongol wing under Baidar sweeps through Poland to keep help away from Hungary. Duke Henry II of Silesia is killed. The Mongols turn south at once.','蒙古偏師由拜答兒率領橫掃波蘭，牽制各國不讓他們支援匈牙利。西里西亞公爵亨利二世陣亡，蒙古軍隨即南下。'],
{grp:'west',r:[R('jochi',['Baidar','拜答兒'],'kiev 50.1,19.9 legnica 49.0,17.6')],unc:['Older accounts put Teutonic Knights and huge armies here. Recent studies give each side only a few thousand men.','舊說有條頓騎士團與大軍參戰；近年研究認為雙方各只有數千人。']});
E('mohi1241','world',{y:1241,m:4,d:11},'mohi','mongol jochi europe','batu subutai','mo eu',['Battle of Mohi','莫希之戰'],['Two days later Batu and Subutai trap the Hungarian army in its own camp by the Sajó River. Hungary is laid waste for a year. In 1242 the Mongols withdraw to the Volga, where Batu founds the Golden Horde.','兩天後，拔都與速不台在紹約河畔把匈牙利軍困在自己的營地裡。匈牙利被蹂躪一年。1242 年蒙古軍退回窩瓦河，拔都建立金帳汗國。'],
{grp:'west',r:[R('jochi','batu','kiev 48.8,23.2 mohi 47.5,19.05'),R('jochi',['Return to the Volga','東返'],'mohi 44.4,26.1 46.8,33.5 sarai')],works:[W(['Carmen Miserabile','《悲歌》'],['Roger of Torre Maggiore, c. 1243','羅傑里烏斯，約 1243 年'],['A canon who was captured and hid in the forests describes empty villages where he found nothing to eat for days.','一名被俘後躲進森林的教士，寫下走過一座座空村、連日找不到食物的經歷。'],null,null,'https://en.wikipedia.org/wiki/Rogerius_of_Apulia')],unc:['Why they left is debated: the death of Ögedei, poor pasture and bad weather, or strong castles.','撤軍原因仍有爭論：窩闊台去世、草場不足與氣候惡劣，或城堡難攻。']});
E('dali1253','world',[1253,1254],'dali','mongol dali','kublai','dl x2',['Kublai takes Dali','忽必烈滅大理'],['Prince Kublai marches down the edge of Tibet and takes Dali. He leaves its royal house in place as governors. Tibet had submitted in 1247 through the lama Sakya Pandita.','忽必烈沿青藏高原東緣南下，攻取大理，並留用段氏王族治理當地。吐蕃則已在 1247 年由薩迦班智達出面歸附。'],{r:[R('mongol','kublai','shaanxi 33.6,103 28,100.2 dali')],set:'mongol:yunnan,tibetr',unc:['Tibet submitted through its lamas after 1247. Real Mongol administration came in the 1260s.','吐蕃在 1247 年後透過喇嘛歸附，真正設官治理要到 1260 年代。']});
E('alamut1256','world',1256,'alamut','ilkhan mongol','hulegu mongke','bg x3 x4',['Hulegu destroys the Assassins','旭烈兀滅木剌夷'],['Möngke sends his brother Hulegu west with a great army and Chinese siege engineers. The Nizari Ismailis, known in Europe as the Assassins, surrender their mountain castles. Persia and the Caucasus, overrun by Mongol armies since the 1230s, now come under his rule.','蒙哥派弟弟旭烈兀率大軍與漢人砲手西征。歐洲人稱為「刺客」的木剌夷教派，交出一座座山中城堡。波斯與高加索自 1230 年代起已被蒙古軍征服，此時都歸他統轄。'],
{grp:'hulegu',r:[R('ilkhan','hulegu','karakorum 44.4,80.6 samarkand 36.2,58.8 alamut')],set:'ilkhan:persia,khorasan,caucasus',works:[W(MP,MPA,['Marco Polo spread the tale of the Old Man of the Mountain, who drugged young men and showed them a false paradise. Historians find no support for it in Ismaili sources.','馬可波羅把「山中老人」的故事傳遍歐洲：以藥迷昏青年，讓他們見識假天堂。史家在該教派文獻中找不到任何根據。'],null,null,'https://en.wikipedia.org/wiki/Order_of_Assassins')]});
E('baghdad1258','world',{y:1258,m:2,d:10},'baghdad','ilkhan abbasid','hulegu mustasim','bg',['The fall of Baghdad','巴格達陷落'],['The caliph refuses to submit. After a siege of thirteen days the city opens its gates and is sacked for a week. The Abbasid caliphate, five centuries old, ends.','哈里發拒絕臣服。圍城十三天後開城，隨後遭洗劫約一週。延續五百年的阿拔斯王朝滅亡。'],
{grp:'hulegu',r:[R('ilkhan','hulegu','alamut 34.8,48.5 baghdad')],set:'ilkhan:iraq',works:[W(MP,MPA,['Marco Polo says Hulegu locked the caliph in a tower with his gold and told him to eat it. Most historians accept instead that he was rolled in a carpet and trampled, so that royal blood would not touch the ground.','馬可波羅說旭烈兀把哈里發和黃金一起關在塔裡，叫他吃金子充飢。多數史家採信的說法是，他被裹在毯中以馬踏死，因為蒙古人忌諱讓王族之血落地。'],null,null,'https://en.wikipedia.org/wiki/Al-Musta%27sim')],unc:['Death tolls from 90,000 to over a million are quoted. The story that the Tigris ran black with ink comes from later writers.','死亡人數從九萬到上百萬都有人說。底格里斯河被墨水染黑的故事，出自較晚的作者。']});
E('mongke1259','world',{y:1259,m:8},'diaoyu','mongol song','mongke kublai','dy to ms',['Möngke dies in Sichuan','蒙哥死於釣魚城'],['The last khan ruling the whole empire dies below a hill fort in Sichuan. Within months two of his brothers each claim the throne, and the empire never acts as one again. By then the Mongols hold most of Sichuan outside a line of hill forts.','最後一位統領全帝國的大汗死在四川一座山城下。幾個月內兩個弟弟各自稱汗，帝國從此不再一致行動。此時除了一連串山城之外，四川大半已在蒙古軍手中。'],{r:[R('mongol','mongke','karakorum shaanxi sichuan diaoyu')],set:'mongol:sichuan',unc:['Eastern Sichuan held out until 1278–1279.','川東一直抵抗到 1278–1279 年。']});
E('ainjalut1260','world',{y:1260,m:9,d:3},'ainjalut','mamluk ilkhan','kitbuqa baybars','aj',['Ain Jalut','阿音札魯特戰役'],['Hulegu takes Aleppo and Damascus, then pulls most of his army back. The Mamluks of Egypt lure the rest into a trap in Galilee and kill its commander, Kitbuqa. Mongol rule never reaches Africa.','旭烈兀攻下阿勒坡與大馬士革後，把主力撤回東方。埃及馬木路克在加利利設伏，殺死留守的怯的不花。蒙古勢力始終沒有進入非洲。'],
{grp:'hulegu',r:[R('ilkhan','kitbuqa','baghdad 36.3,43.1 aleppo 33.5,36.3 ainjalut'),R('mamluk','baybars','30.05,31.25 31.5,34.45 ainjalut')],works:[W(['Compendium of Chronicles (Jami\' al-tawarikh)','《史集》'],['Rashid al-Din, c. 1310','拉施特，約 1310 年'],['Writing for the Mongol rulers of Persia, he gives Kitbuqa a defiant speech before his execution: the khan will not miss one army.','為伊兒汗國修史的拉施特，讓怯的不花在受刑前留下一段不屈的話：大汗不會在乎損失這一支軍隊。'],null,null,'https://en.wikipedia.org/wiki/Kitbuqa')]});
E('civil1260','kublai',[1260,1264],'karakorum','yuan mongol','kublai ariq','to x5',['Kublai against Ariq Böke','忽必烈與阿里不哥爭位'],['Kublai is proclaimed khan at Shangdu and his youngest brother at Karakorum. Kublai cuts off grain from China and wins by 1264. The Golden Horde, the Ilkhanate and the Chagatai lands go their own ways. The Khwarazm region belongs to the Golden Horde.','忽必烈在上都稱汗，幼弟阿里不哥在和林稱汗。忽必烈切斷漢地糧食供應，1264 年獲勝。金帳、伊兒、察合台諸汗國從此各行其是。花剌子模本土則歸金帳汗國。'],{r:[R('yuan','kublai','shangdu 44.5,109 karakorum'),R('mongol',['Ariq Böke\'s western army','阿里不哥西路軍'],'karakorum ganzhou')],set:'yuan:mongolia,manchuria,zhongdu,northchina,henan,shaanxi,xiar,yunnan,tibetr,sichuan,uyghur chagatai:semirech,kashgaria,transox jochi:khwarazm'});
E('yuan1271','kublai',[1267,1274],'zhongduc','yuan','kublai','yd db kb',['Dadu and the name "Great Yuan"','營建大都，建國號大元'],['Kublai builds a new capital, Dadu, on the site of Beijing, and spends summers at Shangdu. In 1271 he takes the dynastic name Yuan from the Book of Changes.','忽必烈在今北京興建新都「大都」，夏天則住上都。1271 年取《易經》「乾元」之義，定國號為「大元」。'],
{r:[R('yuan',['The yearly move between capitals','兩都巡幸'],'zhongduc shangdu')],works:[W(['Kubla Khan','〈忽必烈汗〉'],['Samuel Taylor Coleridge, written 1797, published 1816','柯立芝，1797 年作，1816 年出版'],['Coleridge said the poem came to him in an opium dream after reading about Shangdu, and was cut off by a visitor. "Xanadu" became a word for a dream palace.','柯立芝說，他讀了關於上都的記載後在鴉片夢境中得到此詩，醒來抄寫時被訪客打斷。「Xanadu」從此成為夢幻宮殿的代名詞。'],null,null,'https://en.wikipedia.org/wiki/Kubla_Khan')]});
E('japan1274','kublai',{y:1274,m:11},'hakata','yuan goryeo japan','kublai tokimune','jp x6',['First invasion of Japan','文永之役（第一次征日）'],['Japan ignores Kublai\'s letters. About 30,000 Yuan and Goryeo troops take Tsushima and Iki and land in Hakata Bay. They fight with massed arrows and exploding bombs, then withdraw after a day. Goryeo had made peace with the Mongols in 1259 and now has to supply ships and men.','日本不理會忽必烈的國書。約三萬元、高麗聯軍攻占對馬、壹岐，在博多灣登陸，以密集箭雨與爆裂彈作戰，一天後撤退。高麗在 1259 年向蒙古求和臣服，此時必須出船出兵。'],
{grp:'japan',r:[R('yuan',['Yuan and Goryeo fleet','元、高麗聯軍'],'happo 34.4,129.3 33.8,129.7 hakata')],set:'yuan:korea',works:[W(['Illustrated Account of the Mongol Invasion','《蒙古襲來繪詞》'],['Commissioned by Takezaki Suenaga, c. 1293','竹崎季長委製，約 1293 年'],['A samurai had these scrolls painted to prove what he had done. They show him bleeding as a bomb bursts overhead.','一名武士請人畫下自己的戰功。畫中炸彈在空中爆裂，他的戰馬鮮血直流。'],null,null,'https://en.wikipedia.org/wiki/M%C5%8Dko_Sh%C5%ABrai_Ekotoba')],unc:['The storm said to have ended this first attack is doubted. The fleet may simply have run short of arrows and gone home.','第一次入侵是否真有颱風，現在頗受懷疑；元軍可能只是箭矢用盡而撤退。']});
E('marcopolo','kublai',[1271,1275],'shangdu','yuan','marcopolo kublai','mp',['Marco Polo reaches Kublai\'s court','馬可波羅到達元廷'],['The young Venetian travels overland with his father and uncle for more than three years. He spends some seventeen years in Yuan lands, returns by sea in 1295, and tells his story in a Genoese prison.','年輕的威尼斯人與父親、叔叔走陸路三年多才到達。他在元朝待了約十七年，1295 年經海路返鄉，後來在熱那亞獄中口述見聞。'],
{r:[R('yuan','marcopolo','36.6,36.2 38.1,46.3 27.2,56.3 36.7,66.9 39.5,76 40.1,94.7 38.9,100.5 shangdu')],works:[W(MP,MPA,['He is amazed by paper money, burning black stones, the post stations and the size of Hangzhou. He does not mention tea, foot-binding or the Great Wall.','他驚嘆紙鈔、會燃燒的黑石頭、驛站，以及杭州的宏大，卻沒有提到喝茶、纏足與長城。'],null,null,'https://en.wikipedia.org/wiki/The_Travels_of_Marco_Polo')],unc:['No Chinese source names him, and a few scholars doubt that he went. Most accept it, because his details on salt, money and a princess\'s journey match Yuan records.','漢文史料沒有他的名字，少數學者懷疑他沒去過中國；但書中鹽稅、紙鈔與護送公主等細節與元代紀錄吻合，多數學者相信他確實到過。']});
E('song1279','kublai',[1276,1279],'yashan','yuan song','bayan kublai','ms xy',['The conquest of Song','滅南宋'],['After Xiangyang falls in 1273, Bayan comes down the Yangtze and takes Lin\'an in 1276. The last Song fleet dies at Yashan in March 1279. For the first time all China is under foreign rule.','1273 年襄陽陷落後，伯顏順江而下，1276 年取臨安。1279 年 3 月宋朝最後的艦隊覆滅於崖山。全中國首次由外族統治。'],
{r:[R('yuan','bayan','xiangyang 30.55,114.3 nanjing linan'),R('yuan',['Zhang Hongfan','張弘範'],'linan 26.1,119.3 yashan')],set:'yuan:huai,huguang,zhejiang,jiangxi,lingnan',works:[W(YS,YSA,['The History of Yuan boasts of the size of the empire in its chapter on geography.','《元史・地理志》開頭便誇耀疆域之大。'],'其地北踰陰山，西極流沙，東盡遼左，南越海表。','Its land runs north beyond the Yin Mountains, west to the end of the drifting sands, east to the edge of Liaodong, and south across the sea.',ws('元史/卷058'))]});
E('japan1281','kublai',{y:1281,m:8},'takashima','yuan japan','tokimune kublai','jp',['Second invasion: the kamikaze','弘安之役（第二次征日）'],['Two fleets with some 140,000 men sail from Korea and from China. A new stone wall round Hakata Bay keeps them off the beach for weeks. On 15–16 August a typhoon wrecks the fleet off Takashima.','兩支艦隊共約十四萬人，分別從高麗與江南出發。博多灣新築的石牆讓他們數週無法上岸。8 月 15–16 日颱風來襲，艦隊在鷹島外海覆沒。'],
{grp:'japan',r:[R('yuan',['Eastern Route fleet','東路軍'],'happo 34.4,129.3 hakata'),R('yuan',['Southern fleet','江南軍'],'29.9,121.8 32.5,127.5 takashima')],works:[W(YS,YSA,['The History of Yuan ends its account of the disaster with this line. The figure is an exaggeration.','《元史・日本傳》以這句話總結慘敗，數字顯然誇大。'],'十萬之眾，得還者三人耳。','Of a host of a hundred thousand, only three men came back.',ws('元史/卷208'))]});
E('burma1277','kublai',[1277,1287],'ngasaung','yuan pagan','','bm mp',['War with Pagan','元緬之戰'],['The king of Pagan kills Kublai\'s envoys and invades Yunnan with war elephants. Yuan archers dismount and shoot the elephants until they run wild. The Pagan kingdom breaks up by 1287.','蒲甘國王殺害元使，率戰象入侵雲南。元軍下馬射象，象群受驚狂奔。蒲甘王國在 1287 年前後瓦解。'],
{r:[R('pagan',['Pagan army','蒲甘軍'],'pagan 23.8,96.4 ngasaung'),R('yuan',['Yuan army of Yunnan','雲南元軍'],'dali ngasaung pagan')],set:'yuan:burma',works:[W(MP,MPA,['Marco Polo describes the battle against the elephants as if he had been told it by a soldier. He gives the wrong commander and year.','馬可波羅生動描寫射象之戰，像是聽士兵轉述，但主將與年份都寫錯了。'],null,null,'https://en.wikipedia.org/wiki/Battle_of_Ngasaunggyan')],unc:['Yuan control of central Burma was brief and partial.','元朝對緬甸中部的控制短暫而有限。']});
E('bachdang1288','kublai',{y:1288,m:4,d:9},'bachdang','viet yuan','tranhungdao','bd vn',['Battle of Bach Dang','白藤江之戰'],['The third Yuan invasion of Dai Viet takes an empty capital and runs out of rice. Tran Hung Dao drives iron-tipped stakes into the river bed. At low tide the retreating fleet is caught on them and burned.','元軍第三次入侵大越，只得到一座空城，糧食耗盡。陳興道在江底打入包鐵木樁，退潮時撤退的元軍船隊卡在樁上，遭火攻殲滅。'],
{r:[R('yuan',['Toghon','脫歡'],'22.8,108.3 thanglong'),R('yuan',['Omar\'s fleet','烏馬兒艦隊'],'thanglong bachdang'),R('viet','tranhungdao','20.4,106.2 bachdang')],works:[W(['Proclamation to the Officers','〈檄將士文〉'],['Tran Hung Dao, 1284','陳興道，1284 年'],['Written in classical Chinese to shame his officers into fighting. He says he forgets to eat at mealtimes and strokes his pillow at midnight, wishing he could flay the enemy.','以漢文寫成，激勵將士抗敵。他說自己臨餐忘食、中夜撫枕，恨不得食肉寢皮。今日仍是越南課文。'],'余常臨餐忘食，中夜撫枕','At meals I forget to eat. At midnight I lie stroking my pillow, unable to sleep.',ws('諭諸裨將檄文'))]});
E('java1293','kublai',[1292,1293],'majapahit','yuan java','kublai wijaya','jv',['The Java expedition','征爪哇'],['A Javanese king has branded the face of Kublai\'s envoy. A fleet of 20,000 to 30,000 men arrives after he is already dead. Raden Wijaya uses the Yuan army to destroy his rival, then turns on it and founds Majapahit.','爪哇國王在元使臉上刺字。兩三萬人的艦隊抵達時，國王早已被殺。韋查耶借元軍之手消滅對手，再反過來襲擊元軍，建立滿者伯夷。'],{r:[R('yuan',['Shi Bi, Ike Mese, Gao Xing','史弼、亦黑迷失、高興'],'quanzhou 14,110.5 1.5,107 -6.8,111.8 majapahit')]});
E('drama','yuan',{y:1290,y2:1300,approx:1},'zhongduc','yuan','guanhanqing','de yd',['The age of Yuan drama','元雜劇'],['With the civil examinations suspended, educated men write for the stage. Guan Hanqing, working in Dadu, writes more than sixty plays. "The Injustice to Dou E" shows an innocent young widow executed by a corrupt judge.','科舉停辦，讀書人轉而為戲臺寫作。關漢卿在大都創作六十多種雜劇，《竇娥冤》寫一名無辜的年輕寡婦被貪官判死。'],
{works:[W(['The Injustice to Dou E','《竇娥冤》'],['Guan Hanqing','關漢卿'],['On the way to execution Dou E accuses Heaven and Earth themselves. Snow falls in midsummer to prove her right.','押赴刑場途中，竇娥連天地都罵了進去。後來六月飛雪，證明她的清白。'],'地也，你不分好歹何為地？天也，你錯勘賢愚枉做天！','Earth, you cannot tell good from bad, so how are you Earth? Heaven, you mistake the wise for fools, and are Heaven in vain!',ws('竇娥冤')),W(['Autumn Thoughts, to the tune "Sky-Clear Sand"','〈天淨沙・秋思〉'],['Attributed to Ma Zhiyuan','傳為馬致遠作'],['The best-known short song of the age, made almost only of nouns.','元曲小令中最有名的一首，幾乎全由名詞組成。'],'枯藤老樹昏鴉，小橋流水人家，古道西風瘦馬。','Withered vines, old trees, crows at dusk; a small bridge, flowing water, homes; an ancient road, west wind, a thin horse.',ws('天淨沙 秋思'))]});
E('kaidu1301','yuan',[1301,1304],'karakorum','yuan chagatai jochi ilkhan','kaidu','kd yd',['Kaidu dies; the khanates make peace','海都去世，諸汗國約和'],['Kaidu, Ögedei\'s grandson, had fought Kublai and his heir for over thirty years. He dies after a battle near Karakorum in 1301. In 1304 all the khanates accept the Yuan emperor as nominal overlord, and trade moves freely across Eurasia.','窩闊台之孫海都與忽必烈祖孫對抗三十多年，1301 年在和林一帶交戰後去世。1304 年諸汗國約和，承認元朝皇帝為名義上的共主，歐亞商路暢通。'],{r:[R('chagatai','kaidu','semirech 47,92 karakorum')]});
E('tongguan1329','yuan',1329,'tongguan','yuan','','yd',['Famine and Zhang Yanghao','關中大旱與張養浩'],['After years of quick successions at court, drought strikes Shaanxi. The retired official Zhang Yanghao returns to office to run relief and works himself to death in four months.','宮廷連年更換皇帝，陝西又逢大旱。辭官多年的張養浩復出賑災，四個月後積勞而死。'],
{works:[W(['Meditation at Tong Pass','〈山坡羊・潼關懷古〉'],['Zhang Yanghao, 1329','張養浩，1329 年'],['On the road to the famine he looks at the ruins of Qin and Han palaces and draws his conclusion.','赴任途中，他望著秦漢宮殿的廢墟，寫下這個結論。'],'興，百姓苦；亡，百姓苦。','When dynasties rise, the people suffer; when dynasties fall, the people suffer.',ws('山坡羊 潼關懷古'))]});
E('redturban1351','fall',1351,'huangling','hongjin yuan','toghon toqto','rt tt',['A one-eyed statue; the Red Turbans','石人一隻眼，紅巾起事'],['The Yellow River has burst its banks and changed course. The chancellor Toqto\'a drafts 150,000 labourers to tame it. White Lotus preachers bury a one-eyed stone man where they will dig. Revolt breaks out at Yingzhou and spreads.','黃河決口改道，丞相脫脫徵調十五萬民工治河。白蓮教徒預先在工地埋下獨眼石人。起義從潁州爆發，迅速蔓延。'],
{r:[R('hongjin',['Liu Futong','劉福通'],'huangling yingzhou'),R('hongjin',['Xu Shouhui','徐壽輝'],'30.2,115.4 30.55,114.3')],set:'hongjin:henan',works:[W(YS,YSA,['The History of Yuan records the children\'s rhyme, then argues that the dynasty was ruined by bad rule, not by the river works.','《元史》記下這首童謠，接著評論：元朝亡於政治敗壞，不該歸咎於治河。'],'石人一隻眼，挑動黃河天下反。','A stone man with a single eye: stir the Yellow River and all under heaven will rise.',ws('元史/卷066'))]});
E('gaoyou1354','fall',1354,'gaoyou','yuan zhangsc','toqto zhangshicheng','rt x7',['Gaoyou: Yuan throws away its last army','高郵之役'],['Toqto\'a has the salt smuggler Zhang Shicheng almost beaten when the emperor, listening to rivals, dismisses him in the field. The great army falls apart. Yuan never raises another like it. Zhang then crosses the Yangtze and makes Suzhou his capital in 1356.','脫脫即將攻破鹽販出身的張士誠，皇帝卻聽信政敵，在陣前將他罷免。大軍一哄而散，元朝再也組不起這樣的軍隊。張士誠隨後渡江，1356 年以平江（蘇州）為根據地。'],{r:[R('yuan','toqto','zhongduc 34.3,117.2 gaoyou')],set:'zhangsc:zhejiang'});
E('nanjing1356','fall',1356,'nanjing','zhu yuan','zhuyz','rt hw x8 x9',['Zhu Yuanzhang takes Nanjing','朱元璋取集慶'],['An orphan who had begged as a monk rises in the Red Turbans and takes Jiqing, which becomes his base. A scholar advises him to build high walls, store grain and be slow to call himself king. To the west another Red Turban state takes Huguang and Jiangxi, and its general Chen Youliang seizes the throne in 1360. Ming Yuzhen takes Sichuan.','曾當和尚沿街乞食的孤兒，在紅巾軍中崛起，攻下集慶作為根據地。謀士勸他高築牆、廣積糧、緩稱王。西邊另一支紅巾軍占據湖廣、江西，部將陳友諒在 1360 年奪位稱帝；明玉珍則攻取四川。'],{r:[R('zhu','zhuyz','32.9,117.6 31.7,118.4 nanjing')],set:'zhu:huai chenyl:huguang,jiangxi mingyz:sichuan',works:[W(['History of Ming','《明史》'],['Zhang Tingyu and others, 1739','張廷玉等，1739 年'],['The History of Ming gives the scholar Zhu Sheng\'s advice in nine characters.','《明史》記下朱升的九字建言。'],'高築牆，廣積糧，緩稱王。','Build high walls, store much grain, be slow to call yourself king.',ws('明史/卷136'))],unc:['Chen Youliang and Ming Yuzhen built their states around 1360–1362; they are shown here early.','陳友諒與明玉珍的政權約在 1360–1362 年才成形，圖上提前標示。']});
E('poyang1363','fall',{y:1363,m:9},'poyang','zhu chenyl','zhuyz chenyouliang','po',['Battle of Lake Poyang','鄱陽湖之戰'],['Chen Youliang brings tower ships and, it is said, 650,000 men. Zhu Yuanzhang\'s smaller boats send fire ships into the chained fleet. Chen is killed by an arrow a month later as he tries to break out.','陳友諒率樓船與號稱六十五萬大軍來攻。朱元璋以小船火攻，焚燒連在一起的巨艦。一個月後陳友諒突圍時中箭身亡。'],
{r:[R('chenyl','chenyouliang','30.4,114.9 28.7,115.9 poyang'),R('zhu','zhuyz','nanjing 30.5,117 poyang')],set:'zhu:huguang,jiangxi',works:[W(['Romance of the Three Kingdoms','《三國演義》'],['Attributed to Luo Guanzhong, 14th century','傳為羅貫中，十四世紀'],['Many readers suspect that the novel\'s fire attack on chained ships at Red Cliffs borrows from this battle, which happened in the author\'s lifetime. That cannot be proved.','許多人猜測，小說中赤壁「火燒連環船」的場面取材自作者親歷時代的這一戰，但無法證實。'],null,null,'https://en.wikipedia.org/wiki/Battle_of_Lake_Poyang')],unc:['The troop figure for Chen comes from the winner\'s side.','陳友諒的兵力數字出自勝利者一方。']});
E('dadu1368','fall',{y:1368,m:9},'zhongduc','zhu yuan','xuda toghon zhuyz zhangshicheng','rt hw tt x10 x11 x12',['Ming founded; Yuan flees Dadu','明朝建立，元順帝北逃'],['Suzhou and Zhang Shicheng fall in 1367. Zhu Yuanzhang takes the throne in January 1368. Xu Da marches up the canal, and Toghon Temür leaves Dadu by night without a fight. On the way he takes Shandong and Henan. Other armies conquer Fujian and Guangdong in the same year.','1367 年蘇州陷落、張士誠被俘。1368 年 1 月朱元璋稱帝。徐達沿運河北上，元順帝連夜棄城，不戰而走。他沿途先取山東、河南，另有兩路軍隊在同年平定福建、廣東。'],
{r:[R('zhu','xuda','nanjing 34.3,117.2 36.6,117 37.4,116.3 zhongduc'),R('yuan','toghon','zhongduc shangdu yingchang')],set:'zhu:zhejiang,henan,northchina,zhongdu,lingnan',works:[W(['The Erdeni-yin Tobchi','《蒙古源流》'],['Saghang Sechen, 1662','薩囊徹辰，1662 年'],['This Mongol chronicle preserves a lament in which the last emperor grieves for his jewelled Dadu and cool Shangdu, lost through his own fault.','這部蒙文史書收錄了一首哀歌：末代皇帝痛惜失去珍寶般的大都與清涼的上都，怪罪自己。'],null,null,'https://en.wikipedia.org/wiki/Toghon_Tem%C3%BCr') ]});
E('yingchang1370','fall',{y:1370},'yingchang','yuan zhu','toghon','tt x10',['Northern Yuan','北元'],['Toghon Temür dies at Yingchang in 1370. His heirs keep the name Yuan in Mongolia for some decades and remain Ming\'s chief worry. Xu Da had taken Shaanxi in 1369.','1370 年元順帝死於應昌。他的後代在蒙古繼續使用元的國號，仍是明朝的心腹大患。陝西已在 1369 年被徐達攻下。'],{r:[R('zhu',['Li Wenzhong','李文忠'],'zhongduc yingchang')],set:'zhu:shaanxi'});
const idx=['rise','world','kublai','yuan','fall'];A.events.sort((a,b)=>idx.indexOf(a.ph)-idx.indexOf(b.ph)||a.date.y-b.date.y);
A.intro=[['This story uses a map from Poland to Japan, because the Yuan dynasty was one part of a much larger Mongol Empire.','元朝只是蒙古帝國的一部分，所以這個故事的地圖從波蘭一路畫到日本。'],['Where a famous work describes the event, a separate box shows what it says. Mongol, Persian, Russian, Italian, Japanese and Chinese writers all saw these wars differently.','若有名著描寫過同一件事，另外列出它怎麼說。蒙古、波斯、羅斯、義大利、日本與中國作者，看這些戰爭的角度都不一樣。']];
A.caveats=[['The map shows only the regions touched by the campaigns. Many states, such as those in India and Europe, are left out or merged.','圖上只畫出與戰事有關的區域，印度、歐洲等地許多國家省略或合併。'],['Mongol rule was often a matter of tribute, not garrisons. The colours overstate day-to-day control.','蒙古統治很多時候只是納貢關係，不一定駐軍，圖上的顏色會高估實際控制。'],['Conquerors and victims both had reasons to inflate the numbers of the dead.','征服者與受害者都有誇大死亡人數的動機。'],['Works in Mongolian, Persian, Russian and Italian are summarised, not quoted. English versions of Chinese quotations are this atlas\'s own.','蒙文、波斯文、俄文、義大利文等作品只列大意、不引原文；中文引文的英譯為本圖自譯。']];
A.power={title:['One empire, four khanates','一個帝國，四大汗國'],body:[['Genghis Khan gave each son a share of people and pasture. As long as one khan was accepted by all, the armies moved together. After 1260 the shares became states.','成吉思汗把部眾與牧地分給諸子。只要大家承認同一位大汗，各軍就能協同作戰；1260 年以後，這些份地各自成了國家。'],['Yuan was the richest share and the least like the steppe. Its rulers needed Chinese taxes, southern grain and paper money. When the canal, the river and the currency failed together after 1344, they had a homeland to go back to, and went.','元朝是其中最富、也最不像草原的一份，靠的是漢地稅收、江南糧食與紙鈔。1344 年後運河、黃河、貨幣同時出問題，統治者還有草原老家可回，也就回去了。']]};
