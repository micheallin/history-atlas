const TJ=['Zizhi Tongjian','《資治通鑑》'],TJA=['Sima Guang, 1084','司馬光，1084 年成書'],XW=['New History of the Five Dynasties','《新五代史》'],XWA=['Ouyang Xiu, 11th century','歐陽修，十一世紀'],JW=['Old History of the Five Dynasties','《舊五代史》'],JWA=['Xue Juzheng and others, 974','薛居正等，974 年'];
A.meta={id:'wudai',title:['Five Dynasties and Ten Kingdoms Atlas','五代十國地圖'],short:['Five Dynasties','五代十國'],sub:['From the end of Tang to the eve of Song (907–959): five short dynasties in the north, about ten kingdoms around them, and the Khitan at the gate','從唐亡到宋興前夕（907–959）：中原五個短命王朝、周圍十來個國家，以及北方崛起的契丹'],accent:'#8a5a2f'};
A.map={geo:'eastasia',bbox:[17,53,84,134],gridStep:5,focusSpan:[7,9.5],views:{all:{n:['All','全圖'],bbox:[18,49,88,131]},north:{n:['Central Plains and the north','中原與北方'],bbox:[33,43.5,105,124]},south:{n:['South','南方'],bbox:[20,33,100,122]},ne:{n:['North-east','東北'],bbox:[34,49,113,131]}},
labels:[{ll:[35,123.2],n:['Yellow Sea','黃海'],k:'sea'},{ll:[28.6,124],n:['East China Sea','東海'],k:'sea'},{ll:[20,115.5],n:['South China Sea','南海'],k:'sea'},{ll:[30.25,116.6],n:['Yangtze','長江'],k:'river'},{ll:[37,110.6],n:['Yellow River','黃河'],k:'river'},{ll:[33.0,117.2],n:['Huai River','淮河'],k:'river'}]};
A.traditions={hist:{n:['History','史實'],short:['History','史實'],c:'#2f6f8f',d:['Based on English Wikipedia and on the Song-period histories. Quotations from those histories are shown separately and were checked word for word.','以英文維基百科與宋代所修史書為主。史書原文另外列出，並已逐字核對。']}};
A.phases=[{id:'liang',c:'#a3842c',n:['Liang against Jin','梁晉爭霸'],span:['907–923','907–923']},{id:'tang',c:'#c0452f',n:['Later Tang','後唐'],span:['923–934','923–934']},{id:'khitan',c:'#3d6fb0',n:['The Khitan shadow','契丹壓境'],span:['936–947','936–947']},{id:'zhou',c:'#2e8b57',n:['Later Zhou turns the tide','後周奮起'],span:['951–959','951–959']}];
A.groups={huaixi:['Later Zhou against Southern Tang','後周攻南唐']};
F(`liang #a8742c 梁 | Zhu clan (Later Liang) | 朱氏（後梁） | Later Liang | 後梁
jin #44546a 晉 | Li clan of the Shatuo (Jin, then Later Tang) | 沙陀李氏（晉、後唐） | Jin / Later Tang | 晉／後唐
hjin #7a4b8a 晉 | Shi clan (Later Jin) | 石氏（後晉） | Later Jin | 後晉
han #b0506a 漢 | Liu clan (Later Han, then Northern Han) | 劉氏（後漢、北漢） | Later / Northern Han | 後漢／北漢
zhou #c0392b 周 | Guo and Chai clans (Later Zhou) | 郭氏、柴氏（後周） | Later Zhou | 後周
liao #3d6fb0 遼 | Yelü clan (Khitan Liao) | 耶律氏（契丹遼） | Khitan | 契丹
yan #5c8a3a 燕 | Liu clan (Yan) | 劉氏（燕） | Yan | 燕
zhao #9c8f5a 趙 | Zhao and Dingzhou governors | 成德（趙）、義武兩鎮 | Zhao and Ding | 趙、定
qi #7a4b2a 岐 | Li Maozhen (Qi) | 李茂貞（岐） | Qi | 岐
shu #7f9a4a 蜀 | Wang clan (Former Shu) | 王氏（前蜀） | Former Shu | 前蜀
hshu #5f8a5f 蜀 | Meng clan (Later Shu) | 孟氏（後蜀） | Later Shu | 後蜀
wu #6d8f3a 吳 | Yang clan (Wu) | 楊氏（吳） | Wu | 吳
ntang #4f9a8a 唐 | Li clan (Southern Tang) | 李氏（南唐） | Southern Tang | 南唐
wuyue #5fa0b8 吳越 | Qian clan (Wuyue) | 錢氏（吳越） | Wuyue | 吳越
chu #c2553f 楚 | Ma clan (Chu) | 馬氏（楚） | Chu | 楚
min #d08a3f 閩 | Wang clan (Min) | 王氏（閩） | Min | 閩
nhan #9a5a7f 漢 | Liu clan (Southern Han) | 劉氏（南漢） | Southern Han | 南漢
small #a59f94 | Small powers (Jingnan, Hunan, Quanzhou) | 小勢力（荊南、湖南、清源軍） | Small powers | 小勢力
xia #b8860b 夏 | Li clan of Xiazhou (Tangut) | 夏州李氏（党項） | Xiazhou Tanguts | 夏州党項
bohai #6f8f7f 渤海 | Balhae | 渤海國 | Balhae | 渤海
korea #c48a6a | Silla, Later Baekje and Taebong | 新羅、後百濟、泰封 | Later Three Kingdoms of Korea | 朝鮮後三國
goryeo #a8452e 高麗 | Goryeo | 高麗
viet #9a7a3a 交 | Tĩnh Hải (northern Vietnam) | 靜海軍（交州） | Tĩnh Hải | 靜海軍
nanzhao #8f8a4a | Successors of Nanzhao | 南詔後繼諸國（大長和等）
dali #6d8f6a 大理 | Duan clan (Dali) | 段氏（大理） | Dali | 大理
tibet #7a5b8a | Tibetan, Uyghur and other local powers | 吐蕃、回鶻與歸義軍等 | Western powers | 西方諸部
steppe #8f8f7a | Steppe tribes | 草原諸部`);
REG(`kaifeng liang 1.3 34.6,114.3 34.8,114.3 34.0,113.6 35.4,114.6 34.2,115.6 | Kaifeng region | 開封一帶
luoyang liang 1.2 34.3,111.9 34.7,112.4 33.8,111.6 34.6,111.0 | Luoyang region | 洛陽一帶
weibo liang 1.1 36.5,115.4 36.3,115.2 36.1,114.4 36.7,116.0 | Weibo | 魏博
zhending zhao 1.1 38.2,115.0 38.1,114.6 38.5,115.0 37.7,115.6 | Zhenzhou and Dingzhou | 鎮州、定州
yanyun yan 1.6 40.0,116.6 39.9,116.4 39.8,118.6 40.6,115.6 38.6,116.8 | Youzhou (Beijing) | 幽州（燕京）
yunzhou jin 1.6 40.2,113.0 40.1,113.3 40.6,111.8 39.4,113.2 | Yunzhou (Datong) | 雲州（大同）
hedong jin 1.4 37.5,112.3 37.9,112.5 36.6,112.4 38.4,111.6 | Hedong (Taiyuan) | 河東（太原）
guanzhong liang 1.2 34.5,109.2 34.3,109.0 35.0,109.8 | Chang'an region | 長安一帶
shaanbei qi 1.3 36.4,109.0 36.6,109.5 36.0,107.8 37.0,110.0 | Northern Shaanxi | 陝北
qinlong qi 1.3 34.7,106.2 34.6,105.7 34.5,107.4 35.4,106.2 34.4,104.6 | Fengxiang and Qinzhou | 鳳翔、秦州
xingqing xia 1.8 38.4,107.4 38.5,106.3 37.9,108.6 39.6,107.8 40.6,107.2 37.6,106.0 | Xiazhou and Lingzhou | 夏州、靈州
hexi tibet 1.9 39.2,99.8 37.9,102.6 38.9,100.5 39.8,98.5 40.1,95.0 | Hexi Corridor | 河西走廊
hehuang tibet 1.4 36.2,102.2 36.6,101.8 35.6,103.2 36.0,100.8 | Hehuang | 河湟
shandong liang 1.8 36.3,118.2 36.7,118.4 36.0,116.6 37.2,120.8 35.2,117.6 | Shandong | 山東
huaibei liang 1.3 33.6,117.0 34.2,117.2 33.6,116.2 33.8,118.8 33.0,114.6 | North of the Huai | 淮北
huainan wu 1.4 32.1,118.0 32.6,116.8 31.8,117.3 32.4,119.4 33.0,119.8 31.2,115.8 | Huainan | 淮南
jingxi liang 1.3 32.3,112.1 32.0,112.1 32.9,112.5 32.6,110.6 31.7,113.4 | Xiangyang | 襄陽
jinghu small 1.2 30.3,112.2 30.4,112.2 30.6,110.9 | Jingnan (Jiangling) | 荊南（江陵）
ezhou wu 1.1 30.4,114.3 30.6,114.2 29.9,114.6 | Ezhou | 鄂州
hunan chu 1.9 27.6,112.0 28.2,112.9 26.9,112.6 27.6,110.0 29.2,111.6 25.8,112.6 | Hunan | 湖南
jiangnan wu 1.4 31.2,118.6 32.0,118.8 30.4,117.6 31.8,120.0 | Jiangnan (Nanjing) | 江南（金陵）
liangzhe wuyue 1.5 29.8,120.4 30.3,120.2 31.3,120.7 29.9,121.6 28.6,120.8 29.0,119.4 | Liangzhe (Hangzhou) | 兩浙（杭州）
jiangxi wu 1.8 27.8,115.6 28.7,115.9 27.1,115.0 29.4,116.4 25.9,115.0 | Jiangxi | 江西
fujian min 1.7 26.0,118.2 26.1,119.3 24.9,118.6 26.8,118.0 | Fujian | 福建
guangdong nhan 2.0 23.6,113.6 23.1,113.3 24.6,113.6 23.6,116.4 22.2,111.6 | Guangdong | 廣東
guangxin chu 1.5 25.0,110.0 25.2,110.3 24.4,108.6 24.3,111.4 | Guizhou (Guilin) | 桂州
guangxis nhan 1.8 22.8,108.6 22.8,108.3 23.4,111.0 21.6,109.6 19.6,109.8 | Yongzhou (Nanning) | 邕州
vietr viet 1.8 20.6,105.8 21.0,105.8 19.6,105.6 22.0,104.6 | Jiaozhou (northern Vietnam) | 交州
hanzhong shu 1.2 32.9,107.2 33.1,107.0 33.0,108.6 33.4,105.8 | Hanzhong | 漢中
chuanxi shu 1.7 30.5,104.0 30.7,104.1 31.6,104.8 29.2,103.8 32.2,105.6 | Western Sichuan (Chengdu) | 川西（成都）
chuandong shu 1.6 30.1,107.0 29.6,106.5 30.8,106.2 30.8,108.4 28.8,105.4 | Eastern Sichuan | 川東
yunnan nanzhao 2.4 25.2,101.4 25.6,100.2 25.0,102.7 26.9,100.2 26.6,104.6 24.0,101.0 | Yunnan (Dali) | 雲南（大理）
tibetr tibet 3.4 31.4,94.0 29.7,91.1 31.4,95.8 32.6,98.6 33.6,93.0 31.6,88.4 29.6,99.4 | Tibetan plateau | 青藏高原
linhuang liao 2.4 43.6,119.2 43.9,119.4 42.4,119.0 44.8,121.4 42.6,122.0 41.6,120.4 | Khitan homeland (Linhuang) | 契丹本土（臨潢）
liaodong bohai 1.7 41.0,123.2 41.3,123.2 40.2,122.6 41.6,125.2 | Liaodong | 遼東
bohair bohai 3.0 44.6,128.0 45.5,127.0 46.6,129.6 44.0,126.4 43.6,129.6 47.4,125.0 | Balhae heartland | 渤海故地
mongolia steppe 4.2 46.4,106.4 47.2,102.8 47.8,107.4 45.4,110.6 48.2,113.4 44.0,113.6 44.4,104.4 46.4,98.6 43.4,109.4 | Mongolian steppe | 蒙古草原
korear korea 1.9 37.8,127.4 37.9,126.6 39.0,125.8 36.0,128.4 35.4,127.0 | Korean peninsula | 朝鮮半島`);
SITE(`daliang 34.80,114.31 city | Daliang (Kaifeng) | 大梁（開封）
luoyangc 34.62,112.45 city | Luoyang | 洛陽
chengdu 30.66,104.06 city | Chengdu | 成都
luzhou 36.19,113.11 battle | Luzhou | 潞州 | Changzhi, Shanxi | 今山西長治
taiyuan 37.73,112.48 city | Taiyuan | 太原
hangzhou 30.25,120.17 city | Hangzhou | 杭州
baixiang 37.48,114.69 battle | Baixiang | 柏鄉 | Baixiang, Hebei | 今河北柏鄉
youzhou 39.88,116.36 city | Youzhou | 幽州 | Beijing | 今北京
weizhou 36.3,115.2 city | Weizhou | 魏州 | Daming, Hebei | 今河北大名
linhuangc 43.97,119.39 city | Linhuang | 臨潢 | Baarin Left Banner, Inner Mongolia | 今內蒙古巴林左旗
panyu 23.13,113.27 city | Panyu (Guangzhou) | 番禺（廣州）
huhan 44.12,129.22 city | Huhan (Balhae capital) | 忽汗城（渤海上京） | Ning'an, Heilongjiang | 今黑龍江寧安
jinyangz 37.65,112.45 battle ~ | Outside Jinyang | 晉陽城外 | South of Taiyuan | 今太原南郊
songak 37.97,126.55 city | Songak (Kaesong) | 松嶽（開城）
jinling 32.05,118.78 city | Jinling | 金陵 | Nanjing | 今南京
dalic 25.69,100.16 city | Dali | 大理
bachdang 20.95,106.65 battle ~ | Bạch Đằng River | 白藤江 | Near Haiphong, Vietnam | 今越南海防一帶
jianzhou 27.04,118.31 city | Jianzhou | 建州 | Jian'ou, Fujian | 今福建建甌
chanzhou 35.76,115.03 city | Chanzhou | 澶州 | Puyang, Henan | 今河南濮陽
tanzhou 28.2,112.97 city | Tanzhou | 潭州 | Changsha | 今湖南長沙
gaoping 35.8,112.93 battle | Gaoping | 高平 | Gaoping, Shanxi | 今山西高平
shouzhou 32.58,116.78 battle | Shouzhou | 壽州 | Shou County, Anhui | 今安徽壽縣
waqiao 38.99,116.10 battle ~ | Waqiao Pass | 瓦橋關 | Xiong County, Hebei | 今河北雄縣`);
WHO(`zhuwen liang 852–912 | Zhu Wen (Taizu of Liang) | 朱溫（梁太祖） | Ended the Tang | 滅唐稱帝
keyong jin 856–908 | Li Keyong | 李克用 | Shatuo prince of Jin | 沙陀首領、晉王
cunxu jin 885–926 | Li Cunxu (Zhuangzong) | 李存勗（後唐莊宗） | Destroyed Liang, killed by an actor-soldier | 滅梁建唐，死於伶人之亂
siyuan jin 867–933 | Li Siyuan (Mingzong) | 李嗣源（後唐明宗） | Gave the north seven calmer years | 帶來數年安定
wangjian shu 847–918 | Wang Jian | 王建 | Founder of Former Shu | 前蜀開國皇帝
wangyan shu 899–926 | Wang Yan | 王衍 | Last ruler of Former Shu | 前蜀末主
qianliu wuyue 852–932 | Qian Liu | 錢鏐 | Founder of Wuyue | 吳越開國國王
shouguang yan ?–914 | Liu Shouguang | 劉守光 | Self-made emperor of Yan | 自稱大燕皇帝
abaoji liao 872–926 | Abaoji (Taizu of Liao) | 耶律阿保機（遼太祖） | United the Khitan | 統一契丹諸部
deguang liao 902–947 | Yelü Deguang (Taizong of Liao) | 耶律德光（遼太宗） | Took the sixteen prefectures and Kaifeng | 取得十六州並攻入開封
liuyan nhan 889–942 | Liu Yan | 劉龑 | Founder of Southern Han | 南漢開國皇帝
zhixiang hshu 874–934 | Meng Zhixiang | 孟知祥 | Founder of Later Shu | 後蜀開國皇帝
jingtang hjin 892–942 | Shi Jingtang | 石敬瑭 | Bought a throne with sixteen prefectures | 以十六州換取帝位
wanggeon goryeo 877–943 | Wang Geon (Taejo of Goryeo) | 王建（高麗太祖） | Reunited Korea | 統一朝鮮半島
libian ntang 889–943 | Li Bian (Xu Zhigao) | 李昪（徐知誥） | Founder of Southern Tang | 南唐開國皇帝
siping dali 893–944 | Duan Siping | 段思平 | Founder of Dali | 大理開國國王
ngoquyen viet 898–944 | Ngô Quyền | 吳權 | Won independence for Vietnam | 使越南脫離中國統治
fengdao jin 882–954 | Feng Dao | 馮道 | Chief minister under four dynasties | 歷仕四朝的宰相
zhiyuan han 895–948 | Liu Zhiyuan | 劉知遠 | Founder of Later Han | 後漢開國皇帝
guowei zhou 904–954 | Guo Wei (Taizu of Zhou) | 郭威（後周太祖） | Founder of Later Zhou | 後周開國皇帝
liuchong han 895–954 | Liu Chong | 劉崇（劉旻） | Founder of Northern Han | 北漢開國皇帝
chairong zhou 921–959 | Chai Rong (Shizong of Zhou) | 柴榮（後周世宗） | Prepared the reunion of China | 為統一奠下基礎`);
SRC(`fd Five Dynasties and Ten Kingdoms period | 五代十國
hl Later Liang (Five Dynasties) | 後梁
zw Zhu Wen | 朱溫
lc Li Cunxu | 李存勗
lk Li Keyong | 李克用
wj Wang Jian (Former Shu) | 王建
fs Former Shu | 前蜀
ql Qian Liu | 錢鏐
wy Wuyue | 吳越
ls Liu Shouguang | 劉守光
ab Abaoji | 耶律阿保機
ld Liao dynasty | 遼朝
sh Southern Han | 南漢
ht Later Tang | 後唐
sy Li Siyuan | 李嗣源
bh Parhae | 渤海國
hs Later Shu | 後蜀
mz Meng Zhixiang | 孟知祥
sj Shi Jingtang | 石敬瑭
sp Sixteen Prefectures | 燕雲十六州
tg Taejo of Goryeo | 高麗太祖
lt Later Three Kingdoms | 後三國
st Southern Tang | 南唐
lb Li Bian | 李昪
ds Duan Siping | 段思平
nq Ngô Quyền | 吳權
bd Battle of Bạch Đằng (938) | 白藤江之戰
mn Min (Ten Kingdoms) | 閩國
hj Later Jin (Five Dynasties) | 後晉
tz Emperor Taizong of Liao | 遼太宗
fg Feng Dao | 馮道
hh Later Han (Five Dynasties) | 後漢
lz Liu Zhiyuan | 劉知遠
gw Guo Wei | 郭威
nh Northern Han | 北漢
mc Ma Chu | 馬楚
hz Later Zhou | 後周
cr Chai Rong | 柴榮
hn Later Zhou conquest of Huainan | 後周攻取淮南
x1 Li Maozhen | 李茂貞
x2 Zhang Wenli | 張文禮`);
E('liang907','liang',{y:907,m:6},'daliang','liang','zhuwen','hl zw fd',['Zhu Wen takes the throne','朱溫稱帝，唐朝滅亡'],['The last Tang emperor, a teenager, hands over the seals. Zhu Wen founds Liang at Kaifeng. Rivals at Taiyuan, Fengxiang, Chengdu and Yangzhou refuse to recognise him.','年僅十幾歲的唐哀帝交出印璽，朱溫在開封建立梁朝。太原、鳳翔、成都與揚州的藩鎮都不承認他。'],
{works:[W(TJ,TJA,['At a family drinking party the new emperor\'s own elder brother smashes the dice and scolds him.','新皇帝的親哥哥在家族酒宴上擲碎骰子，當面責罵他。'],'朱三，汝本碭山一民也，從黃巢為盜，天子用汝為四鎮節度使，富貴極矣，奈何一旦滅唐','Zhu the Third, you were a commoner from Dangshan who followed Huang Chao as a bandit. The emperor made you governor of four commands. You had all the wealth and rank there is. Why destroy the Tang in a morning?',ws('資治通鑑/卷266'))]});
E('shu907','liang',{y:907,m:11},'chengdu','shu','wangjian','wj fs',['Former Shu in Sichuan','王建建立前蜀'],['Wang Jian, a former Tang officer, declares himself emperor in Chengdu. Many Tang officials, poets and painters have fled to his peaceful basin.','原為唐將的王建在成都稱帝。許多唐朝官員、詩人與畫家逃到這塊較安定的盆地。'],{});
E('luzhou908','liang',908,'luzhou','jin liang','cunxu keyong zhuwen','lc lk',['The relief of Luzhou','潞州夾寨之戰'],['Li Keyong dies while Liang besieges his city of Luzhou behind double walls. His son Li Cunxu, 22 years old, marches at once, attacks in thick fog and destroys the siege camp.','梁軍在潞州外修築兩重圍牆長期圍城，此時李克用病逝。二十出頭的兒子李存勗立刻出兵，趁大霧突襲，摧毀梁軍營寨。'],
{r:[R('jin','cunxu','taiyuan luzhou')],works:[W(TJ,TJA,['Zhu Wen hears of the defeat.','朱溫聽到敗報後的感嘆。'],'生子當如李亞子，克用為不亡矣！至如吾兒，豚犬耳！','A son should be like that Li boy. Keyong is not dead after all! As for my own sons, they are pigs and dogs.',ws('資治通鑑/卷266')),W(XW,XWA,['Ouyang Xiu reports a tale: the dying Li Keyong gave his son three arrows, one for each enemy.','歐陽修記下一則傳說：李克用臨終交給兒子三支箭，各代表一個仇敵。'],'與爾三矢，爾其無忘乃父之志！','I give you three arrows. Do not forget your father\'s purpose!',ws('新五代史/卷37'))],unc:['Ouyang Xiu himself introduces the three arrows as something "people say".','三矢之說，歐陽修自己也註明是「世言」，即世間傳說。']});
E('wuyue910','liang',{y:910,approx:1},'hangzhou','wuyue','qianliu','ql wy',['Wuyue holds back the sea','錢鏐築捍海塘'],['Qian Liu, a former salt smuggler, builds a sea wall at Hangzhou and keeps his small kingdom at peace by bowing to whoever rules the north. Silk, tea and foreign trade make it rich.','私鹽販出身的錢鏐在杭州修築海塘，並始終向中原王朝稱臣，換取小國平安。絲、茶與海外貿易使吳越富裕。'],
{works:[W(JW,JWA,['The people of the coast had a nickname for him.','兩浙百姓給他取了個外號。'],'兩浙里俗咸曰「海龍王」','In the villages of Liangzhe everyone called him the Dragon King of the Sea.',ws('舊五代史/卷133'))]});
E('baixiang911','liang',{y:911,m:2},'baixiang','jin zhao liang','cunxu','lc hl',['Baixiang','柏鄉之戰'],['Zhao, threatened by Liang, turns to Jin for help. Li Cunxu\'s horsemen wear down and destroy Liang\'s best guards on the Hebei plain. Next year Zhu Wen is murdered by one of his own sons.','受後梁威脅的趙向晉求援。李存勗的騎兵在河北平原上消耗並擊潰梁軍精銳。隔年朱溫被自己的兒子殺害。'],
{r:[R('jin','cunxu','taiyuan 37.9,113.7 baixiang'),R('liang',['Liang guards','梁軍'],'daliang weizhou baixiang')]});
E('yan913','liang',{y:913,y2:914},'youzhou','jin yan','cunxu shouguang','ls lc',['The end of Yan','晉滅燕'],['Liu Shouguang, who had jailed his father and called himself emperor, loses Youzhou. Li Cunxu now rules from the Ordos bend to the sea.','囚禁父親、自稱皇帝的劉守光丟掉幽州。李存勗的勢力從河套一帶延伸到渤海。'],
{r:[R('jin',['Zhou Dewei','周德威'],'taiyuan 39.3,114.6 youzhou')],set:'jin:yanyun'});
E('weibo915','liang',915,'weizhou','jin liang','cunxu','lc hl',['Weibo changes sides','魏博歸晉'],['The garrison of Weibo mutinies when Liang tries to split the province, and opens its gates to Jin. Liang loses everything north of the Yellow River within a year or so.','後梁想拆分魏博，駐軍譁變並開門迎晉。此後約一年之間，後梁失去黃河以北幾乎所有土地。'],
{r:[R('jin','cunxu','taiyuan 37.0,113.8 weizhou')],set:'jin:weibo'});
E('abaoji916','liang',916,'linhuangc','liao','abaoji','ab ld',['Abaoji becomes emperor of the Khitan','阿保機稱帝'],['Abaoji, leader of the Khitan since 907, takes the title of emperor and names his heir in the Chinese way. In 920 the Khitan get their own script.','自 907 年起領導契丹的阿保機正式稱帝，並仿照漢制立太子。920 年契丹創製自己的文字。'],{});
E('nhan917','liang',917,'panyu','nhan','liuyan','sh',['Southern Han at Guangzhou','劉龑建立南漢'],['Liu Yan, whose family controls the port of Guangzhou, declares himself emperor. His state is first called Yue and a year later Han.','掌握廣州港的劉龑稱帝，國號先為大越，隔年改為漢。'],{});
E('liaodong919','liang',919,'linhuangc','liao bohai','abaoji','ab bh',['The Khitan settle Liaodong','契丹經營遼東'],['Abaoji rebuilds the old city of Liaoyang and moves Chinese and Balhae families there. Balhae is being pushed back to the north-east.','阿保機重建遼陽故城，遷入漢人與渤海人戶。渤海國被逼向東北。'],
{r:[R('liao','abaoji','linhuangc 41.27,123.17')],set:'liao:liaodong',unc:['How much of Liaodong Balhae still held before this is debated.','在此之前渤海還控制多少遼東土地，學界仍有爭論。']});
E('tang923','tang',{y:923,m:11},'daliang','jin liang','cunxu siyuan','lc ht x1 x2',['Li Cunxu destroys Liang','後唐滅梁'],['Li Cunxu takes the throne in spring as emperor of a restored Tang. In autumn he slips past the main Liang army and reaches Kaifeng in about ten days. The last Liang emperor has himself killed. Chengde and Yiwu, long his allies, are already under his control, and early in 924 Li Maozhen in the west submits as well.','李存勗在春天稱帝，以恢復唐朝為名。秋天他繞過梁軍主力，十天左右就直抵開封，後梁末帝命部下將自己殺死。原本與他結盟的成德、義武兩鎮已在他掌握之中，西邊的李茂貞也在 924 年初稱臣。'],
{r:[R('jin','cunxu','weizhou 35.9,116.4 daliang')],set:'jin:kaifeng,luoyang,shandong,huaibei,jingxi,guanzhong,zhending,shaanbei',works:[W(XW,XWA,['Ouyang Xiu on the arrows returned to the temple with the heads of the enemies.','歐陽修寫莊宗帶著仇敵首級還箭於太廟的得意。'],'其意氣之盛，可謂壯哉！','How splendid was the height of his spirit!',ws('新五代史/卷37'))],unc:['Zhao and Dingzhou had already come under Jin in 921–922.','趙、定兩鎮其實已在 921 至 922 年間落入晉的控制。']});
E('shu925','tang',{y:925,m:12},'chengdu','jin shu','wangyan','fs ht',['Seventy days to conquer Shu','七十日滅前蜀'],['Later Tang crosses the mountains. Shu\'s commanders surrender one after another, and Wang Yan gives up Chengdu about seventy days after the army set out. Qi, in the west, had already submitted the year before.','後唐軍翻越秦嶺入蜀，蜀將接連投降。出兵約七十天後，王衍獻出成都。西邊的岐已在前一年歸附。'],
{r:[R('jin',['Guo Chongtao','郭崇韜'],'luoyangc 34.4,107.6 32.4,105.6 chengdu')],set:'jin:qinlong,hanzhong,chuanxi,chuandong'});
E('zhuangzong926','tang',{y:926,m:5},'luoyangc','jin','cunxu siyuan','lc sy',['Killed by his actors','莊宗死於伶人之亂'],['Li Cunxu loved the stage and promoted actors over soldiers. Troops rebel in Hebei and carry Li Siyuan along as their leader. In Luoyang an officer who had once been an actor leads the guards in revolt, and an arrow kills the emperor.','李存勗酷愛演戲，重用伶人而冷落將士。河北兵變，擁李嗣源為主；洛陽禁軍也在伶人出身的軍官率領下作亂，莊宗中箭而死。'],
{r:[R('jin','siyuan','weizhou daliang luoyangc')],works:[W(XW,XWA,['The moral drawn by Ouyang Xiu is still learned by heart in schools.','歐陽修的結論，至今仍是學生背誦的名句。'],'憂勞可以興國，逸豫可以亡身，自然之理也。','Worry and toil can raise a state. Ease and pleasure can destroy a man. It is the way of nature.',ws('新五代史/卷37')),W(TJ,TJA,['The emperor calls himself "Li, Ruler of All Under Heaven" on stage. An actor slaps his face and explains why.','莊宗在台上自呼「李天下」，伶人敬新磨打了他一巴掌，還說出一番道理。'],'理天下者只有一人，尚誰呼邪！','Only one man rules all under Heaven. Who else are you calling?',ws('資治通鑑/卷272'))]});
E('bohai926','tang',{y:926,m:2},'huhan','liao bohai','abaoji','ab bh',['The Khitan destroy Balhae','契丹滅渤海'],['Abaoji takes the Balhae capital in a winter campaign and sets up the state of Dongdan under his eldest son. He dies on the way home. Many Balhae people flee to Goryeo.','阿保機在寒冬出兵，攻陷渤海都城，立長子為東丹王。他在回程途中去世。許多渤海人逃往高麗。'],
{r:[R('liao','abaoji','linhuangc 44.4,125.2 huhan')],set:'liao:bohair'});
E('hshu934','tang',934,'chengdu','hshu jin','zhixiang','hs mz',['Sichuan breaks away again','孟知祥建立後蜀'],['Li Siyuan has died. His governor Meng Zhixiang, who already rules Sichuan in all but name, declares himself emperor and dies the same year. His son Meng Chang reigns for thirty years. He also gains Hanzhong, whose governor surrenders to him.','李嗣源去世後，早已實際掌控四川的節度使孟知祥稱帝，同年病逝。兒子孟昶在位三十年。漢中守將也舉地歸降。'],
{set:'hshu:chuanxi,chuandong,hanzhong'});
E('jingtang936','khitan',{y:936,m:11},'jinyangz','hjin liao jin','jingtang deguang zhiyuan','sj sp',['A throne for sixteen prefectures','石敬瑭割燕雲十六州'],['Besieged in Taiyuan by Later Tang, Shi Jingtang asks the Khitan for help. Yelü Deguang breaks the siege and makes him emperor of Jin. The price is sixteen prefectures along the Great Wall and the title of "father" for a man ten years younger.','被後唐軍圍在太原的石敬瑭向契丹求援。耶律德光解圍後立他為晉帝，代價是長城沿線十六州，並尊比自己小十歲的耶律德光為父。'],
{r:[R('liao','deguang','linhuangc yunzhou 39.0,112.8 jinyangz'),R('hjin','jingtang','taiyuan luzhou luoyangc')],set:'liao:yanyun,yunzhou hjin:hedong,luoyang,kaifeng,weibo,zhending,guanzhong,shaanbei,qinlong,shandong,huaibei,jingxi',works:[W(TJ,TJA,['His general Liu Zhiyuan warns him.','部將劉知遠勸他不要做得太過。'],'稱臣可矣，以父事之太過。厚以金帛賂之，自足致其兵，不必許以土田，恐異日大為中國之患，悔之無及。','To call yourself his subject is enough; to serve him as a father is too much. Gold and silk will bring his troops. There is no need to promise land. It may one day be a disaster for China, and regret will come too late.',ws('資治通鑑/卷280'))],unc:['The prefectures were formally handed over in 938.','十六州的圖籍到 938 年才正式交割。']});
E('goryeo936','khitan',{y:936,m:9},'songak','goryeo korea','wanggeon','tg lt',['Goryeo reunites Korea','高麗統一朝鮮半島'],['Wang Geon, who founded Goryeo in 918, received the surrender of Silla in 935. A year later he defeats Later Baekje and ends the Later Three Kingdoms.','918 年建立高麗的王建，935 年接受新羅歸降，隔年擊敗後百濟，結束後三國時代。'],
{r:[R('goryeo','wanggeon','songak 36.2,128.0 35.85,127.1',1)],set:'goryeo:korear',works:[W(TJ,TJA,['The news as it reached China.','傳到中國的消息。'],'高麗王建用兵擊破新羅、百濟，於是東夷諸國皆附之。','Wang Geon of Goryeo defeated Silla and Baekje by force, and all the eastern states followed him.',ws('資治通鑑/卷280'))],unc:['Korean sources say that Silla surrendered without a battle.','依朝鮮史書，新羅是和平歸降，並非被武力擊破。']});
E('ntang937','khitan',{y:937,m:11},'jinling','ntang wu','libian','st lb',['Southern Tang','南唐代吳'],['Xu Zhigao, adopted son of the regent of Wu, makes the last Wu king abdicate. He later takes back the surname Li and names his state Tang. It is the largest and most cultured of the southern kingdoms.','吳國權臣徐溫的養子徐知誥逼吳主讓位，後來改回李姓，國號定為唐。南唐是南方最大、文化最盛的國家。'],
{set:'ntang:jiangnan,huainan,jiangxi,ezhou'});
E('dali937','khitan',937,'dalic','dali nanzhao','siping','ds',['Duan Siping founds Dali','段思平建立大理'],['In Yunnan, where three short dynasties have followed the fall of Nanzhao in 902, Duan Siping founds a kingdom that lasts until the Mongols arrive in 1253.','南詔於 902 年滅亡後，雲南接連換了三個短命政權。段思平建立的大理國則延續到 1253 年蒙古軍到來。'],
{set:'dali:yunnan'});
E('bachdang938','khitan',938,'bachdang','viet nhan','ngoquyen liuyan','nq bd',['Stakes in the Bạch Đằng River','白藤江之戰'],['Southern Han sends a fleet to retake northern Vietnam. Ngô Quyền plants iron-tipped stakes in the river mouth and lures the ships over them at high tide. When the tide falls they are trapped. Vietnam counts its independence from here.','南漢派艦隊要奪回交州。吳權在江口暗植包鐵木樁，趁漲潮誘敵深入，退潮後漢艦全被卡住。越南史上以此為脫離中國統治的開端。'],
{r:[R('nhan',['Liu Hongcao','劉弘操'],'panyu 21.2,110.0 bachdang')],works:[W(TJ,TJA,['The Chinese chronicle tells it the same way.','中國史書的記載相同。'],'須臾潮落，漢艦皆礙鐵杙不得返，漢兵大敗，士卒覆溺者太半。','Soon the tide fell. The Han ships were caught on the iron stakes and could not turn back. The Han army was routed and more than half the men drowned.',ws('資治通鑑/卷281'))]});
E('min945','khitan',945,'jianzhou','ntang min wuyue','','mn st',['The end of Min','閩國滅亡'],['The ruling family of Fujian has been killing one another for years. Southern Tang takes Jianzhou in 945. Fuzhou goes to Wuyue, and a local commander keeps Quanzhou for himself.','福建王氏多年骨肉相殘。945 年南唐攻下建州，福州後來歸吳越，泉州則由當地將領割據。'],
{r:[R('ntang',['Southern Tang army','南唐軍'],'28.4,117.9 jianzhou')],set:'small:fujian',unc:['The map uses one colour for a region that was split three ways.','福建此後一分為三，圖上以單一顏色表示。']});
E('kaifeng947','khitan',{y:947,m:1},'daliang','liao hjin','deguang fengdao','tz hj fg',['The Khitan in Kaifeng','契丹滅後晉'],['Shi Jingtang\'s heir refuses to call himself a Khitan subject. After three wars his main army surrenders, and Yelü Deguang enters Kaifeng and gives his state the name Liao. His horsemen plunder the country for supplies, revolts break out, and he leaves after three months and dies on the way.','石敬瑭的繼承人不肯再向契丹稱臣。三度交戰後，後晉主力投降，耶律德光進入開封，並定國號為遼。契丹騎兵四出搶糧，各地民變蜂起，他三個月後北返，死於途中。'],
{r:[R('liao','deguang','youzhou 38.0,115.4 weizhou daliang')],set:'liao:kaifeng,weibo,zhending,luoyang',works:[W(TJ,TJA,['How the army fed itself.','契丹軍取得補給的辦法。'],'乃縱胡騎四出，以牧馬為名，分番剽掠，謂之「打草穀」。','He let his horsemen loose in all directions. They were said to be grazing horses, but took turns plundering. This was called "reaping grass and grain".',ws('資治通鑑/卷286')),W(XW,XWA,['The old minister Feng Dao answers when the conqueror asks how the people can be saved.','耶律德光問如何拯救百姓，老臣馮道這樣回答。'],'此時佛出救不得，惟皇帝救得。','Even if the Buddha appeared now he could not save them. Only Your Majesty can.',ws('新五代史/卷54'))]});
E('han947','khitan',{y:947,m:6},'daliang','han liao','zhiyuan','hh lz',['Later Han','劉知遠建立後漢'],['Liu Zhiyuan, governor of Taiyuan, waits until the Khitan withdraw and then walks into Kaifeng. His dynasty lasts less than four years, the shortest of the five. Later Shu uses the confusion to take Qinzhou.','太原節度使劉知遠等契丹撤離後，順勢進入開封。後漢國祚不到四年，是五代中最短的。後蜀趁亂取得秦州一帶。'],
{r:[R('han','zhiyuan','taiyuan 36.1,111.5 luoyangc daliang')],set:'han:hedong,luoyang,kaifeng,weibo,zhending,guanzhong,shaanbei,shandong,huaibei,jingxi hshu:qinlong'});
E('guowei951','zhou',{y:951,m:2},'chanzhou','zhou han liao','guowei liuchong','gw hz nh',['A yellow flag for a robe','郭威黃旗加身'],['The young Han emperor murders Guo Wei\'s family and tries to kill him. Guo marches on Kaifeng, and the emperor dies in the rout. Soon after, soldiers at Chanzhou acclaim Guo Wei. Liu Chong holds out at Taiyuan as Northern Han, with Khitan help.','後漢少帝殺害郭威全家，還想除掉他。郭威起兵攻入開封，少帝在亂軍中喪命。不久將士在澶州擁立郭威。劉崇則在太原稱帝，是為北漢，並倚靠契丹支持。'],
{r:[R('zhou','guowei','weizhou chanzhou daliang')],set:'zhou:luoyang,kaifeng,weibo,zhending,guanzhong,shaanbei,shandong,huaibei,jingxi',works:[W(TJ,TJA,['Nine years later Zhao Kuangyin was made emperor in almost the same way.','九年後趙匡胤的陳橋兵變幾乎如出一轍。'],'或裂黃旗以被威體，共扶抱之，呼萬歲震地','Someone tore a yellow flag and put it round Guo Wei\'s body. They lifted him up together and their cheers shook the earth.',ws('資治通鑑/卷289'))]});
E('chu951','zhou',951,'tanzhou','ntang chu nhan','','mc st',['The fall of Chu','馬楚滅亡'],['The sons of Ma Yin fight over Hunan until Southern Tang marches in. Southern Han takes Guilin at the same time.','馬殷諸子爭位內戰，南唐乘虛而入；南漢同時奪下桂州一帶。'],
{r:[R('ntang',['Bian Hao','邊鎬'],'28.0,114.4 tanzhou'),R('nhan',['Southern Han army','南漢軍'],'panyu 25.2,110.3',1)],set:'ntang:hunan nhan:guangxin'});
E('hunan952','zhou',952,'tanzhou','small ntang','','mc st',['Hunan throws out Southern Tang','湖南逐走南唐'],['Local officers led by Liu Yan of Langzhou drive the occupiers out within a year. Hunan stays under its own warlords until Song.','朗州將領劉言等人不到一年就趕走南唐守軍，湖南此後由當地軍人自立，直到宋朝。'],
{set:'small:hunan',unc:['This Liu Yan (劉言) is not the Southern Han emperor Liu Yan (劉龑).','此處的劉言與南漢皇帝劉龑是不同人。']});
E('gaoping954','zhou',{y:954,m:4},'gaoping','zhou han liao','chairong liuchong fengdao','cr hz nh',['Gaoping','高平之戰'],['Guo Wei dies, and Northern Han attacks with Khitan support. The new emperor Chai Rong goes to the front himself. His right wing runs, he charges with his bodyguard, and the day is won. Afterwards he executes some seventy officers who fled and rebuilds the army.','郭威去世，北漢聯合契丹來攻。新即位的柴榮親征，右翼一接戰就潰逃，他率親兵衝陣，反敗為勝。戰後處死臨陣脫逃的將校七十餘人，並重整禁軍。'],
{r:[R('zhou','chairong','daliang 35.3,113.3 gaoping'),R('han','liuchong','taiyuan 36.7,112.9 gaoping')],works:[W(TJ,TJA,['The old minister Feng Dao tries to stop him. Chai Rong says he will crush the enemy like a mountain falling on an egg. Feng Dao asks whether he is sure he is a mountain.','老臣馮道勸阻，柴榮說破敵如山壓卵，馮道反問他能不能當一座山。'],'未審陛下能為山否？','I do not know whether Your Majesty can be a mountain.',ws('資治通鑑/卷291'))]});
E('reform955','zhou',955,'daliang','zhou hshu','chairong','cr hz',['Bells into coins','毀佛鑄錢與王朴平邊策'],['Chai Rong closes thousands of temples and melts bronze statues to make coins. He asks his ministers for a plan of reunion. Wang Pu\'s answer is to take the easy south first. The same year Zhou recovers Qinzhou from Shu.','柴榮裁撤大量寺院，熔銅像鑄錢，又命臣下獻統一之策，王朴主張先取較容易的南方。同年後周從後蜀手中收回秦州一帶。'],
{r:[R('zhou',['Wang Jing','王景'],'34.3,109.0 34.4,107.2 34.6,105.7',1)],set:'zhou:qinlong',works:[W(TJ,TJA,['Wang Pu\'s advice, which Song later followed in outline.','王朴的策論，宋初統一大致依此而行。'],'凡攻取之道，必先其易者。','In all conquest, begin with what is easy.',ws('資治通鑑/卷292')),W(TJ,TJA,['Chai Rong defends melting the statues: the Buddha would have given even his head and eyes to help people.','柴榮為熔佛像辯護：佛為了利人，連頭目都願意布施。'],'彼銅像豈所謂佛邪！','Is a bronze statue really what we mean by the Buddha?',ws('資治通鑑/卷292'))]});
E('shouzhou957','zhou',{y:956,y2:957},'shouzhou','zhou ntang','chairong','hn cr',['The long siege of Shouzhou','壽州之圍'],['Zhou crosses the Huai. The Southern Tang commander Liu Renshan holds Shouzhou for more than a year. The city falls only when he is dying. Zhou, short of ships, has meanwhile built a river fleet and trained it with prisoners.','後周軍渡過淮河。南唐守將劉仁贍堅守壽州一年多，直到他病危城才陷落。缺少戰船的後周，則趁這段期間造船並用降卒訓練水軍。'],
{grp:'huaixi',r:[R('zhou','chairong','daliang 33.3,115.9 shouzhou')]});
E('huainan958','zhou',958,'jinling','zhou ntang','chairong','hn st',['Huainan is ceded','南唐割讓江北'],['Zhou ships reach the Yangtze. Southern Tang gives up its fourteen prefectures north of the river, with their salt works, and accepts Zhou\'s calendar.','後周戰船駛入長江，南唐割讓江北十四州，連帶失去產鹽之利，並改奉後周年號。'],
{grp:'huaixi',r:[R('zhou','chairong','shouzhou 33.5,119.1 32.4,119.4')],set:'zhou:huainan',works:[W(TJ,TJA,['The Southern Tang ruler gives up the title of emperor.','南唐君主放棄帝號。'],'下令去帝號，稱國主','He ordered the title of emperor dropped and called himself ruler of the state.',ws('資治通鑑/卷294'))]});
E('waqiao959','zhou',959,'waqiao','zhou liao','chairong','cr sp',['Chai Rong turns north and dies','收復三關，柴榮病逝'],['In little more than a month Zhou takes three passes and two of the sixteen prefectures almost without a fight. On the eve of attacking Youzhou the emperor falls ill. He dies in Kaifeng at 37 and leaves a six-year-old son. Within months his general Zhao Kuangyin takes the throne, and the Song story begins.','後周軍在一個多月內幾乎兵不血刃，收復三關與十六州中的兩州。正要進攻幽州時柴榮病倒，回開封後去世，得年三十七，留下六歲的幼子。數月後大將趙匡胤取而代之，接著就是「宋」的故事。'],
{r:[R('zhou','chairong','daliang 38.3,116.8 waqiao')],works:[W(JW,JWA,['He had asked an astrologer how long he would live, and made a plan for thirty years. He reigned five and a half.','他曾問術士自己能活多久，並訂下三十年計畫，結果在位只有五年多。'],'寡人當以十年開拓天下，十年養百姓，十年致太平，足矣。','I will take ten years to open up the realm, ten to nourish the people and ten to bring about great peace. That will be enough.',ws('舊五代史/卷119'))],unc:['The two prefectures recovered, Ying and Mo, are too small to colour separately.','收回的瀛、莫兩州面積小，圖上沒有單獨上色。']});
A.events.sort((a,b)=>A.phases.findIndex(p=>p.id===a.ph)-A.phases.findIndex(p=>p.id===b.ph)||a.date.y-b.date.y||(a.date.m||6)-(b.date.m||6));
A.intro=[['When Tang fell, no one could replace it. In fifty-three years the north went through five dynasties and thirteen emperors, while the south split into kingdoms that were often better governed and richer.','唐朝滅亡後，沒有人能取而代之。五十三年間，中原換了五個朝代、十三位皇帝；南方則分成數國，往往治理得更好，也更富庶。'],['Two things from these years shaped the next four centuries: the loss of the sixteen prefectures to the Khitan, and the plan of reunion that Later Zhou began and Song completed.','這段時期有兩件事影響了之後四百年：燕雲十六州落入契丹，以及後周開始、宋朝完成的統一計畫。']];
A.caveats=[['Jin and Later Tang share one colour because they were the same ruling house. Later Han and Northern Han do too.','晉與後唐是同一個統治集團，因此共用一色；後漢與北漢也是。'],['The Korean peninsula is one region here, although three states shared it until 936.','朝鮮半島在本圖為單一區域，實際上 936 年以前有三個國家並立。'],['Not every one of the ten kingdoms has its own scene.','十國並非每一國都有獨立的一幕。'],['Quotations are in the original Chinese and were checked against a digital text. The English versions are this atlas\'s own translations.','引文為原文，已與電子版全文核對；英文為本圖自行翻譯。']];
A.power={title:['Why did the dynasties change so fast?','為什麼改朝換代這麼快？'],body:[['Soldiers were professionals who expected rewards, and a new emperor meant new gifts. Generals who could not pay were replaced by generals who could.','當兵是職業，換皇帝就有賞賜。付不出錢的將領，很快被付得出的取代。'],['Later Zhou broke the pattern by building up the palace army and weakening the provinces. Song inherited that army, and then took it away from its generals.','後周強化禁軍、削弱藩鎮，打破了這個循環。宋朝繼承了這支軍隊，接著又收回將領的兵權。']]};
