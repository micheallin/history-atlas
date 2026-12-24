const SJ=['Records of the Grand Historian (Shiji)','《史記》'],SMQ=['Sima Qian, c. 91 BC','司馬遷，約西元前 91 年'];
const ZT=['Zizhi Tongjian','《資治通鑑》'],SMG=['Sima Guang, 1084','司馬光，1084 年成書'];
const ZGC=['Strategies of the Warring States (Zhan Guo Ce)','《戰國策》'],LX=['Compiled by Liu Xiang, 1st century BC','劉向編訂，西元前一世紀'];
A.meta={id:'qin',title:['Warring States to Qin Atlas','戰國到秦統一地圖'],short:['Warring States and Qin','戰國到秦'],sub:['From the partition of Jin to the fall of Qin (403–206 BC): how seven states became one empire, and how fast it came apart','從三家分晉到秦朝滅亡（西元前 403–206）：七雄如何歸一，帝國又如何迅速瓦解'],accent:'#2b2b2b'};
A.map={geo:'china',bbox:[19,43.6,97,127],gridStep:5,focusSpan:[6,8],views:{all:{n:['All','全圖'],bbox:[20,43,99,125]},central:{n:['Central Plains','中原'],bbox:[32,39,107,120]},south:{n:['South','南方'],bbox:[21,33,103,121]}},
labels:[{ll:[38.9,120.0],n:['Bohai Sea','渤海'],k:'sea'},{ll:[35,123],n:['Yellow Sea','黃海'],k:'sea'},{ll:[28.6,124],n:['East China Sea','東海'],k:'sea'},{ll:[20.4,115],n:['South China Sea','南海'],k:'sea'},{ll:[30.25,116.6],n:['Yangtze','長江'],k:'river'},{ll:[37.0,110.6],n:['Yellow River','黃河'],k:'river'}]};
A.traditions={hist:{n:['History','史實'],short:['History','史實'],c:'#2f6f8f',d:['Based mainly on English Wikipedia, with gaps filled from the standard chronology of the Shiji. What the Shiji and other famous works say is shown separately on the event.','以英文維基百科為主，不足處以《史記》的通行年表補上。《史記》等名著的說法另外列在事件裡。']}};
A.phases=[{id:'reform',c:'#a3842c',n:['Reform and rivalry','變法爭雄'],span:['403–338 BC','前 403–338']},{id:'rise',c:'#3d6fb0',n:['Qin breaks out','秦國東出'],span:['330–278 BC','前 330–278']},{id:'attrition',c:'#8a5a9e',n:['Wars of attrition','長平前後'],span:['273–238 BC','前 273–238']},{id:'unify',c:'#2b2b2b',n:['Unification','併吞六國'],span:['230–221 BC','前 230–221']},{id:'empire',c:'#1d8a8a',n:['The Qin empire','秦帝國'],span:['221–210 BC','前 221–210']},{id:'fall',c:'#c0452f',n:['Collapse','秦末大亂'],span:['209–206 BC','前 209–206']}];
A.groups={changping:['Changping and Handan','長平與邯鄲'],qi284:['Yan against Qi','燕齊之戰'],chu225:['The conquest of Chu','滅楚之戰']};
F(`qin #3a3a3a 秦 | Qin | 秦
wei #b8860b 魏 | Wei | 魏
zhao #a8452e 趙 | Zhao | 趙
han #5c8a3a 韓 | Han | 韓
qi #7a4fa3 齊 | Qi | 齊
yan #2f7fa8 燕 | Yan | 燕
chu #c2553f 楚 | Chu | 楚
zhou #c9a227 周 | Zhou kings | 周王室
song #8c7355 宋 | Song | 宋
lu #6f8f7f 魯 | Lu | 魯
yue #3a9a8a 越 | Yue and the Baiyue | 越與百越
zhongshan #9c6b8f 中山 | Zhongshan | 中山
bashu #7f9a4a 巴蜀 | Ba and Shu | 巴、蜀
nomad #8f8f7a 胡 | Northern peoples (Yiqu, Linhu, Donghu, Xiongnu) | 北方諸部（義渠、林胡、東胡、匈奴） | Northern peoples | 北方諸部
rebel #d06b1f 楚 | Anti-Qin rebels | 反秦諸軍
liubang #c0392b 漢 | Liu Bang (later Han) | 劉邦（後來的漢） | Liu Bang | 劉邦`);
REG(`guanzhong qin 1.2 34.5,108.2 34.3,109.0 34.4,107.2 33.8,109.9 | Guanzhong | 關中
hexi wei 0.9 35.2,110.1 35.0,109.9 35.7,110.0 | Hexi | 河西
shangjun wei 1.3 37.0,109.7 36.6,109.4 37.6,110.0 | Shang Commandery | 上郡
yiqu nomad 1.4 36.0,107.4 35.7,107.6 36.4,106.3 35.4,106.6 37.1,107.6 | Yiqu | 義渠
longxi qin 1.1 34.9,104.8 34.6,105.7 35.2,104.0 | Longxi | 隴西
hanzhong chu 0.9 32.9,108.0 33.07,107.03 32.7,109.0 32.6,110.2 | Hanzhong | 漢中
shu bashu 1.4 30.5,104.1 30.7,104.1 31.5,104.8 29.6,103.7 32.4,105.8 | Shu | 蜀
ba bashu 1.4 30.2,106.8 29.6,106.5 30.8,106.1 31.0,107.7 30.8,109.0 | Ba | 巴
hedong wei 1.0 35.4,111.2 35.1,111.2 35.9,111.5 | Hedong | 河東
zhoureg zhou 0.45 34.65,112.5 34.7,112.45 | Royal Zhou | 周
hanwest han 0.7 34.2,111.8 34.5,112.0 34.4,111.2 34.1,112.7 | Western Han (Yiyang) | 韓西部（宜陽）
hancore han 0.8 34.3,113.7 34.4,113.7 34.0,113.6 34.9,113.2 | Han heartland | 韓國本土
shangdang han 0.9 36.3,112.9 36.2,113.1 35.6,112.8 36.8,113.1 | Shangdang | 上黨
nanyang chu 1.0 32.9,112.4 33.0,112.5 32.3,112.3 33.2,111.5 | Nanyang | 南陽
weicore wei 0.9 34.7,114.8 34.8,114.4 34.3,115.0 33.9,114.3 | Wei heartland | 魏國本土
dongjun wei 0.8 35.5,114.6 35.7,115.0 35.4,114.0 36.1,114.4 | Eastern Wei (later Dong Commandery) | 魏東部（後為秦東郡）
zhaocore zhao 1.1 37.0,114.9 36.6,114.5 37.4,115.1 37.1,115.9 | Zhao heartland | 趙國本土
taiyuan zhao 1.2 37.8,112.4 37.9,112.5 37.2,111.9 38.5,112.8 38.0,111.3 | Taiyuan | 太原
dai zhao 1.2 40.0,114.0 39.9,114.6 39.9,113.3 40.7,114.8 | Dai | 代
yunzhong nomad 1.3 40.3,111.6 40.3,111.3 39.6,112.3 40.7,110.1 39.4,110.9 | Yunzhong and Yanmen | 雲中、雁門
zhongreg wei 0.7 38.3,114.6 38.4,114.4 38.2,115.1 | Zhongshan | 中山
yancore yan 1.4 39.6,116.6 39.9,116.4 39.2,115.8 38.9,117.0 39.8,118.2 | Yan heartland | 燕國本土
liaodong nomad 1.7 41.2,121.6 41.3,123.2 41.2,121.0 41.4,119.6 40.4,122.7 40.2,124.2 | Liaodong and Liaoxi | 遼東、遼西
qicore qi 1.2 36.7,118.0 36.8,118.3 36.6,117.0 37.4,117.3 36.0,118.6 | Qi heartland | 齊國本土
jimo qi 1.3 36.9,120.6 36.6,120.2 37.4,121.2 35.6,119.2 | Eastern Qi (Jimo, Ju) | 齊東（即墨、莒）
songreg song 0.9 34.3,116.6 34.4,115.9 34.2,117.1 34.9,116.2 | Song | 宋
lureg lu 0.6 35.5,117.1 35.6,117.0 35.2,117.6 | Lu | 魯
ying chu 1.3 30.6,112.4 30.4,112.2 31.4,112.0 30.8,113.6 30.7,111.2 | Ying (western Chu) | 楚西部（郢）
qianzhong chu 1.7 28.3,110.4 28.6,110.3 29.2,109.4 27.5,109.8 29.2,111.6 | Qianzhong | 黔中
hunan chu 1.6 27.6,112.7 28.2,112.9 26.9,112.6 28.4,114.9 26.2,111.6 | Southern Chu | 楚南部
huaibei chu 1.0 33.3,115.7 33.7,114.9 33.3,116.3 32.9,114.2 33.7,117.9 | Huaibei (Chen) | 淮北（陳）
huainan chu 1.2 31.9,117.2 32.5,116.8 31.6,117.6 32.8,118.6 31.0,115.9 | Huainan (Shouchun) | 淮南（壽春）
wuyue yue 1.4 30.6,120.0 31.3,120.6 30.0,120.6 29.4,118.6 28.9,120.9 | Wu and Yue | 吳越
minyue yue 1.6 26.6,118.6 26.1,119.3 27.0,118.0 25.0,118.3 28.0,120.4 | Minyue | 閩越
lingnan yue 2.0 23.4,111.6 23.1,113.3 23.5,111.0 24.9,110.3 22.8,108.3 24.3,109.4 24.0,115.6 21.5,110.3 | Lingnan (Baiyue) | 嶺南（百越）
ordos nomad 1.9 39.5,108.2 39.6,109.2 39.0,107.6 40.8,107.4 38.4,106.4 | Ordos | 河套`);
SITE(`luoyi 34.67,112.44 city | Luoyi (Luoyang) | 洛邑（洛陽） | Luoyang, Henan | 今河南洛陽
anyi 35.14,111.22 city | Anyi | 安邑 | Xia County, Shanxi | 今山西夏縣
daliang 34.79,114.35 city | Daliang | 大梁 | Kaifeng, Henan | 今河南開封
yueyang 34.68,109.22 city | Yueyang | 櫟陽 | Yanliang, Xi'an | 今西安閻良
xianyang 34.39,108.85 city | Xianyang | 咸陽 | Xianyang, Shaanxi | 今陝西咸陽
handan 36.60,114.47 city | Handan | 邯鄲
guiling 35.2,114.7 battle ~ | Guiling | 桂陵 | Near Changyuan, Henan | 今河南長垣一帶
maling 36.1,115.5 battle ~ | Maling | 馬陵 | Usually placed in Shen County, Shandong, or Daming, Hebei | 一說今山東莘縣，一說今河北大名
linzi 36.82,118.31 city | Linzi | 臨淄 | Zibo, Shandong | 今山東淄博
diaoyin 36.1,109.35 battle ~ | Diaoyin | 雕陰 | Near Ganquan, Shaanxi | 今陝西甘泉一帶
hangu 34.64,110.92 city | Hangu Pass | 函谷關 | Lingbao, Henan | 今河南靈寶
chengdu 30.66,104.06 city | Chengdu | 成都
jiangzhou 29.56,106.55 city | Jiangzhou | 江州 | Chongqing | 今重慶
danyang 33.2,111.4 battle ~ | Danyang | 丹陽 | The Dan River valley on the Henan–Hubei border | 豫鄂交界的丹水一帶
lantian 34.15,109.32 battle | Lantian | 藍田
yiyang 34.45,112.05 battle | Yiyang | 宜陽
lingshou 38.31,114.36 city | Lingshou | 靈壽 | Pingshan, Hebei | 今河北平山
yique 34.55,112.47 battle | Yique | 伊闕 | Longmen, Luoyang | 今洛陽龍門
shangqiu 34.38,115.62 city | Shangqiu | 商丘
jixi 36.75,116.4 battle ~ | West of the Ji River | 濟西 | Northwest of Jinan, Shandong | 今山東濟南西北
jimocity 36.65,120.2 battle | Jimo | 即墨 | Pingdu, Shandong | 今山東平度
jucheng 35.58,118.83 city | Ju | 莒
yingcity 30.42,112.18 city | Ying | 郢 | Jingzhou, Hubei | 今湖北荊州
yan2 31.72,112.26 battle | Yan | 鄢 | Yicheng, Hubei | 今湖北宜城
chen 33.73,114.88 city | Chen | 陳 | Huaiyang, Henan | 今河南淮陽
eyu 37.33,113.57 battle | Eyu | 閼與 | Heshun, Shanxi | 今山西和順
mianchi 34.77,111.76 city | Mianchi | 澠池
changping 35.80,112.92 battle | Changping | 長平 | Gaoping, Shanxi | 今山西高平
yewang 35.09,112.94 city | Yewang | 野王 | Qinyang, Henan | 今河南沁陽
yecheng 36.33,114.38 city | Ye | 鄴
dujiang 31.00,103.62 city | Dujiangyan | 都江堰
zhengguo 34.63,108.75 city | Head of the Zhengguo Canal | 鄭國渠首 | Jingyang, Shaanxi | 今陝西涇陽
xinzheng 34.40,113.73 city | Zheng (Han capital) | 新鄭（韓都）
fei 38.0,114.85 battle ~ | Fei (Yi'an) | 肥（宜安） | Near Shijiazhuang, Hebei | 今河北石家莊一帶
jicity 39.90,116.38 city | Ji (Yan capital) | 薊（燕都） | Beijing | 今北京
yishui 39.35,115.49 city | Yi River | 易水 | Yi County, Hebei | 今河北易縣
xiangping 41.27,123.17 city | Xiangping | 襄平 | Liaoyang, Liaoning | 今遼寧遼陽
chengfu 33.6,116.1 battle ~ | Chengfu | 城父 | Near Bozhou, Anhui | 今安徽亳州一帶
qinan 33.65,116.98 battle ~ | Qi'nan | 蘄南 | Near Suzhou, Anhui | 今安徽宿州一帶
shouchun 32.58,116.78 city | Shouchun | 壽春 | Shou County, Anhui | 今安徽壽縣
panyu 23.13,113.27 city | Panyu | 番禺 | Guangzhou | 今廣州
lingqu 25.61,110.67 city | Lingqu Canal | 靈渠 | Xing'an, Guangxi | 今廣西興安
jiuyuan 40.60,109.80 city | Jiuyuan | 九原 | Baotou, Inner Mongolia | 今內蒙古包頭
lintao 35.38,103.86 city | Lintao | 臨洮 | The Great Wall's western end | 秦長城西端
shaqiu 37.10,115.2 city ~ | Shaqiu | 沙丘 | Guangzong, Hebei | 今河北廣宗
taishan 36.25,117.10 city | Mount Tai | 泰山
daze 33.45,117.1 battle ~ | Daze Township | 大澤鄉 | Suzhou, Anhui | 今安徽宿州
xishui 34.45,109.45 battle ~ | Xi River | 戲水 | Lintong, Xi'an | 今西安臨潼
dingtao 35.07,115.57 battle | Dingtao | 定陶
julu 37.05,115.03 battle | Julu | 鉅鹿 | Pingxiang, Hebei | 今河北平鄉
bashang 34.2,109.1 city ~ | Bashang | 霸上 | East of Xi'an | 今西安東郊
hongmen 34.38,109.32 city | Hongmen | 鴻門 | Lintong, Xi'an | 今西安臨潼`);
WHO(`shangyang qin c.390–338 BC | Shang Yang | 商鞅 | Reformer who made Qin a war machine | 以變法讓秦國成為戰爭機器的改革家
xiaogong qin 381–338 BC | Duke Xiao of Qin | 秦孝公 | Ruler who hired Shang Yang | 重用商鞅的秦國君主
sunbin qi 4th c. BC | Sun Bin | 孫臏 | Qi strategist, author of an Art of War found again in 1972 | 齊國軍師，其兵法 1972 年重新出土
pangjuan wei ?–341 BC | Pang Juan | 龐涓 | Wei general beaten twice by Sun Bin | 兩度敗給孫臏的魏將
huiwen qin 356–311 BC | King Huiwen of Qin | 秦惠文王 | First Qin ruler to call himself king | 秦國首位稱王的君主
zhangyi qin ?–309 BC | Zhang Yi | 張儀 | Diplomat who split Qin's enemies | 以連橫拆散六國的縱橫家
simacuo qin 4th–3rd c. BC | Sima Cuo | 司馬錯 | General who took Shu | 攻取蜀地的秦將
quyuan chu c.340–278 BC | Qu Yuan | 屈原 | Chu minister and poet | 楚國大夫、詩人
wuling zhao ?–295 BC | King Wuling of Zhao | 趙武靈王 | Put his army in nomad dress and on horseback | 推行胡服騎射的趙王
zhaoxiang qin 325–251 BC | King Zhaoxiang of Qin | 秦昭襄王 | Reigned 56 years and broke Qin's rivals | 在位五十六年，擊垮諸國
baiqi qin ?–257 BC | Bai Qi | 白起 | Qin general, victor of Yique, Ying and Changping | 秦國名將，伊闕、破郢、長平皆出其手
yueyi yan 3rd c. BC | Yue Yi | 樂毅 | Led the allied army that overran Qi | 率聯軍橫掃齊國的燕將
tiandan qi 3rd c. BC | Tian Dan | 田單 | Saved Qi from Jimo | 以即墨孤城復齊
linxiangru zhao 3rd c. BC | Lin Xiangru | 藺相如 | Zhao minister who faced down the king of Qin | 在秦王面前不屈的趙國上卿
lianpo zhao 3rd c. BC | Lian Po | 廉頗 | Veteran Zhao general | 趙國老將
fanju qin ?–255 BC | Fan Ju | 范雎 | Chancellor who urged attacking near neighbours first | 提出遠交近攻的秦相
zhaokuo zhao ?–260 BC | Zhao Kuo | 趙括 | Zhao commander killed at Changping | 戰死長平的趙軍主帥
xinling wei ?–243 BC | Lord Xinling | 信陵君 | Wei prince who stole an army to save Zhao | 竊符救趙的魏國公子
lubuwei qin ?–235 BC | Lü Buwei | 呂不韋 | Merchant turned chancellor | 由商人成為丞相
zheng qin 259–210 BC | Ying Zheng (Qin Shi Huang) | 嬴政（秦始皇） | King of Qin, then First Emperor | 秦王，後為中國第一位皇帝
lisi qin ?–208 BC | Li Si | 李斯 | Chancellor who shaped the empire's laws | 為帝國定制的丞相
limu zhao ?–229 BC | Li Mu | 李牧 | Last great general of Zhao | 趙國最後的名將
wangjian qin 3rd c. BC | Wang Jian | 王翦 | Conqueror of Zhao and Chu | 滅趙、滅楚的秦將
wangben qin 3rd c. BC | Wang Ben | 王賁 | Wang Jian's son; took Wei, Yan and Qi | 王翦之子，滅魏、燕、齊
lixin qin 3rd c. BC | Li Xin | 李信 | Qin general beaten in Chu | 伐楚失利的秦將
jingke yan ?–227 BC | Jing Ke | 荊軻 | Assassin sent against the king of Qin | 刺秦的俠士
xiangyan chu ?–223 BC | Xiang Yan | 項燕 | Last Chu commander, Xiang Yu's grandfather | 楚國末代大將，項羽祖父
mengtian qin ?–210 BC | Meng Tian | 蒙恬 | Drove back the Xiongnu and built the wall | 北逐匈奴、修築長城
zhaotuo qin ?–137 BC | Zhao Tuo | 趙佗 | Officer in Lingnan who later ruled Nanyue | 進軍嶺南的將領，後建南越國
zhaogao qin ?–207 BC | Zhao Gao | 趙高 | Court official who forged the succession | 竄改遺詔的權臣
huhai qin 229–207 BC | Qin Er Shi (Huhai) | 秦二世（胡亥） | Second emperor | 秦朝第二位皇帝
chensheng rebel ?–208 BC | Chen Sheng | 陳勝 | First rebel leader against Qin | 首先起兵反秦
zhanghan qin ?–205 BC | Zhang Han | 章邯 | Last effective Qin general | 秦朝最後的大將
xiangyu rebel 232–202 BC | Xiang Yu | 項羽 | Chu commander who won at Julu | 鉅鹿之戰的楚軍統帥
liubang liubang 256–195 BC | Liu Bang | 劉邦 | Took Xianyang; later founded Han | 先入咸陽，後建立漢朝`);
SRC(`jin Partition of Jin | 三家分晉
zs Zhongshan (state) | 中山國
sy Shang Yang | 商鞅
gl Battle of Guiling | 桂陵之戰
ml Battle of Maling | 馬陵之戰
hw King Huiwen of Qin | 秦惠文王
zy Zhang Yi (Warring States period) | 張儀
qy Qu Yuan | 屈原
wl King Wuling of Zhao | 趙武靈王
yq Battle of Yique | 伊闕之戰
bq Bai Qi | 白起
yy Yue Yi | 樂毅
td Tian Dan | 田單
lx Lin Xiangru | 藺相如
fj Fan Ju | 范雎
cp Battle of Changping | 長平之戰
hd Battle of Handan | 邯鄲之戰
dj Dujiangyan | 都江堰
zg Zhengguo Canal | 鄭國渠
lb Lü Buwei | 呂不韋
un Qin's wars of unification | 秦滅六國之戰
lm Li Mu | 李牧
jk Jing Ke | 荊軻
wj Wang Jian (Qin) | 王翦
sh Qin Shi Huang | 秦始皇
qd Qin dynasty | 秦朝
by Qin campaign against the Baiyue | 秦攻百越之戰
xn Qin campaign against the Xiongnu | 秦攻匈奴之戰
bb Burning of books and burying of scholars | 焚書坑儒
cs Chen Sheng and Wu Guang uprising | 陳勝吳廣起義
ju Battle of Julu | 鉅鹿之戰
ws Warring States period | 戰國時代
x1 Zheng (state) | 鄭國
x2 https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%B1%B1%E5%9C%8B | Chinese Wikipedia: 中山國 | 中山國（中文維基百科）
x3 https://zh.wikisource.org/wiki/%E5%8F%B2%E8%A8%98/%E5%8D%B7038 | Records of the Grand Historian, ch. 38 (Chinese text) | 《史記》卷38 宋微子世家
x4 https://zh.wikisource.org/wiki/%E5%8F%B2%E8%A8%98/%E5%8D%B7078 | Records of the Grand Historian, ch. 78 (Chinese text) | 《史記》卷78 春申君列傳
x5 https://zh.wikisource.org/wiki/%E8%B3%87%E6%B2%BB%E9%80%9A%E9%91%91/%E5%8D%B7006 | Zizhi Tongjian, ch. 6 (Chinese text) | 《資治通鑑》卷6
x6 https://zh.wikisource.org/wiki/%E5%8F%B2%E8%A8%98/%E5%8D%B7114 | Records of the Grand Historian, ch. 114 (Chinese text) | 《史記》卷114 東越列傳`);
E('jin403','reform',-403,'luoyi','zhou han zhao wei','','jin ws x1',['Three families divide Jin','三家分晉'],['The Zhou king formally recognises the Han, Zhao and Wei families as lords in their own right. They had already carved up the great state of Jin among themselves after 453 BC. Many historians use this partition to mark the start of the Warring States. Zheng still exists at this point. Han destroys it in 375 BC and moves its capital there, so the map counts it as part of Han.','周王正式承認韓、趙、魏三家為諸侯。早在西元前 453 年後，三家就已瓜分了強大的晉國。許多史家以三家分晉作為戰國時代的開端。此時鄭國仍在，前 375 年才被韓國所滅，韓並遷都到當地；地圖把鄭地併入韓國區域。'],
{works:[W(ZT,SMG,['Sima Guang opens his whole chronicle with this event. He blames the Zhou king: by rewarding ministers who had overthrown their lord, the king himself destroyed the ranks that held the order together.','司馬光把這件事放在全書開頭，並且怪罪周天子：臣子瓜分了主君，天子反而加以冊封，等於自己毀掉了維繫秩序的名分。'],'天子之職莫大於禮，禮莫大於分，分莫大於名。','Of the Son of Heaven\'s duties none is greater than ritual; in ritual nothing is greater than rank; in rank nothing is greater than names.',ws('資治通鑑/卷001'))],unc:['Historians date the start of the Warring States differently, from 481 to 403 BC.','戰國時代的起點有多種算法，從前 481 年到前 403 年都有。']});
E('zhongshan380','reform',{y:-380,approx:1},'lingshou','zhongshan wei zhao','','zs x2',['Zhongshan is restored','中山復國'],['Wei conquered Zhongshan in 406 BC, but Zhao lies between the two and Wei cannot hold it. Around 380 BC Duke Huan restores the state, with its capital at Lingshou. Zhongshan bronzes and royal tombs were excavated there in the 1970s.','魏國在前 406 年攻滅中山，但中間隔著趙國，難以長期控制。前 380 年前後，中山桓公復國，定都靈壽。1970 年代在當地發掘出中山王墓與大批青銅器。'],{set:'zhongshan:zhongreg'});
E('shangyang','reform',[-356,-350],'xianyang','qin','shangyang xiaogong','sy',['Shang Yang reforms Qin','商鞅變法'],['Duke Xiao backs two rounds of reform, in 356 and 350 BC. Rank is earned by military merit, households are grouped and made liable for each other\'s crimes, land and taxes are reorganised, and the capital moves from Yueyang to Xianyang.','秦孝公支持商鞅在西元前 356 年與 350 年兩度變法：爵位憑軍功取得，百姓編組連坐，土地與稅制重新整理，都城也從櫟陽遷到咸陽。'],
{r:[R('qin',['The court moves','遷都'],'yueyang xianyang')],works:[W(SJ,SMQ,['The Shiji says people hated the laws at first and praised them after ten years. It still calls Shang Yang a man harsh by nature.','《史記》說新法起初人人抱怨，十年後百姓反而稱便；但仍評論商鞅「天資刻薄」。'],'行之十年，秦民大說，道不拾遺，山無盜賊，家給人足。','After ten years the people of Qin were delighted: nothing dropped on the road was picked up, there were no bandits in the hills, and every household had enough.',ws('史記/卷068'))]});
E('guiling','reform',[-354,-353],'guiling','qi wei zhao','sunbin pangjuan','gl',['Battle of Guiling','桂陵之戰（圍魏救趙）'],['Wei besieges Handan, the Zhao capital. Instead of marching there, the Qi army under Tian Ji and Sun Bin threatens Wei\'s own capital. Pang Juan hurries home and is ambushed at Guiling.','魏軍圍攻趙都邯鄲。田忌與孫臏率領的齊軍不去邯鄲，反而直逼魏國都城。龐涓急忙回師，在桂陵中了埋伏。'],
{r:[R('wei','pangjuan','anyi handan'),R('qi','sunbin','linzi 35.6,116.0 guiling'),R('wei','pangjuan','handan guiling')],works:[W(SJ,SMQ,['The Shiji gives Sun Bin the reasoning behind "besiege Wei to rescue Zhao": strike where the enemy is empty and the siege ends by itself.','《史記》寫出孫臏「圍魏救趙」的道理：打敵人空虛之處，圍城自然會解。'],'批亢擣虛，形格勢禁，則自為解耳。','Strike the vital point and hit the empty place; once their position is blocked, the siege will dissolve by itself.',ws('史記/卷065'))]});
E('maling','reform',[-342,-341],'maling','qi wei han','sunbin pangjuan','ml',['Battle of Maling','馬陵之戰'],['Wei attacks Han, and Qi again steps in late. Sun Bin cuts the number of cooking fires day by day so that his army seems to be deserting. Pang Juan races after it with light troops and dies in a narrow defile. Wei never recovers its lead among the states.','魏國攻韓，齊國再度遲遲才出手。孫臏逐日減少爐灶，讓敵人以為齊軍大量逃亡。龐涓率輕兵急追，死在狹道之中。魏國從此失去霸主地位。'],
{r:[R('qi','sunbin','linzi 35.9,116.4 34.9,115.2 maling'),R('wei','pangjuan','xinzheng 35.0,114.8 maling')],works:[W(SJ,SMQ,['In the Shiji\'s famous scene, Sun Bin has a tree stripped and written on. Pang Juan lights a torch to read it, and ten thousand crossbows fire at the light.','《史記》最有名的一幕：孫臏削去樹皮，在樹上寫字。龐涓點火來看，萬弩便朝火光齊發。'],'龐涓死于此樹之下。','Pang Juan will die beneath this tree.',ws('史記/卷065'))],unc:['Sources date the battle to 342 or 341 BC, and its site is debated.','年代有前 342 與 341 年兩說，地點也有爭議。']});
E('shangyangdeath','reform',-338,'xianyang','qin','shangyang huiwen','sy hw',['Shang Yang is killed, his laws stay','商鞅之死，新法不廢'],['Duke Xiao dies and the nobles whom Shang Yang had punished take revenge. He is accused of rebellion, killed, and his body torn apart by chariots. The new ruler, the future King Huiwen, keeps the laws.','秦孝公去世，被商鞅處罰過的貴族趁機報復。商鞅被指謀反，兵敗身死後遭車裂。新君（後來的秦惠文王）卻保留了他的法令。'],
{works:[W(SJ,SMQ,['The Shiji adds an irony: fleeing Shang Yang is turned away by an innkeeper, because his own law forbids lodging anyone without papers.','《史記》加了一段諷刺的情節：商鞅逃亡時投宿被拒，因為他自己的法律規定不得收留沒有證件的人。'],'嗟乎，為法之敝一至此哉！','Alas, so the harm of my own laws has come to this!',ws('史記/卷068'))]});
E('hexi330','rise',[-330,-328],'diaoyin','qin wei','huiwen zhangyi','hw zy',['Qin takes the land west of the Yellow River','秦取河西、上郡'],['Beaten at Diaoyin, Wei hands over Hexi in 330 BC and Shang Commandery in 328 BC. The Yellow River and Hangu Pass now shield Qin like a fortress wall.','魏軍在雕陰戰敗，西元前 330 年割讓河西，328 年再獻上郡。從此黃河與函谷關成了秦國的天然城牆。'],
{r:[R('qin',['Qin army','秦軍'],'xianyang yueyang diaoyin')],set:'qin:hexi,shangjun',works:[W(['The Faults of Qin (Guo Qin Lun)','《過秦論》'],['Jia Yi, 2nd century BC','賈誼，西元前二世紀'],['Jia Yi\'s essay begins from exactly this advantage of terrain: Qin could sit behind its passes and wait for its chance.','賈誼的名文就從這個地理優勢說起：秦國憑險固守，靜待時機。'],'秦孝公據崤函之固，擁雍州之地，君臣固守以窺周室。','Duke Xiao of Qin held the strongholds of Xiao and Hangu and the lands of Yong; ruler and ministers guarded them closely and kept watch on the house of Zhou.',ws('過秦論'))]});
E('hezong','rise',-318,'hangu','qin wei zhao han yan chu','huiwen zhangyi','zy ws',['The first alliance against Qin fails','五國攻秦失敗'],['Diplomats argue over two strategies: a "vertical" league of all states against Qin, or "horizontal" deals with Qin. In 318 BC the first joint attack reaches Hangu Pass and is thrown back.','縱橫家爭論兩種策略：各國「合縱」抗秦，或「連橫」與秦結盟。西元前 318 年，第一次聯合攻秦打到函谷關，被秦軍擊退。'],
{r:[R('wei',['Allied army','聯軍'],'daliang luoyi hangu'),R('qin',['Qin army','秦軍'],'xianyang hangu')],works:[W(SJ,SMQ,['The Shiji credits Su Qin with uniting six states and wearing six seals of office, with Zhang Yi as his rival.','《史記》說蘇秦聯合六國、身佩六國相印，並把張儀寫成他的對手。'],'且使我有雒陽負郭田二頃，吾豈能佩六國相印乎！','Had I owned two plots of good land outside Luoyang, would I ever have worn the seals of six states?',ws('史記/卷069'))],unc:['A text found at Mawangdui in 1973 suggests Su Qin lived a generation after Zhang Yi, so the Shiji\'s duel between them is probably wrong.','1973 年出土的馬王堆帛書顯示，蘇秦比張儀晚了一代，《史記》寫兩人對決很可能有誤。']});
E('shu316','rise',-316,'chengdu','qin bashu','simacuo huiwen zhangyi','hw un',['Qin conquers Ba and Shu','秦滅巴蜀'],['Zhang Yi wants to strike at Han and the Zhou king; Sima Cuo argues for Shu. The king sides with Sima Cuo. Qin gains the rich Sichuan basin and a river road down into Chu.','張儀主張攻韓、挾周天子，司馬錯主張伐蜀，秦王採納後者。秦國得到富庶的四川盆地，也掌握了順江攻楚的水路。'],
{r:[R('qin','simacuo','xianyang 33.07,107.03 32.4,105.8 chengdu'),R('qin','zhangyi','chengdu jiangzhou')],set:'qin:shu,ba',works:[W(ZGC,LX,['The Zhan Guo Ce preserves the court debate. Sima Cuo\'s case: taking Shu brings land and wealth without a reputation for greed.','《戰國策》留下了這場廷辯。司馬錯的理由是：取蜀可得土地與財富，又不會落得貪暴之名。'],'欲富國者，務廣其地；欲強兵者，務富其民。','Whoever would enrich his state must widen its land; whoever would strengthen his army must enrich his people.',ws('戰國策/卷03'))]});
E('danyang312','rise',-312,'danyang','qin chu','zhangyi quyuan','zy qy',['Zhang Yi tricks Chu','張儀欺楚：丹陽、藍田之戰'],['Zhang Yi offers Chu a large tract of land to break with Qi, then claims he had promised only six li. Furious, King Huai of Chu attacks and loses at Danyang and again at Lantian. Qin takes Hanzhong.','張儀以大片土地為餌，誘使楚國與齊絕交，事後卻說只答應過六里。楚懷王大怒出兵，先敗於丹陽，再敗於藍田，漢中落入秦國手中。'],
{r:[R('chu',['Chu army','楚軍'],'yingcity danyang lantian'),R('qin',['Qin army','秦軍'],'xianyang lantian danyang')],set:'qin:hanzhong',works:[W(SJ,SMQ,['The Shiji ties this deceit to Qu Yuan: he had been pushed out of court, and his warnings about Qin went unheard. That is where it says the poem Li Sao came from.','《史記》把這場騙局與屈原連在一起：他被排擠離開朝廷，對秦國的警告無人聽從，〈離騷〉便由此而來。'],'屈平疾王聽之不聰也，讒諂之蔽明也。','Qu Ping was grieved that the king did not hear clearly, and that slander had blocked his sight.',ws('史記/卷084'))]});
E('yiyang307','rise',{y:-308,y2:-307},'yiyang','qin han','','un ws',['Qin storms Yiyang','秦拔宜陽'],['King Wu of Qin wants a road to the Zhou capital. His general Gan Mao besieges the Han stronghold of Yiyang for months and takes it. Soon afterwards King Wu dies of an injury from a cauldron-lifting contest, and his young half-brother becomes King Zhaoxiang.','秦武王想打通前往周都的道路，派甘茂圍攻韓國重鎮宜陽，數月後攻下。不久武王與人比賽舉鼎受傷而死，年少的異母弟即位，就是秦昭襄王。'],
{r:[R('qin',['Gan Mao','甘茂'],'xianyang hangu yiyang')],set:'qin:hanwest',works:[W(ZGC,LX,['Before leaving, Gan Mao tells the king of a mother who trusted her son until the third person called him a murderer. He makes the king swear not to listen to gossip while the siege drags on.','出兵前甘茂說了「曾參殺人」的故事：母親本來相信兒子，但第三個人來說他殺人時，她也逃了。甘茂因此要秦王立誓，圍城期間不聽讒言。'],'其母懼，投杼踰牆而走。','His mother took fright, threw down her shuttle, climbed over the wall and ran.',ws('戰國策/卷04'))]});
E('wuling307','rise',{y:-307,y2:-296},'lingshou','zhao zhongshan nomad','wuling','wl',['Zhao adopts nomad dress and cavalry','胡服騎射'],['King Wuling of Zhao orders trousers and mounted archery on the steppe model. The new cavalry pushes back the northern peoples to Yunzhong, and Zhao swallows the state of Zhongshan in 296 BC.','趙武靈王下令改穿胡人的褲裝、練習騎馬射箭。新騎兵把北方諸部逐退到雲中一帶，西元前 296 年又併吞中山國。'],
{r:[R('zhao','wuling','handan lingshou'),R('zhao','wuling','handan 38.0,112.6 39.4,112.4 40.3,111.3')],set:'zhao:yunzhong,zhongreg',works:[W(SJ,SMQ,['The Shiji records the king\'s nerves before the change: he did not doubt the idea, only the ridicule.','《史記》記下趙王改革前的心情：他不懷疑這個決定，只怕被天下人取笑。'],'吾不疑胡服也，吾恐天下笑我也。','I have no doubts about nomad dress. I am afraid the whole world will laugh at me.',ws('史記/卷043'))]});
E('yanexpand','rise',{y:-300,approx:1},'jicity','yan nomad','','ws',['Yan pushes into Liaodong','燕國拓地遼東'],['The Yan general Qin Kai drives back the Donghu, and Yan sets up commanderies as far as Liaodong behind its own long wall.','燕將秦開擊退東胡，燕國沿著自己的長城設郡，勢力直達遼東。'],
{r:[R('yan',['Qin Kai','秦開'],'jicity 40.9,119.0 xiangping')],set:'yan:liaodong',unc:['The date is only roughly known, about 300 BC.','年代只知大約在西元前 300 年前後。']});
E('yique293','rise',-293,'yique','qin han wei','baiqi zhaoxiang','yq bq',['Battle of Yique','伊闕之戰'],['Bai Qi faces a larger Han and Wei force whose commanders each wait for the other to fight. He destroys them one after the other. The recorded toll is 240,000. Within a few years Wei gives up Hedong and Qin holds the Nanyang basin.','白起面對兵力更多的韓魏聯軍，而兩軍都指望對方先打，結果被各個擊破，史載斬首二十四萬。幾年內魏國割讓河東，秦國也控制了南陽盆地。'],
{r:[R('qin','baiqi','hangu yiyang yique'),R('wei',['Han and Wei armies','韓魏聯軍'],'daliang xinzheng yique')],set:'qin:hedong,nanyang',unc:['Ancient casualty figures are not reliable. Hedong and Nanyang actually passed to Qin over the years 291–286 BC; they are changed here together for simplicity.','古代的傷亡數字不可靠。河東與南陽是在西元前 291–286 年間陸續歸秦，這裡為求簡化一起變更。']});
E('song286','rise',-286,'shangqiu','qi song','','td ws',['Qi annexes Song','齊滅宋'],['King Min of Qi destroys the wealthy state of Song. The other states take fright at his ambition and begin to plan against him.','齊湣王滅掉富庶的宋國。其他國家對他的野心感到恐懼，開始聯手對付齊國。'],{r:[R('qi',['Qi army','齊軍'],'linzi 35.6,117.0 shangqiu')],set:'qi:songreg'});
E('qi284','rise',-284,'linzi','yan qi zhao han wei qin','yueyi','yy td x3 x4',['Yue Yi overruns Qi','樂毅破齊'],['Yue Yi of Yan leads the armies of five states against Qi and breaks its army west of the Ji River. He takes Linzi and more than seventy cities. Only Ju and Jimo hold out. The former land of Song, which Qi had taken in 286 BC, is later found mostly in Wei\'s hands.','燕將樂毅統率五國聯軍攻齊，在濟西擊潰齊軍，攻下臨淄與七十多座城，只剩莒與即墨兩城堅守。齊國在前 286 年取得的宋國故地，後來多在魏國手中。'],
{grp:'qi284',r:[R('yan','yueyi','jicity 38.0,116.6 jixi linzi'),R('qin',['Allied armies','諸國聯軍'],'35.6,114.6 jixi')],set:'yan:qicore wei:songreg'});
E('jimo279','rise',-279,'jimocity','qi yan','tiandan yueyi','td yy',['Tian Dan\'s fire oxen save Qi','田單復齊'],['A new king of Yan distrusts Yue Yi and replaces him. Tian Dan breaks out of Jimo by night, and Qi wins back its lost cities. Qi survives but is no longer a match for Qin.','燕國新王猜忌樂毅，將他撤換。田單趁夜從即墨突圍反攻，齊國收復全部失地。齊國雖然復國，卻再也無法與秦抗衡。'],
{grp:'qi284',r:[R('qi','tiandan','jimocity linzi jixi')],set:'qi:qicore',works:[W(SJ,SMQ,['The Shiji describes over a thousand oxen in painted silk, with blades on their horns and burning reeds on their tails, charging the Yan camp.','《史記》描寫一千多頭牛披著彩繪綢衣，角上綁刀、尾上點火，直衝燕軍大營。'],'牛尾熱，怒而奔燕軍，燕軍夜大驚。','Their tails burning, the oxen charged in rage at the Yan army, which was thrown into terror in the night.',ws('史記/卷082')),W(['Letter in reply to the King of Yan','〈報燕王書〉'],['Yue Yi, preserved in the Zhan Guo Ce and Shiji','樂毅，收錄於《戰國策》與《史記》'],['Yue Yi, now in exile in Zhao, explains why he left. Zhuge Liang later compared himself to Guan Zhong and Yue Yi.','流亡趙國的樂毅說明自己為何離去。後來諸葛亮就常自比管仲、樂毅。'],'善作者不必善成，善始者不必善終。','Those who begin well do not always finish well.',ws('報燕王書'))]});
E('mianchi279','rise',-279,'mianchi','qin zhao','linxiangru lianpo zhaoxiang','lx',['Lin Xiangru at Mianchi','完璧歸趙與澠池之會'],['Zhao\'s envoy Lin Xiangru had already brought the priceless jade of He back safely from Qin. At a summit at Mianchi he forces the king of Qin to play an instrument in return for the insult to his own king.','趙國使者藺相如先前已從秦國把和氏璧完整帶回。在澠池之會上，他又逼秦王擊缶，為受辱的趙王討回顏面。'],
{works:[W(SJ,SMQ,['The Shiji follows with the general Lian Po, who envied him, coming bare-backed with thorns to apologise. The phrase "carrying thorns to ask for punishment" comes from here.','《史記》接著寫老將廉頗原本不服，後來裸著上身背荊條登門謝罪，成語「負荊請罪」便出自這裡。'],'以先國家之急而後私讎也。','I put the needs of the state first and private quarrels after.',ws('史記/卷081'))]});
E('ying278','rise',{y:-279,y2:-278},'yingcity','qin chu','baiqi quyuan','bq qy',['Bai Qi captures the Chu capital','白起破郢'],['Bai Qi floods the city of Yan by diverting a river, then takes Ying and burns the royal tombs. The Chu court flees east to Chen. Tradition says Qu Yuan drowned himself in the Miluo River that year.','白起引水灌鄢城，再攻下郢都，焚毀楚王陵墓。楚國朝廷東遷至陳。傳說屈原就在這一年投汨羅江自盡。'],
{r:[R('qin','baiqi','nanyang yan2 yingcity'),R('chu',['The Chu court','楚國朝廷'],'yingcity 31.9,113.6 chen')],set:'qin:ying',works:[W(['Songs of Chu: Lament for Ying','《楚辭・九章・哀郢》'],['Attributed to Qu Yuan','傳為屈原作'],['The poem mourns people driven from the capital in the second month of spring. Many read it as a response to the fall of Ying, though that is debated.','詩中哀悼仲春時節離開都城、流離東遷的百姓。很多人認為寫的就是郢都陷落，但學界仍有爭議。'],'民離散而相失兮，方仲春而東遷。','The people are scattered and have lost one another. In mid-spring they move east.',ws('九章'))]});
E('wuqian277','rise',-277,'yingcity','qin chu','','bq ws',['Qin takes Wu and Qianzhong','秦取巫、黔中'],['Qin forces from Shu come down the Yangtze and overrun Wu and Qianzhong commanderies. Chu recovers part of the area a year later, but its old western heartland is gone.','秦軍從蜀地順江而下，奪取巫郡與黔中郡。次年楚國收回部分地區，但西部的故土已經一去不返。'],{r:[R('qin',['Qin army from Shu','蜀地秦軍'],'chengdu jiangzhou 30.9,109.5 28.6,110.3')],set:'qin:qianzhong'});
E('eyu269','attrition',{y:-270,y2:-269},'eyu','zhao qin','zhaoxiang fanju','fj un',['Zhao beats Qin at Eyu; Fan Ju\'s plan','閼與之戰與遠交近攻'],['Zhao She of Zhao marches fast, takes the high ground and defeats a Qin army at Eyu. In Qin, the newcomer Fan Ju advises the king to befriend distant states and attack near ones, so that every inch gained can be kept.','趙將趙奢急行軍搶佔高地，在閼與擊敗秦軍。秦國這邊，新來的范雎向秦王建議「遠交近攻」，讓打下的每一寸土地都能守住。'],
{r:[R('zhao',['Zhao She','趙奢'],'handan eyu'),R('qin',['Qin army','秦軍'],'hedong eyu')],works:[W(ZGC,LX,['The Zhan Guo Ce records Fan Ju\'s advice, which became Qin\'s grand strategy.','《戰國策》記載了范雎的建議，後來成為秦國的大戰略。'],'王不如遠交而近攻，得寸則王之寸，得尺亦王之尺也。','Better to befriend the distant and attack the near: every inch won is your inch, every foot your foot.',ws('戰國策/卷05'))]});
E('shangdang262','attrition',-262,'yewang','qin han zhao','lianpo zhaoxiang','cp',['Shangdang goes over to Zhao','上黨歸趙'],['Qin takes Yewang and cuts Shangdang off from the rest of Han. The local governor refuses to surrender to Qin and offers the territory to Zhao. Zhao accepts and sends Lian Po to hold it.','秦軍攻下野王，切斷上黨與韓國本土的聯繫。上黨守將不願降秦，把土地獻給趙國。趙國接受，派廉頗前往駐守。'],
{grp:'changping',r:[R('qin',['Qin army','秦軍'],'yiyang yewang'),R('zhao','lianpo','handan 36.3,113.4 changping')],set:'zhao:shangdang'});
E('changping260','attrition',-260,'changping','qin zhao','baiqi zhaokuo lianpo','cp bq',['Battle of Changping','長平之戰'],['After a long stalemate Zhao replaces the cautious Lian Po with Zhao Kuo, while Qin secretly brings in Bai Qi. Zhao Kuo attacks, and Bai Qi cuts his army in two and starves it for 46 days. Zhao Kuo dies breaking out, and Bai Qi has the prisoners killed.','長期對峙之後，趙國以趙括換下謹慎的廉頗，秦國則暗中換上白起。趙括出擊，被白起截成兩段、斷糧四十六天。趙括突圍時戰死，投降的趙軍遭白起坑殺。'],
{grp:'changping',zoom:[0.5,0.7],units:[{f:'qin',ll:[35.72,112.83],n:['Bai Qi\'s main camp','白起主力']},{f:'zhao',ll:[35.82,112.93],n:['Zhao Kuo, surrounded','趙括被圍'],x:1},{f:'qin',ll:[35.90,113.0],n:['Qin force cutting the supply road','秦軍斷糧道']},{f:'qin',ll:[35.83,112.86],n:['Qin cavalry splitting the camps','秦騎兵切割趙營']}],r:[R('zhao','zhaokuo','35.88,112.97 35.76,112.87'),R('qin','baiqi','35.70,112.84 35.80,112.84 35.90,112.99')],set:'qin:shangdang',
works:[W(SJ,SMQ,['The Shiji puts the total dead at 450,000 and says only 240 of the youngest were sent home. On his deathbed Bai Qi blames himself for the killing.','《史記》說趙軍前後死了四十五萬人，只放回年紀小的二百四十人。白起臨死前也認為自己因此事該死。'],'乃挾詐而盡阬殺之，遺其小者二百四十人歸趙。','So by deceit he killed and buried them all, and sent back to Zhao only 240 of the youngest.',ws('史記/卷073')),W(SJ,SMQ,['The saying "discussing war on paper" goes back to the Shiji\'s portrait of Zhao Kuo, who could out-argue his father but had never commanded.','成語「紙上談兵」就源自《史記》對趙括的描寫：他談兵連父親都難不倒他，卻從未真正帶兵。'],'括徒能讀其父書傳，不知合變也。','Kuo can only read his father\'s books; he does not know how to adapt.',ws('史記/卷081'))],
unc:['Modern historians doubt the figure of 400,000 or more. Troop positions here are schematic.','現代史家多懷疑四十多萬這個數字。圖上的部隊位置為示意。']});
E('handan257','attrition',[-259,-257],'handan','zhao wei chu qin','xinling baiqi','hd bq',['The siege of Handan','邯鄲之圍'],['Qin besieges the Zhao capital, but Bai Qi refuses to lead, saying the moment has passed. Lord Xinling of Wei takes over his king\'s army by a stolen tally and arrives with Chu. Qin suffers its first great defeat in a century. Bai Qi is ordered to kill himself.','秦軍包圍趙都，白起卻認為時機已失，拒絕領兵。魏國信陵君偷出兵符奪取兵權，與楚軍一同趕到，秦國遭遇變法以來最大的敗仗。白起被賜死。'],
{grp:'changping',r:[R('qin',['Wang Ling, Wang He','王陵、王齕'],'shangdang handan'),R('wei','xinling','daliang yecheng handan'),R('chu',['Lord Chunshen','春申君'],'chen 35.5,115.2 handan')],works:[W(SJ,SMQ,['Two famous tales come from this siege: Lord Xinling "stealing the tally to save Zhao", and Mao Sui, the unknown retainer who volunteers himself and wins over the king of Chu.','這場圍城留下兩個著名故事：信陵君「竊符救趙」，以及門客毛遂自薦、說動楚王出兵。'],'使遂蚤得處囊中，乃穎脫而出，非特其末見而已。','Had I been put in the bag sooner, the whole point would have come through, not just the tip.',ws('史記/卷076'))]});
E('zhou256','attrition',[-256,-249],'luoyi','qin zhou chu lu','zhaoxiang lubuwei','un lb dj',['The house of Zhou ends','東周滅亡'],['Qin takes West Zhou in 256 BC and East Zhou in 249 BC, ending a dynasty of about eight centuries. Around the same time Chu absorbs Lu, the home state of Confucius.','秦國在西元前 256 年滅西周君，249 年滅東周君，延續約八百年的周朝就此結束。差不多同時，楚國也併吞了孔子的故鄉魯國。'],{r:[R('qin',['Qin army','秦軍'],'hangu luoyi'),R('chu',['Chu army','楚軍'],'chen 34.6,116.4 35.6,117.0')],set:'qin:zhoureg chu:lureg'});
E('dujiang256','attrition',{y:-256,approx:1},'dujiang','qin','','dj',['The Dujiangyan waterworks','都江堰'],['Li Bing, governor of Shu, splits the Min River instead of damming it. The Chengdu plain becomes a granary that feeds Qin\'s armies. The system still irrigates the plain today.','蜀郡守李冰不築壩攔水，而是把岷江分流。成都平原成為供養秦軍的糧倉，這套工程至今仍在灌溉。'],
{works:[W(['Chronicles of Huayang','《華陽國志》'],['Chang Qu, 4th century','常璩，四世紀'],['This early history of Sichuan says the works freed the plain from flood and famine, and gave Shu its name "Heaven\'s storehouse".','這部四川最早的地方史說，都江堰讓當地不再受水旱之苦，蜀地因此有了「天府」之稱。'],'水旱從人，不知饑饉，時無荒年，天下謂之天府也。','Flood and drought obey men; famine is unknown; there are no lean years, and the world calls it Heaven\'s storehouse.',ws('華陽國志/卷三'))]});
E('zhengguo246','attrition',-246,'zhengguo','qin','zheng lubuwei lisi','zg lb sh x5',['Ying Zheng becomes king; the Zhengguo Canal','嬴政即位與鄭國渠'],['Ying Zheng becomes king of Qin at thirteen, with the merchant-chancellor Lü Buwei as regent. Han sends the engineer Zheng Guo to tie Qin down with a huge canal. The plot is found out, but the finished canal makes Guanzhong rich. Just before this, Qin had taken the Taiyuan area from Zhao and made it a commandery.','十三歲的嬴政成為秦王，由商人出身的丞相呂不韋輔政。韓國派水工鄭國勸秦修建大型水渠，想拖垮秦國。計謀雖被識破，完工後的水渠卻讓關中更加富庶。在此前後，秦軍從趙國奪得太原一帶，設太原郡。'],
{set:'qin:taiyuan',works:[W(['Memorial against expelling foreigners','〈諫逐客書〉'],['Li Si, 237 BC','李斯，西元前 237 年'],['The canal affair made Qin nobles demand that all foreigners be expelled. Li Si, a man of Chu, changed the king\'s mind with this memorial.','水渠一案讓秦國貴族要求驅逐所有外國人。楚國人李斯以這篇上書說服秦王收回命令。'],'太山不讓土壤，故能成其大；河海不擇細流，故能就其深。','Mount Tai refuses no soil, and so becomes great; the rivers and seas refuse no stream, and so become deep.',ws('諫逐客書'))]});
E('lao238','attrition',[-242,-238],'xianyang','qin wei','zheng lubuwei','lb sh un',['The young king takes power','秦王親政'],['Qin carves its Dong Commandery out of eastern Wei in 242 BC and cuts the six states in two. In 238 BC the king crushes a coup by Lao Ai, his mother\'s favourite, and soon dismisses Lü Buwei.','西元前 242 年秦國從魏國東部奪地設東郡，把六國攔腰切斷。238 年，秦王平定太后寵臣嫪毐的叛亂，不久又罷黜呂不韋。'],
{r:[R('qin',['Meng Ao','蒙驁'],'luoyi 35.4,114.0 35.7,115.0')],set:'qin:dongjun',works:[W(SJ,SMQ,['The Shiji claims Lü Buwei was the king\'s real father, having passed on a pregnant concubine. Many modern scholars treat this as slander from after Qin\'s fall.','《史記》說呂不韋把已懷孕的姬妾獻出，他才是秦王的生父。許多現代學者認為這是秦亡之後的抹黑。'],'至大期時，生子政。','When her full term came, she bore a son, Zheng.',ws('史記/卷085'))]});
E('limu233','attrition',{y:-233},'fei','zhao qin','limu','lm un',['Li Mu stops Qin','李牧大破秦軍'],['Called back from the northern frontier, Li Mu crushes a Qin invasion at Fei and wins again the next year at Fanwu. He is the last general to beat Qin repeatedly.','從北方邊境調回的李牧在肥地大破秦軍，次年又在番吾獲勝。他是最後一位能屢次擊敗秦軍的將領。'],{r:[R('qin',['Huan Yi','桓齮'],'shangdang 37.4,113.6 fei'),R('zhao','limu','dai fei')]});
E('han230','unify',-230,'xinzheng','qin han','zheng','un',['Qin destroys Han','秦滅韓'],['The weakest state falls first. The Qin official Teng captures King An, and Han becomes Yingchuan Commandery.','最弱的韓國最先滅亡。秦國內史騰俘虜韓王安，韓地改設潁川郡。'],{r:[R('qin',['Neishi Teng','內史騰'],'nanyang xinzheng')],set:'qin:hancore'});
E('zhao228','unify',[-229,-228],'handan','qin zhao','wangjian limu zheng','un lm wj',['Qin destroys Zhao','秦滅趙'],['Li Mu blocks Wang Jian until Qin bribes a Zhao minister to accuse him of treason. The king has him killed. Within months Handan falls. A Zhao prince holds out in Dai until 222 BC.','李牧擋住王翦，秦國於是買通趙國大臣，誣告他謀反。趙王處死李牧，幾個月後邯鄲陷落。趙國公子逃到代地，撐到西元前 222 年。'],
{r:[R('qin','wangjian','taiyuan 38.0,114.0 handan'),R('qin',['Yang Duanhe','楊端和'],'yewang yecheng handan')],set:'qin:zhaocore,zhongreg,yunzhong',works:[W(['On the Six States','〈六國論〉'],['Su Xun, 11th century','蘇洵，十一世紀'],['The Song essayist argues that the six states bought peace with land until none was left. Zhao, he says, fell only after it killed Li Mu.','宋代的蘇洵認為，六國用土地換和平，直到無地可割。他也說趙國是殺了李牧之後才滅亡。'],'六國破滅，非兵不利，戰不善，弊在賂秦。','The six states fell not because their weapons were dull or their fighting poor; the fault lay in bribing Qin.',ws('六國論_(蘇洵)'))]});
E('jingke227','unify',-227,'xianyang','yan qin','jingke zheng','jk',['Jing Ke tries to kill the king of Qin','荊軻刺秦王'],['Prince Dan of Yan sends Jing Ke with a map and the head of a wanted general as gifts. A poisoned dagger is rolled inside the map. The king breaks free and cuts him down.','燕太子丹派荊軻帶著地圖與秦國逃將的首級進獻，地圖裡捲著淬毒的匕首。秦王掙脫後拔劍將他砍倒。'],
{r:[R('yan','jingke','jicity yishui 36.6,114.5 luoyi xianyang')],works:[W(SJ,SMQ,['The Shiji tells it as tragedy: friends in white see him off at the Yi River, and at court the king runs round a pillar, too flustered to draw his long sword.','《史記》把它寫成一齣悲劇：眾人白衣送別於易水；到了殿上，秦王繞柱奔逃，慌得拔不出長劍。'],'風蕭蕭兮易水寒，壯士一去兮不復還！','The wind sighs, the Yi waters are cold; the brave man goes, and will not come back.',ws('史記/卷086')),W(['Ode to Jing Ke','〈詠荊軻〉'],['Tao Yuanming, 5th century','陶淵明，五世紀'],['The poet of quiet country life surprised readers with open admiration for the failed assassin.','以田園詩聞名的陶淵明，在這首詩裡毫不掩飾對失敗刺客的敬佩。'],'惜哉劍術疏，奇功遂不成。','A pity his swordsmanship was poor, and the great deed was not done.','https://zh.wikisource.org/wiki/詠荊軻_(陶潛)')]});
E('yan226','unify',-226,'jicity','qin yan','wangjian lixin','un wj',['Qin takes the Yan capital','秦破燕都'],['Wang Jian beats Yan and Dai on the Yi River and takes Ji. The king of Yan flees to Liaodong and has his own son Dan killed to appease Qin.','王翦在易水擊敗燕、代聯軍，攻下薊城。燕王逃往遼東，為了討好秦國，殺了自己的兒子太子丹。'],{r:[R('qin','wangjian','zhongreg yishui jicity'),R('qin','lixin','jicity 41.0,120.5 xiangping')],set:'qin:yancore'});
E('wei225','unify',-225,'daliang','qin wei','wangben','un',['Qin floods Daliang; Wei falls','水灌大梁，秦滅魏'],['Wang Ben breaks the river dykes and floods the Wei capital for three months until the walls give way. The king surrenders.','王賁決河水灌大梁，三個月後城牆崩壞，魏王投降。'],{r:[R('qin','wangben','luoyi 34.9,113.4 daliang')],set:'qin:weicore,songreg',works:[W(SJ,SMQ,['Sima Qian visited the ruins and heard that Wei fell for not using Lord Xinling. He disagrees: Heaven had set Qin to unite the world, and no minister could have stopped it.','司馬遷親自到過大梁廢墟，聽人說魏國亡於不用信陵君。他不同意：天意要秦統一天下，有誰輔佐都擋不住。'],'天方令秦平海內，其業未成，魏雖得阿衡之佐，曷益乎？','Heaven was just then ordering Qin to pacify the world, its task not yet done. Even with the best of ministers, what good would it have done Wei?',ws('史記/卷044'))]});
E('lixin225','unify',-225,'chengfu','qin chu','lixin xiangyan wangjian','un wj',['Li Xin is beaten in Chu','李信伐楚大敗'],['Asked how many men it takes to conquer Chu, Wang Jian says 600,000 and Li Xin says 200,000. The king picks Li Xin. Xiang Yan trails his army for three days and routs it.','秦王問滅楚要多少兵，王翦說六十萬，李信說二十萬，秦王選了李信。項燕尾隨秦軍三天三夜，將其擊潰。'],{grp:'chu225',r:[R('qin','lixin','xinzheng 33.0,114.4 chengfu'),R('chu','xiangyan','shouchun chengfu')]});
E('chu223','unify',[-224,-223],'shouchun','qin chu','wangjian xiangyan','un wj',['Qin destroys Chu','秦滅楚'],['The king apologises and gives Wang Jian his 600,000 men. Wang Jian sits behind his walls until the Chu army loses patience and withdraws, then strikes. Xiang Yan dies and Shouchun falls in 223 BC. The Yue lands follow in 222 BC.','秦王親自道歉，給了王翦六十萬大軍。王翦固守不戰，等楚軍不耐撤退時才出擊。項燕身亡，西元前 223 年壽春陷落，次年越地也被平定。'],
{grp:'chu225',r:[R('qin','wangjian','xinzheng chen qinan shouchun'),R('qin','wangjian','shouchun 31.6,118.5 31.3,120.6')],set:'qin:huaibei,huainan,lureg,wuyue,hunan',works:[W(SJ,SMQ,['On the march Wang Jian keeps asking for estates. He explains that a king who has handed over his whole army needs to see a general who only wants land.','《史記》說王翦出征途中不斷討要田宅。他解釋：秦王把全國軍隊交給他，總得讓秦王相信他只貪圖產業。'],'今空秦國甲士而專委於我，我不多請田宅為子孫業以自堅，顧令秦王坐而疑我邪？','He has emptied Qin of soldiers and given them all to me. If I do not ask for estates to reassure him, shall I let him sit and suspect me?',ws('史記/卷073'))],unc:['Accounts differ on whether Xiang Yan was killed in 224 or 223 BC and on how he died.','項燕死於前 224 或 223 年、如何死去，各史料說法不同。']});
E('qi221','unify',[-222,-221],'linzi','qin qi yan zhao','wangben zheng','un sh',['Yan and Qi fall; China is one','滅燕、滅齊，天下統一'],['Wang Ben ends the remnants of Yan and Dai in 222 BC, then turns south on Qi, which had stood aside while the others died. Qi surrenders without a fight in 221 BC.','王賁在西元前 222 年消滅燕、代殘部，隨即南下攻齊。齊國一直坐視他國滅亡，221 年不戰而降。'],
{r:[R('qin','wangben','xiangping jicity linzi'),R('qin','wangben','jicity dai')],set:'qin:liaodong,dai,qicore,jimo',works:[W(['The Faults of Qin (Guo Qin Lun)','《過秦論》'],['Jia Yi, 2nd century BC','賈誼，西元前二世紀'],['Jia Yi sees the First Emperor as finishing the work of six generations.','賈誼認為，秦始皇是收割了六代先人的成果。'],'及至始皇，奮六世之餘烈，振長策而御宇內，吞二周而亡諸侯。','Then came the First Emperor, who carried on the glory of six generations, cracked his long whip and drove the world, swallowed the two Zhou and destroyed the lords.',ws('過秦論'))]});
E('empire221','empire',-221,'xianyang','qin','zheng lisi','sh qd',['The First Emperor standardises an empire','始皇帝與郡縣制'],['Ying Zheng takes the new title huangdi, "emperor". On Li Si\'s advice he appoints officials to 36 commanderies instead of enfeoffing princes, and unifies script, coinage, measures and axle widths.','嬴政創立「皇帝」這個稱號。他採納李斯的意見，不封諸侯，改設三十六郡、由中央派官，並統一文字、貨幣、度量衡與車軌。'],
{works:[W(SJ,SMQ,['The Shiji quotes the ministers\' praise when they proposed the new title.','《史記》引述群臣建議尊號時的頌詞。'],'海內為郡縣，法令由一統，自上古以來未嘗有，五帝所不及。','All within the seas is made into commanderies and counties and the laws come from one source. Nothing like it has existed since antiquity; even the Five Emperors did not reach it.',ws('史記/卷006'))]});
E('xiongnu215','empire',[-215,-213],'jiuyuan','qin nomad','mengtian zheng','xn sh',['Meng Tian drives back the Xiongnu','蒙恬北逐匈奴、修築長城'],['Meng Tian takes the Ordos loop from the Xiongnu with a large army. The old walls of Qin, Zhao and Yan are then linked into a line from Lintao to Liaodong.','蒙恬率大軍從匈奴手中奪取河套。隨後把秦、趙、燕三國舊長城連接起來，西起臨洮，東至遼東。'],
{r:[R('qin','mengtian','xianyang shangjun jiuyuan'),R('qin',['The wall','長城'],'lintao 38.4,106.4 jiuyuan 40.9,114.8 41.6,120.5 xiangping',1)],set:'qin:ordos',works:[W(SJ,SMQ,['Sima Qian walked the frontier road himself. He admires the scale but blames Meng Tian for spending the people\'s strength so freely.','司馬遷親自走過北方邊塞。他驚嘆工程浩大，卻也責備蒙恬濫用民力。'],'塹山堙谷，通直道，固輕百姓力矣。','Cutting through mountains and filling valleys to open the Straight Road, he surely made light of the people\'s strength.',ws('史記/卷088'))]});
E('baiyue214','empire',[-221,-214],'panyu','qin yue','zhaotuo','by x6',['The campaigns against the Baiyue','秦攻百越'],['Qin armies push over the southern ranges in several campaigns. The commander Tu Sui is killed by guerrillas. The Lingqu canal carries supplies between the Yangtze and Pearl river systems, and by 214 BC Lingnan is made into three commanderies. The Min-Yue land on the south-east coast also becomes a commandery.','秦軍多次翻越五嶺南下，主將屠睢死於越人的游擊戰。靈渠溝通長江與珠江水系以運送糧草，到西元前 214 年，嶺南設為三郡。東南沿海的閩越之地也設為閩中郡。'],
{r:[R('qin',['Tu Sui','屠睢'],'28.2,112.97 lingqu 23.5,111.0'),R('qin','zhaotuo','28.6,115.9 25.1,114.3 panyu')],set:'qin:lingnan,minyue',unc:['The Huainanzi gives 500,000 men, a figure many scholars doubt.','《淮南子》說動員五十萬人，許多學者對此存疑。']});
E('books213','empire',[-213,-212],'xianyang','qin','lisi zheng','bb sh',['Books burned, scholars buried','焚書坑儒'],['After a scholar praises the old feudal order, Li Si proposes burning privately held histories, songs and philosophical works. Books on medicine, divination and farming are spared. The next year more than 460 scholars are said to have been executed at Xianyang.','有儒生稱頌古代封建，李斯因此建議焚毀民間收藏的史書、《詩》《書》與諸子著作，醫藥、卜筮、農書除外。次年據說有四百六十多名儒生方士在咸陽被處死。'],
{works:[W(SJ,SMQ,['The Shiji is the main source for both events, written about a century later.','這兩件事的主要依據都是約一百年後成書的《史記》。'],'以古非今者族。','Those who use the past to criticise the present are to be executed with their families.',ws('史記/卷006')),W(['The Pit of Burned Books','〈焚書坑〉'],['Zhang Jie, 9th century','章碣，九世紀'],['The Tang poet points out that the men who destroyed Qin were not readers at all.','唐代詩人諷刺：最後推翻秦朝的，根本不是讀書人。'],'坑灰未冷山東亂，劉項元來不讀書。','Before the ashes were cold the east had risen; and Liu and Xiang, it turned out, were no scholars.',ws('焚書坑'))],unc:['Modern scholars question the burying of scholars, and note that Han writers had reason to blacken Qin.','現代學者對坑儒一事多有質疑，也指出漢代作者有醜化秦朝的動機。']});
E('shaqiu210','empire',-210,'shaqiu','qin','zheng zhaogao lisi huhai mengtian','sh qd',['The First Emperor dies on the road','始皇崩於沙丘'],['The emperor dies on his fifth tour of the east. Zhao Gao and Li Si hide the death, forge an edict ordering the heir Fusu to kill himself, and put the younger son Huhai on the throne.','秦始皇在第五次東巡途中去世。趙高與李斯隱瞞死訊，偽造詔書逼長子扶蘇自盡，改立幼子胡亥。'],
{r:[R('qin','zheng','xianyang 30.4,112.2 30.0,120.6 37.4,121.6 shaqiu'),R('qin',['The funeral train','靈車'],'shaqiu taiyuan jiuyuan xianyang')],works:[W(SJ,SMQ,['The Shiji says salted fish was loaded on the carts to cover the smell of the body in the summer heat.','《史記》說天熱屍臭，隨行車輛裝上鹹魚來掩蓋氣味。'],'會暑，上轀車臭，乃詔從官令車載一石鮑魚，以亂其臭。','It was hot, and the imperial carriage stank; so the escort was ordered to load a picul of salted fish to disguise the smell.',ws('史記/卷006'))],unc:['A Han bamboo text (Zhao Zheng Shu) says the emperor himself chose Huhai, so the forgery story is not certain.','漢代竹簡《趙正書》說胡亥是始皇親自選定的，因此矯詔之說並非定論。']});
E('daze209','fall',-209,'daze','rebel qin','chensheng','cs',['Chen Sheng and Wu Guang revolt','大澤鄉起義'],['Nine hundred conscripts are held up by rain on the way to the frontier. Facing death for being late, Chen Sheng and Wu Guang kill their officers and rebel. Revolts spread, and nobles of the old six states come back.','九百名戍卒在前往邊境途中被大雨所阻。依法遲到要處死，陳勝、吳廣於是殺了押送的軍官起兵。各地紛紛響應，六國舊貴族也趁機復國。'],
{r:[R('rebel','chensheng','daze chen'),R('rebel',['Zhou Wen','周文'],'chen luoyi hangu xishui')],set:'rebel:huaibei,huainan,wuyue,qicore,jimo,zhaocore,yancore,dai,zhongreg,lureg',works:[W(SJ,SMQ,['Sima Qian places this farm labourer among the hereditary houses, an unusual honour. The question he gives him became the most quoted line of rebellion in Chinese.','司馬遷把這位雇農列入「世家」，是少見的殊榮。他筆下這句問話，成了中文裡最有名的造反宣言。'],'王侯將相寧有種乎！','Are kings and lords, generals and ministers, born to it?',ws('史記/卷048')),W(['The Faults of Qin (Guo Qin Lun)','《過秦論》'],['Jia Yi, 2nd century BC','賈誼，西元前二世紀'],['Jia Yi\'s verdict on why one conscript could bring down what six states could not.','六國做不到的事，一個戍卒卻做到了，賈誼這樣總結原因。'],'仁義不施而攻守之勢異也。','It did not practise humanity and right, and it failed to see that conquering and keeping are different things.',ws('過秦論'))],unc:['Excavated Qin laws punish lateness with fines rather than death, so the reason given in the Shiji is doubted.','出土的秦律對遲到只處罰款，《史記》「失期當斬」的說法因此受到質疑。']});
E('dingtao208','fall',-208,'dingtao','qin rebel','zhanghan xiangyu','ju cs',['Zhang Han strikes back','章邯反擊'],['Zhang Han arms the convicts building the emperor\'s tomb and drives the rebels from the gates of the capital. Chen Sheng is murdered by his driver. Zhang Han kills Xiang Yu\'s uncle Xiang Liang at Dingtao, then marches north into Zhao.','章邯把修建驪山陵墓的刑徒武裝起來，將逼近都城的起義軍擊退。陳勝被自己的車伕殺害。章邯在定陶擊殺項羽的叔父項梁，接著北上攻趙。'],{r:[R('qin','zhanghan','xishui hangu chen dingtao 36.6,114.5')]});
E('julu207','fall',-207,'julu','rebel qin','xiangyu zhanghan','ju',['Battle of Julu','鉅鹿之戰'],['Xiang Yu crosses the river, sinks his boats, smashes the cooking pots and gives his men three days\' food. He breaks the Qin siege of Julu in nine fights. Zhang Han later surrenders with the last great Qin army.','項羽渡河後鑿沉船隻、砸破炊具，只帶三日糧。他九戰九勝，解除鉅鹿之圍。不久章邯率秦朝最後的主力投降。'],
{r:[R('rebel','xiangyu','34.3,117.2 36.0,115.2 julu')],set:'rebel:taiyuan,dongjun,songreg,weicore,hancore',works:[W(SJ,SMQ,['Later readers praised this as some of the best battle writing in Chinese. The other rebel armies watch from their walls, then enter Xiang Yu\'s camp on their knees.','後人公認這是中文戰爭描寫的極品。其他諸侯軍只敢在壁上觀戰，戰後進項羽營門時全都跪著前行。'],'楚戰士無不一以當十，楚兵呼聲動天，諸侯軍無不人人惴恐。','Every Chu soldier was a match for ten. Their shouts shook the sky, and in the other armies there was not a man who did not tremble.',ws('史記/卷007'))]});
E('fall207','fall',{y:-207,y2:-206},'xianyang','liubang qin rebel','liubang zhaogao huhai xiangyu','qd ju',['Qin surrenders to Liu Bang','秦朝滅亡'],['Zhao Gao forces the second emperor to kill himself and is then killed by the new king, Ziying. Liu Bang enters by the southern pass, and Ziying surrenders after 46 days. Xiang Yu arrives later, kills him and burns the palaces. The rest of the empire is in the hands of the other rebel armies.','趙高逼秦二世自殺，自己又被新立的秦王子嬰殺死。劉邦從南面武關入關，子嬰在位四十六天便投降。項羽隨後抵達，殺子嬰、焚宮室。其餘各地則由諸侯軍分占。'],
{r:[R('liubang','liubang','dingtao 33.0,112.5 33.6,110.3 bashang xianyang'),R('rebel','xiangyu','julu luoyi hangu hongmen')],set:'liubang:guanzhong rebel:hanwest,zhoureg,nanyang,hedong,shangdang,ying,hunan',works:[W(['Rhapsody on the Epang Palace','〈阿房宮賦〉'],['Du Mu, 825','杜牧，825 年'],['The Tang poet imagines the palace burning for the sake of a warning to his own emperor.','唐代的杜牧借阿房宮被焚的想像，勸諫當時的皇帝。'],'族秦者，秦也，非天下也。','It was Qin that destroyed Qin, not the world.',ws('阿房宮賦'))],unc:['Du Mu and later tradition say Xiang Yu burned the Epang Palace. Excavations found no traces of fire there and suggest it was never finished.','杜牧與後世傳說都說項羽燒了阿房宮，但考古在該遺址沒有發現火燒痕跡，宮殿可能根本沒有蓋完。']});
// Yiqu passed to Qin in 272 BC and Yue to Chu around 306 BC
E('yue306','rise',{y:-306,approx:1},'shouchun','chu yue','','ws',['Chu absorbs Yue','楚併越國'],['Chu takes most of the old state of Yue on the lower Yangtze. At its height Chu holds the whole middle and lower river.','楚國併吞長江下游越國的大部分土地。全盛時期的楚國控制了整個長江中下游。'],{r:[R('chu',['Chu army','楚軍'],'huainan 31.3,120.6')],set:'chu:wuyue',unc:['Sources disagree on the date; 333 and about 306 BC are both given.','各史料年代不一，有前 333 與約前 306 年等說法。']});
E('yiqu272','attrition',-272,'xianyang','qin nomad','zhaoxiang','un',['Qin destroys the Yiqu','秦滅義渠'],['The queen dowager Xuan has the Yiqu king killed at the Ganquan palace after a long liaison, and Qin annexes his lands. The western flank is safe for good.','宣太后與義渠王往來多年後，在甘泉宮將他誘殺，秦國隨即併吞義渠之地，西北從此無後顧之憂。'],{r:[R('qin',['Qin army','秦軍'],'xianyang yiqu')],set:'qin:yiqu',works:[W(SJ,SMQ,['The Shiji states the affair in one plain sentence.','《史記》只用一句話平淡帶過這段往事。'],'宣太后詐而殺義渠戎王於甘泉。','By a ruse the Queen Dowager Xuan killed the king of the Yiqu Rong at Ganquan.',ws('史記/卷110'))]});
const idx=['reform','rise','attrition','unify','empire','fall'];
A.events.sort((a,b)=>idx.indexOf(a.ph)-idx.indexOf(b.ph)||a.date.y-b.date.y);
A.intro=[['Each event is told as historians now understand it. Where a famous work describes the same moment, a separate box shows what it says, with a line in the original.','每個事件先寫現在史學上的理解；若有名著描寫過同一件事，另外列出它怎麼說，並附原文。'],['The Shiji was written about a century after Qin fell, under the Han dynasty that replaced it. It is the main source for this period and also a work of literature.','《史記》成書於秦亡約一百年後的漢朝。它既是這個時代最主要的史料，也是文學作品。']];
A.caveats=[['Region borders are rough and each region has one owner at a time. Border towns changed hands far more often than the map shows.','區域範圍只是大概，每區同時只標一個控制者；實際上邊境城邑易手的次數遠比圖上多。'],['Troop numbers and death tolls come from ancient texts and are often exaggerated.','兵力與死亡人數來自古代文獻，往往誇大。'],['The square banners with a state name are a reading aid, not records of real flags.','寫著國名的方旗是方便辨認的圖示，不是當時旗幟的考證。'],['Quotations are in the original classical Chinese. The English versions are this atlas\'s own translations.','引文為古文原文，英文為本圖自行翻譯。']];
A.power={title:['Why Qin?','為什麼是秦國？'],body:[['Qin had passes on its east side, the granaries of Guanzhong and Sichuan behind it, and after Shang Yang a state built to turn farmers into soldiers. Its rivals had to guard several borders at once.','秦國東有關隘，後有關中與四川兩大糧倉，商鞅之後整個國家又能把農民有效轉為士兵。它的對手卻得同時防守好幾條邊界。'],['The six states did combine several times, and in 257 BC they beat Qin badly. But they rarely stayed together, and Fan Ju\'s plan of befriending the distant and attacking the near made use of that.','六國其實幾度聯手，西元前 257 年更曾重創秦軍，但始終無法長久合作，范雎的「遠交近攻」正是利用這一點。']]};
