const QS=['Draft History of Qing','《清史稿》'],QSA=['Zhao Erxun and others, 1928','趙爾巽等，1928 年'],ZG=['Letters of Zeng Guofan','《曾國藩家書》'],ZGA=['Zeng Guofan, 1840s–1871','曾國藩，1840 年代–1871 年'],SF=['A Flower in a Sinful Sea','《孽海花》'],SFA=['Zeng Pu, from 1905','曾樸，1905 年起'],GC=['Officialdom Unmasked','《官場現形記》'],GCA=['Li Baojia, 1903–1905','李寶嘉，1903–1905 年'];
A.meta={id:'qing',title:['Qing Dynasty Atlas','清代地圖'],short:['Qing','清'],sub:['From the pass at Shanhai to the last emperor (1644–1912): how Qing doubled the size of China, and how it was broken from outside and inside','從入關到末代皇帝（1644–1912）：清朝如何把疆域擴大一倍，又如何在內外夾擊下瓦解'],accent:'#2f5fa8'};
A.map={geo:'eastasia',bbox:[15,54.5,71,143],gridStep:10,focusSpan:[9,13],views:{all:{n:['Whole empire','全國'],bbox:[15,54.5,71,143]},china:{n:['China proper','內地'],bbox:[20,42,99,124]},west:{n:['Xinjiang and Tibet','新疆與西藏'],bbox:[27,50,71,104]},north:{n:['North-east and Korea','東北與朝鮮'],bbox:[33,54.5,112,143]}},
labels:[{ll:[36,123.5],n:['Yellow Sea','黃海'],k:'sea'},{ll:[28,124.5],n:['East China Sea','東海'],k:'sea'},{ll:[17.5,115.5],n:['South China Sea','南海'],k:'sea'},{ll:[39.5,135],n:['Sea of Japan','日本海'],k:'sea'},{ll:[43.4,106],n:['Gobi','戈壁']},{ll:[53.2,122.2],n:['Amur','黑龍江'],k:'river'},{ll:[30.25,116.6],n:['Yangtze','長江'],k:'river'}]};
A.traditions={hist:{n:['History','史實'],short:['History','史實'],c:'#2f6f8f',d:['Based mainly on English Wikipedia, with gaps filled from standard chronologies. What famous works say is shown separately on the event.','以英文維基百科為主，不足處以通行年表補上。名著的說法另外列在事件裡。']}};
A.phases=[{id:'conquest',c:'#2f5fa8',n:['Conquest','入關與平定'],span:['1644–1683','1644–1683']},{id:'high',c:'#c98a2b',n:['High Qing','康雍乾盛世'],span:['1685–1793','1685–1793']},{id:'opium',c:'#2e8b57',n:['The door is forced','白蓮教到鴉片戰爭'],span:['1796–1842','1796–1842']},{id:'civil',c:'#c0452f',n:['Civil wars','太平天國與內憂外患'],span:['1850–1881','1850–1881']},{id:'end',c:'#5b4f99',n:['The last years','清末'],span:['1884–1912','1884–1912']}];
A.groups={feud:['The Three Feudatories','三藩之亂'],opium:['The First Opium War','鴉片戰爭'],taiping:['The Taiping war','太平天國'],jiawu:['The war of 1894–1895','甲午戰爭'],rev:['The 1911 Revolution','辛亥革命']};
F(`qing #2f5fa8 清 | Aisin Gioro clan (Qing) | 愛新覺羅氏（清） | Qing | 清
ming #a8322a 明 | Southern Ming | 南明 
zheng #2e8b57 鄭 | Zheng family (Taiwan) | 鄭氏（明鄭） | Zheng | 明鄭
wu #7a4b2a 周 | Wu Sangui and the Three Feudatories (Zhou) | 吳三桂等三藩（周） | Three Feudatories | 三藩
dzungar #6d8f3a 準 | Galdan's house (Dzungar Khanate) | 噶爾丹家族（準噶爾汗國） | Dzungars | 準噶爾
khalkha #5f9a8a | Khalkha Mongols | 喀爾喀蒙古 | Khalkha | 喀爾喀
tibet #9c6b8f | Tibet | 西藏
khoja #8a6a3a | Khoja lords of Altishahr | 南疆和卓
russia #4a7a5a 俄 | Romanov house (Russia) | 羅曼諾夫王朝（俄國） | Russia | 俄羅斯
britain #b0402f 英 | Britain | 英國
france #4f6fc0 法 | France | 法國
whitelotus #8f8f8f | White Lotus rebels | 白蓮教軍
taiping #d0432f 太 | Hong Xiuquan (Taiping Heavenly Kingdom) | 洪秀全（太平天國） | Taiping | 太平天國
hui #6a8a7a | Hui rebels of the north-west | 西北回民軍 | Hui rebels | 回民軍
yaqub #a07a3a | Yaqub Beg (Yettishar) | 阿古柏（哲德沙爾汗國） | Yaqub Beg | 阿古柏
joseon #7aa090 朝鮮 | Yi clan (Joseon) | 李氏（朝鮮） | Joseon | 朝鮮
japan #b0506a 日 | Japan | 日本
viet #b5732d 越 | Nguyen Vietnam | 阮氏越南 | Vietnam | 越南
boxers #7a3a3a 拳 | Boxers | 義和團
allies #6a6a8a 聯 | Eight-Nation Alliance | 八國聯軍
roc #b5452f 民 | Revolutionaries and the Republic of China | 革命軍與中華民國 | Republic | 中華民國
bogd #c9a22b | Outer Mongolia (Bogd Khan) | 外蒙古（博克多汗）`);
REG(`khalkhar khalkha 5.0 47.0,104.6 47.2,102.8 47.8,109.6 46.4,97.6 44.6,104.0 47.6,114.6 49.6,99.6 48.0,92.0 | Khalkha (Outer Mongolia) | 喀爾喀（外蒙古）
inner qing 2.6 42.2,117.6 42.0,113.0 41.0,109.0 44.0,119.6 40.6,104.0 | Inner Mongolia | 內蒙古
manchuria qing 3.4 44.6,125.6 46.0,128.0 42.6,126.4 47.4,123.4 48.6,126.6 | Jilin and Heilongjiang | 吉林、黑龍江
amur qing 2.8 51.4,128.0 53.0,125.6 50.6,131.8 51.6,135.6 53.4,132.0 | North of the Amur | 黑龍江以北
primorye qing 2.4 44.6,134.6 47.4,136.6 43.4,132.4 49.6,138.6 | East of the Ussuri | 烏蘇里江以東
shengjing qing 2.0 41.3,123.2 41.8,123.4 40.4,122.6 41.1,121.1 | Shengjing | 盛京
zhili qing 2.3 39.4,116.2 39.9,116.4 37.8,115.2 40.0,118.8 36.4,114.8 | Zhili | 直隸
shanxi qing 2.2 37.9,112.5 39.9,113.2 36.2,111.8 | Shanxi | 山西
shandong qing 2.2 36.4,117.6 36.8,120.2 35.4,116.4 37.4,121.6 | Shandong | 山東
henan qing 2.2 34.0,113.6 34.8,114.3 34.6,111.8 32.6,113.4 | Henan | 河南
shaanxi ming 2.6 34.8,108.0 34.3,109.0 36.8,109.2 33.0,107.4 | Shaanxi | 陝西
gansu ming 2.6 35.6,104.6 38.4,102.0 38.9,100.4 38.5,106.3 39.8,98.2 | Gansu | 甘肅
jiangnan ming 2.2 32.0,118.2 32.5,117.0 32.4,119.4 33.6,119.2 31.3,120.4 30.4,118.0 | Jiangnan | 江南（江蘇、安徽）
zhejiang ming 1.9 29.4,120.0 30.2,120.2 28.4,120.4 | Zhejiang | 浙江
jiangxi ming 2.2 27.8,115.4 28.7,115.9 26.0,115.0 | Jiangxi | 江西
fujian ming 1.9 26.2,118.4 25.0,117.6 26.8,119.4 | Fujian | 福建
taiwan ming 1.6 23.8,120.9 25.0,121.5 23.0,120.4 | Taiwan | 臺灣
hubei ming 2.2 30.8,112.6 30.6,114.3 32.0,112.1 | Hubei | 湖北
hunan ming 2.2 27.8,111.8 28.2,112.9 26.4,111.6 | Hunan | 湖南
guangdong ming 2.3 23.4,113.0 22.4,111.0 24.0,115.6 19.4,109.8 | Guangdong | 廣東
guangxi ming 2.3 23.8,108.8 22.8,108.3 25.0,110.2 | Guangxi | 廣西
sichuan ming 2.8 30.4,104.8 30.7,104.1 29.6,106.5 32.0,106.4 28.4,104.0 | Sichuan | 四川
guizhou ming 2.0 26.8,107.0 26.6,105.6 | Guizhou | 貴州
yunnan ming 2.8 25.0,102.0 25.6,100.2 23.6,102.0 | Yunnan | 雲南
ili dzungar 3.4 44.2,82.6 43.9,81.3 45.6,85.0 43.8,87.4 46.6,83.0 | Dzungaria and Ili | 北疆、伊犁
balkhash dzungar 2.8 45.0,78.6 43.2,77.0 42.6,75.4 | West of Ili | 伊犁以西
tarim khoja 4.0 41.7,83.0 39.5,76.0 37.5,80.0 40.6,87.6 38.4,77.6 42.8,91.6 | Southern Xinjiang | 南疆
qinghai khalkha 3.4 36.4,98.0 37.0,100.4 35.0,94.4 33.6,97.6 | Qinghai | 青海
tibetr tibet 4.6 31.0,91.0 29.7,91.1 32.0,95.6 32.4,87.0 30.8,81.6 33.8,80.0 | Tibet | 西藏
korea joseon 2.4 37.6,127.4 37.9,126.6 39.4,126.2 35.8,128.4 35.2,127.0 | Joseon | 朝鮮
japanr japan 3.4 35.4,137.2 34.9,135.6 35.4,139.4 34.2,132.6 33.0,130.8 38.4,140.6 | Japan | 日本
siberia russia 3.4 52.4,107.0 52.0,113.6 52.6,117.0 53.4,102.6 | Russian Siberia | 俄屬西伯利亞
tonkin viet 2.2 20.6,105.6 21.0,105.8 19.0,105.4 22.0,104.8 | Tonkin | 越南北圻`);
SITE(`beijing 39.90,116.40 city | Beijing | 北京
nanjing 32.05,118.78 city | Nanjing (Tianjing) | 南京（江寧、天京）
jiangyin 31.91,120.28 battle | Jiangyin | 江陰
kunming 25.04,102.71 city | Kunming | 昆明
hengzhou 26.89,112.60 city | Hengzhou | 衡州 | Hengyang, Hunan | 今湖南衡陽
penghu 23.57,119.60 battle | Penghu | 澎湖
tainan 23.00,120.20 city | Taiwan Prefecture (Tainan) | 臺灣府（臺南）
albazin 53.38,124.08 battle | Albazin | 雅克薩
nerchinsk 51.98,116.58 city | Nerchinsk | 尼布楚
ulanbutong 42.6,117.2 battle ~ | Ulan Butung | 烏蘭布通
jaomodo 47.5,107.0 battle ~ | Jao Modo | 昭莫多 | South-east of Ulaanbaatar | 今烏蘭巴托東南
lhasa 29.65,91.12 city | Lhasa | 拉薩
yili 43.92,81.32 city | Ili (Huiyuan) | 伊犁
yarkand 38.42,77.24 city | Yarkand | 葉爾羌
chengde 40.99,117.94 city | Chengde (Jehol) | 承德（熱河）避暑山莊
dazhou 31.3,107.7 battle ~ | Dazhou | 達州
humen 22.81,113.62 battle | Humen (the Bogue) | 虎門
guangzhou 23.13,113.26 city | Canton | 廣州
dinghai 30.02,122.10 battle | Dinghai (Chusan) | 定海（舟山）
zhenjiang 32.21,119.45 battle | Zhenjiang | 鎮江
hongkong 22.28,114.16 city | Hong Kong | 香港
jintian 23.45,110.1 city ~ | Jintian | 金田 | Guiping, Guangxi | 今廣西桂平
wuchang 30.55,114.30 city | Wuchang | 武昌
changsha 28.20,112.97 city | Changsha | 長沙
anqing 30.51,117.05 battle | Anqing | 安慶
shanghai 31.23,121.47 city | Shanghai | 上海
dagu 38.98,117.70 battle | Taku Forts | 大沽口
baliqiao 39.91,116.63 battle | Baliqiao | 八里橋
aigun 50.0,127.45 city | Aigun | 璦琿 | Near Heihe | 今黑河
vladivostok 43.12,131.9 city | Vladivostok | 海參崴
heze 35.4,115.4 battle ~ | Gaolouzhai | 高樓寨 | Heze, Shandong | 今山東菏澤一帶
xian 34.26,108.94 city | Xi'an | 西安
jinji 37.98,106.2 battle ~ | Jinjipu | 金積堡 | Wuzhong, Ningxia | 今寧夏吳忠
suzhoug 39.74,98.51 battle | Suzhou (Jiuquan) | 肅州（酒泉）
urumqi 43.83,87.62 city | Dihua (Ürümqi) | 迪化（烏魯木齊）
kashgar 39.47,75.99 city | Kashgar | 喀什噶爾
fuzhou 26.0,119.45 battle | Mawei (Foochow) | 馬尾（馬江）
zhennanguan 21.98,106.71 battle | Zhennan Pass | 鎮南關 | Youyi Pass | 今友誼關
yalu 39.2,123.1 battle ~ | Off the Yalu | 大東溝海面
pyongyang 39.02,125.75 battle | Pyongyang | 平壤
lushun 38.81,121.24 battle | Lüshun (Port Arthur) | 旅順
weihaiwei 37.50,122.17 battle | Weihaiwei | 威海衛
shimonoseki 33.96,130.94 city | Shimonoseki | 馬關（下關）
tianjin 39.13,117.20 battle | Tianjin | 天津
shenyang 41.80,123.43 city | Mukden | 奉天（瀋陽）`);
WHO(`dorgon qing 1612–1650 | Dorgon | 多爾袞 | Regent of the conquest | 主持入關的攝政王
kangxi qing 1654–1722 | Kangxi Emperor | 玄燁（康熙帝） | Reigned 61 years, longest in Chinese history | 在位六十一年，中國史上最久
wusangui wu 1612–1678 | Wu Sangui | 吳三桂 | Opened the gate to Qing, then rebelled | 引清入關，後又反清
shilang qing 1621–1696 | Shi Lang | 施琅 | Took Taiwan for Qing | 為清朝取臺灣的水師將領
galdan dzungar 1644–1697 | Galdan | 噶爾丹 | Dzungar khan | 準噶爾汗
yongzheng qing 1678–1735 | Yongzheng Emperor | 胤禛（雍正帝） | Tightened finance and control | 整頓財政、強化集權
qianlong qing 1711–1799 | Qianlong Emperor | 弘曆（乾隆帝） | Took the empire to its greatest size | 清朝疆域在其手中達到最大
amursana dzungar 1723–1757 | Amursana | 阿睦爾撒納 | Dzungar prince who helped Qing, then rose | 先助清後反清的準噶爾貴族
macartney britain 1737–1806 | George Macartney | 馬戛爾尼 | British envoy of 1793 | 1793 年的英國使節
cao qing c.1715–1763 | Cao Xueqin | 曹雪芹 | Author of Dream of the Red Chamber | 《紅樓夢》作者
linzexu qing 1785–1850 | Lin Zexu | 林則徐 | Destroyed the opium at Humen | 虎門銷煙的欽差大臣
elliot britain 1801–1875 | Charles Elliot | 義律 | British superintendent at Canton | 英國駐廣州商務監督
hongxiuquan taiping 1814–1864 | Hong Xiuquan | 洪秀全 | Failed scholar who called himself Christ's brother | 自稱耶穌之弟的落第書生
shidakai taiping 1831–1863 | Shi Dakai | 石達開 | The best Taiping general | 太平軍名將翼王
lixiucheng taiping 1823–1864 | Li Xiucheng | 李秀成 | Last great Taiping commander | 太平天國後期主將忠王
zengguofan qing 1811–1872 | Zeng Guofan | 曾國藩 | Scholar who built the Hunan Army | 創建湘軍的理學名臣
zengguoquan qing 1824–1890 | Zeng Guoquan | 曾國荃 | His brother, who took Nanjing | 曾國藩之弟，攻破天京
lihongzhang qing 1823–1901 | Li Hongzhang | 李鴻章 | Built the northern fleet, signed the treaties | 建北洋水師，簽訂多項條約
zuozongtang qing 1812–1885 | Zuo Zongtang | 左宗棠 | Reconquered Xinjiang | 收復新疆
yakub yaqub 1820–1877 | Yaqub Beg | 阿古柏 | Kokandi officer who ruled Kashgar | 占據南疆的浩罕軍官
fengzicai qing 1818–1903 | Feng Zicai | 馮子材 | Old general who beat the French | 擊敗法軍的老將
dengshichang qing 1849–1894 | Deng Shichang | 鄧世昌 | Captain of the Zhiyuen | 致遠艦管帶
ito japan 1841–1909 | Ito Hirobumi | 伊藤博文 | Japanese prime minister at Shimonoseki | 馬關議和時的日本首相
cixi qing 1835–1908 | Empress Dowager Cixi | 慈禧太后 | Ruled behind the curtain for decades | 垂簾聽政數十年
guangxu qing 1871–1908 | Guangxu Emperor | 載湉（光緒帝） | Tried to reform, was locked up | 變法失敗後遭幽禁
kangyouwei qing 1858–1927 | Kang Youwei | 康有為 | Leader of the 1898 reform | 戊戌變法領袖
tansitong qing 1865–1898 | Tan Sitong | 譚嗣同 | Reformer who chose to die | 選擇赴死的變法者
sunyatsen roc 1866–1925 | Sun Yat-sen | 孫文（中山） | Revolutionary leader | 革命領袖
yuanshikai qing 1859–1916 | Yuan Shikai | 袁世凱 | Held the army and traded it for the presidency | 以兵權換得大總統
puyi qing 1906–1967 | Puyi | 溥儀（宣統帝） | Last emperor | 末代皇帝`);
SRC(`qd Qing dynasty | 清朝
dg Dorgon | 多爾袞
sm Southern Ming | 南明
kx Kangxi Emperor | 康熙帝
tf Revolt of the Three Feudatories | 三藩之亂
sl Shi Lang | 施琅
al Siege of Albazin | 雅克薩之戰
nc Treaty of Nerchinsk | 尼布楚條約
gd Galdan Boshugtu Khan | 噶爾丹
jm Battle of Jao Modo | 昭莫多之戰
tb Chinese expedition to Tibet (1720) | 1720 年清軍入藏
dz Dzungar–Qing Wars | 清準戰爭
dn Dzungar genocide | 準噶爾滅亡
ql Qianlong Emperor | 乾隆帝
rc Dream of the Red Chamber | 紅樓夢
mc Macartney Embassy | 馬戛爾尼使團
wl White Lotus Rebellion | 川楚教亂
lx Lin Zexu | 林則徐
ow First Opium War | 第一次鴉片戰爭
tp Taiping Rebellion | 太平天國之亂
hx Hong Xiuquan | 洪秀全
zg Zeng Guofan | 曾國藩
so Second Opium War | 英法聯軍之役
os Old Summer Palace | 圓明園
am Amur Annexation | 俄國併吞黑龍江以北
nr Nian Rebellion | 捻亂
dr Dungan Revolt (1862–1877) | 陝甘回變
xj Qing reconquest of Xinjiang | 左宗棠收復新疆
sf Sino-French War | 中法戰爭
sj First Sino-Japanese War | 甲午戰爭
hd Hundred Days' Reform | 戊戌變法
bx Boxer Rebellion | 義和團運動
xh 1911 Revolution | 辛亥革命
wc Wuchang Uprising | 武昌起義
pu Puyi | 溥儀
x1 Transition from Ming to Qing | 明清鼎革
x2 Koxinga | 鄭成功
x3 https://zh.wikipedia.org/wiki/%E6%9D%8E%E7%A7%80%E6%88%90 | Chinese Wikipedia: 李秀成 | 李秀成（中文維基百科）
x4 https://zh.wikipedia.org/wiki/%E4%B8%AD%E4%BF%84%E5%8B%98%E5%88%86%E8%A5%BF%E5%8C%97%E7%95%8C%E7%B4%84%E8%A8%98 | Chinese Wikipedia: 中俄勘分西北界約記 | 中俄勘分西北界約記（中文維基百科）`);
E('hair1645','conquest',[1644,1645],'jiangyin','qing ming','dorgon','qd dg sm x1',['Lose your hair or lose your head','薙髮令與江陰'],['Dorgon takes Beijing in June 1644 and Nanjing a year later. The south is quiet until every man is ordered to shave his forehead and wear a queue. Then towns rise. Jiangyin holds out for 81 days and is massacred. Shaanxi and Gansu are taken from Li Zicheng\'s beaten army, not from Ming.','多爾袞於 1644 年 6 月進北京，一年後取南京。江南原本平靜，直到下令所有男子薙髮結辮，各地才紛紛起義。江陰死守八十一天，城破後遭屠城。陝西、甘肅則是從戰敗的李自成手中取得，並非取自南明。'],
{r:[R('qing',['Dodo','多鐸'],'beijing 34.3,117.2 nanjing jiangyin'),R('qing',['Ajige','阿濟格'],'beijing xian 32.0,112.1 30.55,114.3')],set:'qing:shaanxi,gansu,jiangnan,zhejiang,jiangxi,hubei',works:[W(['Record of the South at the End of Ming','《明季南略》'],['Ji Liuqi, 1671','計六奇，1671 年'],['The order as people remembered it. When the clerk at Jiangyin was told to copy it out, he threw down his brush and refused.','民間流傳的命令。江陰的書吏被命抄寫這句話，把筆摔在地上，寧死不寫。'],'留頭不留髮，留髮不留頭。','Keep your head and lose your hair, or keep your hair and lose your head.',ws('明季南略/卷09'))],unc:['The Ming story on this site tells 1644 in full.','1644 年的完整經過，請看本站的明代故事。']});
E('south1661','conquest',[1650,1662],'kunming','qing ming zheng','wusangui','sm tf x2',['The south is conquered by proxy','三藩入西南'],['Former Ming generals do most of the fighting. Wu Sangui chases the last Ming emperor into Burma and is given Yunnan to rule. Shang Kexi holds Guangdong and Geng Jimao holds Fujian. Zheng Chenggong, beaten back from the mainland, takes Taiwan from the Dutch in 1662.','主要的仗都由明朝降將來打。吳三桂追擊永曆帝直入緬甸，受封鎮守雲南；尚可喜守廣東，耿繼茂守福建。在大陸失利的鄭成功則於 1662 年從荷蘭人手中取得臺灣。'],{r:[R('qing','wusangui','xian 30.66,104.06 26.6,106.7 kunming 21.86,95.98'),R('qing',['Shang Kexi','尚可喜'],'28.7,115.9 guangzhou')],set:'qing:sichuan,guangdong,guangxi,hunan,fujian,guizhou,yunnan zheng:taiwan'});
E('feud1673','conquest',[1673,1676],'hengzhou','wu qing','wusangui kangxi','tf kx',['The Three Feudatories rebel','三藩之亂'],['The Kangxi Emperor, nineteen years old, decides to take back the three princes\' lands. Wu Sangui cuts off his queue and marches north to the Yangtze. Half of China joins him. Sichuan joins him, and in Shaanxi the general Wang Fuchen rebels.','十九歲的康熙帝決定撤藩。吳三桂剪辮起兵，北上直抵長江，半個中國隨之響應。四川隨之歸附，陝西則有提督王輔臣叛變。'],
{grp:'feud',r:[R('wu','wusangui','kunming 26.6,106.7 28.6,110.4 30.0,112.2'),R('wu',['Wang Fuchen','王輔臣'],'35.5,107.0 xian'),R('wu',['Geng Jingzhong','耿精忠'],'26.07,119.3 28.4,119.9')],set:'wu:yunnan,guizhou,hunan,guangxi,fujian,guangdong,sichuan,shaanxi',works:[W(QS,QSA,['Kangxi overrules his ministers.','康熙力排眾議的一句話。'],'今日撤亦反，不撤亦反，不若先發。','Withdraw them today and they will rebel. Do not withdraw them and they will rebel. Better to act first.',ws('清史稿/卷269'))]});
E('feud1681','conquest',{y:1681,m:12},'kunming','qing wu','kangxi','tf',['Kunming falls','平定三藩'],['Wu Sangui declares himself emperor at Hengzhou in 1678 and dies months later. His allies surrender one by one. Qing troops enter Kunming at the end of 1681.','1678 年吳三桂在衡州稱帝，幾個月後病死。盟友一一投降，清軍於 1681 年底攻入昆明。'],{grp:'feud',r:[R('qing',['Zhang Tai','章泰'],'30.0,112.2 hengzhou 26.6,106.7 kunming'),R('qing',['Zhao Liangdong','趙良棟'],'xian 30.66,104.06 kunming')],set:'qing:yunnan,guizhou,hunan,guangxi,fujian,guangdong,sichuan,shaanxi'});
E('taiwan1683','conquest',{y:1683,m:7},'penghu','qing zheng','shilang kangxi','sl',['Shi Lang takes Taiwan','施琅取臺灣'],['Shi Lang destroys the Zheng fleet at Penghu and Taiwan surrenders. At court some want to abandon the island. It becomes a prefecture of Fujian in 1684. The Taiwan story on this site tells it in full.','施琅在澎湖殲滅鄭氏水師，臺灣投降。朝中有人主張棄守，最後於 1684 年設府，隸屬福建。完整經過請看本站的臺灣明鄭故事。'],
{r:[R('qing','shilang','23.75,117.5 penghu tainan')],set:'qing:taiwan',works:[W(QS,QSA,['The grand secretary Li Wei backs Shi Lang against giving up the island.','大學士李霨支持施琅，反對棄臺。'],'臺灣孤懸海外，屏蔽閩疆。棄其地，恐為外國所據。','Taiwan hangs alone beyond the sea and shields Fujian. If we abandon it, I fear a foreign country will seize it.',ws('清史稿/卷250'))]});
E('albazin1685','high',[1685,1689],'albazin','qing russia','kangxi','al nc',['Albazin and the Treaty of Nerchinsk','雅克薩之戰與尼布楚條約'],['Qing twice besieges a Russian fort on the Amur. The two sides then meet at Nerchinsk with Jesuits as interpreters and sign, in Latin, the first treaty between China and a European state.','清軍兩度圍攻俄國人在黑龍江畔的堡壘。雙方隨後在尼布楚談判，由耶穌會士居中翻譯，以拉丁文簽下中國與歐洲國家的第一份條約。'],{r:[R('qing',['Pengchun, then Sabsu','彭春、薩布素'],'aigun albazin'),R('qing',['Songgotu\'s embassy','索額圖使團'],'beijing 44,118 nerchinsk')]});
E('galdan1696','high',[1690,1697],'jaomodo','qing dzungar khalkha','kangxi galdan','jm gd dz',['Kangxi against Galdan','康熙親征噶爾丹'],['Galdan has conquered the Khalkha Mongols and comes within a few hundred kilometres of Beijing. Kangxi marches across the Gobi himself. In June 1696 his western army crushes Galdan at Jao Modo. The Khalkha nobles had already sworn allegiance to him at Dolon Nor in 1691.','噶爾丹征服喀爾喀，逼近到離北京只有幾百公里處。康熙親自橫越大漠，1696 年 6 月西路軍在昭莫多大破噶爾丹。喀爾喀各部貴族早在 1691 年的多倫會盟就已歸附清朝。'],
{r:[R('dzungar','galdan','yili 47.9,92 47.6,107 ulanbutong'),R('qing','kangxi','beijing 43.6,114.2 47.4,110.6'),R('qing',['Fiyanggu','費揚古'],'40.85,111.7 44,107.5 jaomodo')],set:'qing:khalkhar',unc:['Kangxi led three campaigns, in 1690, 1696 and 1697; here they are shown together. The Khalkhas had already submitted in 1691.','康熙於 1690、1696、1697 年三次出征，這裡合併呈現。喀爾喀已在 1691 年歸附。']});
E('tax1712','high',[1712,1729],'beijing','qing','kangxi yongzheng','kx qd',['A tax promise and a secret council','盛世滋生人丁，永不加賦'],['Kangxi freezes the head tax in 1712. His son Yongzheng folds it into the land tax and runs the empire through a small Grand Council. The population passes 300 million by the end of the century.','康熙在 1712 年凍結丁稅，其子雍正進一步攤丁入地，並以軍機處掌控全國。到十八世紀末，人口突破三億。'],
{works:[W(QS,QSA,['The treatise on finance looks back on it with pride.','《清史稿・食貨志》回顧時頗為自豪。'],'凡滋生人丁，永不加賦。','However many people are born, the tax shall never be raised.',ws('清史稿/卷120')),W(['Strange Tales from a Chinese Studio','《聊齋志異》'],['Pu Songling, late 17th–early 18th century','蒲松齡，十七世紀末至十八世紀初'],['A village teacher who failed the examinations all his life wrote nearly 500 tales in which fox spirits are kinder than magistrates.','一生科場失意的塾師寫下近五百篇故事，筆下的狐仙常比官員還有人情味。'],null,null,ws('聊齋志異'))]});
E('tibet1720','high',[1717,1724],'lhasa','qing dzungar tibet','kangxi yongzheng','tb dz',['Qing troops in Lhasa','清軍入藏'],['The Dzungars seize Lhasa in 1717. Kangxi sends two armies, expels them in 1720 and installs the seventh Dalai Lama. Qinghai is annexed in 1724, and a resident is posted in Lhasa from 1728.','準噶爾於 1717 年占領拉薩。康熙派兩路大軍，1720 年將其驅逐，護送七世達賴坐床。1724 年平定青海，1728 年起派駐藏大臣。'],
{r:[R('qing',['Yanxin','延信'],'36.6,101.8 33.5,96.5 lhasa'),R('qing',['Galbi and Yue Zhongqi','噶爾弼、岳鍾琪'],'30.66,104.06 30.0,99.1 lhasa')],set:'qing:qinghai,tibetr'});
E('dzungar1759','high',[1755,1759],'yili','qing dzungar khoja','qianlong amursana','dz dn ql',['The end of the Dzungars; Xinjiang','平準噶爾，定新疆'],['Qianlong uses a quarrel among Dzungar princes to take Ili in 1755. When Amursana rises, he orders the Dzungars destroyed. Smallpox, war and killing wipe out most of a people. The oasis cities of the south fall in 1759.','乾隆趁準噶爾內鬥，於 1755 年攻取伊犁。阿睦爾撒納反叛後，他下令剿滅準噶爾，天花、戰亂與屠殺使整個民族幾近滅絕。1759 年再平定南疆。'],
{r:[R('qing',['Bandi and Amursana','班第、阿睦爾撒納'],'47.7,96.8 46.7,85.5 yili'),R('qing',['Zhaohui','兆惠'],'yili 41.7,82.9 yarkand kashgar')],set:'qing:ili,balkhash,tarim',unc:['Estimates suggest up to 80 per cent of 600,000 Dzungars died. Many historians call it genocide.','一般估計六十萬準噶爾人中死亡多達八成，許多史家稱之為種族滅絕。']});
E('redchamber','high',{y:1791,approx:1},'beijing','qing','cao','rc',['Dream of the Red Chamber is printed','《紅樓夢》刊行'],['Cao Xueqin\'s family had managed the imperial silk works until Yongzheng ruined them. He dies poor in Beijing with his novel unfinished. It circulates by hand and is first printed in 1791.','曹雪芹家族曾掌管江寧織造，雍正時被抄家。他在北京貧困而終，小說沒有寫完，先以手抄流傳，1791 年才首次刊印。'],
{works:[W(['Dream of the Red Chamber','《紅樓夢》'],['Cao Xueqin, before 1763','曹雪芹，1763 年以前'],['The song that foretells how the great house will end. Many readers hear the fate of the dynasty in it.','預示賈府結局的曲子，許多讀者從中聽出整個王朝的命運。'],'好一似食盡鳥投林，落了片白茫茫大地真乾淨！','It is like birds that have eaten all and fly to the woods, and leave only a white, white earth, swept clean.',ws('紅樓夢/第005回')),W(['The Scholars','《儒林外史》'],['Wu Jingzi, c. 1750','吳敬梓，約 1750 年'],['Fan Jin goes mad with joy when he at last passes an examination, in the classic satire on the system that ran the empire.','范進中舉後喜極發瘋，是諷刺科舉制度的經典一幕。'],'噫！好了！我中了！','Ha! Good! I have passed!',ws('儒林外史/第03回'))]});
E('macartney1793','high',{y:1793,m:9},'chengde','britain qing','macartney qianlong','mc',['Lord Macartney comes to Jehol','馬戛爾尼來朝'],['Britain asks for an embassy in Beijing and more ports. Macartney will not kowtow and goes down on one knee. Qianlong takes the clocks and globes, and refuses everything.','英國要求派使駐京、增開口岸。馬戛爾尼不肯叩頭，只行單膝禮。乾隆收下鐘錶與天球儀，全數回絕要求。'],
{r:[R('britain','macartney','20,113 dinghai 37.6,122.5 tianjin beijing chengde')],works:[W(['Letter of Qianlong to George III','〈敕諭英吉利國王〉'],['Qianlong Emperor, 1793','乾隆帝，1793 年'],['The emperor tells George III that his realm has everything it needs and sets no store by foreign curiosities.','乾隆告訴英王喬治三世：天朝物產豐盈，無所不有，並不看重奇巧之物。'],null,null,'https://en.wikipedia.org/wiki/Macartney_Embassy'),W(['Macartney\'s journal','《馬戛爾尼日記》'],['George Macartney, 1794','馬戛爾尼，1794 年'],['He compares China to an old, first-rate man-of-war that has long kept its neighbours in awe by its size alone, and may drift until it is dashed to pieces on the shore.','他把中國比作一艘老舊的一等戰艦，多年來只憑龐大身軀嚇住鄰人，終將漂流到岸邊撞得粉碎。'],null,null,'https://en.wikipedia.org/wiki/Macartney_Embassy')]});
E('whitelotus1796','opium',[1796,1804],'dazhou','whitelotus qing','','wl',['The White Lotus rising','川楚白蓮教'],['Poor settlers in the mountains between Hubei, Sichuan and Shaanxi rise against tax and extortion. Qing needs eight years and a mountain of silver to win. The regular banners prove useless and local militia do the work.','湖北、四川、陝西交界山區的貧苦移民，因苛捐勒索而起事。清廷花了八年與巨額軍費才平定，八旗、綠營不堪用，靠的是地方鄉勇。'],
{r:[R('whitelotus',['Wang Cong\'er','王聰兒'],'32.0,112.1 32.9,109.5 dazhou')],works:[W(QS,QSA,['A captured leader is asked in Beijing why he rebelled, and answers with four words. The emperor asks if every official in Sichuan is bad. All but one, he says.','被俘的首領王三槐在北京受審，以四個字解釋造反原因。皇帝問四川難道沒有好官，他說只有劉青天一個。'],'官逼民反。','The officials drove the people to revolt.',ws('清史稿/卷361'))]});
E('opium1839','opium',{y:1839,m:6},'humen','qing britain','linzexu elliot','lx ow',['Lin Zexu destroys the opium','虎門銷煙'],['British traders sell Indian opium for silver, and the silver drains away. Lin Zexu locks in the foreign merchants at Canton and destroys more than 20,000 chests at Humen.','英商以印度鴉片換走白銀，中國銀源外流。林則徐封鎖廣州商館，在虎門銷毀兩萬多箱鴉片。'],
{grp:'opium',r:[R('qing','linzexu','beijing 34.3,117.2 28.7,115.9 guangzhou humen')],works:[W(['Letter to Queen Victoria','〈擬諭英吉利國王檄〉'],['Lin Zexu, 1839','林則徐，1839 年'],['Lin asks the Queen how she would feel if people from another country sold opium in England. It was printed in The Times. She probably never saw it.','林則徐問英國女王：若有別國人把鴉片賣到英國，您作何感想？此信刊於《泰晤士報》，女王可能從未讀到。'],'設使別國有人販鴉片至英國，誘人買食，當亦貴國王所深惡而痛絕之也。','Suppose people from another country carried opium to England and tempted your people to buy and smoke it. Your ruler would surely hate it deeply and stamp it out.',ws('擬諭英吉利國王檄'))]});
E('opium1842','opium',[1840,1842],'zhenjiang','britain qing','elliot','ow',['The First Opium War','鴉片戰爭與南京條約'],['A British force of under 20,000, with steamships, sails where it likes. It takes Dinghai twice, forces the Bogue and cuts the Grand Canal at Zhenjiang. At Nanjing in August 1842 Qing opens five ports, pays 21 million dollars and gives up Hong Kong.','英軍不到兩萬人，憑蒸汽艦任意航行，兩度攻占定海、突破虎門，在鎮江截斷大運河。1842 年 8 月清廷在南京簽約，開放五口、賠款二千一百萬元、割讓香港。'],
{grp:'opium',r:[R('britain',['George Elliot, 1840','懿律（1840 年）'],'hongkong 26,120.8 dinghai 37.6,122.5 dagu'),R('britain',['Hugh Gough, 1841–1842','郭富（1841–1842 年）'],'hongkong 24.45,118.08 dinghai shanghai zhenjiang nanjing')],works:[W(['Illustrated Treatise on the Maritime Kingdoms','《海國圖志》'],['Wei Yuan, 1843','魏源，1843 年'],['Written after the defeat at the request of Lin Zexu. Its aim is to learn the strong points of the barbarians in order to control them. It was read more eagerly in Japan than in China.','戰敗後受林則徐之託而作，主張學習洋人長技以制服洋人。此書在日本比在中國更受重視。'],'為師夷長技以制夷而作','It was written so that we may learn the best skills of the foreigners in order to control them.',ws('海國圖志/原敘'))]});
E('taiping1851','civil',[1851,1853],'nanjing','taiping qing','hongxiuquan shidakai','tp hx',['The Taiping march to Nanjing','太平軍北上，定都天京'],['Hong Xiuquan has failed the examinations four times and believes he is the younger brother of Jesus. His God Worshippers rise at Jintian, fight their way to the Yangtze and take Nanjing in March 1853 as their Heavenly Capital.','四度落第的洪秀全相信自己是耶穌的弟弟。拜上帝會在金田起事，一路打到長江，1853 年 3 月攻下南京，改稱天京。'],
{grp:'taiping',r:[R('taiping','hongxiuquan','jintian 24.2,110.5 25.6,111.3 changsha wuchang anqing nanjing')],set:'taiping:jiangnan',works:[W(ZG,ZGA,['Letters home from the general who will beat the Taiping turn on patience and swallowed pain.','日後平定太平天國的主帥在家書裡反覆談的，是忍耐與吞下痛楚。'],'好漢打脫牙和血吞。','When a brave man has his teeth knocked out, he swallows them with the blood.',ws('曾國藩家書'))]});
E('taiping1856','civil',[1853,1861],'anqing','taiping qing','shidakai zengguofan lixiucheng','tp zg x3',['Deadlock on the Yangtze','長江拉鋸戰'],['Zeng Guofan raises the Hunan Army from farmers led by their own teachers and neighbours. The Taiping kings murder each other in 1856. In September 1861 the Hunan Army takes Anqing and the river is open. The Taiping general Li Xiucheng takes Hangzhou at the end of 1861.','曾國藩用同鄉書生帶領農民，組成湘軍。1856 年太平諸王自相殘殺。1861 年 9 月湘軍攻克安慶，打開通往天京的水路。太平軍的李秀成則在 1861 年底攻下杭州。'],
{grp:'taiping',r:[R('taiping',['The northern expedition, 1853–1855','北伐（1853–1855 年）'],'nanjing 34.4,114.6 35.5,112.9 38.5,116.8 tianjin'),R('qing','zengguofan','changsha wuchang 29.7,116.0 anqing'),R('taiping','lixiucheng','nanjing 30.25,120.17 31.3,120.6 shanghai')],set:'taiping:zhejiang',unc:['Zhejiang was largely held from 1861. Control was patchy and changed often.','太平軍約在 1861 年後才大致控制浙江，範圍零散且變動頻繁。']});
E('arrow1860','civil',[1856,1860],'baliqiao','britain france qing','cixi','so os',['Beijing taken; the Summer Palace burned','英法聯軍，火燒圓明園'],['Britain and France want more. After Qing tortures a truce party, killing about twenty, they beat its cavalry at Baliqiao and burn the Summer Palace in October 1860. The emperor flees to Jehol.','英法要求更多特權。談判人員被清方扣押、約二十人受虐致死後，聯軍在八里橋擊潰清軍騎兵，1860 年 10 月火燒圓明園。皇帝逃往熱河。'],
{r:[R('britain',['Hope Grant and Cousin-Montauban','格蘭特、孟托班'],'hongkong 26,121 37.6,122.5 dagu tianjin baliqiao beijing')],works:[W(['Letter to Captain Butler','〈致巴特勒上尉書〉'],['Victor Hugo, 1861','雨果，1861 年'],['Hugo writes that two bandits entered the Summer Palace; one looted, the other burned. "One is called France, the other England."','雨果寫道，有兩個強盜闖進圓明園，一個搶掠、一個放火，一個叫法蘭西，另一個叫英吉利。'],null,null,'https://en.wikipedia.org/wiki/Old_Summer_Palace'),W(SF,SFA,['In the novel a rebel son claims that he had the palace burned to avenge his father, the poet Gong Zizhen. The story was a popular legend with no proof.','小說寫龔孝琪自稱燒圓明園是替父親龔自珍報仇。這是當時盛傳的流言，並無實據。'],null,null,ws('孽海花'))]});
E('amur1860','civil',[1858,1860],'aigun','russia qing','','am x4',['Russia takes the Amur coast','俄國取黑龍江以北、烏蘇里江以東'],['While Beijing is under attack, Nikolay Muravyov makes the governor at Aigun sign away the north bank of the Amur. In 1860 the coast down to Vladivostok follows. Qing loses about a million square kilometres without a battle. Land west of Ili is given up as well, under treaties of 1860 and 1864.','趁北京受攻，穆拉維約夫逼黑龍江將軍在璦琿割讓北岸。1860 年再得烏蘇里江以東到海參崴。清朝未經一戰便失去約一百萬平方公里。伊犁以西的土地也依 1860 與 1864 年的條約劃歸俄國。'],{r:[R('russia',['Muravyov','穆拉維約夫'],'nerchinsk albazin aigun 48.5,135.1 vladivostok')],set:'russia:amur,primorye,balkhash',unc:['The land west of Ili was given up by a separate treaty in 1864.','伊犁以西之地另於 1864 年割讓。']});
E('taiping1864','civil',{y:1864,m:7,d:19},'nanjing','qing taiping','zengguoquan zengguofan lihongzhang lixiucheng','tp zg',['The fall of the Heavenly Capital','天京陷落'],['Li Hongzhang and the foreign-led Ever Victorious Army clear Jiangsu from Shanghai. Zeng Guoquan blows up the wall of Nanjing on 19 July 1864, and the city is burned and looted. The war has killed 20 million people or more.','李鴻章與洋將帶領的常勝軍從上海掃平江蘇。1864 年 7 月 19 日曾國荃炸開南京城牆，全城遭焚掠。這場戰爭奪走至少二千萬條人命。'],
{grp:'taiping',r:[R('qing','zengguoquan','anqing nanjing'),R('qing','lihongzhang','shanghai 31.3,120.6 31.8,119.97'),R('qing','zuozongtang','28.7,115.9 28.97,118.87 30.25,120.17')],set:'qing:jiangnan,zhejiang',works:[W(['Confession of Li Xiucheng','《李秀成自述》'],['Li Xiucheng, 1864','李秀成，1864 年'],['Written in a cage in the days before his execution. He blames the Heavenly King for trusting only Heaven and his own kin. Zeng Guofan cut the text before he sent it to Beijing.','被俘後在囚籠中寫成，數日後遭處決。他怪天王只信天、只用親人。曾國藩刪改後才上呈朝廷。'],null,null,'https://en.wikipedia.org/wiki/Li_Xiucheng')]});
E('nian1865','civil',[1865,1868],'heze','qing','lihongzhang zengguofan','nr',['The Nian horsemen','剿平捻軍'],['Mounted bands on the northern plain kill the best Mongol general of Qing, Sengge Rinchen, in 1865. Li Hongzhang pins them against rivers and canals and ends the war in 1868.','華北平原的捻軍騎兵於 1865 年擊殺清朝名將僧格林沁。李鴻章利用河道圍堵，1868 年平定。'],{r:[R('qing',['Sengge Rinchen','僧格林沁'],'33.0,113.0 34.8,114.3 heze'),R('qing','lihongzhang','34.3,117.2 36.4,118.5 37.4,116.3')]});
E('hui1873','civil',[1862,1873],'suzhoug','qing hui yaqub','zuozongtang yakub','dr',['The Hui revolt and the loss of Xinjiang','陝甘回變，新疆失陷'],['Fighting between Han and Hui spreads across the north-west and empties whole districts. Yaqub Beg from Kokand takes over southern Xinjiang, and Russia occupies Ili. Zuo Zongtang moves slowly west and takes Suzhou in 1873.','漢回衝突蔓延西北，許多州縣十室九空。浩罕軍官阿古柏占據南疆，俄國趁機占伊犁。左宗棠步步西進，1873 年攻下肅州。'],{r:[R('qing','zuozongtang','wuchang xian jinji 36.06,103.8 suzhoug'),R('yaqub','yakub','40.5,70.9 kashgar 41.7,82.9 urumqi')],set:'yaqub:tarim russia:ili',unc:['Russia held only the Ili valley, not all of northern Xinjiang.','俄國實際只占伊犁河谷，並非整個北疆。']});
E('xinjiang1877','civil',[1876,1881],'kashgar','qing yaqub russia','zuozongtang yakub lihongzhang','xj',['Zuo Zongtang wins back Xinjiang','左宗棠收復新疆'],['Li Hongzhang wants the money for a navy. Zuo Zongtang argues that Xinjiang shields Mongolia and Mongolia shields Beijing. He goes, and takes it back in under two years. Russia returns most of Ili in 1881.','李鴻章主張把錢拿去建海軍，左宗棠則力陳保新疆才能保蒙古、保蒙古才能衛京師。他出兵不到兩年就收復全疆，1881 年俄國歸還伊犁大部。'],{r:[R('qing',['Liu Jintang','劉錦棠'],'suzhoug 42.8,93.5 urumqi 42.9,89.2 41.7,82.9 kashgar')],set:'qing:tarim,ili',works:[W(['Poem to Zuo Zongtang','〈恭誦左公西行甘棠〉'],['Yang Changjun, 1879','楊昌濬，1879 年'],['A colleague praises the willows that Zuo\'s soldiers planted along the road for a thousand miles, which drew the spring wind through the Jade Gate.','同僚作詩稱讚湘軍沿途栽種的「左公柳」綿延三千里，把春風引過了玉門關。'],null,null,'https://en.wikipedia.org/wiki/Zuo_Zongtang')]});
E('french1885','end',[1884,1885],'zhennanguan','france qing viet','fengzicai lihongzhang','sf',['The war with France','中法戰爭'],['France destroys the southern fleet at Mawei in half an hour and lands in northern Taiwan. On land old Feng Zicai wins at Zhennan Pass. The French cabinet falls, and Qing makes peace and gives up Vietnam all the same.','法軍在馬尾半小時內殲滅福建水師，並登陸北臺灣。陸上則由老將馮子材在鎮南關獲勝，法國內閣倒台，清廷卻仍議和，放棄越南宗主權。'],{r:[R('france',['Courbet','孤拔'],'22,115.5 fuzhou 25.15,121.75'),R('france',['De Négrier','尼格里'],'21.03,105.85 zhennanguan'),R('qing','fengzicai','22.8,108.3 zhennanguan 21.85,106.76')],set:'france:tonkin'});
E('yalu1894','end',{y:1894,m:9,d:17},'yalu','japan qing joseon','dengshichang lihongzhang','sj',['Pyongyang and the Yalu','平壤與黃海海戰'],['China and Japan both send troops into Korea. In three days of September Qing loses Pyongyang and five warships. Deng Shichang steers the crippled Zhiyuen at the Japanese cruiser Yoshino and goes down with her.','中日同時出兵朝鮮。9 月短短三天內，清軍丟了平壤，北洋艦隊損失五艘軍艦。鄧世昌駕著重創的致遠艦衝向日艦吉野，與艦同沉。'],
{grp:'jiawu',r:[R('japan',['Yamagata Aritomo','山縣有朋'],'37.47,126.6 pyongyang 40.1,124.4'),R('japan',['Ito Sukeyuki','伊東祐亨'],'37.6,125.0 yalu'),R('qing',['Ding Ruchang','丁汝昌'],'lushun 39.6,123.7 yalu')],works:[W(QS,QSA,['His last cry in the official biography.','正史列傳裡他最後的呼喊。'],'今日有死而已！','Today there is nothing left but to die!',ws('清史稿/卷460'))]});
E('shimonoseki1895','end',{y:1895,m:4,d:17},'shimonoseki','japan qing','lihongzhang ito','sj',['Weihaiwei and the Treaty of Shimonoseki','威海衛覆沒與馬關條約'],['Lüshun falls and is massacred. The rest of the fleet dies at Weihaiwei. Li Hongzhang, shot in the face by a fanatic during the talks, signs away Taiwan, Penghu and 200 million taels.','旅順失守並遭屠殺，殘存艦隊在威海衛覆沒。李鴻章在談判期間遭刺客槍擊面部，最後簽字割讓臺灣、澎湖，賠款二億兩。'],
{grp:'jiawu',r:[R('japan',['Oyama Iwao','大山巖'],'39.3,122.6 lushun 37.35,122.6 weihaiwei'),R('qing','lihongzhang','tianjin 37.8,122.8 shimonoseki'),R('japan',['Landing in Taiwan','接收臺灣'],'26.2,127.7 25.0,121.95 tainan')],set:'japan:taiwan',works:[W(SF,SFA,['The novel gives a whole chapter to the talks, with Li as the "Resolute Earl", and later follows Liu Yongfu\'s lost defence of Taiwan.','小說以整回寫議和，李鴻章化名「威毅伯」，後來又寫劉永福守臺失敗的經過。'],null,null,ws('孽海花'))]});
E('reform1898','end',{y:1898,m:6,y2:1898},'beijing','qing','guangxu kangyouwei tansitong cixi yuanshikai','hd',['A hundred days of reform','戊戌變法'],['The Guangxu Emperor pours out decrees on schools, posts, railways and the army for 103 days. In September Cixi locks him up. Kang Youwei escapes, and six reformers are beheaded.','光緒帝在一百零三天內連下詔書，改革學校、郵政、鐵路與軍隊。9 月慈禧將他幽禁，康有為逃亡，六君子被斬。'],
{works:[W(['Poem on the Prison Wall','〈獄中題壁〉'],['Tan Sitong, 1898','譚嗣同，1898 年'],['Tan refuses to flee, saying that no country ever changed without blood. The poem says he will laugh at the sword held across the sky.','譚嗣同拒絕逃走，說各國變法無不從流血而成。詩中寫他面對刀鋒，仰天而笑。通行文字是否經梁啟超改動，仍有爭論。'],'我自橫刀向天笑，去留肝膽兩崑崙。','I laugh at the sky as the sword is drawn. Whether we go or stay, our hearts are as high as Kunlun.',ws('獄中題壁_(譚嗣同)'))]});
E('boxer1900','end',{y:1900,m:8,d:14},'beijing','allies boxers qing','cixi','bx',['Boxers and the Eight Nations','義和團與八國聯軍'],['Drought-stricken villagers in Shandong turn on Christians, sure that spells will stop bullets. Cixi backs them and declares war. Twenty thousand troops of eight nations end the 55-day siege of the legations, and loot Beijing. The fine is 450 million taels.','旱災中的山東鄉民相信符咒能擋子彈，攻擊教會。慈禧支持他們並對外宣戰。八國聯軍約兩萬人解除使館五十五天之圍，隨即劫掠北京。賠款四億五千萬兩。'],
{r:[R('boxers',['Boxers','義和團'],'36.4,116.2 38.4,116.0 beijing'),R('allies',['Alfred Gaselee and others','蓋斯利等'],'dagu tianjin baliqiao beijing'),R('qing','cixi','beijing 40.1,113.3 37.87,112.55 xian')],works:[W(GC,GCA,['An official in the novel, asked by a foreign consul about the Boxers, tries to explain them away.','小說裡的官員向外國領事解釋，拳匪是怎麼回事。'],'這拳匪乃是扶清滅洋的。','These Boxers, you see, support the Qing and destroy the foreigners.',ws('官場現形記/第053回'))]});
E('russojap1905','end',[1904,1905],'shenyang','japan russia qing','','qd bx',['Two foreign armies fight in Manchuria','日俄戰爭在東北開打'],['Russia has occupied Manchuria since the Boxers. Japan drives it back to beyond Mukden. Qing declares itself neutral in a war on its own soil. The examinations are abolished in 1905 and a constitution is promised.','俄國趁庚子之亂占據東北，日本把它逐退到奉天以北。清廷在自己的土地上宣布中立。1905 年廢科舉，次年宣布預備立憲。'],{r:[R('japan',['Oyama Iwao','大山巖'],'40.1,124.4 41.27,123.17 shenyang'),R('japan',['Nogi Maresuke','乃木希典'],'39.0,121.7 lushun shenyang')],works:[W(['The Travels of Lao Can','《老殘遊記》'],['Liu E, 1903–1907','劉鶚，1903–1907 年'],['It opens with a dream of a great ship sinking in a storm while its crew robs the passengers. The hero offers a compass and is thrown off as a traitor.','開篇夢見一艘大船在風浪中將沉，水手還在搶劫乘客。老殘送上羅盤，反被當成漢奸趕下船。'],'這是賣船的漢奸！快殺，快殺！','They are traitors who are selling the ship! Kill them, quick!',ws('老殘遊記/第01回'))]});
E('wuchang1911','end',{y:1911,m:10,d:10},'wuchang','roc qing','sunyatsen yuanshikai','wc xh',['The Wuchang Uprising','武昌起義'],['A bomb goes off by accident, and soldiers of the New Army revolt before they can be arrested. Within two months most provinces of the south leave Qing. Yuan Shikai retakes Hankou and Hanyang, then stops and bargains.','炸彈意外爆炸，新軍士兵搶在被捕前起事。兩個月內，南方多數省份宣布獨立。袁世凱奪回漢口、漢陽後按兵不動，待價而沽。'],
{grp:'rev',r:[R('qing',['Feng Guozhang','馮國璋'],'beijing 34.8,113.6 31.2,114.0 wuchang'),R('roc',['Xu Shaozhen','徐紹楨'],'zhenjiang nanjing')],set:'roc:hubei,hunan,jiangxi,jiangnan,zhejiang,fujian,guangdong,guangxi,guizhou,yunnan,sichuan,shaanxi,shanxi bogd:khalkhar'});
E('abdication1912','end',{y:1912,m:2,d:12},'beijing','qing roc','puyi yuanshikai sunyatsen','xh pu',['The last emperor abdicates','宣統退位'],['Sun Yat-sen becomes provisional president at Nanjing on 1 January 1912 and offers the post to Yuan Shikai if he ends the dynasty. The six-year-old Puyi abdicates on 12 February. Two thousand years of emperors are over.','1912 年 1 月 1 日孫文在南京就任臨時大總統，並承諾只要袁世凱能讓清帝退位，就把職位讓給他。2 月 12 日，六歲的溥儀退位，兩千年帝制告終。'],
{grp:'rev',r:[R('roc',['Sun Yat-sen','孫文'],'shanghai nanjing')],set:'roc:zhili,shandong,henan,gansu,inner,manchuria,shengjing,ili,tarim,qinghai',works:[W(QS,QSA,['From the edict of abdication, issued in the name of the Empress Dowager Longyu.','以隆裕太后名義頒布的退位詔書。'],'予亦何忍因一姓之尊榮，拂兆民之好惡？','How could I bear, for the glory of one family, to go against the wishes of millions?',ws('清史稿/卷25')),W(['From Emperor to Citizen','《我的前半生》'],['Puyi, 1964','溥儀，1964 年'],['Puyi remembers a fat old man on his knees, weeping before the Empress Dowager. Only later did he learn that it was Yuan Shikai asking for the throne.','溥儀記得有個胖老頭跪在太后面前流淚，後來才知道那是袁世凱在逼宮。'],null,null,'https://en.wikipedia.org/wiki/From_Emperor_to_Citizen')]});
A.events.forEach(e=>{if(e.date.y2===e.date.y)delete e.date.y2;});
const idx=['conquest','high','opium','civil','end'];A.events.sort((a,b)=>idx.indexOf(a.ph)-idx.indexOf(b.ph)||a.date.y-b.date.y);
A.intro=[['Qing ruled as several things at once: Chinese emperor, Mongol khan, patron of Tibetan Buddhism. The map shows how that made a very large empire, and which parts were lost.','清朝皇帝同時是漢人的天子、蒙古人的大汗、藏傳佛教的護法。這張地圖呈現它如何因此成為龐大帝國，又失去了哪些部分。'],['Where a famous work describes the event, a separate box shows what it says. The Draft History of Qing was written by former Qing officials and is on their side.','若有名著描寫過同一件事，另外列出它怎麼說。《清史稿》由清朝遺臣編寫，立場偏向清廷。']];
A.caveats=[['Borders are approximate, and tributary states such as Joseon are shown under their own rulers.','疆界為大概範圍，朝鮮等朝貢國以其本國君主標示。'],['Taiwan is shown in one colour, but Qing and the Zheng family held only the western plains.','臺灣以單一顏色表示，但清朝與鄭氏實際多半只控制西部平原。'],['Death tolls for the civil wars of the nineteenth century are estimates and vary by tens of millions.','十九世紀內戰的死亡人數都是估計，差距可達數千萬。'],['Quotations are in the original Chinese and were checked against full texts. The English versions are this atlas\'s own. Where the original could not be checked, only a summary is given.','引文為中文原文，已與全文逐字核對；英譯為本圖自譯。無法核對原文者只列大意。']];
A.power={title:['How a strong empire became a weak one','強國如何變弱'],body:[['Until 1759 Qing faced the steppe, and beat it for good. No Chinese dynasty had done that. Its army and its thinking stayed turned that way.','1759 年以前，清朝面對的是草原，而且徹底戰勝了它，這是歷代漢人王朝沒做到的事。它的軍隊與思維也就一直停在那個方向。'],['The next enemies came by sea with steam. At the same time the population had doubled, the tax had been frozen and officials lived on bribes. After 1850 armies belonged to governors such as Zeng Guofan and Li Hongzhang, and in 1911 the last of them, Yuan Shikai, sold the throne.','下一批敵人乘著蒸汽船從海上來。同時人口倍增、稅收凍結，官員靠賄賂過活。1850 年以後，軍隊握在曾國藩、李鴻章等督撫手中，到 1911 年，繼承這股力量的袁世凱把皇位拿去交換。']]};
