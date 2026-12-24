const SJ=['Records of the Grand Historian (Shiji)','《史記》'],SMQ=['Sima Qian, c. 91 BC','司馬遷，約西元前 91 年'];
const ZZ=['Zuo Tradition (Zuozhuan)','《左傳》'],ZQM=['Traditionally Zuo Qiuming, compiled about the 4th century BC','傳為左丘明，約西元前四世紀成書'];
const SHU=['Book of Documents (Shangshu)','《尚書》'],SHA=['Early documents, edited over centuries','上古文獻，歷代編輯而成'];
const SHI=['Classic of Poetry (Shijing)','《詩經》'],SIA=['Anonymous songs, about the 11th to 7th centuries BC','佚名詩歌，約西元前十一至七世紀'];
const LY=['Analects','《論語》'],LYA=['Disciples of Confucius','孔子弟子及再傳弟子輯錄'];
const GY=['Discourses of the States (Guoyu)','《國語》'],GYA=['Compiled about the 5th to 4th centuries BC','約西元前五至四世紀編成'];
const JN=['Bamboo Annals (current text)','《竹書紀年》（今本）'],JNA=['Chronicle of Wei, found in a tomb in the 3rd century; the surviving text is partly a later reconstruction','魏國史書，西晉時從墓中出土；今本夾雜後人重編內容'];
const DZ=['Chronicles of the Eastern Zhou Kingdoms','《東周列國志》'],DZA=['Feng Menglong, revised by Cai Yuanfang, 17th to 18th century','馮夢龍改編、蔡元放修訂，十七至十八世紀'];
A.meta={id:'shangzhou',title:['Shang and Zhou Atlas','商周地圖'],short:['Shang and Zhou','商周'],sub:['From the first bronze cities to the eve of the Warring States (c. 1750–404 BC): oracle bones, bronze inscriptions and early chronicles, checked against the later legends','從最早的青銅城市到戰國前夕（約西元前 1750–404）：以甲骨、金文、考古與早期史書為主，對照後世傳說'],accent:'#4f6f52'};
A.map={geo:'china',bbox:[19,43.6,97,127],gridStep:5,focusSpan:[6,8],views:{all:{n:['All','全圖'],bbox:[21,43,101,125]},central:{n:['Central Plains','中原'],bbox:[32,39,106,120]},east:{n:['Yangtze and the east','江淮與東方'],bbox:[28,38,109,123]}},
labels:[{ll:[38.9,120.0],n:['Bohai Sea','渤海'],k:'sea'},{ll:[35,123],n:['Yellow Sea','黃海'],k:'sea'},{ll:[28.6,124],n:['East China Sea','東海'],k:'sea'},{ll:[20.4,115],n:['South China Sea','南海'],k:'sea'},{ll:[30.25,116.6],n:['Yangtze','長江'],k:'river'},{ll:[37.0,110.6],n:['Yellow River','黃河'],k:'river'},{ll:[32.6,110.9],n:['Han River','漢水'],k:'river'}]};
A.traditions={hist:{n:['History','史實'],short:['History','史實'],c:'#2f6f8f',d:['Built first on evidence of the time: excavated cities, oracle bones and bronze inscriptions, then the Spring and Autumn Annals and the Zuo Tradition. What later famous works say is shown separately.','優先採用當時留下的證據：考古城址、甲骨文、青銅器銘文，其次是《春秋》與《左傳》。後世名著的說法另外列出。']}};
A.phases=[{id:'early',c:'#a3842c',n:['The first bronze states','青銅初期與早商'],span:['c. 1750–1300 BC','約前 1750–1300']},{id:'yin',c:'#b5532d',n:['Shang at Anyang','殷墟時代'],span:['c. 1250–1046 BC','約前 1250–1046']},{id:'west',c:'#4f6f52',n:['Western Zhou','西周'],span:['1046–771 BC','前 1046–771']},{id:'lords',c:'#3d6fb0',n:['The king loses his grip','東遷與王權衰落'],span:['770–685 BC','前 770–685']},{id:'hegemon',c:'#8a5a9e',n:['The age of hegemons','諸侯爭霸'],span:['684–546 BC','前 684–546']},{id:'wuyue',c:'#1d8a8a',n:['Wu, Yue and Confucius','吳越興亡與孔子'],span:['536–473 BC','前 536–473']},{id:'end',c:'#c0452f',n:['The fall of Jin','晉國裂解'],span:['455–453 BC','前 455–453']},{id:'eve',c:'#6d7a2f',n:['Eve of the Warring States','戰國前夕'],span:['447–404 BC','前 447–404']}];
A.groups={muye:['Fall of the Shang','武王伐紂'],guards:['War in the East','周公東征'],fall771:['Fall of the Western Zhou','西周滅亡'],chengpu:['Chengpu','城濮之戰'],boju:['Wu against Chu','吳師入郢'],jinyang:['Siege of Jinyang','晉陽之戰']};
F(`xia #b89b5e 夏 | Erlitou (the traditional Xia) | 二里頭（傳統上的夏） | Erlitou / Xia | 二里頭／夏
shang #a8452e 商 | Shang kings | 商王（商） | Shang | 商
zhou #c9a227 周 | Zhou kings | 周王（周） | Zhou | 周
east #6f8f7f 夷 | Eastern Yi and Huai peoples | 東夷、淮夷 | Eastern Yi | 東夷
nomad #8f8f7a 戎 | Rong, Di and northern peoples | 戎、狄與北方諸部 | Rong and Di | 戎狄
local #b9b0a0 | Local cultures and small states | 各地文化與小國 | Local cultures | 各地文化
bashu #7f9a4a 蜀 | Shu and Ba (Sichuan) | 蜀、巴 | Shu and Ba | 蜀、巴
lu #5f8fa8 魯 | Lu | 魯
qi #7a4fa3 齊 | Qi | 齊
yan #2f7fa8 燕 | Yan | 燕
wey #9c6b8f 衛 | Wey | 衛
song #8c7355 宋 | Song | 宋
zheng #5c8a3a 鄭 | Zheng | 鄭
jin #3f5fa8 晉 | Jin | 晉
qin #3a3a3a 秦 | Qin | 秦
chu #c2553f 楚 | Chu | 楚
wu #2e9a7a 吳 | Wu | 吳
yue #3a8a9a 越 | Yue | 越
trio #b8860b 三家 | Zhao, Wei and Han families | 趙、魏、韓三家 | Zhao, Wei, Han | 三家`);
REG(`zhouyuan local 0.9 34.5,107.6 34.6,107.2 34.4,108.1 35.0,107.6 | Zhouyuan (Qishan) | 周原（岐山）
guanzhong local 1.0 34.3,109.0 34.4,109.6 34.1,108.6 35.0,109.0 | Guanzhong | 關中
longxi nomad 1.1 34.7,105.2 34.6,105.8 35.0,104.4 | Longxi | 隴西
beidi nomad 1.4 36.0,107.4 35.7,107.6 36.4,106.3 37.1,107.6 | Northern Rong lands | 北方戎地
shaanbei nomad 1.4 37.0,109.7 36.4,109.4 37.8,110.3 | Northern Shaanxi | 陝北
hanzhong local 0.9 33.0,107.3 32.9,108.0 32.7,109.0 | Hanzhong | 漢中
shu bashu 1.4 30.7,104.2 30.99,104.2 31.5,104.8 29.6,103.7 32.2,105.6 | Shu | 蜀
ba bashu 1.4 30.2,106.8 29.6,106.5 30.8,106.1 31.0,107.7 30.8,109.0 | Ba | 巴
yiluo xia 0.7 34.6,112.4 34.7,112.7 34.4,111.8 34.7,111.4 | Yi and Luo valleys | 伊洛
hedong xia 0.9 35.2,111.1 35.0,110.9 35.6,111.0 | Southern Shanxi | 晉南
jinnan local 0.8 36.0,111.8 35.8,111.6 36.5,111.7 | Fen valley (Jin) | 汾水中游（晉）
taiyuan nomad 1.2 37.8,112.5 37.4,112.2 38.4,112.8 38.0,111.5 | Taiyuan basin | 太原盆地
shangdang nomad 0.9 36.3,112.9 36.2,113.1 35.7,112.8 36.8,113.1 | Shangdang | 上黨
zhengreg xia 0.7 34.4,113.7 34.7,113.6 34.1,113.6 34.4,114.2 | Zhengzhou and Xinzheng | 鄭州、新鄭
henei local 0.8 36.0,114.3 36.1,114.4 35.6,114.2 35.3,113.4 | Anyang and Qi | 安陽、淇縣
weireg local 0.7 35.4,115.1 35.7,115.1 35.1,115.4 | Puyang and Cao | 濮陽、曹
songreg shang 0.9 34.4,115.6 34.4,116.2 34.0,115.2 34.0,116.6 | Shangqiu (Song) | 商丘（宋）
xinghebei local 1.2 37.2,114.7 37.0,114.5 38.0,114.9 37.6,115.8 | Southern Hebei | 冀南
zhongsreg nomad 0.7 38.3,114.6 38.4,114.4 38.3,115.0 | Zhongshan | 中山
yanreg local 1.4 39.6,116.3 39.9,116.4 39.0,115.8 38.8,117.0 40.0,118.0 | Yan | 燕地
dai nomad 1.2 40.0,114.0 39.6,113.0 40.7,114.8 | Dai | 代
lureg east 0.7 35.5,117.0 35.6,116.8 35.3,117.6 | Qufu (Yan, later Lu) | 曲阜（奄，後為魯）
qireg east 1.2 36.7,118.0 36.8,118.4 36.6,117.0 37.4,117.4 36.1,118.4 | Linzi and Jinan | 臨淄、濟南
jiaodong east 1.3 36.9,120.6 36.6,120.2 37.4,121.3 35.8,119.3 | Shandong peninsula | 膠東
xureg east 1.0 34.1,117.8 34.3,117.3 33.7,118.4 34.8,118.4 | Xu | 徐
huaireg east 1.1 32.7,117.0 32.6,116.4 32.0,117.3 33.2,117.0 33.0,118.4 | Huai valley | 淮河流域
chencai local 0.8 33.6,114.7 33.7,114.9 33.0,114.4 32.5,114.9 | Chen and Cai | 陳、蔡
nanyang local 0.9 32.9,112.5 33.0,112.6 32.3,112.6 33.3,111.8 | Nanyang | 南陽
sui local 0.8 31.7,113.4 31.6,112.4 32.0,112.2 | Sui and the Han valley | 隨與漢水諸國
yingreg local 1.2 30.5,112.0 30.4,112.2 31.0,111.6 30.0,111.6 | Jiang-Han plain | 江漢平原
eastchu local 1.1 30.7,114.3 30.7,114.4 30.4,115.0 31.1,114.9 | Panlongcheng | 盤龍城一帶
hunan local 1.6 27.8,112.7 28.2,112.9 26.9,112.6 29.0,111.7 | Hunan | 湖南
jiangxi local 1.4 28.0,115.4 28.1,115.5 28.8,116.0 27.2,115.0 | Gan valley | 贛江流域
wureg local 1.0 31.4,120.3 31.3,120.6 31.9,119.6 31.8,118.9 | Wu | 吳
hanjiang east 0.8 32.5,119.6 32.4,119.4 33.0,119.5 33.5,119.3 | Yangzhou and Huai'an | 揚州、淮安
yuereg local 1.2 29.9,120.6 30.0,120.6 29.3,119.8 28.9,121.0 | Yue | 越
minyue local 1.6 26.6,118.6 26.1,119.3 27.2,118.0 25.0,118.3 | Fujian | 福建
lingnan local 2.0 23.4,111.6 23.1,113.3 23.5,111.0 24.9,110.3 22.8,108.3 24.0,115.6 21.5,110.3 | Lingnan | 嶺南
ordos nomad 1.7 39.5,108.8 39.6,109.4 39.0,107.8 40.6,107.6 | Ordos | 鄂爾多斯
liao nomad 1.7 41.2,120.6 41.3,123.0 41.2,119.4 42.0,118.8 40.4,122.7 | Liao River lands | 遼河流域`);
SITE(`erlitou 34.70,112.69 city | Erlitou | 二里頭 | Yanshi, Luoyang | 今河南洛陽偃師
mingtiao 35.1,111.0 battle ~ | Mingtiao | 鳴條 | Usually placed near Yuncheng, Shanxi | 多認為在今山西運城一帶
zhengzhou 34.75,113.68 city | Zhengzhou Shang City | 鄭州商城
panlong 30.70,114.27 city | Panlongcheng | 盤龍城 | Huangpi, Wuhan | 今武漢黃陂
yin 36.13,114.32 city | Yin (Yinxu) | 殷（殷墟） | Anyang, Henan | 今河南安陽
sanxingdui 30.99,104.20 city | Sanxingdui | 三星堆 | Guanghan, Sichuan | 今四川廣漢
tufang 38.6,112.4 battle ~ | Northern enemies of the Shang | 商朝北方諸方國 | Northern Shanxi | 今山西北部一帶
qishan 34.48,107.85 city | Zhouyuan | 周原 | Qishan and Fufeng, Shaanxi | 今陝西岐山、扶風
youli 35.93,114.35 city ~ | Youli | 羑里 | Tangyin, Henan | 今河南湯陰
fenghao 34.21,108.73 city | Feng and Hao | 豐、鎬 | Southwest of Xi'an | 今西安西南
mengjin 34.83,112.55 city ~ | Mengjin ford | 孟津 | North of Luoyang | 今洛陽北方黃河渡口
muye 35.4,114.0 battle ~ | Muye | 牧野 | Near Xinxiang, Henan | 今河南新鄉一帶
chaoge 35.60,114.20 city | Zhaoge | 朝歌 | Qi County, Henan | 今河南淇縣
yanqufu 35.60,117.00 city | Qufu | 曲阜 | Qufu, Shandong | 今山東曲阜
linzi 36.82,118.31 city | Linzi | 臨淄 | Zibo, Shandong | 今山東淄博
yancity 39.66,116.04 city | Yan (Liulihe) | 燕（琉璃河） | Fangshan, Beijing | 今北京房山
luoyi 34.67,112.44 city | Luoyi (Chengzhou) | 洛邑（成周） | Luoyang, Henan | 今河南洛陽
shangqiu 34.38,115.62 city | Shangqiu | 商丘
hanriver 31.9,112.3 battle ~ | Han River | 漢水 | Near Xiangyang, Hubei | 今湖北襄陽一帶
guilin 37.4,107.2 battle ~ | Lands of the Quanrong | 犬戎之地 | Around the Shaanxi–Gansu–Ningxia border | 陝甘寧交界一帶
zhi 36.40,111.72 city ~ | Zhi | 彘 | Huozhou, Shanxi | 今山西霍州
taiyuan2 36.0,106.3 battle ~ | "Great Plain" (Dayuan) | 大原 | Usually placed near Guyuan, Ningxia | 多認為在今寧夏固原一帶
lishan 34.36,109.25 battle | Mount Li | 驪山 | Lintong, Xi'an | 今西安臨潼
xinzheng 34.40,113.73 city | Xinzheng (Zheng) | 新鄭（鄭）
yan22 34.1,114.1 city ~ | Yan (Zheng) | 鄢 | Yanling, Henan | 今河南鄢陵一帶
xuge 34.2,113.8 battle ~ | Xuge | 繻葛 | Near Changge, Henan | 今河南長葛一帶
ying 30.42,112.18 city | Ying | 郢 | Jingzhou, Hubei | 今湖北荊州
suicity 31.72,113.37 city | Sui (Zeng) | 隨（曾） | Suizhou, Hubei | 今湖北隨州
changshao 36.2,117.6 battle ~ | Changshao | 長勺 | Near Laiwu, Shandong | 今山東萊蕪一帶
jian 37.0,114.5 city | Xing | 邢 | Xingtai, Hebei | 今河北邢台
shaoling 33.6,114.0 city | Shaoling | 召陵 | Luohe, Henan | 今河南漯河
kuiqiu 34.8,115.1 city ~ | Kuiqiu | 葵丘 | Near Lankao or Minquan, Henan | 今河南蘭考、民權一帶
guo 34.78,111.18 city | Guo | 虢 | Sanmenxia, Henan | 今河南三門峽
jiang 35.72,111.55 city | Jiang (Jin capital) | 絳（晉都） | Yicheng, Shanxi | 今山西翼城一帶
hong 34.1,115.3 battle ~ | Hong River | 泓水 | Zhecheng, Henan | 今河南柘城一帶
chengpu 35.55,115.45 battle ~ | Chengpu | 城濮 | Usually placed at Juancheng, Shandong | 多認為在今山東鄄城
xiao 34.72,111.35 battle | Xiao (Mount Xiao) | 殽 | East of Sanmenxia, Henan | 今河南三門峽東
yong 34.52,107.38 city | Yong (Qin capital) | 雍（秦都） | Fengxiang, Shaanxi | 今陝西鳳翔
bi 34.85,113.55 battle ~ | Bi | 邲 | Near Zhengzhou, Henan | 今河南鄭州一帶
an 36.7,116.95 battle ~ | An | 鞌 | Jinan, Shandong | 今山東濟南
yanling 34.05,114.2 battle | Yanling | 鄢陵
wucity 31.30,120.62 city | Gusu (Wu) | 姑蘇（吳都） | Suzhou | 今蘇州
xintian 35.62,111.35 city | Xintian (Jin capital) | 新田（晉都） | Houma, Shanxi | 今山西侯馬
boju 31.2,115.0 battle ~ | Boju | 柏舉 | Near Macheng, Hubei | 今湖北麻城一帶
jiagu 36.4,117.6 city ~ | Jiagu | 夾谷 | Usually placed near Laiwu, Shandong | 多認為在今山東萊蕪一帶
zuili 30.75,120.7 battle ~ | Zuili | 檇李 | Near Jiaxing, Zhejiang | 今浙江嘉興一帶
fujiao 31.1,120.35 battle ~ | Fujiao | 夫椒 | Around Lake Tai | 太湖一帶，地點有爭議
kuaiji 29.98,120.59 city | Kuaiji | 會稽 | Shaoxing, Zhejiang | 今浙江紹興
hancity 32.42,119.43 city | Han (canal head) | 邗（邗溝起點） | Yangzhou, Jiangsu | 今江蘇揚州
huangchi 35.0,114.4 city ~ | Huangchi | 黃池 | Fengqiu, Henan | 今河南封丘
jinyang 37.72,112.48 battle | Jinyang | 晉陽 | Taiyuan, Shanxi | 今山西太原
xiacai 32.75,116.70 city ~ | Xiacai (last capital of Cai) | 下蔡（州來） | Fengtai, Anhui | 今安徽鳳臺
jucity 35.58,118.83 city | Ju | 莒 | Ju County, Shandong | 今山東莒縣
anyi 35.14,111.22 city | Anyi (Wei capital) | 安邑（魏都） | Xia County, Shanxi | 今山西夏縣
yecity 36.33,114.55 city | Ye | 鄴 | Linzhang, Hebei | 今河北臨漳
shaoliang 35.45,110.40 city | Shaoliang | 少梁 | Hancheng, Shaanxi | 今陝西韓城
gucity 38.25,114.9 city ~ | Gu (Zhongshan) | 顧（中山都城） | Dingzhou, Hebei | 今河北定州一帶
linqiu 35.75,115.85 battle ~ | Linqiu | 廩丘 | Near Yuncheng, Shandong | 今山東鄆城一帶
pingyin 36.25,116.45 battle ~ | Pingyin and the wall of Qi | 平陰、齊長城 | Near Changqing, Jinan | 今山東濟南長清一帶`);
WHO(`tang shang c. 16th c. BC | Tang of Shang | 商湯 | Founder of the Shang dynasty; called Da Yi on the oracle bones | 商朝開國君主，甲骨文稱「大乙」
wuding shang died c. 1192 BC | Wu Ding | 武丁 | First king whose own records survive | 第一位留下當時紀錄的商王
fuhao shang died c. 1200 BC | Fu Hao | 婦好 | Queen, priestess and commander whose tomb was found intact in 1976 | 武丁之妻，主持祭祀也領兵作戰，1976 年墓葬完整出土
dixin shang died c. 1046 BC | Di Xin (King Zhou of Shang) | 帝辛（商紂王） | Last Shang king | 商朝末代君王
wugeng shang 11th c. BC | Wu Geng | 武庚 | Di Xin's son, left to rule the Shang people | 帝辛之子，受命管理殷商遺民
wen zhou died c. 1050 BC | King Wen of Zhou | 周文王 | Built up Zhou in the west | 在西方壯大周國
wu zhou died c. 1043 BC | King Wu of Zhou | 周武王 | Victor of Muye | 牧野之戰的勝利者
jiangziya qi 11th c. BC | Lü Shang (Jiang Ziya) | 呂尚（姜子牙） | Zhou commander, first lord of Qi | 周軍統帥，齊國始封君
zhougong zhou 11th c. BC | Duke of Zhou | 周公旦 | Regent who won the east and founded Chengzhou | 攝政，平定東方、營建成周
cheng zhou reigned c. 1042–1021 BC | King Cheng of Zhou | 周成王 | Second Zhou king | 西周第二位君王
zhao zhou reigned c. 977–957 BC | King Zhao of Zhou | 周昭王 | Died on campaign in the south | 南征時身亡
mu zhou reigned c. 956–918 BC | King Mu of Zhou | 周穆王 | Restless campaigner, hero of travel legends | 四處征行，後成為遠遊傳說的主角
li zhou died 828 BC | King Li of Zhou | 周厲王 | Driven out by the people of the capital | 被國人趕出都城
xuan zhou reigned 827–782 BC | King Xuan of Zhou | 周宣王 | Tried to restore Zhou power | 力圖重振王室
you zhou reigned 781–771 BC | King You of Zhou | 周幽王 | Last king of the Western Zhou | 西周末代君王
baosi zhou 8th c. BC | Bao Si | 褒姒 | King You's consort, blamed by later legend | 幽王寵妃，後世傳說歸咎於她
ping zhou died 720 BC | King Ping of Zhou | 周平王 | First king at Luoyang | 東遷後第一位周王
zhengzhuang zheng 757–701 BC | Duke Zhuang of Zheng | 鄭莊公 | Defeated the king's own army | 擊敗周王的軍隊
chuwu chu reigned 740–690 BC | King Wu of Chu | 楚武王 | First lasting king of Chu | 楚國正式稱王的君主
qihuan qi died 643 BC | Duke Huan of Qi | 齊桓公 | First of the hegemons | 春秋首霸
guanzhong qi c. 720–645 BC | Guan Zhong | 管仲 | Chancellor who made Qi rich and strong | 使齊國富強的宰相
caogui lu 7th c. BC | Cao Gui | 曹劌 | Commoner who advised Lu at Changshao | 長勺之戰替魯國出謀的平民
songxiang song died 637 BC | Duke Xiang of Song | 宋襄公 | Would not strike an unready enemy | 不肯趁敵未列陣時出擊
jinxian jin died 651 BC | Duke Xian of Jin | 晉獻公 | Doubled Jin's territory | 使晉國疆土大增
jinwen jin 697–628 BC | Duke Wen of Jin (Chong'er) | 晉文公（重耳） | Exile who became hegemon | 流亡十九年後稱霸
ziyu chu died 632 BC | Cheng Dechen (Ziyu) | 成得臣（子玉） | Chu commander at Chengpu | 城濮之戰楚軍主帥
qinmu qin died 621 BC | Duke Mu of Qin | 秦穆公 | Beaten in the east, he turned west | 東進受挫後轉而經營西方
chuzhuang chu died 591 BC | King Zhuang of Chu | 楚莊王 | Hegemon from the south | 來自南方的霸主
xike jin died 587 BC | Xi Ke | 郤克 | Jin commander at An | 鞌之戰晉軍主帥
zichan zheng died 522 BC | Zichan | 子產 | Zheng statesman who published the law | 鑄刑書、公布法律的鄭國執政
wuzixu wu died 484 BC | Wu Zixu | 伍子胥 | Exile from Chu who served Wu | 投奔吳國的楚國流亡者
sunwu wu 6th–5th c. BC | Sun Wu (Sun Tzu) | 孫武（孫子） | Traditional author of the Art of War | 傳統上《孫子兵法》的作者
helu wu died 496 BC | King Helü of Wu | 吳王闔閭 | Took the Chu capital | 攻入楚國都城
fuchai wu died 473 BC | King Fuchai of Wu | 吳王夫差 | Beat Yue, then lost everything to it | 先勝越國，後為越所滅
goujian yue died 465 BC | King Goujian of Yue | 越王句踐 | Survived defeat and destroyed Wu | 忍辱復國，終滅吳國
kongzi lu 551–479 BC | Confucius | 孔子 | Teacher and minister of Lu | 魯國的教師與官員
huichu chu died 432 BC | King Hui of Chu | 楚惠王 | Swallowed Cai and Qi (杞) | 滅蔡、滅杞
jianchu chu died 408 BC | King Jian of Chu | 楚簡王 | Swallowed Ju | 滅莒
mozi lu c. 470–391 BC | Mozi | 墨子 | Thinker who opposed wars of attack | 主張兼愛、非攻的思想家
lubang lu c. 507–444 BC | Lu Ban (Gongshu Ban) | 公輸盤（魯班） | Master craftsman | 著名工匠
yizeng local died c. 433 BC | Marquis Yi of Zeng | 曾侯乙 | Buried with 65 bronze bells | 以六十五件編鐘陪葬
weiwen trio died 396 BC | Marquess Wen of Wei | 魏斯（魏文侯） | Made Wei the first great power of the new age | 使魏國率先強盛
likui trio 455–395 BC | Li Kui | 李悝 | Reformer of Wei | 魏國變法者
ximen trio 5th century BC | Ximen Bao | 西門豹 | Governor of Ye | 鄴縣縣令
wuqi trio 440–381 BC | Wu Qi | 吳起 | General who held Hexi for Wei | 為魏國守西河的名將
yueyang trio 5th century BC | Yue Yang | 樂羊 | Conqueror of Zhongshan | 攻取中山的魏將
zhiyao jin died 453 BC | Zhi Yao (Zhi Bo) | 智瑤（智伯） | Strongest of Jin's great nobles | 晉國最強的卿族首領
zhaowuxu trio died 425 BC | Zhao Wuxu (Zhao Xiangzi) | 趙無恤（趙襄子） | Held Jinyang against flood and hunger | 在水淹與飢餓中守住晉陽`);
SRC(`el Erlitou culture | 二里頭文化
mt Battle of Mingtiao | 鳴條之戰
tg Tang of Shang | 商湯
zs Zhengzhou Shang City | 鄭州商城
pl Panlongcheng | 盤龍城
yx Yinxu | 殷墟
pg Pan Geng | 盤庚
wd Wu Ding | 武丁
fh Fu Hao | 婦好
tf Tomb of Fu Hao | 婦好墓
ob Oracle bone | 甲骨
sx Sanxingdui | 三星堆
kw King Wen of Zhou | 周文王
dx Di Xin | 帝辛
my Battle of Muye | 牧野之戰
tr Rebellion of the Three Guards | 三監之亂
dz Duke of Zhou | 周公
he He zun | 何尊
fj Fengjian | 封建制度
sd Shang dynasty | 商朝
zd Western Zhou | 西周
kk King Kang of Zhou | 周康王
zh King Zhao of Zhou | 周昭王
mu King Mu of Zhou | 周穆王
gh Gonghe Regency | 共和行政
xy Xianyun | 獫狁
yo King You of Zhou | 周幽王
bs Bao Si | 褒姒
sa Spring and Autumn period | 春秋時代
zz Duke Zhuang of Zheng | 鄭莊公
xg Battle of Xuge | 繻葛之戰
cw King Wu of Chu | 楚武王
cs Battle of Changshao | 長勺之戰
qh Duke Huan of Qi | 齊桓公
gz Guan Zhong | 管仲
sg Duke Xiang of Song | 宋襄公
jx Duke Xian of Jin | 晉獻公
jw Duke Wen of Jin | 晉文公
cp Battle of Chengpu | 城濮之戰
yo2 Battle of Xiao | 殽之戰
qm Duke Mu of Qin | 秦穆公
cz King Zhuang of Chu | 楚莊王
bi Battle of Bi | 邲之戰
an Battle of An | 鞌之戰
yl Battle of Yanling | 鄢陵之戰
zc Zichan | 子產
ws Wu (state) | 吳國
bj Battle of Boju | 柏舉之戰
st Sun Tzu | 孫子
cf Confucius | 孔子
gj Goujian | 句踐
fc Fuchai of Wu | 夫差
jy Battle of Jinyang | 晉陽之戰
ji Partition of Jin | 三家分晉
hc King Hui of Chu | 楚惠王
ca Cai (state) | 蔡國
ju Ju (state) | 莒國
mz Mozi | 墨子
lb Lu Ban | 魯班
zt Tomb of Marquis Yi of Zeng | 曾侯乙墓
yj Duke You of Jin | 晉幽公
wn Marquess Wen of Wei | 魏文侯
lk Li Kui (legalist) | 李悝
xm Ximen Bao | 西門豹
wq Wu Qi | 吳起
zg Zhongshan (state) | 中山國
gw Great Wall of Qi | 齊長城
wl King Weilie of Zhou | 周威烈王
x1 Daxinzhuang | 大辛莊遺址
x2 https://zh.wikipedia.org/wiki/%E5%8F%B0%E8%A5%BF%E9%81%97%E5%9D%80 | Chinese Wikipedia: 台西遺址 | 台西遺址（中文維基百科）
x3 Chu (state) | 楚國
x4 E (state) | 鄂國
x5 Zheng (state) | 鄭國
x6 Deng (state) | 鄧國
x7 Shen (state) | 申國
x8 https://zh.wikisource.org/wiki/%E6%98%A5%E7%A7%8B%E5%B7%A6%E6%B0%8F%E5%82%B3/%E5%83%96%E5%85%AC | Zuo zhuan, Duke Xi (Chinese text) | 《左傳》僖公
x9 https://zh.wikisource.org/wiki/%E5%8F%B2%E8%A8%98/%E5%8D%B7039 | Records of the Grand Historian, ch. 39 (Chinese text) | 《史記》卷39 晉世家
x10 https://zh.wikisource.org/wiki/%E6%98%A5%E7%A7%8B%E5%B7%A6%E6%B0%8F%E5%82%B3/%E5%AE%A3%E5%85%AC | Zuo zhuan, Duke Xuan (Chinese text) | 《左傳》宣公
x11 https://zh.wikisource.org/wiki/%E6%98%A5%E7%A7%8B%E5%B7%A6%E6%B0%8F%E5%82%B3/%E8%A5%84%E5%85%AC | Zuo zhuan, Duke Xiang (Chinese text) | 《左傳》襄公
x12 https://zh.wikisource.org/wiki/%E6%98%A5%E7%A7%8B%E5%B7%A6%E6%B0%8F%E5%82%B3/%E6%98%AD%E5%85%AC | Zuo zhuan, Duke Zhao (Chinese text) | 《左傳》昭公
x13 Zhoulai | 州來
x14 https://zh.wikisource.org/wiki/%E5%8F%B2%E8%A8%98/%E5%8D%B7041 | Records of the Grand Historian, ch. 41 (Chinese text) | 《史記》卷41 越王句踐世家
x15 https://zh.wikipedia.org/wiki/%E4%B8%8A%E5%85%9A%E9%83%A1 | Chinese Wikipedia: 上黨郡 | 上黨郡（中文維基百科）`);
E('erlitou','early',{y:-1750,y2:-1520,approx:1},'erlitou','xia local','','el',['Erlitou: the first large bronze city','二里頭：最早的青銅大城'],['A city of about 300 hectares grows near modern Luoyang, with palace compounds, planned roads and the first Chinese bronze ritual vessels cast in piece moulds. Many Chinese scholars identify it with the Xia dynasty of later books. No writing found there says so.','今洛陽附近出現約三百公頃的大城，有宮殿區、規劃過的道路，並用塊範法鑄造中國最早的青銅禮器。許多中國學者認為這就是後世文獻中的夏朝，但當地沒有出土能證明此事的文字。'],
{unc:['Whether the Xia dynasty existed as later texts describe it is still debated. Radiocarbon dates put Erlitou at about 1750–1520 BC.','夏朝是否真如後世文獻所述，學界仍有爭論。碳十四測年顯示二里頭約在西元前 1750–1520 年。']});
E('mingtiao','early',{y:-1600,approx:1},'mingtiao','shang xia','tang','mt tg',['Tang overthrows the last Xia king','商湯滅夏'],['Tradition says Tang of Shang defeated Jie, the last Xia ruler, at Mingtiao and founded a new dynasty. The oracle bones confirm Tang as a founding ancestor of the Shang kings, but no evidence of the time describes the war.','傳統記載商湯在鳴條擊敗夏朝末代君主桀，建立新朝。甲骨文證實湯是商王祭祀的開國先祖，但沒有同時代證據描述這場戰爭。'],
{r:[R('shang','tang','shangqiu zhengzhou erlitou mingtiao',1)],set:'shang:yiluo,zhengreg,hedong',works:[W(SHU,SHA,['In the "Oath of Tang" the people curse their king, who had compared himself to the sun.','〈湯誓〉寫百姓詛咒自比為太陽的夏王。'],'時日曷喪？予及汝皆亡。','When will this sun perish? Let us die together with you.',ws('尚書/湯誓')),W(SJ,SMQ,['The Shiji tells how Tang had three sides of a hunter\'s net opened so that animals could escape. The lords said his kindness reached even birds and beasts.','《史記》說商湯看見獵人四面張網，便命人撤去三面，諸侯稱讚他的仁德連禽獸都受惠，這就是「網開一面」的由來。'],'湯德至矣，及禽獸。','Tang\'s virtue is complete; it reaches even the birds and beasts.',ws('史記/卷003'))],unc:['The date is a traditional estimate. The site of Mingtiao is debated.','年代為推估，鳴條的位置也有爭議。']});
E('zhengzhou','early',{y:-1550,y2:-1400,approx:1},'zhengzhou','shang','','zs sd',['The great walled city at Zhengzhou','鄭州商城'],['The Shang build a rammed-earth wall nearly seven kilometres long at Zhengzhou, with bronze foundries and bone workshops outside it. The style of its bronzes and pottery, called Erligang, spreads over a huge area.','商人在鄭州築起周長近七公里的夯土城牆，城外有鑄銅與製骨作坊。這種稱為「二里岡」的青銅與陶器風格，擴散到非常廣大的地區。'],
{set:'shang:henei,weireg,shangdang',unc:['Scholars disagree on which capital in the texts this city was; Bo and Ao are the usual candidates.','這座城對應文獻中的哪個都城仍有爭議，常見說法是「亳」或「隞」。']});
E('panlong','early',{y:-1500,approx:1},'panlong','shang local','','pl sd',['A Shang outpost on the Yangtze','盤龍城：長江邊的商人據點'],['At Panlongcheng, near modern Wuhan, a walled town with a palace and rich tombs copies Zhengzhou closely. It probably guarded the route for copper from the Yangtze mines.','今武漢附近的盤龍城有城牆、宮殿與豐富墓葬，處處仿照鄭州，很可能是為了掌握長江沿岸銅礦的運輸路線。'],
{r:[R('shang',['Shang settlers','商人南下'],'zhengzhou nanyang panlong',1)],set:'shang:nanyang,eastchu,sui',unc:['Whether it was a colony ruled by the Shang king or an independent copy is debated.','它是商王直接統治的據點，還是仿效商文化的地方政權，仍有討論。']});
E('pangeng','early',{y:-1300,approx:1},'yin','shang','','pg yx',['The capital moves to Yin','盤庚遷殷'],['Texts say King Pan Geng moved the capital to Yin after many earlier moves. Archaeologists found a large walled city at Huanbei, just north of the later ruins, which was burned and abandoned. The Shang withdraw from the Yangtze at about this time.','文獻說商都屢次遷徙，盤庚最後定都於殷。考古學者在殷墟北側發現大型城址「洹北商城」，後來遭焚棄。約在同時，商人退出長江沿岸。'],
{r:[R('shang',['The Shang court','商王室'],'zhengzhou yin',1)],set:'local:eastchu,sui,nanyang',works:[W(SHU,SHA,['Three speeches in the Documents have Pan Geng scold people who do not want to move.','《尚書・盤庚》三篇寫盤庚勸誡不願搬遷的臣民，成語「有條不紊」就出自這裡。'],'若網在綱，有條而不紊。','It is like a net held by its head-rope: everything hangs in order without tangling.',ws('尚書/盤庚上'))],unc:['No oracle bone has been securely dated to Pan Geng. Some scholars think Wu Ding was the first king at Yinxu itself.','目前沒有可確定屬於盤庚時代的甲骨，有學者認為真正進駐殷墟的第一位王是武丁。']});
E('oracle','yin',{y:-1250,approx:1},'yin','shang','wuding','ob wd yx',['Wu Ding\'s diviners begin to write','武丁時代的甲骨文'],['History written at the time begins here. Diviners crack turtle shells and ox bones with heat and carve the king\'s questions next to the cracks: harvests, childbirth, toothache, war. Well over 100,000 pieces have been found.','中國有當時文字紀錄的歷史從這裡開始。占卜者用火灼燒龜甲牛骨，再把商王的問題刻在裂紋旁邊：收成、生育、牙痛、戰爭無所不問。出土甲骨已超過十萬片。'],
{works:[W(ZZ,ZQM,['A saying recorded centuries later sums up what the bones show: a Shang king\'s work was sacrifice and war.','數百年後記下的這句話，正好概括了甲骨所見的商王職責：祭祀與戰爭。'],'國之大事，在祀與戎。','The great affairs of the state are sacrifice and war.',ws('春秋左氏傳/成公'))]});
E('fuhao','yin',{y:-1220,approx:1},'yin','shang nomad','fuhao wuding','fh tf x1 x2',['Fu Hao, queen and general','婦好：王后也是將軍'],['Oracle bones record Wu Ding\'s consort Fu Hao raising thousands of men and leading campaigns against the Qiang, the Yi and other neighbours. Her tomb, found untouched in 1976, held 468 bronzes, 755 jades and four battle-axes, along with sacrificed people. Shang power also reaches southern Hebei and western Shandong in this period, where Shang-style towns appear.','甲骨文記載武丁之妻婦好徵集數千兵員，領軍征伐羌方、夷方等鄰國。1976 年發現的婦好墓未經盜掘，出土青銅器 468 件、玉器 755 件與四把銅鉞，也有殉葬的人。同一時期，商的勢力伸入冀南與山東西部，當地出現商式聚落。'],
{r:[R('shang','fuhao','yin 36.2,112.4 tufang',1)],set:'shang:shangdang,xinghebei,lureg',unc:['Her campaigns are known only from short divination notes, so the route here is schematic.','她的戰事只見於簡短卜辭，圖上路線為示意。']});
E('guifang','yin',{y:-1210,approx:1},'tufang','shang nomad','wuding','wd sd',['Wars on the northern frontier','武丁征伐北方'],['Wu Ding\'s bones name dozens of enemies on the Shanxi plateau and beyond, among them the Tufang and Gongfang. War captives, many of them Qiang, are sacrificed to royal ancestors by the hundred. Horse-drawn chariots, a technology from the steppe, appear at Yinxu in this period.','武丁卜辭提到山西高原一帶數十個敵對方國，如土方、舌方。戰俘常以百計獻祭給先王，其中許多是羌人。源自草原的馬車也在此時出現於殷墟。'],
{r:[R('shang','wuding','yin shangdang tufang',1)],works:[W(['Book of Changes (Yijing)','《周易》'],['Zhou-era divination manual','周代占筮書'],['One line of the Changes recalls Gaozong, the temple name of Wu Ding, fighting the Guifang for three years.','《周易》爻辭提到高宗（即武丁）征伐鬼方，打了三年才取勝。'],null,null,ws('周易/既濟'))]});
E('sanxingdui','yin',{y:-1150,approx:1},'sanxingdui','bashu','','sx',['The bronze masks of Sanxingdui','三星堆的青銅面具'],['Far from the Shang, a city in the Sichuan basin buries pits full of bronze masks with bulging eyes, a standing figure 2.6 metres tall, bronze trees, gold and elephant tusks. It shows that the Shang were one bronze civilisation among several.','在遠離商朝的四川盆地，一座大城將凸眼青銅面具、高約二點六公尺的立人像、青銅神樹、黃金與象牙埋入坑中。可見商只是當時數個青銅文明之一。'],
{unc:['The Sanxingdui people left no readable texts. The pits are dated by radiocarbon to roughly 1200–1000 BC.','三星堆沒有留下可解讀的文字，祭祀坑的碳十四年代大約在西元前 1200–1000 年。']});
E('zhouyuan','yin',{y:-1130,approx:1},'qishan','zhou nomad','','kw zd',['The Zhou settle below Mount Qi','周人遷居岐山'],['Pressed by northern peoples, the Zhou lineage settles on the plain south of Mount Qi. Oracle bones and palace foundations have been dug up there. The Shang bones already mention Zhou, sometimes as an enemy and sometimes as a subject.','周人受北方族群壓迫，遷到岐山南麓的周原。當地已出土甲骨與宮殿基址。商朝卜辭早就提過「周」，時而為敵，時而臣服。'],
{r:[R('zhou',['The Zhou people','周人'],'35.1,107.9 qishan',1)],set:'zhou:zhouyuan',unc:['Where the Zhou came from, and when, is debated.','周人的起源地與遷徙時間都有爭議。']});
E('wen','yin',{y:-1056,y2:-1050,approx:1},'fenghao','zhou shang','wen dixin','kw dx',['King Wen builds up Zhou','文王經營西方'],['Ji Chang, lord of Zhou, wins over neighbours one by one, takes the state of Chong and moves his seat to Feng, near modern Xi\'an. He dies before the final war with the Shang. He also takes Li, in the south-east of today\'s Shanxi, close to the Shang heartland.','周國君主姬昌逐步收服鄰國，滅崇國後遷都於豐（今西安附近），在與商朝決戰之前去世。他也攻下今山西東南的黎國，逼近商的腹地。'],
{r:[R('zhou','wen','qishan fenghao'),R('zhou','wen','fenghao 35.0,110.4 36.1,112.9',1)],set:'zhou:guanzhong,hedong,shangdang',works:[W(SHI,SIA,['The hymn "King Wen is famous" celebrates the conquest of Chong and the new city.','《大雅・文王有聲》歌頌文王伐崇、建都於豐。'],'文王受命，有此武功。既伐于崇，作邑于豐。','King Wen received the Mandate and won this martial glory. Having struck down Chong, he made his city at Feng.',ws('詩經/文王有聲')),W(SJ,SMQ,['The Shiji says the Shang king locked him up at Youli, and that he expanded the trigrams of the Changes there.','《史記》說紂王曾把他囚禁在羑里，相傳他在獄中推演《易》的八卦為六十四卦。'],null,null,ws('史記/卷004'))],unc:['The imprisonment at Youli and the link to the Changes come from later tradition.','羑里之囚與演易之說都出於後世傳統。']});
E('dixin','yin',{y:-1060,y2:-1047,approx:1},'chaoge','shang east','dixin','dx sd',['The last Shang king fights in the east','帝辛東征'],['Late Shang inscriptions record long royal campaigns against the Renfang, peoples of the Huai and Shandong region. Many historians think these wars drained the dynasty just as Zhou grew in the west.','晚商卜辭與銅器銘文記載商王長途征伐人方（淮河、山東一帶族群）。不少史家認為，東方戰事耗損國力，西方的周卻同時崛起。'],
{r:[R('shang','dixin','yin shangqiu 33.4,117.0',1)],works:[W(SJ,SMQ,['The Shiji paints Di Xin as a monster: a pool of wine, a forest of hung meat, burning punishments.','《史記》把帝辛寫成暴君：酒池肉林、炮格之刑。'],'以酒為池，縣肉為林。','He made a pool of wine and hung meat like a forest.',ws('史記/卷003')),W(LY,LYA,['Zigong, a disciple of Confucius, already doubted it: once a man falls low, all the world\'s evil flows down to him.','孔子的學生子貢早已懷疑：人一旦居於下流，天下的惡名都會歸到他身上。'],'紂之不善，不如是之甚也。','Zhou\'s wickedness was not as extreme as all that.',ws('論語/子張第十九'))]});
A.events.sort((a,b)=>a.date.y-b.date.y);
E('mengjin','west',{y:-1046,m:1,approx:1},'mengjin','zhou shang','wu jiangziya','my kw',['The Zhou army crosses the Yellow River','周師渡孟津'],['King Wu marches east with allies from the west, including the Shu, Qiang and Yong. The Shiji gives him 300 chariots, 3,000 picked men and 45,000 armoured soldiers. They cross the river at Mengjin.','周武王率領蜀、羌、庸等西方盟友東征。《史記》記載有戰車三百乘、虎賁三千人、甲士四萬五千人，大軍在孟津渡過黃河。'],
{grp:'muye',r:[R('zhou','wu','fenghao 34.6,110.3 mengjin')],works:[W(['Investiture of the Gods','《封神演義》'],['Ming dynasty novel, 16th century','明代神魔小說，十六世紀'],['The novel turns this war into a battle of gods and immortals, with the old fisherman Jiang Ziya in command, Nezha riding wheels of fire, and a fox spirit in the body of Daji.','小說把這場戰爭寫成神仙大戰：姜子牙領軍，哪吒腳踏風火輪，妲己則是狐狸精附身。這些都是虛構。'],null,null,ws('封神演義'))]});
E('muye','west',{y:-1046,m:1,d:20,approx:1},'muye','zhou shang','wu dixin jiangziya','my dx',['Battle of Muye: the Shang fall','牧野之戰：商朝滅亡'],['At dawn on a jiazi day King Wu attacks near the Shang capital and wins in one morning. Di Xin burns himself to death. The Li gui, a bronze cast days later and found in 1976, confirms the jiazi morning and the swift victory.','甲子日清晨，周武王在商都附近發動攻擊，一個早上就獲勝，帝辛自焚而死。1976 年出土的利簋是戰後數日所鑄，銘文證實了「甲子朝」與迅速獲勝。'],
{grp:'muye',r:[R('zhou','wu','mengjin muye chaoge'),R('shang','dixin','chaoge muye')],set:'zhou:henei,yiluo,zhengreg,weireg,xinghebei',works:[W(SHU,SHA,['The "Oath at Mu" is King Wu\'s speech at dawn. He accuses the king of listening only to a woman.','〈牧誓〉是武王清晨誓師的講話，指責紂王只聽婦人之言。'],'牝雞無晨；牝雞之晨，惟家之索。','The hen does not announce the morning; when the hen crows at dawn, the house is ruined.',ws('尚書/牧誓')),W(SHI,SIA,['The hymn "Great Brightness" remembers the wide field and the shining chariots.','《大雅・大明》記下遼闊的牧野與耀眼的戰車。'],'牧野洋洋，檀車煌煌。','Wide lay the field of Mu, bright shone the sandalwood chariots.',ws('詩經/大明')),W(['Mencius','《孟子》'],['Mencius, 4th century BC','孟子，西元前四世紀'],['Mencius refused to believe the old report of a battlefield awash with blood, since a good king should have won without slaughter.','孟子不相信古書說的「血之流杵」，認為仁者之師不該殺人如此之多。'],'盡信書，則不如無書。','To believe everything in the Documents would be worse than not having the Documents.',ws('孟子/盡心下'))],unc:['The year is debated. 1046 BC is the date chosen by the Xia–Shang–Zhou Chronology Project; other proposals run from 1130 to 1018 BC.','年代有多種說法。前 1046 年是夏商周斷代工程選定的結果，其他推算從前 1130 到前 1018 年都有。']});
E('sanjian','west',{y:-1042,y2:-1039,approx:1},'chaoge','zhou shang east','zhougong wugeng cheng','tr dz',['The Three Guards rebel; the Duke of Zhou goes east','三監之亂與周公東征'],['King Wu dies about two years after the victory, leaving a young son. The Duke of Zhou takes charge, and his brothers, set to watch the Shang people, rebel together with the Shang prince Wu Geng. The duke defeats them in three years of war and goes on to conquer Yan and the east.','武王在勝利約兩年後去世，兒子年幼，由周公主政。奉命監視殷人的管叔、蔡叔等兄弟聯合商王子武庚叛變。周公花了三年平亂，並進一步征服奄國與東方。'],
{grp:'guards',r:[R('zhou','zhougong','fenghao luoyi chaoge'),R('zhou','zhougong','chaoge shangqiu yanqufu')],set:'zhou:lureg,qireg,songreg',works:[W(SHI,SIA,['"Eastern Hills" gives a soldier\'s view of the campaign: years away, then drizzle on the road home.','《豳風・東山》從士兵的角度寫東征：離家多年，歸途中細雨濛濛。'],'我徂東山，慆慆不歸。我來自東，零雨其濛。','I went to the eastern hills, long, long without return. Now I come from the east, in the drizzling rain.',ws('詩經/東山')),W(SJ,SMQ,['The Shiji shows the duke so eager for good men that he broke off washing his hair and spat out his food to meet them.','《史記》說周公求才心切，洗頭、吃飯時都會中斷去見客，「吐哺」成為後世求賢的典故。'],'我一沐三捉髮，一飯三吐哺。','In one hair-washing I have three times grasped my wet hair; in one meal I have three times spat out my food.',ws('史記/卷033'))],unc:['Early sources differ on whether the duke acted as regent or took the title of king.','周公究竟是攝政還是曾經稱王，早期史料說法不同。']});
E('chengzhou','west',{y:-1036,approx:1},'luoyi','zhou','zhougong cheng','he dz',['A new city at the centre','營建成周'],['A second capital is built at modern Luoyang to hold the east, and Shang families are resettled there. The He zun, a bronze cast in the fifth year of King Cheng, records the founding and carries the oldest known use of the words zhongguo, "the central land".','周人在今洛陽建立東都以控制東方，並把殷商遺民遷到那裡。成王五年鑄造的何尊記錄了這件事，銘文中有目前所知最早的「中國」二字，意思是中央之地。'],
{grp:'guards',r:[R('zhou',['The Zhou court','周王室'],'fenghao luoyi')],unc:['The He zun was found in Baoji in 1963, and its inscription was only noticed in 1975 when the rust was cleaned off.','何尊 1963 年在寶雞出土，直到 1975 年除鏽時才發現銘文。']});
E('fengjian','west',{y:-1035,approx:1},'yanqufu','zhou lu qi yan wey song jin','cheng jiangziya zhougong','fj zd',['Relatives and allies receive states','封建諸侯'],['The Zhou plant relatives and allies across the conquered land: Lu at Qufu, Qi in Shandong, Wey in the old Shang heartland, Jin on the Fen River, Yan near modern Beijing. A branch of the Shang house keeps its ancestral rites at Song. Bronzes dug up near Beijing confirm the founding of Yan.','周王室把親族與功臣分封到各地：魯在曲阜、齊在山東、衛在殷商舊地、晉在汾水流域、燕在今北京附近，商王後裔則在宋國延續祭祀。北京琉璃河出土的銅器證實了燕國的始封。'],
{r:[R('lu',['Boqin of Lu','伯禽'],'luoyi yanqufu'),R('qi','jiangziya','luoyi 35.6,115.8 linzi'),R('yan',['Ke of Yan','燕侯克'],'luoyi yin jian yancity')],set:'lu:lureg qi:qireg yan:yanreg wey:henei song:songreg jin:jinnan',works:[W(ZZ,ZQM,['A minister explains the purpose of it all four centuries later.','四百年後，一位周朝大臣說明了封建的用意。'],'故封建親戚，以蕃屏周。','So they set up their kinsmen as lords, to be a fence and a screen for Zhou.',ws('春秋左氏傳/僖公'))],unc:['The fiefs were given over several decades; the map changes them together.','分封前後歷時數十年，圖上為求簡明一起變更。']});
E('kang','west',{y:-1000,approx:1},'fenghao','zhou','','kk zd',['Peace under Cheng and Kang','成康之治'],['The reigns of Kings Cheng and Kang are remembered as peaceful at home. Inscriptions show that war went on at the edges: the Xiao Yu ding counts more than 13,000 captives taken from the Guifang in the north.','成王、康王時期在後人記憶中是太平盛世。不過邊境戰事並未停止，小盂鼎銘文記錄周人征伐北方鬼方，俘虜一萬三千餘人。'],
{r:[R('zhou',['Yu, a Zhou commander','盂'],'fenghao 36.6,109.4',1)],works:[W(SJ,SMQ,['The Shiji says punishments lay unused for over forty years.','《史記》說這段時間刑罰四十多年沒有動用。'],'成康之際，天下安寧，刑錯四十餘年不用。','In the time of Cheng and Kang all under heaven was at peace, and punishments were set aside unused for more than forty years.',ws('史記/卷004'))]});
E('zhaowang','west',{y:-957,approx:1},'hanriver','zhou chu','zhao','zh zd x3 x4',['King Zhao is lost in the south','昭王南征不返'],['Bronzes record King Zhao\'s expeditions against the peoples of the middle Yangtze, probably in search of copper. On the last one the king dies and his six armies are lost at the Han River. Zhou expansion to the south stops. By now Zhou power reaches the Nanyang basin, while Chu is taking shape between the Han and the Yangtze.','銅器銘文記載昭王多次南征長江中游，可能是為了銅礦。最後一次出征時，昭王身亡，六師覆沒於漢水，周朝向南擴張就此停止。此時周人的勢力已到南陽盆地，楚則在江漢之間逐漸成形。'],
{r:[R('zhou','zhao','luoyi nanyang hanriver')],set:'zhou:nanyang chu:yingreg',works:[W(JN,JNA,['The Annals say all six royal armies perished in the Han.','《竹書紀年》說周王的六師全數葬送在漢水。'],'喪六師于漢。','He lost the six armies in the Han.',ws('竹書紀年')),W(ZZ,ZQM,['Three centuries later the lord of Qi still used it as a pretext against Chu. Chu\'s envoy answered: go and ask the river.','三百年後齊國還拿這件事向楚國興師問罪，楚使回答：您去問漢水邊的人吧。'],'昭王之不復，君其問諸水濱。','As for King Zhao\'s not returning, my lord may ask about it at the water\'s edge.',ws('春秋左氏傳/僖公'))]});
E('muwang','west',{y:-940,approx:1},'guilin','zhou nomad','mu','mu zd',['King Mu marches west','穆王西征'],['King Mu campaigns against the Quanrong and against the Xu and Huai peoples in the east. Long bronze inscriptions from his reign show a court with fixed ceremonies and offices.','穆王征討西北的犬戎，也與東方的徐、淮夷作戰。這個時期的長篇銘文顯示，朝廷已有固定的典禮與官職制度。'],
{r:[R('zhou','mu','fenghao 35.6,107.7 guilin',1)],works:[W(GY,GYA,['The Duke of Zhai begs the king not to go: former kings showed virtue, not weapons. The king goes, brings back four white wolves and four white deer, and the distant peoples stop coming to court.','祭公勸穆王不要出兵，穆王不聽，只帶回四隻白狼、四隻白鹿，此後遠方部族不再來朝。'],'先王耀德不觀兵。','The former kings made virtue shine and did not make a show of arms.',ws('國語/卷01')),W(['Tale of King Mu, Son of Heaven','《穆天子傳》'],['Anonymous, found in a tomb in the 3rd century','佚名，西晉時由墓中出土'],['In this romance the king drives eight fine horses to the far west and feasts with the Queen Mother of the West, who sings to him.','這部傳奇寫穆王乘八駿遠遊西方，與西王母在瑤池宴飲，西王母為他唱歌。'],'白雲在天，丘陵自出。道里悠遠，山川間之。','White clouds are in the sky, the hills rise of themselves. The road is long and far, with mountains and rivers between.',ws('穆天子傳/卷三'))]});
E('gonghe','west',{y:-841,y2:-828},'zhi','zhou','li','gh zd',['The capital drives out its king','國人暴動與共和'],['King Li silences his critics and takes the profits of land and forest for himself. In 841 BC the people of the capital rise and he flees to Zhi. For fourteen years others govern in his place. From this year on, Chinese history can be dated year by year.','周厲王壟斷山林之利，又壓制批評。西元前 841 年國人暴動，厲王逃到彘，此後十四年由他人代掌朝政。中國歷史從這一年起有了連續的確切紀年。'],
{r:[R('zhou','li','fenghao 35.0,110.4 zhi')],works:[W(GY,GYA,['The Duke of Shao warns the king that a dammed river breaks out all the worse.','召公警告厲王：堵住百姓的嘴，比堵住河水更危險。'],'防民之口，甚於防川。','To stop the mouths of the people is more dangerous than to dam a river.',ws('國語/卷01'))],unc:['The Shiji says two dukes, Shao and Zhou, ruled jointly. The Bamboo Annals and a bronze inscription point to He, Earl of Gong.','《史記》說是召公與周公「共和」行政，《竹書紀年》與銅器銘文則指向共伯和一人。']});
E('xuanwang','west',{y:-823,approx:1},'taiyuan2','zhou nomad','xuan','xy zd',['King Xuan holds off the Xianyun','宣王中興與玁狁之戰'],['The Xianyun raid from the northwest almost to the capital. King Xuan\'s generals drive them back, and the Xi Jia pan bronze confirms a campaign in his fifth year. Later defeats, above all in 789 BC, undo the recovery.','玁狁從西北侵襲，幾乎逼近都城。宣王派將領擊退他們，兮甲盤銘文證實宣王五年確有戰事。但後來屢戰屢敗，尤其西元前 789 年千畝之敗，使中興成果付諸東流。'],
{r:[R('zhou',['Yin Jifu','尹吉甫'],'fenghao 35.0,107.9 taiyuan2',1)],works:[W(SHI,SIA,['The ode "Sixth Month" follows Yin Jifu\'s summer campaign.','《小雅・六月》描寫尹吉甫的夏季出征。'],'薄伐玁狁，至于大原。','They smote the Xianyun, as far as the Great Plain.',ws('詩經/六月'))]});
E('youwang','west',-771,'lishan','zhou nomad','you baosi','yo bs',['The Western Zhou falls','西周滅亡'],['King You sets aside his queen and her son for Bao Si\'s child. The queen\'s father, the lord of Shen, joins with the Quanrong and attacks. The king is killed below Mount Li and the capital is lost.','周幽王廢掉申后與太子，改立褒姒之子。申后的父親申侯聯合犬戎進攻，幽王死於驪山之下，都城淪陷。'],
{grp:'fall771',r:[R('nomad',['Quanrong and Shen','犬戎與申侯'],'35.8,107.4 fenghao lishan')],set:'nomad:zhouyuan,guanzhong',works:[W(SJ,SMQ,['The Shiji tells the famous story: the king lit the beacons for nothing, again and again, to make Bao Si laugh, and the lords stopped coming.','《史記》記下「烽火戲諸侯」：幽王為博褒姒一笑，多次無故點燃烽火，諸侯從此不再相信。'],'褒姒不好笑，幽王欲其笑萬方，故不笑。','Bao Si did not like to laugh. King You tried ten thousand ways to make her, and still she did not.',ws('史記/卷004')),W(SHI,SIA,['A poem close to the events already blames her.','接近當時的詩篇已經歸咎於褒姒。'],'赫赫宗周，褒姒滅之。','Majestic was the Zhou capital; Bao Si destroyed it.',ws('詩經/正月')),W(DZ,DZA,['The novel opens with this scene and makes it a comedy that ends in disaster.','小說在開頭幾回就演出這一幕，由鬧劇寫到亡國。'],null,null,ws('東周列國志/第002回'))],unc:['Historians doubt the beacon story. A bamboo manuscript acquired by Tsinghua University says the king himself attacked Shen and does not mention beacons.','史家多懷疑烽火故事。清華大學收藏的戰國竹簡《繫年》說是幽王主動圍攻申國，完全沒提烽火。']});
E('pingwang','lords',-770,'luoyi','zhou qin zheng jin','ping','sa zd x5',['The court moves east to Luoyang','平王東遷'],['The deposed heir becomes King Ping and settles at Luoyang, protected by Jin, Zheng and Qin. The king now rules only a small domain. The lord of Qin is given the lost western land, if he can win it back. Zheng also moves east, destroys the small states of Kuai and Eastern Guo, and settles around Xinzheng.','被廢的太子即位為周平王，在晉、鄭、秦等國護衛下定都洛陽，直轄地只剩一小塊。平王把失陷的西部土地許給秦國，條件是自己打回來。鄭國也隨之東遷，滅掉鄶與東虢，在新鄭一帶立國。'],
{grp:'fall771',r:[R('zhou','ping','fenghao 34.6,110.4 luoyi')],set:'zheng:zhengreg qin:longxi',works:[W(ZZ,ZQM,['A minister reminds the king whom he owes his throne to.','周朝大臣提醒周王，當年靠誰才能立足。'],'我周之東遷，晉鄭焉依。','When our Zhou moved east, it was on Jin and Zheng that we relied.',ws('春秋左氏傳/隱公'))],unc:['For some years a rival king held court as well. The Tsinghua manuscript suggests the move came later than 770 BC.','當時一度有另一位周王並立。清華簡《繫年》顯示東遷的時間可能晚於前 770 年。']});
E('duan','lords',-722,'yan22','zheng','zhengzhuang','zz sa',['Duke Zhuang of Zheng defeats his brother','鄭伯克段于鄢'],['The first year of the Spring and Autumn Annals, the chronicle that names the age. Duke Zhuang lets his ambitious younger brother overreach, then crushes him at Yan.','這是《春秋》編年的第一年，這部史書也成為時代的名稱。鄭莊公放任野心勃勃的弟弟共叔段坐大，再一舉在鄢地擊敗他。'],
{r:[R('zheng','zhengzhuang','xinzheng yan22')],works:[W(ZZ,ZQM,['The Zuozhuan gives the duke his chilling line, spoken while he waits.','《左傳》記下莊公冷眼等待時說的名言。'],'多行不義，必自斃，子姑待之。','Whoever does much that is unjust will surely bring himself down. Just wait for it.',ws('春秋左氏傳/隱公'))]});
E('xuge','lords',-707,'xuge','zheng zhou','zhengzhuang','xg zz',['An arrow hits the king','繻葛之戰：射王中肩'],['King Huan leads several states against Zheng to punish its duke. Zheng breaks the weak allied wings first and then the centre, and an arrow strikes the king in the shoulder. No Zhou king commands a major war again.','周桓王率領數國討伐鄭國。鄭軍先擊潰較弱的兩翼，再夾攻中軍，一箭射中周王肩膀。此後周王再也無法主導大規模戰爭。'],
{r:[R('zhou',['King Huan of Zhou','周桓王'],'luoyi xuge'),R('zheng','zhengzhuang','xinzheng xuge')],works:[W(ZZ,ZQM,['The duke forbids pursuit and sends a messenger that night to ask after the king\'s health.','莊公下令不要追擊，當晚還派人去慰問周王。'],'君子不欲多上人，況敢陵天子乎！','A gentleman does not like to press his advantage over others; how then would he dare humiliate the Son of Heaven!',ws('春秋左氏傳/桓公'))]});
E('chuking','lords',-704,'suicity','chu local','chuwu','cw sa',['The ruler of Chu calls himself king','楚武王稱王'],['Refused a higher rank by the Zhou court, the ruler of Chu takes the title of king himself, the same title as the Son of Heaven. He attacks Sui, whose tombs have since yielded magnificent bronzes, and binds it to Chu.','楚國君主要求周王室提高爵位遭拒，乾脆自稱為王，與周天子平起平坐。他攻打隨國並迫使其結盟；隨國（即考古所見的曾國）墓葬後來出土許多精美銅器。'],
{r:[R('chu','chuwu','ying suicity')],set:'chu:sui',works:[W(SJ,SMQ,['The Shiji lets the ruler of Chu shrug off all rules of rank.','《史記》讓楚君用一句話甩開周朝的禮法。'],'我蠻夷也。','We are barbarians.',ws('史記/卷040'))],unc:['The date follows the Shiji. Sui stayed a separate state under Chu influence for centuries.','年代依《史記》。隨國此後仍長期存在，但受楚國左右。']});
E('qihuan','lords',-685,'linzi','qi','qihuan guanzhong','qh gz',['Duke Huan of Qi hires his enemy','齊桓公用管仲'],['Two brothers race home to claim the throne of Qi. Guan Zhong, serving the loser, had shot an arrow at the winner. Duke Huan makes him chief minister all the same. Reform of taxes, salt and military levies turns Qi into the strongest state of its day.','齊國內亂後，兩位公子搶著回國即位。管仲原本輔佐落敗的一方，還射過桓公一箭，桓公仍任命他為相。經過賦稅、鹽業與軍制改革，齊國成為當時最強的國家。'],
{works:[W(SJ,SMQ,['The Shiji shows Guan Zhong thanking the friend who recommended him.','《史記》寫管仲感謝推薦他的好友鮑叔牙，「管鮑之交」由此而來。'],'生我者父母，知我者鮑子也。','My parents gave me life, but it is Bao who understands me.',ws('史記/卷062'))]});
E('changshao','hegemon',-684,'changshao','lu qi','caogui qihuan','cs sa',['Battle of Changshao','長勺之戰'],['Qi invades Lu. Cao Gui, a man without office, persuades the duke of Lu to wait until Qi has drummed three times before attacking. The smaller state wins.','齊國進攻魯國。沒有官職的曹劌說服魯莊公等齊軍擊鼓三次之後才出擊，以小勝大。'],
{r:[R('qi',['Qi army','齊軍'],'linzi changshao'),R('lu','caogui','yanqufu changshao')],works:[W(ZZ,ZQM,['Cao Gui explains his timing afterwards.','戰後曹劌解釋他掌握的時機。'],'夫戰，勇氣也。一鼓作氣，再而衰，三而竭。','War is a matter of courage. The first drum rouses it, at the second it wanes, at the third it is spent.',ws('春秋左氏傳/莊公'))]});
E('xingwei','hegemon',{y:-663,y2:-659},'jian','qi nomad wey yan','qihuan guanzhong','qh gz',['Qi rescues Yan, Xing and Wey','齊桓公救燕、存邢衛'],['Mountain Rong attack Yan, and Di raiders destroy the capitals of Xing and Wey. Duke Huan marches north for Yan, then helps resettle the other two behind new walls. This makes him the protector of the northern states.','山戎攻打燕國，狄人又攻破邢、衛兩國都城。齊桓公北上救燕，再替邢、衛築城遷居，成為中原諸國的保護者。'],
{r:[R('nomad',['Di raiders','狄人'],'36.9,113.0 jian chaoge'),R('qi','qihuan','linzi 38.4,116.9 yancity 40.1,118.6')],set:'nomad:henei wey:weireg',works:[W(ZZ,ZQM,['Guan Zhong argues for sending help.','管仲主張出兵相救。'],'戎狄豺狼，不可厭也；諸夏親暱，不可棄也。','The Rong and Di are jackals and wolves that cannot be satisfied; the states of Xia are kin and must not be abandoned.',ws('春秋左氏傳/閔公')),W(LY,LYA,['Confucius had his doubts about Guan Zhong\'s manners but none about this.','孔子對管仲的禮節有所批評，對這項功績卻極為肯定。'],'微管仲，吾其被髮左衽矣。','But for Guan Zhong, we should now be wearing our hair loose and our robes fastened on the left.',ws('論語/憲問第十四'))]});
E('shaoling','hegemon',-656,'shaoling','qi chu','qihuan guanzhong','qh sa x6 x7',['Qi and Chu face off at Shaoling','召陵之盟'],['Duke Huan leads eight states south to stop Chu. The two sides trade accusations, show each other their armies and make a treaty without a battle. Chu keeps the Nanyang basin, which it won earlier by destroying Shen and Deng.','齊桓公率領八國聯軍南下遏止楚國。雙方互相指責、展示軍容，最後不戰而訂盟。楚國先前已滅申、鄧，南陽盆地仍在它手中。'],
{r:[R('qi','qihuan','linzi 34.8,115.0 shaoling'),R('chu',['Qu Wan','屈完'],'ying nanyang shaoling')],set:'chu:nanyang',works:[W(ZZ,ZQM,['Qi\'s official complaint is that Chu has failed to send the king bundles of reeds for straining wine.','齊國抬出的罪名，是楚國沒有進貢濾酒用的包茅。'],'爾貢包茅不入，王祭不共。','Your tribute of bundled reeds has not come in, and the king\'s sacrifices go unsupplied.',ws('春秋左氏傳/僖公'))]});
E('guo','hegemon',-655,'guo','jin local','jinxian','jx sa',['Jin borrows a road and takes two states','假道伐虢'],['Duke Xian of Jin bribes the small state of Yu with a jade and fine horses to let his army through to Guo. On the way back from destroying Guo he destroys Yu too. Jin now reaches the Yellow River crossings.','晉獻公用美玉和良馬買通虞國，借道攻打虢國，滅虢之後回程順手滅了虞國。晉國從此控制黃河渡口。'],
{r:[R('jin','jinxian','jiang 34.9,111.2 guo')],set:'jin:hedong',works:[W(ZZ,ZQM,['A minister of Yu had warned his lord with a proverb.','虞國大臣宮之奇曾用諺語勸阻國君。'],'輔車相依，脣亡齒寒。','The cheek and the jaw depend on each other; when the lips are gone the teeth are cold.',ws('春秋左氏傳/僖公'))]});
E('kuiqiu','hegemon',-651,'kuiqiu','qi lu song wey zheng zhou','qihuan guanzhong','qh gz',['The assembly at Kuiqiu','葵丘之會'],['Duke Huan assembles the lords, and the king sends him sacrificial meat, a sign of royal recognition. The lords swear not to block rivers, not to stop grain sales and not to replace their heirs. After his death in 643 BC his sons fight over the throne and Qi\'s lead is gone.','齊桓公大會諸侯，周王賜給祭肉，正式承認他的地位。諸侯立誓不可壅塞河川、不可囤糧禁售、不可擅換嫡子。西元前 643 年桓公去世，諸子爭位，齊國霸業隨之結束。'],
{r:[R('qi','qihuan','linzi 35.9,116.4 kuiqiu')],works:[W(LY,LYA,['Confucius credits Guan Zhong with holding the world together.','孔子把匡正天下的功勞歸給管仲。'],'管仲相桓公，霸諸侯，一匡天下。','Guan Zhong served Duke Huan as minister, made him leader of the lords, and set all under heaven right.',ws('論語/憲問第十四'))]});
E('hong','hegemon',-638,'hong','chu song','songxiang','sg sa x8',['Battle of the Hong River','泓水之戰'],['Duke Xiang of Song wants to follow Duke Huan as leader. He refuses to attack while the Chu army is crossing the river, and again before it has formed up. His army is routed and he dies of his wound the next year. Chen, Cai and other small states now follow Chu.','宋襄公想接替齊桓公稱霸。楚軍渡河時他不肯攻擊，上岸後尚未列陣也不肯動手，結果宋軍大敗，他自己受傷，隔年去世。戰後陳、蔡等小國多依附楚國。'],
{r:[R('song','songxiang','shangqiu hong'),R('chu',['Chu army','楚軍'],'nanyang chencai hong')],set:'chu:chencai,eastchu',works:[W(ZZ,ZQM,['The duke defends himself with the old code of war. His own minister replies that he does not understand war.','襄公用古代戰爭禮法替自己辯護，大臣子魚則直說國君不懂打仗。'],'君子不重傷，不禽二毛。','A gentleman does not wound a man twice, nor capture those with grey in their hair.',ws('春秋左氏傳/僖公'))]});
E('chonger','hegemon',{y:-655,y2:-636},'jiang','jin qin','jinwen qinmu','jw qm',['Chong\'er comes home after nineteen years','重耳流亡十九年'],['Driven out by his father\'s court intrigue, Prince Chong\'er lives among the Di and then in Wey, Qi, Cao, Song, Zheng, Chu and Qin. In 636 BC Duke Mu of Qin sends him home with an army, and at about sixty he becomes Duke Wen of Jin.','公子重耳因宮廷陰謀出逃，先住在狄地，又走遍衛、齊、曹、宋、鄭、楚、秦。西元前 636 年，秦穆公派兵護送他回國即位，就是晉文公。'],
{date:{y:-636},r:[R('jin','jinwen','jiang 37.6,111.6 35.7,115.0 linzi 35.1,115.5 shangqiu xinzheng ying yong jiang')],works:[W(ZZ,ZQM,['Even his opponent, the king of Chu, sees heaven\'s hand in it.','連對手楚成王都認為這是天意。'],'險阻艱難，備嘗之矣；民之情偽，盡知之矣。','Dangers and hardships, he has tasted them all; the truth and falsehood of men, he knows them all.',ws('春秋左氏傳/僖公'))],unc:['Sources disagree on his age. The Shiji makes him 62 at his accession; other evidence suggests about 36.','他的年齡有兩說：依《史記》即位時六十二歲，依其他史料推算則約三十六歲。']});
E('chengpu1','hegemon',{y:-632,m:4,approx:1},'chengpu','jin chu','jinwen ziyu','cp jw',['Chengpu: Jin falls back three stages','城濮：退避三舍'],['Chu besieges Song, and Jin answers by seizing Chu\'s allies Cao and Wey. When the Chu commander Ziyu advances, Duke Wen withdraws three days\' march, keeping a promise made in exile and drawing the enemy on.','楚軍圍攻宋國，晉國則攻取楚的盟友曹、衛。楚將子玉逼近時，晉文公後撤三舍，既履行流亡時的承諾，也把敵人引到有利的位置。'],
{grp:'chengpu',r:[R('chu','ziyu','shangqiu 35.1,115.4 chengpu'),R('jin','jinwen','jiang 35.2,113.5 35.2,115.4 chengpu')],works:[W(ZZ,ZQM,['The promise, given years earlier to the king of Chu over dinner.','這是當年流亡楚國時，重耳在宴席上對楚王許下的承諾。'],'其辟君三舍。','I would withdraw three stages before your lordship.',ws('春秋左氏傳/僖公'))]});
E('chengpu2','hegemon',{y:-632,m:4,approx:1},'chengpu','jin chu','jinwen ziyu','cp jw x8 x9',['Chengpu: both wings of Chu collapse','城濮：楚軍兩翼潰敗'],['Jin\'s left wing covers its horses with tiger skins and shatters the troops of Chen and Cai. The other wing feigns flight, dragging branches to raise dust, then turns on its pursuers. The Chu centre survives, but Ziyu kills himself. The king names Duke Wen leader of the lords. The king had already given Jin land south of the Taihang mountains in 635 BC. From then on Jin\'s power reaches Henei, on the north bank of the Yellow River.','晉軍一翼給戰馬披上虎皮，擊潰陳、蔡部隊；另一翼佯裝敗退，拖著樹枝揚起塵土，再回頭夾擊追兵。楚國中軍雖得以保全，子玉仍自殺謝罪。周王冊封晉文公為諸侯之長。周王在前 635 年已把太行山以南的土地賜給晉國，晉的勢力由此伸到黃河北岸的河內一帶。'],
{grp:'chengpu',zoom:[0.4,0.55],units:[{ll:[35.62,115.45],f:'jin',n:['Jin centre (Xian Zhen)','晉中軍（先軫）']},{ll:[35.60,115.58],f:'jin',n:['Jin lower army, tiger skins (Xu Chen)','晉下軍蒙虎皮（胥臣）']},{ll:[35.61,115.31],f:'jin',n:['Jin upper army, feigned retreat (Hu Mao)','晉上軍佯退（狐毛）']},{ll:[35.49,115.45],f:'chu',n:['Chu centre (Ziyu)','楚中軍（子玉）']},{ll:[35.50,115.58],f:'chu',n:['Chen and Cai broken','陳、蔡軍潰'],x:1},{ll:[35.50,115.31],f:'chu',n:['Chu left cut off (Zixi)','楚左師遭夾擊（子西）'],x:1}],r:[],set:'wey:weireg jin:henei',works:[W(ZZ,ZQM,['The Zuozhuan counts the chariots with their gleaming harness.','《左傳》細數晉軍的戰車與閃亮的馬具。'],'晉車七百乘，韅、靷、鞅、靽。','Jin had seven hundred chariots, complete with girths, traces, breast-straps and cruppers.',ws('春秋左氏傳/僖公'))],unc:['Positions follow the order of battle in the Zuozhuan; the ground itself is not known. The map hands the Anyang area to Jin at this point; the exact year is not recorded.','部隊相對位置依《左傳》的列陣，實際戰場地點不詳。地圖在這一幕把安陽一帶劃歸晉國，確切年份史書沒有記載。']});
E('yao','hegemon',-627,'xiao','jin qin','qinmu','yo2 qm',['Jin ambushes Qin at Mount Xiao','殽之戰'],['Duke Mu of Qin sends an army a thousand li to surprise Zheng. A merchant named Xian Gao meets it and pretends that Zheng is ready. On the way home the Qin army is annihilated in the Xiao gorges.','秦穆公派兵千里偷襲鄭國，途中遇上商人弦高，他假裝鄭國早有準備。秦軍回程時在殽山峽谷遭晉軍伏擊，全軍覆沒。'],
{r:[R('qin',['Mengming Shi','孟明視'],'yong 34.6,110.3 luoyi 34.6,113.0'),R('jin',['Jin army','晉軍'],'jiang guo xiao')],works:[W(ZZ,ZQM,['Old Jian Shu weeps as the army marches out.','老臣蹇叔在出兵時痛哭送行。'],'吾見師之出，而不見其入也！','I see the army going out, but I shall not see it come back.',ws('春秋左氏傳/僖公'))]});
E('xirong','hegemon',-623,'yong','qin nomad','qinmu','qm sa',['Duke Mu turns west','秦穆公稱霸西戎'],['Shut out of the east, Duke Mu wins over You Yu, an adviser of the Rong, and conquers the peoples to the west. Qin becomes a large state on the edge of the Zhou world.','東進之路受阻，秦穆公轉而延攬熟悉戎人的由余，征服西方諸戎，秦國成為周朝世界邊緣的大國。'],
{r:[R('qin','qinmu','yong longxi'),R('qin','qinmu','yong 35.6,107.3')],set:'qin:zhouyuan,guanzhong',works:[W(SJ,SMQ,['The Shiji sums up the gains.','《史記》總結秦國的收穫。'],'益國十二，開地千里，遂霸西戎。','He added twelve states, opened a thousand li of land, and so became master of the Western Rong.',ws('史記/卷005'))],unc:['Qin had been retaking Guanzhong since the 8th century BC; the map marks the change here.','秦國從西元前八世紀起就逐步收復關中，圖上集中在此時變更。']});
E('ding','hegemon',-606,'luoyi','chu zhou','chuzhuang','cz sa',['Chu asks the weight of the cauldrons','楚莊王問鼎'],['After a campaign against the Rong, King Zhuang of Chu parades his army outside the Zhou capital and asks how heavy the nine royal cauldrons are, the symbols of the dynasty. The question is a threat.','楚莊王討伐戎人後，在周都郊外閱兵，詢問象徵王權的九鼎有多重。這個問題等於威脅。'],
{r:[R('chu','chuzhuang','ying nanyang luoyi')],works:[W(ZZ,ZQM,['The royal envoy Wangsun Man answers.','周大夫王孫滿如此回答。'],'在德不在鼎。','It depends on virtue, not on the cauldrons.',ws('春秋左氏傳/宣公'))]});
E('bi','hegemon',-597,'bi','chu jin zheng','chuzhuang','bi cz',['Battle of Bi: Chu beats Jin','邲之戰'],['Chu forces Zheng to submit after a siege. The Jin army arrives too late and its commanders quarrel. Chu attacks and the Jin troops flee over the Yellow River, hacking at the fingers of men who cling to the boats.','楚軍圍城迫使鄭國屈服。晉軍遲來，將領又意見不合，遭楚軍突擊後搶渡黃河逃命，船上的人砍斷攀住船舷者的手指。'],
{r:[R('chu','chuzhuang','ying nanyang xinzheng bi'),R('jin',['Xun Linfu','荀林父'],'jiang 35.1,113.2 bi')],set:'chu:zhengreg',works:[W(ZZ,ZQM,['Urged to build a mound of enemy dead, King Zhuang refuses and explains the character for "martial".','有人勸莊王堆積敵屍誇耀戰功，他拒絕了，並解釋「武」字的意義。'],'夫文，止戈為武。','In writing, to stop the spear is what makes "martial".',ws('春秋左氏傳/宣公'))]});
E('an','hegemon',-589,'an','jin qi lu wey','xike','an sa',['Battle of An','鞌之戰'],['Qi attacks Lu and Wey, and Jin comes to their aid. The Jin commander Xi Ke, wounded by an arrow, keeps drumming. The duke of Qi is chased three times round Mount Huabuzhu and escapes by changing places with his attendant.','齊國攻打魯、衛，晉國前來救援。晉軍主帥郤克中箭流血仍不停擊鼓。齊頃公被追得繞華不注山跑了三圈，靠與車右逢丑父換位才脫身。'],
{r:[R('jin','xike','xintian 35.6,114.9 an'),R('qi',['Duke Qing of Qi','齊頃公'],'linzi an')],works:[W(ZZ,ZQM,['The duke of Qi was sure of an easy win.','齊頃公戰前信心滿滿。'],'余姑翦滅此而朝食。','I shall wipe these fellows out first and then have breakfast.',ws('春秋左氏傳/成公'))]});
E('wuchen','hegemon',-584,'wucity','wu chu jin','','ws sa x10',['Jin arms Wu against Chu','晉國扶植吳國'],['Wuchen, a Chu noble who has fled to Jin, goes to Wu with chariots and teaches its people to drive and to fight in formation. A distant state on the lower Yangtze becomes a permanent threat in Chu\'s rear. South of Wu, its neighbour Yue is also growing into a state.','投奔晉國的楚國貴族巫臣帶著戰車到吳國，教吳人駕車列陣。原本偏遠的長江下游小國，從此成為楚國後方的長期威脅。吳國以南的越國也在此時興起。'],
{r:[R('jin',['Wuchen','巫臣'],'xintian 34.8,115.4 34.0,118.0 wucity')],set:'wu:wureg yue:yuereg',works:[W(ZZ,ZQM,['Chu had killed Wuchen\'s kin. This is the letter he sent back.','楚國殺了巫臣的族人，他寫信回敬。'],'余必使爾罷於奔命以死。','I will see to it that you are run ragged to your deaths.',ws('春秋左氏傳/成公'))]});
E('yanling','hegemon',{y:-575,m:6,approx:1},'yanling','jin chu zheng','','yl sa x11',['Battle of Yanling','鄢陵之戰'],['Jin and Chu meet again over Zheng. Jin concentrates its best troops against the Chu wings, and King Gong of Chu loses an eye to an arrow. The Chu commander is too drunk to hold a council that night, and the army withdraws. Zheng is no longer firmly held by Chu. It swings between the two powers until it settles with Jin in 562 BC.','晉、楚再次為鄭國交戰。晉軍集中精銳攻擊楚軍兩翼，楚共王被射中眼睛。當晚楚軍主帥子反醉酒無法議事，楚軍連夜撤退。楚國從此無法牢牢控制鄭國，鄭在兩強之間搖擺，直到前 562 年才穩定歸附晉國。'],
{r:[R('jin',['Luan Shu','欒書'],'xintian 35.0,113.4 yanling'),R('chu',['King Gong of Chu','楚共王'],'ying nanyang yanling')],set:'zheng:zhengreg',works:[W(ZZ,ZQM,['The king of Chu watches from a tower-cart while a defector explains what the Jin camp is doing.','楚王登上巢車觀察晉營，由叛逃者在旁解說。'],'甚囂，且塵上矣。','It is very noisy, and the dust is rising.',ws('春秋左氏傳/成公'))]});
E('mibing','hegemon',-546,'shangqiu','jin chu song qi qin','','sa',['The peace conference at Song','弭兵之會'],['Worn out by a century of war, fourteen states meet at the Song capital. The allies of Jin and of Chu agree to pay court to both. The two great powers do not fight a major war again for about forty years.','歷經百年爭戰，十四國在宋國都城會盟，約定晉、楚的盟國要同時朝見兩國。此後約四十年，兩大強國沒有再發生大戰。'],
{r:[R('jin',['Zhao Wu','趙武'],'xintian 35.0,113.6 shangqiu'),R('chu',['Qu Jian','屈建'],'ying chencai shangqiu')],works:[W(ZZ,ZQM,['The formula agreed on by both sides.','雙方同意的方案。'],'晉楚之從，交相見也。','Let the followers of Jin and Chu pay visits to each other\'s courts.',ws('春秋左氏傳/襄公'))]});
E('zichan','wuyue',-536,'xinzheng','zheng','zichan','zc sa',['Zichan casts the law in bronze','子產鑄刑書'],['Zichan, chief minister of little Zheng, has the penal code cast on a bronze vessel for all to see. It is the first known publication of law in China. A friend in Jin writes that people will now argue over every word.','小國鄭國的執政子產把刑法鑄在青銅器上公開，是中國已知最早的成文法公布。晉國友人叔向寫信反對，認為百姓從此會為每個字爭訟。'],
{works:[W(ZZ,ZQM,['Earlier he had refused to close the village schools where people criticised him.','更早之前，有人建議關閉百姓議論朝政的鄉校，子產拒絕了。'],'其所善者，吾則行之；其所惡者，吾則改之。是吾師也。','What they approve I carry out; what they dislike I change. They are my teachers.',ws('春秋左氏傳/襄公'))]});
E('boju1','wuyue',-506,'boju','wu chu','helu wuzixu sunwu','bj st x12 x13',['Battle of Boju','柏舉之戰'],['King Helü of Wu, with the Chu exile Wu Zixu, sails up the Huai, marches overland and meets the Chu army at Boju. His brother Fugai charges without orders and breaks it. Wu had already taken Chu\'s strongholds on the Huai, such as Zhoulai and Zhongli, one after another.','吳王闔閭與楚國流亡者伍子胥沿淮河西進，再捨舟登陸，在柏舉與楚軍對陣。闔閭之弟夫概未奉命就率部衝鋒，擊潰楚軍。在此之前，吳國已陸續奪下州來、鍾離等楚國在淮河沿岸的據點。'],
{grp:'boju',r:[R('wu','helu','wucity 33.0,118.4 32.5,116.0 boju'),R('chu',['Nang Wa','囊瓦'],'ying panlong boju')],set:'wu:huaireg,hanjiang',works:[W(['The Art of War','《孫子兵法》'],['Attributed to Sun Wu','傳為孫武'],['The best-known line of the book that carries Sun Wu\'s name.','這部以孫武為名的兵書裡最有名的一句。'],'知彼知己者，百戰不殆。','Know the enemy and know yourself, and in a hundred battles you will not be in danger.',ws('孫子兵法/謀攻'))],unc:['The Shiji puts Sun Wu in this campaign, but the Zuozhuan never mentions him, and many scholars date the Art of War to the Warring States.','《史記》說孫武參與此役，《左傳》卻完全沒提到他；許多學者認為《孫子兵法》成書於戰國時代。']});
E('boju2','wuyue',-506,'ying','wu chu qin','helu wuzixu','bj ws',['Wu enters the Chu capital','吳師入郢'],['Wu wins five fights in quick succession and occupies Ying. King Zhao of Chu flees to Sui. A Chu minister weeps in the Qin court for seven days until Qin sends troops, and with a revolt at home and Yue raiding Wu, Helü has to withdraw.','吳軍連勝五仗，占領郢都，楚昭王逃往隨國。楚臣申包胥在秦廷痛哭七日，終於求得秦軍出兵；加上國內叛變與越國偷襲，闔閭只好撤退。'],
{grp:'boju',r:[R('wu','helu','boju 30.9,113.6 ying'),R('chu',['King Zhao of Chu','楚昭王'],'ying suicity'),R('qin',['Qin relief army','秦國援軍'],'yong 33.7,110.4 32.4,112.6')],set:'wu:yingreg',works:[W(SJ,SMQ,['The Shiji says Wu Zixu dug up the late king of Chu and gave the corpse three hundred lashes to avenge his father. Rebuked by a friend, he gives this answer.','《史記》說伍子胥為父報仇，掘出楚平王屍體鞭打三百下。友人責備他，他如此回答。'],'吾日暮途遠，吾故倒行而逆施之。','For me the day is late and the road is long; so I walk backwards and act against the rules.',ws('史記/卷066'))],unc:['The Zuozhuan does not mention the whipping of the corpse. Some early texts say only that he struck the tomb.','《左傳》沒有鞭屍的記載，部分早期文獻只說他鞭打墳墓。']});
E('jiagu','wuyue',-500,'jiagu','lu qi','kongzi','cf bj',['Confucius in office at Jiagu','孔子與夾谷之會'],['Confucius, then about fifty and serving Lu, accompanies his duke to a meeting with Qi. The Zuozhuan says he foiled an attempt to seize the duke, and Qi gave back some land. In the south, Chu has recovered its capital after Wu withdrew in 505 BC.','約五十歲的孔子在魯國任官，陪同魯定公與齊國會盟。《左傳》記載他挫敗齊國挾持魯君的企圖，齊國歸還部分土地。南方的楚國則在前 505 年吳軍撤走後收復郢都。'],
{set:'chu:yingreg',r:[R('lu','kongzi','yanqufu jiagu')],works:[W(LY,LYA,['His view of an age in which lords, not the king, made war.','孔子對諸侯自行征戰的時代所下的評語。'],'天下有道，則禮樂征伐自天子出；天下無道，則禮樂征伐自諸侯出。','When the world has the Way, rites, music and war come from the Son of Heaven. When it has lost the Way, they come from the lords.',ws('論語/季氏第十六'))]});
E('travels','wuyue',{y:-497,y2:-484},'yanqufu','lu wey song chu','kongzi','cf',['Confucius travels from court to court','孔子周遊列國'],['Unable to carry out his ideas in Lu, Confucius spends about fourteen years in Wey, Song, Chen and Cai looking for a ruler who will listen. None gives him real power. Back home he teaches, and his students carry his ideas on.','孔子在魯國無法施展抱負，花了約十四年走訪衛、宋、陳、蔡等國，尋找願意採納的君主，卻沒有人真正重用他。回國後他專心教學，思想由學生傳了下去。'],
{r:[R('lu','kongzi','yanqufu 35.7,115.0 shangqiu xinzheng 33.7,114.9 33.0,114.2 35.7,115.0 yanqufu')],works:[W(LY,LYA,['A gatekeeper\'s remark about him.','守城門的人對他的評語。'],'是知其不可而為之者與？','Is that the one who knows it cannot be done and does it anyway?',ws('論語/憲問第十四'))],unc:['The order of his journeys is uncertain.','他行程的先後順序並不確定。']});
E('zuili','wuyue',-496,'zuili','yue wu','goujian helu','ws gj',['Zuili: King Helü dies of a wounded toe','檇李之戰：闔閭身死'],['Wu attacks Yue at a moment of mourning. Goujian sends out condemned men who cut their own throats in front of the Wu lines, then strikes while the enemy stares. Helü is wounded in the foot and dies on the way home.','吳國趁越國國喪進攻。句踐派死囚走到吳軍陣前自刎，趁對方看得發愣時突擊。闔閭腳部受傷，死於歸途。'],
{r:[R('wu','helu','wucity zuili'),R('yue','goujian','kuaiji zuili')],works:[W(ZZ,ZQM,['Fuchai has a man stand in his courtyard and ask him every time he passes. This is his answer.','夫差派人站在庭中，每次經過都要問他是否忘了殺父之仇，他如此回答。'],'唯，不敢忘！','Yes. I would not dare forget.',ws('春秋左氏傳/定公'))]});
E('fujiao','wuyue',-494,'fujiao','wu yue','fuchai goujian wuzixu','fc gj',['Fuchai crushes Yue','夫椒之戰：句踐受辱'],['Fuchai avenges his father at Fujiao and surrounds Goujian on Mount Kuaiji with 5,000 men. Against Wu Zixu\'s advice he accepts Yue\'s submission and lets its king live.','夫差在夫椒大敗越軍，為父報仇，把句踐與五千殘兵圍困在會稽山。他不聽伍子胥勸告，接受越國投降，留下句踐性命。'],
{r:[R('wu','fuchai','wucity fujiao kuaiji')],set:'wu:yuereg',works:[W(ZZ,ZQM,['Wu Zixu\'s prophecy as he leaves the hall.','伍子胥退下後的預言。'],'越十年生聚，而十年教訓，二十年之外，吳其為沼乎！','Ten years for Yue to breed and gather, ten years to teach and train; beyond twenty years, Wu will be a swamp.',ws('春秋左氏傳/哀公')),W(SJ,SMQ,['The Shiji has Goujian hang a gall bladder by his seat and taste it at every meal. "Sleeping on brushwood" was added by much later writers.','《史記》說句踐在座位旁掛苦膽，吃飯前都要嘗一口。「臥薪」則是更晚才加上的情節。'],'女忘會稽之恥邪？','Have you forgotten the shame of Kuaiji?',ws('史記/卷041'))]});
E('hangou','wuyue',{y:-486,y2:-484},'hancity','wu qi','fuchai wuzixu','fc ws',['Wu digs a canal north and beats Qi','開鑿邗溝與艾陵之戰'],['To carry supplies north, Fuchai digs the Han canal between the Yangtze and the Huai, the oldest part of what became the Grand Canal. In 484 BC he destroys a Qi army at Ailing. Wu Zixu, who keeps warning about Yue, is ordered to kill himself.','為了向北運糧，夫差開鑿連接長江與淮河的邗溝，這是後來大運河最古老的一段。西元前 484 年他在艾陵大敗齊軍。一再警告越國威脅的伍子胥則被賜死。'],
{r:[R('wu','fuchai','wucity hancity 33.5,119.1 34.6,118.0 36.2,117.6')],set:'wu:xureg',works:[W(SJ,SMQ,['Wu Zixu\'s last request.','伍子胥的遺言。'],'抉吾眼縣吳東門之上，以觀越寇之入滅吳也。','Tear out my eyes and hang them on the east gate of Wu, so that I may watch the Yue raiders come in and destroy it.',ws('史記/卷066'))]});
E('huangchi','wuyue',-482,'huangchi','wu jin yue','fuchai goujian','fc gj',['Fuchai at Huangchi, Yue at the gates','黃池之會，越軍襲吳'],['Fuchai takes his best army far north to dispute first place with Jin at Huangchi. Goujian attacks the undefended Wu capital and captures the crown prince. Fuchai kills seven messengers to keep the news from the other lords.','夫差率精銳北上黃池，與晉國爭當盟主。句踐趁機攻入空虛的吳都，俘殺太子。夫差為了封鎖消息，連殺七名報信的人。'],
{r:[R('wu','fuchai','wucity hancity 34.2,117.0 huangchi'),R('yue','goujian','kuaiji wucity')],set:'yue:yuereg'});
E('lin','wuyue',{y:-481,y2:-479},'yanqufu','lu qi','kongzi','cf sa',['The Annals end and Confucius dies','《春秋》絕筆與孔子去世'],['The Spring and Autumn Annals stop in 481 BC with the capture of a strange beast, the lin. In the same year the minister Tian Chang kills the ruler of Qi, and his family will later take the throne. Confucius dies in 479 BC.','《春秋》在西元前 481 年記到「西狩獲麟」便停筆。同年齊國大臣田常弒君，田氏後來取代了齊國君位。孔子於西元前 479 年去世。'],
{works:[W(['Gongyang Commentary','《公羊傳》'],['Compiled in writing in the Western Han','西漢寫定成書'],['It says Confucius wept over the lin and cried that his way had come to an end.','書中說孔子見到麒麟時掩面哭泣，感嘆自己的理想已到盡頭。'],'吾道窮矣。','My way is at its end.',ws('春秋公羊傳/哀公')),W(SJ,SMQ,['Sima Qian, visiting his house centuries later, could not tear himself away.','數百年後司馬遷參觀孔子故居，流連不忍離去。'],'高山仰止，景行行止。雖不能至，然心鄉往之。','The high mountain, I look up to it; the bright road, I walk it. Though I cannot arrive, my heart turns that way.',ws('史記/卷047'))]});
E('wufall','wuyue',-473,'wucity','yue wu','goujian fuchai','gj fc x14',['Yue destroys Wu','越滅吳'],['After a long siege of the capital, Goujian offers Fuchai a small village to live in. Fuchai refuses and kills himself. Yue moves north and joins the ranks of the great powers. The sword of Goujian, still sharp, was found in a Chu tomb in 1965. Yue hands the land along the Huai to Chu.','經過長期圍城，句踐提議讓夫差到小地方安度餘生，夫差拒絕並自殺。越國北上，躋身強國之列。1965 年，仍然鋒利的越王句踐劍在湖北一座楚墓中出土。越國把淮河沿岸的土地讓給楚國。'],
{r:[R('yue','goujian','kuaiji zuili wucity 33.6,119.0')],set:'yue:wureg,hanjiang,xureg chu:huaireg',works:[W(SJ,SMQ,['The minister Fan Li leaves Yue and warns a colleague to do the same. The colleague stays and is forced to die.','功臣范蠡離開越國，寫信勸文種也走，文種沒走，後來被賜死。'],'蜚鳥盡，良弓藏；狡兔死，走狗烹。','When the birds are gone the good bow is put away; when the hares are dead the hounds are boiled.',ws('史記/卷041'))]});
E('jinyang1','end',{y:-455,y2:-453},'jinyang','jin trio','zhiyao zhaowuxu','jy ji x12',['Zhi Bo floods Jinyang','智伯水淹晉陽'],['Four noble families now run Jin. The strongest, Zhi Yao, demands land from the others. Zhao refuses and is besieged at Jinyang by Zhi, Wei and Han. A diverted river rises to within a few feet of the wall tops. The Taiyuan basin had been won from the Di after a Jin victory in 541 BC, and Jinyang is the Zhao clan\'s base there.','晉國大權已落入四大卿族手中。最強的智瑤向其他三家索地，趙氏拒絕，被智、魏、韓聯軍圍困於晉陽。敵軍引水灌城，水面離城頭只剩幾尺。太原盆地是晉國在前 541 年擊敗狄人後逐步取得的，晉陽就是趙氏在當地的根據地。'],
{grp:'jinyang',r:[R('jin','zhiyao','xintian 36.6,111.8 jinyang')],set:'trio:taiyuan',works:[W(['Zizhi Tongjian','《資治通鑑》'],['Sima Guang, 1084','司馬光，1084 年成書'],['Sima Guang makes Zhi Bo his great example of talent without virtue.','司馬光以智伯為「有才無德」的反面教材。'],'智伯之亡也，才勝德也。','Zhi Bo perished because his talent outran his virtue.',ws('資治通鑑/卷001'))]});
E('jinyang2','end',-453,'jinyang','trio jin','zhaowuxu zhiyao','jy ji x15',['Three families turn on Zhi and divide Jin','三家滅智'],['A Zhao envoy slips out by night and tells Wei and Han that they will be next. They change sides, turn the water on the Zhi camp, and Zhi Yao is killed. Zhao, Wei and Han share out Jin. Fifty years later the king recognises them as states, and the Warring States story begins. Shangdang and southern Hebei, already in the clans\' hands, are divided as well.','趙氏密使趁夜出城，告訴魏、韓兩家下一個就輪到他們。兩家倒戈，把河水反灌智軍，智瑤被殺，趙、魏、韓瓜分晉國。五十年後周王承認三家為諸侯，接著就是戰國時代。早已在各卿族手中的上黨與冀南，也一併分掉。'],
{grp:'jinyang',r:[R('trio','zhaowuxu','jinyang 37.5,112.4')],set:'trio:jinnan,hedong,shangdang,henei,xinghebei',works:[W(['Strategies of the Warring States','《戰國策》'],['Compiled by Liu Xiang, 1st century BC','劉向編訂，西元前一世紀'],['The envoy uses the same proverb that failed to save Guo two centuries earlier.','密使用的正是兩百年前沒能救下虞國的那句諺語。'],'脣亡則齒寒。','When the lips are gone, the teeth are cold.',ws('戰國策/卷18')),W(SJ,SMQ,['The Shiji adds the retainer Yu Rang, who paints his body and swallows charcoal to disguise himself and avenge Zhi Bo.','《史記》另記智伯家臣豫讓，漆身吞炭改變容貌聲音，只為替主人報仇。'],'士為知己者死，女為說己者容。','A man dies for the one who understands him; a woman adorns herself for the one who delights in her.',ws('史記/卷086'))]});
E('caifall','eve',{y:-447,y2:-445},'xiacai','chu','huichu','hc ca',['Chu swallows Cai and Qi','楚滅蔡、滅杞'],['With Wu gone and Yue unable to hold the Huai valley, Chu moves east. It ends the old state of Cai in 447 BC and the small state of Qi (杞) two years later, and pushes its border to the Si River.','吳國已亡，越國又無力控制江淮以北，楚國趁勢東進。前 447 年滅蔡，兩年後滅杞，疆域推進到泗水一帶。'],
{r:[R('chu',['Chu army','楚軍'],'ying 32.3,114.2 xiacai')],works:[W(SJ,SMQ,['The Shiji explains the advance by the weakness of Yue.','《史記》說明楚國東進，是因為越國控制不了江淮以北。'],'是時越已滅吳而不能正江、淮北；楚東侵，廣地至泗上。','Yue had destroyed Wu but could not control the land north of the Yangtze and Huai. Chu pushed east and widened its territory to the Si.',ws('史記/卷040'))]});
E('mozi','eve',{y:-440,approx:1},'ying','chu song','mozi lubang','mz lb',['Mozi talks Chu out of attacking Song','墨子止楚攻宋'],['The craftsman Gongshu Ban builds scaling ladders for a Chu attack on Song. Mozi walks to the Chu capital and argues against it. His own school, which trained men to defend towns, recorded how he beat every attack in a tabletop contest.','工匠公輸盤替楚國造雲梯，準備攻宋。墨子步行趕到楚都勸阻。墨家擅長守城，他們的書記載墨子在模擬攻防中一一化解對方的攻法。'],
{r:[R('lu','mozi','yanqufu shangqiu 33.0,113.6 ying',1)],works:[W(['Mozi, "Gongshu"','《墨子・公輸》'],['Followers of Mozi, about the 4th century BC','墨家後學，約西元前四世紀'],['A belt stands for the city wall and small sticks for the machines.','墨子以腰帶當城牆，以小木片當器械。'],'公輸盤九設攻城之機變，子墨子九距之。','Nine times Gongshu Ban changed his engines of attack, and nine times Master Mozi held him off.',ws('墨子/公輸'))],unc:['The year is an estimate. The story comes from Mozi\'s own followers.','年份為推估，故事出自墨家自己的記載。']});
E('zengtomb','eve',{y:-433,approx:1},'suicity','local chu','yizeng huichu','zt',['The bells of Marquis Yi of Zeng','曾侯乙編鐘'],['The ruler of the small state of Zeng is buried with a set of 65 bronze bells that can still be played, and with thousands of other objects. One bell was a gift from King Hui of Chu, whose inscription dates the burial to 433 BC or soon after. The tomb was found in 1977.','小國曾的國君下葬，陪葬品數以千計，包括一套至今仍能演奏的六十五件編鐘。其中一件鎛鐘是楚惠王所贈，銘文讓學者推定下葬在前 433 年或稍後。墓葬於 1977 年發現。'],{});
E('jufall','eve',-431,'jucity','chu','jianchu','ju',['Chu destroys Ju','楚滅莒'],['King Jian of Chu opens his reign with a march to the north-east and ends the state of Ju, close to the Shandong coast.','楚簡王即位之初便向東北用兵，滅掉靠近山東海岸的莒國。'],
{r:[R('chu',['Chu army','楚軍'],'ying 32.6,116.0 34.2,117.8 jucity',1)],works:[W(SJ,SMQ,['One short line in the Shiji is almost all that is recorded.','《史記》只留下短短一句。'],'簡王元年，北伐滅莒。','In his first year King Jian campaigned north and destroyed Ju.',ws('史記/卷040'))]});
E('dukeyou','eve',{y:-430,approx:1},'xintian','jin trio','','yj ji',['The Duke of Jin bows to his own ministers','晉君反朝三家'],['The ruling house of Jin still exists in name. Duke You keeps only two towns, Jiang and Quwo, and has to pay court to the heads of Zhao, Wei and Han.','晉國公室名義上仍在，但晉幽公只剩絳與曲沃兩城，反過來要去朝見趙、魏、韓三家的領袖。'],
{works:[W(SJ,SMQ,['The Shiji on a ruler afraid of his vassals.','《史記》寫國君畏懼臣下的處境。'],'幽公之時，晉畏，反朝韓、趙、魏之君。獨有絳、曲沃，餘皆入三晉。','In Duke You\'s time Jin was afraid and paid court to the lords of Han, Zhao and Wei. It kept only Jiang and Quwo. All the rest went to the three.',ws('史記/卷039'))],unc:['Sources disagree on Duke You\'s reign dates by several years.','各書所記晉幽公在位年代相差數年。']});
E('ximenbao','eve',{y:-421,approx:1},'yecity','trio','ximen weiwen','xm wn',['Ximen Bao ends the river god\'s weddings','西門豹治鄴'],['Marquess Wen of Wei sends Ximen Bao to govern Ye, on the Zhang River. He is remembered for stopping the sacrifice of girls to the river god and for digging canals that watered the fields.','魏文侯派西門豹治理漳水邊的鄴縣。他因廢除為河伯娶婦的惡俗、開渠引水灌溉農田而留名。'],
{works:[W(['Shiji, added chapter','《史記・滑稽列傳》補篇'],['Chu Shaosun, 1st century BC','褚少孫補，西元前一世紀'],['Ximen Bao says the chosen girl is not pretty enough and sends the old shamaness into the river to tell the god to wait.','西門豹說新娘不夠漂亮，要老巫婆先下河去通報河伯。'],'即使吏卒共抱大巫嫗投之河中。','He had his men lift the old shamaness and throw her into the river.',ws('史記/卷126'))],unc:['The canals are well attested, though some texts credit a later governor, Shi Qi. The drowning scene is a story written down three centuries later.','開渠一事有多種記載，但也有古書歸功於後來的史起。投巫情節則是三百年後才寫下的故事。']});
E('likui','eve',{y:-415,approx:1},'anyi','trio','likui weiwen','lk wn',['Li Kui\'s reforms in Wei','李悝變法'],['Li Kui, chief minister of Marquess Wen, pushes farmers to get more from each field and has the state buy grain in good years and sell it in bad ones. A law code is also credited to him. Wei becomes the strongest of the three.','魏文侯的相李悝推行「盡地力之教」，要求農民提高產量，並由官府豐年買糧、荒年賣糧，穩定糧價。相傳他還編成《法經》。魏國因此成為三家中最強的一家。'],
{works:[W(['Book of Han','《漢書》'],['Ban Gu, 1st century AD','班固，西元一世紀'],['The Treatise on Food and Money preserves his argument about grain prices.','〈食貨志〉保存了他對糧價的論述。'],'糴甚貴傷民，甚賤傷農。','Grain that is too dear hurts the people; grain that is too cheap hurts the farmers.',ws('漢書/卷024'))],unc:['The exact year is unknown. Whether the law code existed in the form later described is debated.','確切年份不詳；《法經》是否如後世所述，學界仍有爭論。']});
E('wuqi','eve',{y:-409,y2:-408},'shaoliang','trio qin','wuqi weiwen','wq wn',['Wu Qi takes Hexi from Qin','吳起取秦河西'],['Wei crosses the Yellow River and takes five Qin towns, then builds forts to hold the land. Wu Qi stays on as governor. Qin falls back to the Luo River and digs in along its bank.','魏軍渡過黃河，奪下秦國五城並築城固守，由吳起鎮守。秦國退守洛水，沿岸挖溝築壘。'],
{r:[R('trio','wuqi','anyi shaoliang 34.9,109.9')],works:[W(SJ,SMQ,['Wu Qi eats and marches with his men and sucks the pus from a soldier\'s sore. The man\'s mother weeps, because the same kindness made her husband fight to the death.','吳起與士卒同甘共苦，替士兵吸出膿瘡。士兵的母親聽了痛哭，因為丈夫當年就是受此恩惠而戰死。'],'卒有病疽者，起為吮之。卒母聞而哭之。','A soldier had an abscess and Wu Qi sucked it clean. The soldier\'s mother heard and wept.',ws('史記/卷065')),W(SJ,SMQ,['The same retreat seen from Qin.','秦國一方對這次退守的記載。'],'塹洛，城重泉。','They dug in along the Luo and walled Chongquan.',ws('史記/卷005'))],unc:['Hexi, the strip west of the Yellow River, is too narrow to colour separately on this map.','河西是黃河西岸的狹長地帶，本圖沒有單獨上色。']});
E('zhongshan406','eve',-406,'gucity','trio nomad','yueyang weiwen','zg wn',['Wei conquers Zhongshan','魏滅中山'],['After three years of war the Wei general Yue Yang takes Zhongshan, a state founded by the Di in the hills of Hebei. Marquess Wen gives it to his heir. Zhongshan is restored a generation later.','魏將樂羊苦戰三年，攻下白狄在河北山地建立的中山國，魏文侯把它封給太子。約一個世代後中山復國。'],
{r:[R('trio','yueyang','anyi 36.4,113.6 37.4,114.5 gucity',1)],set:'trio:zhongsreg',works:[W(['Strategies of the Warring States','《戰國策》'],['Compiled by Liu Xiang, 1st century BC','劉向編訂，西元前一世紀'],['The lord of Zhongshan boils Yue Yang\'s son and sends him the broth, and Yue Yang drinks it. In another chapter Marquess Wen shows the returning general a chest full of letters accusing him.','中山國君烹殺樂羊之子，把肉羹送去，樂羊照樣喝下。另一篇則說樂羊凱旋後，魏文侯給他看了一整箱毀謗他的奏書。'],'樂羊為魏將，攻中山。其子時在中山，中山君烹之，作羹致於樂羊。樂羊食之。','Yue Yang was attacking Zhongshan for Wei while his son was in Zhongshan. Its lord boiled the son, made broth and sent it to Yue Yang. Yue Yang ate it.',ws('戰國策/卷33'))]});
E('linqiu405','eve',-405,'linqiu','trio qi','','ji wn',['Battle of Linqiu','廩丘之戰'],['The head of the Tian clan, the real rulers of Qi, has died, and a kinsman hands the town of Linqiu to Zhao. Qi besieges it. Troops of the three families come to its relief and win a crushing victory.','掌握齊國實權的田氏發生內訌，族人田會據廩丘投向趙氏，齊軍前往圍攻。三家出兵救援，大敗齊軍。'],
{r:[R('qi',['Qi army','齊軍'],'linzi 36.4,117.0 linqiu',1),R('trio',['Kong Qing','孔青'],'36.6,114.5 linqiu',1)],works:[W(['Master Lü\'s Spring and Autumn Annals','《呂氏春秋》'],['Compiled under Lü Buwei, c. 239 BC','呂不韋主持編纂，約西元前 239 年'],['The Zhao general Kong Qing piles the dead into two mounds.','趙將孔青把敵軍屍體堆成兩座大丘。'],'與齊人戰，大敗之，齊將死，得車二千，得尸三萬，以為二京。','He fought the men of Qi and routed them. Their general died. He took two thousand chariots and thirty thousand corpses and made two mounds of them.',ws('呂氏春秋/卷十五'))],unc:['The numbers are those of the source and cannot be checked.','數字出自原書，無法查證。']});
E('qiwall404','eve',-404,'pingyin','trio qi zhou','weiwen','gw wl wn',['The three families break through the wall of Qi','三晉伐齊入長城'],['Acting in the name of King Weilie of Zhou, Zhao, Wei and Han march into Qi and get through its long wall. Bronze bells cast by a Han officer named Biao Qiang, who fought there, record the campaign. A year later the king makes the three families lords, and the next story, Warring States to Qin, begins.','趙、魏、韓以周威烈王的名義攻齊，突破齊長城。參戰的韓氏家臣驫羌鑄鐘記功，銘文留存至今。隔年周王正式封三家為諸侯，接著就是「戰國到秦統一」的故事。'],
{r:[R('trio',['Zhao, Wei and Han armies','趙、魏、韓聯軍'],'36.6,114.5 linqiu pingyin',1)],unc:['Most scholars date the bells to 404 BC. The reading of the year has been debated.','多數學者把驫羌鐘所記戰事定在前 404 年，但銘文紀年的解讀曾有爭論。']});
const idx=A.phases.map(p=>p.id);
A.events.forEach(e=>{if(e.id==='mengjin'||e.id==='muye')e.ph='yin'});
const seq={dixin:-1058.5,mengjin:-1046.2,muye:-1046.1};
A.events.sort((a,b)=>idx.indexOf(a.ph)-idx.indexOf(b.ph)||(seq[a.id]||a.date.y)-(seq[b.id]||b.date.y));
A.intro=[['For the Shang and Western Zhou this atlas leans on what was made at the time: oracle bones, bronze inscriptions and excavated cities. From 722 BC there is a year-by-year chronicle, and the story can follow single battles.','商與西周以當時留下的東西為準：甲骨、青銅器銘文與考古城址。從西元前 722 年起有了逐年的編年史，故事才能細到一場場戰役。'],['Famous books tell these events too, often centuries later. Their versions are quoted in a separate box, so you can see where memory and evidence part.','許多名著也寫過這些事，但往往晚了數百年。它們的說法另列一欄，方便看出傳說與證據的差別。']];
A.caveats=[['Dates before 841 BC are estimates. Reign dates follow the Xia–Shang–Zhou Chronology Project or the ranges given in English Wikipedia, and may be off by decades.','西元前 841 年以前的年代都是推估，依夏商周斷代工程或英文維基所列範圍，可能有數十年誤差。'],['Region colours show influence, not borders. Early states were networks of towns with open land and other peoples in between.','區域顏色表示影響範圍，不是疆界。早期國家是由城邑串連而成，中間仍有曠野與其他族群。'],['Many battlefields are known only by name. Approximate sites say so on the place card.','許多古戰場只剩地名，位置不確定的都在地點說明中註明。'],['The square banners with a state name are a reading aid, not records of real flags.','寫著國名的方旗是方便辨認的圖示，不是當時旗幟的考證。'],['Quotations are in the original classical Chinese and were checked word for word against a digital text. The English versions are this atlas\'s own translations.','引文為古文原文，已與電子版全文逐字核對；英文為本圖自行翻譯。']];
A.power={title:['Why did the Zhou order fail?','周朝秩序為何瓦解？'],body:[['The Zhou held a wide land by handing it to relatives. After a few generations the kin were strangers, and each state had its own army, land and rites.','周朝靠分封親族統治廣大土地。幾代之後血緣疏遠，各國卻都有了自己的軍隊、土地與祭祀。'],['The states on the edge had room to grow: Jin among the Di, Qin among the Rong, Qi along the coast, Chu in the south. The old states in the middle, such as Lu, Song and Zheng, were hemmed in and became battlegrounds.','邊緣的國家有擴張空間：晉向狄地、秦向戎地、齊往海濱、楚在南方。位於中央的魯、宋、鄭被團團圍住，反而成了戰場。']]};
