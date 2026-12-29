A.meta={id:'minguo',title:['Republican China Atlas','民國地圖'],short:['Republic','民國'],sub:['From the murder of Song Jiaoren to the retreat to Taiwan (1912–1949): warlords, two parties, a war of survival and a civil war','從宋教仁遇刺到政府遷臺（1912–1949）：軍閥混戰、國共分合、八年抗戰與內戰'],accent:'#b5452f'};
A.map={geo:'eastasia',bbox:[15,54.5,71,143],gridStep:10,focusSpan:[8,12],views:{all:{n:['Whole country','全國'],bbox:[15,54.5,71,143]},china:{n:['China proper','內地'],bbox:[20,42,99,124]},north:{n:['North and Manchuria','華北與東北'],bbox:[33,50,106,135]},south:{n:['The south','南方'],bbox:[20,33,100,123]}},
labels:[{ll:[36,123.5],n:['Yellow Sea','黃海'],k:'sea'},{ll:[28,124.5],n:['East China Sea','東海'],k:'sea'},{ll:[17.5,115.5],n:['South China Sea','南海'],k:'sea'},{ll:[43.4,106],n:['Gobi','戈壁']},{ll:[30.25,116.6],n:['Yangtze','長江'],k:'river'},{ll:[35.2,110.6],n:['Yellow River','黃河'],k:'river'}]};
A.traditions={hist:{n:['History','史實'],short:['History','史實'],c:'#2f6f8f',d:['Based mainly on English Wikipedia. Where Chinese, Taiwanese, Japanese or Western accounts disagree, the yellow box on the event gives each side.','以英文維基百科為主。中國大陸、臺灣、日本或西方說法不同時，事件裡的黃色框會並列各方說法。']}};
A.phases=[{id:'yuan',c:'#6b7a8a',n:['Yuan Shikai\'s republic','袁世凱的民國'],span:['1912–1917','1912–1917']},{id:'warlord',c:'#c98a2b',n:['Warlords and new ideas','軍閥與新思潮'],span:['1919–1926','1919–1926']},{id:'nanjing',c:'#2f5fa8',n:['Nanjing and the Red Army','南京政府與紅軍'],span:['1926–1936','1926–1936']},{id:'war',c:'#c0452f',n:['War with Japan','抗日戰爭'],span:['1937–1945','1937–1945']},{id:'civil',c:'#5b4f99',n:['Civil war','國共內戰'],span:['1945–1949','1945–1949']}];
A.groups={cliques:['Wars between the cliques','軍閥混戰'],north:['The Northern Expedition','國民革命軍北伐'],march:['The Long March','長征'],open37:['The war opens','全面抗戰開打'],three:['The three great campaigns','三大戰役']};
F(`beiyang #6b7a8a 北 | Beiyang Army (Yuan Shikai, then Duan Qirui) | 北洋軍（袁世凱、段祺瑞） | Beiyang | 北洋
zhili #4f8a8a 直 | Zhili clique (Cao Kun, Wu Peifu) | 直系（曹錕、吳佩孚） | Zhili | 直系
fengtian #8a6a3a 奉 | Fengtian clique (Zhang Zuolin and son) | 奉系（張作霖、張學良） | Fengtian | 奉系
feng #7a4f7a 馮 | Feng Yuxiang's army | 馮玉祥（國民軍、西北軍） | Feng Yuxiang | 馮玉祥
yan #7a8a3a 閻 | Yan Xishan (Shanxi) | 閻錫山（晉系） | Yan Xishan | 閻錫山
south #b58a5a 滇桂 | Southern armies (Yunnan, Guangxi and others) | 西南軍閥（滇系、桂系等） | Southern armies | 西南軍閥
local #a8a08f | Other local rulers | 其他地方實力派
kmt #2f5fa8 國 | Nationalist Party (Sun Yat-sen, then Chiang Kai-shek) | 國民黨（孫文、蔣中正） | Nationalists | 國民黨
ccp #c0302f 共 | Communist Party (Mao Zedong) | 共產黨（毛澤東） | Communists | 共產黨
japan #b0506a 日 | Japan | 日本
manchukuo #d0a03a 滿 | Manchukuo (Puyi, under Japan) | 滿洲國（溥儀，日本扶植） | Manchukuo | 滿洲國
wang #c98f9a 汪 | Wang Jingwei's Nanjing government (under Japan) | 汪精衛政權（日本扶植） | Wang regime | 汪政權
mongolia #c9a22b | Outer Mongolia | 外蒙古
tibet #9c6b8f | Tibet | 西藏
ussr #4a7a5a 蘇 | Russia, then the Soviet Union | 俄國、蘇聯 | Soviet Union | 蘇聯
britain #7f6f9f 英 | British Empire | 英國
france #6f8fc0 法 | French Indochina | 法屬印度支那 | France | 法國
usa #3f6f9f 美 | United States | 美國
students #5f9a5a | Students and workers | 學生與工人`);
REG(`khalkhar mongolia 5.0 47.0,104.6 47.2,102.8 47.8,109.6 46.4,97.6 44.6,104.0 47.6,114.6 49.6,99.6 48.0,92.0 | Outer Mongolia | 外蒙古
hulun beiyang 2.6 48.6,120.0 46.6,120.6 | Hulunbuir | 呼倫貝爾
north3 beiyang 3.4 46.6,127.0 47.4,123.8 48.8,127.0 46.6,131.0 44.4,126.0 43.4,128.6 | Jilin and Heilongjiang | 吉林、黑龍江
liaoning beiyang 2.0 41.6,123.4 42.4,124.0 40.4,122.8 41.3,121.2 | Liaoning (Fengtian) | 遼寧（奉天）
guandong japan 0.6 39.05,121.75 | Kwantung Leased Territory | 關東州（旅順、大連）
rehe beiyang 1.9 41.4,118.4 43.4,118.8 | Rehe | 熱河
chahar beiyang 2.0 41.6,114.6 43.6,115.4 | Chahar | 察哈爾
suiyuan beiyang 2.4 41.0,109.6 40.9,111.8 | Suiyuan | 綏遠
alxa beiyang 2.8 40.4,104.0 41.4,101.4 | Western Inner Mongolia | 內蒙古西部
hebein beiyang 1.6 39.7,116.3 40.0,118.6 39.2,115.6 | Beijing and Tianjin | 北京、天津一帶
hebeis beiyang 1.8 38.0,114.8 38.2,116.4 36.8,114.9 | Southern Hebei | 河北南部
shandong beiyang 2.0 36.6,117.0 37.4,120.8 36.4,119.6 35.2,116.2 | Shandong | 山東
yimeng beiyang 0.9 35.6,118.2 | Yimeng hills | 沂蒙山區
shanxi beiyang 2.0 37.9,112.0 39.8,112.8 35.8,111.2 | Shanxi | 山西
taihang beiyang 1.1 36.7,113.3 | Taihang mountains | 太行山區
henan beiyang 2.2 34.0,113.6 34.8,114.4 34.6,111.8 32.6,113.4 | Henan | 河南
shaanxi beiyang 2.0 34.2,108.4 34.4,109.4 33.0,107.6 | Shaanxi | 陝西
shaanbei beiyang 1.6 36.8,109.4 37.8,109.4 36.6,107.8 | Northern Shaanxi | 陝北
gansu beiyang 2.6 35.4,104.6 38.4,101.4 39.8,98.2 | Gansu | 甘肅
ningxia beiyang 1.5 37.9,106.2 | Ningxia | 寧夏
qinghai beiyang 3.4 36.4,98.0 36.7,101.6 35.0,94.4 33.6,97.6 | Qinghai | 青海
jiangsu beiyang 2.0 32.2,119.2 33.8,119.4 31.4,120.8 34.2,117.6 | Jiangsu | 江蘇
anhui kmt 2.0 32.4,117.0 31.0,117.4 30.0,118.2 33.4,116.0 | Anhui | 安徽
zhejiang beiyang 1.9 29.4,120.0 30.4,120.4 28.4,120.4 | Zhejiang | 浙江
jiangxin kmt 1.7 28.6,115.8 28.0,114.6 28.8,117.0 | Northern Jiangxi | 江西北部
jiangxis kmt 1.5 26.2,115.8 26.6,114.6 25.2,115.0 | Southern Jiangxi | 江西南部
fujian beiyang 1.9 26.2,118.4 25.0,117.6 26.8,119.4 | Fujian | 福建
taiwan japan 1.6 23.8,120.9 25.0,121.5 23.0,120.4 | Taiwan | 臺灣
hubei beiyang 2.0 30.8,114.0 31.6,113.0 30.0,115.0 | Wuhan and eastern Hubei | 武漢與湖北東部
hubeiw beiyang 1.8 30.6,110.6 32.2,110.8 | Western Hubei | 湖北西部
hunan kmt 2.2 27.8,111.8 28.2,112.9 26.4,111.6 | Hunan | 湖南
guangdong kmt 2.3 23.4,113.0 22.2,111.0 24.0,115.6 | Guangdong | 廣東
hainan kmt 1.4 19.2,109.8 | Hainan | 海南島
guangxi beiyang 2.3 23.8,108.8 22.8,108.3 25.0,110.2 | Guangxi | 廣西
sichuan beiyang 2.8 30.4,104.8 29.6,106.5 32.0,106.4 28.4,104.0 | Sichuan | 四川
xikang local 2.4 30.0,100.8 31.6,99.8 28.6,100.2 | Xikang | 西康
guizhou beiyang 2.0 26.8,107.0 26.6,105.6 | Guizhou | 貴州
yunnan beiyang 2.8 25.0,102.0 25.6,100.0 23.6,102.0 | Yunnan | 雲南
ili local 3.4 44.2,82.6 45.6,85.0 43.8,87.4 46.6,87.0 44.0,91.0 | Northern Xinjiang | 北疆
tarim local 4.0 41.7,83.0 39.5,76.4 37.5,80.0 40.6,87.6 42.8,94.0 39.0,85.0 | Southern Xinjiang | 南疆
tibetr tibet 4.6 31.0,91.0 29.7,91.1 32.0,94.6 32.4,87.0 30.8,81.6 33.8,81.0 | Tibet | 西藏
korean japan 2.2 39.4,126.2 41.0,128.2 40.0,125.4 | Northern Korea | 朝鮮北部
koreas japan 2.0 37.2,127.4 35.8,128.4 35.2,127.0 | Southern Korea | 朝鮮南部
japanr japan 3.4 35.4,137.2 34.9,135.6 35.4,139.4 34.2,132.6 33.0,130.8 38.4,140.6 43.2,142.4 | Japan | 日本
siberia ussr 3.6 52.4,107.0 52.0,113.6 52.6,118.6 53.4,102.6 51.0,128.4 49.0,134.0 45.0,134.8 | Siberia and the Russian Far East | 西伯利亞與俄國遠東
burma britain 3.2 21.6,96.0 24.6,97.0 19.0,96.4 | Burma | 緬甸
tonkin france 2.8 21.4,105.4 19.4,104.0 17.0,105.6 | French Indochina | 法屬印度支那`);
SITE(`beijing 39.9,116.4 city | Beijing (Beiping 1928–1949) | 北京（1928–1949 年稱北平）
tianjin 39.13,117.2 city | Tianjin | 天津
shanghai 31.23,121.47 city | Shanghai | 上海
nanjing 32.06,118.8 city | Nanjing | 南京
hangzhou 30.27,120.15 city | Hangzhou | 杭州
wuhan 30.58,114.3 city | Wuhan | 武漢
nanchang 28.68,115.9 city | Nanchang | 南昌
jiujiang 29.7,116.0 city | Hukou and Jiujiang | 湖口、九江
guangzhou 23.13,113.26 city | Guangzhou | 廣州
kunming 25.04,102.7 city | Kunming | 昆明
chengdu 30.66,104.07 city | Chengdu | 成都
chongqing 29.56,106.55 city | Chongqing | 重慶
xian 34.27,108.95 city | Xi'an | 西安
yanan 36.6,109.49 city | Yan'an | 延安
baoan 36.82,108.77 city | Bao'an | 保安 | now Zhidan County | 今志丹縣
wuqi 36.92,108.17 city | Wuqi | 吳起鎮
simla 30.9,78.2 city ~ | Towards Simla | 往西姆拉 | Simla itself lies just west of this point | 會議地點西姆拉在此點稍西
qingdao 36.07,120.38 city | Qingdao | 青島
jinan 36.67,117.0 city | Jinan | 濟南
shenyang 41.8,123.43 city | Shenyang (Mukden) | 瀋陽（奉天）
huanggutun 41.82,123.38 battle | Huanggutun | 皇姑屯
changchun 43.88,125.32 city | Changchun | 長春
harbin 45.8,126.53 city | Harbin | 哈爾濱
jinzhou 41.1,121.13 battle | Jinzhou | 錦州
shanhaiguan 40.0,119.75 battle | Shanhai Pass | 山海關
gubeikou 40.7,117.15 battle | Gubeikou | 古北口
lugou 39.85,116.21 battle | Marco Polo Bridge | 盧溝橋
pingxing 39.35,113.95 battle | Pingxing Pass | 平型關
taiyuan 37.87,112.55 city | Taiyuan | 太原
xuzhou 34.27,117.2 city | Xuzhou | 徐州
taierz 34.56,117.73 battle | Taierzhuang | 臺兒莊
huayuankou 34.9,113.67 battle | Huayuankou | 花園口
zhengzhou 34.75,113.65 city | Zhengzhou | 鄭州
luoyang 34.67,112.44 city | Luoyang | 洛陽
kaifeng 34.8,114.3 city | Kaifeng | 開封
changsha 28.2,112.97 battle | Changsha | 長沙
hengyang 26.9,112.6 battle | Hengyang | 衡陽
guilin 25.28,110.28 city | Guilin | 桂林
ruijin 25.88,116.03 city | Ruijin | 瑞金
jinggang 26.57,114.17 city | Jinggang Mountains | 井岡山
zunyi 27.73,106.93 city | Zunyi | 遵義
luding 29.92,102.23 battle | Luding Bridge | 瀘定橋
maogong 31.0,102.37 city | Maogong | 懋功 | now Xiaojin | 今小金
shaxian 25.6,113.0 battle ~ | Xiang River crossing | 湘江戰役 | the crossing was further west, near Quanzhou | 實際渡河處在更西邊的全州一帶
kunlunp 23.1,108.7 battle | Kunlun Pass | 崑崙關
keelung 25.13,121.74 city | Keelung | 基隆
maolin 30.5,118.2 battle | Maolin | 茂林
taihangs 36.8,113.5 battle | Eighth Route Army headquarters | 八路軍總部
lashio 22.95,97.75 city | Lashio | 臘戍
toungoo 18.95,96.43 battle | Toungoo | 同古
myitkyina 25.38,97.4 battle | Myitkyina | 密支那
taipei 25.04,121.52 city | Taipei | 臺北
siping 43.17,124.35 battle | Siping | 四平
dabie 31.4,115.4 city | Dabie Mountains | 大別山
shuangdui 33.6,116.9 battle | Shuangduiji | 雙堆集
ulaan 47.92,106.92 city | Ulaanbaatar (Urga) | 烏蘭巴托（庫倫）
lhasa 29.65,91.13 city | Lhasa | 拉薩
xibaipo 38.35,113.95 city | Xibaipo | 西柏坡
tsushimas 34.0,130.9 city ~ | From Japan | 日本方面`);
WHO(`song kmt 1882–1913 | Song Jiaoren | 宋教仁 | Nationalist election leader | 國民黨選舉領袖
yuan beiyang 1859–1916 | Yuan Shikai | 袁世凱 | President, briefly emperor | 大總統，短暫稱帝
sun kmt 1866–1925 | Sun Yat-sen | 孫文 | Founder of the Nationalist Party | 國民黨創建者
lilie kmt 1882–1946 | Li Liejun | 李烈鈞 | Military governor of Jiangxi | 江西都督
caie south 1882–1916 | Cai E | 蔡鍔 | Leader of the Yunnan rising | 雲南起義領袖
duan beiyang 1865–1936 | Duan Qirui | 段祺瑞 | Beiyang premier | 北洋政府總理
zhangxun beiyang 1854–1923 | Zhang Xun | 張勳 | General who restored Puyi for twelve days | 擁溥儀復辟十二天的將領
puyi manchukuo 1906–1967 | Puyi | 溥儀 | Last emperor, later of Manchukuo | 末代皇帝，後為滿洲國皇帝
chenduxiu ccp 1879–1942 | Chen Duxiu | 陳獨秀 | New Culture editor, first Communist leader | 新文化運動旗手，中共首任領導人
wupeifu zhili 1874–1939 | Wu Peifu | 吳佩孚 | Zhili commander | 直系主將
zhangzl fengtian 1875–1928 | Zhang Zuolin | 張作霖 | Ruler of Manchuria | 東北統治者
fengyx feng 1882–1948 | Feng Yuxiang | 馮玉祥 | The "Christian General" | 「基督將軍」
chiang kmt 1887–1975 | Chiang Kai-shek | 蔣中正（介石） | Nationalist leader from 1926 | 1926 年起的國民黨領袖
libai kmt 1893–1966 | Bai Chongxi | 白崇禧 | Guangxi general | 桂系名將
mao ccp 1893–1976 | Mao Zedong | 毛澤東 | Communist leader from 1935 | 1935 年起逐步成為中共領袖
zhou ccp 1898–1976 | Zhou Enlai | 周恩來 | Communist organiser and diplomat | 中共組織者與外交家
zhude ccp 1886–1976 | Zhu De | 朱德 | Red Army commander | 紅軍總司令
zhangxl fengtian 1901–2001 | Zhang Xueliang | 張學良 | The "Young Marshal" | 「少帥」
yanxs yan 1883–1960 | Yan Xishan | 閻錫山 | Ruler of Shanxi | 山西統治者
liru kmt 1891–1969 | Li Zongren | 李宗仁 | Victor of Taierzhuang, later acting president | 臺兒莊主將，後任代總統
songzy kmt 1885–1940 | Song Zheyuan | 宋哲元 | Commander of the 29th Army | 第二十九軍軍長
peng ccp 1898–1974 | Peng Dehuai | 彭德懷 | Field commander | 中共將領
yeting ccp 1896–1946 | Ye Ting | 葉挺 | Commander of the New Fourth Army | 新四軍軍長
wangjw wang 1883–1944 | Wang Jingwei | 汪精衛 | Head of the Nanjing government under Japan | 日本扶植的南京政府主席
xueyue kmt 1896–1998 | Xue Yue | 薛岳 | Defender of Changsha | 長沙守將
stilwell usa 1883–1946 | Joseph Stilwell | 史迪威 | US commander in China and Burma | 美軍中緬印戰區將領
marshall usa 1880–1959 | George Marshall | 馬歇爾 | US mediator | 美國調停特使
chenyi kmt 1883–1950 | Chen Yi (governor of Taiwan) | 陳儀 | Chief executive of Taiwan | 臺灣行政長官
linb ccp 1907–1971 | Lin Biao | 林彪 | Communist commander in Manchuria | 中共東北野戰軍司令
duyuming kmt 1904–1981 | Du Yuming | 杜聿明 | Nationalist commander at Xuzhou | 國軍徐州戰場主將
fuzy kmt 1895–1974 | Fu Zuoyi | 傅作義 | Surrendered Beiping | 交出北平的守將
deng ccp 1904–1997 | Deng Xiaoping | 鄧小平 | Political commissar | 中共政委
liubc ccp 1892–1986 | Liu Bocheng | 劉伯承 | Field commander | 中共將領`);
SRC(`song Song Jiaoren | 宋教仁
sr Second Revolution (China) | 二次革命
simla Simla Convention | 西姆拉條約
tsing Siege of Tsingtao | 青島戰役
td Twenty-One Demands | 二十一條
npw National Protection War | 護國戰爭
ysk Yuan Shikai | 袁世凱
mr Manchu Restoration | 張勳復辟
cpm Constitutional Protection Movement | 護法運動
mf May Fourth Movement | 五四運動
c1 1st National Congress of the Chinese Communist Party | 中共一大
za Zhili–Anhui War | 直皖戰爭
zf1 First Zhili–Fengtian War | 第一次直奉戰爭
zf2 Second Zhili–Fengtian War | 第二次直奉戰爭
bjc 1924 Beijing Coup | 北京政變
uf First United Front | 第一次國共合作
wh Whampoa Military Academy | 黃埔軍校
sys Sun Yat-sen | 孫文
m30 May Thirtieth Movement | 五卅運動
m18 March 18 Massacre | 三一八慘案
ne Northern Expedition | 北伐
sm Shanghai massacre | 四一二事件
nu Nanchang uprising | 南昌起義
jn Jinan incident | 濟南事件
hg Huanggutun incident | 皇姑屯事件
nfr Northeast Flag Replacement | 東北易幟
cpw Central Plains War | 中原大戰
csr Chinese Soviet Republic | 中華蘇維埃共和國
mi Mukden incident | 九一八事變
j28 January 28 incident | 一二八事變
mk Manchukuo | 滿洲國
gw Defense of the Great Wall | 長城抗戰
lm Long March | 長征
zy Zunyi Conference | 遵義會議
xa Xi'an Incident | 西安事變
mp Marco Polo Bridge incident | 七七事變
px Battle of Pingxingguan | 平型關大捷
ty Battle of Taiyuan | 太原會戰
sh Battle of Shanghai | 淞滬會戰
nj Nanjing Massacre | 南京大屠殺
te Battle of Taierzhuang | 臺兒莊戰役
yr 1938 Yellow River flood | 花園口決堤
wu Battle of Wuhan | 武漢會戰
cs2 Battle of Changsha (1941–1942) | 第三次長沙會戰
bcq Bombing of Chongqing | 重慶大轟炸
klp Battle of Kunlun Pass | 崑崙關戰役
nc Battle of Nanchang | 南昌會戰
ret Retrocession of Taiwan | 臺灣光復
wj Wang Jingwei regime | 汪精衛政權
hr Hundred Regiments Offensive | 百團大戰
n4 New Fourth Army incident | 皖南事變
cef Chinese Expeditionary Force | 中國遠征軍
hf Chinese famine of 1942–1943 | 河南大饑荒
ca 1943 Cairo Declaration | 開羅宣言
ig Operation Ichi-Go | 一號作戰
sjw Second Sino-Japanese War | 中國抗日戰爭
sim Soviet invasion of Manchuria | 蘇聯出兵東北
dt Double Tenth Agreement | 雙十協定
mar Marshall Mission | 馬歇爾調停
ccw Chinese Civil War | 國共內戰
f28 February 28 incident | 二二八事件
ls Liaoshen campaign | 遼瀋戰役
sc Siege of Changchun | 長春圍困戰
hh Huaihai campaign | 淮海戰役（徐蚌會戰）
pj Pingjin campaign | 平津戰役
yc Yangtze River Crossing campaign | 渡江戰役
pp Proclamation of the People's Republic of China | 開國大典
rt Retreat of the government of the Republic of China to Taiwan | 中華民國政府遷臺
mr21 Mongolian Revolution of 1921 | 1921 年外蒙古革命`);
const RS=['Red Star Over China','《紅星照耀中國》（西行漫記）'],RSA=['Edgar Snow, 1937','愛德加·斯諾，1937 年'],LX=['Lu Xun, 1926','魯迅，1926 年'];
E('song1913','yuan',{y:1913,m:3,d:20},'shanghai','beiyang kmt','song yuan','song ysk',['The winner of the first election is shot','宋教仁遇刺'],['The Nationalists win China\'s first national elections. Song Jiaoren, who planned to curb the president through parliament, is shot at Shanghai station and dies two days later. Most historians suspect Yuan Shikai\'s circle.','國民黨在第一次國會選舉中獲勝。主張用國會制約總統的宋教仁在上海車站中槍，兩天後去世。多數史家懷疑與袁世凱身邊的人有關。'],{unc:['Letters linked the killer to a secretary in Yuan\'s cabinet. Whether Yuan himself gave the order was never proved in court, and several key suspects died before trial.','查獲的信件把凶手與袁世凱內閣的祕書連在一起，但袁本人是否下令始終沒有經過法庭證實，幾名關鍵嫌犯也在審判前死亡。']});
E('second1913','yuan',{y:1913,m:7,d:12},'jiujiang','kmt beiyang','lilie sun yuan','sr ysk',['The Second Revolution fails','二次革命失敗'],['Yuan dismisses the Nationalist governors. Li Liejun rises at Hukou and Nanjing follows, but the Beiyang Army crushes them in two months. Sun flees to Japan and Yuan soon dissolves parliament.','袁世凱罷免國民黨籍都督。李烈鈞在湖口起兵，南京等地響應，兩個月內就被北洋軍擊潰。孫文逃往日本，袁世凱隨後解散國會。'],{r:[R('beiyang',['Duan Zhigui','段芝貴'],'wuhan jiujiang nanchang'),R('beiyang',['Feng Guozhang and Zhang Xun','馮國璋、張勳'],'xuzhou nanjing')],set:'beiyang:jiangxin,jiangxis,anhui,guangdong,hainan,hunan'});
E('simla1914','yuan',{y:1914,m:7,d:3},'simla','britain tibet beiyang','','simla',['Simla: a border China did not sign','西姆拉會議與麥克馬洪線'],['British India, Tibet and China negotiate over Tibet. The Chinese delegate refuses the final text; Britain and Tibet sign without him. Letters exchanged by the two also draw the McMahon Line in the eastern Himalaya.','英屬印度、西藏與中國談判西藏地位。中國代表拒簽定稿，英藏雙方自行簽署。英藏之間的換文還畫出喜馬拉雅山東段的麥克馬洪線。'],{unc:['India treats the McMahon Line as its legal border. China holds that Tibet had no right to make treaties and rejects the line. The dispute led to war in 1962 and is still open.','印度視麥克馬洪線為合法國界；中國主張西藏無權締約，不承認此線。這個爭議引發 1962 年戰爭，至今未決。']});
E('qingdao1914','yuan',[1914,1915],'qingdao','japan beiyang','yuan','tsing td',['Japan takes Qingdao and makes 21 demands','日本占青島，提出二十一條'],['Japan joins the World War, takes the German base at Qingdao and keeps it. In January 1915 it hands Yuan the Twenty-One Demands. After an ultimatum he accepts most of them on 9 May, later kept as a day of national humiliation.','日本以參加世界大戰為由攻占德國基地青島，之後不肯離開。1915 年 1 月向袁世凱提出二十一條，發出最後通牒後，袁在 5 月 9 日接受大部分條款，這天後來被稱為國恥日。'],{r:[R('japan',['Kamio Mitsuomi','神尾光臣'],'tsushimas 37.65,120.3 qingdao')]});
E('hongxian1915','yuan',[1915,1916],'kunming','south beiyang','caie yuan','npw ysk',['Yuan makes himself emperor, and loses everything','袁世凱稱帝與護國戰爭'],['In December 1915 Yuan accepts the throne. Cai E slips back to Yunnan and marches on Sichuan, and one southern province after another breaks away. Yuan gives up the crown in March 1916 and dies in June.','1915 年 12 月袁世凱接受帝位。蔡鍔潛回雲南起兵，攻入四川，南方各省接連獨立。袁在 1916 年 3 月取消帝制，6 月病死。'],{r:[R('south','caie','kunming 27.7,104.9 28.8,104.6')],set:'south:yunnan,guizhou,guangxi,guangdong,hainan,sichuan',works:[W(['How Strange, This Talk of the Form of State','〈異哉所謂國體問題者〉'],['Liang Qichao, 1915','梁啟超，1915 年'],['Liang had once supported Yuan. This essay against the monarchy circulated everywhere and helped Cai E, his former student.','梁啟超原本支持袁世凱。這篇反對帝制的文章傳遍全國，也為學生蔡鍔的起兵造勢。'],null,null,ws('異哉所謂國體問題者'))]});
E('zhangxun1917','yuan',{y:1917,m:7,d:1},'beijing','beiyang','zhangxun puyi duan','mr cpm',['The emperor returns for twelve days','張勳復辟'],['General Zhang Xun, whose soldiers still wear the queue, puts eleven-year-old Puyi back on the throne. Duan Qirui retakes Beijing on 12 July but will not recall the old parliament, so Sun Yat-sen sets up a rival government in Guangzhou.','部隊仍留辮子的張勳把十一歲的溥儀重新扶上皇位。段祺瑞 7 月 12 日奪回北京，卻拒絕恢復舊國會，孫文於是在廣州另組政府。'],{r:[R('beiyang','zhangxun','xuzhou tianjin beijing'),R('kmt','sun','shanghai 24.0,118.6 guangzhou')]});
E('mayfourth1919','warlord',{y:1919,m:5,d:4},'beijing','students beiyang japan','chenduxiu','mf',['The May Fourth Movement','五四運動'],['The Paris peace conference gives Germany\'s rights in Shandong to Japan, though China had been on the winning side. Some 3,000 students march to Tiananmen. Strikes spread, and China refuses to sign the treaty.','中國雖是戰勝國，巴黎和會仍把德國在山東的權益交給日本。約三千名學生在天安門前集會遊行，罷課罷工擴散全國，中國代表最後拒簽和約。']);
E('zhiwan1920','warlord',{y:1920,m:7,d:14},'beijing','zhili fengtian beiyang','wupeifu zhangzl duan','za',['Warlords carve up the north','直皖戰爭'],['The heirs of Yuan fall out. In less than a week Wu Peifu of the Zhili clique, helped by Zhang Zuolin, breaks Duan Qirui\'s army near Beijing. The two winners share the capital and divide the north. Yan Xishan keeps Shanxi, generals of their own rule the north-west, and Hunan goes with the south.','袁世凱留下的將領互相攻打。直系吳佩孚在張作霖支援下，不到一週就在北京近郊擊潰段祺瑞的部隊。兩個贏家共管中央，瓜分北方。閻錫山守住山西，西北由各地將領割據，湖南則倒向西南。'],{grp:'cliques',r:[R('zhili','wupeifu','38.87,115.47 beijing'),R('fengtian','zhangzl','shenyang shanhaiguan tianjin')],set:'zhili:hebein,hebeis,henan,hubei,hubeiw,jiangsu,jiangxin,jiangxis,shandong,yimeng,shaanxi,shaanbei fengtian:liaoning,north3,hulun,rehe,chahar yan:shanxi,taihang local:gansu,ningxia,qinghai,suiyuan,alxa south:hunan'});
E('mongolia1921','warlord',{y:1921,m:7,d:11},'ulaan','mongolia ussr beiyang','','mr21',['Outer Mongolia leaves under Soviet protection','外蒙古脫離中國'],['Chinese troops had reoccupied Urga in 1919. The White Russian Baron Ungern drives them out in February 1921. In July Mongolian partisans and the Red Army defeat Ungern and set up a new government.','中國軍隊 1919 年重新進駐庫倫。1921 年 2 月，白俄將領恩琴男爵把他們趕走。7 月，蒙古人民黨與蘇俄紅軍擊敗恩琴，建立新政府。'],{r:[R('ussr',['Red Army and Sükhbaatar','紅軍與蘇赫巴托爾'],'50.35,106.45 ulaan')],unc:['China did not accept Mongolian independence until January 1946, after a plebiscite. The Republic of China withdrew that recognition in 1953.','中國直到 1946 年 1 月公民投票之後才承認蒙古獨立，中華民國又在 1953 年撤銷承認。']});
E('ccp1921','warlord',{y:1921,m:7,d:23},'shanghai','ccp','mao chenduxiu','c1',['The Communist Party is founded','中國共產黨成立'],['Thirteen or so delegates, who represent little more than fifty members, meet in the French Concession in Shanghai with two agents of the Comintern. After a police visit they finish on a boat at Jiaxing. Chen Duxiu, absent, is elected leader.','十多名代表在上海法租界開會，全國黨員只有五十多人，另有兩名共產國際代表到場。遭巡捕盤查後，會議移到嘉興的船上結束。缺席的陳獨秀當選領導人。']);
E('zhifeng1922','warlord',{y:1922,m:4,d:28},'beijing','zhili fengtian','wupeifu zhangzl','zf1',['Zhang Zuolin is driven back to Manchuria','第一次直奉戰爭'],['The two winners of 1920 quarrel over who names the premier. Wu Peifu beats the Fengtian army south of Beijing in a week. Zhang withdraws beyond the Great Wall and rebuilds his army.','1920 年的兩個贏家為了誰來決定總理人選翻臉。吳佩孚在北京南面一週內擊敗奉軍，張作霖退出關外，重整軍隊。'],{grp:'cliques',r:[R('zhili','wupeifu','luoyang zhengzhou 38.87,115.47 beijing')]});
E('unitedfront1924','warlord',1924,'guangzhou','kmt ccp','sun chiang zhou','uf wh',['Sun Yat-sen turns to Moscow','國共合作與黃埔軍校'],['No Western power will help Sun, so from his base in Guangdong he accepts Soviet money, guns and advisers, and lets Communists join his party. The Whampoa academy opens in June under Chiang Kai-shek, with Zhou Enlai in its political department.','西方列強都不肯援助，以廣東為根據地的孫文轉向接受蘇聯的金錢、武器與顧問，並允許共產黨員加入國民黨。6 月黃埔軍校開學，由蔣中正任校長，周恩來後來主管政治部。'],{set:'kmt:guangdong'});
E('zhifeng1924','warlord',[1924,1925],'shanhaiguan','fengtian zhili feng','zhangzl wupeifu fengyx','zf2 bjc',['Feng Yuxiang\'s coup hands Beijing to his enemies','第二次直奉戰爭與北京政變'],['While Wu Peifu fights at Shanhai Pass, his own general Feng Yuxiang turns round, seizes Beijing and expels Puyi from the palace. Wu\'s front collapses. Zhang Zuolin pours south as far as Shanghai, Feng takes the north-west, and the Zhili general Sun Chuanfang keeps the south-east.','吳佩孚在山海關苦戰時，部將馮玉祥突然回師占領北京，並把溥儀逐出紫禁城。直系全線崩潰，張作霖的軍隊一路南下到上海，馮玉祥取得西北，直系的孫傳芳則據有東南。'],{grp:'cliques',r:[R('fengtian','zhangzl','shenyang jinzhou shanhaiguan tianjin'),R('feng','fengyx','gubeikou beijing')],set:'fengtian:hebein,hebeis,shandong,yimeng feng:chahar,suiyuan,gansu,ningxia,alxa,shaanxi,shaanbei zhili:zhejiang,fujian,anhui'});
E('sun1925','warlord',{y:1925,m:3,d:12},'beijing','kmt','sun wangjw','sys',['Sun Yat-sen dies in Beijing','孫文逝世'],['Sun had come north to talk peace with the warlords and died of cancer. His party keeps his will as a sacred text, and his heirs fight over his place.','孫文北上與各派商談和平，因癌症病逝。國民黨把他的遺囑奉為經典，接班之爭隨即展開。'],{works:[W(['Testament of Sun Yat-sen','〈總理遺囑〉'],['Drafted by Wang Jingwei, 1925','汪精衛筆錄，1925 年'],['For decades schoolchildren recited it by heart.','此後數十年，學生都要背誦。'],'現在革命尚未成功，凡我同志，務須依照余所著《建國方略》、《建國大綱》、《三民主義》及《第一次全國代表大會宣言》，繼續努力，以求貫徹。','The revolution is not yet complete. All my comrades must go on striving, by my Plans, my Fundamentals, the Three Principles and the Manifesto of the First Congress, to carry it through.',ws('總理遺囑'))]});
E('may30','warlord',{y:1925,m:5,d:30},'shanghai','students britain japan','','m30 m18',['Shots in Shanghai and Beijing','五卅與三一八'],['After a Japanese foreman kills a worker, police of the International Settlement, under British command, fire on a crowd on Nanjing Road. Strikes and boycotts follow. On 18 March 1926 guards of Duan\'s government kill 47 protesters in Beijing.','日本紗廠人員打死工人後，英國人指揮的公共租界巡捕在南京路向群眾開槍，引發罷工與抵制。1926 年 3 月 18 日，段祺瑞政府衛隊又在北京打死四十七名請願者。'],{works:[W(['In Memory of Miss Liu Hezhen','〈記念劉和珍君〉'],LX,['Lu Xun writes about a student of his who was shot on 18 March.','魯迅悼念在三一八遇害的女學生。'],'真的猛士，敢於直面慘淡的人生，敢於正視淋漓的鮮血。','A true warrior dares to look a bleak life in the face, and to look straight at dripping blood.',ws('記念劉和珍君'))]});
E('expedition1926','nanjing',{y:1926,m:7,d:9},'wuhan','kmt zhili','chiang libai wupeifu yeting','ne',['The Northern Expedition','北伐開始'],['Chiang Kai-shek marches from Guangdong with some 100,000 men to end warlord rule. Wu Peifu loses Wuhan by October. Sun Chuanfang loses Jiangxi in November. Many smaller warlords simply change flags.','蔣中正率約十萬人從廣東出發，要結束軍閥統治。10 月前吳佩孚丟掉武漢，11 月孫傳芳丟掉江西，許多小軍閥直接換旗加入。'],{grp:'north',r:[R('kmt',['Tang Shengzhi and Ye Ting','唐生智、葉挺'],'guangzhou hengyang changsha wuhan'),R('kmt','chiang','changsha nanchang'),R('kmt',['He Yingqin','何應欽'],'23.4,116.6 25.1,118.0 26.08,119.3')],set:'kmt:guangxi,hunan,hubei,hubeiw,jiangxin,jiangxis,fujian'});
E('purge1927','nanjing',{y:1927,m:4,d:12},'shanghai','kmt ccp','chiang zhou','sm uf ne',['Chiang turns on the Communists','四一二清黨'],['Workers led by Communists had helped take Shanghai in March. On 12 April Chiang\'s allies in the Green Gang attack their pickets; hundreds are killed there and many thousands across China in the following months. Chiang sets up his government in Nanjing, and Feng Yuxiang, now an ally, takes Henan in June.','3 月共產黨領導的工人協助占領上海。4 月 12 日，蔣中正聯合青幫襲擊工人糾察隊，當地數百人被殺，隨後數月全國遇害者以萬計。蔣在南京另立國民政府，已加入北伐的馮玉祥則在 6 月拿下河南。'],{r:[R('kmt','libai','nanchang hangzhou shanghai nanjing')],set:'kmt:zhejiang,jiangsu,anhui feng:henan',unc:['Nationalist accounts call it a purge to stop a planned Communist takeover directed from Moscow. Communist accounts call it a betrayal and a counter-revolutionary coup. Estimates of the dead differ widely.','國民黨方面稱為「清黨」，目的在阻止莫斯科指揮的奪權計畫；共產黨方面稱為背叛革命的反革命政變。死亡人數各家估計相差很大。']});
E('nanchang1927','nanjing',{y:1927,m:8,d:1},'nanchang','ccp kmt','zhou zhude mao','nu',['The Communists take up arms','南昌起義與井岡山'],['Zhou Enlai, He Long and Ye Ting seize Nanchang for a few days: the birthday of the Red Army. Mao\'s rising in Hunan also fails and he retreats to the Jinggang Mountains, where Zhu De joins him in 1928.','周恩來、賀龍、葉挺占領南昌數日，這一天後來成為解放軍建軍節。毛澤東在湖南的秋收起義也失敗，退上井岡山，朱德於 1928 年前來會合。'],{r:[R('ccp','mao','28.15,113.63 jinggang'),R('ccp','zhude','nanchang 24.9,116.1 25.4,112.9 jinggang')]});
E('north1928','nanjing',[1928,1928],'jinan','kmt japan fengtian','chiang fengyx yanxs zhangzl','ne jn hg',['Beijing falls, with Japan in the way','濟南事件與皇姑屯'],['Chiang, Feng and Yan march on Beijing, which Yan occupies in June; Feng\'s ally gets Shandong. At Jinan Japanese troops clash with them in May and thousands of Chinese die. On 4 June officers of the Kwantung Army blow up Zhang Zuolin\'s train as he goes home.','蔣、馮、閻聯手進攻北京，6 月由閻錫山接收，山東則歸馮玉祥一系。5 月日軍在濟南與北伐軍衝突，中國軍民死亡數千。6 月 4 日，關東軍軍官炸毀返回東北的張作霖專車。'],{grp:'north',r:[R('kmt','chiang','xuzhou jinan'),R('feng','fengyx','zhengzhou 37.05,114.5 38.87,115.47'),R('yan','yanxs','taiyuan 38.04,114.5 beijing'),R('fengtian','zhangzl','beijing shanhaiguan huanggutun')],set:'yan:hebein,hebeis,chahar,suiyuan feng:shandong,yimeng,shaanxi,shaanbei,gansu,ningxia'});
E('flag1928','nanjing',{y:1928,m:12,d:29},'shenyang','fengtian kmt','zhangxl chiang','nfr',['The Young Marshal raises the Nationalist flag','東北易幟'],['Zhang Xueliang, whose father the Japanese killed, recognises Nanjing in spite of Japanese pressure. On paper China is united for the first time since 1916. In practice the generals keep their armies.','父親遭日軍炸死的張學良頂住日本壓力，宣布服從南京。中國自 1916 年以來首度在名義上統一，但各將領仍握有自己的軍隊。'],{grp:'north'});
E('plains1930','nanjing',{y:1930,m:5},'zhengzhou','kmt feng yan fengtian','chiang fengyx yanxs liru zhangxl','cpw',['The Central Plains War','中原大戰'],['Feng, Yan and the Guangxi generals join against Chiang. About a million men fight along the railways of Henan and some 300,000 are killed or wounded. It ends when Zhang Xueliang brings his army south on Chiang\'s side, takes over Beiping and Hebei, and leaves Manchuria thinly held. The Ma family keeps the far north-west.','馮、閻與桂系聯合反蔣，約一百萬人沿河南鐵路線廝殺，傷亡約三十萬。張學良率東北軍入關支持蔣中正並接管河北，戰爭才結束，東北防務卻因此空虛。寧夏、青海仍由馬家軍掌握。'],{r:[R('kmt','chiang','nanjing xuzhou kaifeng zhengzhou'),R('fengtian','zhangxl','shenyang shanhaiguan beijing')],set:'kmt:henan,shandong,yimeng,shaanxi,shaanbei,gansu local:ningxia,qinghai,alxa fengtian:hebein,hebeis,chahar yan:suiyuan'});
E('soviet1931','nanjing',{y:1931,m:11,d:7},'ruijin','ccp kmt','mao zhude chiang','csr',['A Communist state in the Jiangxi hills','中華蘇維埃共和國'],['The Red Army beats three encirclement campaigns by drawing the enemy in deep. At Ruijin it declares a Soviet republic, takes land from the landlords and governs several million people. Internal purges also kill many of its own.','紅軍靠誘敵深入打退三次圍剿，在瑞金宣布成立蘇維埃共和國，沒收地主土地，治下人口數百萬。內部肅反也殺害了許多自己人。'],{set:'ccp:jiangxis'});
E('mukden1931','nanjing',{y:1931,m:9,d:18},'shenyang','japan fengtian','zhangxl chiang','mi',['Japan seizes Manchuria','九一八事變'],['Officers of the Kwantung Army set off a small bomb on their own railway, blame the Chinese and attack Shenyang the same night. Zhang Xueliang\'s troops are told not to resist. All three provinces are lost by February 1932.','關東軍軍官在自己經營的鐵路上引爆小炸彈，嫁禍中國，當晚攻打瀋陽。張學良的部隊奉命不抵抗，1932 年 2 月前東三省全部失守。'],{r:[R('japan',['Ishiwara Kanji and Itagaki Seishirō','石原莞爾、板垣征四郎'],'39.0,121.7 shenyang changchun harbin'),R('japan',['Tamon Jirō','多門二郎'],'changchun 47.35,123.95')],set:'japan:liaoning,north3,hulun',unc:['For decades it was said that Chiang ordered the non-resistance. Zhang Xueliang said in old age that the decision was his own, because he misjudged Japan\'s aims.','長久以來多說是蔣中正下令不抵抗。張學良晚年受訪時則說是自己的決定，因為他誤判了日本的意圖。']});
E('shanghai1932','nanjing',{y:1932,m:1,d:28},'shanghai','japan kmt manchukuo','puyi','j28 mk',['Fighting at Shanghai; Manchukuo is proclaimed','一二八事變與滿洲國'],['Japanese marines attack Shanghai, and the Cantonese 19th Route Army holds them for a month. Meanwhile, on 1 March, Japan sets up Manchukuo with Puyi at its head. The League of Nations refuses to recognise it and Japan leaves the League.','日本海軍陸戰隊進攻上海，粵軍第十九路軍抵抗一個月。3 月 1 日日本成立滿洲國，以溥儀為元首。國際聯盟不予承認，日本於次年退出國聯。'],{r:[R('japan',['Shiozawa Kōichi','鹽澤幸一'],'tsushimas shanghai')],set:'manchukuo:liaoning,north3,hulun'});
E('greatwall1933','nanjing',{y:1933,m:1},'gubeikou','japan kmt','songzy','gw',['The Great Wall, defended with swords','長城抗戰'],['Japan takes Rehe in ten days and attacks the passes of the Great Wall. Song Zheyuan\'s 29th Army raids Japanese camps at night with broadswords. Zhang Xueliang resigns over the loss and Nanjing takes charge of the north. The Tanggu truce of May leaves a demilitarised zone outside Beiping.','日軍十天攻下熱河，接著進攻長城各口。宋哲元的二十九軍以大刀夜襲日營。張學良為失地辭職，華北改由南京指揮。5 月的塘沽協定在北平城外劃出非武裝區。'],{r:[R('japan',['Mutō Nobuyoshi','武藤信義'],'jinzhou 41.57,120.45 40.97,117.93 gubeikou')],set:'manchukuo:rehe kmt:hebein,hebeis,chahar'});
E('longmarch1934','nanjing',{y:1934,m:10,d:16},'ruijin','ccp kmt','zhou zhude mao chiang','lm',['The Red Army breaks out','長征出發與湘江血戰'],['Chiang\'s fifth campaign strangles the soviet with blockhouses. About 86,000 people leave Jiangxi. Crossing the Xiang River in late November costs them more than half of that number.','蔣中正第五次圍剿以碉堡層層封鎖。約八萬六千人撤離江西，11 月底強渡湘江後，折損超過一半。'],{grp:'march',r:[R('ccp','zhude','ruijin 25.4,114.3 shaxian 25.9,111.0 26.4,109.6 zunyi')],set:'kmt:jiangxis'});
E('zunyi1935','nanjing',{y:1935,m:1,d:15},'zunyi','ccp','mao zhou zhude','zy lm',['The Zunyi Conference','遵義會議'],['Party leaders blame the Comintern adviser Otto Braun and his allies for the defeats. Mao joins the inner leadership and within months is directing the campaign. He then moves in circles through Guizhou to shake off his pursuers.','中共領導層檢討敗因，批評共產國際顧問李德等人。毛澤東進入核心領導，幾個月內主導軍事，隨後在貴州來回迂迴，擺脫追兵。'],{grp:'march',r:[R('ccp','mao','zunyi 28.3,105.9 zunyi 26.7,106.6 25.2,103.6 26.3,102.4')]});
E('shaanbei1935','nanjing',{y:1935,m:10,d:19},'wuqi','ccp kmt','mao peng','lm',['Over the mountains to Shaanxi','瀘定橋、雪山草地、到達陝北'],['The marchers cross the Dadu River at Luding, then snow mountains and swamps. About 8,000 of them reach Shaanxi with Mao a year after they set out. Chiang\'s pursuit brings Guizhou and Sichuan under Nanjing.','隊伍在瀘定過大渡河，再翻雪山、過草地。出發一年後，跟著毛澤東到達陝北的只有約八千人。蔣中正的追擊則讓貴州、四川納入南京掌控。'],{grp:'march',r:[R('ccp','mao','26.3,102.4 luding maogong 33.6,103.0 34.4,104.0 wuqi')],set:'ccp:shaanbei kmt:sichuan,guizhou',unc:['Snow\'s 1937 book made the storming of Luding Bridge a legend. Some later writers doubt that there was a fierce battle, while Chinese histories and other researchers defend the account.','斯諾 1937 年的書讓「飛奪瀘定橋」成為傳奇。後來有作者懷疑當時是否真有激戰，中國官方史書與其他研究者則維護原說法。'],works:[W(RS,RSA,['The American reporter reached the Communist base in 1936 and gave the world its first account of Mao and the March.','美國記者 1936 年進入陝北紅區，向世界首次介紹毛澤東與長征。'],null,null,'https://en.wikipedia.org/wiki/Red_Star_Over_China')]});
E('xian1936','nanjing',{y:1936,m:12,d:12},'xian','fengtian kmt ccp','zhangxl chiang zhou','xa',['Chiang is kidnapped by his own general','西安事變'],['Zhang Xueliang and Yang Hucheng, ordered to finish off the Communists, arrest Chiang instead and demand that he fight Japan. Zhou Enlai flies in and Stalin wants Chiang alive. He is freed on 25 December. Zhang stays under house arrest for half a century.','奉命剿滅共產黨的張學良、楊虎城反而扣押蔣中正，要求抗日。周恩來飛抵西安斡旋，史達林也不希望蔣死。12 月 25 日蔣獲釋，張學良則被軟禁半世紀。'],{r:[R('kmt','chiang','nanjing luoyang xian'),R('ccp','zhou','baoan yanan xian')]});
E('lugou1937','war',{y:1937,m:7,d:7},'lugou','japan kmt','songzy chiang','mp sjw',['The Marco Polo Bridge','七七事變'],['Japanese troops on night exercise outside Beiping hear shots, miss a soldier and demand to search Wanping. Local truces fail as both governments send reinforcements. By the end of July Beiping and Tianjin are lost, and Japanese columns push on through Hebei and Chahar.','日軍在北平城外夜間演習時聽見槍聲，聲稱一名士兵失蹤，要求進宛平城搜查。地方停火屢次失敗，雙方不斷增兵，7 月底北平、天津失守，日軍隨即沿鐵路線深入河北與察哈爾。'],{grp:'open37',r:[R('japan',['Katsuki Kiyoshi','香月清司'],'shanhaiguan tianjin lugou beijing')],set:'japan:hebein,hebeis,chahar',unc:['Who fired the first shots on the night of 7 July is still disputed. The missing soldier returned within the hour.','7 月 7 日夜裡是誰先開槍，至今沒有定論。所謂失蹤的士兵不久就自行歸隊。'],works:[W(['Address on the Marco Polo Bridge Incident','〈對盧溝橋事件之嚴正聲明〉'],['Chiang Kai-shek, July 1937','蔣中正，1937 年 7 月'],['The Lushan speech that committed China to war.','宣告抗戰決心的廬山談話。'],'如果戰端一開，那就是地無分南北，年無分老幼，無論何人，皆有守土抗戰之責任','Once war begins, north or south, old or young, everyone will have a duty to defend the land.',ws('對盧溝橋事件之嚴正聲明'))]});
E('shanghai1937','war',{y:1937,m:8,d:13},'shanghai','kmt japan','chiang','sh',['Three months at Shanghai','淞滬會戰'],['Chiang sends his best German-trained divisions into Shanghai. Some 700,000 Chinese fight for three months under naval guns and bombs, until a Japanese landing in Hangzhou Bay turns their flank.','蔣中正把德式訓練的精銳投入上海。約七十萬中國軍隊在艦砲與轟炸下死守三個月，直到日軍在杭州灣登陸，包抄側翼。'],{grp:'open37',r:[R('japan',['Matsui Iwane','松井石根'],'tsushimas 31.4,121.5 shanghai'),R('japan',['Yanagawa Heisuke','柳川平助'],'30.7,121.3 31.0,120.9')]});
E('shanxi1937','war',{y:1937,m:9,d:25},'pingxing','ccp yan japan','linb yanxs zhude','px ty',['Pingxing Pass and the fall of Taiyuan','平型關與太原失守'],['The Red Army, now the Eighth Route Army, ambushes a Japanese supply column at Pingxing Pass. The larger battle at Xinkou costs the Nationalist and Shanxi armies far more. Suiyuan falls in October and Taiyuan on 8 November; the Eighth Route Army stays in the Taihang mountains behind the lines.','紅軍改編的八路軍在平型關伏擊日軍輜重隊。規模更大的忻口會戰則由國軍與晉軍付出慘重代價，綏遠在 10 月、太原在 11 月 8 日先後失守，八路軍則留在敵後的太行山區。'],{grp:'open37',r:[R('ccp','linb','yanan 36.1,111.5 taiyuan pingxing'),R('japan',['Itagaki Seishirō','板垣征四郎'],'beijing 40.1,115.0 pingxing taiyuan')],set:'japan:shanxi,suiyuan ccp:taihang',unc:['Communist histories speak of over 1,000 Japanese killed at Pingxing Pass. Japanese records and many historians give a few hundred.','中共史書稱平型關殲敵一千多人，日方紀錄與許多史家則認為是數百人。']});
E('nanjing1937','war',{y:1937,m:12,d:13},'nanjing','japan kmt','','nj',['The Nanjing Massacre','南京大屠殺'],['The capital falls. For about six weeks Japanese soldiers murder prisoners and civilians, rape women and burn much of the city. Westerners who stayed, among them the German John Rabe, run a safety zone that shelters some 200,000 people.','首都淪陷。約六週之內，日軍屠殺戰俘與平民、強姦婦女，焚毀大片市區。留下來的西方人（包括德國人拉貝）設立安全區，庇護約二十萬人。'],{grp:'open37',r:[R('japan',['Matsui Iwane and Prince Asaka','松井石根、朝香宮鳩彥'],'shanghai 31.3,120.6 nanjing')],set:'japan:jiangsu',unc:['China\'s figure is 300,000 or more dead. The Tokyo tribunal found over 200,000. Japanese historians give figures from tens of thousands to over 100,000. The Japanese government says that killing of non-combatants and looting cannot be denied but that the number is hard to determine. A minority that denies the massacre is rejected by mainstream historians.','中國方面認定三十萬人以上遇難；東京審判認定二十萬人以上；日本史家的估計從數萬到十多萬不等。日本政府的立場是無法否認殺害非戰鬥人員與掠奪，但人數難以認定。少數否認屠殺的主張不為主流史學接受。'],works:[W(['The Rape of Nanking','《南京大屠殺》（被遺忘的大屠殺）'],['Iris Chang, 1997','張純如，1997 年'],['The bestseller that brought the massacre to Western readers. Historians praised its impact and criticised factual errors.','讓西方大眾認識這場屠殺的暢銷書。史家肯定其影響，也指出書中有事實錯誤。'],null,null,'https://en.wikipedia.org/wiki/The_Rape_of_Nanking_(book)')]});
E('taierzhuang1938','war',{y:1938,m:3,d:24},'taierz','kmt japan','liru libai','te',['Taierzhuang: the first big victory','臺兒莊大捷'],['Shandong\'s governor has fled without a fight, and Japan closes on Xuzhou from north and south. Li Zongren lets a Japanese force push into the brick town of Taierzhuang, holds it house by house and closes in from behind. The Japanese break out with heavy loss. Xuzhou still falls in May, and with it much of Anhui.','山東省主席韓復榘不戰而退，日軍南北夾攻徐州。李宗仁讓日軍深入磚造的臺兒莊，逐屋死守，再從後方包抄。日軍損失慘重後突圍撤退。但徐州仍在 5 月失守，安徽大半也落入日軍手中。'],{r:[R('japan',['Isogai Rensuke','磯谷廉介'],'jinan 35.4,116.98 taierz'),R('kmt',['Tang Enbo','湯恩伯'],'zhengzhou 34.9,117.4 taierz')],set:'japan:shandong,anhui'});
E('flood1938','war',{y:1938,m:6,d:9},'huayuankou','kmt japan','chiang','yr',['China breaks its own dikes','花園口決堤'],['To stop the Japanese advance on Zhengzhou, Chiang has the Yellow River dikes opened. The flood slows Japan for some months. It also drowns or starves hundreds of thousands of farmers who were not warned in time.','為阻擋日軍進逼鄭州，蔣中正下令掘開黃河堤防。洪水拖住日軍幾個月，也讓沒有及時接到警告的數十萬農民淹死、餓死或病死。'],{r:[R('japan',['Doihara Kenji','土肥原賢二'],'xuzhou kaifeng'),R('kmt',['Flood water','洪水方向'],'huayuankou 33.6,115.2 32.6,117.0',1)],unc:['The government first blamed Japanese bombing. Research estimates of all deaths from drowning, hunger and disease are often put at 400,000 to 500,000; older figures reach 900,000.','政府當時宣稱是日機炸堤。淹死、餓死、病死合計，研究者常估四十萬到五十萬，較早的說法高到約九十萬。']});
E('wuhan1938','war',{y:1938,m:6,d:11},'wuhan','kmt japan','chiang xueyue','wu',['Wuhan falls and the front freezes','武漢會戰'],['About a million Chinese soldiers fight along the Yangtze for four and a half months. Wuhan is given up on 25 October, days after Guangzhou. The government moves to Chongqing and Japan can no longer advance quickly.','約一百萬中國軍隊沿長江作戰四個半月。10 月 25 日放棄武漢，廣州也在幾天前失守。政府遷往重慶，日軍從此難以快速推進。'],{r:[R('japan',['Hata Shunroku','畑俊六'],'nanjing 30.5,117.05 jiujiang wuhan'),R('japan',['Furushō Mikio','古莊幹郎'],'22.6,114.6 guangzhou'),R('kmt','chiang','wuhan changsha guilin chongqing')],set:'japan:hubei,guangdong'});
E('chongqing1939','war',{y:1939,m:5,d:3,y2:1943},'chongqing','japan kmt','chiang','bcq',['Bombs on Chongqing','重慶大轟炸'],['From 1938 to 1943 Japanese aircraft bomb the wartime capital, with no troops anywhere near. On 3 and 4 May 1939 some 4,000 people die. In June 1941 a crowd suffocates in one tunnel; counts of the dead run from about a thousand to four thousand.','日機在 1938 到 1943 年間持續轟炸戰時首都，而附近並沒有地面戰。1939 年 5 月 3 日、4 日約四千人喪生；1941 年 6 月，大批民眾悶死在同一條防空隧道，死亡人數說法從約一千到四千不等。'],{r:[R('japan',['Navy and army bombers','日本陸海軍轟炸機'],'wuhan chongqing')]});
E('kunlun1939','war',{y:1939,m:12,d:18},'kunlunp','kmt japan','duyuming libai','klp nc',['Hainan, Nanchang and the Kunlun Pass','海南島、南昌與崑崙關'],['In 1939 Japan takes Hainan in February and Nanchang in March, then lands in Guangxi in November to cut the road from Indochina. Du Yuming\'s armoured corps wins back the Kunlun Pass and kills a Japanese general.','1939 年日軍 2 月占領海南島，3 月攻下南昌，11 月又登陸廣西，要切斷通往越南的補給線。杜聿明的機械化第五軍奪回崑崙關，擊斃日軍少將中村正雄。'],{r:[R('japan',['Okamura Yasuji','岡村寧次'],'wuhan jiujiang nanchang'),R('japan',['Imamura Hitoshi','今村均'],'21.7,108.6 22.8,108.3 kunlunp'),R('kmt','duyuming','guilin 23.7,109.2 kunlunp')],set:'japan:hainan,jiangxin'});
E('wang1940','war',{y:1940,m:3,d:30},'nanjing','wang japan','wangjw','wj',['Wang Jingwei\'s government in Nanjing','汪精衛政權'],['Sun Yat-sen\'s old lieutenant, convinced that the war is lost, leaves Chongqing and heads a government under Japanese control. It claims to be the true Nationalist government. China remembers him as the great traitor.','孫文的老部屬汪精衛認定抗戰必敗，離開重慶，在日本控制下組織政府，自稱正統國民政府。後世多視他為頭號漢奸。'],{r:[R('wang','wangjw','chongqing kunming',1)],set:'wang:jiangsu,anhui'});
E('hundred1940','war',{y:1940,m:8,d:20},'taihangs','ccp japan','peng zhude','hr',['The Hundred Regiments','百團大戰'],['Peng Dehuai sends about a hundred regiments against railways, mines and posts across the north. It is the biggest Communist offensive of the war; the party also has bases in the hills of Shandong by now. Japan answers with the "kill all, burn all, loot all" campaigns.','彭德懷出動約一百個團，攻擊華北的鐵路、礦場與據點，是中共在抗戰中最大的攻勢，此時山東山區也已有中共根據地。日軍隨後以「殺光、燒光、搶光」的掃蕩報復。'],{r:[R('ccp','peng','taihangs 37.85,113.6'),R('ccp',['Nie Rongzhen','聶榮臻'],'39.0,114.2 38.0,114.0')],set:'ccp:yimeng'});
E('newfourth1941','war',{y:1941,m:1,d:7},'maolin','kmt ccp','yeting chiang zhou','n4',['The New Fourth Army is destroyed','皖南事變'],['Ordered north of the Yangtze, the Communist New Fourth Army headquarters marches south first. A far larger Nationalist force surrounds its roughly 9,000 men and few escape. The united front is over in all but name.','新四軍奉命北渡長江，軍部卻先往南走，約九千人被兵力多出數倍的國軍包圍，只有少數突圍。國共合作從此名存實亡。'],{unc:['Communists call it a treacherous ambush of an army that was obeying orders. Nationalists said the unit had disobeyed its route and deadline and attacked friendly troops.','共產黨稱為對奉命移動部隊的背信伏擊；國民黨則稱該部違抗路線與期限，並攻擊友軍。']});
E('changsha1941','war',{y:1941,m:12,d:24},'changsha','kmt japan','xueyue','cs2',['Changsha holds','第三次長沙會戰'],['Weeks after Pearl Harbor, Xue Yue draws the Japanese down to Changsha and hits them on three sides. It is often called the first Allied success on land after the Pacific War began.','珍珠港事變後幾週，薛岳誘日軍深入長沙，三面夾擊。常被稱為太平洋戰爭爆發後盟軍的首次陸上勝利。'],{r:[R('japan',['Anami Korechika','阿南惟幾'],'29.4,113.1 changsha'),R('kmt','xueyue','27.8,113.5 changsha')]});
E('burma1942','war',{y:1942,m:3,d:1},'lashio','kmt japan usa britain','stilwell','cef',['The Burma Road is cut','遠征軍第一次入緬'],['A Chinese army goes to save Burma and the last supply road. Dai Anlan holds Toungoo for twelve days, but the Allies are beaten and Japan takes the whole country. Thousands die on the way out through the jungle.','中國派軍入緬，保衛最後的陸上補給線。戴安瀾在同古死守十二天，但盟軍全線潰敗，日軍占領緬甸，數千人死在野人山撤退途中。'],{r:[R('kmt',['Dai Anlan','戴安瀾'],'kunming 24.0,97.9 lashio toungoo'),R('japan',['Iida Shōjirō','飯田祥二郎'],'16.8,97.0 toungoo lashio')],set:'japan:burma'});
E('burma1944','war',[1944,1945],'myitkyina','kmt usa japan','stilwell','cef',['The road is won back','反攻緬北'],['Chinese divisions trained and armed in India fight their way back with Stilwell and take Myitkyina in August 1944. Another army crosses the Salween from Yunnan. The two meet in January 1945 and lorries roll into China again.','在印度整訓的中國軍隊隨史迪威反攻，1944 年 8 月攻下密支那，另一支軍隊從雲南強渡怒江。1945 年 1 月兩軍會師，卡車再度開進中國。'],{r:[R('kmt',['Sun Li-jen','孫立人'],'27.3,95.7 26.7,96.2 myitkyina 24.0,97.9'),R('kmt',['Wei Lihuang','衛立煌'],'kunming 25.0,99.0 24.0,97.9')]});
E('famine1942','war',[1942,1943],'luoyang','kmt','','hf',['Famine in Henan','河南大饑荒'],['Drought, locusts, war and the army\'s grain tax together starve Henan. Estimates of the dead run from about 700,000 to three million. When the magazine Time prints Theodore White\'s report in 1943, relief is finally ordered.','旱災、蝗災、戰爭加上軍糧徵收，讓河南陷入饑荒，死亡人數估計從約七十萬到三百萬不等。1943 年《時代》雜誌刊出白修德的報導後，政府才下令賑濟。']);
E('cairo1943','war',{y:1943,m:11,d:27},'chongqing','kmt usa britain','chiang','ca',['Cairo: Taiwan is promised to China','開羅宣言'],['Chiang meets Roosevelt and Churchill as an equal. Their declaration says that Manchuria, Taiwan and the Pescadores shall be restored to the Republic of China and that Korea shall become free.','蔣中正與羅斯福、邱吉爾平起平坐。會後宣言表示，滿洲、臺灣、澎湖應歸還中華民國，朝鮮應獲得自由獨立。'],{unc:['Beijing and many in Taipei treat the declaration as binding on Taiwan\'s status. Others argue it was an unsigned statement of intent, and note that the 1951 San Francisco treaty made Japan give up Taiwan without naming a receiver.','北京與臺灣的許多人認為宣言對臺灣歸屬有拘束力；也有人主張它只是沒有簽署的意向聲明，並指出 1951 年《舊金山和約》只要求日本放棄臺灣，沒有寫明交給誰。']});
E('ichigo1944','war',{y:1944,m:4,d:19},'hengyang','japan kmt','stilwell chiang','ig',['Ichi-Go: Japan\'s last great offensive','一號作戰'],['Half a million Japanese soldiers drive from Henan to Guangxi to open a land route and take American air bases. Hengyang holds out for 47 days. The collapse damages Chiang in American eyes and leaves the countryside to the Communists.','五十萬日軍從河南一路打到廣西，要打通陸路並摧毀美軍機場。衡陽死守四十七天。這場潰敗重創蔣中正在美國心中的形象，也讓共產黨在敵後坐大。'],{r:[R('japan',['Hata Shunroku','畑俊六'],'kaifeng luoyang'),R('japan',['Yokoyama Isamu','橫山勇'],'wuhan changsha hengyang guilin 24.3,109.4')],set:'japan:henan,hunan,guangxi'});
E('victory1945','war',{y:1945,m:8,d:15},'nanjing','kmt japan ussr ccp','chiang','sjw sim',['Victory, and a race for the spoils','抗戰勝利'],['Soviet armies overrun Manchuria from 9 August and Japan surrenders on the 15th. At least 14 million Chinese are dead; many estimates are higher. American ships and planes rush Nationalist troops to the cities while Communists take Rehe and Chahar and march to Manchuria. US forces occupy Japan; Korea is divided at the 38th parallel.','蘇軍 8 月 9 日攻入東北，日本 15 日宣布投降。中國軍民死亡至少一千四百萬，許多估計更高。美國用飛機船艦把國軍送進大城市，共產黨部隊則占領熱河、察哈爾，搶進東北。美軍占領日本，美蘇以北緯 38 度線分占朝鮮，英軍重回緬甸。'],{r:[R('ussr',['Vasilevsky','華西列夫斯基'],'49.6,117.4 45.5,121.5 changchun'),R('ussr',['Meretskov','梅列茨科夫'],'43.8,131.95 harbin'),R('ccp','linb','yanan 39.0,114.2 shanhaiguan jinzhou')],set:'ussr:liaoning,north3,hulun,guandong,korean usa:koreas,japanr britain:burma kmt:jiangsu,anhui,shandong,hubei,guangdong,hainan,jiangxin,henan,hunan,guangxi,hebein,hebeis,suiyuan ccp:rehe,chahar yan:shanxi'});
E('chongqing1945','civil',{y:1945,m:8,d:28},'chongqing','kmt ccp usa','mao chiang zhou marshall','dt mar',['Mao and Chiang drink to peace','重慶談判'],['Mao flies to Chongqing with the American ambassador and talks for 43 days. They sign the Double Tenth Agreement while their armies fight in Shanxi. George Marshall brokers a truce in January 1946 that does not last.','毛澤東在美國大使陪同下飛到重慶，談判四十三天，雙方簽下《雙十協定》，同時軍隊卻在山西交火。1946 年 1 月馬歇爾促成停戰，但維持不久。'],{r:[R('ccp','mao','yanan chongqing')]});
E('taiwan1945','civil',{y:1945,m:10,d:25},'taipei','kmt japan','chenyi','ret',['Taiwan comes under Chinese rule','接收臺灣'],['After fifty years as a Japanese colony, Taiwan is handed to the Republic of China. Chen Yi accepts the surrender in Taipei on behalf of the Allies. Crowds welcome the soldiers; within months inflation, shortages and corruption turn the mood.','臺灣在日本統治五十年後交由中華民國接收，陳儀在臺北代表盟軍受降。民眾夾道歡迎，幾個月後卻因通貨膨脹、物資短缺與官員貪腐而大失所望。'],{r:[R('kmt',['70th Army','第七十軍'],'29.9,121.6 keelung taipei')],set:'kmt:taiwan',unc:['The Republic of China calls 25 October "Retrocession Day". Others call it only a military occupation for the Allies, because Japan gave up sovereignty by treaty in 1952. Beijing also marks the date as a return to China.','中華民國稱 10 月 25 日為「臺灣光復節」；也有人主張當時只是代表盟軍的軍事占領，因為日本到 1952 年條約生效才放棄主權。北京同樣把這天視為臺灣回歸中國。']});
E('civilwar1946','civil',{y:1946,m:6,d:26},'siping','kmt ccp','duyuming linb chiang','ccw mar',['Full civil war','全面內戰'],['When Soviet troops leave Manchuria, Du Yuming beats Lin Biao at Siping and takes Changchun, then halts north of the Songhua under a truce. From June Chiang attacks everywhere with more men and American weapons, and takes back Rehe and Chahar.','蘇軍撤離東北後，杜聿明在四平擊敗林彪、攻下長春，隨後因停戰令停在松花江。6 月起，蔣中正憑兵力優勢與美式裝備全面進攻，奪回熱河與察哈爾，共產黨則守住松花江以北。'],{r:[R('kmt','duyuming','shanhaiguan jinzhou shenyang siping changchun')],set:'kmt:liaoning,rehe,chahar ccp:north3,hulun',works:[W(['Last Speech','〈最後一次的講演〉'],['Wen Yiduo, 15 July 1946','聞一多，1946 年 7 月 15 日'],['The poet denounced the murder of a fellow democrat, Li Gongpu, in Kunming. He was shot dead the same afternoon by Nationalist agents.','詩人在昆明痛斥暗殺民主人士李公樸的凶手，當天下午自己也遭國民黨特務槍殺。'],'人民的力量是要勝利的，真理是永遠存在的。','The strength of the people will win, and truth lives for ever.',ws('聞一多同志不朽的遺言'))]});
E('feb28','civil',{y:1947,m:2,d:28},'taipei','kmt','chenyi','f28',['The February 28 Incident in Taiwan','二二八事件'],['A beating of a cigarette vendor sets off an island-wide rising against Chen Yi\'s corrupt administration. Troops land at Keelung from 8 March and kill thousands, including much of the local elite. Speaking of it is forbidden for forty years.','查緝私菸打傷小販，點燃全島對陳儀腐敗統治的怒火。3 月 8 日起軍隊在基隆登陸鎮壓，數千人遇害，包括許多本地菁英。此後四十年不准談論。'],{r:[R('kmt',['21st Division','整編第二十一師'],'shanghai keelung taipei')],unc:['A 1992 report commissioned by Taiwan\'s cabinet estimated 18,000 to 28,000 dead; other estimates range from under 1,000 to over 30,000. Views differ on how much Chiang himself was responsible.','1992 年行政院委託的研究報告估計死亡一萬八千到二萬八千人，其他估計從不到一千到三萬以上都有。蔣中正本人應負多少責任，看法也不一。']});
E('yanan1947','civil',{y:1947,m:3,d:19},'yanan','kmt ccp','mao peng liubc deng','ccw',['Yan\'an is taken, but the tide turns','延安失守與挺進大別山'],['Hu Zongnan takes the empty Communist capital and Mao leads him a dance through the loess hills. In August Liu Bocheng and Deng Xiaoping cross the Yellow River and strike into the Dabie Mountains, deep behind the Nationalist front. Most of rural Shandong and southern Hebei is in Communist hands.','胡宗南占領空城延安，毛澤東在黃土高原與他周旋。8 月劉伯承、鄧小平渡過黃河，直插國軍後方的大別山。山東與河北南部的農村也大多落入共產黨手中。'],{r:[R('kmt',['Hu Zongnan','胡宗南'],'xian yanan'),R('ccp','liubc','35.6,115.9 34.4,115.6 33.0,115.3 dabie')],set:'kmt:shaanbei ccp:shandong,hebeis'});
E('liaoshen1948','civil',{y:1948,m:9,d:12},'jinzhou','ccp kmt','linb duyuming','ls sc',['Manchuria falls','遼瀋戰役與長春圍城'],['Lin Biao takes Jinzhou and shuts the door on the Nationalist armies in the north-east; 470,000 are lost in 52 days. Changchun had been starved for five months. Civilians trapped between the lines died in very large numbers. In Shaanxi the Communists had retaken Yan\'an in April.','林彪攻下錦州，關上東北國軍的退路，五十二天殲滅四十七萬人。長春此前遭圍困五個月，夾在兩軍之間的平民大量餓死。陝北方面，共軍已在 4 月收復延安。'],{grp:'three',r:[R('ccp','linb','harbin siping jinzhou shenyang')],set:'ccp:liaoning,rehe,shaanbei',unc:['Estimates of civilian deaths in Changchun run from about 120,000 to over 300,000; one historian gives 150,000 to 200,000. Chinese official histories mostly praise the bloodless surrender and say little of the famine.','長春平民死亡估計約十二萬到三十多萬，有史家估為十五萬到二十萬。中國官方史書多強調長春「和平解放」，較少談到饑荒。'],works:[W(['Big River, Big Sea','《大江大海一九四九》'],['Lung Ying-tai, 2009','龍應台，2009 年'],['It compares the silence about Changchun with the memorials to other sieges. The book is banned in mainland China.','書中拿長春的沉默與其他圍城的紀念相比。此書在中國大陸遭禁。'],null,null,'https://en.wikipedia.org/wiki/Lung_Ying-tai')]});
E('huaihai1948','civil',{y:1948,m:11,d:6},'xuzhou','ccp kmt','duyuming deng liubc','hh',['Huaihai: the decisive battle','淮海戰役（徐蚌會戰）'],['Some 600,000 Communist soldiers, fed by millions of peasants with wheelbarrows, surround and destroy a larger Nationalist army around Xuzhou in 65 days. The way to the Yangtze lies open. Chiang steps down in January.','約六十萬解放軍，靠數百萬民工推著小車運糧，在六十五天內圍殲徐州一帶兵力更多的國軍。通往長江的路打開了，蔣中正於 1 月宣布引退。'],{grp:'three',r:[R('ccp',['Su Yu','粟裕'],'jinan 34.3,118.3 xuzhou'),R('ccp','liubc','zhengzhou 34.4,115.6 shuangdui'),R('kmt','duyuming','xuzhou 33.95,116.4')],set:'ccp:henan,yimeng,anhui'});
E('pingjin1949','civil',{y:1949,m:1,d:31},'beijing','ccp kmt','fuzy linb','pj',['Beiping opens its gates','平津戰役'],['Lin Biao\'s army storms Tianjin in 29 hours. Fu Zuoyi, whose own daughter was a secret Communist, then hands over Beiping without a fight. The old city is saved, and Chahar has fallen too.','林彪部隊以二十九小時攻下天津。女兒是地下黨員的傅作義隨後不戰交出北平，古城得以保全，察哈爾也已易手。'],{grp:'three',r:[R('ccp','linb','shenyang 40.6,118.5 tianjin beijing')],set:'ccp:hebein,chahar'});
E('yangtze1949','civil',{y:1949,m:4,d:21},'nanjing','ccp kmt britain','liru deng liubc','yc',['Across the Yangtze','渡江戰役'],['Acting president Li Zongren refuses the terms, and a million men cross the Yangtze in wooden boats. Nanjing falls on 23 April, Taiyuan the next day and Shanghai in May; other columns take the north-west and Fujian by September. The British frigate Amethyst is shelled and trapped.','代總統李宗仁拒絕中共條件，百萬大軍乘木船渡江。南京 4 月 23 日易手，太原次日陷落，上海在 5 月失守，9 月前西北各省與福建也相繼易手。英國軍艦紫石英號遭砲擊受困。'],{r:[R('ccp','liubc','31.6,117.9 nanjing hangzhou'),R('ccp',['Chen Yi (marshal)','陳毅'],'32.4,119.4 shanghai'),R('ccp','linb','wuhan changsha')],set:'ccp:jiangsu,zhejiang,jiangxin,jiangxis,hubei,hunan,fujian,shaanxi,gansu,ningxia,qinghai,shanxi'});
E('prc1949','civil',{y:1949,m:10,d:1},'beijing','ccp','mao zhou zhude','pp',['The People\'s Republic is proclaimed','中華人民共和國成立'],['Mao speaks from the gate of Tiananmen. The new government holds the north, the east and the centre; the garrisons of Suiyuan and Xinjiang have just changed sides, and Guangzhou falls on 14 October. The Soviet Union recognises it the next day.','毛澤東在天安門城樓上宣布中央人民政府成立。新政權已掌握華北、華東與華中，綏遠與新疆守軍 9 月通電投共，廣州在 10 月 14 日易手。蘇聯次日承認。'],{r:[R('ccp','linb','changsha hengyang guangzhou'),R('ccp',['Wang Zhen','王震'],'39.75,98.5 43.8,87.6')],set:'ccp:guangdong,ili,tarim,alxa,suiyuan'});
E('taiwan1949','civil',{y:1949,m:12,d:7},'taipei','kmt ccp','chiang yanxs','rt ccw',['The government moves to Taiwan','政府遷臺'],['From Guangzhou to Chongqing to Chengdu, then Taipei: the Nationalist government crosses the strait with the gold reserve, the palace treasures and between one and two million people. The rulers of Yunnan and Xikang change sides in December. No peace treaty has ever ended the civil war.','政府從廣州、重慶、成都一路撤到臺北，帶走黃金、故宮文物，以及一百多萬到兩百萬軍民。雲南盧漢、西康劉文輝在 12 月倒戈。國共內戰至今沒有簽訂和平協定。'],{r:[R('kmt','chiang','guangzhou chongqing chengdu 24.5,113.0 taipei'),R('ccp',['Liu Bocheng and Deng Xiaoping','劉伯承、鄧小平'],'28.5,109.5 chongqing chengdu')],set:'ccp:sichuan,guizhou,yunnan,guangxi,xikang,hubeiw',works:[W(['Taipei People','《臺北人》'],['Pai Hsien-yung, 1971','白先勇，1971 年'],['Stories of generals, dancers and maids who lost a world and grow old in Taipei. The author is the son of Bai Chongxi.','寫失去故土的將軍、舞女、僕人在臺北老去。作者是白崇禧之子。'],null,null,'https://en.wikipedia.org/wiki/Pai_Hsien-yung')]});
A.events.forEach(e=>{if(e.date.y2===e.date.y)delete e.date.y2;});
const idx=['yuan','warlord','nanjing','war','civil'];A.events.sort((a,b)=>idx.indexOf(a.ph)-idx.indexOf(b.ph)||a.date.y-b.date.y||(a.date.m||1)-(b.date.m||1)||(a.date.d||1)-(b.date.d||1));
A.intro=[['The republic of 1912 promised elections and got generals. This atlas follows the breakup into cliques, the two parties that tried to put China together again, eight years of war with Japan and the civil war that decided who would rule.','1912 年的民國承諾選舉，換來的卻是軍人。這張地圖從軍閥割據開始，看兩個政黨如何各自嘗試重新統一中國，歷經八年抗戰，最後以內戰決定由誰掌權。'],['Many of these events are still argued over. The yellow boxes say who claims what.','其中許多事件至今仍有爭論，黃色框說明誰主張什麼。']];
A.caveats=[['Neighbouring lands such as Korea, Japan, Burma and Indochina are shown only as background and do not follow every change there.','朝鮮、日本、緬甸、印度支那等鄰地只作背景，不會逐一呈現當地的變化。'],['Warlord borders changed almost monthly. The map gives one colour per province or part of a province and shows only the main shifts.','軍閥地盤幾乎月月變動。地圖以省或半省為單位各給一個顏色，只呈現主要變化。'],['Japan mostly held cities and railways; much of the countryside coloured as occupied was contested or run by guerrillas.','日軍多半只控制城市與鐵路線，標示為占領區的農村常處於拉鋸或由游擊隊掌握。'],['Casualty figures come from different sides and vary widely. Ranges are given where possible.','傷亡數字出自不同陣營，差距很大，盡量列出範圍。'],['Quotations are from the original Chinese texts; English versions are this atlas\'s own.','引文取自中文原文，英譯為本圖自譯。']];
A.power={title:['Why did the Nationalists lose?','國民黨為什麼會輸？'],body:[['In 1946 Chiang had more than three times as many regular soldiers, the cities and American aid. Three years later he had an island. Historians point to the ruin left by the war with Japan, runaway inflation, corruption, armies that did not trust each other, and land reform that gave poor peasants a reason to fight for the other side.','1946 年蔣中正的兵力約為對手的三倍以上，握有大城市與美援，三年後只剩一座島。史家常舉的原因包括：抗戰耗盡國力、惡性通貨膨脹、貪腐、軍隊派系互不信任，以及土地改革讓貧農願意替對方打仗。'],['Others stress outside help: the Soviet army handed the Communists time, space and captured Japanese weapons in Manchuria, while Washington pressed for a truce in 1946.','也有人強調外力：蘇軍在東北給了共產黨時間、空間與日軍留下的武器，美國則在 1946 年施壓停戰。']]};
