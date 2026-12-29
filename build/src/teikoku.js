A.meta={id:'teikoku',title:['Empire of Japan Atlas','大日本帝國地圖'],short:['Empire of Japan','帝國日本'],sub:['From the annexation of Ryukyu to defeat and the return of Okinawa (1879–1972): constitution, colonies, war in China and the Pacific','從琉球處分到戰敗、占領與沖繩回歸（1879–1972）：憲法、殖民地、侵華與太平洋戰爭'],accent:'#8a2f45'};
A.map={geo:'pacific',bbox:[-12.5,56.5,86,205],gridStep:10,focusSpan:[10,16],views:{all:{n:['Asia and the Pacific','亞洲與太平洋'],bbox:[-12.5,56.5,86,205]},japan:{n:['Japan and Korea','日本與朝鮮'],bbox:[29,47,120,148]},china:{n:['China','中國'],bbox:[17,51,98,136]},sea:{n:['South-East Asia','東南亞'],bbox:[-11,27,91,142]},pac:{n:['Pacific islands','太平洋諸島'],bbox:[-12,32,128,204]}},
labels:[{ll:[39.8,134.5],n:['Sea of Japan','日本海'],k:'sea'},{ll:[36,123.5],n:['Yellow Sea','黃海'],k:'sea'},{ll:[14,114.5],n:['South China Sea','南海'],k:'sea'},{ll:[30,165],n:['Pacific Ocean','太平洋'],k:'sea'}]};
A.traditions={hist:{n:['History','史實'],short:['History','史實'],c:'#2f6f8f',d:['Based mainly on English Wikipedia. Where Japan, its neighbours and historians still disagree, the yellow box gives each side.','以英文維基百科為主。日本、鄰國與史家至今看法不同之處，黃色框會並列各方說法。']}};
A.phases=[{id:'rise',c:'#6b7a8a',n:['A constitution and two wars','立憲與兩場戰爭'],span:['1879–1905','1879–1905']},{id:'taisho',c:'#c98a2b',n:['Colonies and Taishō democracy','殖民地與大正民主'],span:['1905–1930','1905–1930']},{id:'china',c:'#8a5a2f',n:['The army takes the wheel','軍部主導，侵略中國'],span:['1931–1941','1931–1941']},{id:'pacific',c:'#b0342f',n:['The Pacific War','太平洋戰爭'],span:['1941–1945','1941–1945']},{id:'after',c:'#2f6f8f',n:['Defeat, occupation and return','戰敗、占領與回歸'],span:['1945–1972','1945–1972']}];
A.groups={sino:['The First Sino-Japanese War','甲午戰爭'],russo:['The Russo-Japanese War','日俄戰爭'],south:['The southern advance','南進作戰'],home:['The war reaches Japan','戰火燒到本土']};
F(`japan #b0342f 日 | Empire of Japan | 大日本帝國 | Japan | 日本
ryukyu #5f9a8a | Kingdom of Ryukyu | 琉球王國
qing #c9a22b 清 | Qing Empire | 大清 | Qing | 清朝
china #2f5fa8 中 | Republic of China | 中華民國 | China | 中國
jp #c07a8a 日 | Japan (post-war) | 日本（戰後） | Japan | 日本
prc #d0605a 共 | People's Republic of China | 中華人民共和國 | PRC | 中共
koreas #a58ac0 | North and South Korea (divided) | 南北韓（分治） | Koreas | 南北韓
korea #7a5a9f 韓 | Joseon, then the Korean Empire | 朝鮮、大韓帝國 | Korea | 朝鮮
russia #4a7a5a 俄 | Russia, then the Soviet Union | 俄國、蘇聯 | Russia | 俄國／蘇聯
manchukuo #d0a03a 滿 | Manchukuo (under Japan) | 滿洲國（日本扶植） | Manchukuo | 滿洲國
britain #7f6f9f 英 | British Empire and Australia | 英國與澳洲 | Britain | 英國
usa #3f6f9f 美 | United States | 美國
dutch #c9763f 荷 | Netherlands East Indies | 荷屬東印度 | Netherlands | 荷蘭
france #8f9fd0 法 | French Indochina | 法屬印度支那 | France | 法國
spain #b58a5a | Spain | 西班牙
germany #6f6f6f 德 | Germany | 德國
siam #9aa05a 泰 | Siam (Thailand) | 暹羅（泰國） | Thailand | 泰國
portugal #6a9a8a | Portuguese Timor | 葡屬帝汶
hawaii #8fb0c0 | Kingdom and Republic of Hawaii | 夏威夷王國、共和國 | Hawaii | 夏威夷
mongolia #b8a86a | Mongolia | 蒙古
seediq #5f9a5a | Seediq | 賽德克族
people #6a8a4a | Civilians | 民眾`);
REG(`honshu japan 3.4 35.4,137.2 34.9,135.6 35.4,139.4 34.2,132.6 33.0,130.8 38.4,140.6 40.6,140.8 33.6,133.4 | Honshu, Shikoku and Kyushu | 本州、四國、九州
hokkaido japan 2.0 43.2,142.4 42.0,140.4 | Hokkaido | 北海道
kuril japan 2.2 44.3,146.6 46.2,150.6 50.4,155.9 | Kuril Islands | 千島群島
karafuto russia 1.8 47.0,142.6 48.8,142.8 | Southern Sakhalin (Karafuto) | 樺太（庫頁島南部）
sakhn russia 2.4 51.4,143.0 53.4,142.8 | Northern Sakhalin | 庫頁島北部
okinawa ryukyu 1.2 26.5,127.9 24.4,124.2 28.3,129.4 | Ryukyu Islands | 琉球群島
taiwan qing 1.6 23.8,120.9 25.0,121.5 23.0,120.4 | Taiwan | 臺灣
koreaa korea 2.6 37.6,127.4 39.4,126.2 41.0,128.2 35.8,128.4 35.2,127.0 | Korea | 朝鮮
liaodong qing 0.8 39.1,121.8 39.4,122.2 | Port Arthur and Dalian | 旅順、大連
manch qing 4.0 46.6,127.0 47.4,123.8 48.8,127.0 46.6,131.0 44.4,126.0 43.4,128.6 41.8,123.8 42.6,121.4 48.6,120.0 | Manchuria | 滿洲
jehol qing 1.8 41.4,118.4 43.0,118.6 | Rehe | 熱河
northc qing 3.2 39.7,116.3 38.0,114.8 37.9,112.0 41.0,111.6 40.6,114.6 35.8,114.6 | North China | 華北
qingdaor qing 0.6 36.2,120.3 | Qingdao | 青島
shandong qing 2.0 36.6,117.0 37.3,120.9 35.4,116.8 | Shandong | 山東
lowery qing 2.8 32.2,119.2 33.8,119.4 31.4,120.8 32.4,117.0 30.2,120.2 | Lower Yangtze | 長江下游
wuhanr qing 2.2 30.8,114.0 29.0,115.8 31.8,114.0 | Wuhan | 武漢一帶
hunang qing 3.0 27.8,111.8 26.0,110.6 24.0,109.0 34.0,112.6 | Hunan, Guangxi and Henan | 湖南、廣西、河南
fuzhou qing 2.4 26.2,118.4 25.0,117.6 27.6,119.6 27.0,115.6 | Fujian and Jiangxi | 福建、江西
canton qing 2.2 23.4,113.4 22.2,111.0 23.6,116.0 | Guangdong | 廣東
hk britain 0.5 22.38,114.12 | Hong Kong | 香港
hainan qing 1.4 19.2,109.8 | Hainan | 海南島
westc qing 5.0 30.4,104.8 29.6,106.5 34.2,108.4 36.4,104.0 26.8,107.0 25.0,102.0 38.4,101.4 31.0,100.0 36.0,98.0 | Western China | 中國西部
mongol qing 5.0 47.0,104.6 47.2,102.8 47.8,109.6 46.4,97.6 44.6,104.0 47.0,114.6 49.6,99.6 | Outer Mongolia | 外蒙古
siberia russia 4.6 52.4,107.0 52.0,113.6 52.6,118.6 53.4,102.6 54.0,128.4 53.0,95.0 | Siberia | 西伯利亞
amur russia 3.6 49.6,134.4 45.0,135.0 52.0,136.0 50.8,128.6 | Russian Far East | 俄國遠東
kamch russia 4.0 54.0,159.4 56.0,160.6 | Kamchatka | 堪察加
tonkin france 2.6 21.4,105.4 19.4,104.8 17.9,106.0 | Northern Indochina | 印度支那北部
cochin france 3.0 15.6,108.0 12.6,108.4 10.6,106.4 12.6,105.0 16.0,105.8 | Southern Indochina | 印度支那南部
siamr siam 3.4 15.0,100.6 18.4,99.4 16.4,103.0 8.6,99.2 | Siam (Thailand) | 暹羅（泰國）
burma britain 3.4 21.6,96.0 24.6,96.8 19.0,96.4 16.8,97.4 14.0,98.4 | Burma | 緬甸
assam britain 2.6 25.0,93.6 26.4,92.0 24.0,91.6 27.2,95.0 | Assam and Bengal | 阿薩姆、孟加拉
malaya britain 2.4 4.4,102.0 2.4,103.2 6.0,101.0 | Malaya and Singapore | 馬來亞、新加坡
sumatra dutch 4.0 0.6,101.0 -3.0,103.6 4.0,97.0 | Sumatra | 蘇門答臘
java dutch 3.0 -6.8,107.6 -7.4,110.4 -7.9,112.8 -8.5,116.4 -8.6,121.0 | Java and the Lesser Sundas | 爪哇與小巽他群島
nborneo britain 2.4 2.4,112.6 5.4,117.0 4.0,114.6 | British Borneo | 英屬婆羅洲
borneo dutch 3.4 -1.0,113.6 1.0,116.4 -0.4,110.6 | Dutch Borneo | 荷屬婆羅洲
celebes dutch 3.4 -2.0,121.0 0.8,123.4 -4.6,120.0 -3.2,129.0 1.0,127.8 | Celebes and the Moluccas | 西里伯斯、摩鹿加
timor portugal 0.8 -8.8,126.0 | Portuguese Timor | 葡屬帝汶
wng dutch 3.4 -3.6,137.0 -1.4,132.8 -6.0,139.0 | Western New Guinea | 新幾內亞西部
nng germany 3.0 -4.6,143.6 -5.4,150.4 -3.4,152.0 -6.0,155.2 | New Guinea and Rabaul | 新幾內亞東北部、拉包爾
papua britain 2.8 -8.0,143.6 -9.4,148.2 | Papua | 巴布亞
solomon britain 2.4 -9.6,160.2 -8.0,157.6 -9.0,161.0 | Solomon Islands | 所羅門群島
luzon spain 2.8 16.4,121.0 14.4,121.0 13.4,123.2 | Luzon | 呂宋
visaya spain 2.4 11.0,124.8 10.8,122.6 12.2,125.0 9.6,118.6 | Visayas and Palawan | 維薩亞斯、巴拉望
mindanao spain 2.4 7.6,125.0 8.2,123.4 | Mindanao | 民答那峨
guam spain 0.9 13.45,144.78 | Guam | 關島
marianas spain 1.6 15.2,145.75 14.15,145.2 | Northern Mariana Islands | 北馬里亞納群島
caroline spain 2.4 7.45,151.8 6.9,158.2 7.5,134.55 9.5,138.1 | Caroline Islands and Palau | 加羅林群島、帛琉
marshall germany 2.4 7.1,171.3 9.0,167.5 | Marshall Islands | 馬紹爾群島
hawaiir hawaii 3.0 19.6,204.5 20.8,203.7 21.45,202.0 22.0,200.5 | Hawaii | 夏威夷`);
SITE(`tokyo 35.68,139.76 city | Tokyo | 東京
shuri 26.22,127.72 city | Shuri, Okinawa | 首里（沖繩）
seoul 37.57,126.98 city | Seoul (Hanseong, Keijō) | 漢城（京城）
pyong 39.02,125.75 battle | Pyongyang | 平壤
yalu 39.2,123.1 battle | Mouth of the Yalu | 鴨綠江口外海（大東溝）
portar 38.81,121.24 battle | Port Arthur | 旅順
weihai 37.5,122.12 battle | Weihaiwei | 威海衛
shimo 33.95,130.94 city | Shimonoseki | 下關（馬關）
keelung 25.13,121.74 city | Keelung | 基隆
tainan 23.0,120.2 city | Tainan | 臺南
wushe 24.02,121.13 battle | Wushe (Musha) | 霧社
beijing 39.9,116.4 city | Beijing (Peking) | 北京
mukden 41.8,123.43 battle | Mukden (Shenyang) | 奉天（瀋陽）
tsushima 34.5,130.2 battle | Tsushima Strait | 對馬海峽
hiroshima 34.39,132.46 city | Hiroshima | 廣島
nagasaki 32.75,129.88 city | Nagasaki | 長崎
qingdao 36.07,120.38 battle | Qingdao | 青島
toyama 36.75,137.3 city | Uozu, Toyama | 富山縣魚津
vladi 43.12,131.9 city | Vladivostok | 海參崴
nanjing 32.06,118.8 city | Nanjing | 南京
shanghai 31.23,121.47 city | Shanghai | 上海
lugou 39.85,116.21 battle | Marco Polo Bridge | 盧溝橋
wuhan 30.58,114.3 city | Wuhan | 武漢
nomon 47.73,118.6 battle | Khalkhin Gol (Nomonhan) | 諾門罕（哈拉哈河）
harbin 45.6,126.6 city | Pingfang, Harbin | 哈爾濱平房
hanoi 21.03,105.85 city | Hanoi | 河內
saigon 10.78,106.7 city | Saigon | 西貢
pearl 21.35,202.04 battle | Pearl Harbor | 珍珠港
hitokappu 45.0,147.7 city | Hitokappu Bay | 單冠灣
kota 6.13,102.25 battle | Kota Bharu | 哥打峇魯
singapore 1.32,103.82 battle | Singapore | 新加坡
hkc 22.28,114.17 battle | Hong Kong | 香港
manila 14.6,120.98 battle | Manila | 馬尼拉
bataan 14.55,120.45 battle | Bataan | 巴丹
batavia -6.18,106.83 city | Batavia (Jakarta) | 巴達維亞（雅加達）
palembang -2.98,104.76 battle | Palembang | 巨港
rangoon 16.8,96.15 city | Rangoon | 仰光
midway 28.2,182.63 battle | Midway | 中途島
rabaul -4.2,152.18 city | Rabaul | 拉包爾
moresby -9.4,147.3 city | Port Moresby | 摩士比港
coral -11.2,155.0 battle ~ | Coral Sea | 珊瑚海 | the fighting was a little further south | 實際海戰在更南方
guadal -9.45,160.03 battle | Guadalcanal | 瓜達康納爾
attu 52.9,172.9 battle | Attu | 阿圖島
kanbur 14.04,99.5 city | Kanchanaburi | 北碧（桂河大橋）
imphal 24.81,93.94 battle | Imphal | 英帕爾
kohima 25.67,94.1 battle | Kohima | 科希馬
saipan 15.19,145.75 battle | Saipan | 塞班島
truk 7.45,151.8 city | Truk | 特魯克
tarawa 1.4,173.0 battle | Tarawa | 塔拉瓦
leyte 11.0,125.0 battle | Leyte | 雷伊泰
iwo 24.78,141.32 battle | Iwo Jima | 硫磺島
okina 26.35,127.8 battle | Okinawa | 沖繩
potsd 53.0,95.5 city ~ | Towards Potsdam | 往波茨坦 | Potsdam is far to the west, outside this map | 波茨坦在地圖範圍外的西方
changchun 43.88,125.32 city | Hsinking (Changchun) | 新京（長春）`);
WHO(`meiji japan 1852–1912 | Emperor Meiji | 明治天皇 | Emperor | 天皇
ito japan 1841–1909 | Itō Hirobumi | 伊藤博文 | Drafter of the constitution, first resident-general in Korea | 憲法起草者，首任韓國統監
shotai ryukyu 1843–1901 | Shō Tai | 尚泰 | Last king of Ryukyu | 琉球末代國王
lihz qing 1823–1901 | Li Hongzhang | 李鴻章 | Qing statesman | 清朝大臣
gojong korea 1852–1919 | Gojong | 高宗 | King, then emperor of Korea | 朝鮮國王、大韓皇帝
min korea 1851–1895 | Queen Min (Empress Myeongseong) | 閔妃（明成皇后） | Queen of Korea | 朝鮮王后
togo japan 1848–1934 | Tōgō Heihachirō | 東鄉平八郎 | Admiral at Tsushima | 對馬海戰司令
nogi japan 1849–1912 | Nogi Maresuke | 乃木希典 | General at Port Arthur | 旅順攻城主將
oyama japan 1842–1916 | Ōyama Iwao | 大山巖 | Commander in Manchuria | 滿洲軍總司令
ahn korea 1879–1910 | An Jung-geun | 安重根 | Shot Itō Hirobumi | 刺殺伊藤博文者
kotoku people 1871–1911 | Kōtoku Shūsui | 幸德秋水 | Anarchist writer | 無政府主義者
hara japan 1856–1921 | Hara Takashi | 原敬 | First commoner prime minister | 首位平民首相
mona seediq 1880–1930 | Mona Rudao | 莫那魯道 | Seediq chief | 賽德克族頭目
hirohito japan 1901–1989 | Emperor Shōwa (Hirohito) | 昭和天皇（裕仁） | Emperor from 1926 | 1926 年即位的天皇
inukai japan 1855–1932 | Inukai Tsuyoshi | 犬養毅 | Prime minister, murdered in 1932 | 1932 年遇刺的首相
ishiwara japan 1889–1949 | Ishiwara Kanji | 石原莞爾 | Planner of the Mukden Incident | 九一八事變策畫者
matsuoka japan 1880–1946 | Matsuoka Yōsuke | 松岡洋右 | Foreign minister | 外務大臣
konoe japan 1891–1945 | Konoe Fumimaro | 近衛文麿 | Prime minister | 首相
chiang china 1887–1975 | Chiang Kai-shek | 蔣中正（介石） | Leader of China | 中國領導人
zhukov russia 1896–1974 | Georgy Zhukov | 朱可夫 | Soviet general | 蘇聯將領
ishii japan 1892–1959 | Ishii Shirō | 石井四郎 | Head of Unit 731 | 七三一部隊長
tojo japan 1884–1948 | Tōjō Hideki | 東條英機 | Prime minister, 1941–44 | 1941 到 1944 年首相
yamamoto japan 1884–1943 | Yamamoto Isoroku | 山本五十六 | Commander of the Combined Fleet | 聯合艦隊司令長官
yamashita japan 1885–1946 | Yamashita Tomoyuki | 山下奉文 | Conqueror of Singapore | 攻占新加坡的主將
roosevelt usa 1882–1945 | Franklin D. Roosevelt | 羅斯福 | US president | 美國總統
macarthur usa 1880–1964 | Douglas MacArthur | 麥克阿瑟 | Allied commander, later ruler of occupied Japan | 盟軍統帥，後為占領日本的最高司令官
nimitz usa 1885–1966 | Chester Nimitz | 尼米茲 | US Pacific Fleet | 美國太平洋艦隊司令
kuriba japan 1891–1945 | Kuribayashi Tadamichi | 栗林忠道 | Defender of Iwo Jima | 硫磺島守將
truman usa 1884–1972 | Harry S. Truman | 杜魯門 | US president from April 1945 | 1945 年 4 月起的美國總統
yoshida japan 1878–1967 | Yoshida Shigeru | 吉田茂 | Post-war prime minister | 戰後首相
sato jp 1901–1975 | Satō Eisaku | 佐藤榮作 | Prime minister who negotiated the return of Okinawa | 談成沖繩回歸的首相`);
SRC(`ry Ryukyu Domain | 琉球藩
rd Ryukyu Disposition | 琉球處分
mc Meiji Constitution | 大日本帝國憲法
sj First Sino-Japanese War | 甲午戰爭
py Battle of Pyongyang (1894) | 平壤之戰
yl Battle of the Yalu River (1894) | 黃海海戰
pm Port Arthur massacre (China) | 旅順大屠殺
sm Treaty of Shimonoseki | 馬關條約
ti Triple Intervention | 三國干涉還遼
tw Japanese invasion of Taiwan (1895) | 乙未戰爭
mn Assassination of Empress Myeongseong | 乙未事變
sa Spanish–American War | 美西戰爭
bx Boxer Rebellion | 義和團事件
aj Anglo-Japanese Alliance | 英日同盟
rj Russo-Japanese War | 日俄戰爭
pa Siege of Port Arthur | 旅順圍攻戰
mk Battle of Mukden | 奉天會戰
ts Battle of Tsushima | 對馬海戰
po Treaty of Portsmouth | 樸資茅斯和約
hb Hibiya incendiary incident | 日比谷縱火事件
k05 Japan–Korea Treaty of 1905 | 乙巳條約
k10 Japan–Korea Treaty of 1910 | 日韓合併條約
ht High Treason Incident | 大逆事件
w1 Japan during World War I | 第一次世界大戰中的日本
rr Rice riots of 1918 | 米騷動
sib Japanese intervention in Siberia | 西伯利亞出兵
m1 March First Movement | 三一運動
wn Washington Naval Treaty | 華盛頓海軍條約
kq 1923 Great Kantō earthquake | 關東大地震
km Kantō Massacre | 關東大屠殺
pp Peace Preservation Law | 治安維持法
ge General Election Law | 普通選舉法
mu Musha Incident | 霧社事件
mi Mukden incident | 九一八事變
m15 May 15 incident | 五一五事件
ly Lytton Report | 李頓報告書
f26 February 26 incident | 二二六事件
c37 Second Sino-Japanese War | 中日戰爭
nj Nanjing Massacre | 南京大屠殺
nm State General Mobilization Law | 國家總動員法
kg Battles of Khalkhin Gol | 諾門罕戰役
u7 Unit 731 | 七三一部隊
tp Tripartite Pact | 三國同盟
ic Japanese invasion of French Indochina | 日軍進駐法屬印度支那
hn Hull note | 赫爾備忘錄
ph Attack on Pearl Harbor | 珍珠港事件
ml Malayan campaign | 馬來亞戰役
sg Fall of Singapore | 新加坡淪陷
sc Sook Ching | 肅清大屠殺
bd Bataan Death March | 巴丹死亡行軍
de Dutch East Indies campaign | 荷屬東印度戰役
dl Doolittle Raid | 杜立德空襲
cs Battle of the Coral Sea | 珊瑚海海戰
mw Battle of Midway | 中途島海戰
gc Guadalcanal campaign | 瓜達康納爾島戰役
at Battle of Attu | 阿圖島戰役
br Burma Railway | 泰緬鐵路
gea Greater East Asia Conference | 大東亞會議
cw Comfort women | 慰安婦
ko Kono Statement | 河野談話
fl Korea under Japanese rule | 日本統治時期的朝鮮
im Battle of Imphal | 英帕爾戰役
sp Battle of Saipan | 塞班島戰役
ps Battle of the Philippine Sea | 菲律賓海海戰
lg Battle of Leyte Gulf | 雷伊泰灣海戰
kk Kamikaze | 神風特攻隊
ma Battle of Manila (1945) | 馬尼拉戰役
ij Battle of Iwo Jima | 硫磺島戰役
bt Bombing of Tokyo (10 March 1945) | 東京大空襲
ok Battle of Okinawa | 沖繩戰役
pd Potsdam Declaration | 波茨坦宣言
hr Atomic bombings of Hiroshima and Nagasaki | 廣島與長崎原子彈轟炸
sv Soviet–Japanese War | 蘇日戰爭
sr Surrender of Japan | 日本投降
oc Occupation of Japan | 日本占領時期
tt International Military Tribunal for the Far East | 遠東國際軍事法庭
cj Constitution of Japan | 日本國憲法
sf Treaty of San Francisco | 舊金山和約
ora 1971 Okinawa Reversion Agreement | 沖繩返還協定
koza Koza riot | 胡差暴動
ama Amami Islands | 奄美群島
kw Korean War | 韓戰
npr National Police Reserve | 警察預備隊
ys Yasukuni Shrine | 靖國神社`);
E('ryukyu1879','rise',{y:1879,m:4,d:4},'shuri','japan ryukyu qing','shotai lihz','rd ry',['Ryukyu becomes Okinawa Prefecture','琉球處分'],['For centuries the small kingdom paid tribute to China and was controlled by Satsuma. Tokyo now sends police and soldiers to Shuri Castle. King Shō Tai is taken to Tokyo and the kingdom ends.','這個小王國數百年來既向中國朝貢，又受薩摩藩控制。東京派出警察與軍隊進入首里城，把國王尚泰帶往東京，王國就此結束。'],{r:[R('japan',['Matsuda Michiyuki','松田道之'],'31.6,130.6 28.4,129.6 shuri')],set:'japan:okinawa',unc:['The Qing court protested and never formally agreed. Former US president Grant tried to mediate, and a plan to split the islands was dropped.','清廷抗議，始終沒有正式同意。美國前總統格蘭特出面調停，分割琉球的方案最後不了了之。']});
E('constitution1889','rise',{y:1889,m:2,d:11},'tokyo','japan','meiji ito','mc',['The emperor grants a constitution','頒布帝國憲法'],['Itō Hirobumi models it on Prussia. There will be a parliament, elected by about one per cent of the people. The army and navy answer to the emperor and not to the cabinet, and that gap will prove fatal.','伊藤博文以普魯士為範本起草。日本有了國會，但只有約百分之一的人能投票。陸海軍直屬天皇，不受內閣指揮，這個漏洞日後釀成大禍。']);
E('sino1894','rise',{y:1894,m:9,d:15},'pyong','japan qing korea','lihz meiji gojong','sj py yl',['War with China over Korea','甲午戰爭爆發'],['A peasant rising brings both armies into Korea. Japan seizes the palace in Seoul, storms Pyongyang and two days later defeats Li Hongzhang\'s fleet off the Yalu.','朝鮮東學農民起事，中日兩國都派兵進入。日軍占領漢城王宮，攻下平壤，兩天後又在鴨綠江口外擊敗李鴻章的北洋艦隊。'],{grp:'sino',r:[R('japan',['Yamagata Aritomo','山縣有朋'],'hiroshima 35.1,129.1 seoul pyong'),R('japan',['Itō Sukeyuki','伊東祐亨'],'37.4,124.8 yalu')]});
E('portarthur1894','rise',{y:1894,m:11,d:21},'portar','japan qing','oyama','pm sj',['Port Arthur falls, and a massacre follows','攻陷旅順'],['Ōyama\'s army takes the fortress in one day. For several days afterwards soldiers kill people in the town. Western reporters describe it and shock the world. In February the last Chinese ships surrender at Weihaiwei.','大山巖的部隊一天就攻下要塞，之後數日在城內屠殺居民，經西方記者報導震驚世界。隔年 2 月，北洋艦隊殘部在威海衛投降。'],{grp:'sino',r:[R('japan','oyama','37.4,124.0 39.6,122.9 portar'),R('japan','oyama','portar 37.35,122.5 weihai')],unc:['Modern estimates of the dead range from 2,600 to 20,000; one reporter at the time wrote 60,000. Japan\'s government said at the time that most were soldiers out of uniform.','死亡人數估計從二千六百到二萬人不等，當時有記者寫到六萬人。日本政府當時辯稱多數是脫下軍服的士兵。']});
E('shimonoseki1895','rise',{y:1895,m:4,d:17},'shimo','japan qing','ito lihz','sm ti',['Taiwan is ceded; three powers step in','馬關條約與三國干涉'],['China recognises Korean independence, pays a vast indemnity and gives up Taiwan, the Pescadores and the Liaodong peninsula. Six days later Russia, Germany and France force Japan to hand Liaodong back. The Japanese public swears revenge.','清朝承認朝鮮獨立，付出鉅額賠款，割讓臺灣、澎湖與遼東半島。六天後俄、德、法三國逼日本歸還遼東，日本民間誓言「臥薪嘗膽」。'],{grp:'sino'});
E('taiwan1895','rise',{y:1895,m:5,d:29},'keelung','japan people qing','','tw',['The conquest of Taiwan','乙未戰爭'],['Officials in Taiwan declare a republic rather than be handed over, and it lasts five months. Local militia fight on from Hsinchu to Tainan. About 14,000 people on the Taiwanese side die; most Japanese losses come from malaria and cholera.','臺灣官紳不願被割讓，成立臺灣民主國，只維持五個月。各地義軍從新竹一路抵抗到臺南，臺灣方面約一萬四千人死亡；日軍則多死於瘧疾與霍亂。'],{r:[R('japan',['Prince Kitashirakawa','北白川宮能久親王'],'26.2,127.6 keelung 24.8,120.97 24.08,120.54 tainan')],set:'japan:taiwan'});
E('min1895','rise',{y:1895,m:10,d:8},'seoul','japan korea','min gojong','mn',['The murder of Queen Min','乙未事變'],['The Korean queen has turned to Russia. Japanese agents and swordsmen, organised by the envoy Miura Gorō, break into the palace and kill her. The king flees to the Russian legation. A court in Hiroshima acquits the accused.','朝鮮王后轉向俄國。日本公使三浦梧樓策動浪人與軍警闖入王宮將她殺害。國王避入俄國公使館。廣島法庭以證據不足釋放所有被告。']);
E('scramble1898','rise',1898,'portar','russia germany usa spain qing hawaii','','sa ti',['The powers help themselves','列強瓜分'],['Russia leases the very Port Arthur that Japan had to give back, and Germany takes Qingdao. The United States beats Spain, takes the Philippines and Guam, and annexes Hawaii. Germany then buys the rest of Spain\'s Pacific islands.','俄國租借了日本被迫歸還的旅順，德國取得青島。美國打敗西班牙，拿下菲律賓與關島，又併吞夏威夷；德國隨後買下西班牙其餘的太平洋島嶼。'],{r:[R('usa',['George Dewey','杜威'],'22.0,114.3 manila')],set:'russia:liaodong germany:qingdaor,marianas,caroline usa:luzon,visaya,mindanao,guam,hawaiir'});
E('boxer1900','rise',{y:1900,m:8,d:14},'beijing','japan russia qing britain usa','','bx',['Eight armies march on Beijing','八國聯軍'],['Japan sends more soldiers than any other power to relieve the legations besieged by the Boxers. Russia uses the crisis to occupy all of Manchuria, and does not leave.','日本派出各國中最多的兵力，解救遭義和團包圍的使館。俄國則趁機占領整個滿洲，賴著不走。'],{r:[R('japan',['Yamaguchi Motoomi','山口素臣'],'38.9,118.2 39.13,117.2 beijing')],set:'russia:manch'});
E('alliance1902','rise',{y:1902,m:1,d:30},'tokyo','japan britain','ito','aj',['An alliance with Britain','英日同盟'],['Britain, worried about Russia, gives up its isolation for the first Asian state to be treated as an equal ally. If a second power joins Russia in a war, Britain will fight too.','擔心俄國的英國放棄孤立政策，首次與亞洲國家平等結盟。若有第二國加入俄國作戰，英國就會參戰。']);
E('russo1904','rise',{y:1904,m:2,d:8},'portar','japan russia korea','nogi togo oyama','rj pa',['War with Russia: the siege of Port Arthur','日俄戰爭與旅順攻城'],['Tōgō attacks the Russian fleet at night, before war is declared. Nogi throws his infantry at concrete forts and machine guns for five months. About 60,000 Japanese are killed, wounded or sick, Nogi\'s two sons among the dead.','東鄉平八郎在宣戰前夜襲俄國艦隊。乃木希典讓步兵向水泥堡壘與機槍衝鋒五個月，日軍傷亡約六萬人，乃木兩個兒子也戰死。'],{grp:'russo',r:[R('japan','togo','33.2,129.6 35.5,124.5 portar'),R('japan',['Kuroki Tamemoto','黑木為楨'],'37.5,126.6 pyong 40.2,124.5 41.27,123.17')],works:[W(['Clouds Above the Hill','《坂上之雲》'],['Shiba Ryōtarō, 1968–72','司馬遼太郎，1968–72 年'],['The great popular novel of this war praises a young nation climbing towards a cloud, and paints Nogi as an incompetent general. Many historians think that he is too hard on him.','描寫這場戰爭最受歡迎的小說，歌頌一個年輕國家望著坡上的雲往上爬，並把乃木寫成無能的將領；許多史家認為批評過重。'],null,null,'https://en.wikipedia.org/wiki/Saka_no_Ue_no_Kumo')]});
E('mukden1905','rise',{y:1905,m:2,d:20},'mukden','japan russia','oyama nogi','mk',['The battle of Mukden','奉天會戰'],['More than half a million men fight for three weeks, one of the largest battles before the First World War. The Russians retreat. Japan has no more reserves of men or money to follow them.','五十多萬人激戰三週，是第一次世界大戰前規模最大的會戰之一。俄軍撤退，但日本兵力與財力已經耗盡，無法追擊。'],{grp:'russo',r:[R('japan','nogi','portar 40.6,122.3 41.9,122.9 mukden'),R('japan','oyama','41.27,123.17 mukden')]});
E('tsushima1905','rise',{y:1905,m:5,d:27},'tsushima','japan russia','togo','ts',['Tsushima','對馬海戰'],['The Baltic Fleet has sailed half-way round the world. In two days Tōgō sinks or captures nearly all of it and loses three torpedo boats. For the first time in centuries an Asian power has crushed a European one.','波羅的海艦隊繞了半個地球而來。東鄉平八郎兩天內幾乎將它全數擊沉或俘虜，自己只損失三艘魚雷艇。數百年來，亞洲國家首次徹底擊敗歐洲列強。'],{grp:'russo',r:[R('russia',['Rozhestvensky','羅傑斯特文斯基'],'12.0,110.0 21.0,121.0 28.0,125.5 tsushima'),R('japan','togo','35.18,128.6 tsushima')]});
E('portsmouth1905','rise',{y:1905,m:9,d:5},'tokyo','japan russia usa people','ito','po hb',['A peace that starts a riot','樸資茅斯和約'],['Theodore Roosevelt brokers peace. Japan gets Port Arthur, the South Manchurian railway and southern Sakhalin, but no money. A crowd in Hibiya Park, told only of victories, burns police boxes across Tokyo.','老羅斯福總統調停。日本取得旅順、南滿鐵路與庫頁島南部，卻沒有賠款。只聽過捷報的群眾在日比谷公園集會後，燒掉東京各處的派出所。'],{grp:'russo',set:'japan:liaodong,karafuto qing:manch'});
E('korea1905','taisho',{y:1905,m:11,d:17},'seoul','japan korea','ito gojong ahn','k05',['Korea loses its foreign policy','乙巳條約'],['With troops round the palace, Itō Hirobumi makes Korean ministers sign a treaty that turns the country into a protectorate. Emperor Gojong sends envoys to The Hague in 1907 and is forced to abdicate. In 1909 An Jung-geun shoots Itō in Harbin.','日軍包圍王宮，伊藤博文逼迫韓國大臣簽約，使韓國淪為保護國。高宗 1907 年派密使到海牙申訴，結果被迫退位。1909 年安重根在哈爾濱刺殺伊藤。'],{unc:['Korea says that the treaty was void because the emperor never approved it and it was signed under threat. In 1965 the two countries agreed on the words "already null and void", and they read them differently.','韓國主張高宗沒有批准，又是在威脅下簽署，條約自始無效。1965 年兩國同意寫成「已經無效」，但雙方解讀不同。']});
E('korea1910','taisho',{y:1910,m:8,d:22},'seoul','japan korea','gojong','k10',['Japan annexes Korea','日韓合併'],['Thirty-five years of colonial rule begin. A general governs, newspapers are closed, and a land survey moves many farms into Japanese hands. Railways, schools and factories are built as well, first of all for the empire\'s needs.','三十五年殖民統治開始。總督由軍人擔任，報紙遭關閉，土地調查使許多田地落入日本人手中。鐵路、學校與工廠也陸續興建，首先是為了帝國的需要。'],{set:'japan:koreaa',unc:['Koreans mostly regard the annexation as illegal. The Japanese government has held that it was valid at the time. Scholars also argue over how much colonial rule modernised Korea and who gained.','韓國多認為合併違法；日本政府的立場是當時有效。殖民統治是否帶來近代化、好處歸誰，學界也有爭論。']});
E('treason1911','taisho',{y:1911,m:1,d:24},'tokyo','japan people','kotoku meiji','ht',['The High Treason case','大逆事件'],['Four anarchists had talked about a bomb for the emperor. The police use it to arrest hundreds of leftists, and Kōtoku Shūsui and eleven others are hanged after a closed trial. Most were innocent.','幾名無政府主義者曾計畫用炸彈刺殺天皇。警方藉此逮捕數百名左派，經祕密審判後，幸德秋水等十二人被處死，多數其實與案情無關。']);
E('taisho1912','taisho',{y:1912,m:7,d:30},'tokyo','japan china qing mongolia','meiji nogi','rj w1',['The Meiji era ends','明治時代結束'],['Emperor Meiji dies. On the day of his funeral General Nogi and his wife kill themselves to follow him. Next door the Qing dynasty has fallen in February: China is a republic, and Outer Mongolia has broken away.','明治天皇去世，大葬當天乃木希典夫婦殉死。隔鄰的清朝已在 2 月滅亡，中國成為共和國，外蒙古宣布獨立。'],{set:'china:manch,jehol,northc,shandong,lowery,wuhanr,hunang,fuzhou,canton,hainan,westc mongolia:mongol',works:[W(['Kokoro','《心》'],['Natsume Sōseki, 1914','夏目漱石，1914 年'],['Its hero feels that the spirit of Meiji began and ended with the emperor. News of Nogi\'s death leads him to his own.','主角覺得明治精神隨天皇開始，也隨天皇結束；乃木殉死的消息讓他走向自己的終點。'],null,null,'https://en.wikipedia.org/wiki/Kokoro')]});
E('qingdao1914','taisho',{y:1914,m:11,d:7},'qingdao','japan germany china britain','','w1',['Japan joins the First World War','攻占青島與南洋'],['As Britain\'s ally Japan takes Qingdao and Germany\'s islands north of the equator, while Australia takes German New Guinea. In 1915 it presents China with the Twenty-One Demands. War orders make Japanese industry boom.','日本以英國盟友身分攻占青島與赤道以北的德屬島嶼，澳洲則占領德屬新幾內亞。1915 年日本向中國提出二十一條。戰時訂單讓日本工業大發利市。'],{r:[R('japan',['Kamio Mitsuomi','神尾光臣'],'33.2,129.6 37.65,120.3 qingdao'),R('japan',['Yamaya Tanin','山屋他人'],'35.3,139.7 saipan truk 7.1,171.3')],set:'japan:qingdaor,marianas,caroline,marshall britain:nng'});
E('siberia1918','taisho',{y:1918,m:8},'vladi','japan russia','hara','sib',['Troops to Siberia','出兵西伯利亞'],['After the Russian Revolution the Allies land at Vladivostok. Japan sends some 70,000 men, far more than its allies expected, and stays until 1922, two years after the others have gone home.','俄國革命後，協約國在海參崴登陸。日本派出約七萬人，遠超過盟國預期，其他國家撤走後又多待兩年，直到 1922 年才撤離。'],{r:[R('japan',['Ōtani Kikuzō','大谷喜久藏'],'36.1,136.0 vladi 48.5,135.1 50.3,127.5')],set:'japan:amur'});
E('rice1918','taisho',{y:1918,m:7,d:22},'toyama','people japan','hara','rr',['The rice riots','米騷動'],['Fishermen\'s wives in Toyama try to stop rice being shipped away while its price doubles. Riots spread across Japan and up to two million people join in. The cabinet falls, and Hara Takashi becomes the first commoner to be prime minister.','米價飆漲一倍，富山漁村的婦女阻止稻米裝船外運。騷動擴散全國，參與者估計多達二百萬。內閣倒臺，原敬成為首位平民首相。']);
E('march1919','taisho',{y:1919,m:3,d:1},'seoul','people korea japan','gojong','m1',['Korea cries for independence','三一運動'],['At the time of Gojong\'s funeral a declaration of independence is read out in Seoul. More than a million people march in the following weeks. Police and soldiers shoot, burn a church with villagers inside it and jail tens of thousands. Rule becomes somewhat milder afterwards.','高宗國葬之際，獨立宣言在漢城宣讀，接下來幾週上百萬人遊行。軍警開槍，甚至把村民關進教堂縱火，逮捕數萬人。此後統治手法稍有放寬。'],{unc:['Korean sources count some 7,500 dead; the Japanese authorities reported 553.','韓國方面記載約七千五百人死亡，日本當局則稱五百五十三人。'],works:[W(['The Korean Declaration of Independence','〈己未獨立宣言書〉'],['Choe Nam-seon and others, 1919','崔南善等，1919 年'],['Quoted from the Chinese version printed in 1920.','引自 1920 年刊出的漢文版。'],'吾等茲宣言我朝鮮之爲獨立國朝鮮人之爲自由民','We hereby declare that Korea is an independent state and that Koreans are a free people.',ws('己未獨立宣言書'))]});
E('washington1922','taisho',{y:1922,m:2,d:6},'tokyo','japan usa britain china russia','hara','wn sib',['Washington: limits and concessions','華盛頓會議'],['Japan accepts three capital ships for every five of America and Britain, gives Shandong back to China and leaves Siberia in October. The British alliance lapses. Navy men begin to talk of betrayal.','日本接受主力艦對美英為三比五，把山東權益交還中國，10 月撤出西伯利亞。英日同盟終止，海軍內部開始有人高喊遭到出賣。'],{set:'china:qingdaor russia:amur'});
E('quake1923','taisho',{y:1923,m:9,d:1},'tokyo','japan people','','kq km',['Earthquake, fire and murder','關東大地震'],['Just before noon Tokyo and Yokohama collapse and burn; about 105,000 people die. Rumours that Koreans are poisoning wells spread. Vigilantes, police and soldiers murder thousands of Koreans, and Chinese and leftists as well.','接近中午，東京與橫濱倒塌起火，約十萬五千人死亡。「朝鮮人在井裡下毒」的謠言四起，自警團與軍警殺害數千名朝鮮人，也殺害中國人與左派人士。'],{unc:['Researchers usually put the number of Koreans killed at about 6,000; official figures at the time were a few hundred. Recent Japanese governments have said that they can find no records from which to confirm the facts.','研究者多估計約六千名朝鮮人遇害，當時官方只承認數百人。近年日本政府表示，政府內查無足以確認事實的紀錄。']});
E('vote1925','taisho',{y:1925,m:5,d:5},'tokyo','japan people','','ge pp',['The vote, and the thought police','普選與治安維持法'],['All men over 25 may now vote. Ten days earlier another law has come into force that makes it a crime to want to change the national order or abolish private property. Under it more than 70,000 people are arrested by 1945.','二十五歲以上男子從此都有投票權。約略同時，《治安維持法》也上路，主張改變國體或廢除私有財產就是犯罪，到 1945 年有七萬多人因此被捕。']);
E('musha1930','taisho',{y:1930,m:10,d:27},'wushe','seediq japan','mona','mu',['The Musha rising in Taiwan','霧社事件'],['Worn down by forced labour and insults, Seediq warriors under Mona Rudao kill 134 Japanese at a school sports day. The army answers with artillery, aircraft and gas. Of the 1,200 or so people of the six villages over half die, many by their own hands.','長期受勞役與羞辱的賽德克族人，在莫那魯道率領下於學校運動會襲擊，殺死一百三十四名日本人。軍方出動大砲、飛機與毒氣。六社約一千二百人過半喪生，許多人自盡。'],{r:[R('japan',['Taiwan Army','臺灣軍'],'tainan 23.9,120.7 wushe')],unc:['Whether the gas used was tear gas or a blister agent such as lewisite is still disputed.','當時使用的是催淚性毒氣，還是路易氏劑之類的糜爛性毒氣，仍有爭議。']});
E('manchuria1931','china',{y:1931,m:9,d:18},'mukden','japan china','ishiwara hirohito','mi',['Officers start a war on their own','九一八事變'],['Officers of the Kwantung Army blow up a piece of their own railway and seize Mukden. The cabinet in Tokyo wants to stop them and cannot; the newspapers cheer. Within five months all Manchuria is taken, and in March 1932 it becomes Manchukuo.','關東軍軍官炸毀一段自己經營的鐵路，藉機占領奉天。東京內閣想制止卻制止不了，報紙一片叫好。五個月內全滿洲淪陷，1932 年 3 月成立滿洲國。'],{r:[R('japan','ishiwara','portar mukden changchun harbin')],set:'manchukuo:manch'});
E('may1932','china',{y:1932,m:5,d:15},'tokyo','japan','inukai','m15',['The prime minister is shot at home','五一五事件'],['Young naval officers murder Inukai Tsuyoshi, who tried to rein in the army. Over 100,000 letters ask the court for mercy, and the killers get light sentences. No party leader is prime minister again until after the war.','海軍青年軍官闖入官邸，殺害試圖約束陸軍的犬養毅。法庭收到十多萬封求情信，凶手只獲輕判。此後直到戰後，再也沒有政黨領袖出任首相。']);
E('league1933','china',{y:1933,m:3,d:27},'tokyo','japan china manchukuo','matsuoka','ly',['Japan walks out of the League','退出國際聯盟'],['A commission under Lord Lytton finds that Manchukuo is no genuine independence movement. The Assembly adopts its report by 42 votes to 1, and Matsuoka leads the delegation out. The army meanwhile takes Rehe.','李頓調查團認定滿洲國並非真正的獨立運動。國聯大會以四十二票對一票通過報告，松岡洋右率團離場。陸軍同時攻下熱河。'],{r:[R('japan',['Mutō Nobuyoshi','武藤信義'],'mukden 41.57,120.45 40.97,117.93')],set:'manchukuo:jehol'});
E('feb1936','china',{y:1936,m:2,d:26},'tokyo','japan','hirohito','f26',['Rebellion in the snow','二二六事件'],['Some 1,400 soldiers led by young officers seize the centre of Tokyo and murder two former prime ministers and a general. The emperor himself insists that they are rebels. The coup fails, but the army leadership gains even more power.','約一千四百名士兵在青年軍官率領下占領東京市中心，殺害兩名前首相與一名陸軍大將。天皇堅持把他們視為叛軍。政變失敗，軍部高層的權力卻更大。']);
E('china1937','china',{y:1937,m:7,d:7},'lugou','japan china','konoe chiang','c37',['Total war in China','全面侵華'],['A night skirmish near Beijing grows into full-scale war. Generals promise to finish China in three months. Shanghai alone takes three. By winter Japan holds the north, the coast of Shandong and the lower Yangtze.','北平城外的夜間衝突擴大成全面戰爭。陸軍誇口三個月解決中國，光是上海就打了三個月。到年底，日本已占領華北、山東大半與長江下游。'],{r:[R('japan',['North China Army','華北方面軍'],'beijing 38.04,114.5 37.87,112.55'),R('japan',['Matsui Iwane','松井石根'],'nagasaki shanghai nanjing')],set:'japan:northc,shandong,qingdaor,lowery'});
E('nanjing1937','china',{y:1937,m:12,d:13},'nanjing','japan china people','','nj',['Nanjing','南京大屠殺'],['After taking the Chinese capital Japanese troops murder prisoners and civilians and rape women for about six weeks. At home there are lantern parades for the victory. Most Japanese learn of the killings only at the trials after the war.','占領中國首都後，日軍約六週之內屠殺戰俘與平民、強姦婦女。日本國內則提燈遊行慶祝。多數日本人到戰後審判才知道屠殺一事。'],{unc:['China says 300,000 or more died; the Tokyo tribunal found over 200,000. Japanese historians give between about 40,000 and 200,000. The Japanese government says that killing of non-combatants and looting cannot be denied. Outright denial is rejected by mainstream historians, in Japan too.','中國稱三十萬人以上遇難，東京審判認定二十萬以上，日本史家的估計約在四萬到二十萬之間。日本政府表示無法否認殺害非戰鬥人員與掠奪。完全否認的說法，日本主流史學也不接受。']});
E('mobilise1938','china',{y:1938,m:4,d:1},'wuhan','japan china','konoe chiang','nm c37',['The whole nation is mobilised','國家總動員與武漢'],['A new law lets the government direct labour, prices, factories and the press without asking parliament. Wuhan and Guangzhou fall in October and Hainan in February 1939. China still does not surrender, and a million men are stuck there.','新法讓政府不經國會就能支配勞力、物價、工廠與報紙。武漢與廣州在 10 月失守，海南島則在 1939 年 2 月失守。中國仍不投降，上百萬日軍深陷其中。'],{r:[R('japan',['Hata Shunroku','畑俊六'],'nanjing 29.7,116.0 wuhan'),R('japan',['Furushō Mikio','古莊幹郎'],'tainan 22.6,114.6 23.13,113.26')],set:'japan:wuhanr,canton'});
E('nomonhan1939','china',{y:1939,m:8,d:20},'nomon','japan russia mongolia','zhukov','kg',['Zhukov teaches the army a lesson','諾門罕戰役'],['A quarrel over a river border in Mongolia turns into tank battles. In August Zhukov encircles and destroys the Japanese 23rd Division. The army hides the defeat, and plans to strike north lose ground to plans to go south.','蒙古邊界河流的爭執演變成坦克大戰。8 月朱可夫包圍並殲滅日軍第二十三師團。陸軍隱瞞敗績，「北進」論逐漸讓位給「南進」。'],{r:[R('russia','zhukov','47.9,116.0 nomon'),R('japan',['Komatsubara Michitarō','小松原道太郎'],'49.2,119.75 nomon')],set:'japan:hainan'});
E('unit731','china',{y:1940},'harbin','japan people','ishii','u7',['Unit 731','七三一部隊'],['In a guarded compound near Harbin, army doctors under Ishii Shirō infect living prisoners with plague and anthrax and kill them. At least 3,000 die there. Plague-infected fleas are dropped on Chinese towns such as Ningbo, where many more die.','在哈爾濱郊外戒備森嚴的設施裡，石井四郎手下的軍醫以鼠疫、炭疽等病菌感染活人俘虜並將其殺害，至少三千人死於其中。日軍還把帶鼠疫的跳蚤投到寧波等中國城鎮，造成更多死亡。'],{unc:['After the war the United States gave the doctors immunity in return for their data. A Tokyo court recognised the germ warfare in 2002 but refused compensation. Japan\'s government has acknowledged that the unit existed but says little about the experiments.','戰後美國以免於起訴換取實驗資料。東京法院 2002 年認定細菌戰屬實，但駁回賠償。日本政府承認該部隊存在，對人體實驗則很少表態。']});
E('axis1940','china',{y:1940,m:9,d:27},'hanoi','japan france germany usa','matsuoka konoe','tp ic',['The pact with Hitler','三國同盟與進駐越南'],['France has fallen, so Japan moves into northern Indochina to cut China\'s supplies. Five days later it signs an alliance with Germany and Italy, aimed at the United States. Washington stops selling scrap iron.','法國戰敗，日本趁機進駐印度支那北部，切斷中國補給。五天後與德、義結盟，矛頭指向美國。華府停止出售廢鐵。'],{r:[R('japan',['Nakamura Aketo','中村明人'],'22.8,108.3 21.85,106.76 hanoi')],set:'japan:tonkin'});
E('oil1941','china',{y:1941,m:7,d:28},'saigon','japan france usa','konoe tojo hirohito roosevelt','ic hn',['No oil','石油禁運'],['Japan occupies southern Indochina, and Washington freezes its money and cuts off its oil. The navy has fuel for about two years. Tōjō becomes prime minister in October. The American note of 26 November demands withdrawal from China and Indochina.','日本進駐印度支那南部，華府隨即凍結資產、切斷石油，海軍存油只夠約兩年。10 月東條英機組閣。11 月 26 日的美國照會要求日本撤出中國與印度支那。'],{r:[R('japan',['Iida Shōjirō','飯田祥二郎'],'18.3,109.5 saigon')],set:'japan:cochin',unc:['Japanese leaders called the Hull note an ultimatum. Most historians note that the attack fleet had already sailed, and see embargo, war in China and the army\'s refusal to withdraw as the deeper causes.','日本領導人視《赫爾備忘錄》為最後通牒。多數史家指出偷襲艦隊當時已經出發，禁運、中國戰場與陸軍拒絕撤兵才是更深層的原因。']});
E('pearl1941','pacific',{y:1941,m:12,d:7},'pearl','japan usa','yamamoto roosevelt','ph',['Pearl Harbor','偷襲珍珠港'],['Six carriers cross the North Pacific in silence. In two hours 353 aircraft sink or damage eight battleships and kill 2,403 Americans. The note breaking off talks arrives late, the American carriers are at sea, and a divided country unites for war.','六艘航空母艦靜默橫越北太平洋。兩小時內三百五十三架飛機擊沉或重創八艘戰艦，二千四百零三名美國人喪生。斷交通知遲到，美國航空母艦又都不在港內，原本分歧的美國從此一致參戰。'],{r:[R('japan',['Nagumo Chūichi','南雲忠一'],'hitokappu 43.0,170.0 34.0,199.0 pearl')],unc:['The claim that Roosevelt knew of the attack beforehand and let it happen is rejected by nearly all historians. American codebreakers knew that war was near, but not where it would come.','有人聲稱羅斯福事先知情卻放任偷襲，幾乎所有史家都不接受。美方破譯密碼後知道戰爭將近，但不知道攻擊地點。']});
E('south1941','pacific',{y:1941,m:12,d:8},'kota','japan britain usa siam','yamashita tojo','ml',['Strikes from Hong Kong to Wake','全面南進'],['An hour before Pearl Harbor Yamashita\'s men are already landing in Malaya. Bombers destroy MacArthur\'s aircraft on the ground and sink two British battleships. Guam falls on 10 December and Hong Kong on Christmas Day. Thailand sides with Japan.','珍珠港遭襲前約一小時，山下奉文的部隊已在馬來亞登陸。日機把麥克阿瑟的飛機炸毀在地面，又擊沉兩艘英國主力艦。關島 12 月 10 日失守，香港在聖誕節投降，泰國倒向日本。'],{grp:'south',r:[R('japan','yamashita','18.3,109.5 8.5,104.0 kota'),R('japan',['Sakai Takashi','酒井隆'],'23.13,113.26 hkc'),R('japan',['Homma Masaharu','本間雅晴'],'tainan 16.6,120.3 manila')],set:'japan:hk,guam'});
E('singapore1942','pacific',{y:1942,m:2,d:15},'singapore','japan britain people','yamashita','sg sc',['Singapore surrenders','新加坡淪陷'],['British Borneo has already fallen. Yamashita comes down the peninsula, partly on bicycles, and bluffs a garrison more than twice his number. Churchill calls it the worst disaster in British history. In the following weeks the army screens Chinese men and shoots thousands on the beaches.','英屬婆羅洲已先失守。山下奉文沿馬來半島南下，部分部隊騎腳踏車，虛張聲勢逼降人數多出一倍以上的守軍。邱吉爾稱為英國史上最慘的災難。接下來幾週，日軍篩檢華人男子，在海灘上槍殺數千人以上。'],{grp:'south',r:[R('japan','yamashita','kota 3.14,101.7 singapore')],set:'japan:malaya,nborneo',unc:['For the Sook Ching massacre, Japanese figures range from about 6,000 to 25,000. Singapore\'s Chinese community and many later studies speak of 40,000 to 50,000, and some of more.','「肅清」遇害人數，日方數字從約六千到二萬五千人；新加坡華人社團與不少後來的研究估計四、五萬人，也有更高的說法。']});
E('indies1942','pacific',{y:1942,m:3,d:9},'batavia','japan dutch britain','tojo','de',['The oil of the Indies','攻占荷屬東印度'],['Paratroopers seize the refineries at Palembang, and an Allied fleet is destroyed in the Java Sea. The Dutch surrender after three months. Many Indonesians at first greet the Japanese as liberators; hunger and forced labour soon change that.','傘兵奪下巨港煉油廠，盟軍艦隊在爪哇海覆滅，荷軍三個月就投降。許多印尼人起初把日軍當作解放者歡迎，不久就因饑餓與強徵勞工而改觀。日軍也從拉包爾占領新幾內亞北岸。'],{grp:'south',r:[R('japan',['Imamura Hitoshi','今村均'],'saigon palembang batavia'),R('japan',['Horii Tomitarō','堀井富太郎'],'13.4,144.8 truk rabaul')],set:'japan:sumatra,java,borneo,celebes,timor,wng,nng'});
E('bataan1942','pacific',{y:1942,m:4,d:9},'bataan','japan usa people','macarthur','bd',['The Bataan Death March','巴丹死亡行軍'],['Some 75,000 starving American and Filipino soldiers surrender. They are marched about a hundred kilometres in the heat, and thousands are killed or die on the way. MacArthur, sent to Australia, promises to return. Burma has fallen as well.','約七萬五千名挨餓的美菲聯軍投降，在酷熱中被押著步行約一百公里，數千人遭殺害或倒斃途中。奉命撤往澳洲的麥克阿瑟誓言「我會回來」。緬甸也在此時落入日軍手中。'],{grp:'south',r:[R('japan',['Homma Masaharu','本間雅晴'],'manila bataan'),R('japan',['Iida Shōjirō','飯田祥二郎'],'15.0,100.5 16.5,97.6 rangoon 22.0,96.1')],set:'japan:luzon,visaya,mindanao,burma'});
E('midway1942','pacific',{y:1942,m:6,d:4},'midway','usa japan','yamamoto nimitz','mw dl cs',['Midway: four carriers in a day','中途島海戰'],['After Doolittle\'s bombers had reached Tokyo in April and a drawn battle in the Coral Sea, Yamamoto goes for Midway. The Americans have read his code and are waiting. Japan loses four carriers and the initiative; the public is not told.','4 月杜立德的轟炸機空襲東京，5 月珊瑚海海戰互有損失，山本五十六隨後進攻中途島。美軍已破譯密碼，在那裡等他。日本損失四艘航空母艦與戰略主動權，國內卻被蒙在鼓裡。'],{r:[R('japan',['Nagumo Chūichi','南雲忠一'],'34.0,132.5 32.0,150.0 30.5,178.0 midway'),R('usa',['Spruance and Fletcher','史普魯恩斯、弗萊徹'],'pearl 30.0,190.0 midway'),R('japan',['Hosogaya Boshirō','細萱戊子郎'],'41.0,141.3 50.0,165.0 attu')]});
E('guadal1942','pacific',{y:1942,m:8,d:7},'guadal','usa japan','yamamoto nimitz','gc at',['Guadalcanal','瓜達康納爾島'],['US Marines land to take an unfinished airfield. The armies and fleets tear at each other for six months. Some 30,000 Japanese are lost, over half of them to hunger and disease. In 1943 Yamamoto\'s plane is shot down, and at Attu the garrison dies almost to the last man.','美國陸戰隊登陸奪取一座未完工的機場，雙方陸海軍廝殺六個月。日軍損失約三萬人，過半死於飢餓與疾病。1943 年山本五十六座機遭擊落，阿圖島守軍幾乎全數戰死。'],{r:[R('usa',['Alexander Vandegrift','范德格里夫特'],'-12.0,167.0 guadal'),R('japan',['Tanaka Raizō','田中賴三'],'rabaul -6.8,155.8 guadal')]});
E('railway1943','pacific',{y:1943,m:10,d:17},'kanbur','japan britain people','','br',['The Death Railway','泰緬鐵路'],['415 kilometres of track through jungle are finished in sixteen months. More than 12,000 Allied prisoners die, and perhaps 90,000 Asian labourers, who are seldom remembered.','四百一十五公里鐵路穿越叢林，十六個月完工。一萬二千多名盟軍戰俘死亡，亞洲勞工死亡可能多達九萬人，卻很少被提起。'],{r:[R('japan',['The railway','鐵路路線'],'kanbur 15.3,98.4 16.0,97.7')],works:[W(['The Bridge over the River Kwai','《桂河大橋》'],['Pierre Boulle, 1952; film 1957','皮耶·布勒，1952 年；電影 1957 年'],['The novel and film made the railway famous. Survivors objected that the real British commander, Philip Toosey, was no collaborator.','小說與電影讓這條鐵路家喻戶曉。倖存者抗議：真實的英軍指揮官圖西並沒有替日軍賣力。'],null,null,'https://en.wikipedia.org/wiki/The_Bridge_over_the_River_Kwai')]});
E('gea1943','pacific',{y:1943,m:11,d:5},'tokyo','japan manchukuo siam','tojo','gea',['"Asia for the Asians"','大東亞會議'],['Tōjō gathers the leaders of Manchukuo, Wang Jingwei\'s China, Thailand, Burma, the Philippines and Free India. They declare a common struggle against Western empires, while Japan takes rice, oil and workers from the same lands.','東條英機召集滿洲國、汪精衛政權、泰國、緬甸、菲律賓與自由印度的領袖，宣示共同對抗西方帝國；同時日本卻從這些地方取走稻米、石油與勞力。'],{unc:['Some in Japan still say that the war freed Asia from colonial rule. Most historians answer that the aim was Japan\'s own supremacy, though its victories did break European prestige and speed up independence.','日本至今仍有人主張這場戰爭解放了亞洲。多數史家認為目的是日本自己的霸權，但日軍的勝利確實打破歐洲人的威信，加速各國獨立。']});
E('women1944','pacific',{y:1944},'rabaul','japan people','','cw ko fl',['Comfort women and forced labour','慰安婦與強制動員'],['The military sets up brothels wherever its armies go. Women from Korea, China, Taiwan, the Philippines, the Indies and elsewhere are held in them, many deceived or taken by force. Hundreds of thousands of Koreans, Chinese and Taiwanese are also drafted for mines, factories and the army.','日軍所到之處設置慰安所，來自朝鮮、中國、臺灣、菲律賓、印尼等地的女性被迫留在其中，許多人是受騙或遭強行帶走。數十萬朝鮮人、中國人與臺灣人則被動員到礦坑、工廠與軍隊。'],{unc:['Estimates of the number of women run from about 20,000 to 200,000 or more. In the Kōno Statement of 1993 Tokyo acknowledged the army\'s involvement and that many were recruited against their will, and apologised. Some Japanese politicians deny that the army took women by force. Survivors and Seoul have asked for clearer legal responsibility; Tokyo holds that claims were settled by treaty in 1965 and by the agreement of 2015.','人數估計從約二萬到二十萬以上。1993 年《河野談話》承認軍方參與、許多女性違反本人意願，並表示道歉。部分日本政治人物否認軍方強行擄人。倖存者與首爾要求更明確的法律責任，東京則主張已由 1965 年條約與 2015 年協議解決。']});
E('imphal1944','pacific',{y:1944,m:3,d:8},'imphal','japan britain','','im',['Imphal: an army starves','英帕爾戰役'],['General Mutaguchi sends three divisions over the mountains into India with three weeks\' food. They are stopped at Imphal and Kohima. More than half of the 85,000 men are lost, most to hunger and disease; the way back is called the road of bones.','牟田口廉也派三個師團只帶三週糧食翻山進攻印度，在英帕爾與科希馬受阻。八萬五千人損失過半，多數死於飢餓與疾病，撤退路線被稱為「白骨街道」。'],{r:[R('japan',['Mutaguchi Renya','牟田口廉也'],'23.2,94.3 imphal'),R('japan',['Satō Kōtoku','佐藤幸德'],'25.2,95.3 kohima')]});
E('saipan1944','pacific',{y:1944,m:7,d:9},'saipan','usa japan people','nimitz tojo','sp ps',['Saipan falls','塞班島失守'],['US forces have hopped from the Gilberts to the Marshalls to the Marianas, while MacArthur moves along New Guinea. Almost the whole garrison dies, and many civilians jump from the cliffs. Tōjō resigns. Tokyo is now within reach of the B-29.','美軍從吉爾伯特、馬紹爾群島一路跳島到馬里亞納，麥克阿瑟則沿新幾內亞推進。塞班守軍幾乎全滅，許多平民跳崖。東條英機下臺，東京從此落入 B-29 的航程內。'],{r:[R('usa','nimitz','pearl tarawa 9.0,167.5 saipan 13.45,144.78'),R('usa','macarthur','moresby -2.6,140.7 0.5,132.0')],set:'usa:marianas,guam,marshall,wng britain:nng'});
E('leyte1944','pacific',{y:1944,m:10,d:20},'leyte','usa japan','macarthur','lg kk',['Leyte, and the first kamikaze','雷伊泰灣與神風特攻'],['MacArthur wades ashore: he has returned. In the largest naval battle of the war the Combined Fleet is broken. Navy pilots begin to crash their aircraft into ships on purpose, and by the end about 3,800 of them have died so.','麥克阿瑟涉水上岸，兌現諾言。聯合艦隊在這場二戰最大海戰中瓦解。日本飛行員開始駕機衝撞敵艦，到戰爭結束約三千八百名特攻隊員喪生。'],{r:[R('usa','macarthur','0.5,132.0 8.0,129.0 leyte'),R('japan',['Kurita Takeo','栗田健男'],'4.9,114.9 12.4,122.4 11.6,126.2')],set:'usa:visaya'});
E('manila1945','pacific',{y:1945,m:2,d:3},'manila','usa japan people','macarthur yamashita','ma',['The destruction of Manila','馬尼拉戰役'],['Naval troops refuse to leave the city and murder its inhabitants as they fight from house to house. American shells finish what is left. About 100,000 civilians die in a month.','日本海軍部隊拒絕撤離，逐屋死守時屠殺居民，美軍砲火又摧毀了殘存的市區。一個月內約十萬平民死亡。'],{r:[R('usa','macarthur','leyte 16.1,120.3 manila')],set:'usa:luzon,mindanao'});
E('iwo1945','pacific',{y:1945,m:2,d:19},'iwo','usa japan','kuriba','ij',['Iwo Jima','硫磺島戰役'],['Kuribayashi digs 18 kilometres of tunnels and forbids suicide charges. The island was supposed to fall in five days and holds for thirty-six. Of some 21,000 defenders only 216 are taken alive during the battle; nearly 7,000 Americans die.','栗林忠道挖了十八公里坑道，禁止自殺衝鋒。美軍原以為五天可攻下，結果打了三十六天。約二萬一千名守軍在戰役中只有二百一十六人被俘，美軍陣亡近七千人。'],{grp:'home',r:[R('usa',['Holland Smith','霍蘭·史密斯'],'saipan iwo')]});
E('tokyo1945','pacific',{y:1945,m:3,d:10},'tokyo','usa people','','bt',['The night Tokyo burned','東京大空襲'],['279 B-29s drop napalm on the crowded wooden quarters of the east. Some 90,000 to 100,000 people die in one night, more than in any other air raid of the war. More than sixty other cities burn after it.','二百七十九架 B-29 向東區擁擠的木造住宅投下燃燒彈，一夜之間約九萬到十萬人喪生，是二戰中死亡最多的單次空襲。之後又有六十多座城市被燒毀。'],{grp:'home',r:[R('usa',['Curtis LeMay','李梅'],'saipan 25.0,142.5 tokyo')],works:[W(['Grave of the Fireflies','《螢火蟲之墓》'],['Nosaka Akiyuki, 1967; film 1988','野坂昭如，1967 年；電影 1988 年'],['Two children starve after the raids on Kobe. The author based it on the death of his own little sister.','神戶空襲後，一對兄妹活活餓死。作者以自己妹妹的死為藍本。'],null,null,'https://en.wikipedia.org/wiki/Grave_of_the_Fireflies')]});
E('okinawa1945','pacific',{y:1945,m:4,d:1},'okina','usa japan people','','ok',['Okinawa: the storm of steel','沖繩戰役'],['Eighty-two days of rain, shells and suicide planes. Over 12,000 Americans and about 110,000 soldiers on the Japanese side die, among them conscripted schoolchildren. So do 100,000 or more civilians, perhaps a quarter or more of the island\'s people.','八十二天的豪雨、砲火與自殺飛機。美軍一萬二千多人、日軍方面約十一萬人（包括被徵召的學生）喪生。平民死亡十萬人以上，約占島民四分之一或更多。'],{grp:'home',r:[R('usa',['Simon Buckner','巴克納'],'11.0,127.0 okina')],set:'usa:okinawa',unc:['Many families killed themselves. Survivors say that soldiers gave them grenades and told them to do so. In 2007 the education ministry had references to army coercion toned down in textbooks; after protests in Okinawa part of this was restored.','許多家庭集體自盡，倖存者說是士兵發手榴彈要他們這樣做。2007 年文部科學省要求教科書淡化軍方強迫的敘述，沖繩爆發大規模抗議後才部分恢復。']});
E('potsdam1945','pacific',{y:1945,m:7,d:26},'potsd','usa britain china japan','truman chiang','pd',['The last demand','波茨坦宣言'],['The United States, Britain and China call for unconditional surrender or "prompt and utter destruction". They do not say what will happen to the emperor. Prime minister Suzuki tells reporters he will "mokusatsu" it, which the world reads as a refusal.','美、英、中要求日本無條件投降，否則將「迅速完全毀滅」，但沒有說明天皇的命運。首相鈴木貫太郎向記者表示要「默殺」，外界解讀為拒絕。']);
E('hiroshima1945','pacific',{y:1945,m:8,d:6},'hiroshima','usa people russia japan','truman','hr sv',['Hiroshima, Manchuria, Nagasaki','原子彈與蘇聯參戰'],['An atomic bomb destroys Hiroshima. On 9 August a million and a half Soviet troops pour into Manchuria, and a second bomb falls on Nagasaki. By the end of the year between 150,000 and 246,000 people have died from the two bombs, Korean labourers among them.','原子彈摧毀廣島。8 月 9 日，一百五十多萬蘇軍攻入滿洲，第二顆原子彈落在長崎。到年底，兩顆原子彈造成約十五萬到二十四萬六千人死亡，包括許多朝鮮勞工。'],{grp:'home',r:[R('usa',['Paul Tibbets','蒂貝茨'],'15.0,145.6 25.0,140.5 hiroshima'),R('usa',['Charles Sweeney','斯威尼'],'15.0,145.6 24.0,137.0 nagasaki'),R('russia',['Vasilevsky','華西列夫斯基'],'47.0,113.5 45.5,121.5 changchun'),R('russia',['Meretskov','梅列茨科夫'],'43.8,131.95 harbin')],set:'russia:manch,jehol',unc:['Defenders say that the bombs ended the war and saved the lives an invasion would have cost. Critics say that Japan was already beaten and that killing so many civilians was wrong. Historians still debate whether the bombs or the Soviet attack weighed more in Tokyo.','支持者認為原子彈結束戰爭，避免了登陸作戰的更大傷亡；批評者認為日本已經戰敗，殺害大量平民不可原諒。是原子彈還是蘇聯參戰更促使東京投降，史家至今仍在辯論。'],works:[W(['Hiroshima','《廣島》'],['John Hersey, 1946','約翰·赫西，1946 年'],['The New Yorker gave a whole issue to six survivors. It showed American readers for the first time what the bomb had done to people.','《紐約客》用整期篇幅寫六名倖存者，美國讀者首次看見原子彈對人做了什麼。'],null,null,'https://en.wikipedia.org/wiki/Hiroshima_(book)')]});
E('surrender1945','after',{y:1945,m:8,d:15},'tokyo','japan usa china russia britain','hirohito macarthur','sr',['The emperor speaks on the radio','玉音放送'],['The council was split three to three, and the emperor decided. Officers tried to steal the recording and failed. The surrender is signed on 2 September. Japan loses everything it has taken since 1895, and Soviet troops seize the Kurils and northern Korea. Americans occupy Japan, and the European powers return to their colonies, often against armed resistance.','最高戰爭指導會議三比三僵持，由天皇裁決。少壯軍官企圖搶走錄音，沒有成功。9 月 2 日簽署降書，日本失去 1895 年以來取得的所有土地，蘇軍並占領千島群島與朝鮮北部。美軍進駐日本，歐洲各國重返殖民地，常遭當地武裝抵抗。'],{r:[R('russia',['Soviet landing','蘇軍登陸'],'52.9,158.3 50.7,156.2 45.2,147.9')],set:'russia:karafuto,kuril,liaodong,koreaa china:taiwan,northc,shandong,qingdaor,lowery,wuhanr,canton,hainan britain:hk,malaya,burma,nborneo usa:honshu,hokkaido,caroline france:tonkin,cochin dutch:sumatra,java,borneo,celebes,wng portugal:timor',works:[W(['The rescript ending the war','〈終戰詔書〉'],['Emperor Shōwa, 1945','昭和天皇，1945 年'],['From the Chinese translation of the Central News Agency printed the next day. The original never uses the word surrender.','引自隔天報上刊出的中央社譯文。原文從頭到尾沒有用「投降」一詞。'],'我已決定忍受一切所不能忍受的，為後代子孫的全盤和平開辟途徑。','I have resolved to bear all that cannot be borne, and to open the way to a complete peace for the generations to come.',ws('日皇勅書全文')),W(['Japan\'s Longest Day','《日本最長的一天》'],['Handō Kazutoshi, 1965','半藤一利，1965 年'],['Hour by hour through the night when officers tried to stop the broadcast; filmed in 1967 and 2015.','逐小時重建軍官企圖阻止廣播的那一夜，1967 年與 2015 年兩度拍成電影。'],null,null,'https://en.wikipedia.org/wiki/Japan%27s_Longest_Day')]});
E('trial1946','after',{y:1946,m:5,d:3},'tokyo','usa japan','tojo hirohito macarthur','tt oc ys',['The Tokyo trials','東京審判'],['Twenty-eight leaders are charged. Seven, Tōjō among them, are hanged in December 1948. The emperor is not charged: MacArthur wants him for a quiet occupation. This spring Soviet troops have also left Manchuria, which returns to China.','二十八名領導人被起訴，東條英機等七人在 1948 年 12 月被處以絞刑。天皇沒有被起訴，因為麥克阿瑟需要他來維持占領的平靜。同年春天，蘇軍撤出滿洲，土地歸還中國。'],{set:'china:manch,jehol',unc:['Critics, including the Indian judge Radhabinod Pal, spoke of victors\' justice. Others say that too many went free, from Unit 731 to the emperor himself. Since 1978 the convicted leaders have been enshrined at Yasukuni, and visits there by ministers anger China and Korea.','批評者（包括印度法官帕爾）稱為勝利者的審判；也有人認為太多人逃過追究，從七三一部隊到天皇本人都是。1978 年甲級戰犯被合祀於靖國神社，此後閣員參拜總會引起中國與韓國抗議。']});
E('constitution1947','after',{y:1947,m:5,d:3},'tokyo','japan usa people','yoshida macarthur hirohito','cj oc',['A constitution without war','和平憲法'],['Drafted in a week by MacArthur\'s staff and changed and passed by the Diet. The emperor becomes a symbol, women may vote, and Article 9 renounces war. Tenant farmers get their land.','麥克阿瑟的幕僚約一週內擬出草案，經國會修改通過。天皇成為象徵，女性獲得投票權，第九條宣布放棄戰爭；佃農也分到土地。'],{unc:['Some Japanese see a text forced on them and want to revise it. Others see it as the best result of the defeat. It has never been amended.','有些日本人視為外人強加的憲法，主張修改；也有人視為戰敗換來最好的成果。它至今一字未改。'],works:[W(['Embracing Defeat','《擁抱戰敗》'],['John W. Dower, 1999','約翰·道爾，1999 年'],['How ordinary Japanese lived through hunger, black markets and sudden freedom. It won the Pulitzer Prize.','寫普通日本人如何度過飢餓、黑市與突如其來的自由，獲普立茲獎。'],null,null,'https://en.wikipedia.org/wiki/Embracing_Defeat')]});
E('korea1950','after',{y:1950,m:6,d:25},'seoul','koreas usa japan prc','macarthur yoshida','kw npr',['War next door turns the occupation round','韓戰與占領政策轉向'],['The old empire\'s lands have new masters: two rival Korean states since 1948, and Communist rule on the Chinese mainland since 1949. When the North invades the South, American troops leave Japan for Korea. MacArthur orders a police reserve of 75,000 men, the seed of today\'s Self-Defence Forces, and war orders revive Japanese factories.','舊帝國的土地換了主人：朝鮮半島 1948 年分成兩個對立的國家，中國大陸 1949 年由共產黨執政。北韓南侵後，駐日美軍調往朝鮮。麥克阿瑟下令成立七萬五千人的警察預備隊，是今日自衛隊的前身；軍需訂單則讓日本工廠復活。'],{r:[R('usa',['US troops from Japan','駐日美軍'],'33.6,130.4 35.1,129.1 36.3,127.4')],set:'koreas:koreaa prc:manch,jehol,northc,qingdaor,shandong,lowery,wuhanr,hunang,fuzhou,canton,hainan,westc'});
E('peace1951','after',{y:1951,m:9,d:8},'tokyo','jp usa britain','yoshida','sf',['The San Francisco peace','舊金山和約'],['Forty-eight states make peace with Japan, while American bases stay. The occupation ends on 28 April 1952, but not in Okinawa, which stays under US rule until 1972. The home islands are governed from Tokyo again.','四十八國與日本簽訂和約，美軍基地則留了下來。1952 年 4 月 28 日占領結束，沖繩卻要到 1972 年才脫離美國統治。本土從此重新由日本政府治理。'],{set:'jp:honshu,hokkaido',unc:['Neither Beijing nor Taipei was invited, and Moscow would not sign. Japan gave up Taiwan and the Kurils, but the treaty does not say to whom. Arguments over Taiwan\'s status, the southern Kurils, Dokdo/Takeshima and the Senkaku/Diaoyu islands go back to these gaps.','北京與臺北都沒有受邀，莫斯科拒絕簽字。日本放棄臺灣與千島群島，條約卻沒寫明交給誰。臺灣地位、北方四島、獨島／竹島與尖閣諸島／釣魚臺的爭議，都和這些空白有關。']});
E('okinawa1972','after',{y:1972,m:5,d:15},'shuri','jp usa','sato','ora koza ama',['Okinawa returns to Japan','沖繩回歸日本'],['For twenty-seven years the islands have been run by the US military, with dollars, passports and bases on farmers\' land. In December 1970 some 5,000 people fight military police in Koza and burn about 80 cars. Under an agreement signed in June 1971 the Ryukyu Islands become Okinawa Prefecture again on 15 May 1972. The bases stay.','二十七年來，群島由美軍統治，使用美元、出入要護照，農地成了基地。1970 年 12 月，約五千名民眾在胡差與美軍憲兵衝突，燒毀約八十輛汽車。依 1971 年 6 月簽訂的協定，琉球群島在 1972 年 5 月 15 日重新成為日本的沖繩縣，美軍基地則保留下來。'],{set:'jp:okinawa',unc:['Many Okinawans had hoped for a return without bases and felt let down. The Amami Islands, drawn here as one area with Okinawa, had already gone back to Japan on 25 December 1953. The agreement also covered the Senkaku/Diaoyu islands, which Beijing and Taipei claim; Washington said it took no side on sovereignty.','許多沖繩人期待的是沒有基地的回歸，因此深感失望。圖上與沖繩畫成同一區的奄美群島，其實早在 1953 年 12 月 25 日就已歸還。協定範圍也包含北京與臺北都主張主權的尖閣諸島／釣魚臺，美國表示對主權歸屬不採立場。']});
const idx=['rise','taisho','china','pacific','after'];A.events.sort((a,b)=>idx.indexOf(a.ph)-idx.indexOf(b.ph)||a.date.y-b.date.y||(a.date.m||1)-(b.date.m||1)||(a.date.d||1)-(b.date.d||1));
A.intro=[['In 1879 Japan was a poor country that had just swallowed its first neighbour. By 1942 it ruled from the Aleutians to the edge of Australia. Three years later its cities were ash.','1879 年的日本仍是窮國，剛併吞第一個鄰居。到 1942 年，它的版圖從阿留申群島延伸到澳洲門口。三年後，城市化為灰燼。'],['The story follows that rise and fall, and also the people on the receiving end: in Taiwan, Korea, China and across South-East Asia. It continues straight on from the Meiji Restoration atlas.','這個故事講述興衰，也講承受這一切的人：在臺灣、朝鮮、中國與整個東南亞。它直接接續「明治維新」的故事。']];
A.caveats=[['European colonies are shown from the start as they stood around 1890. French and British conquests in Indochina and Burma in the 1880s, and later independence, are not drawn step by step.','歐洲殖民地從一開始就以 1890 年前後的狀態示意，1880 年代法、英征服越南與緬甸的過程，以及戰後各國獨立，都沒有逐步畫出。'],['In China and on the Pacific islands Japan often held only towns, railways and airfields. Bypassed garrisons held out until August 1945 in areas shown as Allied.','在中國與太平洋島嶼，日軍常只控制城市、鐵路與機場。有些標為盟軍的地區，其實仍有被繞過的日軍守到 1945 年 8 月。'],['Korea is coloured as one region. In 1945 it was divided between Soviet and American troops at the 38th parallel.','朝鮮在圖上是一整塊，1945 年實際上以北緯 38 度線由美蘇分占。'],['Death tolls are disputed in many cases, and ranges are given where possible.','許多死亡人數有爭議，盡量列出範圍。']];
A.power={title:['Who decided on war?','是誰決定開戰？'],body:[['No single dictator did. The constitution of 1889 put the army and navy under the emperor and not the cabinet, and the services could bring down a government by refusing to name a minister. Officers in the field created facts, and politicians who objected risked murder.','沒有單一獨裁者。1889 年憲法讓陸海軍直屬天皇而非內閣，軍方只要不派大臣就能讓內閣倒臺。前線軍官先製造既成事實，反對的政治人物則有被暗殺的危險。'],['How much Emperor Shōwa himself was to blame is one of the great arguments of Japanese history. Some see a constitutional monarch carried along by events; others, such as Herbert Bix, see an active commander-in-chief.','昭和天皇本人該負多少責任，是日本史上的重大爭論。有人認為他是被局勢推著走的立憲君主，也有人（如史家畢克斯）認為他是主動參與的統帥。']]};
