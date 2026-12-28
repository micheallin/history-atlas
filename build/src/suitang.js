const JS=['Book of Jin','《晉書》'],JSA=['Fang Xuanling and others, 648','房玄齡等，648 年'],ZT=['Zizhi Tongjian','《資治通鑑》'],SMG=['Sima Guang, 1084','司馬光，1084 年成書'],DF=['Du Fu','杜甫'],BJ=['Bai Juyi, 806','白居易，806 年'],XQJ=['Xin Qiji, 1205','辛棄疾，1205 年'];
const YYL=['Yongyule: Thoughts at Beigu Pavilion, Jingkou','〈永遇樂・京口北固亭懷古〉'],JTS=['Old Book of Tang','《舊唐書》'],JTA=['Liu Xu and others, 945','劉昫等，945 年'],CHG=['Song of Everlasting Regret','〈長恨歌〉'];
A.meta={id:'suitang',title:['Northern and Southern Dynasties to Tang Atlas','南北朝到隋唐地圖'],short:['Southern & Northern to Tang','南北朝到隋唐'],sub:['From the Fei River to the fall of Tang (383–907): two centuries of division, reunion under Sui, and the rise and ruin of Tang','從淝水之戰到唐朝滅亡（383–907）：兩百年分裂、隋朝統一，以及大唐的盛與衰'],accent:'#8a2f3c'};
A.map={geo:'eastasia',bbox:[16,53,68,142],gridStep:5,focusSpan:[8,11],views:{all:{n:['All','全圖'],bbox:[18,50,72,140]},china:{n:['China','中原與江南'],bbox:[21,42.5,99,123]},west:{n:['Western Regions','西域'],bbox:[33,48,70,108]},korea:{n:['Korea and Liaodong','遼東與朝鮮半島'],bbox:[33,43,117,133]}},
labels:[{ll:[35,123.2],n:['Yellow Sea','黃海'],k:'sea'},{ll:[28.6,124],n:['East China Sea','東海'],k:'sea'},{ll:[19,115],n:['South China Sea','南海'],k:'sea'},{ll:[39.5,135],n:['Sea of Japan','日本海'],k:'sea'},{ll:[30.25,116.6],n:['Yangtze','長江'],k:'river'},{ll:[37,110.6],n:['Yellow River','黃河'],k:'river'},{ll:[39,82.5],n:['Taklamakan','塔克拉瑪干沙漠']},{ll:[43.6,105],n:['Gobi','戈壁']}]};
A.traditions={hist:{n:['History','史實'],short:['History','史實'],c:'#2f6f8f',d:['Based mainly on English Wikipedia, with gaps filled from standard chronologies. What famous works say is shown separately on the event.','以英文維基百科為主，不足處以通行年表補上。名著的說法另外列在事件裡。']}};
A.phases=[{id:'divide',c:'#a3842c',n:['North and South','南北對峙'],span:['383–502','383–502']},{id:'split',c:'#8a5a9e',n:['The north breaks up','北方再分裂'],span:['523–577','523–577']},{id:'sui',c:'#3d6fb0',n:['Sui','隋朝'],span:['581–618','581–618']},{id:'early',c:'#2e8b57',n:['Tang ascendant','大唐崛起'],span:['618–690','618–690']},{id:'high',c:'#c9862b',n:['High Tang','盛唐到安史之亂'],span:['712–763','712–763']},{id:'late',c:'#c0452f',n:['Late Tang','晚唐'],span:['783–907','783–907']}];
A.groups={hou:['The Hou Jing disaster','侯景之亂'],suiend:['The fall of Sui','隋末群雄'],korea:['The Goguryeo wars','征高句麗'],anshi:['An Lushan rebellion','安史之亂'],huang:['Huang Chao rebellion','黃巢之亂']};
F(`fqin #6b5b4b 秦 | Fu Jian (Former Qin) | 苻堅（前秦） | Former Qin | 前秦
other #8f9a86 | Other peoples and states | 其他部族與政權 | Others | 其他
multi #a59f94 | Other northern kingdoms (Sixteen Kingdoms) | 北方諸國（十六國） | Northern kingdoms | 北方諸國
jin #4b3f8f 晉 | Eastern Jin | 東晉
song #c2553f 宋 | Liu clan (Liu Song) | 劉氏（劉宋） | Liu Song | 劉宋
sqi #b8860b 齊 | Xiao clan (Southern Qi) | 蕭氏（南齊） | Southern Qi | 南齊
liang #2e8b57 梁 | Xiao clan (Liang) | 蕭氏（南梁） | Liang | 南梁
chen #3a9a9a 陳 | Chen clan (Chen) | 陳氏（南陳） | Chen | 南陳
nwei #2f5fb3 魏 | Tuoba clan (Northern Wei) | 拓跋氏（北魏） | Northern Wei | 北魏
gao #7d5ba6 高 | Gao clan (Eastern Wei, Northern Qi) | 高氏（東魏、北齊） | Eastern Wei / Qi | 東魏／北齊
yuwen #3b3b3b 宇文 | Yuwen clan (Western Wei, Northern Zhou) | 宇文氏（西魏、北周） | Western Wei / Zhou | 西魏／北周
houjing #8a4b2a 侯 | Hou Jing | 侯景
sui #1f6f8b 隋 | Yang clan (Sui) | 楊氏（隋） | Sui | 隋
tang #c0392b 唐 | Li clan (Tang) | 李氏（唐） | Tang | 唐
heroes #a07a3a | Rebels at the end of Sui | 隋末群雄
dou #5c8a3a 夏 | Dou Jiande (Xia) | 竇建德（夏） | Dou Jiande | 竇建德
wangsc #9c6b8f 鄭 | Wang Shichong (Zheng) | 王世充（鄭） | Wang Shichong | 王世充
rouran #8f8f7a 柔然 | Rouran | 柔然
turk #5a7d9a 突厥 | Turks | 突厥
uyghur #6f8f7f 回紇 | Uyghurs | 回紇（回鶻）
tibet #7a4b8a 吐蕃 | Tibetan Empire | 吐蕃
tuyuhun #b08d57 吐谷渾 | Tuyuhun | 吐谷渾
oasis #c9a66b | Oasis states of the Western Regions | 西域諸國 | Oasis states | 西域諸國
goguryeo #a8452e 高句麗 | Goguryeo | 高句麗
baekje #4f9a6a 百濟 | Baekje | 百濟
silla #d1a622 新羅 | Silla | 新羅
wa #b0506a 倭 | Yamato Japan | 倭國（日本）
nanzhao #6d8f3a 南詔 | Nanzhao | 南詔
abbasid #c0306a 黑衣大食 | Abbasid Caliphate | 阿拔斯王朝（黑衣大食） | Abbasids | 大食
yan #7a2e1f 燕 | An Lushan and Shi Siming (Yan) | 安祿山、史思明（燕） | Yan rebels | 安史叛軍
warlord #9a8f80 藩 | Autonomous military governors | 割據藩鎮 | Governors | 藩鎮
huangchao #d1a01f 黃 | Huang Chao | 黃巢
zhuwen #44546a 梁 | Zhu Wen (Later Liang) | 朱溫（後梁） | Zhu Wen | 朱溫
guiyi #7d9a3a 歸義 | Zhang Yichao (Guiyi Circuit) | 張議潮（歸義軍） | Guiyi | 歸義軍`);
REG(`guanzhong fqin 1.3 34.5,108.4 34.3,109.0 34.5,107.2 35.6,109.2 35.8,107.6 | Guanzhong | 關中
longyou fqin 1.5 35.3,104.4 34.6,105.7 35.9,103.8 36.2,105.6 | Longyou | 隴右
hexi fqin 1.8 39.0,100.4 37.9,102.6 38.9,100.5 39.8,98.5 40.1,95.0 | Hexi Corridor | 河西走廊
hetao fqin 2.2 39.6,108.4 39.4,109.4 38.4,106.6 40.7,107.6 40.6,110.2 38.0,109.0 | Ordos | 河套
dai fqin 1.6 40.4,113.2 40.1,113.3 41.0,111.8 41.0,114.8 | Dai (Pingcheng) | 代北（平城）
bing fqin 1.5 37.4,112.2 37.9,112.5 36.1,111.6 36.4,113.0 35.2,111.2 | Bing (Taiyuan) | 并州（太原）
hebei fqin 1.5 37.6,115.2 38.2,115.2 36.4,114.6 37.4,116.6 | Hebei | 河北
you fqin 1.7 39.9,116.8 39.9,116.4 39.9,118.8 39.2,117.2 | You (Fanyang) | 幽州（范陽）
liaoxi fqin 1.8 41.6,120.3 41.6,120.4 42.6,119.4 40.7,121.0 | Liaoxi (Yingzhou) | 遼西（營州）
henan fqin 1.4 34.4,112.8 34.7,112.5 34.8,114.4 33.8,113.8 34.2,111.2 | Henan (Luoyang) | 河南（洛陽）
shandong fqin 1.8 36.4,118.2 36.7,118.4 36.0,116.6 37.2,120.8 35.4,115.6 | Shandong | 山東
xuhuai fqin 1.5 33.7,117.2 34.3,117.3 33.0,115.4 33.6,119.0 34.1,115.8 | Xu and Huaibei | 徐州、淮北
huainan jin 1.5 32.0,117.6 32.6,116.8 31.8,117.3 32.4,119.4 31.4,115.4 | Huainan | 淮南
xiangyang fqin 1.4 32.3,112.2 32.0,112.1 33.0,112.5 32.7,110.6 31.7,113.4 | Xiangyang | 襄陽
jingzhou jin 1.6 30.3,112.4 30.4,112.2 30.6,114.3 30.7,110.6 29.4,111.6 | Jingzhou | 荊州
jiangdong jin 1.8 30.4,119.6 32.0,118.8 31.3,120.6 30.0,120.6 29.0,119.6 28.2,121.0 30.2,118.0 | Jiangdong | 江東
jiangxi jin 1.9 27.8,115.6 28.7,115.9 27.1,115.0 29.6,116.4 25.9,115.0 | Jiangxi | 江西
hunan jin 1.9 27.6,111.8 28.2,112.9 26.9,112.6 27.6,110.0 25.8,112.6 | Hunan | 湖南
fujian jin 1.8 26.2,118.4 26.1,119.3 25.0,118.4 27.2,117.8 | Fujian | 福建
lingnan jin 2.3 23.4,111.6 23.1,113.3 23.5,111.0 24.9,109.8 22.8,108.3 23.8,115.8 21.4,110.4 | Lingnan | 嶺南
annan jin 1.8 20.8,105.8 21.0,105.8 19.6,105.6 | Jiaozhi (Annan) | 交趾（安南）
hanzhong fqin 1.2 32.9,107.4 33.1,107.0 32.6,108.8 32.5,105.9 | Hanzhong | 漢中
shu fqin 2.0 30.6,104.6 30.7,104.1 29.6,106.5 31.4,106.4 29.0,104.0 30.9,108.4 | Shu | 蜀
yunnan other 2.4 25.2,101.4 25.6,100.2 25.0,102.7 26.9,100.2 27.0,104.0 24.0,101.0 | Yunnan | 雲南
liaodong goguryeo 1.9 41.6,123.6 41.3,123.2 42.2,124.6 40.4,123.6 41.4,125.8 43.6,126.0 | Liaodong | 遼東
pyongyang goguryeo 1.9 39.4,126.2 39.0,125.8 39.8,127.4 41.2,128.4 38.1,126.9 | Northern Korea (Pyongyang) | 朝鮮半島北部（平壤）
baekjer baekje 1.1 35.9,126.9 36.4,126.9 35.2,126.9 | Baekje | 百濟
sillar silla 1.3 36.2,128.7 35.8,129.2 36.8,128.2 35.3,128.2 37.4,128.8 | Silla | 新羅
japan wa 2.4 34.9,135.4 34.6,135.8 34.4,133.0 33.4,130.6 35.4,138.2 36.4,139.6 32.4,130.9 34.8,137.0 35.3,133.0 | Japan | 日本
qinghai tuyuhun 2.4 36.6,98.8 37.0,100.2 36.3,97.0 35.2,100.6 36.6,94.8 | Qinghai (Tuyuhun) | 青海（吐谷渾）
tibetr oasis 4.2 30.6,91.0 29.7,91.1 31.4,94.8 29.2,87.6 32.4,88.6 31.2,97.2 32.0,82.4 | Tibetan plateau | 青藏高原
gaochang oasis 2.4 43.0,89.6 42.9,89.5 42.8,93.4 44.0,87.6 | Gaochang (Turfan) | 高昌（吐魯番）
tarim oasis 2.8 40.0,81.6 41.7,83.0 39.5,76.0 37.1,79.9 42.0,86.4 38.2,85.6 | Tarim oases (Kucha, Kashgar, Khotan) | 塔里木諸國（龜茲、疏勒、于闐）
semirech rouran 3.2 43.8,77.6 42.8,75.3 44.2,80.6 45.2,75.6 46.8,83.2 42.9,71.4 | Seven Rivers (Suyab) | 七河（碎葉）
mongolia rouran 4.6 46.6,104.0 47.2,102.8 47.8,107.4 46.4,98.2 44.4,103.8 45.4,110.6 48.2,113.4 43.6,113.6 48.4,93.6 | Mongolian steppe | 漠北草原
transox oasis 3.0 40.2,69.6 39.7,68.4 41.3,69.3 40.4,72.4 | Transoxiana | 河中`);
SITE(`fei 32.6,116.85 battle | Fei River (Shouchun) | 淝水（壽春） | Shou County, Anhui | 今安徽壽縣
changan 34.27,108.95 city | Chang'an | 長安 | Xi'an | 今西安
luoyang 34.68,112.48 city | Luoyang | 洛陽
jiankang 32.05,118.78 city | Jiankang | 建康 | Nanjing | 今南京
pingcheng 40.09,113.30 city | Pingcheng | 平城 | Datong, Shanxi | 今山西大同
shengle 40.38,111.82 city | Shengle | 盛樂 | Horinger, Inner Mongolia | 今內蒙古和林格爾
tongwan 37.98,108.85 city | Tongwan | 統萬城 | Jingbian, Shaanxi | 今陝西靖邊
guzang 37.93,102.64 city | Guzang (Wuwei) | 姑臧（武威）
guanggu 36.72,118.48 city | Guanggu | 廣固 | Qingzhou, Shandong | 今山東青州
guabu 32.25,118.85 city | Guabu | 瓜步 | Luhe, Nanjing | 今南京六合
pengcheng 34.26,117.18 city | Pengcheng (Xuzhou) | 彭城（徐州）
steppe 46.5,103.5 battle ~ | Rouran heartland | 柔然腹地 | Central Mongolia | 今蒙古國中部
woye 41.0,108.2 city | Woye Garrison | 沃野鎮 | Near Wuyuan, Inner Mongolia | 今內蒙古五原一帶
heyin 34.83,112.55 battle | Heyin | 河陰 | Mengjin, Henan | 今河南孟津
jinyang 37.73,112.48 city | Jinyang (Taiyuan) | 晉陽（太原）
ye 36.33,114.38 city | Ye | 鄴
shayuan 34.78,109.85 battle | Shayuan | 沙苑 | Dali, Shaanxi | 今陝西大荔
yubi 35.55,110.9 battle | Yubi | 玉壁 | Jishan, Shanxi | 今山西稷山
jiangling 30.35,112.19 city | Jiangling | 江陵
baling 29.37,113.10 battle | Baling | 巴陵 | Yueyang, Hunan | 今湖南岳陽
chengdu 30.66,104.06 city | Chengdu | 成都
pingyang 36.08,111.52 battle | Pingyang | 平陽 | Linfen, Shanxi | 今山西臨汾
guangling 32.39,119.43 city | Jiangdu (Yangzhou) | 江都（揚州）
zhuojun 39.90,116.40 city | Zhuojun / Fanyang | 涿郡／范陽 | Beijing | 今北京
yuhang 30.27,120.15 city | Yuhang (Hangzhou) | 餘杭（杭州）
salsu 39.65,125.6 battle | Salsu | 薩水 | The Chongchon River, North Korea | 今北韓清川江
pyongyangc 39.03,125.75 city | Pyongyang | 平壤
liaodongc 41.27,123.17 city | Liaodong Fortress | 遼東城 | Liaoyang, Liaoning | 今遼寧遼陽
ansi 40.75,122.8 battle ~ | Ansi Fortress | 安市城 | Usually placed near Haicheng, Liaoning | 一般認為在今遼寧海城一帶
hulao 34.84,113.21 battle | Hulao Pass | 虎牢關 | Xingyang, Henan | 今河南滎陽
yinshan 41.8,110.6 battle ~ | Yin Mountains | 陰山
gaochangc 42.85,89.53 city | Gaochang | 高昌 | Turfan, Xinjiang | 今新疆吐魯番
kucha 41.72,82.95 city | Kucha (Anxi) | 龜茲（安西都護府）
suyab 42.80,75.20 city | Suyab | 碎葉 | Ak-Beshim, Kyrgyzstan | 今吉爾吉斯阿克貝希姆
lhasa 29.65,91.12 city | Lhasa | 邏些（拉薩）
dunhuang 40.14,94.66 city | Shazhou (Dunhuang) | 沙州（敦煌）
baekgang 36.0,126.7 battle | Baekgang | 白江口 | Mouth of the Geum River, South Korea | 今韓國錦江口
sabi 36.28,126.91 city | Sabi | 泗沘 | Buyeo, South Korea | 今韓國扶餘
geumseong 35.84,129.21 city | Geumseong (Gyeongju) | 金城（慶州）
dafei 35.6,99.9 battle ~ | Dafei River | 大非川 | South of Qinghai Lake | 今青海湖以南
talas 42.52,72.23 battle | Talas | 怛羅斯 | Kyrgyz–Kazakh border | 今吉爾吉斯與哈薩克邊境
dali 25.69,100.16 city | Taihe (Nanzhao capital) | 太和城（南詔都城） | Dali, Yunnan | 今雲南大理
tongguan 34.60,110.24 battle | Tong Pass | 潼關
mawei 34.30,108.22 city | Mawei | 馬嵬 | Xingping, Shaanxi | 今陝西興平
lingwu 38.10,106.34 city | Lingwu | 靈武
suiyang 34.38,115.62 battle | Suiyang | 睢陽 | Shangqiu, Henan | 今河南商丘
xiangji 34.10,108.93 battle | Xiangji Temple | 香積寺
caizhou 33.0,114.35 battle | Caizhou | 蔡州 | Runan, Henan | 今河南汝南
caozhou 35.24,115.45 city | Caozhou | 曹州 | Heze, Shandong | 今山東菏澤
guangzhou 23.13,113.27 city | Guangzhou | 廣州
langhu 36.45,117.6 battle ~ | Langhu Valley | 狼虎谷 | Laiwu, Shandong | 今山東萊蕪
bianzhou 34.80,114.31 city | Bianzhou (Kaifeng) | 汴州（開封）
nalanda 25.14,85.44 city | Nalanda | 那爛陀寺 | Bihar, India | 今印度比哈爾邦`);
WHO(`fujian fqin 337–385 | Fu Jian | 苻堅 | Former Qin ruler who had united the north | 一度統一北方的前秦君主
xiean jin 320–385 | Xie An | 謝安 | Jin chancellor behind the victory | 坐鎮後方的東晉宰相
xiexuan jin 343–388 | Xie Xuan | 謝玄 | Commander of the Beifu army | 北府兵統帥
tuobagui nwei 371–409 | Tuoba Gui (Emperor Daowu) | 拓跋珪（道武帝） | Founder of Northern Wei | 北魏開國皇帝
liuyu song 363–422 | Liu Yu (Emperor Wu of Song) | 劉裕（宋武帝） | Soldier who retook the north and founded Song | 出身行伍、北伐建宋
taiwu nwei 408–452 | Tuoba Tao (Emperor Taiwu) | 拓跋燾（太武帝） | United the north | 統一北方的北魏皇帝
xiaowen nwei 467–499 | Emperor Xiaowen | 北魏孝文帝 | Moved the capital and adopted Chinese ways | 遷都洛陽、推行漢化
xiaoyan liang 464–549 | Xiao Yan (Emperor Wu of Liang) | 蕭衍（梁武帝） | Reigned 47 years; devout Buddhist | 在位四十七年、篤信佛教
erzhu nwei 493–530 | Erzhu Rong | 爾朱榮 | Warlord who massacred the Wei court | 屠殺北魏朝臣的軍閥
gaohuan gao 496–547 | Gao Huan | 高歡 | Master of Eastern Wei | 東魏實權者
yuwentai yuwen 507–556 | Yuwen Tai | 宇文泰 | Master of Western Wei | 西魏實權者
houjing houjing 503–552 | Hou Jing | 侯景 | General who ruined the south | 毀掉江南的降將
chenbaxian chen 503–559 | Chen Baxian | 陳霸先 | Founder of Chen | 南陳開國皇帝
zhouwu yuwen 543–578 | Yuwen Yong (Emperor Wu of Zhou) | 宇文邕（周武帝） | Conquered Northern Qi | 滅北齊的北周皇帝
yangjian sui 541–604 | Yang Jian (Emperor Wen) | 楊堅（隋文帝） | Founder of Sui | 隋朝開國皇帝
yangguang sui 569–618 | Yang Guang (Emperor Yang) | 楊廣（隋煬帝） | Built the canal, lost the empire | 開大運河而失天下
eulji goguryeo 6th–7th c. | Eulji Mundeok | 乙支文德 | Goguryeo general at Salsu | 薩水之戰的高句麗名將
liyuan tang 566–635 | Li Yuan (Emperor Gaozu) | 李淵（唐高祖） | Founder of Tang | 唐朝開國皇帝
lishimin tang 598–649 | Li Shimin (Emperor Taizong) | 李世民（唐太宗） | Won the empire and ruled it well | 打天下又治天下的唐太宗
doujiande dou 573–621 | Dou Jiande | 竇建德 | Peasant ruler of Hebei | 稱霸河北的農民領袖
wangshichong wangsc ?–621 | Wang Shichong | 王世充 | Sui general who held Luoyang | 據守洛陽的隋將
lijing tang 571–649 | Li Jing | 李靖 | Destroyed the Eastern Turks | 滅東突厥的唐將
illig turk ?–634 | Illig Qaghan | 頡利可汗 | Last ruler of the Eastern Turks | 東突厥末代可汗
xuanzang tang 602–664 | Xuanzang | 玄奘 | Monk who travelled to India | 西行取經的高僧
songtsen tibet ?–649 | Songtsen Gampo | 松贊干布 | Founder of the Tibetan Empire | 吐蕃帝國建立者
wencheng tang ?–680 | Princess Wencheng | 文成公主 | Tang bride sent to Tibet | 和親吐蕃的唐朝公主
sudingfang tang 591–667 | Su Dingfang | 蘇定方 | Beat the Western Turks and Baekje | 平西突厥、滅百濟
wuzetian tang 624–705 | Wu Zetian | 武則天 | China's only reigning empress | 中國唯一的女皇帝
xuanzong tang 685–762 | Li Longji (Emperor Xuanzong) | 李隆基（唐玄宗） | Ruled the golden age and its end | 開創盛世也親見其崩壞
yangguifei tang 719–756 | Yang Guifei | 楊貴妃 | Xuanzong's favourite consort | 玄宗的寵妃
gaoxianzhi tang ?–756 | Gao Xianzhi | 高仙芝 | Tang general from Goguryeo | 高句麗裔唐將
anlushan yan 703–757 | An Lushan | 安祿山 | Frontier general who rebelled | 起兵反唐的邊將
shisiming yan 703–761 | Shi Siming | 史思明 | Second leader of the rebellion | 安史之亂後期領袖
guoziyi tang 697–781 | Guo Ziyi | 郭子儀 | General who saved the Tang | 再造唐室的名將
zhangxun tang 709–757 | Zhang Xun | 張巡 | Defender of Suiyang | 死守睢陽的唐將
lisu tang 773–821 | Li Su | 李愬 | Took Caizhou on a snowy night | 雪夜襲蔡州的唐將
zhangyichao guiyi 799–872 | Zhang Yichao | 張議潮 | Drove the Tibetans from Dunhuang | 率眾光復敦煌
huangchao huangchao 835–884 | Huang Chao | 黃巢 | Salt trader who took Chang'an | 攻陷長安的私鹽商
likeyong tang 856–908 | Li Keyong | 李克用 | Shatuo Turk general | 沙陀族名將
zhuwen zhuwen 852–912 | Zhu Wen | 朱溫 | Rebel turned Tang general, ended the dynasty | 由叛軍降唐，最後滅唐`);
SRC(`fei Battle of Fei River | 淝水之戰
sk Sixteen Kingdoms | 十六國
nw Northern Wei | 北魏
ly Liu Yu's Northern Expeditions | 劉裕北伐
tw Emperor Taiwu of Northern Wei | 北魏太武帝
ml Hua Mulan | 花木蘭
xw Emperor Xiaowen of Northern Wei | 北魏孝文帝
ns Northern and Southern dynasties | 南北朝
lw Emperor Wu of Liang | 梁武帝
sg Six Garrisons | 六鎮
ez Erzhu Rong | 爾朱榮
gh Gao Huan | 高歡
yt Yuwen Tai | 宇文泰
sy Battle of Shayuan | 沙苑之戰
hj Hou Jing | 侯景
cd Chen dynasty | 南陳
zw Emperor Wu of Northern Zhou | 北周武帝
wen Emperor Wen of Sui | 隋文帝
yang Emperor Yang of Sui | 隋煬帝
gc Grand Canal (China) | 大運河
gs Goguryeo–Sui War | 隋與高句麗之戰
salsu Battle of Salsu | 薩水之戰
tr Transition from Sui to Tang | 隋末唐初
hl Battle of Hulao | 虎牢之戰
xu Xuanwu Gate Incident | 玄武門之變
et Tang campaign against the Eastern Turks | 唐滅東突厥
tz Emperor Taizong of Tang | 唐太宗
xz Xuanzang | 玄奘
wc Princess Wencheng | 文成公主
te Tibetan Empire | 吐蕃
gt First conflict of the Goguryeo–Tang War | 唐太宗征高句麗
bg Battle of Baekgang | 白江口之戰
td Tang dynasty | 唐朝
wz Wu Zetian | 武則天
xg Emperor Xuanzong of Tang | 唐玄宗
ta Battle of Talas | 怛羅斯之戰
al An Lushan rebellion | 安史之亂
yg Yang Guifei | 楊貴妃
su Siege of Suiyang | 睢陽之戰
xj Battle of Xiangji Temple | 香積寺之戰
gz Guo Ziyi | 郭子儀
hc Huang Chao | 黃巢
lk Li Keyong | 李克用
zh Zhu Wen | 朱溫
x1 https://zh.wikisource.org/wiki/%E8%B3%87%E6%B2%BB%E9%80%9A%E9%91%91/%E5%8D%B7105 | Zizhi Tongjian, ch. 105 (Chinese text) | 《資治通鑑》卷105
x2 Emperor Xiaowu of Jin | 晉孝武帝
x3 Emperor Mingyuan of Northern Wei | 北魏明元帝
x4 Helian Ding | 赫連定
x5 https://zh.wikisource.org/wiki/%E8%B3%87%E6%B2%BB%E9%80%9A%E9%91%91/%E5%8D%B7162 | Zizhi Tongjian, ch. 162 (Chinese text) | 《資治通鑑》卷162
x6 Western Liang (555–587) | 西梁
x7 Rouran Khaganate | 柔然
x8 Emperor Xuan of Chen | 陳宣帝
x9 https://zh.wikisource.org/wiki/%E8%B3%87%E6%B2%BB%E9%80%9A%E9%91%91/%E5%8D%B7173 | Zizhi Tongjian, ch. 173 (Chinese text) | 《資治通鑑》卷173
x10 Songtsen Gampo | 松贊干布
x11 Silla–Tang War | 唐羅戰爭
x12 Second Turkic Khaganate | 後突厥汗國
x13 Muslim conquest of Transoxiana | 阿拉伯征服河中地區
x14 Seongdeok of Silla | 新羅聖德王
x15 Uyghur Khaganate | 回鶻汗國
x16 Qocho | 高昌回鶻
x17 https://zh.wikisource.org/wiki/%E8%88%8A%E5%94%90%E6%9B%B8/%E5%8D%B719%E4%B8%8B | Old Book of Tang, ch. 19 part 2 (Chinese text) | 《舊唐書》卷19下 僖宗本紀
x18 Jiedushi | 節度使
x19 Yenisei Kyrgyz | 黠戛斯`);
const S_='huainan,jingzhou,jiangdong,jiangxi,hunan,fujian,lingnan,annan',N_='bing,hebei,you,liaoxi,henan,shandong,xuhuai';
E('feiriver','divide',{y:383,m:11,d:30},'fei','jin fqin','fujian xiean xiexuan','fei x1',['Battle of the Fei River','淝水之戰'],['Fu Jian, who has united the north, marches south to finish Eastern Jin. At the Fei River the Jin commanders ask him to step back so they can cross and fight. The withdrawal turns into panic, and his empire falls apart within two years. Jin follows up its victory and retakes Xiangyang.','統一北方的苻堅南下，想一舉滅掉東晉。在淝水，晉軍請他稍微後撤，好讓晉軍渡河決戰。這一退變成全面潰散，前秦帝國兩年內便瓦解。東晉乘勝收復襄陽。'],
{r:[R('fqin','fujian','changan luoyang 33.2,115.4 fei'),R('jin','xiexuan','jiankang 32.3,118.0 fei')],set:'jin:xiangyang',works:[W(JS,JSA,['The Book of Jin has Fu Jian boast that his men could dam the Yangtze with their whips. In flight, his soldiers take the wind and the cries of cranes for the enemy.','《晉書》裡，苻堅誇口士兵把馬鞭丟進長江就能斷流；潰敗時，士兵連風聲和鶴叫都當成追兵。成語「投鞭斷流」「風聲鶴唳」由此而來。'],'以吾之眾旅，投鞭於江，足斷其流。','With a host like mine, whips thrown into the river would be enough to stop its flow.',ws('晉書/卷114'))],unc:['Ancient sources give Fu Jian over 800,000 men. Historians regard this as greatly exaggerated.','史書說苻堅有八十多萬大軍，史家普遍認為嚴重誇大。']});
E('nwei386','divide',[386,398],'pingcheng','nwei multi','tuobagui','nw sk x2',['The north shatters; Tuoba Gui founds Wei','北方瓦解，拓跋珪建魏'],['Former Qin breaks into rival kingdoms. Tuoba Gui revives his clan\'s state in 386 at Shengle, beats Later Yan, takes Hebei and moves to Pingcheng in 398. Eastern Jin also takes back the land north of the Huai, Hanzhong and Sichuan.','前秦崩解成許多互相攻伐的小國。拓跋珪 386 年在盛樂復國，後來擊敗後燕、奪取河北，398 年定都平城。東晉也趁機收復淮北、漢中與巴蜀。'],
{r:[R('nwei','tuobagui','shengle pingcheng jinyang 38.0,114.6 ye')],set:'multi:guanzhong,longyou,hexi,hetao,liaoxi,shandong,henan nwei:dai,bing,hebei,you jin:xuhuai,hanzhong,shu',unc:['The map skips many short-lived kingdoms and shows them as one colour.','這段期間小國眾多、旋起旋滅，圖上以同一種顏色表示。']});
E('liuyu417','divide',[409,417],'changan','jin multi','liuyu','ly',['Liu Yu\'s northern expeditions','劉裕北伐'],['Liu Yu, a poor soldier who had risen to command Jin\'s armies, destroys Southern Yan in 410 and takes Luoyang and Chang\'an from Later Qin by 417. He hurries home to secure power, and Chang\'an is lost the next year.','出身寒微的劉裕掌握東晉兵權，410 年滅南燕，417 年再滅後秦，連取洛陽、長安。他急著回去鞏固權位，長安隔年便告失守。'],
{r:[R('jin','liuyu','jiankang pengcheng guanggu'),R('jin','liuyu','pengcheng luoyang tongguan changan')],set:'jin:shandong,henan,guanzhong',works:[W(YYL,XQJ,['Eight centuries later the Southern Song general-poet Xin Qiji stood at Liu Yu\'s home town and longed for a leader like him.','八百年後，南宋的辛棄疾站在劉裕的故鄉京口，感嘆朝廷再無這樣的人物。'],'想當年，金戈鐵馬，氣吞萬里如虎。','I think of those years: gilded spears and armoured horses, a spirit that swallowed ten thousand li like a tiger.',ws('永遇樂 京口北固亭懷古'))]});
E('song420','divide',420,'jiankang','song jin multi','liuyu','ns',['Liu Yu founds Song; Jin ends','劉裕建宋，東晉滅亡'],['Liu Yu makes the last Jin emperor give up the throne. The Southern Dynasties begin: Song, Qi, Liang and Chen, all ruling from Jiankang. In the north, Xia now holds Chang\'an.','劉裕逼晉恭帝禪位，南朝由此開始，宋、齊、梁、陳都以建康為都。北方的長安此時則在胡夏手中。'],{set:'song:'+S_+',xiangyang,henan,shandong,xuhuai,hanzhong,shu multi:guanzhong'});
E('rouran429','divide',429,'steppe','nwei rouran','taiwu','tw ml',['Emperor Taiwu crosses the Gobi against the Rouran','太武帝北伐柔然'],['Taiwu leads cavalry across the desert and catches the Rouran unprepared. They scatter, losing huge herds. He had already sacked Xia\'s capital, Tongwan, in 427.','太武帝率騎兵橫越大漠，柔然猝不及防，部眾四散，損失大量牲畜。在此之前，他已於 427 年攻破胡夏都城統萬城。'],
{r:[R('nwei','taiwu','pingcheng 43.0,110.5 steppe')],set:'nwei:hetao',works:[W(['Ballad of Mulan','〈木蘭詩〉'],['Anonymous, probably Northern Wei','佚名，一般認為是北朝作品'],['The poem of the daughter who takes her father\'s place in the army is usually set in Wei\'s wars on the steppe. It names no battle, and Mulan may never have existed.','女兒代父從軍的故事，一般認為背景就是北魏與柔然的戰爭。詩中沒有寫明是哪一戰，木蘭也未必真有其人。'],'萬里赴戎機，關山度若飛。','Ten thousand li she went to war; over passes and mountains she crossed as if in flight.',ws('木蘭詩'))]});
E('north439','divide',439,'guzang','nwei multi','taiwu','tw sk x3 x4',['Northern Wei unites the north','北魏統一北方'],['Taiwu takes Northern Yan in 436 and Northern Liang at Guzang in 439. The Sixteen Kingdoms are over, and two powers face each other across the Huai and Yellow rivers. He had already taken Guanzhong from Xia in 431, and Luoyang from Song in 423.','太武帝 436 年滅北燕，439 年攻下姑臧滅北涼。十六國時代結束，天下成為南北兩大勢力隔河對峙。在此之前，北魏已於 423 年從劉宋手中奪下洛陽，431 年滅胡夏後又取得關中。'],{r:[R('nwei','taiwu','pingcheng hetao 37.2,104.8 guzang'),R('nwei',['Wei army','魏軍'],'pingcheng 41.0,117.0 liaoxi')],set:'nwei:guanzhong,longyou,hexi,liaoxi,henan',unc:['Guanzhong fell in stages between 426 and 430, and the Luoyang area changed hands several times before 431.','關中在 426–430 年間陸續歸魏，洛陽一帶在 431 年以前也多次易手。']});
E('guabu450','divide',{y:450,y2:451},'guabu','nwei song','taiwu','tw',['Wei cavalry reaches the Yangtze','太武帝飲馬長江'],['Song attacks north and fails. Taiwu counterattacks all the way to Guabu, across the river from Jiankang, then turns back. The land between the Huai and the Yangtze is devastated.','劉宋北伐失利，太武帝反攻，一路打到與建康隔江相望的瓜步，隨後撤軍。江淮之間慘遭蹂躪。'],
{r:[R('nwei','taiwu','pingcheng 35.6,115.4 pengcheng guabu')],works:[W(YYL,XQJ,['Xin Qiji uses this failed northern expedition to warn his own government against a rash war.','辛棄疾借這次草率的北伐，警告當時的朝廷不可輕率開戰。'],'元嘉草草，封狼居胥，贏得倉皇北顧。','In the Yuanjia years they rushed for a victory on Mount Langjuxu, and won only a frightened glance back at the north.',ws('永遇樂 京口北固亭懷古'))]});
E('qi479','divide',{y:466,y2:479},'jiankang','sqi song nwei','','ns nw',['Song loses the Huai north; Qi replaces it','淮北失守，南齊代宋'],['During a Song civil war, Wei takes Shandong and the land north of the Huai by 469. In 479 the general Xiao Daocheng takes the throne and founds Southern Qi.','劉宋內戰期間，北魏在 469 年以前奪走山東與淮北。479 年，將領蕭道成奪位，建立南齊。'],{set:'nwei:shandong,xuhuai sqi:'+S_+',xiangyang,hanzhong,shu'});
E('luoyang494','divide',[493,496],'luoyang','nwei','xiaowen','xw',['Emperor Xiaowen moves to Luoyang','孝文帝遷都與漢化'],['The emperor moves the capital from Pingcheng to Luoyang and orders Xianbei nobles to use Chinese dress, speech and surnames. His own clan, Tuoba, becomes Yuan. The garrisons left on the frontier feel forgotten.','孝文帝把都城從平城遷到洛陽，要求鮮卑貴族改穿漢服、說漢語、用漢姓，皇族拓跋氏改姓元。留守北方邊鎮的軍人則覺得自己被遺棄。'],
{r:[R('nwei','xiaowen','pingcheng jinyang luoyang')],works:[W(ZT,SMG,['The Zizhi Tongjian tells how he tricked his nobles. He set out as if to invade the south, marched in endless rain, and when they begged him to stop, offered to settle in Luoyang instead.','《資治通鑑》寫他如何騙過大臣：假裝南征，在連日大雨中行軍，等群臣哭求停止，才說那就改成遷都洛陽。'],'苟不南伐，當遷都於此。','If we do not march south, then we shall move the capital here.',ws('資治通鑑/卷138'))]});
E('liang502','divide',502,'jiankang','liang sqi','xiaoyan','lw',['Xiao Yan founds Liang','蕭衍建梁'],['Xiao Yan overthrows a violent Qi emperor and begins a reign of 47 years. Culture flourishes. He gives himself to a Buddhist temple several times, and his ministers must pay to get him back. In 505 the commander of Hanzhong goes over to Wei.','蕭衍推翻殘暴的南齊皇帝，開始長達四十七年的統治。文化鼎盛，而他多次捨身佛寺，由大臣花錢贖回。505 年，漢中守將投降北魏。'],
{r:[R('liang','xiaoyan','32.02,112.14 30.55,114.28 jiankang')],set:'liang:shu,'+S_+',xiangyang nwei:hanzhong',works:[W(['Spring South of the Yangtze','〈江南春〉'],['Du Mu, 9th century','杜牧，九世紀'],['The Tang poet looks back on the temples of the Southern Dynasties.','唐代的杜牧回望南朝留下的寺院。'],'南朝四百八十寺，多少樓臺煙雨中。','Four hundred and eighty temples of the Southern Dynasties: how many towers and terraces in the misty rain?',ws('江南春'))],unc:['Hanzhong and northern Shu passed to Wei around 504–505.','漢中與蜀北約在 504–505 年間歸魏。']});
E('sixgarrisons','split',[523,525],'woye','nwei','','sg',['The Six Garrisons revolt','六鎮之亂'],['Hungry and despised, the frontier soldiers rise. The revolt spreads to Hebei and Guanzhong and breaks Northern Wei. The men who will rule the next half century, Gao Huan and Yuwen Tai, start out here.','挨餓又遭輕視的邊鎮軍人起兵反抗。戰亂蔓延到河北與關中，拖垮了北魏。日後主宰半世紀的高歡與宇文泰，都從這裡崛起。'],{r:[R('multi',['Garrison rebels','六鎮叛軍'],'woye shengle 40.9,114.8 38.4,115.4'),R('multi',['Rebels in the west','關隴叛軍'],'woye 36.0,106.3 34.6,107.4')]});
E('heyin528','split',528,'heyin','nwei','erzhu','ez',['Massacre at Heyin','河陰之變'],['Empress Dowager Hu is accused of poisoning her son, the emperor. Erzhu Rong marches from Jinyang, drowns her in the Yellow River and slaughters over a thousand courtiers. In 530 the emperor he set up kills him with his own hand.','胡太后被指毒死自己的兒子孝明帝。爾朱榮從晉陽進兵，將她沉入黃河，並屠殺一千多名朝臣。530 年，他擁立的皇帝親手把他殺了。'],{r:[R('nwei','erzhu','jinyang 35.5,112.9 heyin')]});
E('split534','split',534,'luoyang','gao yuwen nwei','gaohuan yuwentai','gh yt lw',['Wei splits into East and West','北魏分裂為東西'],['The emperor flees from Gao Huan to Yuwen Tai in Chang\'an. Gao sets up another emperor and moves the court to Ye. Two generals now rule two Weis through puppets. In the confusion Liang takes back Hanzhong in 535.','皇帝不願受高歡控制，逃往長安投靠宇文泰。高歡另立一帝，遷都鄴城。從此兩名將領各挾一個傀儡皇帝，北魏一分為二。南梁趁亂在 535 年收復漢中。'],
{r:[R('gao','gaohuan','jinyang luoyang ye'),R('nwei',['The emperor flees','孝武帝西奔'],'luoyang tongguan changan')],set:'gao:'+N_+',dai yuwen:guanzhong,longyou,hexi,hetao liang:hanzhong',works:[W(['Record of the Monasteries of Luoyang','《洛陽伽藍記》'],['Yang Xuanzhi, c. 547','楊衒之，約 547 年'],['An official returns to the empty capital thirteen years later and writes down its 1,367 temples from memory before they are forgotten.','十三年後，楊衒之重返荒廢的洛陽，把當年一千三百多座佛寺的盛況寫下來，免得後人遺忘。'],'城郭崩毀，宮室傾覆，寺觀灰燼，廟塔丘墟。','The walls had crumbled, the palaces fallen; the monasteries were ash, the shrines and pagodas mounds of rubble.',ws('洛陽伽藍記'))]});
E('shayuan537','split',537,'shayuan','yuwen gao','yuwentai gaohuan','sy',['Battle of Shayuan','沙苑之戰'],['Gao Huan invades Guanzhong with a far larger army. Yuwen Tai, with under ten thousand men, hides troops in the reeds of the Wei River and breaks him. The poorer west survives.','高歡以懸殊的兵力攻入關中。宇文泰不到一萬人，在渭水蘆葦叢中設伏，大破東魏軍，較貧弱的西魏因此存活。'],{r:[R('gao','gaohuan','jinyang 35.6,110.9 shayuan'),R('yuwen','yuwentai','changan shayuan')]});
E('yubi546','split',546,'yubi','yuwen gao','gaohuan','gh',['Gao Huan fails at Yubi','玉壁之戰'],['Gao Huan besieges the small fortress of Yubi for about fifty days with ramps, tunnels and fire. Wei Xiaokuan beats every attempt. Gao loses some seventy thousand men and dies soon after.','高歡圍攻小城玉壁約五十天，堆土山、挖地道、用火攻，全被韋孝寬化解。高歡損失約七萬人，不久病逝。'],
{r:[R('gao','gaohuan','ye jinyang yubi')],works:[W(['Song of the Chile','〈敕勒歌〉'],['Folk song, sung for Gao Huan in 546','民歌，546 年為高歡而唱'],['The histories say that Gao Huan, sick and rumoured dead, had his general Hulü Jin sing this steppe song to the army, and joined in with tears.','史書說，高歡病重、軍中謠傳他已死，他便召集將士，命斛律金唱這首草原歌謠，自己和聲而泣。'],'天蒼蒼，野茫茫，風吹草低見牛羊。','The sky is blue, the plain is vast; the wind blows, the grass bends, and cattle and sheep appear.',ws('敕勒歌'))]});
E('houjing548','split',{y:548,y2:549},'jiankang','houjing liang','houjing xiaoyan','hj lw x5',['Hou Jing destroys Jiankang','侯景之亂'],['Hou Jing defects from the east to Liang, then turns on it. He crosses the Yangtze and besieges the palace city for over four months. The city starves; the old emperor dies a captive. Eastern Wei uses the chaos to take the land between the Huai and the Yangtze.','東魏降將侯景投奔南梁後又反叛，渡江圍攻臺城四個多月。城中餓死無數，年邁的梁武帝在軟禁中死去。東魏趁亂占取江淮之間的土地。'],
{grp:'hou',r:[R('houjing','houjing','33.2,114.8 32.58,116.78 31.7,118.4 jiankang')],set:'houjing:jiangdong gao:huainan',works:[W(['Lament for the South','〈哀江南賦〉'],['Yu Xin, 6th century','庾信，六世紀'],['The court poet Yu Xin escaped the siege but was later kept in the north for life. His long lament is the great literary monument to the disaster.','宮廷詩人庾信逃過圍城，後來卻終身滯留北方。他的長賦成為這場浩劫最重要的文學見證。'],'將軍一去，大樹飄零；壯士不還，寒風蕭瑟。','The general is gone, and the great tree sheds its leaves; the brave do not return, and the cold wind moans.',ws('哀江南賦'))]});
E('houjing552','split',{y:551,y2:552},'baling','liang houjing','houjing chenbaxian','hj cd',['Hou Jing is beaten','平定侯景'],['Hou Jing\'s drive up the Yangtze fails at Baling in 551. Wang Sengbian and Chen Baxian retake Jiankang the next year, and Hou Jing is killed by his own men as he flees.','551 年侯景溯江西進，在巴陵受挫。次年王僧辯與陳霸先收復建康，侯景逃亡途中被部下殺死。'],{grp:'hou',r:[R('houjing','houjing','jiankang 29.7,116.0 baling'),R('liang',['Wang Sengbian','王僧辯'],'jiangling baling jiankang'),R('liang','chenbaxian','guangzhou 27.1,115.0 jiankang')],set:'liang:jiangdong'});
E('jiangling554','split',[553,554],'jiangling','yuwen liang','yuwentai','yt x6 x7',['Western Wei takes Shu and Jiangling','西魏取蜀、破江陵'],['With Liang in ruins, Yuwen Tai\'s armies take Sichuan in 553 and storm Jiangling in 554. Emperor Yuan of Liang is killed and tens of thousands are marched north as slaves. It leaves a puppet Liang ruler in Jiangling. On the steppe, the Göktürks destroyed the Rouran in 552–555 and took their place.','南梁殘破之際，西魏軍 553 年取四川，554 年攻破江陵，梁元帝被殺，數萬人被擄往北方為奴。西魏在江陵另立一個傀儡梁帝。草原上，突厥於 552 至 555 年滅掉柔然，取而代之。'],
{r:[R('yuwen',['Yuchi Jiong','尉遲迥'],'changan 33.07,107.03 chengdu'),R('yuwen',['Yu Jin','于謹'],'changan 32.02,112.14 jiangling')],set:'yuwen:jingzhou,shu,hanzhong,xiangyang turk:mongolia,semirech',works:[W(ZT,SMG,['As the city falls, the emperor burns the palace library of some 140,000 scrolls. Asked why, he blames the books.','城破時，梁元帝焚毀十四萬卷藏書。有人問他原因，他竟怪罪於書。'],'讀書萬卷，猶有今日，故焚之。','I read ten thousand scrolls and still came to this day; so I burned them.',ws('資治通鑑/卷165'))],unc:['The Turks overthrew the Rouran in 552–555, which is why the steppe changes colour here.','突厥在 552–555 年間推翻柔然，因此草原在這一步改變顏色。']});
E('chen557','split',557,'jiankang','chen yuwen gao','chenbaxian','cd',['Chen Baxian founds Chen','陳霸先建陳'],['The south shrinks to the lands below the Yangtze. In the north the puppet emperors are gone: the Gao family has ruled as Northern Qi since 550, and the Yuwen as Northern Zhou from 557.','南朝縮小到長江以南。北方的傀儡皇帝也不再需要：高氏 550 年建北齊，宇文氏 557 年建北周。'],{set:'chen:jiangdong,jiangxi,hunan,fujian,lingnan,annan'});
E('qi577','split',[576,577],'pingyang','yuwen gao','zhouwu','zw x8 x9',['Northern Zhou conquers Northern Qi','北周滅北齊'],['Emperor Wu of Zhou takes Pingyang, then Jinyang and Ye. The north is one again. He plans to deal with the Turks and the south next but dies in 578 at thirty-five. Chen had retaken the land south of the Huai in 573, but Zhou takes it in 579.','周武帝先取平陽，再下晉陽與鄴城，北方重新統一。他原打算接著對付突厥與南陳，卻在 578 年病逝，年僅三十五歲。陳朝曾在 573 年收復淮南，但 579 年又被北周奪去。'],
{r:[R('yuwen','zhouwu','changan 35.4,110.9 pingyang jinyang ye')],set:'yuwen:'+N_+',dai,huainan',works:[W(['Two Poems on Northern Qi','〈北齊二首〉'],['Li Shangyin, 9th century','李商隱，九世紀'],['The Tang poet blames the Qi ruler, who kept hunting with his favourite Feng Xiaolian while the city fell.','晚唐的李商隱諷刺北齊後主：晉州都要丟了，他還陪寵妃馮小憐繼續打獵。'],'晉陽已陷休迴顧，更請君王獵一圍。','Jinyang has fallen; do not look back. She begs the king for one more round of the hunt.',ws('北齊二首'))],unc:['In the histories, the city lost during the hunt was Pingyang (Jinzhou), not Jinyang.','史書裡打獵時失守的是平陽（晉州），不是詩中的晉陽。']});
E('sui581','sui',581,'changan','sui yuwen','yangjian','wen',['Yang Jian founds Sui','楊堅建隋'],['Yang Jian, father-in-law of the last adult Zhou emperor, takes the throne from a child. He builds a new capital beside the old Chang\'an and simplifies laws and offices.','楊堅是北周宣帝的岳父，從年幼的周靜帝手中取得帝位。他在長安舊城旁另建新都，簡化法律與官制。'],{set:'sui:guanzhong,jingzhou,longyou,hexi,hetao,dai,shu,hanzhong,xiangyang,huainan,'+N_});
E('chen589','sui',589,'jiankang','sui chen','yangjian yangguang','wen cd x6',['Sui conquers Chen; China reunited','隋滅陳，南北統一'],['Eight armies cross the Yangtze at New Year. The last Chen ruler hides in a well with two consorts and is hauled out by rope. Nearly three centuries of division end. The puppet Liang court at Jiangling had been abolished two years before.','隋軍八路齊發，趁新年渡江。陳後主帶著兩名妃子躲進井裡，被人用繩子拉上來。將近三百年的分裂結束。江陵的傀儡梁朝已在兩年前被廢。'],
{r:[R('sui','yangguang','32.58,116.78 32.25,118.4 jiankang'),R('sui',['Yang Su','楊素'],'30.9,109.5 jiangling 30.55,114.28 jiankang')],set:'sui:jiangdong,jiangxi,hunan,fujian,lingnan,annan',works:[W(['Mooring on the Qinhuai','〈泊秦淮〉'],['Du Mu, 9th century','杜牧，九世紀'],['Du Mu hears singers in a Nanjing wine house perform a song by the last Chen ruler, and thinks of the fall of dynasties.','杜牧在南京秦淮河畔聽見歌女唱陳後主的曲子，聯想到亡國之痛。'],'商女不知亡國恨，隔江猶唱後庭花。','The singing girls know nothing of a kingdom lost; across the river they still sing "Flowers in the Rear Court".',ws('泊秦淮'))]});
E('canal605','sui',[605,610],'guangling','sui','yangguang','gc yang',['The Grand Canal','開鑿大運河'],['Emperor Yang links Luoyang with Yangzhou, then Hangzhou in the south and Zhuojun (Beijing) in the north. Millions are conscripted and the death toll is terrible. For centuries afterwards the canal feeds the capitals.','隋煬帝以洛陽為中心，向南通揚州、杭州，向北通涿郡（北京）。徵發數百萬民工，死傷慘重；但此後幾百年，京城都靠這條水路供糧。'],
{r:[R('sui',['Tongji and Han canals','通濟渠、邗溝'],'luoyang bianzhou suiyang 33.0,118.5 guangling'),R('sui',['Jiangnan Canal','江南運河'],'guangling 31.3,120.6 yuhang'),R('sui',['Yongji Canal','永濟渠'],'luoyang 35.6,114.3 37.4,116.3 zhuojun')],works:[W(['Thoughts on the Bian River','〈汴河懷古〉'],['Pi Rixiu, 9th century','皮日休，九世紀'],['The Tang poet gives a balanced verdict: the canal ruined Sui, but everyone since has lived off it.','晚唐的皮日休評價很公允：大運河害隋朝亡國，但後人千里都靠它通航。'],'若無水殿龍舟事，共禹論功不較多。','Were it not for the floating palaces and dragon boats, his merit would rank close to that of Yu the Great.',ws('汴河懷古'))]});
E('salsu612','sui',612,'salsu','goguryeo sui','eulji yangguang','gs salsu',['Disaster in Goguryeo','隋煬帝征高句麗'],['The Book of Sui counts 1.13 million soldiers. They stall before the Liaodong fortress, and a force of about 300,000 pushed on toward Pyongyang is destroyed at the Salsu River. Further attacks in 613 and 614 also fail, and revolts begin at home.','《隋書》記載動員一百一十三萬大軍。主力在遼東城下受阻，另派約三十萬人直逼平壤，在薩水幾乎全軍覆沒。613、614 年再征仍無功，國內叛亂四起。'],
{grp:'korea',r:[R('sui','yangguang','zhuojun liaoxi liaodongc'),R('sui',['Yuwen Shu','宇文述'],'liaodongc salsu pyongyangc'),R('goguryeo','eulji','pyongyangc salsu')],works:[W(['Poem to Yu Zhongwen','〈遺于仲文詩〉'],['Eulji Mundeok, 612','乙支文德，612 年'],['The Goguryeo general sent the Sui commander this mocking poem, telling him to be satisfied and go home. It is among the oldest surviving poems by a Korean.','高句麗將領送給隋將的嘲諷詩，要他見好就收。這是現存最古老的韓國人漢詩之一。'],'戰勝功既高，知足願云止。','Your victories have earned you merit enough; know when to be content, and stop.',ws('隋書/卷60'))],unc:['The Sui numbers are disputed. The Book of Sui says only 2,700 of 305,000 returned.','隋軍人數頗有爭議。《隋書》說三十萬五千人只剩二千七百人回來。']});
E('revolt617','sui',[617,618],'changan','tang sui heroes dou wangsc','liyuan lishimin yangguang','tr yang',['Sui collapses; Tang is founded','隋亡唐興'],['Rebel states cover the map. Li Yuan, governor at Taiyuan, marches on Chang\'an in 617. In 618 Emperor Yang is strangled by his own guards at Jiangdu, and Li Yuan declares the Tang dynasty.','各地群雄並起。太原留守李淵 617 年起兵攻入長安。618 年隋煬帝在江都被禁軍勒死，李淵稱帝，建立唐朝。'],
{grp:'suiend',r:[R('tang','liyuan','jinyang 36.5,111.7 tongguan changan')],set:'tang:guanzhong,bing,hanzhong,shu heroes:longyou,hexi,hetao,dai,shandong,xuhuai,huainan,xiangyang,jingzhou,jiangdong,jiangxi,hunan,fujian,lingnan,annan,you,liaoxi dou:hebei wangsc:henan',works:[W(['Proclamation against Emperor Yang','〈為李密檄洛州文〉'],['Zu Junyan, 617','祖君彥，617 年'],['Written for the rebel leader Li Mi, it lists ten crimes of Emperor Yang. A Chinese idiom for endless guilt comes from it.','這篇為李密寫的檄文列出煬帝十大罪狀，成語「罄竹難書」就是由此流傳。'],'罄南山之竹，書罪未窮；決東海之波，流惡難盡。','Use up all the bamboo of the southern hills and his crimes would not all be written; break open the eastern sea and its waves could not wash his evil away.',ws('舊唐書/卷53'))]});
E('hulao621','early',{y:621,m:5,d:28},'hulao','tang dou wangsc','lishimin doujiande wangshichong','hl tr',['Battle of Hulao','虎牢之戰'],['Li Shimin is besieging Wang Shichong in Luoyang when Dou Jiande arrives with over 100,000 men. Li holds Hulao Pass with a small force, waits until the enemy is tired and hungry, and charges. He captures one rival and the other surrenders. Between 618 and 621 Tang also defeats the rulers of Longyou, the Hexi Corridor and the middle Yangtze.','李世民正在洛陽圍攻王世充，竇建德率十多萬大軍來救。李世民以少數精兵守住虎牢關，等對方又累又餓時突然衝鋒，活捉竇建德，王世充隨即投降。618 至 621 年間，唐軍也先後平定隴右、河西與長江中游的割據者。'],
{grp:'suiend',r:[R('tang','lishimin','changan luoyang hulao'),R('dou','doujiande','37.4,115.1 35.3,115.0 hulao')],set:'tang:henan,hebei,shandong,xuhuai,longyou,hexi,xiangyang,jingzhou,hunan,you,liaoxi',works:[W(['Romance of Sui and Tang','《隋唐演義》'],['Chu Renhuo, c. 1695','褚人穫，約 1695 年'],['The novel fills these wars with folk heroes such as Qin Qiong, Cheng Yaojin and Shan Xiongxin. Qin and Cheng were real Tang officers, but most of their adventures are invented.','這部小說把隋末戰爭寫成秦瓊、程咬金、單雄信等好漢的傳奇。秦瓊、程咬金確有其人，但故事多半是虛構。'],null,null,ws('隋唐演義'))]});
E('xuanwu626','early',{y:626,m:7,d:2},'changan','tang','lishimin liyuan','xu tz',['The Xuanwu Gate coup','玄武門之變'],['Li Shimin ambushes his elder brother, the crown prince, and another brother at the palace gate and kills both. His father hands him the throne two months later. The rest of the empire has by now been subdued.','李世民在宮門伏擊太子哥哥與另一名弟弟，將兩人殺死。兩個月後父親把皇位讓給他。此時全國大致平定。'],
{set:'tang:dai,hetao,huainan,jiangdong,jiangxi,fujian,lingnan,annan',works:[W(['Essentials of Government in the Zhenguan Era','《貞觀政要》'],['Wu Jing, 8th century','吳兢，八世紀'],['This handbook of Taizong\'s talks with his ministers was studied by rulers in China, Korea and Japan.','這本書記錄太宗與大臣的對話，後來成為中國、朝鮮、日本君主的必讀書。'],'君，舟也；人，水也。水能載舟，亦能覆舟。','The ruler is a boat, the people are water. Water can carry the boat, and it can capsize it.',ws('貞觀政要/卷01'))]});
E('turk630','early',[629,630],'yinshan','tang turk','lijing illig','et',['Tang destroys the Eastern Turks','滅東突厥'],['Li Jing rides through winter with three thousand cavalry, surprises Illig Qaghan and then falls on his camp during peace talks. The steppe chiefs hail Taizong as "Heavenly Qaghan".','李靖率三千騎兵冒冬雪奔襲，先驚走頡利可汗，再趁和談期間突襲其營。草原各部尊唐太宗為「天可汗」。'],{r:[R('tang','lijing','bing dai shengle yinshan'),R('tang',['Li Shiji','李勣'],'dai 42.6,111.8')],set:'tang:mongolia',unc:['Tang control over the steppe was indirect. Tribes such as the Xueyantuo ruled there until 646.','唐朝對漠北只是間接控制，薛延陀等部在 646 年以前仍實際統治當地。']});
E('xuanzang','early',[629,645],'nalanda','tang','xuanzang','xz',['Xuanzang goes to India','玄奘西行'],['The monk slips out of China without permission and crosses the desert to study at Nalanda. He returns in 645 with 657 texts and is welcomed by the emperor.','玄奘未獲准許便偷渡出關，穿越沙漠，到印度那爛陀寺學習。645 年他帶回六百五十七部佛經，受到皇帝歡迎。'],
{r:[R('tang','xuanzang','changan guzang dunhuang gaochangc kucha suyab 39.65,68.4 34.5,69.2 28,78 nalanda'),R('tang',['Xuanzang returns','玄奘東歸'],'nalanda 31,75 37.1,79.9 dunhuang changan')],works:[W(['Great Tang Records on the Western Regions','《大唐西域記》'],['Xuanzang and Bianji, 646','玄奘、辯機，646 年'],['His account of more than a hundred states is still used by archaeologists in India and Central Asia.','書中記錄一百多國的風土，至今仍是印度與中亞考古的重要依據。'],'親踐者一百一十國，傳聞者二十八國','I set foot in a hundred and ten countries, and heard reports of twenty-eight more.',ws('大唐西域記')),W(['Journey to the West','《西遊記》'],['Attributed to Wu Cheng\'en, 16th century','傳為吳承恩，十六世紀'],['The novel turns the lone traveller into a timid master guarded by a monkey king, a pig and a river monster, sent by the emperor himself.','小說把孤身偷渡的旅人改寫成奉旨取經的唐僧，還有孫悟空、豬八戒、沙悟淨一路護送。'],null,null,ws('西遊記'))],unc:['His departure is dated to 627 or 629.','出發年份有 627 與 629 年兩說。']});
E('gaochang640','early',640,'gaochangc','tang oasis','lishimin','td tz x10',['Tang moves into the Western Regions','平高昌，設安西都護府'],['Hou Junji crosses the desert and takes Gaochang. Tang sets up the Anxi Protectorate, which later moves to Kucha as oasis after oasis submits. To the south-west, Songtsen Gampo has united the Tibetan plateau.','侯君集橫越沙漠攻滅高昌，唐朝設立安西都護府。隨著各綠洲相繼歸附，都護府後來遷往龜茲。西南方的青藏高原，此時已由松贊干布統一。'],{r:[R('tang',['Hou Junji','侯君集'],'guzang dunhuang gaochangc')],set:'tang:gaochang tibet:tibetr'});
E('wencheng641','early',641,'lhasa','tang tibet','wencheng songtsen','wc te',['Princess Wencheng marries into Tibet','文成公主入藏'],['After clashes on the border, Taizong sends Princess Wencheng to Songtsen Gampo, founder of the Tibetan Empire. About twenty years of peace follow.','邊境衝突之後，唐太宗把文成公主嫁給吐蕃帝國的建立者松贊干布，換來約二十年和平。'],
{r:[R('tang','wencheng','changan 36.6,101.8 34.9,98.2 31.5,92.1 lhasa')],unc:['Tibetan tradition makes her a founder of Buddhism there. Chinese sources from the time say little about her.','藏文傳統把她奉為佛教傳入的功臣，但同時代的漢文史料對她著墨很少。']});
E('ansi645','early',645,'ansi','tang goguryeo','lishimin','gt',['Taizong is stopped at Ansi','太宗親征，受阻安市城'],['Taizong takes several Liaodong fortresses and wins a big field battle, but Ansi holds out for months. With winter near, he withdraws and later regrets the campaign.','唐太宗攻下遼東數城，並在野戰大勝，卻被安市城擋了幾個月。寒冬將至，他只好撤軍，事後懊悔出兵。'],
{grp:'korea',r:[R('tang','lishimin','luoyang you liaoxi liaodongc ansi')],works:[W(ZT,SMG,['The Zizhi Tongjian has Taizong sigh for Wei Zheng, the blunt minister who had died two years before.','《資治通鑑》記載太宗懊悔地想起兩年前去世、敢於直諫的魏徵。'],'魏徵若在，不使我有是行也！','Had Wei Zheng been alive, he would not have let me make this expedition!',ws('資治通鑑/卷198'))]});
E('westturk657','early',657,'suyab','tang turk','sudingfang','td',['The Western Turks fall','平西突厥'],['Su Dingfang chases the Western Turk ruler through the snow to the Chu valley and beyond. For a few years Tang claims the lands as far as Transoxiana.','蘇定方在雪中追擊西突厥可汗，直抵楚河流域以西。有幾年時間，唐朝名義上的疆域遠達中亞河中地區。'],{r:[R('tang','sudingfang','gaochangc 44.0,87.6 44.2,80.6 suyab')],set:'tang:tarim,semirech,transox',unc:['Rule over Transoxiana was nominal: local kings simply received Tang titles.','對河中地區的統治只是名義上的，當地國王接受唐朝封號而已。']});
E('baekgang663','early',{y:660,y2:663},'baekgang','tang silla baekje wa','sudingfang','bg',['Baekje falls; battle of Baekgang','滅百濟與白江口之戰'],['Tang and Silla destroy Baekje in 660. Three years later Japan sends a fleet to restore it and loses about 400 ships at the river mouth. Japan retreats and starts building forts along its western coast.','唐與新羅 660 年聯手滅百濟。三年後日本派艦隊助其復國，在江口損失約四百艘船。日本退守，開始在西部沿海築城。'],
{grp:'korea',r:[R('tang','sudingfang','37.4,121.6 37.2,125.4 sabi'),R('silla',['Silla army','新羅軍'],'geumseong sabi'),R('wa',['Japanese fleet','日本水軍'],'33.6,130.4 34.3,127.6 baekgang')],set:'tang:baekjer',works:[W(['Nihon Shoki','《日本書紀》'],['Compiled by Prince Toneri and others, 720','舍人親王等，720 年'],['Japan\'s own chronicle records the defeat plainly: the fleet attacked without reading the conditions and was caught between two wings.','日本自己的史書坦白記錄這場敗仗：水軍不看風向形勢便衝進敵陣，遭唐船左右夾擊。'],'我等爭先，彼應自退。','If we rush in first, they will surely fall back.',ws('日本書紀/卷第廿七'))]});
E('goguryeo668','early',668,'pyongyangc','tang silla goguryeo','','td gt',['Goguryeo falls','滅高句麗'],['With the ruling family split by a feud, Li Shiji\'s army takes Pyongyang. Silla then fights its former ally and by 676 has pushed Tang off most of the peninsula.','高句麗權臣家族內鬨，李勣率軍攻下平壤。隨後新羅與昔日盟友反目，676 年以前把唐軍逐出半島大部分地區。'],{grp:'korea',r:[R('tang',['Li Shiji','李勣'],'liaoxi liaodongc 40.1,124.4 pyongyangc'),R('silla',['Silla army','新羅軍'],'geumseong 37.55,127.0 pyongyangc')],set:'tang:liaodong,pyongyang'});
E('dafei670','early',670,'dafei','tibet tang','','te td x11',['Tibet defeats Tang at Dafei River','大非川之戰'],['Tibet had swallowed Tuyuhun in 663. The Tang army of Xue Rengui, sent to restore it, loses its supply train and then the battle. The Tarim oases go over to Tibet for two decades. In Korea, Silla takes over the former Baekje land in 671.','吐蕃 663 年已併吞吐谷渾。薛仁貴率唐軍前往恢復，輜重被奪後大敗。塔里木諸國落入吐蕃手中約二十年。朝鮮半島上，新羅則在 671 年奪取百濟故地。'],{r:[R('tang',['Xue Rengui','薛仁貴'],'longyou 36.6,101.8 dafei'),R('tibet',['Gar Trinring','論欽陵'],'lhasa 33.5,96.5 dafei')],set:'tibet:qinghai,tarim silla:baekjer'});
E('wu690','early',690,'luoyang','tang turk','wuzetian','wz x12 x13',['Wu Zetian becomes emperor','武則天稱帝'],['After ruling through her husband and sons, Wu takes the throne herself, names her dynasty Zhou and rules from Luoyang. Her armies win back the Tarim in 692. She gives up power in 705. In the north the Türks had broken free in 682 and restored their khaganate. In Transoxiana the Sogdian princes had only ever recognised a loose Tang overlordship.','武則天先後透過丈夫與兒子掌權，最後自己登基，國號周，以洛陽為神都。她的軍隊在 692 年收復安西四鎮。705 年被迫退位。北方的突厥早在 682 年叛唐復國，唐朝因此失去漠北；至於中亞河中地區，當地粟特王公原本就只是鬆散地奉唐為宗主。'],
{set:'tang:tarim turk:mongolia,semirech oasis:transox',works:[W(['Proclamation against Wu Zhao','〈討武曌檄〉'],['Luo Binwang, 684','駱賓王，684 年'],['Written for a failed rebellion. It is said that Wu read it, asked who the writer was, and blamed her chancellor for not having hired him.','為徐敬業起兵而寫，起事失敗，文章卻不朽。據說武則天讀後還怪宰相怎麼沒有重用這個人。'],'請看今日之域中，竟是誰家之天下！','Look at the realm today: whose world is it, after all?',ws('為徐敬業討武曌檄'))],unc:['A revived Turkic khaganate controlled the steppe from 682.','682 年以後，草原由復興的後突厥汗國控制。']});
E('kaiyuan','high',{y:713,y2:741},'changan','tang','xuanzong','xg x14',['The Kaiyuan golden age','開元盛世'],['Under Emperor Xuanzong the empire is rich and orderly, and Chang\'an may be the largest city in the world. To guard the long frontiers he gives permanent armies to regional commanders, the jiedushi. In 735 he recognises Silla\'s rule south of the Taedong river.','唐玄宗治下國家富庶安定，長安可能是當時世界最大的城市。為了防守漫長邊境，他讓節度使長期掌握重兵。735 年，唐朝承認大同江以南屬於新羅。'],
{works:[W(['Remembering the Past','〈憶昔〉'],[DF[0]+', c. 764',DF[1]+'，約 764 年'],['Du Fu, looking back after the war, gives the classic picture of Kaiyuan plenty.','戰亂之後的杜甫回憶往昔，寫下開元盛世最經典的畫面。'],'憶昔開元全盛日，小邑猶藏萬家室。','I remember the full glory of the Kaiyuan days, when even a small town held ten thousand households.',ws('憶昔二首'))],set:'silla:pyongyang'});
E('talas751','high',751,'talas','abbasid tang','gaoxianzhi','ta x13',['Battle of Talas','怛羅斯之戰'],['Gao Xianzhi meets an Abbasid army on the Talas River. The Karluks change sides during the battle and the Tang force is crushed. It is the furthest west a Tang army ever fought a great power. Arab armies had conquered Transoxiana early in the century, and the Abbasids inherited it in 750.','高仙芝在怛羅斯河與阿拔斯軍交戰，葛邏祿部眾臨陣倒戈，唐軍大敗。這是唐軍與另一個大帝國交鋒最西的一戰。河中地區在八世紀初就被阿拉伯軍征服，750 年由阿拔斯王朝接收。'],
{r:[R('tang','gaoxianzhi','kucha 41.5,76.5 suyab talas'),R('abbasid',['Ziyad ibn Salih','齊雅德'],'transox talas')],set:'abbasid:transox',works:[W(['Record of My Travels (Jingxingji)','《經行記》'],['Du Huan, after 762','杜環，762 年以後'],['Taken prisoner at Talas, Du Huan lived about ten years in the Abbasid lands and came home by sea. Only quotations of his book survive, in his kinsman\'s encyclopaedia Tongdian.','杜環在此役被俘，在大食生活約十年後搭船回國。原書已佚，只有片段保存在族人杜佑的《通典》裡。'],'天寶十載至西海，寶應初，因賈商船舶自廣州而回，著《經行記》。','In 751 he came to the Western Sea. Around 762 he returned by merchant ship through Guangzhou and wrote the Record of My Travels.',ws('經行記'))],unc:['The old claim that papermaking spread west through prisoners from Talas is now doubted.','「造紙術因怛羅斯戰俘西傳」的說法，現在學界多有懷疑。']});
E('nanzhao751','high',[751,754],'dali','nanzhao tang','','td',['Two armies lost in Nanzhao','天寶征南詔'],['The chief minister Yang Guozhong sends two expeditions to Yunnan. Both are wiped out by disease and defeat. Nanzhao allies with Tibet.','權臣楊國忠兩度派兵遠征雲南，因瘴癘與戰敗全軍覆沒。南詔轉而與吐蕃結盟。'],
{r:[R('tang',['Xianyu Zhongtong, Li Mi','鮮于仲通、李宓'],'chengdu 27.9,102.3 dali')],set:'nanzhao:yunnan',works:[W(['The Old Man of Xinfeng with the Broken Arm','〈新豐折臂翁〉'],['Bai Juyi, 809','白居易，809 年'],['An old man tells the poet that at twenty-four he smashed his own arm with a stone to escape this war, and has never regretted it.','一位老翁告訴詩人，他二十四歲時用大石自己敲斷手臂逃避徵兵，至今不悔。'],'夜深不敢使人知，偷將大石搥折臂。','Deep in the night, afraid that anyone should know, I took a great stone in secret and broke my arm.',ws('新豐折臂翁'))]});
E('anlushan755','high',{y:755,m:12,d:16},'zhuojun','yan tang','anlushan xuanzong','al',['An Lushan rebels','安祿山起兵'],['An Lushan, commander of three frontier armies, marches from Fanyang claiming orders to remove Yang Guozhong. Luoyang falls within about five weeks, and he declares himself emperor of Yan.','身兼三鎮節度使的安祿山以討伐楊國忠為名，從范陽起兵。約五週後攻下洛陽，自稱大燕皇帝。'],
{grp:'anshi',r:[R('yan','anlushan','zhuojun 38.0,115.5 36.4,114.9 bianzhou luoyang')],set:'yan:you,liaoxi,hebei,henan',works:[W(CHG,BJ,['Bai Juyi breaks the love story in one line: the war drums arrive in the middle of the dance.','白居易用一句話打斷愛情故事：戰鼓在歌舞正酣時傳來。'],'漁陽鼙鼓動地來，驚破霓裳羽衣曲。','Then from Yuyang the war drums came shaking the earth, and shattered the Melody of Rainbow Skirts and Feathered Robes.',ws('長恨歌'))]});
E('mawei756','high',{y:756,m:7},'mawei','yan tang','xuanzong yangguifei anlushan','al yg',['Chang\'an falls; death at Mawei','潼關失守、馬嵬之變'],['Pushed by the court to leave the safety of Tong Pass, the Tang army is destroyed. The emperor flees west. At Mawei his guards kill Yang Guozhong and demand the death of Yang Guifei. The crown prince takes the throne at Lingwu.','朝廷催逼唐軍離開潼關天險出戰，結果全軍覆沒。皇帝西逃，禁軍在馬嵬驛殺楊國忠，並逼玄宗賜死楊貴妃。太子在靈武即位。'],
{grp:'anshi',r:[R('yan',['Cui Qianyou','崔乾祐'],'luoyang tongguan changan'),R('tang','xuanzong','changan mawei hanzhong chengdu'),R('tang',['The crown prince (Suzong)','太子李亨（肅宗）'],'mawei 35.7,107.6 lingwu')],set:'yan:guanzhong',works:[W(CHG,BJ,['The poem pities the lovers: the emperor covers his face and cannot save her.','長詩同情這對戀人：皇帝掩面，救不了她。'],'六軍不發無奈何，宛轉蛾眉馬前死。','The six armies would not move, and nothing could be done; the lovely moth-eyebrows died before the horses.',ws('長恨歌')),W(['Spring View','〈春望〉'],['Du Fu, 757','杜甫，757 年'],['Du Fu wrote this in occupied Chang\'an.','杜甫困在淪陷的長安時寫下這首詩。'],'國破山河在，城春草木深。','The state is broken, hills and rivers remain; spring in the city, grass and trees grow deep.',ws('春望'))]});
E('suiyang757','high',757,'suiyang','tang yan','zhangxun','su',['The siege of Suiyang','睢陽之圍'],['Zhang Xun holds Suiyang for some ten months against overwhelming odds and keeps the rebels from the rich south. When food runs out the defenders eat the dead and then the living. The city falls days before relief arrives.','張巡以寡擊眾，死守睢陽約十個月，擋住叛軍南下富庶的江淮。糧盡之後，城中竟以人為食。援軍抵達前幾天，城破。'],
{grp:'anshi',r:[R('yan',['Yin Ziqi','尹子奇'],'bianzhou suiyang')],works:[W(['Postscript to the Biography of Zhang Xun','〈張中丞傳後敘〉'],['Han Yu, 807','韓愈，807 年'],['Fifty years later people still argued about the cannibalism. Han Yu defends Zhang Xun: without him the empire would have been lost.','五十年後人們仍在爭論吃人一事。韓愈替張巡辯護：沒有他，天下早就亡了。'],'守一城，捍天下','By holding one city they shielded the whole empire.',ws('張中丞傳後敘'))]});
E('xiangji757','high',{y:757,m:11},'xiangji','tang uyghur yan','guoziyi','xj gz x15',['Chang\'an is retaken','香積寺之戰，收復兩京'],['Guo Ziyi and Uyghur cavalry break the rebels south of the city, then win back Luoyang. The price is that the Uyghurs are allowed to plunder it. An Lushan has already been murdered by his son. The Uyghurs had destroyed the Türk khaganate in 744–745 and now rule the steppe.','郭子儀與回紇騎兵在城南大破叛軍，接著收復洛陽，代價是允許回紇劫掠該城。安祿山早先已被自己的兒子殺死。回紇在 744 至 745 年滅掉突厥汗國，此時已是草原的主人。'],{grp:'anshi',r:[R('tang','guoziyi','lingwu 34.4,107.6 xiangji changan luoyang'),R('uyghur',['Uyghur cavalry','回紇騎兵'],'mongolia lingwu xiangji')],set:'tang:guanzhong,henan uyghur:mongolia'});
E('end763','high',{y:759,y2:763},'zhuojun','tang yan tibet','shisiming guoziyi','al te',['The rebellion ends; Tibet enters Chang\'an','安史之亂結束，吐蕃入長安'],['Shi Siming retakes Luoyang in 759 and is killed by his son in 761. The last rebel ruler dies in early 763. That autumn Tibet occupies Chang\'an for fifteen days. Rebel generals keep Hebei as near-independent governors.','史思明 759 年再占洛陽，761 年被兒子殺死。763 年初末代叛軍首領身亡，同年秋天吐蕃攻占長安十五天。投降的叛將保有河北，成為半獨立的藩鎮。'],
{grp:'anshi',r:[R('tang',['Tang and Uyghur armies','唐軍與回紇軍'],'luoyang 36.4,114.6 zhuojun'),R('tibet',['Tibetan army','吐蕃軍'],'qinghai longyou changan')],set:'warlord:you,liaoxi,hebei,shandong tibet:longyou',works:[W(['On Hearing that the Army Has Retaken Henan and Hebei','〈聞官軍收河南河北〉'],['Du Fu, 763','杜甫，763 年'],['Du Fu, a refugee in Sichuan, writes what is often called the first purely joyful poem of his life.','在四川避亂的杜甫，寫下被稱為他「生平第一首快詩」的作品。'],'劍外忽傳收薊北，初聞涕淚滿衣裳。','Beyond Sword Pass comes sudden news: the north is ours again! At first I hear it, and tears soak my clothes.',ws('聞官軍收河南河北'))]});
E('hexi787','late',{y:764,y2:787},'dunhuang','tibet tang','','te x16',['Tibet takes the Hexi Corridor','吐蕃占領河西'],['With the western garrisons called home, Tibet takes the corridor city by city. Dunhuang falls last, around 787. The Anxi garrisons, cut off, hold on alone for years. Turfan later passes into Uyghur hands.','西北守軍被調回內地平亂後，吐蕃逐城攻占河西，敦煌約在 787 年最後陷落。被切斷的安西守軍又孤立堅守多年。吐魯番後來落入回鶻手中。'],{r:[R('tibet',['Tibetan army','吐蕃軍'],'qinghai guzang 38.9,100.5 dunhuang')],set:'tibet:hexi,tarim uyghur:gaochang',works:[W(['Liangzhou Lyric','〈涼州詞〉'],['Zhang Ji, 9th century','張籍，九世紀'],['The poet reproaches frontier generals who enjoyed imperial favour for decades and never tried to win Liangzhou back.','詩人責備邊將：受了皇恩幾十年，卻沒有人想收復涼州。'],'邊將皆承主恩澤，無人解道取涼州。','The border generals all enjoy their lord\'s favour, but not one of them speaks of taking Liangzhou.',ws('邊將皆承主恩澤 無人解道取涼州'))],unc:['The fall of Dunhuang is dated variously between 777 and 788.','敦煌陷落的年代有 777 到 788 年間多種說法。']});
E('caizhou817','late',{y:817,m:11},'caizhou','tang warlord','lisu','td',['Li Su takes Caizhou on a snowy night','李愬雪夜入蔡州'],['Emperor Xianzong tries to break the governors. Li Su marches over thirty kilometres through a blizzard and takes the rebel Wu Yuanji in his bed. Most governors submit for a while.','唐憲宗著手削藩。李愬在暴風雪中急行軍七十里，直接從床上抓住叛鎮首領吳元濟。多數藩鎮一度重新歸順。'],
{r:[R('tang','lisu','33.0,113.4 caizhou')],set:'tang:shandong,hebei,you,liaoxi',works:[W(ZT,SMG,['Sima Guang\'s account is a set piece of Chinese prose: geese are stirred up beside the wall to hide the sound of the soldiers.','《資治通鑑》這一段是敘事名篇：士兵驚動城邊的鵝鴨池，用鵝叫聲掩蓋行軍聲。'],'四鼓，愬至城下，無一人知者。','At the fourth watch Su reached the wall, and not one person knew.',ws('資治通鑑/卷240'))],unc:['Hebei slipped back out of central control within about five years.','河北在約五年內又脫離中央控制。']});
E('guiyi848','late',[848,851],'dunhuang','guiyi tibet uyghur','zhangyichao','te td x19',['Zhang Yichao frees Dunhuang','張議潮收復河西'],['The Tibetan Empire is collapsing in civil war. Zhang Yichao raises the people of Dunhuang, drives out the garrison and sends maps of eleven prefectures to the Tang court. The Uyghurs, broken by the Kyrgyz in 840, move into the oases. The Kyrgyz stay in their homeland on the Yenisei instead of taking their place.','吐蕃帝國因內戰崩解。張議潮率敦煌百姓驅逐守軍，把十一州地圖獻給唐朝。840 年被黠戛斯擊潰的回鶻人則西遷到綠洲地帶。黠戛斯則仍留居葉尼塞河故地，沒有取代回鶻成為草原的主人。'],{r:[R('guiyi','zhangyichao','dunhuang 39.8,98.5 guzang'),R('uyghur',['Uyghurs move west','回鶻西遷'],'mongolia gaochangc',1)],set:'guiyi:hexi tang:longyou uyghur:tarim other:mongolia',unc:['Liangzhou was only taken in 861.','涼州直到 861 年才收復。']});
E('huangchao879','late',[875,879],'guangzhou','huangchao tang','huangchao','hc',['Huang Chao\'s long march','黃巢轉戰南北'],['A failed examination candidate and salt smuggler joins a famine revolt in Shandong. Unable to hold any base, he crosses the whole country and sacks Guangzhou in 879, killing many foreign merchants.','屢試不第的私鹽商黃巢加入山東的饑民起事。他無法固守一地，於是轉戰大半個中國，879 年攻陷廣州，許多外國商人遇害。'],
{grp:'huang',r:[R('huangchao','huangchao','caozhou 33.8,114.6 31.0,117.8 30.0,120.6 26.1,119.3 guangzhou')],works:[W(['On the Chrysanthemum, after Failing the Examination','〈不第後賦菊〉'],['Attributed to Huang Chao','傳為黃巢作'],['The poem is read as a promise of what he would do to the capital.','後人把這首詩讀成他對京城的預告。'],'沖天香陣透長安，滿城盡帶黃金甲。','The scent of battle rises to heaven and fills Chang\'an; the whole city wears golden armour.',ws('不第後賦菊')),W(['Account of China and India','《中國印度見聞錄》'],['Abu Zayd al-Sirafi, 10th century','阿布・賽義德，十世紀'],['This Arabic work reports that 120,000 Muslims, Jews, Christians and Zoroastrians were killed at Guangzhou.','這部阿拉伯文著作說，廣州有十二萬名穆斯林、猶太人、基督徒與祆教徒被殺。'],null,null,'https://en.wikipedia.org/wiki/Guangzhou_massacre') ],unc:['The foreign death toll in the Arabic account is considered exaggerated.','阿拉伯文獻中的死亡人數被認為過於誇大。']});
E('huangchao881','late',{y:880,y2:881},'changan','huangchao tang','huangchao','hc x17 x18',['Huang Chao takes Chang\'an','黃巢攻陷長安'],['He turns north again, passes Luoyang and Tong Pass and enters the capital. In January 881 he declares the Qi dynasty. The emperor flees to Chengdu, and the great families are massacred. The garrisons of Hebei had long run themselves. Now those of Shandong and elsewhere also keep their own armies and taxes.','黃巢回師北上，連過洛陽、潼關，攻入京城，881 年初建立大齊。皇帝逃往成都，名門大族慘遭屠殺。河北藩鎮早已自行其是，此時山東等地的藩鎮也紛紛自掌兵權與賦稅。'],
{grp:'huang',r:[R('huangchao','huangchao','guangzhou 28.2,112.97 30.6,114.3 32.4,118.5 luoyang tongguan changan'),R('tang',['Emperor Xizong flees','唐僖宗出逃'],'changan hanzhong chengdu')],set:'huangchao:guanzhong,henan warlord:hebei,you,liaoxi,shandong',works:[W(['Lament of the Lady of Qin','〈秦婦吟〉'],['Wei Zhuang, 883','韋莊，883 年'],['The longest surviving Tang poem. The author later suppressed it, and it was lost until copies turned up at Dunhuang around 1900.','現存最長的唐詩。作者後來不願它流傳，因此失傳千年，直到 1900 年前後才在敦煌重新發現。'],'內庫燒為錦繡灰，天街踏盡公卿骨。','The palace stores were burned to ashes of brocade; on the Avenue of Heaven one trod the bones of ministers.',ws('秦婦吟'))]});
E('huangchao884','late',{y:883,y2:884},'langhu','tang huangchao','likeyong zhuwen huangchao','hc lk zh',['Huang Chao is hunted down','黃巢敗亡'],['His officer Zhu Wen changes sides, and Li Keyong\'s black-clad Shatuo cavalry drives him out of Chang\'an. He dies in a Shandong valley in July 884. Real power now lies with rival warlords.','部將朱溫倒戈，李克用的沙陀「鴉軍」將他趕出長安。884 年 7 月，黃巢死於山東狼虎谷。實權從此落入各地軍閥。'],
{grp:'huang',r:[R('tang','likeyong','dai jinyang changan bianzhou langhu'),R('huangchao','huangchao','changan 33.7,114.9 langhu')],set:'warlord:guanzhong,bing,dai,hetao,shu,hanzhong,xiangyang,jingzhou,huainan,jiangdong,jiangxi,hunan,fujian,lingnan,annan,longyou,xuhuai zhuwen:henan'});
E('end907','late',[904,907],'bianzhou','zhuwen tang','zhuwen likeyong','zh td',['Zhu Wen ends the Tang','朱溫滅唐'],['Zhu Wen forces the court to Luoyang, tears down Chang\'an, kills the emperor and in 907 takes the throne at Bianzhou. China breaks into the Five Dynasties and Ten Kingdoms.','朱溫強迫朝廷遷往洛陽，拆毀長安，殺害皇帝，907 年在汴州稱帝。中國進入五代十國。'],
{r:[R('zhuwen','zhuwen','bianzhou luoyang changan'),R('tang',['The court is moved','朝廷被迫東遷'],'changan luoyang')],set:'zhuwen:guanzhong,xuhuai,shandong,xiangyang',works:[W(['New History of the Five Dynasties','《新五代史》'],['Ouyang Xiu, 1053','歐陽修，1053 年'],['Ouyang Xiu begins almost every judgement in the book with a sigh. In the chapter on Li Keyong\'s son he draws a general rule about rise and ruin.','歐陽修在書中的評論幾乎都以「嗚呼」開頭。他在談李克用父子的篇章裡，歸納出興亡的道理。'],'憂勞可以興國，逸豫可以亡身。','Care and toil can raise a state; ease and pleasure can destroy a man.',ws('新五代史/卷37'))]});
const idx=['divide','split','sui','early','high','late'];A.events.sort((a,b)=>idx.indexOf(a.ph)-idx.indexOf(b.ph)||a.date.y-b.date.y);
A.intro=[['Each event is told as historians now understand it. Where a famous poem, history or novel describes the same moment, a separate box shows what it says.','每個事件先寫現在史學上的理解；若有著名的詩、史書或小說描寫過同一件事，另外列出它怎麼說。'],['This story uses a wider map, because the Tang empire reached Central Asia, Mongolia and Korea.','唐朝勢力遠達中亞、蒙古與朝鮮半島，所以這個故事用了比較大的地圖。']];
A.caveats=[['Tang rule beyond the Great Wall and the Hexi Corridor was mostly indirect, through local rulers with Tang titles. The map colours these areas like the core provinces, which overstates control.','唐朝在長城與河西以外多半是間接統治，由接受封號的當地首領管理。圖上用同一種顏色，看起來會比實際控制更強。'],['Each region has one owner at a time. Short-lived kingdoms and rebels are grouped together.','每區同時只標一個控制者，短命的小國與群雄合併表示。'],['Army sizes come from official histories and are often exaggerated.','兵力數字來自官修史書，往往誇大。'],['Quotations are in the original classical Chinese. The English versions are this atlas\'s own translations.','引文為古文原文，英文為本圖自行翻譯。']];
A.power={title:['Why reunion came from the northwest','為什麼統一從西北開始'],body:[['Western Wei was the poorest of the successor states. Yuwen Tai answered with a farmer-soldier system that bound Xianbei and Chinese families together. The founders of Northern Zhou, Sui and Tang all came out of that one group.','西魏是幾個政權中最貧弱的。宇文泰以府兵制把胡漢家族綁在一起，北周、隋、唐的開創者都出自這個集團。'],['The Tang lost its balance when the best armies were moved to the frontier under permanent commanders. After 763 the court lived on the taxes of the south, which came up the canal that had ruined Sui.','唐朝後來失衡，是因為精兵長期由邊境節度使掌握。763 年以後，朝廷靠江南稅收維生，而運送稅糧的，正是當年拖垮隋朝的大運河。']]};
