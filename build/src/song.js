const SS=['History of Song','《宋史》'],SSA=['Toqto\'a and others, 1345','脫脫等，1345 年'],XZ=['Continued Zizhi Tongjian','《續資治通鑑》'],XZA=['Bi Yuan, 18th century','畢沅，十八世紀'];
A.meta={id:'song',title:['Song Dynasty Atlas','宋代地圖'],short:['Song','宋'],sub:['From the Chenqiao mutiny to Yashan (960–1279): a rich empire that never held the north, and its rivals Liao, Xia, Jin and the Mongols','從陳橋兵變到崖山海戰（960–1279）：富庶卻始終無法收復北方的大宋，以及遼、西夏、金、蒙古'],accent:'#1f6f6b'};
A.map={geo:'eastasia',bbox:[17,53,84,134],gridStep:5,focusSpan:[7,9.5],views:{all:{n:['All','全圖'],bbox:[18,49,88,131]},north:{n:['Northern front','北方邊境'],bbox:[33,43.5,101,124]},huai:{n:['Huai and Yangtze','江淮'],bbox:[28,36.5,106,122.5]},south:{n:['South','南方'],bbox:[20,31,100,122]}},
labels:[{ll:[35,123.2],n:['Yellow Sea','黃海'],k:'sea'},{ll:[28.6,124],n:['East China Sea','東海'],k:'sea'},{ll:[20,115.5],n:['South China Sea','南海'],k:'sea'},{ll:[30.25,116.6],n:['Yangtze','長江'],k:'river'},{ll:[37,110.6],n:['Yellow River','黃河'],k:'river'},{ll:[33.0,117.2],n:['Huai River','淮河'],k:'river'}]};
A.traditions={hist:{n:['History','史實'],short:['History','史實'],c:'#2f6f8f',d:['Based mainly on English Wikipedia, with gaps filled from standard chronologies. What famous works say is shown separately on the event.','以英文維基百科為主，不足處以通行年表補上。名著的說法另外列在事件裡。']}};
A.phases=[{id:'found',c:'#a3842c',n:['Reunifying the south','宋初統一'],span:['960–986','960–986']},{id:'peace',c:'#3d6fb0',n:['Living with Liao and Xia','宋遼夏並立'],span:['1004–1101','1004–1101']},{id:'fall',c:'#c0452f',n:['The fall of the north','北宋滅亡'],span:['1115–1127','1115–1127']},{id:'south',c:'#2e8b57',n:['Song against Jin','宋金對峙'],span:['1127–1210','1127–1210']},{id:'mongol',c:'#5b4f99',n:['The Mongol storm','蒙古南下'],span:['1211–1259','1211–1259']},{id:'end',c:'#6b2d2d',n:['The end of Song','南宋滅亡'],span:['1268–1283','1268–1283']}];
A.groups={jingkang:['The Jingkang disaster','靖康之難'],wuzhu:['Wuzhu crosses the Yangtze','兀朮渡江'],yuefei:['Yue Fei\'s campaigns','岳飛北伐'],loyal:['The last loyalists','宋末忠臣']};
F(`song #c0392b 宋 | Zhao clan (Song) | 趙氏（宋） | Song | 宋
liao #3d6fb0 遼 | Yelü clan (Khitan Liao) | 耶律氏（契丹遼） | Liao | 遼
xia #b8860b 夏 | Li clan (Tangut Xia) | 李氏（西夏） | Xia | 西夏
jin #7a4b2a 金 | Wanyan clan (Jurchen Jin) | 完顏氏（女真金） | Jin | 金
mongol #44546a 蒙 | Mongols (Yuan) | 蒙古（元） | Mongols | 蒙古
nhan #8a5a9e 漢 | Liu clan (Northern Han) | 劉氏（北漢） | Northern Han | 北漢
shu #7f9a4a 蜀 | Meng clan (Later Shu) | 孟氏（後蜀） | Later Shu | 後蜀
ntang #4f9a8a 唐 | Li clan (Southern Tang) | 李氏（南唐） | Southern Tang | 南唐
wuyue #5fa0b8 吳越 | Qian clan (Wuyue) | 錢氏（吳越） | Wuyue | 吳越
nanhan #b0506a 漢 | Liu clan (Southern Han) | 劉氏（南漢） | Southern Han | 南漢
small #a59f94 | Small southern states (Jingnan, Hunan, Quanzhou) | 南方小國（荊南、湖南、清源軍） | Small states | 南方小國
dali #6d8f3a 大理 | Duan clan (Dali) | 段氏（大理） | Dali | 大理
viet #9a7a3a 越 | Dai Viet | 大越
goryeo #a8452e 高麗 | Goryeo | 高麗
tibet #7a4b8a | Tibetan and other local powers | 吐蕃諸部 | Tibetans | 吐蕃諸部
steppe #8f8f7a | Steppe tribes | 草原諸部
qi #9c8f5a 齊 | Liu Yu (puppet state of Qi) | 劉豫（偽齊） | Qi (Liu Yu) | 偽齊
fangla #d06b1f 方 | Fang La | 方臘`);
REG(`kaifeng song 1.3 34.6,114.3 34.8,114.3 34.0,113.6 35.4,114.6 34.2,115.6 | Kaifeng region | 開封一帶
luoyang song 1.2 34.3,111.9 34.7,112.4 33.8,111.6 34.6,111.0 | Luoyang region | 洛陽一帶
hebei song 1.2 37.7,115.3 38.3,115.2 36.6,114.6 37.5,116.6 | Hebei | 河北
yanyun liao 1.6 40.0,116.6 39.9,116.4 39.8,118.6 40.6,115.6 | Yan (Yanjing) | 燕京（十六州東部）
yunzhou liao 1.6 40.2,113.0 40.1,113.3 40.6,111.8 39.4,113.2 | Yun (Datong) | 雲州（十六州西部）
hedong nhan 1.4 37.5,112.3 37.9,112.5 36.6,112.4 38.4,111.6 | Hedong (Taiyuan) | 河東（太原）
guanzhong song 1.3 34.4,108.6 34.3,109.0 34.4,107.2 35.0,109.8 | Guanzhong | 關中
shaanbei song 1.3 36.4,109.0 36.6,109.5 36.0,107.8 37.4,110.0 | Northern Shaanxi (Yanzhou) | 陝北（延州）
qinlong song 1.2 34.7,105.3 34.6,105.7 35.4,106.2 34.4,104.4 | Qinzhou | 秦州
xingqing xia 1.8 38.6,106.6 38.5,106.3 37.9,108.6 39.6,107.8 40.6,107.2 37.6,106.0 | Xingqing (Ordos) | 興慶府（河套）
hexi xia 1.9 39.2,99.8 37.9,102.6 38.9,100.5 39.8,98.5 40.1,95.0 | Hexi Corridor | 河西走廊
hehuang tibet 1.4 36.2,102.2 36.6,101.8 35.6,103.2 36.0,100.8 | Hehuang (Tsongkha) | 河湟（青唐）
shandong song 1.8 36.3,118.2 36.7,118.4 36.0,116.6 37.2,120.8 35.2,117.6 | Shandong | 山東
huaibei song 1.3 33.6,117.0 34.2,117.2 33.6,116.2 33.8,118.8 33.0,114.6 | North of the Huai | 淮北
huainan song 1.4 32.1,118.0 32.6,116.8 31.8,117.3 32.4,119.4 33.0,119.8 31.2,115.8 | Huainan | 淮南
jingxi song 1.3 32.3,112.1 32.0,112.1 32.9,112.5 32.6,110.6 31.7,113.4 | Xiangyang | 襄陽
jinghu small 1.6 30.3,112.2 30.4,112.2 30.6,114.2 30.6,110.4 | Jingnan (Jiangling) | 荊南（江陵）
hunan small 1.9 27.6,112.0 28.2,112.9 26.9,112.6 27.6,110.0 29.2,111.6 25.8,112.6 | Hunan | 湖南
jiangnan ntang 1.4 31.2,118.6 32.0,118.8 30.4,117.6 31.8,120.0 | Jiangnan (Nanjing) | 江南東路（金陵）
liangzhe wuyue 1.5 29.8,120.4 30.3,120.2 31.3,120.7 29.9,121.6 28.6,120.8 29.0,119.4 | Liangzhe (Hangzhou) | 兩浙（杭州）
jiangxi ntang 1.8 27.8,115.6 28.7,115.9 27.1,115.0 29.4,116.4 25.9,115.0 | Jiangxi | 江西
fujian small 1.7 26.0,118.2 26.1,119.3 24.9,118.6 26.8,118.0 | Fujian | 福建
guangdong nanhan 2.0 23.6,113.6 23.1,113.3 24.6,113.6 23.6,116.4 22.2,111.6 | Guangdong | 廣東
guangxi nanhan 2.0 23.6,108.8 22.8,108.3 25.2,110.3 24.4,108.6 23.4,111.0 21.6,109.6 19.6,109.8 | Guangxi | 廣西
viet viet 1.8 20.6,105.8 21.0,105.8 19.6,105.6 22.0,104.6 | Dai Viet | 大越
hanzhong shu 1.2 32.9,107.2 33.1,107.0 33.0,108.6 33.4,105.8 | Hanzhong | 漢中（興元府）
chuanxi shu 1.7 30.5,104.0 30.7,104.1 31.6,104.8 29.2,103.8 32.2,105.6 | Western Sichuan (Chengdu) | 川西（成都）
chuandong shu 1.6 30.1,107.0 29.6,106.5 30.8,106.2 30.8,108.4 28.8,105.4 | Eastern Sichuan (Chongqing) | 川東（重慶）
dali dali 2.4 25.2,101.4 25.6,100.2 25.0,102.7 26.9,100.2 26.6,104.6 24.0,101.0 | Dali | 大理
tibetr tibet 3.4 31.4,94.0 29.7,91.1 31.4,95.8 32.6,98.6 33.6,93.0 31.6,88.4 29.6,99.4 | Tibetan plateau | 青藏高原
linhuang liao 2.4 43.6,119.2 43.9,119.4 42.4,119.0 44.8,121.4 42.6,122.0 41.6,120.4 | Upper Capital (Linhuang) | 上京臨潢府
liaodong liao 1.7 41.0,123.2 41.3,123.2 40.2,122.6 41.6,125.2 | Liaodong | 遼東
jurchen liao 3.0 45.6,127.0 45.5,127.0 46.6,129.6 44.0,126.4 43.6,129.6 47.4,125.0 | Jurchen lands (Huining) | 女真故地（會寧府）
mongolia steppe 4.2 46.4,106.4 47.2,102.8 47.8,107.4 45.4,110.6 48.2,113.4 44.0,113.6 44.4,104.4 46.4,98.6 43.4,109.4 | Mongolian steppe | 蒙古草原
goryeor goryeo 1.9 37.8,127.4 37.9,126.6 39.0,125.8 36.0,128.4 35.4,127.0 40.0,127.6 | Goryeo | 高麗`);
SITE(`chenqiao 34.92,114.43 city | Chenqiao Post | 陳橋驛 | Fengqiu, Henan | 今河南封丘
kaifengc 34.80,114.31 city | Kaifeng (Bianjing) | 開封（汴京）
jiangling 30.35,112.19 city | Jiangling | 江陵
chengdu 30.66,104.06 city | Chengdu | 成都
guangzhou 23.13,113.27 city | Guangzhou | 廣州
jinling 32.05,118.78 city | Jinling / Jiankang | 金陵（建康） | Nanjing | 今南京
hangzhou 30.25,120.17 city | Hangzhou / Lin'an | 杭州（臨安）
taiyuan 37.73,112.48 city | Taiyuan | 太原
gaoliang 39.93,116.34 battle | Gaoliang River | 高梁河 | Western Beijing | 今北京西直門外一帶
yanjing 39.88,116.36 city | Yanjing / Zhongdu | 燕京（中都） | Beijing | 今北京
yanmen 39.19,112.86 battle | Yanmen Pass | 雁門關
chenjiagu 39.2,112.4 battle ~ | Chenjiagu | 陳家谷 | Near Shuozhou, Shanxi | 今山西朔州一帶
chanyuan 35.76,115.03 city | Chanyuan | 澶淵 | Puyang, Henan | 今河南濮陽
xingqingc 38.47,106.27 city | Xingqing | 興慶府 | Yinchuan, Ningxia | 今寧夏銀川
yanzhou 36.60,109.49 city | Yanzhou | 延州 | Yan'an, Shaanxi | 今陝西延安
haoshui 35.65,105.9 battle ~ | Haoshuichuan | 好水川 | Near Longde, Ningxia | 今寧夏隆德一帶
yongle 38.0,110.1 battle ~ | Yongle Fortress | 永樂城 | Near Mizhi, Shaanxi | 今陝西米脂一帶
huangzhou 30.45,114.87 city | Huangzhou | 黃州 | Huanggang, Hubei | 今湖北黃岡
huining 45.48,126.97 city | Huining | 會寧府 | Acheng, Harbin | 今哈爾濱阿城
chuhedian 45.4,124.7 battle ~ | Chuhedian | 出河店 | Near Zhaoyuan, Heilongjiang | 今黑龍江肇源一帶
linhuangc 43.97,119.39 city | Linhuang | 臨潢府 | Baarin Left Banner, Inner Mongolia | 今內蒙古巴林左旗
qingxi 29.6,118.95 battle | Qingxi | 青溪 | Chun'an, Zhejiang | 今浙江淳安
liangshan 35.79,116.09 city | Liangshan Marsh | 梁山泊 | Liangshan, Shandong | 今山東梁山
yingtian 34.38,115.62 city | Yingtian | 應天府 | Shangqiu, Henan | 今河南商丘
yangzhou 32.39,119.43 city | Yangzhou | 揚州
mingzhou 29.87,121.55 city | Mingzhou | 明州 | Ningbo | 今寧波
huangtian 32.15,118.95 battle ~ | Huangtiandang | 黃天蕩 | On the Yangtze northeast of Nanjing | 今南京東北長江一帶
fuping 34.75,109.17 battle | Fuping | 富平
heshang 34.25,106.95 battle ~ | Heshangyuan | 和尚原 | Southwest of Baoji, Shaanxi | 今陝西寶雞西南
xiangyangc 32.02,112.14 city | Xiangyang | 襄陽
ezhou 30.55,114.30 city | Ezhou | 鄂州 | Wuchang, Wuhan | 今武漢武昌
shunchang 32.90,115.81 battle | Shunchang | 順昌 | Fuyang, Anhui | 今安徽阜陽
yancheng 33.59,114.01 battle | Yancheng | 郾城
zhuxian 34.62,114.27 city | Zhuxian Town | 朱仙鎮
caishi 31.65,118.46 battle | Caishi | 采石 | Ma'anshan, Anhui | 今安徽馬鞍山
fuli 33.65,116.98 battle | Fuli | 符離 | Suzhou, Anhui | 今安徽宿州
yehuling 40.9,114.75 battle ~ | Yehuling | 野狐嶺 | Near Zhangjiakou, Hebei | 今河北張家口一帶
sanfeng 34.1,113.35 battle ~ | Mount Sanfeng | 三峰山 | Yuzhou, Henan | 今河南禹州
caizhou 33.0,114.35 battle | Caizhou | 蔡州 | Runan, Henan | 今河南汝南
diaoyu 30.00,106.31 battle | Diaoyu Fortress | 釣魚城 | Hechuan, Chongqing | 今重慶合川
dalic 25.69,100.16 city | Dali | 大理
dingjia 30.9,117.8 battle ~ | Dingjiazhou | 丁家洲 | Near Tongling, Anhui | 今安徽銅陵一帶
wupo 22.95,115.35 battle | Wupoling | 五坡嶺 | Haifeng, Guangdong | 今廣東海豐
lingding 22.4,113.8 city | Lingding Channel | 零丁洋
yashan 22.18,113.08 battle | Yashan | 崖山 | Xinhui, Guangdong | 今廣東新會`);
WHO(`taizu song 927–976 | Zhao Kuangyin (Emperor Taizu) | 趙匡胤（宋太祖） | Founder of Song | 宋朝開國皇帝
taizong song 939–997 | Zhao Guangyi (Emperor Taizong) | 趙光義（宋太宗） | Finished the reunion, lost to Liao | 完成統一卻敗於遼
liyu ntang 937–978 | Li Yu | 李煜 | Last ruler of Southern Tang, great lyric poet | 南唐後主、詞人
yangye song ?–986 | Yang Ye | 楊業 | Border general of Yang family legend | 楊家將故事的主角
kouzhun song 961–1023 | Kou Zhun | 寇準 | Chancellor who took the emperor to the front | 力主皇帝親征的宰相
xiaochuo liao 953–1009 | Empress Dowager Xiao | 蕭太后（蕭綽） | Ruler of Liao who led her own army | 親自領兵的遼國太后
yuanhao xia 1003–1048 | Li Yuanhao | 李元昊 | Founder of Western Xia | 西夏開國皇帝
fanzhongyan song 989–1052 | Fan Zhongyan | 范仲淹 | Statesman who held the Xia border | 鎮守西北的名臣
wanganshi song 1021–1086 | Wang Anshi | 王安石 | Reformer | 推動新法的宰相
sushi song 1037–1101 | Su Shi | 蘇軾 | Poet and official, exiled by the reformers | 因反對新法遭貶的文豪
shenzong song 1048–1085 | Emperor Shenzong | 宋神宗 | Backed the reforms and attacked Xia | 支持變法、出兵伐夏
aguda jin 1068–1123 | Aguda (Emperor Taizu of Jin) | 完顏阿骨打（金太祖） | Founder of Jin | 金朝開國皇帝
huizong song 1082–1135 | Emperor Huizong | 宋徽宗 | Artist emperor who lost the north | 失去北方的藝術家皇帝
fangla fangla ?–1121 | Fang La | 方臘 | Leader of a rising in Zhejiang | 浙江起事領袖
songjiang song 12th c. | Song Jiang | 宋江 | Outlaw leader, hero of Water Margin | 《水滸傳》的主角、實有其人的盜首
ligang song 1083–1140 | Li Gang | 李綱 | Held Kaifeng in the first siege | 第一次圍城時守住開封
gaozong song 1107–1187 | Zhao Gou (Emperor Gaozong) | 趙構（宋高宗） | Refounded Song in the south | 南宋開國皇帝
wuzhu jin ?–1148 | Wanyan Zongbi (Wuzhu) | 完顏宗弼（兀朮） | Jin commander in the south | 南侵的金軍統帥
hanshizhong song 1089–1151 | Han Shizhong | 韓世忠 | Trapped Wuzhu on the Yangtze | 在長江圍困兀朮的名將
lianghongyu song ?–1135 | Liang Hongyu | 梁紅玉 | Han Shizhong's wife, famed for her drums | 韓世忠之妻，以擊鼓助戰聞名
wujie song 1093–1139 | Wu Jie | 吳玠 | Saved Sichuan | 保住四川的名將
yuefei song 1103–1142 | Yue Fei | 岳飛 | Song general, symbol of loyalty | 精忠報國的象徵
qinhui song 1090–1155 | Qin Hui | 秦檜 | Chancellor who made peace with Jin | 主和的宰相
yuyunwen song 1110–1174 | Yu Yunwen | 虞允文 | Civil official who won at Caishi | 以文臣身分贏得采石之戰
hailing jin 1122–1161 | Wanyan Liang | 完顏亮（海陵王） | Jin emperor who tried to conquer Song | 企圖滅宋的金國皇帝
luyou song 1125–1210 | Lu You | 陸游 | Poet of the lost north | 一生盼望收復中原的詩人
genghis mongol c.1162–1227 | Genghis Khan | 成吉思汗 | Founder of the Mongol Empire | 蒙古帝國建立者
ogedei mongol 1186–1241 | Ögedei Khan | 窩闊台 | Destroyed Jin | 滅金的蒙古大汗
menggong song 1195–1246 | Meng Gong | 孟珙 | Took Caizhou, then held off the Mongols | 聯蒙滅金、後抵抗蒙古的名將
kublai mongol 1215–1294 | Kublai Khan | 忽必烈 | Conqueror of Song | 滅宋的元世祖
mongke mongol 1209–1259 | Möngke Khan | 蒙哥 | Died at Diaoyu Fortress | 死於釣魚城下的大汗
luwenhuan song 13th c. | Lü Wenhuan | 呂文煥 | Commander at Xiangyang | 襄陽守將
bayan mongol 1236–1295 | Bayan | 伯顏 | Took Lin'an | 攻下臨安的元軍統帥
wentianxiang song 1236–1283 | Wen Tianxiang | 文天祥 | Loyalist who refused to serve Yuan | 寧死不降的忠臣
luxiufu song 1237–1279 | Lu Xiufu | 陸秀夫 | Drowned himself with the last emperor | 背負幼帝投海的丞相
zhangshijie song ?–1279 | Zhang Shijie | 張世傑 | Admiral at Yashan | 崖山宋軍主將`);
SRC(`tz Emperor Taizu of Song | 宋太祖
cq Coup at Chenqiao | 陳橋兵變
sd Song dynasty | 宋朝
st Song conquest of Southern Tang | 宋滅南唐
lyu Li Yu (Southern Tang) | 李煜
gl Battle of Gaoliang River | 高梁河之戰
yj Generals of the Yang Family | 楊家將
ctr Chanyuan Treaty | 澶淵之盟
xia Song–Xia wars | 宋夏戰爭
wa Wang Anshi | 王安石
ss Su Shi | 蘇軾
hz Emperor Huizong of Song | 宋徽宗
qm Along the River During the Qingming Festival | 清明上河圖
ag Aguda | 完顏阿骨打
sea Alliance Conducted at Sea | 海上之盟
fl Fang La | 方臘
sj Song Jiang | 宋江
wm Water Margin | 水滸傳
jk Jingkang incident | 靖康之變
jsw Jin–Song Wars | 宋金戰爭
ht Battle of Huangtiandang | 黃天蕩之戰
yf Yue Fei | 岳飛
yc Battle of Yancheng | 郾城之戰
sx Treaty of Shaoxing | 紹興和議
qh Qin Hui | 秦檜
cs Battle of Caishi | 采石之戰
mj Mongol conquest of the Jin dynasty | 蒙古滅金
mx Mongol conquest of Western Xia | 蒙古滅西夏
dl Dali Kingdom | 大理國
dy Siege of Diaoyu Castle | 釣魚城之戰
xy Battle of Xiangyang | 襄陽之戰
ms Mongol conquest of the Song dynasty | 蒙古滅南宋
wt Wen Tianxiang | 文天祥
ya Battle of Yamen | 崖山海戰
x1 Tsongkha | 青唐
x2 https://zh.wikisource.org/wiki/%E7%BA%8C%E8%B3%87%E6%B2%BB%E9%80%9A%E9%91%91/%E5%8D%B7092 | Xu Zizhi Tongjian, ch. 92 (Chinese text) | 《續資治通鑑》卷92
x3 Jin–Song wars | 宋金戰爭
x4 https://zh.wikisource.org/wiki/%E7%BA%8C%E8%B3%87%E6%B2%BB%E9%80%9A%E9%91%91/%E5%8D%B7107 | Xu Zizhi Tongjian, ch. 107 (Chinese text) | 《續資治通鑑》卷107
x5 https://zh.wikisource.org/wiki/%E7%BA%8C%E8%B3%87%E6%B2%BB%E9%80%9A%E9%91%91/%E5%8D%B7113 | Xu Zizhi Tongjian, ch. 113 (Chinese text) | 《續資治通鑑》卷113
x6 https://zh.wikipedia.org/wiki/%E5%90%B3%E7%8E%A0 | Chinese Wikipedia: 吳玠 | 吳玠（中文維基百科）
x7 https://zh.wikipedia.org/wiki/%E8%A5%BF%E5%AF%A7%E5%B8%82 | Chinese Wikipedia: 西寧市 | 西寧市（中文維基百科）
x8 https://zh.wikipedia.org/wiki/%E5%81%BD%E9%BD%8A | Chinese Wikipedia: 偽齊 | 偽齊（中文維基百科）
x9 Eastern Xia | 東夏
x10 Muqali | 木華黎
x11 https://zh.wikipedia.org/wiki/%E6%B1%AA%E4%B8%96%E9%A1%AF | Chinese Wikipedia: 汪世顯 | 汪世顯（中文維基百科）
x12 https://zh.wikisource.org/wiki/%E5%85%83%E5%8F%B2/%E5%8D%B7002 | History of Yuan, ch. 2 (Chinese text) | 《元史》卷2 太宗本紀
x13 Sakya Pandita | 薩迦班智達
x14 Bayan of the Baarin | 伯顏
x15 Siege of Diaoyucheng | 釣魚城之戰
x16 https://zh.wikisource.org/wiki/%E5%85%83%E5%8F%B2/%E5%8D%B7010 | History of Yuan, ch. 10 (Chinese text) | 《元史》卷10 世祖本紀`);
E('chenqiao','found',{y:960,m:2},'chenqiao','song','taizu','cq tz',['The Chenqiao mutiny','陳橋兵變'],['Officers of the Later Zhou army wrap a yellow robe round their commander Zhao Kuangyin and proclaim him emperor. He marches back into Kaifeng almost without bloodshed and founds Song.','後周軍官把黃袍披在統帥趙匡胤身上，擁立他為皇帝。他幾乎兵不血刃回到開封，建立宋朝。'],
{r:[R('song','taizu','chenqiao kaifengc')],works:[W(SS,SSA,['The dynastic history carefully presents it as a surprise to him, with an omen: a wooden tablet had already been found saying that the inspector-general would become emperor.','官修正史把這件事寫得像他毫不知情，還附上預兆：先前就有人發現一塊木牌，說「點檢作天子」。'],'點檢作天子。','The inspector-general will be Son of Heaven.',ws('宋史/卷001'))],unc:['Most historians think Zhao knew of the plan in advance.','多數史家認為趙匡胤事先知情。']});
E('winecup','found',961,'kaifengc','song','taizu','tz',['Power dissolved over a cup of wine','杯酒釋兵權'],['Over drinks, Taizu persuades the generals who had raised him to retire rich. From now on civil officials command soldiers. Coups end, but the army pays for it later.','酒席之間，宋太祖勸擁立他的將領交出兵權、安享富貴。從此以文制武，兵變絕跡，軍隊戰力卻也付出代價。'],
{works:[W(XZ,XZA,['The histories give his sales talk in full: life is short, so buy land and enjoy yourselves.','史書完整記下他的說詞：人生苦短，不如多買田宅、及時享樂。'],'人生如白駒過隙','Life is like a white colt glimpsed galloping past a crack in the wall.',ws('續資治通鑑/卷002'))],unc:['The banquet is not in the earliest records, and some scholars think it was embroidered.','這場酒宴不見於最早的紀錄，有學者懷疑經過後人渲染。']});
E('shu965','found',[963,965],'chengdu','song shu','taizu','sd tz',['Song takes the middle Yangtze and Shu','平荊湖、滅後蜀'],['Taizu decides to take the rich south first and leave Liao for later. Jingnan and Hunan fall in 963. Later Shu surrenders in 965 after only sixty-six days of war.','宋太祖決定先取富庶的南方，再對付遼國。963 年取荊南、湖南，965 年後蜀開戰僅六十六天便投降。'],
{r:[R('song',['Murong Yanzhao','慕容延釗'],'kaifengc xiangyangc jiangling 28.2,112.97'),R('song',['Wang Quanbin','王全斌'],'kaifengc guanzhong hanzhong chengdu')],set:'song:jinghu,hunan,hanzhong,chuanxi,chuandong',works:[W(['On the Fall of the Kingdom','〈述國亡詩〉'],['Attributed to Lady Huarui, 965','傳為花蕊夫人作，965 年'],['Asked by the Song emperor why Shu fell, the Shu ruler\'s consort is said to have answered with this poem.','宋太祖問後蜀為何亡國，蜀主的妃子據說以這首詩回答。'],'十四萬人齊解甲，更無一個是男兒。','A hundred and forty thousand men laid down their armour together, and not one of them was a man.','https://zh.wikisource.org/wiki/後山詩話')]});
E('nanhan971','found',971,'guangzhou','song nanhan','taizu','sd',['Song conquers Southern Han','滅南漢'],['Pan Mei crosses the mountains. Southern Han\'s famous war elephants are shot down by massed crossbows, and Guangzhou surrenders.','潘美越過五嶺南下，南漢著名的戰象被密集弩箭擊退，廣州投降。'],{r:[R('song',['Pan Mei','潘美'],'hunan 24.8,113.6 guangzhou')],set:'song:guangdong,guangxi'});
E('ntang975','found',[974,975],'jinling','song ntang','taizu liyu','st lyu',['The fall of Southern Tang','滅南唐'],['Song troops cross the Yangtze on a floating bridge and besiege Jinling for about a year. Li Yu, better at songs than war, surrenders and dies a captive in Kaifeng.','宋軍以浮橋渡過長江，圍攻金陵約一年。擅長填詞卻不善治國的李煜出降，後來死於開封軟禁之中。'],
{r:[R('song',['Cao Bin','曹彬'],'jiangling 30.0,115.2 caishi jinling')],set:'song:jiangnan,jiangxi',works:[W(['The Beauty Yu','〈虞美人〉'],['Li Yu, c. 978','李煜，約 978 年'],['The captive king\'s lament for his lost country is one of the best-loved poems in Chinese. Tradition says it cost him his life.','亡國之君的哀歌，成了中文裡最動人的詞之一。相傳他就是因為這首詞被毒死。'],'問君能有幾多愁？恰似一江春水向東流。','How much sorrow can one man bear? As much as a river of spring water flowing east.',ws('虞美人 春花秋月何時了')),W(XZ,XZA,['When the Southern Tang envoy asked what wrong his king had done, Taizu gave the famous blunt reply.','南唐使者問國主何罪，宋太祖說出這句名言。'],'卧榻之側，豈容他人鼾睡乎！','Beside my own bed, how can I let another man lie snoring?',ws('續資治通鑑/卷008'))]});
E('beihan979','found',[978,979],'taiyuan','song nhan wuyue liao','taizong','sd gl',['Taiyuan falls; the south submits','納吳越、滅北漢'],['Wuyue and Quanzhou hand over their lands in 978. Emperor Taizong then beats off a Liao relief army and takes Taiyuan, ending the age of the Ten Kingdoms.','978 年吳越與泉州獻地歸宋。宋太宗接著擊退遼國援軍，攻下太原，五代十國就此結束。'],{r:[R('song','taizong','kaifengc 36.2,113.1 taiyuan')],set:'song:hedong,liangzhe,fujian'});
E('gaoliang979','found',{y:979,m:7},'gaoliang','liao song','taizong','gl',['Disaster at the Gaoliang River','高梁河之戰'],['Taizong marches his tired army straight on to win back Yanjing. Yelü Xiuge\'s cavalry breaks it at night. The wounded emperor escapes, by tradition in a donkey cart.','宋太宗率疲憊之師直接北攻燕京，想收復失地，遭耶律休哥的騎兵夜襲擊潰。皇帝負傷逃走，相傳是坐著驢車逃的。'],{r:[R('song','taizong','taiyuan 38.3,114.8 gaoliang'),R('liao',['Yelü Xiuge','耶律休哥'],'linhuangc 40.6,117.2 gaoliang')]});
E('yongxi986','found',986,'chenjiagu','liao song','taizong yangye xiaochuo','sd yj',['The last northern offensive; Yang Ye dies','雍熙北伐與楊業之死'],['Three Song columns attack Liao and are beaten one by one. Yang Ye, ordered into a hopeless rearguard battle, is captured at Chenjiagu and starves himself to death. Song never seriously tries for the northern prefectures again until 1120.','宋軍三路伐遼，被各個擊破。楊業受命打一場毫無勝算的掩護戰，在陳家谷被俘，絕食而死。此後直到 1120 年，宋朝不再認真圖謀燕雲。'],
{r:[R('song',['Cao Bin','曹彬'],'kaifengc hebei 39.5,116.0'),R('song','yangye','taiyuan yanmen yunzhou chenjiagu'),R('liao','xiaochuo','yanyun 39.3,115.6')],works:[W(['Romance of the Yang Family Generals','《楊家將》'],['Ming dynasty novel, 16th century','明代小說，十六世紀'],['The novel turns one general into five generations of heroes. Seven sons are sent to war and few return, and the widows take up arms. Most of it, including She Saihua and Mu Guiying as told there, is legend.','小說把一位將軍擴寫成滿門忠烈：七子出征、幾無生還，寡婦也披甲上陣。佘太君、穆桂英等故事多屬傳說。'],null,null,ws('楊家將'))]});
E('chanyuan1004','peace',{y:1004,y2:1005},'chanyuan','song liao','kouzhun xiaochuo','ctr',['The Treaty of Chanyuan','澶淵之盟'],['Liao drives deep to the Yellow River. Kou Zhun gets the frightened emperor to go to the front, and a Liao general is killed by a crossbow. Both sides make peace: Song pays 100,000 taels of silver and 200,000 bolts of silk a year. It holds for over a century.','遼軍深入黃河岸邊。寇準力勸膽怯的宋真宗親臨前線，遼國大將又被弩箭射死。雙方議和，宋每年送銀十萬兩、絹二十萬匹，換來一百多年和平。'],
{r:[R('liao','xiaochuo','yanjing 38.0,115.6 chanyuan'),R('song','kouzhun','kaifengc chanyuan')],works:[W(SS,SSA,['The emperor stops on the safe side of the river. Kou Zhun insists that he cross.','皇帝停在黃河南岸不敢前進，寇準堅持要他過河。'],'陛下不過河，則人心益危。','If Your Majesty does not cross the river, the people\'s hearts will be in greater danger.',ws('宋史/卷281'))]});
E('yuanhao1038','peace',1038,'xingqingc','xia song','yuanhao','xia',['Li Yuanhao proclaims Western Xia','李元昊稱帝'],['The Tangut ruler, who already holds the Hexi Corridor, calls himself emperor. He orders a new script and makes his men wear Tangut dress. Song refuses to accept a third emperor.','已經控制河西走廊的党項首領李元昊稱帝，創制西夏文字，要求部眾改穿党項服飾。宋朝不願承認天下有第三個皇帝。'],{r:[R('xia','yuanhao','xingqingc guzang'.replace('guzang','hexi'))]});
E('haoshui1041','peace',[1040,1042],'haoshui','xia song','yuanhao fanzhongyan','xia',['Xia beats Song three times','三川口、好水川、定川砦'],['Yuanhao wins at Sanchuankou in 1040, Haoshuichuan in 1041 and Dingchuan in 1042 by luring Song columns into traps. Fan Zhongyan answers with forts and patience. Peace comes in 1044, again bought with silver and silk.','元昊以誘敵深入，1040 年勝於三川口、1041 年好水川、1042 年定川砦。范仲淹改以築堡固守應對。1044 年議和，宋朝同樣付出銀絹。'],
{r:[R('xia','yuanhao','xingqingc 37.2,108.6 yanzhou'),R('xia','yuanhao','xingqingc 36.4,106.2 haoshui')],works:[W(['Fisherman\'s Pride','〈漁家傲・秋思〉'],['Fan Zhongyan, c. 1041','范仲淹，約 1041 年'],['Written by the commander himself on the frontier.','前線主帥自己寫下的邊塞心情。'],'濁酒一杯家萬里，燕然未勒歸無計。','A cup of cloudy wine, home ten thousand li away; no victory yet carved on Mount Yanran, no way to go back.',ws('漁家傲 塞下秋來風景異'))]});
E('reform1069','peace',[1069,1076],'kaifengc','song','wanganshi shenzong sushi','wa',['Wang Anshi\'s New Policies','王安石變法'],['With the treasury strained, Emperor Shenzong lets Wang Anshi introduce state loans to farmers, a tax in place of labour service, and village militias. Income rises, but officials carry out the rules harshly. The court splits into two camps for half a century.','國庫吃緊，宋神宗支持王安石推行青苗法、免役法、保甲法等。財政收入增加，但地方官執行苛刻，朝廷從此分成新舊兩黨，爭鬥半世紀。'],
{works:[W(XZ,XZA,['His enemies summed up his attitude in three "not worth fearing" phrases, which stuck to him ever since.','反對者把他的態度總結成「三不足」，從此與他的名字連在一起。'],'天變不足畏，祖宗不足法，人言不足恤。','Omens in heaven are not to be feared, ancestral ways not to be followed, people\'s talk not to be heeded.',ws('續資治通鑑/卷079'))],unc:['It is debated whether Wang himself ever said these words.','王安石本人是否真的說過這三句話，仍有爭議。']});
E('yongle1082','peace',[1081,1082],'yongle','xia song','shenzong sushi','xia ss',['Song\'s five-army attack on Xia fails','五路伐夏與永樂城之敗'],['Five Song armies invade in 1081. They reach Lingzhou but starve and freeze. The next year Xia storms the new fort of Yongle. Shenzong weeps in open court.','1081 年宋軍五路伐夏，一度打到靈州城下，卻因缺糧受凍而潰敗。次年新築的永樂城又被攻陷，宋神宗在朝堂上痛哭。'],
{r:[R('song',['Song columns','宋軍諸路'],'yanzhou 37.8,108.8 38.1,106.4'),R('song',['Western column','西路宋軍'],'qinlong 36.6,105.2 38.0,106.2'),R('xia',['Xia army','西夏軍'],'xingqingc yongle')],works:[W(['Remembering the Past at Red Cliff','〈念奴嬌・赤壁懷古〉'],['Su Shi, 1082','蘇軾，1082 年'],['In the same year Su Shi, exiled to Huangzhou for mocking the New Policies, wrote about an old victory. His Red Cliff is not the real battlefield, and he hints that he knows it.','同一年，因詩文諷刺新法被貶到黃州的蘇軾，寫下對古戰場的懷想。他遊的赤壁並不是真正的戰場，詞裡也用「人道是」留下伏筆。'],'大江東去，浪淘盡、千古風流人物。','The great river flows east; its waves have washed away the gallant men of a thousand ages.',ws('念奴嬌 赤壁懷古'))]});
E('huizong1101','peace',{y:1100,y2:1119},'kaifengc','song','huizong','hz qm x1',['Emperor Huizong\'s Kaifeng','宋徽宗與汴京繁華'],['The capital has perhaps a million people, night markets and paper money. Huizong is a brilliant painter and calligrapher who leaves government to favourites such as Cai Jing. In 1103–1104 his armies conquer the Tibetan lands around Qingtang (Xining).','汴京人口可能上百萬，夜市通宵達旦，紙鈔流通。宋徽宗是傑出的書畫家，卻把國政交給蔡京等寵臣。1103 至 1104 年，宋軍攻取青唐（今西寧）一帶的吐蕃土地。'],
{set:'song:hehuang',works:[W(['Dreams of Splendour of the Eastern Capital','《東京夢華錄》'],['Meng Yuanlao, 1147','孟元老，1147 年'],['A refugee in the south writes down every shop, snack and festival of the lost city from memory.','流落南方的孟元老憑記憶寫下汴京的店鋪、小吃與節慶。'],'輦轂之下，太平日久，人物繁阜。','Beneath the imperial carriage peace had lasted long, and people and goods were abundant.',ws('東京夢華錄')),W(['Along the River During the Qingming Festival','〈清明上河圖〉'],['Zhang Zeduan, early 12th century','張擇端，十二世紀初'],['The painted scroll shows the same crowded river city. Some scholars doubt that it is Kaifeng at all.','這幅長卷畫出同樣繁華的河岸都市；也有學者質疑畫的未必是開封。'],null,null,'https://en.wikipedia.org/wiki/Along_the_River_During_the_Qingming_Festival')],unc:['Hehuang was conquered in steps between 1072 and 1108.','河湟地區是在 1072–1108 年間分階段取得的。']});
E('aguda1115','fall',[1114,1115],'chuhedian','jin liao','aguda','ag',['Aguda founds the Jin dynasty','阿骨打建金'],['The Jurchens pay Liao in falcons and pearls and are abused by its envoys. Aguda rebels in 1114 with 2,500 men, wins at Chuhedian and declares the Jin dynasty in 1115.','女真人每年要向遼進貢海東青與珍珠，又受遼使欺凌。阿骨打 1114 年以二千五百人起兵，在出河店獲勝，1115 年建立金朝。'],
{r:[R('jin','aguda','huining chuhedian')],set:'jin:jurchen',works:[W(['History of Jin','《金史》'],SSA,['The History of Jin repeats a Liao saying that came true at this battle.','《金史》引用一句遼人的老話，這一戰果然應驗。'],'女直兵若滿萬則不可敵。','If ever the Jurchen soldiers number ten thousand, no one can withstand them.',ws('金史/卷02'))]});
E('sea1120','fall',1120,'linhuangc','song jin liao','aguda huizong','sea x2',['The alliance across the sea','海上之盟'],['Song envoys sail to Aguda and agree to crush Liao together. Jin takes the Liao Upper Capital the same year. Song expects to get back Yanjing. Jin had already taken Liaodong in 1116.','宋朝使者渡海與阿骨打結盟，約定夾攻遼國。金軍同年攻下遼上京，宋朝則期待收回燕京。遼東則早在 1116 年就已落入金國手中。'],{r:[R('jin','aguda','huining 44.9,123.4 linhuangc'),R('song',['Song envoys','宋朝使者'],'37.8,120.75 38.8,121.2 liaodong')],set:'jin:liaodong,linhuang'});
E('fangla1120','fall',[1120,1121],'qingxi','fangla song','fangla songjiang','fl sj wm',['Fang La and Song Jiang','方臘起事與宋江'],['Extortion for the emperor\'s rock garden drives Zhejiang to revolt. Fang La takes Hangzhou before the army meant for Liao is sent against him. Further north, the small outlaw band of Song Jiang surrenders in 1121.','為皇帝的園林搜刮奇石「花石綱」，逼得浙江百姓造反。方臘攻下杭州，朝廷只好調原本要伐遼的大軍平亂。北邊宋江率領的小股盜匪則在 1121 年投降。'],
{r:[R('fangla','fangla','qingxi hangzhou'),R('song',['Tong Guan','童貫'],'kaifengc yangzhou hangzhou qingxi')],works:[W(['Water Margin','《水滸傳》'],['Attributed to Shi Nai\'an, 14th century','傳為施耐庵，十四世紀'],['History gives Song Jiang thirty-six men and a few lines. The novel gives him 108 heroes at Liangshan Marsh, who accept an amnesty and are destroyed fighting Fang La.','正史裡的宋江只有三十六人、寥寥數語。小說卻寫成梁山泊一百零八條好漢，受招安後在征方臘時死傷殆盡。'],'替天行道','Carry out the Way on Heaven\'s behalf',ws('水滸傳'))],unc:['Whether the real Song Jiang ever fought Fang La is disputed. Sources do not clearly place him at Liangshan.','歷史上的宋江是否參與征方臘仍有爭議，史料也沒有明確說他在梁山。']});
E('liao1125','fall',[1122,1125],'yanjing','jin liao song','aguda','sea jsw',['Liao falls','遼國滅亡'],['Song attacks Yanjing twice and fails both times. Jin takes it, then sells the emptied city to Song. The last Liao emperor is caught in 1125. Jin has now seen how weak the Song army is.','宋軍兩攻燕京都失敗，最後由金軍攻下，再把搬空的城高價交給宋。1125 年遼天祚帝被俘。金人這才看清宋軍有多弱。'],{r:[R('song',['Tong Guan','童貫'],'hebei 39.3,116.1 yanjing'),R('jin','aguda','linhuang 40.6,115.4 yanjing'),R('jin',['Pursuit of the Liao emperor','追擊天祚帝'],'yunzhou 40.8,110.5')],set:'song:yanyun jin:yunzhou'});
E('siege1126','fall',{y:1125,y2:1126},'kaifengc','jin song','huizong ligang','jk jsw x3',['Jin invades; the first siege of Kaifeng','金軍南下，開封第一次被圍'],['Two Jin armies march south. Huizong abdicates in panic. Li Gang holds the walls, but the court buys peace with a huge ransom and three northern towns, then breaks its word. The governor of Yanjing, Guo Yaoshi, had gone over to Jin with his army.','金軍兩路南下，宋徽宗倉皇退位。李綱守住城牆，朝廷卻以巨額賠款與割讓三鎮求和，事後又反悔。鎮守燕京的郭藥師率軍降金，燕京隨即失守。'],{grp:'jingkang',r:[R('jin',['Wolibu (eastern army)','斡離不（東路軍）'],'yanjing hebei kaifengc'),R('jin',['Nianhan (western army)','粘罕（西路軍）'],'yunzhou taiyuan')],set:'jin:yanyun'});
E('jingkang1127','fall',1127,'kaifengc','jin song','huizong','jk hz',['The Jingkang disaster','靖康之變'],['Kaifeng falls in January 1127. The victors strip the city and march two emperors, the imperial family and thousands of others north into captivity. Northern Song is over.','1127 年 1 月開封陷落。金軍洗劫全城，把徽、欽二帝、宗室與數千人押往北方為俘。北宋滅亡。'],
{grp:'jingkang',r:[R('jin',['The captives go north','二帝北狩'],'kaifengc yanjing 41.6,120.4 huining')],set:'jin:hedong,hebei',works:[W(['The River All Red','〈滿江紅〉'],['Attributed to Yue Fei','傳為岳飛作'],['For centuries this has been the anthem of wounded patriotism.','幾百年來，這首詞一直是悲憤愛國的代表作。'],'靖康恥，猶未雪；臣子恨，何時滅？','The shame of Jingkang is not yet washed away; when will the subject\'s hatred end?',ws('滿江紅 怒髮衝冠')),W(['The Legend of the Condor Heroes','《射鵰英雄傳》'],['Jin Yong, 1957–1959','金庸，1957–1959 年'],['The heroes Guo Jing and Yang Kang are given names taken from "Jingkang", so that they will not forget this shame.','主角郭靖與楊康的名字就取自「靖康」二字，要他們不忘國恥。'],null,null,'https://en.wikipedia.org/wiki/The_Legend_of_the_Condor_Heroes')],unc:['The River All Red first appears in Ming sources, so many scholars doubt that Yue Fei wrote it.','〈滿江紅〉到明代才見於記載，不少學者懷疑並非岳飛所作。']});
E('gaozong1127','south',{y:1127,m:6},'yingtian','song jin','gaozong ligang','jsw',['Southern Song begins','高宗即位，宋室南渡'],['Huizong\'s ninth son, Zhao Gou, was outside the city and escapes capture. He is enthroned at Yingtian and soon flees south to Yangzhou, then across the Yangtze.','徽宗第九子趙構當時不在城內，逃過一劫。他在應天府即位，不久逃往揚州，再渡江南下。'],{r:[R('song','gaozong','yingtian yangzhou hangzhou')]});
E('wuzhu1129','south',{y:1129,y2:1130},'mingzhou','jin song','wuzhu gaozong','jsw x4',['Wuzhu chases the emperor to the sea','兀朮渡江，搜山檢海'],['Wuzhu crosses the Yangtze, burns Hangzhou and Mingzhou, and hunts the emperor. Gaozong lives aboard ships off the coast for months. Behind him, Jin troops occupy Shandong, Kaifeng and Luoyang.','兀朮渡過長江，焚掠杭州、明州，一路追捕皇帝。宋高宗在海上漂泊了幾個月。在他後方，金軍陸續占領山東、開封與洛陽。'],
{grp:'wuzhu',r:[R('jin','wuzhu','yingtian 32.0,118.2 jinling hangzhou mingzhou'),R('song','gaozong','hangzhou mingzhou 28.0,121.3')],set:'jin:kaifeng,luoyang,shandong,huaibei',works:[W(['Summer Quatrain','〈夏日絕句〉'],['Li Qingzhao, c. 1129','李清照，約 1129 年'],['The greatest woman poet of China, a refugee herself, praises Xiang Yu for refusing to flee across the river. Readers understood whom she was shaming.','同樣在逃難的李清照稱讚項羽寧死也不肯渡江東逃，矛頭指向誰，讀者心知肚明。'],'生當為人傑，死亦作鬼雄。至今思項羽，不肯過江東。','Alive, be a hero among men. Dead, be a hero among ghosts. To this day we think of Xiang Yu, who would not cross back to the east of the river.',ws('夏日絕句'))]});
E('huangtian1130','south',1130,'huangtian','song jin','hanshizhong lianghongyu wuzhu','ht jsw',['Trapped at Huangtiandang','黃天蕩之戰'],['Han Shizhong blocks Wuzhu\'s way home with big ships and traps him for more than forty days. On a windless day the Jin escape with fire arrows. They do not cross the Yangtze again for a generation.','韓世忠以大船截斷兀朮歸路，把他困了四十多天。最後金軍趁無風之日以火箭突圍，此後三十年沒有再渡長江。'],
{grp:'wuzhu',r:[R('jin','wuzhu','hangzhou 32.2,119.45 huangtian jinling'),R('song','hanshizhong','31.4,121.4 32.2,119.45 huangtian')],works:[W(SS,SSA,['The History of Song gives Lady Liang one sentence: she beat the war drums herself, and the Jin could not cross. Plays and stories later made her Liang Hongyu.','《宋史》只用一句話寫梁夫人親自擊鼓助戰、金兵無法渡江。後來的戲曲小說才把她塑造成「梁紅玉」。'],'梁夫人親執桴鼓，金兵終不得渡。','Lady Liang took up the drumsticks herself, and the Jin soldiers in the end could not cross.',ws('宋史/卷364'))]});
E('heshang1131','south',{y:1130,y2:1131},'heshang','jin song qi','wujie wuzhu','jsw x5',['Fuping lost, Sichuan saved','富平之敗與和尚原之捷'],['A great Song army is beaten at Fuping and Shaanxi is lost. Wu Jie holds the mountain edge at Heshangyuan and breaks Wuzhu\'s attack. Jin sets up the puppet state of Qi under Liu Yu in the Yellow River plain. Qi troops take Xiangyang in 1133.','宋軍主力在富平大敗，丟掉陝西。吳玠死守和尚原，重創兀朮，保住四川。金國在黃河流域扶植劉豫建立偽齊。1133 年，偽齊又攻下襄陽。'],{r:[R('jin','wuzhu','luoyang fuping heshang'),R('song','wujie','fuping heshang')],set:'jin:guanzhong,shaanbei,qinlong,hehuang qi:kaifeng,shandong,luoyang,huaibei,jingxi',unc:['Hehuang soon passed to Xia (1136).','河湟地區不久轉歸西夏（1136 年）。']});
E('yue1134','south',1134,'xiangyangc','song qi jin','yuefei','yf x6 x7',['Yue Fei retakes Xiangyang','岳飛收復襄陽六郡'],['Aged thirty-one, Yue Fei takes six prefectures in about three months. It is the first large area Southern Song wins back. In the west Wu Jie wins at Xianren Pass and retakes the Qinzhou area. Farther out, Western Xia gains the Qingtang region from Jin in the next few years.','三十一歲的岳飛約三個月收復六郡，這是南宋第一次大片收復失地。西線的吳玠在仙人關獲勝，收復秦州一帶；更西邊的青唐地區，幾年內由金國轉入西夏手中。'],{grp:'yuefei',r:[R('song','yuefei','ezhou xiangyangc 32.9,112.5')],set:'song:jingxi,qinlong xia:hehuang',works:[W(SS,SSA,['The History of Song quotes what his enemies said of his disciplined troops.','《宋史》引用金人對岳家軍的評語。'],'撼山易，撼岳家軍難。','To shake a mountain is easy; to shake Yue Fei\'s army is hard.',ws('宋史/卷365'))]});
E('yancheng1140','south',1140,'yancheng','song jin','yuefei wuzhu','yc yf x8',['Yancheng: the high tide','郾城大捷'],['Jin breaks a truce and attacks. Liu Qi wins at Shunchang and Yue Fei beats Wuzhu\'s armoured horse at Yancheng. He is near Kaifeng when the court orders every army home. Jin had abolished Liu Yu\'s puppet state in 1137 and taken its land back.','金國撕毀和約南侵。劉錡先勝於順昌，岳飛再於郾城擊敗兀朮的重甲騎兵。他已逼近開封，朝廷卻下令全線撤軍。劉豫的偽齊已在 1137 年被金國廢除，土地由金國收回。'],
{grp:'yuefei',r:[R('song','yuefei','xiangyangc yancheng zhuxian'),R('jin','wuzhu','kaifengc yancheng'),R('song',['Liu Qi','劉錡'],'huainan shunchang')],set:'jin:kaifeng,shandong,luoyang,huaibei',works:[W(SS,SSA,['He promises his officers a drink in the Jurchen homeland, and then the recall comes: twelve gold tablets in one day.','他與部將相約直搗敵人老家再痛飲，接著撤軍令就到了：一天之內十二道金字牌。'],'直抵黃龍府，與諸君痛飲爾！','We will go straight to Huanglong, and there I will drink my fill with you all!',ws('宋史/卷365'))],unc:['The advance to Zhuxian Town and the twelve tablets come from sources close to Yue Fei\'s family and are debated.','進軍朱仙鎮與十二道金牌之說，出自岳家後人一系的史料，學界仍有爭論。']});
E('yuedeath1142','south',{y:1141,y2:1142},'hangzhou','song jin','yuefei qinhui gaozong hanshizhong','sx yf qh',['Peace of Shaoxing; Yue Fei is killed','紹興和議與岳飛之死'],['Song accepts the Huai River as the border, calls itself a vassal and pays 250,000 taels and 250,000 bolts a year. Yue Fei, jailed on a charge of treason, is put to death in January 1142.','宋以淮河為界，向金稱臣，每年納銀二十五萬兩、絹二十五萬匹。岳飛被誣謀反下獄，1142 年 1 月遇害。'],
{grp:'yuefei',works:[W(SS,SSA,['Han Shizhong demands proof. Qin Hui says the matter "perhaps exists", and gets this answer. The phrase now means a trumped-up charge.','韓世忠追問證據，秦檜答「其事體莫須有」，韓世忠憤而反問。「莫須有」從此成為羅織罪名的代名詞。'],'「莫須有」三字，何以服天下？','"Perhaps there is": how can those words satisfy the world?',ws('宋史/卷365')),W(['The Complete Story of Yue Fei','《說岳全傳》'],['Qian Cai, 18th century','錢彩，十八世紀'],['The novel adds the tattoo by his mother\'s hand and makes Yue Fei a reborn celestial bird. The History of Song does mention four characters on his back, "utmost loyalty to repay the state", but not who cut them.','小說寫岳母刺字，又說岳飛是大鵬鳥轉世。《宋史》確實記載他背上有「盡忠報國」四字，但沒有說是誰刺的。'],'要在你背上刺下「精忠報國」四字','I will prick these four characters into your back: "utmost loyalty, serve the country".',ws('說岳全傳/第二十二回'))]});
E('caishi1161','south',{y:1161,m:11},'caishi','song jin','yuyunwen hailing','cs',['Battle of Caishi','采石之戰'],['The Jin emperor Wanyan Liang marches south with a vast army. At Caishi the civil official Yu Yunwen rallies leaderless troops and stops the crossing with paddle-wheel ships and bombs. Wanyan Liang is murdered by his own officers.','金帝完顏亮率大軍南侵。文臣虞允文在采石收攏群龍無首的宋軍，以車船與霹靂砲擋住渡江。完顏亮隨後被部將所殺。'],
{r:[R('jin','hailing','kaifengc 32.6,116.8 31.8,117.9 caishi'),R('song','yuyunwen','jinling caishi')],works:[W(XZ,XZA,['It says he had a painter put Lin\'an\'s scenery on a screen with himself on horseback at the top of Mount Wu, and wrote a poem on it that ended with this line.','書中說他命畫工把臨安山水畫成屏風，畫上自己策馬立於吳山之巔，並題詩一首。'],'立馬吳山第一峰','I rein in my horse on the highest peak of Mount Wu',ws('續資治通鑑/卷133'))]});
E('longxing1163','south',[1163,1164],'fuli','song jin','','jsw',['A failed offensive and a softer peace','隆興北伐與隆興和議'],['The new emperor Xiaozong clears Yue Fei\'s name and attacks, but his two generals quarrel and the army collapses at Fuli. The peace of 1164 drops the word "vassal". Forty quiet years follow.','新即位的宋孝宗為岳飛平反並出兵北伐，兩名主將不和，宋軍在符離潰敗。1164 年和約不再稱臣，換來四十年太平。'],
{r:[R('song',['Li Xianzhong, Shao Hongyuan','李顯忠、邵宏淵'],'huainan fuli')],works:[W(['Written at an Inn in Lin\'an','〈題臨安邸〉'],['Lin Sheng, 12th century','林升，十二世紀'],['A poem said to have been scribbled on an inn wall mocks a capital that has forgotten it is a refuge.','據說題在旅店牆上的一首詩，諷刺偏安的朝廷已經忘了自己在逃難。'],'暖風薰得遊人醉，直把杭州作汴州。','The warm breeze makes the revellers drunk; they simply take Hangzhou for Kaifeng.',ws('題臨安邸'))]});
E('kaixi1206','south',{y:1206,y2:1210},'huainan','song jin','luyou','jsw',['The Kaixi war; Lu You\'s last poem','開禧北伐與陸游示兒'],['The minister Han Tuozhou attacks Jin and is beaten. Song buys peace in 1208 by sending his head in a box. Lu You dies soon after, still hoping.','權臣韓侂胄出兵伐金失敗，1208 年宋朝把他的首級裝箱送去求和。不久陸游帶著遺憾去世。'],
{r:[R('song',['Song armies','宋軍'],'huainan 33.6,117.0'),R('jin',['Jin counterattack','金軍反攻'],'kaifeng 32.6,117.4')],works:[W(['To My Sons','〈示兒〉'],['Lu You, 1210','陸游，1210 年'],['His deathbed poem. Song did march north 24 years later, but only to see the Mongols take the land.','這是他的絕筆詩。二十四年後宋軍確實北上，卻只看到中原落入蒙古人手中。'],'王師北定中原日，家祭無忘告乃翁。','On the day the king\'s army wins back the heartland, at the family rites do not forget to tell your father.',ws('示兒'))]});
E('yehuling1211','mongol',{y:1211,y2:1215},'yehuling','mongol jin','genghis','mj x9',['Genghis Khan breaks Jin','成吉思汗攻金，中都陷落'],['The Mongols shatter the main Jin army at Yehuling in 1211. Jin moves its capital to Kaifeng in 1214, and Zhongdu (Beijing) is stormed and burned in 1215. In the north-east, Jin also loses its Manchurian homeland to rebels and Mongols over these years.','1211 年蒙古軍在野狐嶺擊潰金軍主力。1214 年金國遷都開封，次年中都（北京）陷落並遭焚毀。東北方面，金國的故土也在這幾年間因叛亂與蒙古軍進攻而喪失。'],{r:[R('mongol','genghis','47.8,109.5 43.5,113.5 yehuling yanjing')],set:'mongol:mongolia,yanyun,yunzhou,linhuang,jurchen,liaodong'});
E('xia1227','mongol',[1226,1227],'xingqingc','mongol xia','genghis','mx x10',['Western Xia is wiped out','西夏滅亡'],['Genghis Khan returns to punish Xia for refusing him troops. He dies during the campaign in August 1227. The Xia capital surrenders and its people are massacred. Meanwhile the general Muqali and his successors have taken most of the Jin land north of the Yellow River.','成吉思汗為懲罰西夏拒絕出兵而再度來攻，1227 年 8 月死於軍中。西夏都城投降後慘遭屠戮。這幾年間，木華黎等人也攻占了金國在黃河以北的大部分土地。'],{r:[R('mongol','genghis','mongolia 41.5,101.1 hexi xingqingc')],set:'mongol:xingqing,hexi,hehuang,hebei,hedong,shandong',unc:['Hebei, Hedong and Shandong were lost by Jin piecemeal between 1213 and 1230.','河北、河東、山東是金國在 1213–1230 年間陸續失去的。']});
E('jin1234','mongol',[1232,1234],'caizhou','mongol song jin','ogedei menggong','mj x11 x12',['Jin falls; Song helps the Mongols','聯蒙滅金'],['The last Jin field army freezes and dies at Mount Sanfeng in 1232. Kaifeng falls after a siege with plague. Song joins the Mongols for the final attack on Caizhou in 1234. It then rushes to occupy the old capitals and is driven out. In the west the Qinzhou area submits to the Mongols in 1235–1236.','1232 年金軍最後主力在三峰山的大雪中覆滅，開封在瘟疫中陷落。1234 年宋蒙聯手攻破蔡州。宋軍隨後搶占舊都，立刻被蒙古軍逐出。西邊的秦州一帶則在 1235 至 1236 年歸附蒙古。'],
{r:[R('mongol',['Tolui','拖雷'],'guanzhong hanzhong 32.6,111.0 sanfeng'),R('mongol','ogedei','hedong luoyang kaifengc caizhou'),R('song','menggong','xiangyangc caizhou')],set:'mongol:guanzhong,shaanbei,luoyang,kaifeng,huaibei,qinlong',works:[W(['History of Jin','《金史》'],SSA,['The last emperor sums himself up before hanging himself: he had no great faults, yet he would be classed with the tyrants who lost their states.','金哀宗自縊前感嘆：自己沒有大過，卻要和亡國暴君並列。'],'我為金紫十年，太子十年，人主十年，自知無大過惡，死無恨矣。','Ten years a prince, ten years heir, ten years a ruler: I know I have done no great wrong, and can die without regret.',ws('金史/卷18'))]});
E('dali1253','mongol',[1253,1254],'dalic','mongol dali','kublai','dl ms x13',['Kublai takes Dali','忽必烈滅大理'],['Kublai crosses the eastern edge of Tibet, floats over the Jinsha River on skin rafts and takes Dali. Song is now open to attack from the southwest. Tibet had submitted through the lama Sakya Pandita in 1247. In Sichuan the Mongols had sacked Chengdu in 1236 and now hold much of the west.','忽必烈穿越青藏高原東緣，以革囊渡過金沙江，攻下大理，從西南方包抄南宋。吐蕃已於 1247 年由薩迦班智達出面歸附。四川方面，蒙古軍 1236 年曾攻破成都，此時已控制川西大部分地區。'],
{r:[R('mongol','kublai','qinlong 33.6,103.0 30.0,100.3 27.2,100.2 dalic')],set:'mongol:dali,tibetr,chuanxi,hanzhong',works:[W(['Demi-Gods and Semi-Devils','《天龍八部》'],['Jin Yong, 1963–1966','金庸，1963–1966 年'],['The novel makes Dali famous through Duan Yu, a prince loosely based on a real king who reigned in 1108–1147 and became a monk. It is set about 160 years before this conquest.','小說以段譽讓大理聲名大噪。他的原型是 1108–1147 年在位、後來出家的段正嚴；故事背景比這場滅國之戰早約一百六十年。'],null,null,'https://en.wikipedia.org/wiki/Demi-Gods_and_Semi-Devils')],unc:['Western Sichuan was raided from 1236 and lost for good only around 1258.','川西從 1236 年起屢遭攻掠，約到 1258 年才完全失守。']});
E('diaoyu1259','mongol',{y:1259,m:8},'diaoyu','song mongol','mongke kublai','dy ms',['Möngke dies before Diaoyu Fortress','釣魚城之戰，蒙哥身亡'],['The Great Khan leads the main army into Sichuan and stalls for months below a hilltop fort. He dies there in August 1259. His brothers fight for the throne, and Song gains some ten years.','蒙哥大汗親率主力攻入四川，在一座山城下受阻數月，1259 年 8 月死於軍中。兄弟爭位，南宋多撐了十幾年。'],
{r:[R('mongol','mongke','guanzhong hanzhong chengdu diaoyu'),R('mongol','kublai','kaifeng 31.2,114.6 ezhou')],works:[W(['The Return of the Condor Heroes','《神鵰俠侶》'],['Jin Yong, 1959–1961','金庸，1959–1961 年'],['Jin Yong moves the scene to Xiangyang, where Yang Guo kills the khan with a thrown stone.','金庸把這一幕搬到襄陽城下，由楊過飛石擊斃蒙哥。'],null,null,'https://en.wikipedia.org/wiki/The_Return_of_the_Condor_Heroes')],unc:['Sources disagree on whether he died of disease or of a wound.','蒙哥死於疾病還是傷重，各史料說法不一。']});
E('xiangyang1273','end',[1268,1273],'xiangyangc','mongol song','luwenhuan kublai','xy ms',['The siege of Xiangyang','襄陽圍城'],['The gate to the Yangtze holds for about five years. Then engineers from the Ilkhanate build counterweight trebuchets that smash the walls of Fancheng. Lü Wenhuan surrenders.','長江門戶襄陽堅守約五年。伊兒汗國派來的工匠造出配重投石機「回回砲」，轟破樊城。呂文煥投降。'],
{zoom:[0.35,0.5],units:[{f:'song',ll:[32.01,112.14],n:['Lü Wenhuan in Xiangyang','呂文煥守襄陽']},{f:'song',ll:[32.06,112.17],n:['Fancheng','樊城'],x:1},{f:'mongol',ll:[32.10,112.10],n:['Aju\'s siege lines','阿朮圍城軍']},{f:'mongol',ll:[31.95,112.20],n:['Yuan fleet on the Han','漢水上的元軍水師']}],r:[R('mongol',['Aju','阿朮'],'32.14,112.05 32.07,112.16')],set:'mongol:jingxi',works:[W(['The Travels of Marco Polo','《馬可波羅遊記》'],['Marco Polo and Rustichello, c. 1300','馬可波羅、魯斯蒂謙，約 1300 年'],['Marco Polo claims that his father, uncle and he built the trebuchets. He cannot have: the city fell before they reached China, and Chinese and Persian sources name Muslim engineers.','馬可波羅自稱他與父親、叔叔造了投石機。這不可能：襄陽陷落時他們還沒到中國，漢文與波斯文史料都記載是穆斯林工匠所造。'],null,null,'https://en.wikipedia.org/wiki/The_Travels_of_Marco_Polo')]});
E('linan1276','end',{y:1275,y2:1276},'hangzhou','mongol song','bayan wentianxiang','ms x14',['Lin\'an surrenders','臨安投降'],['Bayan\'s fleet comes down the Yangtze and scatters the last big Song army at Dingjiazhou. The grand empress dowager gives up the capital in early 1276 with a six-year-old emperor. Huainan, Jiangxi and Hunan fall in the same campaign.','伯顏率水陸大軍順江而下，在丁家洲擊潰宋軍主力。1276 年初，謝太皇太后帶著六歲的皇帝獻城投降。湖南、江西與淮南也在這場戰事中相繼失守。'],
{r:[R('mongol','bayan','xiangyangc ezhou dingjia jinling hangzhou')],set:'mongol:jinghu,jiangnan,liangzhe,huainan,hunan,jiangxi',works:[W(['Drunken Songs','〈醉歌〉'],['Wang Yuanliang, 1276','汪元量，1276 年'],['The palace musician was there, and he shocked readers by writing the empress dowager\'s personal name.','宮廷琴師汪元量親眼目睹，詩中直書太后名諱，震動當時的讀者。'],'侍臣已寫歸降表，臣妾僉名謝道清。','The courtiers have drafted the letter of surrender; "Your handmaid", she signs, "Xie Daoqing".',ws('醉歌 汪元量'))]});
E('wupo1278','end',{y:1278,y2:1279},'lingding','mongol song','wentianxiang','wt x15 x16',['Wen Tianxiang is captured','文天祥被俘'],['Wen Tianxiang raises troops across Jiangxi and Guangdong for two years. He is seized at Wupoling, fails to poison himself, and is taken by ship to watch the end at Yashan. Fujian and Guangxi are lost, and in early 1279 even Diaoyu Fortress in Sichuan surrenders.','文天祥在江西、廣東轉戰兩年，於五坡嶺被俘，服毒未死，又被押上船隨軍前往崖山。福建、廣西先後失陷，四川的釣魚城也在 1279 年初開城。'],
{grp:'loyal',r:[R('song','wentianxiang','fujian 26.0,115.4 23.6,116.4 wupo'),R('mongol',['Zhang Hongfan\'s fleet','張弘範艦隊'],'wupo lingding yashan')],set:'mongol:fujian,chuandong,guangxi',works:[W(['Crossing the Lingding Sea','〈過零丁洋〉'],['Wen Tianxiang, 1279','文天祥，1279 年'],['Told to write to the last defenders and urge surrender, he handed over this poem instead.','元將要他寫信勸降，他卻交出這首詩。'],'人生自古誰無死，留取丹心照汗青。','Since ancient times who has escaped death? Let me leave a loyal heart to shine in the pages of history.',ws('過零丁洋'))]});
E('yashan1279','end',{y:1279,m:3,d:19},'yashan','mongol song','luxiufu zhangshijie','ya',['The sea battle of Yashan','崖山海戰'],['Zhang Shijie chains some thousand ships into a floating fort. Cut off from fresh water, it breaks in one day. Lu Xiufu jumps into the sea with the seven-year-old emperor on his back. Song is gone.','張世傑把上千艘船連成水寨，被切斷淡水後，一天之內崩潰。陸秀夫背著七歲的小皇帝投海，宋朝滅亡。'],
{grp:'loyal',r:[R('mongol',['Zhang Hongfan','張弘範'],'lingding yashan'),R('mongol',['Li Heng','李恆'],'guangzhou yashan')],set:'mongol:guangdong',works:[W(XZ,XZA,['This chronicle says that seven days later more than a hundred thousand bodies floated on the sea. The number cannot be checked.','《續資治通鑑》說七天後海上浮屍十餘萬，數字已無從查證。'],'越七日，屍浮海上者十餘萬人。','Seven days later the bodies floating on the sea numbered more than a hundred thousand.',ws('續資治通鑑/卷184'))]});
E('wen1283','end',{y:1283,m:1,d:9},'yanjing','mongol song','wentianxiang kublai','wt',['Wen Tianxiang dies','文天祥就義'],['Kept over three years in a Beijing cell, he refuses even Kublai\'s own offer of high office and is executed.','文天祥在大都獄中關了三年多，連忽必烈親自許以高官也拒絕，最後從容就義。'],
{grp:'loyal',works:[W(['Song of the Righteous Spirit','〈正氣歌〉'],['Wen Tianxiang, 1281','文天祥，1281 年'],['Written in a flooded, stinking prison, it lists the men of history who would not bend.','他在潮濕惡臭的牢房裡，寫下歷史上那些不屈的人。'],'天地有正氣，雜然賦流形。','In heaven and earth there is a righteous spirit; mingled, it gives form to all things.',ws('正氣歌'))]});
const idx=['found','peace','fall','south','mongol','end'];A.events.sort((a,b)=>idx.indexOf(a.ph)-idx.indexOf(b.ph)||a.date.y-b.date.y);
A.intro=[['Each event is told as historians now understand it. Where a famous poem, history or novel describes the same moment, a separate box shows what it says.','每個事件先寫現在史學上的理解；若有著名的詩詞、史書或小說描寫過同一件事，另外列出它怎麼說。'],['Jin Yong\'s novels are included because many readers know this period through them. They are fiction.','金庸小說也列入，因為許多讀者是透過它認識這段歷史；它們是虛構作品。']];
A.caveats=[['Each region has one owner at a time. Front lines on the Huai and in Shaanxi moved many times within a year.','每區同時只標一個控制者；淮河與陝西前線一年內就可能多次進退。'],['Army sizes come from official histories and are often exaggerated.','兵力數字來自官修史書，往往誇大。'],['The coastline is modern. In 1279 Yashan was a sea channel; it is now largely land.','海岸線是今日的樣子。1279 年的崖山是海峽，如今多已淤積成陸地。'],['Quotations are in the original Chinese. The English versions are this atlas\'s own translations.','引文為原文，英文為本圖自行翻譯。']];
A.power={title:['Rich but cornered','富庶卻受困'],body:[['Song never held the sixteen northern prefectures, so it had no mountain wall between Kaifeng and the cavalry of the steppe. It made up for this with money, forts, crossbows and gunpowder.','宋朝始終沒有拿下燕雲十六州，開封與草原騎兵之間沒有山險可守，只能靠金錢、堡壘、強弩與火藥彌補。'],['Twice it joined a new power against an old enemy, first Jin against Liao and then the Mongols against Jin. Both times the ally came for Song next.','它兩度聯合新興勢力對付宿敵：先聯金滅遼，再聯蒙滅金。兩次的盟友，接下來都轉頭攻宋。']]};
