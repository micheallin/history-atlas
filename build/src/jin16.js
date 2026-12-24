const JS=['Book of Jin (Jinshu)','《晉書》'],FX=['Fang Xuanling and others, 648','房玄齡等，648 年'];
const SS=['A New Account of the Tales of the World (Shishuo xinyu)','《世說新語》'],LQ=['Liu Yiqing, c. 430','劉義慶，約 430 年'];
const ZT=['Zizhi Tongjian','《資治通鑑》'],SMG=['Sima Guang, 1084','司馬光，1084 年成書'];
A.meta={id:'jin16',title:['Jin and Sixteen Kingdoms Atlas','兩晉十六國地圖'],short:['Jin and Sixteen Kingdoms','兩晉十六國'],sub:['From a brief reunion to a divided land (280–439): princes at war, the fall of Luoyang, and the kingdoms of the north','從短暫統一到南北分立（280–439）：八王之亂、洛陽淪陷與北方諸國興亡'],accent:'#3f5f7a'};
A.map={geo:'eastasia',bbox:[17,51,74,134],gridStep:5,focusSpan:[7,10],views:{all:{n:['All','全圖'],bbox:[18,49,76,132]},china:{n:['China','中原與江南'],bbox:[21,42.5,99,123]},north:{n:['North China','華北'],bbox:[32,43,104,122]},west:{n:['Hexi','河西'],bbox:[34,43,92,108]},south:{n:['The south','江南'],bbox:[22,34,104,122]}},
labels:[{ll:[35,123.2],n:['Yellow Sea','黃海'],k:'sea'},{ll:[28.6,124],n:['East China Sea','東海'],k:'sea'},{ll:[19.5,115],n:['South China Sea','南海'],k:'sea'},{ll:[39.5,131.5],n:['Sea of Japan','日本海'],k:'sea'},{ll:[30.25,116.6],n:['Yangtze','長江'],k:'river'},{ll:[37.0,110.6],n:['Yellow River','黃河'],k:'river'},{ll:[43.4,106],n:['Gobi','戈壁']}]};
A.traditions={hist:{n:['History','史實'],short:['History','史實'],c:'#2f6f8f',d:['Based on the Book of Jin, the Book of Wei and the Zizhi Tongjian as modern historians read them. The Book of Jin was compiled three centuries later from older works and likes a good story, so anecdotes are shown separately.','以《晉書》《魏書》《資治通鑑》與現代史學研究為主。《晉書》在三百年後依舊史編成，又偏愛軼事，因此逸聞另外列出。']}};
A.phases=[{id:'west',c:'#a3842c',n:['Western Jin','西晉'],span:['280–299','280–299']},{id:'princes',c:'#c0452f',n:['War of the Eight Princes','八王之亂'],span:['300–306','300–306']},{id:'fall',c:'#8a3f2f',n:['The north is lost','永嘉之亂'],span:['307–318','307–318']},{id:'zhao',c:'#6d6d3a',n:['The Zhao states and the new south','兩趙與東晉'],span:['319–349','319–349']},{id:'yanqin',c:'#3d6fb0',n:['Yan, Qin and Huan Wen','燕、秦與桓溫'],span:['350–370','350–370']},{id:'fuj',c:'#8a5a9e',n:['Fu Jian\'s empire','苻堅的帝國'],span:['373–385','373–385']},{id:'shards',c:'#1d8a8a',n:['The north splits again','北方再分裂'],span:['386–407','386–407']},{id:'end',c:'#5c6f8f',n:['Liu Yu and Northern Wei','劉裕與北魏'],span:['409–439','409–439']}];
A.groups={yongjia:['The disaster of Yongjia','永嘉之亂'],fei:['Fei River','淝水之戰'],liuyu:['Liu Yu\'s northern campaigns','劉裕北伐']};
F(`jin #3f5fa8 晉 | Jin court | 晉朝（司馬氏） | Jin | 晉
hanzhao #a8452e 漢 | Liu Yuan's family (Han-Zhao) | 劉淵家族（漢趙） | Han-Zhao | 漢趙
lzhao #6d6d3a 趙 | Shi Le's family (Later Zhao) | 石勒家族（後趙） | Later Zhao | 後趙
chenghan #7f9a4a 成 | Li family (Cheng-Han) | 李氏（成漢） | Cheng-Han | 成漢
fliang #c79a4a 涼 | Zhang family (Former Liang) | 張氏（前涼） | Former Liang | 前涼
duan #9c8f7a 段 | Duan and Yuwen Xianbei | 段部、宇文部鮮卑 | Duan, Yuwen | 段部、宇文部
wei #2f7f6a 魏 | Tuoba (Dai, later Northern Wei) | 拓跋氏（代、北魏） | Tuoba / Wei | 代／北魏
fyan #7a4fa3 燕 | Murong (Former Yan) | 慕容氏（前燕） | Former Yan | 前燕
ran #c0392b 冉 | Ran Min (Ran Wei) | 冉閔（冉魏） | Ran Wei | 冉魏
fqin #3a3a3a 秦 | Fu family (Former Qin) | 苻氏（前秦） | Former Qin | 前秦
lyan #a05fb0 燕 | Murong Chui (Later Yan) | 慕容垂（後燕） | Later Yan | 後燕
xyan #c08fd0 燕 | Western Yan | 西燕
hqin #5a5a6d 秦 | Yao family (Later Qin) | 姚氏（後秦） | Later Qin | 後秦
xqin #8c7355 秦 | Qifu family (Western Qin) | 乞伏氏（西秦） | Western Qin | 西秦
lliang #b98a2a 涼 | Lü Guang (Later Liang) | 呂光（後涼） | Later Liang | 後涼
nliang #d0a86a 涼 | Tufa family (Southern Liang) | 禿髮氏（南涼） | Southern Liang | 南涼
bliang #a8702a 涼 | Juqu Mengxun (Northern Liang) | 沮渠蒙遜（北涼） | Northern Liang | 北涼
xliang #d9b64a 涼 | Li Gao (Western Liang) | 李暠（西涼） | Western Liang | 西涼
syan #b06a8a 燕 | Murong De (Southern Yan) | 慕容德（南燕） | Southern Yan | 南燕
nyan #6a6fb8 燕 | Feng Ba (Northern Yan) | 馮跋（北燕） | Northern Yan | 北燕
xia #9a4f2a 夏 | Helian Bobo (Xia) | 赫連勃勃（夏） | Xia | 夏
rebel #d0603a 反 | Rebels in the south | 南方叛軍
huanxuan #3a8a9a 楚 | Huan Xuan (Chu) | 桓玄（楚） | Huan Xuan | 桓玄
song #d1495b 宋 | Liu Yu (Liu Song) | 劉裕（劉宋） | Liu Song | 劉宋
goguryeo #4f8fb0 高 | Goguryeo | 高句麗
tuyuhun #6f8f5a 吐 | Tuyuhun | 吐谷渾
steppe #7f7a5a 柔 | Steppe peoples (Xianbei, later Rouran) | 草原諸部（鮮卑、柔然） | Steppe | 草原諸部
oasis #c9b27a 西 | Oasis states | 西域諸國`);
REG(`guanzhong jin 1.2 34.4,108.9 34.3,109.8 34.5,107.6 35.4,108.6 33.8,110.0 | Guanzhong | 關中
longyou jin 1.3 34.9,105.0 34.6,105.7 35.4,104.0 35.6,106.6 | Longyou (Qin Province) | 隴右（秦州）
hetao jin 1.8 38.2,108.2 37.6,109.6 39.2,108.6 40.6,108.0 38.4,106.4 | Ordos | 河套
guzang jin 1.5 38.0,102.6 37.6,103.4 38.8,100.6 36.4,103.4 | Guzang and Zhangye | 姑臧、張掖
dunhuangr jin 1.5 39.8,97.6 39.7,98.5 40.1,94.8 | Dunhuang and Jiuquan | 敦煌、酒泉
huangzhong steppe 1.0 36.6,101.6 36.4,102.4 | Huangzhong | 湟中
qinghai steppe 2.0 36.0,99.0 35.0,100.4 36.6,97.0 34.0,102.4 | Kokonor | 青海
bing jin 1.2 37.6,112.4 37.9,112.5 36.4,113.0 37.6,111.2 | Taiyuan and Shangdang | 并州
pingyang jin 0.9 35.8,111.5 36.1,111.5 35.1,111.0 | Pingyang and Hedong | 平陽、河東
dair steppe 1.6 40.2,113.2 40.1,113.3 40.4,111.8 40.8,114.6 41.2,112.4 39.2,113.2 | Dai (Pingcheng) | 代（平城）
ji jin 1.3 37.4,115.0 36.4,114.6 37.0,114.5 38.0,114.8 38.4,116.2 37.4,116.2 | Ji Province (Ye, Xiangguo) | 冀州（鄴、襄國）
you jin 1.5 39.7,116.6 39.9,116.4 39.2,117.0 39.9,118.6 39.2,115.6 | You Province (Ji) | 幽州（薊）
liaoxi duan 1.4 41.4,120.0 41.6,120.4 41.0,119.4 40.8,121.0 41.9,121.6 | Liaoxi (Longcheng) | 遼西（龍城）
liaodong jin 1.5 41.2,123.0 41.3,123.2 40.4,122.6 41.8,124.0 | Liaodong | 遼東
luoyang jin 0.9 34.6,112.6 34.7,112.6 34.6,111.4 34.4,113.4 33.9,112.6 | Luoyang | 洛陽
yu jin 1.1 34.0,114.8 34.0,113.8 34.8,114.4 34.2,115.8 33.2,114.8 | Yu Province | 豫州
yanz jin 1.0 35.6,115.8 35.6,115.0 35.4,116.8 36.2,116.6 | Yan Province | 兗州
qing jin 1.4 36.8,118.6 36.7,118.4 36.8,117.2 36.6,120.2 37.3,121.2 | Qing Province | 青州
xu jin 1.1 34.2,117.8 34.3,117.2 34.8,118.4 33.6,118.8 | Xu Province | 徐州
huainan jin 1.1 32.2,117.0 32.6,116.8 31.8,117.3 32.8,118.0 31.4,116.4 | Huainan (Shouyang) | 淮南（壽陽）
xiangyang jin 1.0 32.2,112.2 32.0,112.1 33.0,112.5 32.8,111.2 | Xiangyang and Nanyang | 襄陽、南陽
jing jin 1.4 30.4,112.4 30.3,112.2 30.6,114.2 30.7,111.2 29.6,113.4 | Jing Province (Jiangling) | 荊州（江陵）
jiangdong jin 1.3 31.7,119.4 32.05,118.8 31.3,120.6 32.4,119.6 30.8,118.4 | Jiankang | 建康
kuaiji jin 1.3 29.7,120.6 30.0,120.6 29.0,119.2 28.4,121.0 | Kuaiji | 會稽
jiangzhou jin 1.7 28.4,115.8 28.7,115.9 29.7,116.0 27.2,115.0 26.2,115.0 | Jiang Province | 江州
xiangr jin 1.8 27.6,112.4 28.2,112.9 26.6,112.6 28.6,111.2 26.4,111.4 | Xiang Province | 湘州
min jin 1.6 26.4,118.6 26.1,119.3 27.2,118.0 25.0,118.3 | Jin'an (Fujian) | 晉安（福建）
guang jin 2.0 23.4,111.8 23.1,113.3 23.8,110.2 24.4,113.6 22.8,108.3 23.8,116.0 21.6,110.4 | Guang Province | 廣州
jiao jin 1.9 20.6,105.9 21.1,105.9 19.6,105.6 18.4,105.8 21.9,106.8 | Jiao Province | 交州
hanzhong jin 0.9 33.0,107.2 32.8,108.4 32.7,109.2 33.4,105.6 | Hanzhong and Chouchi | 漢中、仇池
shu jin 1.6 30.7,104.1 31.5,104.8 29.6,103.7 32.3,105.4 | Yi Province (Chengdu) | 益州（成都）
ba jin 1.6 30.2,106.8 29.6,106.5 31.0,107.7 30.8,109.0 28.8,106.4 | Ba | 巴
nanzhong jin 2.0 25.2,102.6 24.8,102.6 26.6,103.0 26.6,105.6 25.0,100.4 | Ning Province | 寧州
goguryeor goguryeo 1.7 40.6,126.2 41.1,126.2 39.2,125.8 40.4,128.0 42.2,126.6 | Goguryeo | 高句麗
monan steppe 2.6 43.4,112.6 42.8,115.6 42.6,109.4 43.6,118.4 45.0,113.0 42.0,104.6 | South of the Gobi | 漠南
turfan oasis 1.7 42.8,89.4 42.9,88.0 42.8,93.0 | Gaochang | 高昌
qiucir oasis 1.9 41.6,82.8 41.8,86.2 41.2,80.2 | Qiuci and Yanqi | 龜茲、焉耆`);
SITE(`luoyang2 34.73,112.62 city | Luoyang | 洛陽
changan 34.31,108.93 city | Chang'an | 長安 | Xi'an | 今西安
jiankang 32.05,118.79 city | Jiankang | 建康 | Nanjing | 今南京
ye 36.33,114.38 city | Ye | 鄴 | Linzhang, Hebei | 今河北臨漳
chengdu 30.66,104.06 city | Chengdu | 成都
lishi 37.52,111.14 city | Lishi (Zuoguocheng) | 離石（左國城） | Lüliang, Shanxi | 今山西呂梁
pingyang2 36.08,111.52 city | Pingyang | 平陽 | Linfen, Shanxi | 今山西臨汾
ningping 33.75,115.25 battle ~ | Ningping | 寧平城 | Near Dancheng, Henan | 今河南鄲城一帶
xiangguo 37.07,114.50 city | Xiangguo | 襄國 | Xingtai, Hebei | 今河北邢台
guzang2 37.93,102.64 city | Guzang | 姑臧 | Wuwei, Gansu | 今甘肅武威
jinyang 37.72,112.48 city | Jinyang | 晉陽 | Taiyuan | 今山西太原
jingkou 32.21,119.45 city | Jingkou | 京口 | Zhenjiang, Jiangsu | 今江蘇鎮江
yongqiu 34.55,114.78 city | Yongqiu | 雍丘 | Qi County, Henan | 今河南杞縣
wuchang 30.39,114.89 city | Wuchang | 武昌 | Ezhou, Hubei | 今湖北鄂州
liyang 31.72,118.37 city | Liyang | 歷陽 | He County, Anhui | 今安徽和縣
jicheng 41.55,120.9 battle ~ | Jicheng | 棘城 | Near Yi County, Liaoning | 今遼寧義縣一帶
longcheng 41.57,120.45 city | Longcheng | 龍城 | Chaoyang, Liaoning | 今遼寧朝陽
hwando 41.15,126.15 city | Hwando | 丸都 | Ji'an, Jilin | 今吉林集安
liantai 38.4,115.0 battle ~ | Liantai | 廉臺 | Near Wuji, Hebei | 今河北無極一帶
kuaiji2 30.0,120.58 city | Kuaiji (Orchid Pavilion) | 會稽（蘭亭） | Shaoxing, Zhejiang | 今浙江紹興
bashang 34.2,109.1 city | Bashang | 灞上 | East of Xi'an | 今西安東郊
jiangling 30.35,112.19 city | Jiangling | 江陵 | Jingzhou, Hubei | 今湖北荊州
fangtou 35.6,114.35 battle ~ | Fangtou | 枋頭 | Xun County, Henan | 今河南浚縣
jincheng 32.12,118.95 city ~ | Jincheng | 金城 | Near Nanjing | 今南京附近
xiangyang2 32.02,112.12 battle | Xiangyang | 襄陽
qiuci2 41.72,82.95 city | Qiuci | 龜茲 | Kucha, Xinjiang | 今新疆庫車
luojian 32.4,117.3 battle ~ | Luojian | 洛澗 | East of Shouyang | 今安徽淮南東
feishui 32.62,116.80 battle | Fei River | 淝水 | Shou County, Anhui | 今安徽壽縣
wujiang5 34.45,107.65 city ~ | Mount Wujiang | 五將山 | Qishan, Shaanxi | 今陝西岐山
shengle 40.37,111.82 city | Shengle | 盛樂 | Horinger, Inner Mongolia | 今內蒙古和林格爾
zhongshan 38.52,114.98 city | Zhongshan | 中山 | Dingzhou, Hebei | 今河北定州
zhangzi 36.12,112.88 city | Zhangzi | 長子 | Shangdang, Shanxi | 今山西長子
canhe 40.4,112.9 battle ~ | Canhe Slope | 參合陂 | Usually placed near Liangcheng, Inner Mongolia | 多認為在今內蒙古涼城一帶
pingcheng 40.09,113.30 city | Pingcheng | 平城 | Datong, Shanxi | 今山西大同
dunhuang 40.14,94.66 city | Dunhuang | 敦煌
zhangye 38.93,100.45 city | Zhangye | 張掖
ledu 36.48,102.40 city | Ledu | 樂都 | Haidong, Qinghai | 今青海海東
wanchuan 35.6,103.2 city ~ | Fuhan | 枹罕 | Linxia, Gansu | 今甘肅臨夏
haidao 30.1,122.1 city ~ | Islands off Kuaiji | 會稽外海島嶼 | Zhoushan | 今舟山群島
chaibi 35.7,111.4 battle ~ | Chaibi | 柴壁 | Near Xiangfen, Shanxi | 今山西襄汾一帶
tongwan 37.99,108.85 city | Tongwan | 統萬城 | Jingbian, Shaanxi | 今陝西靖邊
guanggu 36.70,118.48 battle | Guanggu | 廣固 | Qingzhou, Shandong | 今山東青州
panyu 23.13,113.27 city | Panyu | 番禺 | Guangzhou | 今廣州
wuxing 34.55,110.3 battle | Tong Pass | 潼關
queyue 35.9,115.9 battle ~ | Crescent formation on the Yellow River | 卻月陣（黃河北岸） | Exact site unknown | 確切地點不明
jianye 24.6,118.4 city ~ | Quanzhou coast | 閩南海岸`);
WHO(`wudi jin 236–290 | Emperor Wu (Sima Yan) | 晉武帝司馬炎 | Reunited China | 統一天下的開國皇帝
huidi jin 259–307 | Emperor Hui | 晉惠帝司馬衷 | Emperor unable to rule | 無力治國的皇帝
jia jin 257–300 | Empress Jia Nanfeng | 賈南風 | Real ruler from 291 to 300 | 291 至 300 年實際掌權的皇后
lun jin ?–301 | Sima Lun, Prince of Zhao | 趙王司馬倫 | Usurper of 301 | 301 年篡位
yue jin ?–311 | Sima Yue, Prince of Donghai | 東海王司馬越 | Last of the eight princes | 八王中最後的勝利者
wangyan jin 256–311 | Wang Yan | 王衍 | Minister and master of fine talk | 善於清談的宰輔
liuyuan hanzhao c.250–310 | Liu Yuan | 劉淵 | Xiongnu noble who revived the name of Han | 以漢為國號的匈奴貴族
liucong hanzhao ?–318 | Liu Cong | 劉聰 | Took Luoyang and two emperors | 攻陷洛陽、俘虜兩位晉帝
liuyao hanzhao ?–329 | Liu Yao | 劉曜 | Last great ruler of Han-Zhao | 漢趙最後的君主
shile lzhao 274–333 | Shi Le | 石勒 | From slave to emperor | 由奴隸成為皇帝
shihu lzhao 295–349 | Shi Hu | 石虎 | Violent ruler of Later Zhao | 後趙暴君
lite chenghan ?–303 | Li Te | 李特 | Leader of the refugees in Sichuan | 入蜀流民首領
lixiong chenghan 274–334 | Li Xiong | 李雄 | Founder of Cheng-Han | 建立成漢
zhanggui fliang 255–314 | Zhang Gui | 張軌 | Governor who kept Liang safe | 保全河西的涼州刺史
yuandi jin 276–323 | Emperor Yuan (Sima Rui) | 晉元帝司馬睿 | First emperor at Jiankang | 東晉首位皇帝
wangdao jin 276–339 | Wang Dao | 王導 | Architect of the Eastern Jin | 東晉的奠基者
wangdun jin 266–324 | Wang Dun | 王敦 | General who marched on the capital | 舉兵攻入京城的大將
zuti jin 266–321 | Zu Ti | 祖逖 | Crossed the river to win back the north | 渡江北伐的志士
sujun rebel ?–328 | Su Jun | 蘇峻 | Rebel who burned Jiankang | 焚掠建康的叛將
taokan jin 259–334 | Tao Kan | 陶侃 | Governor who crushed Su Jun | 平定蘇峻的名將
murongh fyan 297–348 | Murong Huang | 慕容皝 | First king of Former Yan | 前燕開國君主
ranmin ran ?–352 | Ran Min | 冉閔 | Destroyed Later Zhao | 滅後趙的漢人將領
murongke fyan ?–367 | Murong Ke | 慕容恪 | Yan regent and general | 前燕名將、輔政
huanwen jin 312–373 | Huan Wen | 桓溫 | Three northern expeditions | 三次北伐的權臣
wangxizhi jin 303–361 | Wang Xizhi | 王羲之 | Calligrapher | 書聖
fujian fqin 337–385 | Fu Jian | 苻堅 | Unifier of the north | 統一北方的前秦天王
wangmeng fqin 325–375 | Wang Meng | 王猛 | Fu Jian's chancellor | 苻堅的宰相
murongchui lyan 326–396 | Murong Chui | 慕容垂 | Exile who rebuilt Yan | 流亡後重建燕國
xiean jin 320–385 | Xie An | 謝安 | Calm head of the Jin government | 從容主政的宰相
xiexuan jin 343–388 | Xie Xuan | 謝玄 | Commander at the Fei River | 淝水之戰前線統帥
lvguang lliang 337–400 | Lü Guang | 呂光 | Marched to Kucha, founded Later Liang | 遠征龜茲，建立後涼
yaochang hqin 330–394 | Yao Chang | 姚萇 | Killed Fu Jian, founded Later Qin | 殺苻堅，建立後秦
yaoxing hqin 366–416 | Yao Xing | 姚興 | Patron of Buddhism | 推崇佛教的後秦君主
kumarajiva hqin 344–413 | Kumarajiva | 鳩摩羅什 | Translator from Kucha | 來自龜茲的譯經大師
faxian jin 337–c.422 | Faxian | 法顯 | Monk who walked to India | 徒步赴印度的僧人
gui wei 371–409 | Tuoba Gui (Emperor Daowu) | 拓跋珪（道武帝） | Founder of Northern Wei | 北魏開國皇帝
sunen rebel ?–402 | Sun En | 孫恩 | Daoist rebel of the islands | 五斗米道海上叛軍首領
luxun rebel ?–411 | Lu Xun | 盧循 | Sun En's successor | 孫恩的繼承者
huanx huanxuan 369–404 | Huan Xuan | 桓玄 | Huan Wen's son; emperor for months | 桓溫之子，稱帝數月
liuyu song 363–422 | Liu Yu | 劉裕 | From poor soldier to founder of Song | 由貧寒軍人成為劉宋開國皇帝
bobo xia 381–425 | Helian Bobo | 赫連勃勃 | Founder of Xia | 夏國建立者
mengxun bliang 368–433 | Juqu Mengxun | 沮渠蒙遜 | Ruler of Northern Liang | 北涼君主
taiwu wei 408–452 | Tuoba Tao (Emperor Taiwu) | 拓跋燾（太武帝） | Unified the north | 統一北方`);
SRC(`jd Jin dynasty (266–420) | 晉朝
wd Emperor Wu of Jin | 晉武帝
jn Jia Nanfeng | 賈南風
ep War of the Eight Princes | 八王之亂
sl Sima Lun | 司馬倫
qw Qi Wannian | 齊萬年
sk Sixteen Kingdoms | 十六國
up Upheaval of the Five Barbarians | 五胡亂華
ly Liu Yuan (Han-Zhao) | 劉淵
hz Han-Zhao | 漢趙
yj Disaster of Yongjia | 永嘉之亂
le Shi Le | 石勒
lz Later Zhao | 後趙
ch Cheng-Han | 成漢
lt Li Te | 李特
fl Former Liang | 前涼
md Emperor Min of Jin | 晉愍帝
yd Emperor Yuan of Jin | 晉元帝
wo Wang Dao | 王導
wu Wang Dun | 王敦
zt Zu Ti | 祖逖
sj Su Jun | 蘇峻
sh Shi Hu | 石虎
mh Murong Huang | 慕容皝
rm Ran Min | 冉閔
fy Former Yan | 前燕
mk Murong Ke | 慕容恪
hw Huan Wen | 桓溫
wx Lantingji Xu | 蘭亭集序
fq Former Qin | 前秦
fj Fu Jian (337–385) | 苻堅
wm Wang Meng (Former Qin) | 王猛
mg Mogao Caves | 莫高窟
mc Murong Chui | 慕容垂
fr Battle of Fei River | 淝水之戰
xa Xie An | 謝安
hy Later Yan | 後燕
hq Later Qin | 後秦
yc Yao Chang | 姚萇
km Kumārajīva | 鳩摩羅什
lg Lü Guang | 呂光
nw Northern Wei | 北魏
dw Emperor Daowu of Northern Wei | 北魏道武帝
cs Battle of Canhe Slope | 參合陂之戰
nl Northern Liang | 北涼
sn Sun En | 孫恩
fx Faxian | 法顯
hx Huan Xuan | 桓玄
hb Helian Bobo | 赫連勃勃
tw Tongwancheng | 統萬城
lu Liu Yu's Northern Expeditions | 劉裕北伐
sw Emperor Wu of Song | 宋武帝
tb Emperor Taiwu of Northern Wei | 北魏太武帝
x1 Tuoba Yilu | 拓跋猗盧
x2 Duan Pidi | 段匹磾
x3 https://zh.wikisource.org/wiki/%E6%99%89%E6%9B%B8/%E5%8D%B7006 | Book of Jin, ch. 6 (Chinese text) | 《晉書》卷6 帝紀第六
x4 Duan tribe | 段部
x5 https://zh.wikisource.org/wiki/%E6%99%89%E6%9B%B8/%E5%8D%B7008 | Book of Jin, ch. 8 (Chinese text) | 《晉書》卷8 帝紀第八
x6 Fu Jian (317–355) | 苻健
x7 Murong Jun | 慕容儁
x8 https://zh.wikisource.org/wiki/%E6%99%89%E6%9B%B8/%E5%8D%B7110 | Book of Jin, ch. 110 (Chinese text) | 《晉書》卷110 載記第十
x9 Murong Wei | 慕容暐
x10 https://zh.wikisource.org/wiki/%E8%B3%87%E6%B2%BB%E9%80%9A%E9%91%91/%E5%8D%B7103 | Zizhi Tongjian, ch. 103 (Chinese text) | 《資治通鑑》卷103
x11 Chouchi | 仇池
x12 Western Yan | 西燕
x13 Western Qin | 西秦
x14 Emperor Xiaowu of Jin | 晉孝武帝
x15 https://zh.wikisource.org/wiki/%E8%B3%87%E6%B2%BB%E9%80%9A%E9%91%91/%E5%8D%B7108 | Zizhi Tongjian, ch. 108 (Chinese text) | 《資治通鑑》卷108
x16 https://zh.wikipedia.org/wiki/%E5%A7%9A%E8%88%88 | Chinese Wikipedia: 姚興 | 姚興（中文維基百科）
x17 Feng Ba | 馮跋
x18 Gwanggaeto the Great | 廣開土王
x19 Western Liang (Sixteen Kingdoms) | 西涼
x20 Tufa Rutan | 禿髮傉檀
x21 Emperor Mingyuan of Northern Wei | 北魏明元帝
x22 Tuyuhun | 吐谷渾`);
E('reunion','west',{y:280,y2:290},'luoyang2','jin','wudi','wd jd',['One empire again, for a while','短暫的太平'],['After taking Wu in 280, Emperor Wu rules the whole land from Luoyang. The census rises to 16 million people. He trims the provincial garrisons and trusts his own relatives instead, giving princes land, offices and in time armies. He leaves the throne to a son everyone knows cannot rule.','280 年滅吳後，晉武帝在洛陽統治全國，戶籍人口增至一千六百萬。他裁減州郡兵，改而信賴宗室，讓諸王擁有封地、官職與兵權，又把皇位傳給眾所周知無力治國的兒子。'],
{works:[W(JS,FX,['The Book of Jin pictures the conqueror at leisure: ten thousand women, and a goat cart that chose where he would spend the night.','《晉書》描寫征服者的享樂：後宮近萬人，皇帝乘羊車任其行走，停在哪裡就在哪裡過夜。'],'常乘羊車，恣其所之，至便宴寢。','He would ride in a cart drawn by goats and let them go where they liked; wherever they stopped, he feasted and slept.',ws('晉書/卷031'))],unc:['The census counted registered households only. The true population was much larger.','戶籍只計算登記在冊的人口，實際人數多得多。']});
E('jianan','west',{y:291},'luoyang2','jin','jia huidi','jn ep',['Empress Jia takes control','賈后掌權'],['Within a year of Emperor Wu\'s death the empress, Jia Nanfeng, has the regent Yang Jun killed. Then she uses one prince to kill another and disposes of him too. For nine years she governs through able ministers, and the realm is fairly quiet.','武帝死後不到一年，皇后賈南風便誅殺輔政的楊駿，再利用楚王殺汝南王，隨後又除掉楚王。此後九年她任用張華等能臣，朝政大致平穩。'],
{works:[W(JS,FX,['Told that people were starving, Emperor Hui is said to have asked this.','聽說百姓餓死，惠帝據說這樣問。'],'何不食肉糜？','Why don\'t they eat minced meat porridge?',ws('晉書/卷004'))]});
E('qiwannian','west',{y:294,y2:299},'guanzhong','jin','','qw up',['Revolt in the west; a warning ignored','齊萬年之亂與徙戎論'],['Di and Qiang people settled in Guanzhong rise under Qi Wannian, and famine follows the fighting. In 299 the official Jiang Tong writes "On Relocating the Rong", noting that half the people of Guanzhong are not Chinese. His plan to send them away is not taken up.','定居關中的氐、羌人在齊萬年領導下起事，戰亂之後又逢饑荒。299 年江統寫下〈徙戎論〉，指出關中人口半數為戎狄，主張將他們遷回故地，朝廷未予採納。'],
{r:[R('rebel',['Qi Wannian','齊萬年'],'35.2,106.8 34.6,107.8')],works:[W(JS,FX,['Another official, Suo Jing, points at the bronze camels before the palace gate.','另一位官員索靖指著宮門前的銅駝感嘆。'],'會見汝在荊棘中耳！','I shall yet see you standing among thorns!',ws('晉書/卷060'))]});
E('lun','princes',{y:300,y2:301},'luoyang2','jin','lun jia huidi','sl ep',['Sima Lun kills the empress and takes the throne','趙王倫篡位'],['When Empress Jia poisons the crown prince, Sima Lun uses the outrage to kill her, and in 301 makes himself emperor. Three princes with armies at Xuchang, Ye and Chang\'an march on him within months. From now on every prince with troops can make a government.','賈后毒死太子，司馬倫趁眾怒殺她，301 年自立為帝。鎮守許昌、鄴、長安的三王數月內就起兵討伐。從此只要手握軍隊，諸王就能另立朝廷。'],
{r:[R('jin',['Sima Jiong','齊王司馬冏'],'34.0,113.8 luoyang2'),R('jin',['Sima Ying','成都王司馬穎'],'ye luoyang2')],works:[W(JS,FX,['So many of his followers were given offices that sable tails for their hats ran out.','他大封黨羽，做官帽的貂尾不夠用，成語「狗尾續貂」由此而來。'],'貂不足，狗尾續。','Not enough sable? Finish it off with dog\'s tail.',ws('晉書/卷059'))]});
E('lite','princes',{y:301,y2:304},'chengdu','chenghan jin','lite lixiong','lt ch',['Refugees take Sichuan','流民入蜀，成漢建國'],['Famine refugees from the northwest, many of them Ba-Di, are ordered out of Sichuan with no food for the road. Li Te leads them in revolt and is killed in 303. His son Li Xiong takes Chengdu and makes himself king in 304, one of the first of the "sixteen kingdoms".','西北來的饑民（許多是巴氐人）被限期離開四川，卻沒有糧食上路。李特率眾反抗，303 年戰死。其子李雄攻下成都，304 年稱王，是「十六國」中最早的政權之一。'],
{r:[R('chenghan','lite','longyou hanzhong 31.5,104.8 chengdu')],set:'chenghan:shu,ba'});
E('princes','princes',{y:303,y2:304},'luoyang2','jin steppe','huidi yue','ep up',['The princes tear Luoyang apart','諸王混戰'],['Sima Ai holds Luoyang for months against the princes of Chengdu and Hejian, until Sima Yue betrays him and he is burned alive. The emperor is dragged from army to army; at Dangyin an arrow hits him in the face. Each side hires Xianbei and Xiongnu horsemen.','長沙王乂死守洛陽數月，遭東海王越出賣後被活活烤死。惠帝被各軍挾持，在蕩陰之戰中臉上中箭。各方紛紛引鮮卑、匈奴騎兵助戰。'],
{r:[R('jin',['Zhang Fang from Chang\'an','長安張方軍'],'changan luoyang2'),R('jin',['Lu Ji from Ye','鄴城陸機軍'],'ye luoyang2')],works:[W(JS,FX,['The writer Lu Ji, blamed for the defeat of an army he should never have led, says this before his execution.','文學家陸機被委以重兵而大敗，臨刑前留下這句嘆息。'],'華亭鶴唳，豈可復聞乎！','The cranes calling at Huating, shall I ever hear them again?',ws('晉書/卷054'))]});
E('liuyuan','princes',{y:304},'lishi','hanzhao jin','liuyuan','ly hz',['Liu Yuan proclaims a new Han','劉淵建漢'],['Liu Yuan, a Xiongnu noble educated in Luoyang, goes home to raise cavalry for a prince and raises a state instead. Since his ancestors were married to Han princesses, he takes the name Han and honours the old Han emperors.','在洛陽受教育的匈奴貴族劉淵，藉口替成都王召集騎兵返回故地，卻趁機自立。他以先祖曾娶漢朝公主為由，定國號為漢，追尊漢朝皇帝。'],
{r:[R('hanzhao','liuyuan','ye jinyang lishi')],set:'hanzhao:pingyang'});
E('endprinces','princes',{y:306},'changan','jin','yue huidi','ep jd',['The last prince standing','八王之亂落幕'],['Sima Yue\'s army storms Chang\'an, his Xianbei troops kill some 20,000 people there, and he brings the emperor back to Luoyang. Emperor Hui dies in January 307, perhaps poisoned. Sixteen years of civil war have emptied the treasury and the garrisons.','東海王越的軍隊攻入長安，鮮卑兵屠殺約兩萬人，再把皇帝接回洛陽。惠帝於 307 年 1 月去世，可能是中毒。十六年內戰耗盡了國庫與守軍。'],
{r:[R('jin','yue','xu 34.4,113.6 luoyang2 changan luoyang2')]});
E('zhanggui','fall',{y:301,y2:313},'guzang2','fliang jin','zhanggui','fl sk',['Zhang Gui keeps the west safe','張軌保涼州'],['Governor of Liang since 301, Zhang Gui beats off raiders, opens schools and mints coins again. Scholars and farmers flee to him from the ruined heartland. His family will rule the corridor for some seventy years, loyal to Jin in name.','301 年出任涼州刺史的張軌擊退寇掠、興辦學校、恢復鑄錢。中原士人與百姓紛紛前來避難。張氏在名義上忠於晉朝，治理河西約七十年。'],
{date:{y:308,approx:1},r:[R('fliang',['Refugees from the heartland','中原難民'],'luoyang2 changan 35.6,104.6 guzang2')],set:'fliang:guzang,dunhuangr'});
E('ningping','fall',{y:311,m:5,approx:1},'ningping','hanzhao jin','shile yue wangyan','yj le',['Shi Le destroys the Jin army','寧平城之戰'],['Sima Yue leaves the capital with the last field army and dies on the march. Shi Le, once sold as a slave, rides down the huge column escorting the coffin and shoots into the packed crowd. More than 100,000 soldiers and nobles die.','東海王越帶走最後的主力離開京城，途中病死。曾被賣為奴隸的石勒追上護送靈柩的龐大隊伍，以騎兵包圍射殺，王公士卒死者十餘萬。'],
{grp:'yongjia',r:[R('jin','yue','luoyang2 34.0,114.2 ningping'),R('hanzhao','shile','32.6,113.4 33.5,114.4 ningping')],works:[W(JS,FX,['The captured minister Wang Yan says he never cared for office. Shi Le answers him.','被俘的王衍辯稱自己從不想做官，石勒怒斥他。'],'破壞天下，正是君罪。','The ruin of the world is precisely your crime.',ws('晉書/卷043'))]});
E('yongjia','fall',{y:311,m:7,d:13},'luoyang2','hanzhao jin','liucong liuyao','yj hz le',['Luoyang falls','洛陽淪陷'],['Starving Luoyang is taken by the armies of Liu Cong. The palaces and tombs are looted and burned, more than 30,000 people are killed, and Emperor Huai is led away. The Yongjia era gives its name to the catastrophe. Families stream south across the Yangtze. In the east Shi Le, still a general of Han, ranges over Hebei.','飢餓的洛陽被劉聰的軍隊攻破，宮殿陵墓遭搶掠焚毀，三萬多人喪生，懷帝被俘。這場浩劫以年號「永嘉」為名，無數家庭南渡長江。東邊則有仍屬漢國的石勒橫行河北。'],
{grp:'yongjia',r:[R('hanzhao','liuyao','pingyang2 luoyang2'),R('jin',['Refugees going south','南渡士民'],'luoyang2 ningping huainan jiankang')],set:'hanzhao:luoyang,bing,yanz lzhao:ji',works:[W(JS,FX,['At a feast in 313 Liu Cong makes the captive emperor pour wine in a servant\'s blue robe. An old Jin official bursts into tears, and both are killed.','313 年劉聰在宴會上命被俘的懷帝穿青衣斟酒，晉朝舊臣庾珉當場痛哭，兩人隨後都被殺。'],'劉聰大會，使帝著青衣行酒。','Liu Cong held a great feast and made the emperor put on blue and serve the wine.',ws('晉書/卷005')),W(['Song of Prince Yong\'s Eastern Tour (Tang poem)','〈永王東巡歌〉（唐詩）'],['Li Bai, 757','李白，757 年'],['Four and a half centuries later Li Bai compares another flight south to Yongjia.','四百多年後的安史之亂中，李白仍以永嘉比喻當時的南逃。'],'三川北虜亂如麻，四海南奔似永嘉。','Northern raiders by the Three Rivers, tangled as hemp; all within the seas flee south as in Yongjia.',ws('永王東巡歌'))],unc:['Shi Le was still a general of Han-Zhao; the map marks his base in Hebei separately from this point.','此時石勒仍是漢趙將領，圖上從這一幕起把他在河北的根據地另外標示。']});
E('zuti','fall',{y:313,y2:321},'yongqiu','jin lzhao','zuti shile','zt jd',['Zu Ti crosses the river','祖逖北伐'],['Zu Ti asks the prince at Jiankang for an army and gets a title, rations for a thousand men and no weapons. He casts his own arms, wins over local forts and recovers most of Henan. When the court sends someone to supervise him, he falls ill and dies in 321.','祖逖向坐鎮建康的司馬睿請兵北伐，只得到官銜、千人口糧與布匹，沒有兵器。他自行鑄造武器、聯合各地塢堡，收復河南大部分土地。朝廷卻派人監督他，321 年他憂憤病逝。'],
{r:[R('jin','zuti','jingkou 33.6,119.0 34.0,116.4 yongqiu')],works:[W(JS,FX,['His oath in midstream, beating the oar.','他船到江心時敲槳立誓，「中流擊楫」即出於此。'],'祖逖不能清中原而復濟者，有如大江！','If I cross back without having cleared the Central Plains, may I be as this great river!',ws('晉書/卷062')),W(JS,FX,['As young men he and Liu Kun heard a cock crow at midnight and got up to practise with their swords.','年輕時他與劉琨半夜聽見雞叫，便起床練劍，這就是「聞雞起舞」。'],'此非惡聲也。','That is no evil sound.',ws('晉書/卷062'))]});
E('changan316','fall',{y:316,m:12,d:11},'changan','hanzhao jin','liuyao','md hz x1',['The Western Jin ends at Chang\'an','長安投降，西晉滅亡'],['A boy emperor holds out in ruined Chang\'an, where fewer than a hundred households are left. Liu Yao cuts off the grain. Emperor Min comes out in a goat cart, bare to the waist, with a jade in his mouth, the ritual of surrender. In the north Jin had made the Tuoba chief King of Dai in 315, in return for his help.','少年皇帝在殘破的長安苦撐，城中只剩不到百戶。劉曜切斷糧道後，愍帝乘羊車、袒露上身、口銜玉璧出城投降。北方的拓跋部首領因助晉有功，315 年受封為代王。'],
{r:[R('hanzhao','liuyao','pingyang2 35.0,110.0 changan')],set:'hanzhao:guanzhong wei:dair'});
E('eastjin','fall',{y:317,y2:318},'jiankang','jin','yuandi wangdao','yd wo',['A new court at Jiankang','東晉建立'],['Sima Rui, a minor prince, has been at Jiankang since 307. With the help of Wang Dao he has won over the old families of the south. He becomes king in 317 and emperor in 318. The great clans from the north hold the real power.','司馬睿原是疏遠的宗室，307 年起坐鎮建康，在王導協助下爭取到江南大族支持，317 年稱晉王，318 年稱帝。實權握在南渡的世家大族手中。'],
{works:[W(JS,FX,['A saying of the day about the Wang clan and the Sima.','當時流傳的俗語，指琅邪王氏與司馬氏共掌天下。'],'王與馬，共天下。','The Wangs and the Simas share the realm.',ws('晉書/卷098')),W(SS,LQ,['Exiles picnic at the New Pavilion and weep over the view. Only Wang Dao is angry.','南渡士人在新亭聚會，看著江景落淚，只有王導變色斥責。'],'當共戮力王室，克復神州，何至作楚囚相對！','We should be putting our strength together for the royal house and winning back the sacred land. Why sit facing each other like prisoners from Chu!',ws('世說新語/言語'))]});
E('twozhao','zhao',{y:319},'xiangguo','lzhao hanzhao','shile liuyao','le lz x2',['Two Zhao states','兩趙並立'],['A coup wipes out Liu Cong\'s family. Liu Yao takes the throne at Chang\'an and renames the state Zhao. Shi Le breaks with him and declares his own Zhao at Xiangguo. Shi Le cannot read, but has the histories read to him. The eastern provinces, which he had conquered himself, go with him, and in the same year he takes You province from the last Jin loyalists.','政變使劉聰一族覆滅。劉曜在長安即位，改國號為趙；石勒與他決裂，在襄國另建趙國。石勒不識字，卻常請人讀史書給他聽。他親手打下的東部各州隨他而去，同年又從晉朝殘餘勢力手中奪下幽州。'],
{set:'lzhao:bing,you,pingyang,yanz',works:[W(JS,FX,['Wang Yan heard the boy Shi Le shouting at a city gate years before and sent men after him, too late.','多年前王衍在洛陽城門聽見少年石勒長嘯，派人去抓，卻已不見蹤影。'],'向者胡雛，吾觀其聲視有奇志，恐將為天下之患。','That barbarian boy just now: from his voice and look he has strange ambitions. I fear he will be the trouble of the world.',ws('晉書/卷104'))]});
E('wangdun','zhao',{y:322,y2:324},'jiankang','jin','wangdun yuandi wangdao','wu wo',['Wang Dun marches on the capital','王敦之亂'],['Emperor Yuan tries to curb the Wang clan, and Wang Dun comes down the river and takes Jiankang without much of a fight. The emperor dies in despair. In 324 Wang Dun tries again and dies of illness while his army is beaten.','元帝想削弱王氏，王敦便從武昌順江而下，輕易攻入建康，元帝憂憤而死。324 年王敦再度起兵，途中病死，軍隊潰敗。'],
{r:[R('jin','wangdun','wuchang 29.8,116.4 31.4,118.2 jiankang')],works:[W(SS,LQ,['The future Emperor Ming as a child: which is farther, the sun or Chang\'an? One day he says the sun, the next day Chang\'an, and explains.','後來的明帝幼時被問：太陽與長安哪個遠？他第一天說太陽遠，第二天卻說太陽近，理由如下。'],'舉目見日，不見長安。','I lift my eyes and see the sun; I do not see Chang\'an.',ws('世說新語/夙惠'))]});
E('sujun','zhao',{y:327,y2:329},'jiankang','rebel jin','sujun taokan','sj jd',['Su Jun burns the palace','蘇峻之亂'],['Ordered to give up his troops, the general Su Jun crosses the Yangtze and storms Jiankang in 328. Palaces, archives and offices burn. Tao Kan and Wen Jiao come down from the middle Yangtze, and Su Jun is killed in a skirmish.','朝廷要收回兵權，將領蘇峻便渡江起兵，328 年攻陷建康，宮殿、檔案與官署付之一炬。陶侃、溫嶠從長江中游率軍來救，蘇峻在交戰中被殺。'],
{r:[R('rebel','sujun','liyang jiankang'),R('jin','taokan','jiangling wuchang 29.8,116.2 jiankang')]});
E('luoyang328','zhao',{y:328,y2:329},'luoyang2','lzhao hanzhao','shile liuyao','le hz x3',['Shi Le captures Liu Yao','石勒擒劉曜'],['Liu Yao besieges Luoyang. Shi Le marches there in deep winter and attacks. Liu Yao, drunk before the battle as was his habit, falls from his horse and is taken. By 329 Later Zhao holds almost all the north. In the 320s Shi Le had also taken Qing, Xu and Yu provinces from Jin and its allies.','劉曜圍攻洛陽，石勒在嚴冬親率大軍來戰。劉曜習慣戰前飲酒，醉中墜馬被俘。329 年後趙幾乎統一北方。320 年代，石勒也已從晉朝與依附晉朝的勢力手中奪下青、徐、豫等州。'],
{r:[R('hanzhao','liuyao','changan luoyang2'),R('lzhao','shile','xiangguo 35.4,114.2 luoyang2')],set:'lzhao:luoyang,guanzhong,longyou,yu,qing,xu,hetao',works:[W(JS,FX,['Shi Le on where he stands among emperors. "Who will kill the deer" is still a common phrase.','石勒評論自己與歷代帝王的高下，「鹿死誰手」一語出自這裡。'],'脫遇光武，當並驅於中原，未知鹿死誰手。','Had I met Guangwu, we would have raced side by side on the Central Plains, and who knows at whose hand the deer would have died.',ws('晉書/卷105'))]});
E('shihu','zhao',{y:334,y2:338},'jicheng','lzhao fyan','shihu murongh','sh mh x4',['Shi Hu seizes power and fails against Yan','石虎奪位，棘城之敗'],['After Shi Le\'s death his nephew Shi Hu kills the heirs and moves the capital to Ye, where he builds huge palaces with forced labour. In 338 he attacks the Murong Xianbei at Jicheng with, it is said, hundreds of thousands of men and has to retreat. The rival Duan are destroyed in the same year and their land is divided. The Murong already control Liaodong, though still in the name of Jin.','石勒死後，姪子石虎誅殺繼承人，遷都鄴城，徵調民力大興宮室。338 年他號稱率數十萬大軍攻打慕容鮮卑的棘城，無功而退。與慕容氏相爭的段部同年滅亡，土地遭瓜分；遼東也早由名義上奉晉的慕容氏控制。'],
{r:[R('lzhao','shihu','ye 39.9,116.4 40.2,119.4 jicheng')],set:'fyan:liaoxi,liaodong'});
E('hwando','zhao',{y:342},'hwando','fyan goguryeo','murongh','mh fy',['The Murong sack the Goguryeo capital','慕容皝破丸都'],['Newly settled at Longcheng, Murong Huang takes the hard southern road against Goguryeo and surprises its king. He burns Hwando, digs up the late king\'s body and carries off 50,000 people. His back secure, he can turn to China.','慕容皝剛遷都龍城，便取險峻的南道突襲高句麗，焚毀丸都，掘走先王遺體，擄走五萬多人。後方穩固後，他得以轉向中原。'],
{r:[R('fyan','murongh','longcheng liaodong hwando')]});
E('shu347','zhao',{y:347},'chengdu','jin chenghan','huanwen','hw ch',['Huan Wen takes Sichuan','桓溫滅成漢'],['With barely ten thousand men and no permission from court, Huan Wen goes up the gorges and defeats Cheng-Han at the walls of Chengdu. A drummer beats the advance by mistake when he means the retreat. Success makes him the strongest man in the south.','桓溫只帶約一萬人，未等朝廷批准就逆三峽而上，在成都城下擊敗成漢。據說關鍵時刻鼓手誤把退兵敲成進軍。此役使他成為南方最有權勢的人。'],
{r:[R('jin','huanwen','jiangling 30.8,109.4 29.6,106.5 chengdu')],set:'jin:shu,ba'});
E('ranmin','yanqin',{y:350},'ye','ran lzhao','ranmin','rm lz x5 x6',['Ran Min and the killing at Ye','冉閔與鄴城屠殺'],['Shi Hu dies in 349 and his sons murder one another. Ran Min, a Chinese general adopted into the family, seizes Ye. When the Jie desert him he offers rewards for their heads, and over 200,000 people are said to have been killed. He takes the throne as emperor of Wei. Many Later Zhao governors south of the Yellow River go over to Jin, while the Fu clan marches west and takes Chang\'an.','349 年石虎去世，諸子自相殘殺。石氏收養的漢人將領冉閔奪取鄴城，見胡羯不為己用，便懸賞殺胡，據載死者二十餘萬。他自立為帝，國號魏。後趙在黃河以南的守將紛紛降晉，苻氏則率眾西入長安。'],
{set:'ran:ji fqin:guanzhong,longyou jin:luoyang,yu,xu,yanz,qing',works:[W(JS,FX,['The Book of Jin notes that men with high noses and full beards were killed by mistake.','《晉書》記載許多高鼻多鬚的人也遭誤殺。'],'於時高鼻多鬚至有濫死者半。','At that time, of those with high noses and much beard, as many as half died who should not have.',ws('晉書/卷107'))],unc:['The figure of 200,000 is the Book of Jin\'s. Later Zhao, Ran Wei, Former Qin and Jin all claimed parts of the region in these years.','二十餘萬的數字出自《晉書》。這幾年後趙、冉魏、前秦與晉同時爭奪此區。']});
E('liantai','yanqin',{y:352},'liantai','fyan ran','murongke ranmin','mk rm x7 x8',['Liantai: chained cavalry against Ran Min','廉臺之戰'],['Former Qin has just been founded at Chang\'an by the Fu family. In the east Ran Min, outnumbered and mostly on foot, beats the Yan army again and again until Murong Ke draws him onto open ground and holds him with 5,000 archers on chained horses. Ran Min is taken and killed. Yan moves its capital to Ye in 357. Yan had taken Jicheng (Beijing) in 350, and over the next few years it wins Bing, Qing and Yan provinces.','苻氏剛在長安建立前秦。在東方，冉閔兵少且多步卒，仍屢敗燕軍，直到慕容恪把他引到平原，用五千名鐵鎖連馬的射手困住。冉閔被俘處死，前燕於 357 年遷都鄴城。前燕已在 350 年攻下薊城，此後幾年再取并、青、兗各州。'],
{r:[R('fyan','murongke','longcheng 39.9,116.4 liantai'),R('ran','ranmin','ye 37.6,114.8 liantai')],set:'fyan:ji,you,qing,yanz,bing'});
E('lanting','yanqin',{y:353,m:4,d:22,approx:1},'kuaiji2','jin','wangxizhi xiean','wx xa',['A spring party at the Orchid Pavilion','蘭亭雅集'],['On the third day of the third month, Wang Xizhi and some forty friends float wine cups down a stream near Kuaiji and write poems. His preface becomes the most admired piece of Chinese calligraphy. The original is lost; only copies survive.','三月初三，王羲之與四十多位友人在會稽曲水流觴、飲酒賦詩。他寫的序成為最受推崇的書法作品，真跡早已失傳，只剩摹本。'],
{works:[W(['Preface to the Orchid Pavilion Poems','〈蘭亭集序〉'],['Wang Xizhi, 353','王羲之，353 年'],['The mood turns in the middle, from the party to how quickly everything passes.','文章寫到一半，心境由歡聚轉為感嘆時光飛逝。'],'向之所欣，俯仰之間，已為陳跡，猶不能不以之興懷。','What we delighted in a moment ago is, between a look down and a look up, already a trace of the past, and still we cannot but be moved by it.',ws('蘭亭集序'))],unc:['Some scholars doubt that the preface as we have it is entirely by Wang Xizhi.','有學者懷疑現存序文是否全出自王羲之之手。']});
E('huanwen354','yanqin',{y:354},'bashang','jin fqin','huanwen wangmeng','hw fq',['Huan Wen within sight of Chang\'an','桓溫第一次北伐'],['Huan Wen marches up the Dan River and camps at Bashang, just outside Chang\'an. Old people come out weeping to see a Jin army again. Qin has harvested the wheat early, his supplies run out, and he turns back.','桓溫沿丹水北上，駐軍長安城外的灞上，老人流淚迎接久違的晉軍。但前秦搶先割光麥子，桓溫糧盡退兵。'],
{r:[R('jin','huanwen','jiangling xiangyang 33.7,110.2 bashang')],works:[W(JS,FX,['A ragged stranger named Wang Meng talks strategy with him while picking lice, and tells him why no one has joined him.','衣衫襤褸的王猛一邊抓虱子一邊暢談天下大勢（「捫虱而談」），並點出豪傑不來投靠的原因。'],'長安咫尺而不渡灞水，百姓未見公心故也。','Chang\'an is a foot away and you do not cross the Ba. The people have not seen your true intent, that is why.',ws('晉書/卷114'))]});
E('huanwen356','yanqin',{y:356},'luoyang2','jin','huanwen','hw jd',['Huan Wen recovers Luoyang','桓溫收復洛陽'],['On his second expedition Huan Wen defeats Yao Xiang on the Yi River, enters Luoyang and repairs the Jin tombs. He proposes to move the capital back. The great families, comfortable in the south, find reasons not to. Yan takes the city in 365.','桓溫第二次北伐，在伊水擊敗姚襄，進入洛陽並修復晉朝皇陵。他提議還都，安居江南的世族卻以各種理由推託。365 年洛陽又落入前燕手中。'],
{r:[R('jin','huanwen','jiangling xiangyang luoyang2')]});
E('fujian','yanqin',{y:357},'changan','fqin','fujian wangmeng','fj wm',['Fu Jian and Wang Meng','苻堅即位，重用王猛'],['Fu Jian, a Di prince raised on the Chinese classics, overthrows a murderous cousin. He gives full power to Wang Meng, who hangs corrupt nobles, repairs canals and opens schools. In a dozen years Qin becomes the best-run state in China.','熟讀儒家經典的氐族王子苻堅推翻殘暴的堂兄，將大權交給王猛。王猛嚴懲貪暴權貴、修水利、興學校，十多年間使前秦成為當時治理最好的國家。'],
{works:[W(ZT,SMG,['The chronicle on Qin under Wang Meng. Fu Jian compared their meeting to Liu Bei finding Zhuge Liang.','《通鑑》多次稱許王猛的治績。苻堅把兩人的相遇比作劉備得到諸葛亮。'],null,null,ws('資治通鑑/卷100'))]});
E('mogao','yanqin',{y:366},'dunhuang','fliang','','mg fl',['The first cave at Mogao','莫高窟開鑿'],['A monk named Yuezun sees golden light on a cliff near Dunhuang and cuts a cave to meditate in. An inscription of 698 tells the story. Over the next thousand years some 500 painted caves follow.','僧人樂僔在敦煌附近的崖壁看見金光，便開鑿洞窟修行，此事見於 698 年的碑記。此後一千年間陸續開鑿出約五百座彩繪洞窟。'],
{unc:['The earliest caves that survive date from the Northern Liang, around 420–440.','現存最早的洞窟約屬北涼時期（約 420–440 年）。']});
E('fangtou','yanqin',{y:369},'fangtou','fyan jin','huanwen murongchui','hw mc x5 x9',['Fangtou: the third expedition fails','枋頭之敗'],['Huan Wen dredges canals to bring boats up to the Yellow River and gets within reach of Ye. Drought dries up the channel, Murong Chui cuts the supply road, and the retreat becomes a disaster with 30,000 dead. Chui\'s jealous relatives then drive him into exile in Qin. Yan had already taken Xuchang in 364 and Luoyang in 365.','桓溫開鑿運河，讓船隊駛入黃河，逼近鄴城。但天旱水淺，慕容垂又切斷糧道，撤退演變成慘敗，損失三萬人。慕容垂卻因功高遭忌，被迫投奔前秦。在此之前，前燕已於 364 年攻下許昌、365 年攻下洛陽。'],
{r:[R('jin','huanwen','jiangdong 34.6,117.0 35.6,116.0 fangtou'),R('fyan','murongchui','ye fangtou 34.4,115.4')],set:'fyan:luoyang,yu',works:[W(JS,FX,['Passing willows he had planted as a young man, now ten spans round, Huan Wen weeps.','途中他看見年輕時種下的柳樹已粗達十圍，不禁落淚。'],'木猶如此，人何以堪！','If this has happened to trees, how can a man bear it!',ws('晉書/卷098')),W(JS,FX,['What he is said to have muttered on his pillow.','據說他曾撫枕而起，說出這句話。'],'既不能流芳後世，不足復遺臭萬載邪！','If I cannot leave a fragrance for ages to come, can I not at least leave a stench for ten thousand years?',ws('晉書/卷098'))]});
E('qinyan','yanqin',{y:370},'ye','fqin fyan','wangmeng fujian','wm fy x8',['Qin conquers Yan','前秦滅前燕'],['Wang Meng takes Luoyang and Huguan, then routs a Yan army several times his size at Lu River, whose commander had been selling water and firewood to his own men. Ye falls in December. Nearly ten million people pass under Qin. The Hedong area on the Fen river was already in Qin hands.','王猛先取洛陽、壺關，再於潞川擊潰數倍於己的燕軍，燕軍主帥竟向自己的士兵賣水賣柴。年底鄴城陷落，近千萬人口歸入前秦。汾水下游的河東一帶則早由前秦控制。'],
{r:[R('fqin','wangmeng','changan luoyang2 36.1,113.2 ye'),R('fqin','fujian','changan luoyang2 ye')],set:'fqin:luoyang,yu,ji,you,qing,yanz,bing,pingyang,liaoxi,liaodong'});
E('qinwest','fuj',{y:373,y2:376},'guzang2','fqin jin fliang wei','fujian wangmeng','fj fq x10 x11',['Fu Jian unites the north','苻堅統一北方'],['Qin takes Sichuan from Jin in 373, and in 376 conquers Former Liang and the Tuoba state of Dai. Between them Wang Meng dies, begging his lord not to attack Jin and to watch the Xianbei and Qiang. Chouchi had fallen in 371. The Xianbei chiefs of Longxi and the Xiongnu of the Ordos also submit.','前秦 373 年從東晉奪取四川，376 年又滅前涼與拓跋氏的代國。期間王猛病逝，臨終懇求苻堅不要攻打東晉，並提防鮮卑與羌人。仇池已於 371 年歸秦，隴西的鮮卑首領與河套的匈奴諸部也先後臣服。'],
{r:[R('fqin',['Qin army','前秦軍'],'changan hanzhong chengdu'),R('fqin',['Gou Chang','苟萇'],'changan longyou guzang2'),R('fqin',['Fu Luo','苻洛'],'you shengle')],set:'fqin:shu,ba,hanzhong,guzang,dunhuangr,huangzhong,dair,hetao',works:[W(JS,FX,['Wang Meng\'s dying advice.','王猛的臨終遺言。'],'鮮卑、羌虜，我之仇也，終為人患，宜漸除之，以便社稷。','The Xianbei and the Qiang are our enemies and will be our trouble in the end. Remove them little by little, for the good of the state.',ws('晉書/卷114'))]});
E('xiangyang379','fuj',{y:378,y2:379},'xiangyang2','fqin jin','','fq fr',['The siege of Xiangyang','襄陽之戰'],['Qin takes a year to starve out Xiangyang, whose women are said to have built an inner wall. The defender Zhu Xu is taken to Chang\'an and given office. Farther east, Xie Xuan\'s new Beifu army, recruited from northern refugees, wins its first battles.','前秦圍攻襄陽近一年才攻下，相傳城中婦女曾加築一道內牆（夫人城）。守將朱序被俘後在長安任官。東線方面，謝玄以北方流民組成的「北府兵」初試啼聲，連戰皆捷。'],
{r:[R('fqin',['Fu Pi','苻丕'],'changan 33.0,111.6 xiangyang2')],set:'fqin:xiangyang'});
E('lvguangw','fuj',{y:382,y2:385},'qiuci2','fqin','lvguang kumarajiva','lg km',['Lü Guang marches to Kucha','呂光西征龜茲'],['With 70,000 men Lü Guang crosses the desert, takes Kucha and overawes the oasis states. He loads 20,000 camels with treasure and brings back the monk Kumarajiva. When he reaches Liang, the empire that sent him no longer exists.','呂光率七萬大軍穿越沙漠，攻下龜茲，震懾西域各國，用兩萬頭駱駝載回珍寶，並帶回高僧鳩摩羅什。但他回到涼州時，派他出征的帝國已經瓦解。'],
{r:[R('fqin','lvguang','changan guzang2 dunhuang 42.0,86.4 qiuci2')]});
E('fei1','fuj',{y:383,m:9,approx:1},'changan','fqin jin','fujian murongchui yaochang','fj fr',['Fu Jian marches against his ministers\' advice','苻堅力排眾議南征'],['Nearly the whole court, his brother and his favourite monk are against it. Only the exiled Murong Chui and the Qiang general Yao Chang encourage him. The Book of Jin counts 600,000 infantry and 270,000 horse, strung out over hundreds of miles.','滿朝文武、弟弟苻融與他敬重的僧人都反對，只有投降的慕容垂與羌人將領姚萇贊成。《晉書》記載出動步兵六十餘萬、騎兵二十七萬，隊伍綿延數百里。'],
{grp:'fei',r:[R('fqin','fujian','changan luoyang2 34.0,114.9 32.9,116.2'),R('fqin','murongchui','luoyang2 33.0,112.6 31.6,113.2')],works:[W(JS,FX,['His answer when told that the Yangtze protects Jin.','有人提醒他晉有長江天險，他如此回答。'],'以吾之眾旅，投鞭於江，足斷其流。','With hosts like mine, if they threw their whips into the river they would stop its flow.',ws('晉書/卷114'))],unc:['Modern historians doubt the numbers. Only the advance force of about 250,000 or less was at the front.','現代史家懷疑這些數字，實際抵達前線的只有先頭部隊，至多約二十五萬人。']});
E('fei2','fuj',{y:383,m:11,approx:1},'feishui','jin fqin','xiexuan xiean fujian','fr xa',['Battle of the Fei River','淝水之戰'],['After a night attack wins at Luojian, Xie Xuan asks the Qin army to step back from the river so that his men can cross and fight. The withdrawal turns into a panic when Zhu Xu, the captured general, shouts that Qin has lost. Fu Rong is killed and Fu Jian flees with an arrow wound.','晉軍先在洛澗夜襲得手。謝玄請秦軍稍微後退，讓晉軍渡河決戰，不料一退就亂，被俘的朱序又在陣後高喊「秦軍敗了」。苻融戰死，苻堅中箭逃走。'],
{grp:'fei',zoom:[0.6,0.9],units:[{ll:[32.60,116.70],f:'fqin',n:['Fu Rong falls back','苻融軍後撤'],x:1},{ll:[32.58,116.62],f:'fqin',n:['Fu Jian at Shouyang','苻堅在壽陽']},{ll:[32.62,116.90],f:'jin',n:['Xie Xuan crosses with 8,000','謝玄八千精兵渡河']},{ll:[32.52,117.05],f:'jin',n:['Xie Shi','謝石本軍']}],r:[R('jin','xiexuan','jingkou luojian feishui')],works:[W(JS,FX,['Fu Jian on the wall the night before sees soldiers everywhere.','戰前苻堅登城眺望，把八公山上的草木都看成晉兵，「草木皆兵」由此而來。'],'八公山上草木，皆類人形。','The grass and trees on Mount Bagong all looked like men.',ws('晉書/卷114')),W(JS,FX,['The survivors run on through the night.','潰兵連夜狂奔，成語「風聲鶴唳」由此而來。'],'聞風聲鶴唳，皆以為王師已至。','Hearing the wind and the cry of cranes, they all thought the imperial army was upon them.',ws('晉書/卷079')),W(SS,LQ,['Xie An gets the news while playing go, says nothing, and is asked. The Book of Jin adds that on his way in he snapped the teeth off his clogs without noticing.','捷報送來時謝安正在下棋，看完不動聲色，客人問起才回答。《晉書》補充說他回房時高興得連屐齒折斷都沒察覺。'],'小兒輩大破賊。','The youngsters have smashed the enemy.',ws('世說新語/雅量'))]});
E('collapse','fuj',{y:384,y2:385},'wujiang5','fqin lyan hqin xyan xqin','fujian yaochang murongchui','fj yc hy x12 x13 x14',['The empire breaks up; Fu Jian is strangled','前秦瓦解，苻堅之死'],['Murong Chui rebuilds Yan in the east, Yao Chang founds Later Qin in the north of Guanzhong, and Murong Chong besieges Chang\'an until people eat each other. Fu Jian leaves the city, is caught by Yao Chang, refuses to hand over the seal, and is strangled in a temple. Eastern Jin takes back Sichuan, Xiangyang and the land south of the Yellow River. Murong Chong\'s followers move to Shanxi as Western Yan, the Qifu found Western Qin in Longxi, and Lü Guang holds the Hexi Corridor.','慕容垂在東方重建燕國，姚萇在關中北部建立後秦，慕容沖圍攻長安，城中人相食。苻堅出城後被姚萇擒獲，拒交傳國璽，在佛寺中被縊死。東晉趁機收復巴蜀、襄陽與黃河以南；慕容沖的部眾後來轉往山西，是為西燕；乞伏氏在隴西建立西秦，呂光則占有河西。'],
{r:[R('lyan','murongchui','luoyang2 35.6,114.2 zhongshan'),R('hqin','yaochang','35.0,109.0 wujiang5'),R('fqin','fujian','changan wujiang5')],set:'lyan:ji,you,liaoxi,liaodong hqin:guanzhong xqin:longyou xyan:bing,pingyang jin:luoyang,yu,xiangyang,shu,ba,hanzhong,yanz,qing,xu lliang:guzang,dunhuangr,huangzhong',works:[W(JS,FX,['A children\'s song had warned of Chong, whose childhood name was Phoenix. Fu Jian planted trees for the bird to land on.','慕容沖小名鳳皇，長安早有童謠。苻堅以為是祥瑞，還種下數十萬株梧桐與竹子。'],'鳳皇鳳皇，止阿房。','Phoenix, phoenix, come to rest at Epang.',ws('晉書/卷114'))]});
E('gui','shards',{y:386},'shengle','wei','gui','dw nw',['Tuoba Gui restores his state','拓跋珪復國'],['A fifteen-year-old Tuoba prince is acclaimed king of Dai and soon changes the name to Wei. In the west Lü Guang, back from Kucha, sets up Later Liang at Guzang. No one can guess which of a dozen new states will last.','十五歲的拓跋珪被擁立為代王，不久改國號為魏。西邊的呂光從龜茲歸來，在姑臧建立後涼。當時誰也看不出十來個新政權中哪一個會長存。'],
{r:[R('wei','gui','42.0,112.6 shengle')],set:'wei:dair'});
E('canhe','shards',{y:395,m:12},'canhe','wei lyan','gui murongchui','cs dw x15 hy',['Canhe Slope','參合陂之戰'],['Later Yan has swallowed Western Yan and sends 80,000 men against Wei. After months facing each other over the Yellow River, Yan turns back. The river freezes, Wei cavalry catches the army asleep at Canhe, and tens of thousands of prisoners are buried alive. In 394 it had also taken much of today\'s Shandong from Jin.','後燕吞併西燕後，派八萬人攻魏。兩軍隔黃河對峙數月，燕軍撤退。不料河面結冰，魏軍騎兵追上，在參合陂突襲熟睡的燕軍，坑殺數萬降卒。394 年它也從東晉手中奪走今山東大半。'],
{r:[R('lyan',['Murong Bao','慕容寶'],'zhongshan pingcheng 40.4,109.8 canhe'),R('wei','gui','40.7,109.0 40.6,111.0 canhe')],set:'lyan:bing,pingyang,yanz,qing',works:[W(ZT,SMG,['Next year the old Murong Chui passes the place, sees the heaped bones, spits blood and dies soon after.','隔年年邁的慕容垂經過此地，看見屍骨如山，悲憤吐血，不久去世。《通鑑》記下此事。'],null,null,ws('資治通鑑/卷108'))]});
E('pingcheng','shards',{y:396,y2:398},'pingcheng','wei lyan syan','gui','nw dw x15',['Northern Wei takes the plain and settles at Pingcheng','北魏入主中原，定都平城'],['Wei overruns Hebei and takes Zhongshan in 397. In 398 Tuoba Gui makes Pingcheng his capital, becomes emperor, and moves in over 100,000 people. Later Yan is cut in two: one half goes back to Longcheng, the other becomes Southern Yan in Shandong. The Hedong area passes to Later Qin.','北魏席捲河北，397 年攻下中山。398 年拓跋珪定都平城並稱帝，遷入十多萬人口。後燕被切成兩半：一支退回龍城，另一支在山東建立南燕。河東一帶則歸後秦。'],
{r:[R('wei','gui','pingcheng jinyang 38.0,114.4 zhongshan ye')],set:'wei:bing,ji,you syan:qing,yanz hqin:pingyang'});
E('liangs','shards',{y:397,y2:401},'guzang2','lliang nliang bliang xliang','mengxun lvguang','nl sk',['Four Liangs in one corridor','四涼並立'],['Later Liang falls apart after a defeat. The Tufa Xianbei set up Southern Liang around Ledu, the Juqu clan Northern Liang at Zhangye, and the Han Chinese governor Li Gao Western Liang at Dunhuang. Western Qin sits just to the southeast.','後涼戰敗後四分五裂：禿髮鮮卑在樂都一帶建南涼，沮渠氏在張掖建北涼，漢人太守李暠在敦煌建西涼，東南方還有西秦。'],
{r:[R('bliang','mengxun','38.4,99.6 zhangye')],set:'nliang:huangzhong xliang:dunhuangr bliang:guzang',unc:['Guzang itself passed from Later Liang to Later Qin (403), Southern Liang (406) and Northern Liang (411–412). The map shows the corridor under Northern Liang throughout.','姑臧城先後由後涼、後秦（403）、南涼（406）、北涼（411–412）控制，圖上為求簡化，這一段一律標為北涼。']});
E('sunen','shards',{y:399,y2:402},'kuaiji2','rebel jin','sunen liuyu','sn jd',['Sun En\'s island rebels','孫恩之亂'],['Forced conscription drives the southeast into revolt. Sun En, of the Five Pecks of Rice Daoist sect, lands from the islands and takes eight commanderies in days. The Beifu army beats him back. A tough junior officer named Liu Yu makes his name.','強徵民丁激起東南民變。五斗米道的孫恩從海島登陸，十來天就占領八郡，後被北府兵擊退。一名驍勇的低階軍官劉裕因此成名。'],
{r:[R('rebel','sunen','haidao kuaiji2 31.3,120.6'),R('jin','liuyu','jingkou 31.3,120.6 kuaiji2')],works:[W(JS,FX,['What he called his followers.','他對信徒的稱呼。'],'號其黨曰「長生人」。','He called his followers "people of eternal life".',ws('晉書/卷100'))]});
E('faxian','shards',{y:399,y2:412},'dunhuang','jin hqin','faxian','fx jd',['Faxian walks to India','法顯西行'],['At over sixty the monk Faxian leaves Chang\'an to look for complete monastic rules. He crosses the desert and the Pamirs, spends years in India and Sri Lanka, and comes home by sea, blown off course to Shandong in 412. His book is the oldest surviving account by a Chinese traveller to India.','年過六十的法顯為求完整戒律，從長安出發，越過沙漠與蔥嶺，在印度與斯里蘭卡停留多年，再搭海船返國，412 年被風吹到山東。他的遊記是現存最早的中國人赴印見聞。'],
{r:[R('jin','faxian','changan ledu zhangye dunhuang 40.4,89.6 37.1,79.9 36.8,75.2',1),R('jin','faxian','18.2,111.6 26.0,121.6 36.1,120.7 jiankang',1)],works:[W(['A Record of Buddhist Kingdoms','《佛國記》'],['Faxian, c. 414','法顯，約 414 年'],['He describes a desert where the only signposts are the bones of the dead.','書中描寫沙漠裡只能以死人枯骨作為路標。'],null,null,ws('佛國記'))]});
E('kumarajiva','shards',{y:401,y2:413},'changan','hqin','kumarajiva yaoxing','km hq x16',['Kumarajiva translates at Chang\'an','鳩摩羅什譯經'],['Yao Xing conquers Later Liang\'s last strongholds partly to get the famous monk. With hundreds of helpers Kumarajiva turns the Lotus, Diamond and other sutras into Chinese so readable that his versions are still the ones people chant. Later Qin is at its height. In 399 it had taken Luoyang from Jin.','後秦主姚興出兵後涼，部分原因就是為了迎來這位高僧。鳩摩羅什帶領數百名助手譯出《法華經》《金剛經》等，文字流暢，至今仍是最通行的譯本。當時後秦國勢正盛，399 年已從東晉手中奪下洛陽。'],
{r:[R('hqin','kumarajiva','guzang2 longyou changan')],set:'hqin:luoyang'});
E('chaibi','shards',{y:402},'chaibi','wei hqin','gui yaoxing','hq dw',['Chaibi: Wei stops Later Qin','柴壁之戰'],['Yao Xing sends an army into southern Shanxi. Wei surrounds it at Chaibi on the Fen River, and Yao Xing has to watch from the other side as 20,000 of his men are captured. After this nobody in the north can stop Wei.','姚興出兵山西南部，被魏軍圍困在汾水邊的柴壁。姚興在對岸眼睜睜看著兩萬多人被俘。此後北方再也無人能遏止北魏。'],
{r:[R('hqin','yaoxing','changan 35.0,110.4 chaibi'),R('wei','gui','pingcheng jinyang chaibi')],set:'wei:pingyang'});
E('huanxuan','shards',{y:402,y2:404},'jiankang','huanxuan jin','huanx liuyu','hx sw',['Huan Xuan\'s short reign','桓玄篡晉與劉裕起兵'],['Huan Wen\'s son Huan Xuan comes down the Yangtze, takes Jiankang and, at the end of 403, the throne. Three months later Liu Yu and a few dozen officers rise at Jingkou with fewer than 2,000 men and drive him out. The Jin emperor is put back, but Liu Yu rules.','桓溫之子桓玄順江而下占領建康，403 年底稱帝。三個月後，劉裕與數十名軍官在京口起兵，以不到兩千人將他趕走。晉帝復位，實權則歸劉裕。'],
{r:[R('huanxuan','huanx','jiangling wuchang jiankang'),R('jin','liuyu','jingkou jiankang'),R('huanxuan','huanx','jiankang jiangling')],works:[W(['Peach Blossom Spring','〈桃花源記〉'],['Tao Yuanming, c. 421','陶淵明，約 421 年'],['Tao Yuanming served briefly under both men and went home to farm. His villagers hid from war so long ago that they have missed whole dynasties.','陶淵明曾短暫在兩人麾下任職，後來辭官歸田。他筆下的村民避亂太久，連改朝換代都不知道。'],'乃不知有漢，無論魏晉。','They had not even heard of Han, let alone Wei and Jin.',ws('桃花源記'))]});
E('bobo','shards',{y:407,y2:413},'tongwan','xia hqin','bobo','hb tw',['Helian Bobo and the white city','赫連勃勃與統萬城'],['A Xiongnu chief whom Yao Xing had sheltered breaks away, calls his state Xia and wears Later Qin down with raids. In 413 he has 100,000 people build Tongwan with walls of steamed earth. The white ruins still stand in the sands.','曾受姚興收容的匈奴首領赫連勃勃自立，國號夏，以不斷突襲消耗後秦。413 年他徵調十萬人以蒸土築統萬城，白色遺跡至今仍矗立在沙地中。'],
{r:[R('xia','bobo','tongwan 36.0,107.6 longyou')],set:'xia:hetao',works:[W(JS,FX,['The Book of Jin on the overseer\'s test: if an awl went in an inch, the builder was killed and built into the wall.','《晉書》記載監工的檢驗方式：錐子若能刺進一寸，就殺掉工匠並築入牆中。'],'乃蒸土築城，錐入一寸，即殺作者而并築之。','He steamed the earth to build the wall. If an awl went in one inch, he killed the maker and built him in as well.',ws('晉書/卷130'))]});
E('syan','end',{y:409,y2:410},'guanggu','jin syan','liuyu','lu sw x17 x18',['Liu Yu destroys Southern Yan','劉裕滅南燕'],['Provoked by raids, Liu Yu marches through the undefended Daxian Pass, wins at Linqu with a line of 4,000 wagons guarding his flanks, and takes Guanggu after an eight-month siege. In the north-east Later Yan is gone. Feng Ba founds Northern Yan in 409, and Goguryeo has taken Liaodong.','南燕屢次寇掠，劉裕率軍通過無人防守的大峴山，在臨朐以四千輛戰車護住兩翼擊敗騎兵，圍攻八個月後攻破廣固。東北的後燕已經滅亡，馮跋 409 年建立北燕，遼東則被高句麗占有。'],
{grp:'liuyu',r:[R('jin','liuyu','jiankang 34.2,118.2 35.8,118.6 guanggu')],set:'jin:qing,yanz nyan:liaoxi goguryeo:liaodong'});
E('luxun','end',{y:410,y2:411},'jiankang','rebel jin','luxun liuyu','sw sn',['Lu Xun sails on Jiankang','盧循逼建康'],['With Liu Yu away in the north, Lu Xun comes up from Guangzhou and down the Yangtze with a great fleet. Liu Yu races home, holds the capital with a few thousand men, and sends a force by sea to seize Guangzhou behind the rebels.','劉裕北伐期間，盧循從廣州北上，率大艦隊順江直逼建康。劉裕火速趕回，以數千兵力守住京城，再派軍走海路偷襲廣州，抄了叛軍後路。'],
{r:[R('rebel','luxun','panyu jiangzhou 30.2,117.0 jiankang'),R('jin',['Sun Chu by sea','孫處走海路'],'jiankang 28.6,122.0 jianye panyu')]});
E('changan417','end',{y:416,y2:418},'changan','jin hqin wei xia','liuyu bobo','lu hq',['Liu Yu takes Chang\'an and loses it','劉裕滅後秦，長安得而復失'],['Liu Yu recovers Luoyang in 416. On the Yellow River a crescent of 100 wagons and heavy crossbows breaks 30,000 Wei horsemen. Chang\'an falls in 417. But his chief agent at court dies and he hurries home to secure the throne. Helian Bobo takes the city in 418.','劉裕 416 年收復洛陽，在黃河岸邊以百輛戰車與強弩布成「卻月陣」，擊潰三萬北魏騎兵，417 年攻下長安。但留守朝中的心腹去世，他急忙趕回鞏固權力，418 年長安落入赫連勃勃手中。'],
{grp:'liuyu',r:[R('jin','liuyu','jiankang 34.2,117.2 queyue luoyang2 wuxing changan'),R('xia','bobo','tongwan changan')],set:'jin:luoyang xia:guanzhong',works:[W(ZT,SMG,['Old people of Guanzhong beg him to stay.','關中父老流淚挽留他。'],'殘民不沾王化，於今百年，始睹衣冠，人人相賀。','We remnant people have been without the king\'s rule for a hundred years. Now for the first time we see proper caps and gowns again, and everyone congratulates everyone.',ws('資治通鑑/卷118')),W(['Joy of Eternal Union (Song lyric)','〈永遇樂〉（宋詞）'],['Xin Qiji, 1205','辛棄疾，1205 年'],['Xin Qiji, who wanted the south to march again, looks at Jingkou and remembers Liu Yu.','力主北伐的辛棄疾在京口懷念劉裕（小名寄奴）。'],'想當年，金戈鐵馬，氣吞萬里如虎。','Think of those years: golden spears and armoured horses, a spirit that swallowed ten thousand li like a tiger.',ws('永遇樂・京口北固亭懷古'))]});
E('song420','end',{y:420,m:7,d:10},'jiankang','song jin','liuyu','sw jd x19 x20',['Liu Yu founds the Song','劉裕代晉建宋'],['Liu Yu has one Jin emperor killed, makes the next one abdicate and has him smothered the year after. The southern dynasties begin. In the far west Northern Liang destroys Western Liang in 420–421. Western Qin had destroyed Southern Liang in 414.','劉裕先殺晉安帝，再迫使恭帝禪位，隔年又派人將他悶死。南朝由此開始。西方的北涼在 420 至 421 年滅西涼；南涼則早在 414 年就被西秦所滅。'],
{set:'song:luoyang,yu,qing,yanz,xu,huainan,xiangyang,jing,jiangdong,kuaiji,jiangzhou,xiangr,min,guang,jiao,hanzhong,shu,ba,nanzhong bliang:dunhuangr xqin:huangzhong'});
E('tongwan427','end',{y:427,y2:431},'tongwan','wei xia','taiwu','tb hb x21',['Wei storms Tongwan','北魏破統萬城'],['Emperor Taiwu of Wei leads light cavalry over the desert, pretends to be weak, draws the Xia king out of his great walls and beats him in a sandstorm. Xia destroys Western Qin in 431 and is itself wiped out the same year. Wei had already taken Luoyang from Song in 423.','北魏太武帝率輕騎越過沙漠，故意示弱，把夏主引出堅城，在風沙中擊敗他。夏國 431 年滅西秦，自己也在同年覆亡。洛陽則早在 423 年就被北魏從劉宋手中奪走。'],
{r:[R('wei','taiwu','pingcheng 39.6,110.6 tongwan')],set:'wei:hetao,guanzhong,longyou,luoyang'});
E('unify439','end',{y:436,y2:439},'guzang2','wei nyan bliang goguryeo','taiwu mengxun','tb nl x22',['Northern Wei unites the north','北魏統一北方'],['Northern Yan falls in 436, its king fleeing to Goguryeo. In 439 Wei takes Guzang, now ruled by Juqu Mengxun\'s son, and moves its scholars, monks and craftsmen to Pingcheng, where they will soon carve the Yungang caves. A hundred and thirty-five years after Liu Yuan, the north has one ruler. The Northern and Southern Dynasties story carries on from here. The Tuyuhun hold the Qinghai region.','436 年北燕滅亡，國君逃往高句麗。439 年北魏攻下姑臧（當時由沮渠蒙遜之子統治），把當地學者、僧人、工匠遷到平城，不久後他們將參與開鑿雲岡石窟。距劉淵稱王一百三十五年，北方終於統一，接著就是南北朝的故事。青海一帶則由吐谷渾占有。'],
{r:[R('wei','taiwu','pingcheng tongwan guzang2'),R('wei',['Wei army','魏軍'],'you longcheng')],set:'wei:liaoxi,guzang,dunhuangr tuyuhun:qinghai,huangzhong'});
A.events.sort((a,b)=>A.phases.findIndex(p=>p.id===a.ph)-A.phases.findIndex(p=>p.id===b.ph)||a.date.y-b.date.y);
A.intro=[['Between the Three Kingdoms and the Sui came nearly three centuries of division. This story covers its first half: how the Jin lost the north within a generation, and how more than a dozen states fought over it.','三國與隋朝之間，有將近三百年的分裂。這個故事講前半段：晉朝如何在一代人之間失去北方，以及十多個政權如何輪番爭奪。'],['The old histories call the northern rulers barbarians. Most were born inside China, read the same classics, and governed populations that were largely Chinese.','舊史稱北方君主為「胡」。其實他們大多生長於中國境內，讀同樣的經典，統治的百姓也以漢人為主。']];
A.caveats=[['Region borders are rough. In years of collapse such as 350, 385 and 398, several states claimed the same land, and the map shows only one.','區域範圍只是大概。350、385、398 年等崩解時期，數個政權同時爭奪同一地，圖上只能標示一個。'],['Not every one of the sixteen kingdoms, nor the smaller ones left out of that list, has its own scene.','十六國以及未列名的小國，並非每一個都有獨立的一幕。'],['Troop numbers and death tolls come from court histories and are often inflated.','兵力與死亡人數出自官修史書，往往誇大。'],['The square banners with one character are a reading aid, not records of real flags.','寫著單字的方旗是方便辨認的圖示，不是當時旗幟的考證。'],['Quotations are in the original classical Chinese and were checked word for word against a digital text. The English versions are this atlas\'s own translations.','引文為古文原文，已與電子版全文逐字核對；英文為本圖自行翻譯。']];
A.power={title:['Why did the south hold?','東晉為何守得住？'],body:[['The Yangtze and the wet country behind it were bad for cavalry, and the refugees from the north made hard soldiers.','長江與南方水鄉不利騎兵，北方來的流民又成為強悍的兵源。'],['The northern states depended on one strong man and on peoples he had conquered. When he died or lost a battle, they walked away, as they did from Shi Hu\'s sons and from Fu Jian.','北方政權往往依賴一位強人與被他征服的各族。強人一死或戰敗，眾人便各奔東西，石虎諸子與苻堅都是如此。']]};
