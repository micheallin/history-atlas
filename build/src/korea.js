const SG=['Samguk sagi (History of the Three Kingdoms)','《三國史記》'],SGA=['Kim Busik, 1145','金富軾，1145 年'],SY=['Samguk yusa (Memorabilia of the Three Kingdoms)','《三國遺事》'],SYA=['Iryeon, 13th century','一然，十三世紀'],GS=['Goryeosa (History of Goryeo)','《高麗史》'],GSA=['Jeong Inji and others, 1451','鄭麟趾等，1451 年'],JB=['Jingbirok (Book of Corrections)','《懲毖錄》'],JBA=['Ryu Seongnyong, chief minister during the war, c. 1604','柳成龍，戰時領議政，約 1604 年'];
A.meta={id:'korea',title:['Korea Atlas','韓國歷史地圖'],short:['Korea','韓國'],sub:['From the Three Kingdoms to the Imjin War (108 BC – AD 1598), told from Korean chronicles beside Chinese records','從三國時代到壬辰倭亂（前 108–1598）：以朝鮮半島史書為主，對照中國史料'],accent:'#2f6f8f'};
A.map={geo:'korea',bbox:[31.5,46.5,118,136],gridStep:2,focusSpan:[3.4,4.6],views:{all:{n:['All','全圖'],bbox:[32.5,45.5,119.5,133]},north:{n:['North','北部'],bbox:[37.5,44.5,121,131]},south:{n:['South','南部'],bbox:[33.8,38.2,125,130.3]},strait:{n:['Korea Strait','朝鮮海峽'],bbox:[33.0,36.0,126,131]}},
labels:[{ll:[37.0,124.2],n:['Yellow Sea','黃海'],k:'sea'},{ll:[38.6,130.6],n:['East Sea / Sea of Japan','東海／日本海'],k:'sea'},{ll:[34.15,129.9],n:['Korea Strait','朝鮮海峽'],k:'sea'},{ll:[37.25,127.75],n:['Han River','漢江'],k:'river'},{ll:[35.75,128.4],n:['Nakdong River','洛東江'],k:'river'},{ll:[40.75,125.3],n:['Yalu River','鴨綠江'],k:'river'},{ll:[42.35,129.5],n:['Tumen River','圖們江'],k:'river'}]};
A.traditions={hist:{n:['History','史實'],short:['History','史實'],c:'#2f6f8f',d:['Based on English Wikipedia, Korean chronicles and Chinese histories. Founding stories and famous works are shown separately on the event.','以英文維基百科、朝鮮半島史書與中國正史為主。建國神話與名著說法另外列在事件裡。']}};
A.phases=[{id:'early',c:'#a3842c',n:['Three kingdoms take shape','三國成形'],span:['108 BC – AD 494','前 108–494']},{id:'samguk',c:'#c0452f',n:['Three kingdoms at war','三國爭雄'],span:['527–676','527–676']},{id:'ns',c:'#2e8b57',n:['Silla and Balhae','統一新羅與渤海'],span:['698–936','698–936']},{id:'goryeo',c:'#3d6fb0',n:['Goryeo','高麗'],span:['993–1388','993–1388']},{id:'joseon',c:'#7a4b8a',n:['Early Joseon','朝鮮前期'],span:['1392–1589','1392–1589']},{id:'imjin',c:'#8c3b1f',n:['The Imjin War','壬辰倭亂'],span:['1592–1598','1592–1598']}];
A.groups={baekje660:['The fall of Baekje','百濟滅亡'],y1592:['1592','1592 年戰事'],y1597:['The second invasion','丁酉再亂']};
F(`goguryeo #a83a55 句 | Goguryeo | 高句麗
baekje #2e8b6f 濟 | Baekje | 百濟
silla #c9a227 羅 | Silla | 新羅
gaya #8a5a9e 伽 | Gaya states | 伽耶諸國
wiman #7a6a4a 朝 | Wiman Joseon | 衛滿朝鮮
han #7d6a4e 漢 | Chinese commanderies (Han, Wei, Jin) | 中國郡縣（漢、魏、晉）
local #b9b0a0 | Local peoples (Buyeo, Okjeo, Mahan and others) | 各地部族（夫餘、沃沮、馬韓等）
sui #9c6b2f 隋 | Sui | 隋
tang #d07a2a 唐 | Tang | 唐
yamato #44546a 倭 | Japan (Wa) | 倭國（日本）
balhae #5c8a3a 渤 | Balhae | 渤海
hubaekje #1d8a6a 後 | Later Baekje | 後百濟
taebong #6b5b95 泰 | Taebong (Later Goguryeo) | 泰封（後高句麗）
goryeo #3d6fb0 麗 | Goryeo | 高麗
liao #6f7f3f 遼 | Khitan Liao | 契丹遼
jurchen #7a4b2a 女 | Jurchens (later Jin) | 女真（後建立金國）
mongol #4a5a6a 元 | Mongols (Yuan) | 蒙古（元）
ming #a8322a 明 | Ming | 明
joseon #2f6f8f 鮮 | Joseon | 朝鮮
japan #5a3f7a 日 | Japan (Toyotomi and daimyo) | 日本（豐臣秀吉與諸大名）
wokou #6a6a6a 倭 | Pirates | 倭寇`);
REG(`liaodongr han 1.8 40.9,122.8 41.27,123.17 40.2,122.6 41.8,123.6 40.6,123.9 | Liaodong | 遼東
jianr wiman 1.1 41.3,126.2 41.12,126.18 41.6,127.0 40.8,125.4 41.7,125.3 | Middle Yalu (Ji'an) | 鴨綠江中游（集安）
buyeor local 1.7 43.9,126.5 43.8,126.5 44.6,125.6 43.2,125.4 | Buyeo (Jilin) | 夫餘（吉林）
balhaer local 1.7 44.2,129.4 44.1,129.2 43.4,128.2 44.8,130.6 | Mudan River | 牡丹江流域
hamn local 1.1 42.1,129.4 41.8,129.6 42.9,129.5 42.4,130.4 41.3,129.3 | Tumen River lands | 圖們江流域
hamr wiman 1.0 40.2,127.5 39.9,127.5 40.6,128.6 39.3,127.3 | Hamheung | 咸興
pyongr wiman 1.1 39.5,125.7 39.0,125.75 40.0,124.9 39.9,126.2 | Pyongyang | 平壤
hwangr wiman 0.9 38.2,125.9 38.5,125.8 38.0,125.4 38.0,126.6 | Hwanghae (Kaesong) | 黃海道（開城）
gangr local 1.0 37.9,128.4 37.75,128.9 38.4,128.2 37.4,129.0 37.9,127.8 | Gangwon | 江原
hanr local 0.8 37.4,127.2 37.55,127.0 37.2,127.3 37.3,127.9 | Han River | 漢江流域
chungr local 0.8 36.5,127.0 36.45,127.1 36.7,126.5 36.9,127.8 36.3,127.4 | Chungcheong | 忠清
jeonbukr local 0.7 35.7,127.0 35.8,127.1 35.6,126.7 35.5,127.4 | Northern Jeolla | 全羅北部
jeonnamr local 0.8 34.9,126.9 35.1,126.8 34.7,126.5 34.8,127.4 | Southern Jeolla | 全羅南部
sangr local 0.8 36.5,128.4 36.4,128.2 36.6,128.7 36.1,128.2 | Sangju and Andong | 尚州、安東
gyeongr local 0.7 35.9,129.1 35.85,129.2 36.2,129.3 35.6,129.3 35.9,128.7 | Gyeongju | 慶州
gayar local 0.8 35.3,128.3 35.2,128.9 35.2,128.1 35.6,128.2 34.9,128.5 | Gaya (South Gyeongsang) | 伽耶（慶尚南道）
jejur local 0.5 33.4,126.55 33.4,126.5 33.4,126.8 | Jeju (Tamna) | 濟州（耽羅）
tsushimar yamato 0.4 34.4,129.35 34.2,129.29 34.6,129.4 | Tsushima | 對馬
kyushur yamato 1.0 33.4,130.4 33.55,130.4 33.3,129.9 33.0,130.6 33.7,131.0 | Northern Kyushu | 北九州`);
SITE(`wanggeom 39.03,125.76 city | Wanggeom / Pyongyang | 王險城（平壤）
seorabeol 35.84,129.22 city | Seorabeol (Gyeongju) | 徐羅伐（慶州） | Silla capital | 新羅都城
jolbon 41.33,125.40 city ~ | Jolbon | 卒本 | Huanren, Liaoning | 今遼寧桓仁
wirye 37.52,127.12 city ~ | Wirye / Hanseong | 慰禮城（漢城） | Songpa, Seoul | 今首爾松坡一帶
gimhae 35.23,128.88 city | Geumgwan Gaya | 金官伽耶 | Gimhae | 今金海
hwando 41.15,126.16 battle | Hwando | 丸都 | Ji'an, Jilin | 今吉林集安
gungnae 41.12,126.18 city | Gungnae | 國內城 | Ji'an, Jilin | 今吉林集安
ungjin 36.46,127.12 city | Ungjin | 熊津 | Gongju | 今公州
gwansan 36.3,127.57 battle ~ | Gwansan Fortress | 管山城 | Okcheon | 今沃川
goryeong 35.73,128.26 city | Daegaya | 大伽耶 | Goryeong | 今高靈
salsu 39.6,125.65 battle ~ | Salsu River | 薩水 | Usually taken as the Chongchon River | 多認為是今清川江
ansi 40.75,122.8 battle ~ | Ansi | 安市城 | Haicheng, Liaoning | 今遼寧海城一帶
sabi 36.28,126.91 city | Sabi | 泗沘 | Buyeo | 今扶餘
hwangsanbeol 36.2,127.2 battle ~ | Hwangsanbeol | 黃山伐 | Nonsan | 今論山
baekgang 35.98,126.7 battle ~ | Baekgang | 白江口 | Mouth of the Geum River | 錦江口一帶
maeso 37.9,127.05 battle ~ | Maeso Fortress | 買肖城 | Yangju or Yeoncheon | 今楊州、漣川一帶
dongmo 43.3,128.2 city ~ | Mount Dongmo | 東牟山 | Dunhua, Jilin | 今吉林敦化
wando 34.33,126.74 city | Cheonghaejin | 清海鎮 | Wando | 今莞島
wansan 35.82,127.15 city | Wansan | 完山 | Jeonju | 今全州
songak 37.97,126.55 city | Songak / Gaegyeong | 松嶽（開京） | Kaesong | 今開城
gongsan 35.97,128.7 battle ~ | Gongsan | 公山 | Palgongsan, Daegu | 今大邱八公山
illicheon 36.2,128.35 battle ~ | Illicheon | 一利川 | Seonsan, Gumi | 今龜尾善山
anyung 39.6,125.5 battle ~ | Anyung | 安戎鎮 | Near Anju | 今安州一帶
gwiju 39.98,125.24 battle | Gwiju | 龜州 | Kusong | 今龜城
hamju 39.92,127.54 city | Hamju | 咸州 | Hamheung | 今咸興
ganghwa 37.75,126.48 city | Ganghwa Island | 江華島
jindo 34.48,126.26 battle | Jindo | 珍島
haeinsa 35.80,128.10 city | Haeinsa | 海印寺 | Where the blocks are kept today | 經板今藏地
hakata 33.60,130.40 battle | Hakata Bay | 博多灣
ssangseong 39.4,127.25 city ~ | Ssangseong | 雙城 | Near Kumya, South Hamgyong | 今咸鏡南道金野一帶
jinpo 36.0,126.72 battle ~ | Jinpo | 鎮浦 | Mouth of the Geum River | 今群山一帶
wihwa 40.13,124.4 city | Wihwa Island | 威化島
hanyang 37.57,126.98 city | Hanyang (Seoul) | 漢陽（首爾）
tsushima 34.3,129.3 battle | Tsushima | 對馬島
hoeryong 42.43,129.75 city | Hoeryong | 會寧 | One of the Six Posts | 六鎮之一
busan 35.13,129.05 battle | Busan | 釜山
dongnae 35.20,129.08 battle | Dongnae | 東萊
tangeum 36.98,127.9 battle | Tangeumdae | 彈琴臺 | Chungju | 今忠州
okpo 34.89,128.69 battle | Okpo | 玉浦 | Geoje Island | 今巨濟島
sacheon 34.95,128.05 battle | Sacheon | 泗川
hansan 34.79,128.48 battle | Hansan Island | 閑山島
jinju 35.19,128.08 battle | Jinju | 晉州
byeokje 37.7,126.92 battle ~ | Byeokjegwan | 碧蹄館 | Goyang | 今高陽
haengju 37.60,126.82 battle | Haengju | 幸州 | Goyang | 今高陽
chilcheon 34.98,128.62 battle ~ | Chilcheollyang | 漆川梁 | Geoje Island | 今巨濟島北側
namwon 35.41,127.38 battle | Namwon | 南原
myeongnyang 34.57,126.31 battle | Myeongnyang | 鳴梁
ulsan 35.55,129.32 battle | Ulsan | 蔚山
noryang 34.95,127.88 battle | Noryang | 露梁
nagoya 33.53,129.87 city | Nagoya Castle | 名護屋城 | Karatsu, Kyushu | 今日本唐津`);
WHO(`ugeo wiman ?–108 BC | King Ugeo | 右渠王 | Last king of Wiman Joseon | 衛滿朝鮮末代國王
jumong goguryeo 58–19 BC | Jumong | 朱蒙 | Legendary founder of Goguryeo | 傳說中的高句麗始祖
onjo baekje ?–AD 28 | Onjo | 溫祚 | Legendary founder of Baekje | 傳說中的百濟始祖
suro gaya 1st century | Kim Suro | 金首露 | Legendary founder of Geumgwan Gaya | 傳說中的金官伽耶始祖
guanqiu han ?–255 | Guanqiu Jian | 毌丘儉 | Wei general | 曹魏將領
geunchogo baekje ?–375 | King Geunchogo | 近肖古王 | Baekje at its height | 百濟全盛時期君主
gogugwon goguryeo ?–371 | King Gogugwon | 故國原王 | Killed at Pyongyang | 戰死於平壤
gwanggaeto goguryeo 374–413 | Gwanggaeto the Great | 廣開土王（好太王） | Conqueror remembered on a giant stele | 以巨碑記功的征服者
jangsu goguryeo 394–491 | King Jangsu | 長壽王 | Moved the capital to Pyongyang | 遷都平壤
beopheung silla ?–540 | King Beopheung | 法興王 | Made Buddhism official | 使佛教合法化
jinheung silla 534–576 | King Jinheung | 真興王 | Seized the Han River | 奪得漢江流域
seong baekje ?–554 | King Seong | 聖王 | Betrayed by his ally | 遭盟友背棄而戰死
eulji goguryeo 6th–7th century | Eulji Mundeok | 乙支文德 | Victor at the Salsu | 薩水大捷名將
seondeok silla ?–647 | Queen Seondeok | 善德女王 | First ruling queen of Silla | 新羅首位女王
yeon goguryeo ?–c. 666 | Yeon Gaesomun | 淵蓋蘇文 | Dictator of Goguryeo | 高句麗權臣
taizong tang 598–649 | Emperor Taizong of Tang | 唐太宗 | Failed at Ansi | 受挫於安市城
gyebaek baekje ?–660 | Gyebaek | 階伯 | Led Baekje's last stand | 率百濟死士決戰
yusin silla 595–673 | Kim Yusin | 金庾信 | General of the unification | 統一戰爭名將
sudingfang tang 591–667 | Su Dingfang | 蘇定方 | Tang commander against Baekje | 滅百濟的唐將
liurengui tang 602–685 | Liu Rengui | 劉仁軌 | Won at Baekgang | 白江口唐軍主將
daejoyeong balhae ?–719 | Dae Joyeong | 大祚榮 | Founder of Balhae | 渤海開國國王
jangbogo silla ?–c. 846 | Jang Bogo | 張保皐（弓福） | Master of the Yellow Sea trade | 掌控黃海貿易
gyeonhwon hubaekje 867–936 | Gyeon Hwon | 甄萱 | Founder of Later Baekje | 後百濟開國君主
gungye taebong ?–918 | Gung Ye | 弓裔 | One-eyed monk turned king | 獨眼僧人出身的君主
wanggeon goryeo 877–943 | Wang Geon (Taejo) | 王建（高麗太祖） | Founder of Goryeo | 高麗開國國王
gyeongsun silla ?–978 | King Gyeongsun | 敬順王（金傅） | Last king of Silla | 新羅末代國王
seohui goryeo 942–998 | Seo Hui | 徐熙 | Diplomat who won land by argument | 以談判取得土地的外交家
ganggamchan goryeo 948–1031 | Gang Gamchan | 姜邯贊 | Victor at Gwiju, aged about 70 | 年約七十的龜州大捷主帥
yungwan goryeo ?–1111 | Yun Gwan | 尹瓘 | Built the nine forts | 修築九城
myocheong goryeo ?–1135 | Myocheong | 妙清 | Monk who led a revolt at Pyongyang | 在西京起事的僧人
kimbusik goryeo 1075–1151 | Kim Busik | 金富軾 | Crushed the revolt, wrote the Samguk sagi | 平亂並編纂《三國史記》
jeongjungbu goryeo 1106–1179 | Jeong Jungbu | 鄭仲夫 | Leader of the military coup | 武臣政變首領
bakseo goryeo 13th century | Bak Seo | 朴犀 | Defender of Gwiju | 死守龜州
gongmin goryeo 1330–1374 | King Gongmin | 恭愍王 | Broke with the Yuan | 擺脫元朝控制
choeyeong goryeo 1316–1388 | Choe Yeong | 崔瑩 | Pushed for war on Liaodong | 主張進攻遼東
choemuseon goryeo 1325–1395 | Choe Museon | 崔茂宣 | Introduced gunpowder | 引進火藥
yiseonggye joseon 1335–1408 | Yi Seonggye (Taejo) | 李成桂（朝鮮太祖） | Founder of Joseon | 朝鮮開國國王
mongju goryeo 1337–1392 | Jeong Mongju | 鄭夢周 | Loyal to Goryeo to the end | 忠於高麗至死
sejong joseon 1397–1450 | King Sejong | 世宗大王 | Creator of Hangul | 創制諺文
kimjongseo joseon 1383–1453 | Kim Jongseo | 金宗瑞 | Settled the Tumen frontier | 開拓六鎮
sejo joseon 1417–1468 | King Sejo | 世祖（首陽大君） | Took his nephew's throne | 篡奪姪兒王位
yeonsan joseon 1476–1506 | Yeonsangun | 燕山君 | Deposed tyrant | 被廢黜的暴君
hideyoshi japan 1537–1598 | Toyotomi Hideyoshi | 豐臣秀吉 | Ordered the invasion | 下令出兵朝鮮
konishi japan 1558–1600 | Konishi Yukinaga | 小西行長 | First to land, chief negotiator | 首批登陸、主持議和
kato japan 1562–1611 | Kato Kiyomasa | 加藤清正 | Reached the Tumen River | 一路打到圖們江
sinrip joseon 1546–1592 | Sin Rip | 申砬 | Cavalry general lost at Chungju | 忠州敗死的騎兵名將
songsanghyeon joseon 1551–1592 | Song Sanghyeon | 宋象賢 | Magistrate who died at Dongnae | 殉城的東萊府使
yisunsin joseon 1545–1598 | Yi Sunsin | 李舜臣 | Admiral of the south coast | 南海水軍名將
wongyun joseon 1540–1597 | Won Gyun | 元均 | Lost the fleet at Chilcheollyang | 漆川梁敗將
kimsimin joseon 1554–1592 | Kim Simin | 金時敏 | Defender of Jinju | 晉州守將
gwonyul joseon 1537–1599 | Gwon Yul | 權慄 | Won at Haengju | 幸州大捷主將
lirusong ming 1549–1598 | Li Rusong | 李如松 | Ming commander who retook Pyongyang | 收復平壤的明將
chenlin ming 1543–1607 | Chen Lin | 陳璘 | Ming admiral at Noryang | 露梁海戰的明朝水師提督`);
SRC(`wj Wiman Chosŏn | 衛滿朝鮮
fc Four Commanderies of Han | 漢四郡
si Silla | 新羅
hg Hyeokgeose of Silla | 赫居世
dm Dongmyeong of Goguryeo | 東明聖王
gg Goguryeo | 高句麗
bj Paekche | 百濟
ga Kaya confederacy | 伽耶
gw Goguryeo–Wei War | 高句麗與魏之戰
gc Geunchogo of Baekje | 近肖古王
gt Gwanggaeto the Great | 廣開土王
gs Gwanggaeto Stele | 廣開土王碑
js Jangsu of Goguryeo | 長壽王
bh Beopheung of Silla | 法興王
jh Jinheung of Silla | 真興王
sw Goguryeo–Sui War | 隋朝征高句麗之戰
sl Battle of Salsu | 薩水之戰
sd Queen Seondeok of Silla | 善德女王
as Siege of Ansi | 安市城之戰
yk Yŏn Kaesomun | 淵蓋蘇文
hb Battle of Hwangsanbeol | 黃山伐之戰
ky Kyebaek | 階伯
bk Battle of Baekgang | 白江口之戰
gu Goguryeo–Tang War | 高句麗與唐之戰
st Silla–Tang War | 新羅與唐之戰
pa Parhae | 渤海
sk Seokguram | 石窟庵
bg Bulguksa | 佛國寺
cp Chang Pogo | 張保皐
kh Kyŏn Hwŏn | 甄萱
kq Kung Ye | 弓裔
tg Taejo of Goryeo | 高麗太祖
gk Goryeo–Khitan War | 高麗與契丹之戰
sh Sŏ Hŭi | 徐熙
kj Battle of Kuju | 龜州之戰
yg Yun Kwan | 尹瓘
kb Kim Pusik | 金富軾
ss Samguk sagi | 三國史記
mr Goryeo military regime | 高麗武臣政權
mi Mongol invasions of Korea | 蒙古入侵高麗
tk Tripitaka Koreana | 高麗大藏經
sb Sambyeolcho Rebellion | 三別抄之亂
gm Gongmin of Goryeo | 恭愍王
cm Ch'oe Musŏn | 崔茂宣
wh Wihwado Retreat | 威化島回軍
tj Taejo of Joseon | 朝鮮太祖
cj Chŏng Mongju | 鄭夢周
oi Ōei Invasion | 己亥東征
sj Sejong the Great | 世宗大王
hn Hangul | 諺文
kc Kim Chongsŏ | 金宗瑞
so Sejo of Joseon | 朝鮮世祖
yn Yeonsangun of Joseon | 燕山君
iw Imjin War | 壬辰倭亂
bs Siege of Busanjin | 釜山鎮之戰
dn Siege of Dongnae | 東萊城之戰
cg Battle of Chungju | 忠州之戰
ok Battle of Okpo | 玉浦海戰
sc Battle of Sacheon (1592) | 泗川海戰
tu Turtle ship | 龜船
hs Battle of Hansan Island | 閑山島海戰
jj Siege of Jinju (1592) | 晉州之戰
py Siege of Pyongyang (1593) | 平壤之戰
bw Battle of Byeokjegwan | 碧蹄館之戰
hj Battle of Haengju | 幸州之戰
cc Battle of Chilcheollyang | 漆川梁海戰
nw Siege of Namwon | 南原之戰
mn Battle of Myeongnyang | 鳴梁海戰
ul Siege of Ulsan | 蔚山之戰
nr Battle of Noryang | 露梁海戰
ys Yi Sun-sin | 李舜臣
x1 Okjeo | 沃沮
x2 Eastern Ye | 東濊
x3 Sangju | 尚州
x4 https://zh.wikipedia.org/wiki/%E7%9C%9F%E5%85%B4%E7%8E%8B | Chinese Wikipedia: 真興王 | 真興王（中文維基百科）
x5 Tamna | 耽羅
x6 Eastern Xia | 東夏
x7 Ch'oe Yŏng | 崔瑩
x8 Naghachu | 納哈出
x9 Jurchen people | 女真`);
E('wiman108','early',{y:-108},'wanggeom','han wiman','ugeo','wj fc',['Han destroys Wiman Joseon','漢武帝滅衛滿朝鮮'],['After a year of siege the ministers of King Ugeo kill him and open the city. Emperor Wu of Han sets up four commanderies. Lelang, at Pyongyang, lasts for four centuries.','圍城一年後，右渠王的大臣將他殺死，開城投降。漢武帝設置四郡，其中設在平壤的樂浪郡延續四百年。'],
{r:[R('han',['Han army','漢軍'],'41.0,122.8 40.1,124.6 wanggeom',1),R('han',['Han fleet','漢朝水軍'],'37.8,121.2 38.6,124.4 wanggeom',1)],set:'han:pyongr,hwangr,hamr,gangr,jianr',works:[W(['Records of the Grand Historian (Shiji)','《史記》'],['Sima Qian, c. 91 BC','司馬遷，約西元前 91 年'],['Sima Qian was alive when it happened.','司馬遷與此事同時代。'],'以故遂定朝鮮為四郡','And so Joseon was made into four commanderies.',ws('史記/卷115'))],unc:['How far south and east the commanderies really reached is still disputed, and two of the four were soon moved or closed.','四郡實際管到多遠至今仍有爭論，其中兩郡不久就遷徙或裁撤。']});
E('silla57','early',{y:-57,approx:1},'seorabeol','silla','','hg si',['The traditional founding of Silla','新羅建國傳說'],['Korean tradition dates Silla, the south-eastern kingdom, to 57 BC. Archaeology shows small chiefdoms here at that time. A real kingdom appears only around the 4th century.','依傳統說法，東南方的新羅建於前 57 年。考古顯示當時此地只有許多小型部落邦國，真正的王國約到四世紀才成形。'],
{set:'silla:gyeongr',works:[W(SG,SGA,['The first king, Hyeokgeose, hatches from an egg beside a well.','始祖赫居世從井邊的一顆大蛋中誕生。'],'只有大卵，剖之，有嬰兒出焉。','There was only a large egg. They split it open and a baby came out.',ws('三國史記/卷01'))],unc:['Founding dates of all three kingdoms come from a history written in 1145.','三國的建國年代都出自 1145 年才寫成的史書。']});
E('goguryeo37','early',{y:-37,approx:1},'jolbon','goguryeo','jumong','dm gg',['The traditional founding of Goguryeo','高句麗建國傳說'],['A people of horsemen in the hills north of the Yalu pushes back the Chinese commandery of Xuantu. The name Goguryeo is already in Chinese records of the 1st century BC.','鴨綠江以北山地的騎馬民族逐漸逼退玄菟郡。「高句麗」一名在西元前一世紀的中國記載中已經出現。'],
{set:'goguryeo:jianr',works:[W(SG,SGA,['The archer Jumong, also born from an egg, flees his jealous brothers. Fish and turtles form a bridge for him.','神射手朱蒙同樣生自蛋中，他逃避兄弟追殺時，魚鱉浮出水面搭橋讓他渡河。'],null,null,ws('三國史記/卷13'))]});
E('baekje18','early',{y:-18,approx:1},'wirye','baekje','onjo','bj',['The traditional founding of Baekje','百濟建國傳說'],['A third kingdom begins on the Han River, near modern Seoul. In Chinese records of the 3rd century it is still one of more than fifty small states called Mahan.','第三個王國起於漢江畔，在今首爾附近。在三世紀的中國記載裡，它還只是馬韓五十多個小國之一。'],
{set:'baekje:hanr',works:[W(SG,SGA,['Onjo, said to be a son of Jumong, comes south with ten followers.','相傳溫祚是朱蒙之子，帶著十位臣子南下。'],'以十臣為輔翼，國號十濟','With ten ministers to help him, he called his state Sipje, "Ten Crossings".',ws('三國史記/卷23'))]});
E('gaya42','early',{y:42,approx:1},'gimhae','gaya','suro','ga',['Gaya, land of iron','鐵之國伽耶'],['Between Silla and Baekje a group of small states grows rich on iron, which they sell to Lelang and to Japan. They never unite.','新羅與百濟之間，一群小國靠鐵致富，把鐵賣到樂浪與日本，但始終沒有統一。'],
{set:'gaya:gayar',works:[W(SY,SYA,['People dance on a hill and sing to a turtle, and a golden box with six eggs comes down from heaven.','眾人在山上邊舞邊唱「龜何歌」，天上降下裝有六顆蛋的金盒。'],'龜何龜何，首其現也','Turtle, turtle, put out your head!',ws('三國遺事/卷第二'))],unc:['The year AD 42 comes from the legend.','西元 42 年出自傳說。']});
E('wei244','early',{y:244,y2:245},'hwando','han goguryeo','guanqiu','gw',['Wei burns Hwando','曹魏攻破丸都'],['Goguryeo raids the Chinese frontier once too often. The Wei general Guanqiu Jian storms its mountain capital, and a second army chases the king to the east coast. Goguryeo survives and rebuilds.','高句麗屢次侵擾邊境，曹魏將領毌丘儉攻破其山城都城，另一支軍隊將國王追到東海岸。高句麗並未滅亡，後來重建。'],
{r:[R('han','guanqiu','41.8,123.4 41.5,125.0 hwando'),R('han',['Wang Qi','王頎'],'hwando 40.3,127.4 42.6,129.6',1)],works:[W(['Records of the Three Kingdoms','《三國志》'],['Chen Shou, 3rd century','陳壽，三世紀'],['The general has his victory cut in stone. A piece of such a stele was found near Ji\'an in the early 20th century.','將軍刻石記功。二十世紀初，集安附近果然出土了一塊記功碑殘石。'],'刊丸都之山，銘不耐之城。','He carved it on the mountain of Hwando and inscribed it at the city of Bunai.',ws('三國志/卷28'))]});
E('lelang313','early',{y:313,y2:314},'wanggeom','goguryeo han','','gg fc x1 x2',['Goguryeo takes Lelang','高句麗奪取樂浪'],['Jin China is collapsing. Goguryeo takes Lelang, and Daifang to the south falls a year later. Four hundred years of Chinese commanderies in Korea are over. The Okjeo people on the Tumen were already its subjects. The Ye people of the east coast are annexed only in the early 5th century.','西晉正在崩潰，高句麗趁機取得樂浪，南邊的帶方隔年也告失守。中國郡縣在朝鮮半島四百年的歷史結束。圖們江流域的沃沮早已臣屬高句麗；東海岸的濊人則要到五世紀初才被併入高句麗。'],
{r:[R('goguryeo',['King Micheon','美川王'],'gungnae 40.0,126.0 wanggeom',1)],set:'goguryeo:pyongr,hwangr,hamr,hamn local:gangr'});
E('pyongyang371','early',371,'wanggeom','baekje goguryeo','geunchogo gogugwon','gc',['Baekje kills the king of Goguryeo','百濟攻平壤，故國原王戰死'],['King Geunchogo has brought the south-west under Baekje and trades with Jin China and Japan. He marches on Pyongyang with 30,000 men, and the king of Goguryeo is killed by an arrow.','近肖古王已將西南部納入百濟，並與東晉、倭國往來。他率三萬兵攻平壤，高句麗王中箭身亡。'],
{r:[R('baekje','geunchogo','wirye 38.3,126.1 wanggeom')],set:'baekje:chungr,jeonbukr,jeonnamr',works:[W(SG,SGA,['The chronicle of Goguryeo records its own king\'s death.','《高句麗本紀》記下自家國王之死。'],'王出師拒之，為流矢所中','The king led out his army to resist and was struck by a stray arrow.',ws('三國史記/卷18'))],unc:['How firmly Baekje held the far south-west in the 4th century is debated.','四世紀百濟對西南端的控制有多穩固，學界仍有爭論。']});
E('gwanggaeto400','early',{y:396,y2:400},'seorabeol','goguryeo silla baekje yamato gaya','gwanggaeto','gt gs x3',['Gwanggaeto marches the length of Korea','廣開土王南征'],['Gwanggaeto forces Baekje to submit in 396. In 400 he sends 50,000 men to Silla, drives out a Wa army and chases it into Gaya. Silla becomes his dependant. Silla brings the upper Nakdong valley around Sangju under its control in this period. The exact year is not recorded.','廣開土王於 396 年逼使百濟臣服，400 年又派五萬兵救援新羅，擊退倭軍並追入伽耶，新羅從此依附高句麗。新羅也在這段時期控制洛東江上游的尚州一帶，確切年份沒有記載。'],
{r:[R('goguryeo','gwanggaeto','gungnae wanggeom wirye'),R('goguryeo',['Goguryeo relief army','高句麗援軍'],'wanggeom 37.0,127.9 seorabeol gimhae',1)],set:'silla:sangr',works:[W(['Gwanggaeto Stele','廣開土王碑'],['Erected by his son in 414','其子長壽王立於 414 年'],['A stone more than six metres high in Ji\'an lists the cities he took. One damaged passage about the Wa crossing the sea has been argued over for more than a century.','集安這座六公尺多高的石碑列出他攻取的城池。其中一段關於倭人渡海的文字因碑面殘損，爭論了一百多年。'],null,null,'gs')]});
E('liaodong404','early',{y:404,y2:410},'gungnae','goguryeo','gwanggaeto','gt gg',['Masters of Liaodong','高句麗據有遼東'],['Gwanggaeto takes Liaodong from the Murong state of Later Yan and leads an army against Eastern Buyeo in 410. He dies at 39.','廣開土王從慕容氏的後燕手中奪得遼東，410 年又征討東夫餘。他三十九歲去世。'],
{r:[R('goguryeo','gwanggaeto','gungnae 41.27,123.17',1)],set:'goguryeo:liaodongr,buyeor',unc:['The exact year Goguryeo gained firm control of Liaodong is not recorded.','高句麗確實掌控遼東的年份史書沒有明載。']});
E('hanseong475','early',475,'wirye','goguryeo baekje','jangsu','js bj',['The fall of Hanseong','長壽王攻陷漢城'],['King Jangsu moved his capital to Pyongyang in 427. In 475 he takes the Baekje capital and executes its king. Baekje moves south to Ungjin. Its rule also extends down the east coast.','長壽王於 427 年遷都平壤。475 年他攻下百濟都城，處死蓋鹵王。百濟南遷熊津。高句麗的勢力也沿東海岸南下。'],
{r:[R('goguryeo','jangsu','wanggeom 38.2,126.4 wirye'),R('baekje',['Baekje court','百濟王室'],'wirye ungjin')],set:'goguryeo:hanr,gangr'});
E('ichadon527','samguk',527,'seorabeol','silla','beopheung','bh',['Silla accepts Buddhism','新羅承認佛教'],['The nobles of Silla resist the new faith. A young official named Ichadon offers to die for it, and soon afterwards King Beopheung makes Buddhism lawful.','新羅貴族反對新來的宗教。年輕官員異次頓自願殉教，不久法興王正式承認佛教。'],
{works:[W(SG,SGA,['He foretells a sign, and the witnesses are silenced.','他預言死後必有異象，果然令眾人不敢再反對。'],'血從斷處湧，色白如乳。','Blood gushed from the wound, white as milk.',ws('三國史記/卷04'))]});
E('gwansan554','samguk',{y:553,y2:554},'gwansan','silla baekje','jinheung seong','jh bj x4',['Silla keeps the Han River','新羅獨占漢江'],['Baekje and Silla win back the Han valley from Goguryeo together. Then King Jinheung takes all of it for himself. King Seong of Baekje attacks in anger and is killed at Gwansan. Silla now has its own port to China. Silla also pushes north along the east coast.','百濟與新羅聯手從高句麗手中奪回漢江流域，真興王隨後獨吞。百濟聖王憤而出兵，在管山城戰死。新羅從此有了直通中國的港口。新羅也沿東海岸向北推進。'],
{r:[R('silla','jinheung','seorabeol 36.6,128.3 37.2,127.6'),R('baekje','seong','sabi gwansan')],set:'silla:hanr,gangr'});
E('daegaya562','samguk',562,'goryeong','silla gaya','jinheung','ga jh',['The end of Gaya','伽耶滅亡'],['Geumgwan Gaya surrendered in 532. Thirty years later a surprise attack finishes Daegaya, the last strong member of the group.','金官伽耶已在 532 年降服。三十年後新羅突襲大伽耶，伽耶諸國至此全部滅亡。'],
{r:[R('silla',['Silla army','新羅軍'],'seorabeol goryeong')],set:'silla:gayar'});
E('salsu612','samguk',612,'salsu','goguryeo sui','eulji','sl sw',['The Salsu River','薩水大捷'],['Emperor Yang of Sui crosses the Liao with the largest army China had yet raised. A force of about 300,000 is lured deep towards Pyongyang, runs out of food, and is destroyed while recrossing the Salsu. Two more invasions fail, and Sui falls apart.','隋煬帝率領當時中國史上最大規模的軍隊渡過遼河，其中約三十萬人被誘至平壤附近，糧盡撤退，在渡薩水時全軍潰滅。之後兩次出兵也失敗，隋朝隨之瓦解。'],
{r:[R('sui',['Yu Zhongwen and Yuwen Shu','于仲文、宇文述'],'41.2,122.9 40.1,124.6 wanggeom',1),R('goguryeo','eulji','wanggeom salsu')],works:[W(SG,SGA,['Eulji Mundeok sends the Sui general a poem that politely tells him to go home.','乙支文德寫詩送給隋將，客氣地請他見好就收。'],'神策究天文，妙算窮地理。戰勝功既高，知足願云止。','Your divine plans fathom the heavens, your subtle reckoning exhausts the earth. You have won battles and your merit is high. Know when it is enough, and stop.',ws('三國史記/卷44'))],unc:['The figure of 300,000 men, of whom 2,700 returned, comes from the Chinese histories and is probably inflated.','「三十萬人僅二千七百人生還」出自中國史書，數字可能誇大。']});
E('seondeok632','samguk',{y:632,y2:647},'seorabeol','silla','seondeok','sd',['Queen Seondeok','善德女王'],['The first woman to rule Silla builds temples, a nine-storey pagoda and a stone tower called Cheomseongdae, usually explained as an observatory. Baekje takes about forty of her forts in 642, and her nephew Kim Chunchu goes abroad to look for allies.','新羅首位女王興建寺院、九層木塔與瞻星臺（一般認為是觀星臺）。642 年百濟奪走約四十座城，她的外甥金春秋奔走國外尋求盟友。'],
{works:[W(SY,SYA,['One line about the tower that still stands in Gyeongju.','關於慶州現存這座石塔的一句記載。'],'煉石築瞻星臺','She had stones worked and built the Star-Gazing Platform.',ws('三國遺事/卷第一'))]});
E('ansi645','samguk',645,'ansi','goguryeo tang','taizong yeon','as yk gu',['Ansi holds out','安市城之戰'],['Emperor Taizong of Tang invades in person, using Yeon Gaesomun\'s murder of the king as his reason. He takes several cities, but Ansi holds for months. Even an artificial hill built against its wall is captured by the defenders. Winter comes and he turns back.','唐太宗以淵蓋蘇文弒君為由親征，連下數城，卻在安市受阻數月。唐軍堆起的土山反被守軍奪走，嚴冬將至，只好撤兵。'],
{r:[R('tang','taizong','41.27,123.17 ansi')],works:[W(['Zizhi Tongjian','《資治通鑑》'],['Sima Guang, 1084','司馬光，1084 年成書'],['Taizong remembers the minister who always told him he was wrong.','太宗想起總是直言勸諫的魏徵。'],'魏徵若在，不使我有是行也！','If Wei Zheng were alive he would not have let me go on this campaign.',ws('資治通鑑/卷198')),W(SG,SGA,['The commander of Ansi, whose name the old histories do not give, bows to the departing emperor from the wall.','安市城主（史書未載其名）在城上向撤退的皇帝拜別。'],'城主登城拜辭，帝嘉其固守，賜縑百疋','The lord of the city climbed the wall and bowed in farewell. The emperor praised his defence and gave him a hundred bolts of silk.',ws('三國史記/卷21'))],unc:['The name Yang Manchun for the commander appears only in much later books.','城主名叫楊萬春的說法，要到很晚的書才出現。']});
E('hwangsanbeol660','samguk',{y:660,m:8},'hwangsanbeol','silla tang baekje','gyebaek yusin','hb ky',['Gyebaek\'s last stand','階伯黃山伐死戰'],['Silla and Tang attack Baekje together. The general Gyebaek meets Kim Yusin\'s 50,000 men with 5,000. He wins four fights, and falls in the fifth after two teenage Silla nobles throw away their lives to rouse their army.','新羅與唐聯手攻百濟。階伯以五千人迎戰金庾信的五萬大軍，四戰皆勝，直到新羅兩名少年貴族以死激勵全軍，才在最後一戰戰死。'],
{grp:'baekje660',r:[R('silla','yusin','seorabeol 36.4,128.0 hwangsanbeol'),R('baekje','gyebaek','sabi hwangsanbeol')],works:[W(SG,SGA,['Gyebaek kills his own wife and children so that they will not be enslaved, and tells his men to remember a king who won against greater odds.','階伯先殺死妻兒，不讓他們淪為奴婢，再以古人的例子激勵將士。'],'昔句踐以五千人破吳七十萬眾','Long ago Goujian broke Wu\'s seven hundred thousand with five thousand men.',ws('三國史記/卷47'))]});
E('sabi660','samguk',{y:660,m:8,note:null},'sabi','tang silla baekje','sudingfang yusin','bj hb',['Baekje falls','百濟滅亡'],['Su Dingfang\'s fleet comes up the Geum River while Silla arrives by land. King Uija surrenders after a few days and is taken to China with thousands of his people.','蘇定方的艦隊溯錦江而上，新羅軍由陸路抵達。義慈王數日後投降，與大批百姓一同被帶往中國。'],
{grp:'baekje660',r:[R('tang','sudingfang','37.2,122.6 37.2,125.9 baekgang sabi',1),R('silla','yusin','hwangsanbeol sabi')],set:'tang:chungr,jeonbukr,jeonnamr',works:[W(SY,SYA,['Later legend says that palace women threw themselves from a cliff above the river, now called the Rock of Falling Flowers.','後世傳說宮女從江邊懸崖投水，該處今稱「落花岩」。'],null,null,ws('三國遺事/卷第一'))]});
E('baekgang663','samguk',{y:663,m:10},'baekgang','tang silla yamato baekje','liurengui','bk',['Baekgang','白江口之戰'],['Baekje loyalists bring back a prince from Japan, and Yamato sends hundreds of ships to help. A smaller Tang fleet destroys them in four fights at the river mouth. Japan withdraws and fortifies Kyushu.','百濟遺臣從倭國迎回王子復國，倭國派出數百艘戰船支援。數量較少的唐軍艦隊在江口四戰全勝。倭國撤退，並在九州築城設防。'],
{r:[R('yamato',['Yamato fleet','倭國水軍'],'hakata 34.0,128.3 34.3,126.0 baekgang',1),R('tang','liurengui','ungjin baekgang')],works:[W(['Old Book of Tang','《舊唐書》'],['Liu Xu and others, 945','劉昫等，945 年'],['The Chinese account of the burning fleet.','中國史書描寫焚船的場面。'],'焚其舟四百艘，煙焰漲天，海水皆赤，賊眾大潰。','They burned four hundred of the ships. Smoke and flame filled the sky, the sea turned red, and the enemy broke.',ws('舊唐書/卷84'))]});
E('goguryeo668','samguk',668,'wanggeom','tang silla goguryeo','yeon','gu gg',['Goguryeo falls','高句麗滅亡'],['Yeon Gaesomun dies and his sons fight each other. One goes over to Tang. The general Li Ji takes Pyongyang with help from Silla, and Tang sets up a protectorate there.','淵蓋蘇文死後，諸子內鬥，長子投唐。唐將李勣在新羅協助下攻陷平壤，唐朝在當地設安東都護府。'],
{r:[R('tang',['Li Ji','李勣'],'41.8,123.4 40.1,124.6 wanggeom',1),R('silla',['Silla army','新羅軍'],'wirye 38.4,126.2 wanggeom')],set:'tang:pyongr,hwangr,jianr,liaodongr,hamr,hamn,buyeor',unc:['Tang rule in the far north-east was mostly nominal.','唐朝對東北邊遠地區的統治多半只是名義上的。']});
E('sillatang676','samguk',{y:675,y2:676},'maeso','silla tang','','st',['Silla drives out Tang','新羅逐唐'],['Tang means to keep the whole peninsula. Silla shelters rebels from Goguryeo, takes back the Baekje lands, and beats the Tang army at Maeso and its fleet at the mouth of the Geum. Tang moves its protectorate to Liaodong.','唐朝有意占有整個半島。新羅收容高句麗遺民、奪回百濟故地，並在買肖城擊敗唐軍，又在錦江口擊敗其水軍。唐朝將都護府遷往遼東。'],
{r:[R('silla',['Silla army','新羅軍'],'wirye maeso',1)],set:'silla:chungr,jeonbukr,jeonnamr local:pyongr',works:[W(SG,SGA,['The victory as Korea recorded it. Chinese histories tell it as a success for Tang.','朝鮮史書記為勝利，中國史書則說是唐軍得勝。'],'李謹行率兵二十萬屯買肖城，我軍擊走之，得戰馬三萬三百八十匹','Li Jinxing camped at Maeso with two hundred thousand men. Our army drove him off and took 30,380 war horses.',ws('三國史記/卷07'))]});
E('balhae698','ns',698,'dongmo','balhae tang','daejoyeong','pa',['Balhae is founded','大祚榮建立渤海'],['Dae Joyeong, a former subject of Goguryeo, leads Goguryeo and Malgal people away from Tang territory, beats off the pursuit and founds a kingdom in the north-east.','曾臣屬高句麗的大祚榮率領高句麗遺民與靺鞨人離開唐境，擊退追兵，在東北建國。'],
{r:[R('balhae','daejoyeong','41.8,123.4 43.0,126.2 dongmo',1)],set:'balhae:balhaer,hamn',unc:['Whether Dae Joyeong was of Goguryeo or Malgal origin is disputed between Korean, Chinese and Russian scholars.','大祚榮出身高句麗或靺鞨，韓、中、俄學者看法不一。']});
E('dengzhou732','ns',732,'dongmo','balhae tang silla','','pa',['Balhae raids the Tang coast','渤海跨海攻登州'],['Under its second king Balhae spreads over the old lands of Goguryeo. It sends ships to raid Dengzhou in Shandong. Tang asks Silla to attack from the south, but snow stops the army.','渤海在第二代國王時擴張到高句麗故地，並派船襲擊山東登州。唐朝請新羅從南方夾擊，新羅軍因大雪受阻。'],
{r:[R('balhae',['Zhang Wenxiu','張文休'],'40.1,124.4 38.9,121.4 37.85,120.9',1)],set:'balhae:hamr,buyeor,jianr'});
E('seokguram751','ns',751,'seorabeol','silla','','sk bg',['Bulguksa and Seokguram','佛國寺與石窟庵'],['Unified Silla is at its richest, and its border on the Taedong River has been accepted by Tang since 735. The minister Kim Daeseong begins the temple of Bulguksa and the granite grotto of Seokguram.','統一新羅國力鼎盛，大同江以南的疆界自 735 年起獲唐朝承認。宰相金大城開始興建佛國寺與花崗岩石窟庵。'],
{set:'silla:hwangr',works:[W(SY,SYA,['Kim Daeseong builds one temple for his parents in this life and the other for his parents in a former life.','相傳金大城為今生父母建佛國寺，為前世父母建石窟庵。'],null,null,ws('三國遺事/卷第五'))]});
E('jangbogo828','ns',828,'wando','silla','jangbogo','cp',['Jang Bogo rules the sea','張保皐與清海鎮'],['Jang Bogo has served as an officer in Tang and seen Koreans sold there as slaves. He returns, gets 10,000 men from the king and builds a base on Wando. For some years most trade between China, Korea and Japan passes through his hands. He is murdered in the 840s after meddling with the throne.','張保皐曾在唐朝從軍，目睹新羅人被賣為奴。他回國後獲國王撥兵萬人，在莞島設立基地，數年間中、韓、日貿易多由他掌控。840 年代因捲入王位之爭遭暗殺。'],
{r:[R('silla','jangbogo','wando 34.6,125.2 37.0,122.7',1),R('silla','jangbogo','wando 34.1,128.0 hakata',1)],works:[W(SG,SGA,['The royal annals under his Korean name, Gungbok.','新羅本紀以他的本名弓福記載。'],'以卒萬人鎮清海','With ten thousand soldiers he garrisoned Cheonghae.',ws('三國史記/卷10'))]});
E('later900','ns',{y:900,y2:901},'wansan','hubaekje taebong silla','gyeonhwon gungye','kh kq',['The Later Three Kingdoms','後三國'],['Silla\'s court can no longer collect taxes, and rebels take over the countryside. Gyeon Hwon founds Later Baekje at Wansan in 900. A year later the monk Gung Ye revives the name of Goguryeo in the north. Silla is left with the south-east.','新羅朝廷收不到稅，各地民變蜂起。900 年甄萱在完山建立後百濟；隔年僧人弓裔在北方打出高句麗的旗號。新羅只剩東南一隅。'],
{set:'hubaekje:jeonbukr,jeonnamr taebong:hanr,gangr,hwangr,chungr'});
E('wanggeon918','ns',{y:918,m:7},'songak','goryeo taebong','wanggeon gungye','tg kq',['Wang Geon founds Goryeo','王建建立高麗'],['Gung Ye has begun to call himself the Maitreya Buddha and kills his own wife and sons. His generals put the merchant\'s son Wang Geon in his place. He names his state Goryeo and makes his home town Songak the capital. He then resettles the deserted city of Pyongyang as his western capital.','弓裔自稱彌勒佛，連妻兒都殺。部將擁立海商家庭出身的王建。他定國號為高麗，並以家鄉松嶽為都。他隨後移民重建荒廢的平壤，作為西京。'],
{set:'goryeo:hanr,gangr,hwangr,chungr,pyongr'});
E('gongsan927','ns',927,'gongsan','hubaekje goryeo silla','gyeonhwon wanggeon','kh tg',['Later Baekje sacks Gyeongju','甄萱入慶州，公山之戰'],['Gyeon Hwon bursts into the Silla capital, forces the king to kill himself and puts another on the throne. Wang Geon hurries to help and is badly beaten at Gongsan. A general dies in his armour so that he can escape.','甄萱突襲新羅王京，逼死國王，另立新君。王建趕來救援，在公山慘敗，部將穿上他的盔甲代死，他才得以逃脫。'],
{r:[R('hubaekje','gyeonhwon','wansan 36.0,128.3 seorabeol gongsan'),R('goryeo','wanggeon','songak 36.7,128.2 gongsan')],works:[W(SG,SGA,['The king of Silla was at a garden party when the enemy arrived.','敵軍殺到時，新羅王正在鮑石亭宴飲。'],'王與妃嬪宗戚遊鮑石亭宴娛，不覺賊兵至','The king, his consorts and kinsmen were feasting at Poseokjeong and did not notice that the enemy had come.',ws('三國史記/卷12'))]});
E('unify936','ns',{y:935,y2:936},'illicheon','goryeo hubaekje silla','wanggeon gyeongsun gyeonhwon','tg kh pa',['Goryeo unites the peninsula','高麗統一半島'],['Gyeon Hwon is locked up by his own son, escapes and joins Wang Geon. The last king of Silla hands over his kingdom in peace in 935. A year later the old man rides with Goryeo against his son\'s army, and Later Baekje is gone. Refugees from Balhae, destroyed by the Khitan in 926, are welcomed. The Khitan now hold Liaodong and the Balhae heartland, while Jurchen groups live along the north-east coast.','甄萱被兒子囚禁，逃出後投奔王建。935 年新羅末代國王和平獻國。隔年甄萱隨高麗軍討伐自己的兒子，後百濟滅亡。926 年被契丹所滅的渤海，也有許多遺民來歸。遼東與渤海故地歸契丹，東北沿海則有女真各部散居。'],
{r:[R('goryeo','wanggeon','songak 36.8,127.2 illicheon')],set:'goryeo:gyeongr,sangr,gayar,jeonbukr,jeonnamr liao:liaodongr,jianr,buyeor,balhaer jurchen:hamr,hamn',works:[W(SG,SGA,['The crown prince of Silla objects to giving up without a fight.','新羅太子反對不戰而降。'],'豈宜以一千年社稷，一旦輕以與人','How can we give away a kingdom of a thousand years in one morning?',ws('三國史記/卷12'))]});
E('seohui993','goryeo',993,'anyung','goryeo liao','seohui','sh gk',['Seo Hui talks the Khitan out of it','徐熙談判退契丹'],['Liao invades and claims all the old land of Goguryeo. Some courtiers want to give up everything north of Pyongyang. Seo Hui goes to the enemy camp instead, and comes back with peace and with the land up to the Yalu.','遼軍入侵，聲稱高句麗舊地都歸遼所有。有朝臣主張割讓平壤以北，徐熙卻親赴敵營，不但談成和議，還取得直到鴨綠江的土地。'],
{r:[R('liao',['Xiao Sunning','蕭遜寧'],'41.2,123.1 40.1,124.6 anyung'),R('goryeo','seohui','songak wanggeom anyung')],works:[W(GS,GSA,['His answer to the claim that Goryeo came from Silla.','對方說高麗起於新羅，他這樣反駁。'],'我國即高勾麗之舊也，故號高麗，都平壤。','Our country is the old Goguryeo. That is why it is called Goryeo and has its capital at Pyongyang.',ws('高麗史/卷九十四'))]});
E('gwiju1019','goryeo',{y:1018,y2:1019},'gwiju','goryeo liao','ganggamchan','kj gk',['Gwiju','龜州大捷'],['The Khitan burned the capital in 1011. When 100,000 of them come again, the elderly Gang Gamchan dams a river and lets it loose on them, strips the country of food, and catches the retreating army at Gwiju. Only a few thousand get home. A century of peace follows.','契丹軍曾在 1011 年焚毀開京。這次十萬大軍再來，年邁的姜邯贊堵河蓄水再放水沖敵，又堅壁清野，在龜州截擊撤退的遼軍，僅數千人生還。此後和平維持約一世紀。'],
{r:[R('liao',['Xiao Paiya','蕭排押'],'40.2,124.6 39.2,126.2 songak'),R('liao',['Retreat','遼軍撤退'],'songak 39.4,125.9 gwiju'),R('goryeo','ganggamchan','39.5,125.4 gwiju')],works:[W(GS,GSA,['The wind turns in the middle of the battle.','激戰中風向突變。'],'忽風雨南來，旌旗北指，我軍乘勢奮擊','Suddenly wind and rain came from the south and the banners pointed north. Our army seized the moment and struck hard.',ws('高麗史/卷九十四'))],unc:['The Goryeosa blames the Liao general Xiao Sunning; Chinese sources name his elder brother Xiao Paiya.','《高麗史》記遼將為蕭遜寧，中國史料則為其兄蕭排押。']});
E('ninefort1107','goryeo',1107,'hamju','goryeo jurchen','yungwan','yg x5',['Yun Gwan\'s nine forts','尹瓘築九城'],['Beaten once by Jurchen horsemen, Yun Gwan trains a new army with its own cavalry and conquers the north-east coast. He builds nine forts and settles farmers there. In 1105 the island of Tamna (Jeju) had become a Goryeo district.','曾敗給女真騎兵的尹瓘訓練出一支有騎兵的新軍，征服東北沿海，修築九城並移民屯墾。南方的耽羅（濟州）則已在 1105 年改為高麗的郡。'],
{r:[R('goryeo','yungwan','songak 39.2,127.3 hamju')],set:'goryeo:hamr,jejur',unc:['Where the northernmost forts stood is disputed. Tamna (Jeju) had been made a county two years earlier.','最北邊的幾座城究竟在哪裡仍有爭論。耽羅（濟州）則已在兩年前改為郡。']});
E('forts1109','goryeo',1109,'hamju','jurchen goryeo','','yg',['The forts are handed back','歸還九城'],['The Jurchens keep attacking and promise not to raid again. The court, tired of the cost, returns the land. Six years later the same Jurchens found the Jin empire.','女真持續反攻，並承諾不再侵擾。朝廷不堪負擔，歸還土地。六年後，這支女真建立了金國。'],{set:'jurchen:hamr'});
E('jin1126','goryeo',1126,'songak','jurchen goryeo liao','','kb gk',['Goryeo accepts Jin','高麗向金稱臣'],['Jin has destroyed Liao within ten years and is about to take north China. The court at Gaegyeong decides to call itself a vassal rather than fight.','金國十年內滅遼，正要奪取華北。開京朝廷決定稱臣而不應戰。'],{set:'jurchen:liaodongr,jianr,buyeor,balhaer'});
E('myocheong1135','goryeo',{y:1135,y2:1136},'wanggeom','goryeo','myocheong kimbusik','kb',['The monk\'s revolt','妙清西京之亂'],['The monk Myocheong says the energy of the land favours Pyongyang and wants the capital moved and Jin attacked. When refused he rebels. The scholar Kim Busik starves the city out in a year.','僧人妙清以地氣為由，主張遷都平壤並北伐金國，遭拒後起兵。儒臣金富軾圍城一年，將其平定。'],
{r:[R('goryeo','kimbusik','songak wanggeom')]});
E('sagi1145','goryeo',1145,'songak','goryeo','kimbusik','ss kb',['The Samguk sagi','《三國史記》成書'],['Kim Busik presents the oldest surviving history of Korea to the king. Many of the earlier events in this atlas are known mainly through it. It was written centuries after them by a Confucian with a preference for Silla.','金富軾向國王進呈現存最早的朝鮮史書。本圖前半許多事件主要靠它流傳；但它成書於數百年後，作者是偏重新羅的儒者。'],{});
E('coup1170','goryeo',1170,'songak','goryeo','jeongjungbu','mr',['The soldiers\' coup','武臣政變'],['Officers have been mocked and slapped by civil officials for years. One night, on a royal outing, they begin to kill them. Generals run Goryeo for the next hundred years.','武官長年受文官嘲弄羞辱，某夜趁國王出遊時大開殺戒。此後一百年，高麗由武人掌權。'],
{works:[W(GS,GSA,['The order shouted in the streets of the capital.','政變者在京城街頭喊出的命令。'],'凡戴文冠者，雖胥吏，殺無遺種！','Everyone who wears a civil official\'s cap, down to the clerks: kill them all!',ws('高麗史/卷一百二十八'))]});
E('mongol1231','goryeo',{y:1231,y2:1232},'gwiju','mongol goryeo','bakseo','mi x6',['The Mongols come','蒙古入侵，龜州守城'],['The Mongol envoy has been murdered on the border, and Sartaq invades. Gwiju, under Bak Seo, beats off every siege engine, but the capital makes terms. In 1232 the court breaks them and moves to Ganghwa Island, which the horsemen cannot reach. The Mongols had by then driven Jin out of most of Manchuria.','蒙古使者在邊境遇害，撒禮塔率軍入侵。朴犀死守龜州，擋下各種攻城器械，但開京已先求和。1232 年朝廷毀約，遷往騎兵無法渡海攻打的江華島。此時蒙古已把金國逐出東北大部分地區。'],
{r:[R('mongol',['Sartaq','撒禮塔'],'40.2,124.6 gwiju 38.6,126.0 songak'),R('goryeo',['Goryeo court','高麗朝廷'],'songak ganghwa')],set:'mongol:liaodongr,jianr,buyeor,balhaer,hamn',works:[W(GS,GSA,['A Mongol officer nearly seventy years old looks at the walls of Gwiju.','一位年近七十的蒙古將領巡視龜州城後的感嘆。'],'吾結髮從軍，歷觀天下城池攻戰之狀，未嘗見被攻如此，而終不降者。','I have been a soldier since I tied up my hair and have seen cities besieged all over the world. I have never seen one attacked like this that did not surrender.',ws('高麗史/卷一百三'))]});
E('tripitaka1251','goryeo',{y:1236,y2:1251},'ganghwa','goryeo','','tk mi',['Eighty thousand woodblocks','八萬大藏經'],['The Mongols come back again and again and burn the country. The court on its island has the whole Buddhist canon carved on more than 80,000 blocks as a prayer for rescue. They are kept at Haeinsa today.','蒙古軍一再來襲，全國殘破。島上的朝廷發願刻印整部佛經，刻成八萬多塊經板祈求佛佑，如今藏於海印寺。'],{});
E('peace1259','goryeo',{y:1258,y2:1259},'ssangseong','mongol goryeo','','mi',['Peace, and the north-east is lost','與蒙古議和，雙城陷落'],['Local men in the north-east go over to the Mongols, who set up a command at Ssangseong. The last military dictator of the Choe family is killed, and the crown prince travels to submit in person.','東北有人叛投蒙古，蒙古在雙城設總管府。崔氏武人政權末代首領被殺，太子親自前往蒙古請和。'],{set:'mongol:hamr'});
E('sambyeolcho1270','goryeo',{y:1270,y2:1273},'jindo','goryeo mongol','','sb',['The Three Patrols fight on','三別抄之亂'],['The king returns to the mainland, but the elite guard refuses to disband. It holds Jindo and then Jeju until a joint Goryeo and Mongol force destroys it in 1273. In 1270 the Mongols also take over the north-west.','國王返回本土，精銳部隊「三別抄」拒絕解散，先後據守珍島與濟州，1273 年被高麗與蒙古聯軍殲滅。蒙古也在 1270 年接管西北部。'],
{r:[R('goryeo',['The Three Patrols','三別抄'],'ganghwa 36.0,125.9 jindo 33.45,126.5')],set:'mongol:pyongr'});
E('japan1274','goryeo',{y:1274,y2:1281},'hakata','mongol goryeo yamato','','mi',['Korean ships for the Mongol invasions of Japan','元軍征日'],['Goryeo has to build the ships and supply thousands of soldiers and sailors for both invasions. Both fail at Hakata Bay. Jeju is kept by the Mongols as a horse farm.','高麗被迫造船，並為兩次征日提供數千名士兵與水手。兩次都在博多灣失敗。濟州則成為元朝的牧馬場。'],
{r:[R('mongol',['Yuan and Goryeo fleet','元、高麗聯合艦隊'],'gimhae tsushima hakata')],set:'mongol:jejur'});
E('return1290','goryeo',1290,'wanggeom','goryeo mongol','','gm mi',['The north-west is returned','元朝歸還西北'],['The Yuan court gives Pyongyang and the north-west back. Goryeo kings now marry Mongol princesses and grow up in Beijing.','元朝歸還平壤與西北地區。此後高麗國王多娶蒙古公主，並在大都長大。'],{set:'goryeo:pyongr'});
E('gongmin1356','goryeo',1356,'ssangseong','goryeo mongol','gongmin yiseonggye','gm tj',['Gongmin breaks with the Yuan','恭愍王反元，收復雙城'],['While rebellion spreads in China, King Gongmin kills the pro-Mongol Gi family, drops the Yuan calendar and retakes Ssangseong after ninety-nine years. A local officer and his son, Yi Seonggye, change sides to help him.','中國各地反元起事之際，恭愍王誅殺親元的奇氏一族，停用元朝年號，並收復失去九十九年的雙城。當地將領李子春與兒子李成桂倒戈相助。'],
{r:[R('goryeo',['Yu Inu','柳仁雨'],'songak 39.0,127.2 ssangseong')],set:'goryeo:hamr'});
E('jinpo1380','goryeo',1380,'jinpo','goryeo wokou','choemuseon yiseonggye','cm tj x7',['Gunpowder against pirates','鎮浦海戰與荒山之戰'],['Pirates from Japan land hundreds of ships at the mouth of the Geum. Choe Museon, who has learned to make gunpowder, burns them with cannon. Yi Seonggye destroys the stranded raiders in the hills. In the south, Choe Yeong had already put down the Mongol herdsmen of Jeju in 1374.','倭寇數百艘船停泊錦江口。學會製造火藥的崔茂宣以火砲將其焚毀，李成桂則在山區殲滅失去退路的倭寇。南方的濟州，則在 1374 年由崔瑩平定島上的蒙古牧民。'],
{r:[R('wokou',['Pirate fleet','倭寇船隊'],'34.2,129.0 34.2,126.0 jinpo',1),R('goryeo','yiseonggye','wansan 35.45,127.6',1)],set:'goryeo:jejur'});
E('wihwado1388','goryeo',{y:1388,m:6},'wihwa','goryeo ming','yiseonggye choeyeong','wh tj x8 x9',['The army turns round','威化島回軍'],['Ming claims the north-east, and General Choe Yeong orders an attack on Liaodong. Yi Seonggye gives four reasons against it and is sent anyway. On an island in the flooded Yalu he turns his army back, marches on the capital and takes power. Ming had won Liaodong in 1387, when its Yuan commander surrendered. Farther north the Jurchen groups are no longer under Yuan rule, and in 1388 Ming sends envoys to win them over.','明朝聲稱東北土地歸其所有，崔瑩主張進攻遼東。李成桂提出四項反對理由，仍被派去出征。他在鴨綠江暴漲中的威化島掉頭回師，攻入京城奪權。明朝在 1387 年隨元將投降而取得遼東；更北邊的女真各部脫離元朝統治，明朝在 1388 年派使者前去招撫。'],
{r:[R('goryeo','yiseonggye','songak wanggeom wihwa'),R('joseon','yiseonggye','wihwa 39.6,125.5 songak')],set:'ming:liaodongr,jianr jurchen:hamn,buyeor,balhaer',works:[W(GS,GSA,['The four reasons, as recorded by historians working for his descendants.','四項理由，由他子孫朝代的史官記錄。'],'今者出師有四不可：以小逆大，一不可；夏月發兵，二不可；擧國遠征，倭乘其虛，三不可；時方暑雨，弓弩膠解，大軍疾疫，四不可。','There are four reasons not to march. A small state should not attack a great one. Troops should not be raised in summer. If the whole country goes to war, the pirates will use our absence. It is hot and wet, the glue of the bows will melt and the army will fall sick.',ws('高麗史/卷一百三十七'))]});
E('joseon1392','joseon',{y:1392,m:8},'songak','joseon goryeo','yiseonggye mongju','tj cj',['Joseon begins','朝鮮開國'],['Jeong Mongju, the most respected minister of Goryeo, will not support a new dynasty and is murdered by men sent by Yi Seonggye\'s son. In August Yi takes the throne. Two years later the capital moves to Hanyang, today\'s Seoul.','高麗重臣鄭夢周不肯支持改朝換代，被李成桂之子派人殺害。8 月李成桂即位，兩年後遷都漢陽，即今首爾。'],
{r:[R('joseon',['The court moves in 1394','1394 年遷都'],'songak hanyang')],set:'joseon:pyongr,hwangr,hamr,gangr,hanr,chungr,jeonbukr,jeonnamr,sangr,gyeongr,gayar,jejur',works:[W(['"Song of a Loyal Heart" (Dansimga)','〈丹心歌〉'],['Attributed to Jeong Mongju','相傳為鄭夢周所作'],['He is said to have answered an invitation to change sides with this short poem: even if he died a hundred times, his heart for his lord would not change.','相傳對方以詩勸他歸順，他以此詩作答：即使死上一百次，對君主的赤誠也不會改變。'],'一片丹心寧有改理也歟','How could this one red heart ever change?',ws('丹心歌'))]});
E('tsushima1419','joseon',{y:1419,m:7},'tsushima','joseon wokou','sejong','oi',['The Tsushima expedition','己亥東征'],['A fleet of 227 ships lands on Tsushima to end the pirate raids. The fighting is brief and costly. Trade treaties with the island\'s lord do more to stop piracy than the battle did.','227 艘船登陸對馬，掃蕩倭寇。戰事短暫而損失不小，之後與島主訂立的貿易協定，比這場仗更有效地減少了海盜。'],
{r:[R('joseon',['Yi Jongmu','李從茂'],'34.8,128.6 tsushima')]});
E('sixposts1434','joseon',{y:1434,y2:1449},'hoeryong','joseon jurchen','kimjongseo sejong','kc sj',['The border reaches the Tumen','開拓六鎮'],['Sejong sends Kim Jongseo to build six garrison towns on the Tumen River and moves farmers there. Together with new posts on the upper Yalu, this gives Korea the northern border it has today.','世宗派金宗瑞在圖們江沿岸設置六鎮並移民實邊，加上鴨綠江上游的四郡，奠定了今日朝鮮半島北部的疆界。'],
{r:[R('joseon','kimjongseo','hanyang hamju hoeryong')],set:'joseon:hamn'});
E('hangul1446','joseon',{y:1446,m:10},'hanyang','joseon','sejong','hn sj',['An alphabet for the people','訓民正音頒布'],['King Sejong publishes an alphabet of 28 letters, whose shapes show how the mouth forms each sound. Scholars at court object that it will cut Korea off from Chinese learning.','世宗大王頒布二十八個字母，字形依發音時口腔的形狀設計。朝中學者反對，認為會使朝鮮脫離中華文化。'],
{works:[W(['Hunminjeongeum','《訓民正音》'],['King Sejong, 1446','朝鮮世宗，1446 年'],['The king\'s own preface.','國王親自寫的序文。'],'國之語音，異乎中國，與文字不相流通，故愚民有所欲言，而終不得伸其情者多矣。予為此憫然，新制二十八字，欲使人人易習，便於日用耳。','The sounds of our language differ from China\'s and do not fit its characters. So many simple people have something to say and cannot express it. I am sorry for this and have made twenty-eight new letters, wishing only that everyone may learn them easily and use them every day.',ws('訓民正音'))]});
E('sejo1455','joseon',{y:1453,y2:1456},'hanyang','joseon','sejo kimjongseo','so kc',['An uncle takes the throne','世祖篡位與死六臣'],['Sejong\'s second son kills Kim Jongseo and in 1455 makes his twelve-year-old nephew King Danjong step down. Six officials who plot to bring the boy back are executed and later honoured as the Six Martyred Ministers.','世宗次子首陽大君殺害金宗瑞，1455 年逼年幼的姪兒端宗讓位。密謀復辟的六位官員遭處死，後世尊為「死六臣」。'],{});
E('purges1498','joseon',{y:1498,y2:1519},'hanyang','joseon','yeonsan','yn',['The literati purges','士禍'],['Factions at court destroy each other\'s scholars in repeated purges. Two of them come under Yeonsangun, who turns the national academy into a pleasure ground and is deposed in 1506.','朝廷派系反覆整肅對方的士人。其中兩次發生在燕山君時期，他把成均館變成遊樂場所，1506 年被廢黜。'],{});
E('envoys1590','joseon',{y:1590,y2:1591},'hanyang','joseon japan','hideyoshi','iw',['A warning nobody agrees on','通信使與鳥銃'],['Hideyoshi has united Japan and wants passage through Korea to attack Ming. Korean envoys visit him and come home with opposite reports, one expecting war and one not. Tsushima has already sent the court a few muskets, which are put into store.','豐臣秀吉統一日本，想借道朝鮮攻明。朝鮮使者見過他後，兩人回報卻完全相反，一說必有戰事，一說不會。對馬先前送來的火繩槍則被收進倉庫。'],
{r:[R('joseon',['Korean envoys','朝鮮通信使'],'hanyang busan tsushima hakata',1)],works:[W(JB,JBA,['The war minister remembers the muskets.','柳成龍事後回想這批火槍。'],'我國之有鳥銃始此','This was how muskets first came to our country.',ws('懲毖錄/卷一'))]});
E('busan1592','imjin',{y:1592,m:5,d:24},'busan','japan joseon','konishi songsanghyeon hideyoshi','bs dn iw',['The landing at Busan','日軍登陸，釜山、東萊陷落'],['On 23 May some 700 ships bring Konishi Yukinaga\'s vanguard to Busan. The fort falls next morning. At Dongnae the magistrate Song Sanghyeon refuses to let the army pass, and dies in his official robes.','5 月 23 日，約七百艘船載著小西行長的先鋒抵達釜山，隔天清晨城破。東萊府使宋象賢拒絕讓路，身著朝服殉城。'],
{grp:'y1592',r:[R('japan','konishi','nagoya tsushima busan dongnae')],set:'japan:gayar,kyushur,tsushimar',works:[W(JB,JBA,['Song Sanghyeon stays in his seat to the end, and the Japanese give him a burial.','宋象賢端坐受刃，日軍敬佩他的氣節，為他收葬。'],'象賢堅坐，受刃而死','Sanghyeon sat firm, took the blade and died.',ws('懲毖錄/卷一'))]});
E('chungju1592','imjin',{y:1592,m:6,d:7},'tangeum','japan joseon','sinrip konishi','cg iw',['Chungju, and the road to Seoul','彈琴臺之戰，漢城失守'],['Sin Rip, Korea\'s best cavalry general, passes up a mountain gap that he could have held and fights with a river at his back, on rice fields where horses sink. Musket fire destroys his army. The king flees north, and Seoul falls on 12 June.','朝鮮最負盛名的騎兵將領申砬放棄可守的鳥嶺，背水布陣，戰馬卻陷在水田裡，全軍被火槍擊潰。國王北逃，6 月 12 日漢城失守。'],
{grp:'y1592',r:[R('japan','konishi','dongnae 36.4,128.2 tangeum hanyang'),R('japan','kato','busan seorabeol tangeum hanyang'),R('joseon',['King Seonjo','宣祖'],'hanyang songak wanggeom')],set:'japan:gyeongr,sangr,chungr,hanr',works:[W(JB,JBA,['Ryu Seongnyong describes the ground that Sin Rip chose.','柳成龍描述申砬選的戰場。'],'其地左右多稻田，水草交雜，不便馳驅。','On both sides were rice fields full of water and weeds, bad ground for horses.',ws('懲毖錄/卷一'))]});
E('okpo1592','imjin',{y:1592,m:6,d:16},'okpo','joseon japan','yisunsin wongyun','ok ys',['Yi Sunsin\'s first victory','玉浦海戰'],['Four days after Seoul falls, Admiral Yi Sunsin of Left Jeolla surprises Japanese ships looting at Okpo and burns more than twenty. He loses none.','漢城失守四天後，全羅左水使李舜臣突襲在玉浦劫掠的日本船隊，焚毀二十多艘，自己一艘未失。'],
{grp:'y1592',r:[R('joseon','yisunsin','34.74,127.74 34.72,128.4 okpo')]});
E('sacheon1592','imjin',{y:1592,m:7,d:8},'sacheon','joseon japan','yisunsin','sc tu',['The turtle ship','泗川海戰，龜船初戰'],['Yi lures the enemy out by pretending to flee, then sends in a ship with a covered and spiked deck and guns on every side.','李舜臣佯裝撤退誘敵出港，再派出覆有甲板、插滿尖刺、四面架砲的龜船衝入敵陣。'],
{grp:'y1592',r:[R('joseon','yisunsin','34.74,127.74 sacheon')],works:[W(JB,JBA,['A description by a man who knew the admiral from childhood.','柳成龍自幼認識李舜臣，這是他對龜船的描述。'],'舜臣創造龜船，以板鋪其上，其形穹窿如龜','Sunsin created the turtle ship. Planks covered the top, and its shape was arched like a turtle.',ws('懲毖錄/卷一'))],unc:['Earlier records mention a "turtle ship" in 1413. Whether Yi\'s ships had iron plates is not proved.','1413 年已有「龜船」的記載；李舜臣的龜船是否包覆鐵甲並無確證。']});
E('pyongyang1592','imjin',{y:1592,m:7},'wanggeom','japan joseon','konishi kato','iw',['From Pyongyang to the Tumen','日軍占平壤、咸鏡道'],['Konishi takes Pyongyang in July, and the king reaches the Yalu and begs Ming for help. Kato Kiyomasa turns north-east and captures two princes near the Tumen River.','7 月小西行長攻下平壤，國王逃到鴨綠江邊，向明朝求援。加藤清正轉向東北，在圖們江附近俘虜兩位王子。'],
{grp:'y1592',r:[R('japan','konishi','hanyang songak wanggeom'),R('japan','kato','songak 39.2,127.3 hamju hoeryong')],set:'japan:hwangr,gangr,pyongr,hamr,hamn',unc:['The north-west beyond Pyongyang stayed Korean, though the map colours the whole region.','平壤以北仍在朝鮮手中，本圖以整區上色。']});
E('hansan1592','imjin',{y:1592,m:8,d:14},'hansan','joseon japan','yisunsin wongyun','hs ys',['Hansan Island','閑山島大捷'],['Yi draws the Japanese fleet out of a narrow strait into open water and closes round it in a crescent, the "crane wing". Forty-seven ships are sunk and twelve taken. The Japanese army in Pyongyang will get no supplies by sea.','李舜臣把日本艦隊從狹窄水道引到外海，以「鶴翼陣」合圍，擊沉四十七艘、俘獲十二艘。平壤的日軍從此得不到海路補給。'],
{grp:'y1592',r:[R('joseon','yisunsin','34.72,128.1 hansan'),R('japan',['Wakisaka Yasuharu','脇坂安治'],'35.1,128.7 34.87,128.48 hansan')],works:[W(JB,JBA,['Ryu Seongnyong thought this battle saved the country, because the enemy could no longer advance by land and sea together.','柳成龍認為此役使日軍無法水陸並進，保住了國家，連遼東、天津也免於震動。'],'皆此一戰之功','All this was the work of that one battle.',ws('懲毖錄/卷一'))]});
E('jinju1592','imjin',{y:1592,m:11},'jinju','joseon japan','kimsimin','jj',['Jinju holds','第一次晉州之戰'],['Kim Simin defends Jinju with fewer than 4,000 men against some 20,000 or more. Volunteers led by Gwak Jaeu light torches on the hills at night. The Japanese give up after six days. Kim dies of his wound.','金時敏以不到四千人守晉州，對抗兩萬多日軍。郭再祐率領的義兵在夜間舉火把聲援。六天後日軍撤退，金時敏傷重去世。'],
{grp:'y1592',r:[R('japan',['Hosokawa Tadaoki and others','細川忠興等'],'gimhae jinju')]});
E('pyongyang1593','imjin',{y:1593,m:2,d:8},'wanggeom','ming joseon japan','lirusong konishi','py',['Ming retakes Pyongyang','明軍收復平壤'],['Li Rusong crosses the frozen Yalu with some 40,000 men and heavy cannon. With Korean troops and warrior monks he storms Pyongyang in three days. Konishi slips away at night over the river ice.','李如松率約四萬人攜重砲渡過結冰的鴨綠江，會同朝鮮軍與僧兵，三天攻下平壤。小西行長趁夜踏冰渡江撤退。'],
{r:[R('ming','lirusong','40.6,123.6 wihwa wanggeom'),R('japan','konishi','wanggeom songak hanyang')],set:'joseon:pyongr,hwangr,hamr,hamn,gangr'});
E('byeokje1593','imjin',{y:1593,m:2,d:27},'byeokje','japan ming','lirusong','bw',['Byeokjegwan','碧蹄館之戰'],['Li Rusong rides ahead of his guns towards Seoul and runs into a much larger Japanese army in a narrow, muddy valley. He barely escapes and pulls back to Pyongyang.','李如松丟下砲兵急進漢城，在狹窄泥濘的谷地遭遇人數占優的日軍，險些喪命，之後退回平壤。'],
{r:[R('ming','lirusong','songak byeokje'),R('japan',['Kobayakawa Takakage','小早川隆景'],'hanyang byeokje')]});
E('haengju1593','imjin',{y:1593,m:3,d:14},'haengju','joseon japan','gwonyul','hj',['Haengju','幸州大捷'],['Gwon Yul holds a wooden fort on the Han River against nine assaults in one day, with arrows, stones and rocket carts. In May the hungry Japanese leave Seoul and fall back to the south coast.','權慄據守漢江邊的木柵山城，靠弓箭、石塊與火車（多管火箭車）一天內擊退九次進攻。5 月，缺糧的日軍撤出漢城，退守南部沿海。'],
{r:[R('japan',['Ukita Hideie','宇喜多秀家'],'hanyang haengju')]});
E('seoul1593','imjin',{y:1593,m:5},'hanyang','japan joseon ming','konishi','iw',['Seoul is empty, and talks begin','日軍撤出漢城，開始議和'],['Ming and Japanese envoys negotiate for more than three years, and each side is told what it wants to hear. In Korea there is famine.','中日使者談判三年多，各自向上隱瞞真相。朝鮮則陷入大饑荒。'],
{r:[R('japan',['Japanese army','日軍'],'hanyang 36.4,128.2 ulsan')],set:'joseon:hanr,chungr,sangr,gyeongr',works:[W(JB,JBA,['What Ryu Seongnyong saw.','柳成龍親眼所見。'],'至父子夫婦相食，暴骨如莽。','It came to fathers and sons, husbands and wives eating one another. Bones lay about like grass.',ws('懲毖錄/卷二'))]});
E('jinju1593','imjin',{y:1593,m:7},'jinju','japan joseon','kato','jj iw',['The second siege of Jinju','第二次晉州之戰'],['Hideyoshi orders revenge for the defeat of 1592. More than 90,000 men take Jinju and kill almost everyone inside. Then most of them go home, leaving garrisons in coastal castles.','秀吉下令報前一年之仇，九萬多日軍攻下晉州，城內軍民幾乎全數被殺。之後主力回國，只在沿海倭城留兵駐守。'],
{r:[R('japan','kato','busan gimhae jinju')],works:[W(['Tale of Nongae','論介傳說'],['Told since the 17th century','十七世紀起流傳'],['A young entertainer named Nongae embraces a Japanese officer on a rock above the river and jumps, taking him with her.','相傳藝妓論介在江邊巨石上抱住一名日本武將，一同投江而死。'],null,null,'jj')]});
E('chilcheon1597','imjin',{y:1597,m:8,d:28},'chilcheon','japan joseon','wongyun yisunsin','cc',['The Korean fleet is lost','漆川梁慘敗'],['Talks have failed and the Japanese return. Yi Sunsin has been arrested after a Japanese double agent\'s trick and reduced to the ranks. His rival Won Gyun is pushed into attacking and loses nearly the whole fleet, and his life, in a night raid.','議和破裂，日軍再度入侵。李舜臣因日方反間計被捕，貶為士卒。接任的元均被迫出戰，在夜襲中幾乎喪失整支艦隊，自己也送命。'],
{grp:'y1597',r:[R('joseon','wongyun','hansan 35.0,128.95 chilcheon'),R('japan',['Todo Takatora and others','藤堂高虎等'],'busan chilcheon')]});
E('namwon1597','imjin',{y:1597,m:9},'namwon','japan ming joseon','','nw',['Namwon falls','南原陷落'],['With no fleet in the way the Japanese overrun Jeolla for the first time. The garrison at Namwon is wiped out. Noses of the dead are cut off, salted and sent to Kyoto as proof of kills. The Ming army stops the advance at Jiksan in October.','少了水軍阻擋，日軍首次攻入全羅道，南原守軍全軍覆沒。日軍割下死者鼻子，以鹽醃漬送往京都報功。10 月明軍在稷山擋住日軍北進。'],
{grp:'y1597',r:[R('japan',['Ukita Hideie','宇喜多秀家'],'sacheon namwon wansan 36.9,127.2')],set:'japan:jeonbukr,jeonnamr'});
E('myeongnyang1597','imjin',{y:1597,m:10,d:26},'myeongnyang','joseon japan','yisunsin','mn ys',['Thirteen ships','鳴梁海戰'],['Yi Sunsin is given back his command and finds about a dozen ships. He waits in a strait where the tide races and turns, and with 13 ships breaks a fleet of more than 130. The Japanese do not reach the Yellow Sea.','李舜臣復職，手中只剩十多艘船。他選在潮流湍急、流向會逆轉的海峽迎戰，以 13 艘擊退 130 多艘敵艦，日軍始終無法進入黃海。'],
{grp:'y1597',zoom:[0.6,0.85],r:[R('japan',['Kurushima Michifusa and others','來島通總等'],'34.45,126.6 myeongnyang'),R('joseon','yisunsin','34.6,126.2 myeongnyang')],set:'joseon:jeonbukr,jeonnamr',works:[W(['War Diary (Nanjung ilgi)','《亂中日記》'],['Yi Sunsin, 1592–1598','李舜臣，1592–1598 年'],['On the eve of battle he told his captains that those who seek death will live and those who seek life will die.','他在戰前對部將說，抱必死決心的人能活，貪生的人反而會死。'],null,null,ws('亂中日記'))]});
E('ulsan1598','imjin',{y:1598,m:2},'ulsan','japan ming joseon','kato','ul',['Kato starves at Ulsan','蔚山之戰'],['More than 40,000 Ming and Korean soldiers besiege Kato Kiyomasa in an unfinished castle in midwinter. The defenders eat paper and mud. A relief army arrives just in time.','四萬多明、朝聯軍在隆冬圍攻加藤清正所守、尚未完工的蔚山城。守軍餓到吃紙吞泥，援軍及時趕到才解圍。'],
{r:[R('ming',['Yang Hao and Ma Gui','楊鎬、麻貴'],'seorabeol ulsan'),R('japan',['Mori Hidemoto','毛利秀元'],'busan ulsan')]});
E('noryang1598','imjin',{y:1598,m:12,d:16},'noryang','joseon ming japan','yisunsin chenlin','nr ys',['Noryang: the last battle','露梁海戰，李舜臣戰死'],['Hideyoshi has died in September and the army is ordered home. Yi Sunsin and the Ming admiral Chen Lin attack the fleet coming to fetch Konishi. They destroy some 200 ships before dawn. A bullet hits Yi in the chest. The war is over, and Korea is in ruins.','秀吉在 9 月去世，日軍奉命撤退。李舜臣與明將陳璘截擊前來接應小西行長的艦隊，在黎明前擊毀約兩百艘船，李舜臣胸部中彈身亡。戰爭結束，朝鮮滿目瘡痍。'],
{r:[R('japan',['Shimazu Yoshihiro','島津義弘'],'sacheon noryang'),R('joseon','yisunsin','34.85,127.6 noryang'),R('ming','chenlin','34.8,127.65 34.93,127.8')],set:'joseon:gayar',works:[W(JB,JBA,['His last words. His nephew keeps the drum beating and gives orders in his name.','他的遺言。姪子隱瞞死訊，以他的名義繼續督戰。'],'戰方急，慎勿言我死。','The battle is at its height. Do not tell anyone that I am dead.',ws('懲毖錄/卷二'))]});
A.events.forEach(e=>{if('note' in e.date)delete e.date.note});
A.events.sort((a,b)=>A.phases.findIndex(p=>p.id===a.ph)-A.phases.findIndex(p=>p.id===b.ph)||a.date.y-b.date.y);
A.intro=[['Korea has two old histories of its own early kingdoms, written in 1145 and in the late 13th century, long after the events. This story checks them against Chinese records, inscriptions and archaeology.','朝鮮半島有兩部記載早期王國的史書，分別寫於 1145 年與十三世紀後期，距離事件已久。這個故事把它們與中國史料、碑刻和考古互相對照。'],['Older still is the legend of Dangun, son of a god and a bear-woman, who is said to have founded Joseon more than 2,000 years before Christ. It first appears in the Samguk yusa and is not placed on the map.','更早還有檀君神話：天神之子與熊女所生的檀君，在西元前兩千多年建立朝鮮。這則故事最早見於《三國遺事》，因此沒有放上地圖。']];
A.caveats=[['Regions follow river basins and modern provinces, and each has one owner at a time. Early borders are rough guesses.','區域依河流流域與現代道界劃分，同一時間只標一個控制者；早期疆界只是大致推測。'],['Dates are given in the Western calendar. For the Imjin War, Korean and Japanese sources use lunar dates that differ by about a month.','日期採西曆。壬辰倭亂的朝鮮、日本史料使用農曆，約相差一個月。'],['Army and casualty figures come from the old sources and are often exaggerated.','兵力與傷亡數字出自古代史料，常有誇大。'],['The sea east of Korea is called the East Sea in Korea and the Sea of Japan in Japan. Both names are shown.','半島東側海域，韓國稱東海，日本稱日本海，本圖兩者並列。'],['Quotations are in the original classical Chinese, the written language of old Korea, and were checked against a digital text. The English versions are this atlas\'s own translations.','引文為漢文原文（古代朝鮮的書面語），已與電子版全文核對；英文為本圖自行翻譯。']];
A.power={title:['How did Korea survive between giants?','夾在強鄰之間，朝鮮如何存續？'],body:[['Mountains, winter and walled towns made invasion slow. Sui, Tang, the Khitan and the Mongols all lost armies to distance and hunger.','山地、嚴冬與城池拖慢了入侵者。隋、唐、契丹與蒙古都曾因補給線過長而損兵折將。'],['When fighting could not win, kings bargained: they paid tribute, took a foreign calendar and kept their own government. In 1592 neither walls nor diplomacy worked, and the navy made the difference.','打不贏時就談判：朝貢、奉對方年號，換取自主治理。1592 年城池與外交都失靈，是水軍扭轉了局面。']]};
