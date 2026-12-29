A.meta={id:'edo',title:['Edo Japan Atlas','江戶時代地圖'],short:['Edo Japan','江戶時代'],sub:['Two and a half centuries of Tokugawa peace (1609–1853)','德川幕府兩百多年的太平與暗流（1609–1853）'],accent:'#b8741a'};
A.map={geo:'japanfull',bbox:[20.4,49.5,120,151],gridStep:2,focusSpan:[3,4],regionReach:.3,views:{all:{n:['All Japan','全圖'],bbox:[20.5,49.4,121,150]},main:{n:['Main islands','本州・四國・九州'],bbox:[30.5,42,128.8,143]},west:{n:['West','西日本'],bbox:[30.9,35.8,129,136.2]},kyushu:{n:['Kyushu','九州'],bbox:[31,34.2,129,132.2]},edo:{n:['Edo','江戶一帶'],bbox:[34.5,37,137.6,141]},hokkaido:{n:['Ezo','蝦夷地'],bbox:[41,49.4,139,150]},ryukyu:{n:['Ryukyu','琉球'],bbox:[23.9,31.5,122.4,132]}},
labels:[{ll:[38.8,135],n:['Sea of Japan','日本海'],k:'sea'},{ll:[32.4,138.5],n:['Pacific Ocean','太平洋'],k:'sea'},{ll:[34.0,132.8],n:['Seto Inland Sea','瀨戶內海'],k:'sea'},{ll:[28.6,125.2],n:['East China Sea','東海'],k:'sea'}]};
A.traditions={hist:{n:['History','史實'],short:['History','史實'],c:'#2f6f8f',d:['Based on English Wikipedia, checked against the Treatise on Japan by the Qing diplomat Huang Zunxian on Chinese Wikisource.','以英文維基百科為主，並與清朝外交官黃遵憲的《日本國志》（中文維基文庫）對照。']}};
A.phases=[{id:'found',c:'#b8741a',n:['Closing the doors','奠基與鎖國'],span:['1609–1651','1609–1651']},{id:'calm',c:'#4a7a8a',n:['The long peace','太平盛世'],span:['1657–1711','1657–1711']},{id:'reform',c:'#5f7a4a',n:['Famine and reform','饑荒與改革'],span:['1716–1789','1716–1789']},{id:'ships',c:'#7a3b4f',n:['Foreign sails','外國船影'],span:['1792–1853','1792–1853']}];
A.groups={shima:['The Shimabara Rebellion','島原之亂'],ako:['The Akō vendetta','赤穗事件']};
F(`tokugawa #e08a1e 葵 | Tokugawa shogunate, its kin and hereditary vassals | 德川幕府與親藩、譜代大名 | Shogunate | 幕府
toyotomi #c9a227 豐 | Toyotomi Hideyori | 豐臣秀賴 | Toyotomi | 豐臣
satsuma #4a4a9a 薩 | Shimazu family (Satsuma) | 島津家（薩摩藩） | Satsuma | 薩摩
choshu #1f7a8c 長 | Mōri family (Chōshū) | 毛利家（長州藩） | Chōshū | 長州
other #a59f94 | Other great lords (tozama and small domains) | 其他外樣大名與小藩 | Other lords | 諸藩
rebels #a03a2a 島 | Shimabara rebels | 島原起事者 | Rebels | 起事者
people #7a8a3a 民 | Townspeople, peasants and masterless samurai | 町人、農民與浪人 | People | 民眾
scholar #3f7a6a 學 | Scholars, poets and artists | 學者、詩人與畫家 | Scholars | 文人
ryukyu #2f9a8f 琉 | Kingdom of Ryukyu | 琉球王國 | Ryukyu | 琉球
ainu #8a6a4a 愛 | Ainu communities (Matsumae held trading posts) | 愛努各聚落（松前藩設有交易據點） | Ainu | 愛努
russia #5b7fbf 俄 | Russia | 俄國 | Russia | 俄國
west #7a7fa8 洋 | Portuguese, Dutch, British and Americans | 葡、荷、英、美各國人 | Westerners | 西洋人
ming #b04a4a 明 | Ming loyalists and Joseon envoys | 南明與朝鮮使者 | Ming / Joseon | 明・朝鮮`);
REG(`ezoR other 1.0 41.6,140.3 42.1,140.4 | Matsumae domain | 松前藩（蝦夷地南部）
ezoWr ainu 1.7 43.1,141.5 42.9,140.5 43.6,142.2 44.4,142.3 42.55,141.2 | Western Ezo (Hokkaido) | 西蝦夷地（北海道）
ezoEr ainu 1.5 43.0,144.3 42.7,143.4 42.2,143.1 43.9,144.2 43.4,145.1 | Eastern Ezo (Hokkaido) | 東蝦夷地（北海道）
karafutoR ainu 1.0 46.3,142.2 47.0,142.6 48.0,142.4 49.0,143.0 50.0,143.0 51.0,143.2 52.0,143.0 | Southern Sakhalin | 樺太（庫頁島）南部
kurilN ainu 1.4 45.95,150.1 46.9,151.9 48.1,153.3 49.4,154.8 50.5,156.1 | Northern Kurils | 北千島
kurilS ainu 1.0 44.1,145.9 45.0,147.8 | Southern Kurils (Kunashiri and Etorofu) | 南千島（國後、擇捉）
ryukyuR ryukyu 1.0 26.5,127.9 24.8,125.3 24.4,124.0 | Ryukyu Islands | 琉球群島
amamiR ryukyu .8 28.3,129.4 27.4,128.7 | Amami | 奄美群島
tsugaru other .57 40.7,140.4 41.0,140.4 | Hirosaki (Tsugaru) | 弘前藩（津輕）
nambu other .67 39.7,141.3 40.5,141.3 41.2,141.1 39.3,141.6 | Morioka (Nanbu) | 盛岡藩（南部）
akitaR other .48 39.7,140.3 40.2,140.4 39.2,140.4 | Akita (Kubota) | 秋田藩（久保田）
shonai other .57 38.75,139.9 | Shōnai | 庄內藩
sendaiR other .48 38.3,140.9 38.8,141.1 37.95,140.75 | Sendai | 仙台藩
yonezawa other .38 37.95,140.1 38.35,140.3 38.7,140.35 | Yonezawa and Yamagata | 米澤・山形
aizuR other .42 37.5,139.85 37.2,139.6 37.6,139.55 | Aizu | 會津藩
nakadori other .38 37.15,140.3 37.6,140.45 37.35,140.4 | Shirakawa and Nihonmatsu | 白河・二本松
iwaki other .38 37.05,140.85 37.5,140.95 | Iwaki and Sōma | 磐城・相馬
niigataR other .38 37.95,139.3 37.8,139.0 38.2,139.5 38.05,138.4 | Niigata and Shibata | 新潟・新發田
nagaokaR other .42 37.4,138.8 37.1,138.7 37.1,138.2 | Nagaoka and southern Echigo | 長岡・南越後
kanto tokugawa .57 35.8,139.6 35.4,139.3 35.6,140.2 36.4,139.1 36.6,139.8 35.1,140.0 | Edo and the Kantō | 江戶・關東
mitoR tokugawa .42 36.4,140.4 36.65,140.5 | Mito | 水戶藩
koshin tokugawa .53 35.65,138.6 36.5,138.2 36.0,138.0 35.65,137.85 | Kai and Shinano | 甲斐・信濃
tokai tokugawa .42 35.05,138.5 34.85,137.9 34.95,137.35 34.85,138.95 | Tōkai (Suruga to Mikawa) | 東海（駿河至三河）
owari tokugawa .42 35.15,136.95 35.5,136.8 35.55,137.3 | Owari and Mino | 尾張・美濃
hokuriku other .53 36.0,136.3 36.5,136.65 36.7,137.2 37.2,136.9 | Hokuriku (Kaga, Echizen) | 北陸（加賀・越前）
omi tokugawa .34 35.35,136.2 35.0,136.1 | Ōmi (Hikone) | 近江（彥根）
kyotoR tokugawa .38 35.0,135.75 35.3,135.35 35.55,135.4 | Kyoto and Tanba | 京都・丹波
osakaR toyotomi .38 34.65,135.5 34.8,135.25 34.4,135.85 | Osaka and Yamato | 大坂・大和
kii other .53 34.0,135.4 33.8,135.9 34.6,136.45 | Kii and Ise | 紀伊・伊勢
sanyo other .53 34.9,134.7 34.8,133.9 | Himeji and Okayama | 姬路・岡山
hiroshimaR other .48 34.5,132.5 34.6,133.1 | Hiroshima | 廣島藩
sanin other .67 35.35,134.1 35.3,133.0 | Tottori and Matsue | 鳥取・松江
hamadaR other .38 34.9,132.2 34.6,131.9 | Hamada (Iwami) | 濱田藩（石見）
choshuR choshu .53 34.2,131.2 34.35,131.6 34.05,131.9 | Chōshū | 長州藩
kokuraR other .32 33.75,130.95 33.6,131.1 | Kokura | 小倉藩
tosaR other .53 33.55,133.5 33.0,132.9 33.55,134.1 | Tosa | 土佐藩
shikoku other .48 34.2,134.0 33.95,134.4 33.8,132.8 33.3,132.5 | Northern and western Shikoku | 四國北部・西部
fukuokaR other .38 33.55,130.5 33.3,130.6 | Fukuoka and Kurume | 福岡・久留米
sagaR other .38 33.25,130.2 33.35,129.9 | Saga | 佐賀藩
nagasakiR tokugawa .42 32.8,129.88 33.1,129.7 | Nagasaki | 長崎
shimabarar other .4 32.74,130.28 32.42,130.05 | Shimabara and Amakusa | 島原・天草
kumamotoR other .48 32.8,130.75 32.4,130.65 32.95,131.0 | Kumamoto | 熊本藩
bungo other .48 33.2,131.5 32.95,131.8 | Bungo (Ōita) | 豐後（大分）
hyuga other .57 32.5,131.5 32.0,131.35 | Hyūga (Miyazaki) | 日向（宮崎）
satsumaR satsuma .67 31.6,130.4 31.4,130.9 31.8,131.0 30.5,130.7 | Satsuma and Ōsumi | 薩摩藩（薩摩・大隅）`);
WHO(`ieyasu tokugawa 1543–1616 | Tokugawa Ieyasu | 德川家康 | Founder of the shogunate | 開創幕府的首任將軍
hidetada tokugawa 1579–1632 | Tokugawa Hidetada | 德川秀忠 | Second shogun | 第二代將軍
iemitsu tokugawa 1604–1651 | Tokugawa Iemitsu | 德川家光 | Third shogun, who closed the country | 完成鎖國的第三代將軍
shonei ryukyu 1564–1620 | King Shō Nei | 尚寧王 | King of Ryukyu | 琉球國王
adams west 1564–1620 | William Adams | 威廉・亞當斯（三浦按針） | English pilot, adviser to Ieyasu | 英國航海家，家康的外交顧問
hasekura other 1571–1622 | Hasekura Tsunenaga | 支倉常長 | Date Masamune's envoy to Rome | 伊達政宗派往羅馬的使者
shiro rebels ?–1638 | Amakusa Shirō (Masuda Tokisada) | 天草四郎（益田時貞） | Teenage leader at Hara Castle | 原城的少年首領
nobutsuna tokugawa 1596–1662 | Matsudaira Nobutsuna | 松平信綱 | Senior councillor who took Hara Castle | 攻下原城的老中
hoshina tokugawa 1611–1673 | Hoshina Masayuki | 保科正之 | Iemitsu's half-brother, lord of Aizu | 家光異母弟，會津藩主
yui people 1605–1651 | Yui Shōsetsu | 由井正雪 | Strategist behind the rōnin plot | 策劃浪人起事的軍學者
shaku ainu ?–1669 | Shakushain | 沙牟奢允 | Ainu chief | 愛努首領
mitsukuni tokugawa 1628–1701 | Tokugawa Mitsukuni | 德川光圀 | Lord of Mito, sponsor of a history of Japan | 水戶藩主，主持修史
tsunayoshi tokugawa 1646–1709 | Tokugawa Tsunayoshi | 德川綱吉 | Fifth shogun, the "Dog Shogun" | 第五代將軍，人稱「犬公方」
basho scholar 1644–1694 | Matsuo Bashō | 松尾芭蕉 | Haiku poet | 俳句大師
chikamatsu scholar 1653–1725 | Chikamatsu Monzaemon | 近松門左衛門 | Playwright | 淨瑠璃與歌舞伎劇作家
oishi people 1659–1703 | Ōishi Yoshio | 大石良雄（內藏助） | Leader of the forty-seven rōnin | 四十七浪士的首領
hakuseki scholar 1657–1725 | Arai Hakuseki | 新井白石 | Confucian adviser to two shoguns | 輔佐兩代將軍的儒者
yoshimune tokugawa 1684–1751 | Tokugawa Yoshimune | 德川吉宗 | Eighth shogun, reformer | 推動享保改革的第八代將軍
genpaku scholar 1733–1817 | Sugita Genpaku | 杉田玄白 | Doctor and translator | 醫師、《解體新書》譯者
tanuma tokugawa 1719–1788 | Tanuma Okitsugu | 田沼意次 | Senior councillor who courted merchants | 重商的老中
sadanobu tokugawa 1759–1829 | Matsudaira Sadanobu | 松平定信 | Senior councillor of the Kansei Reforms | 主持寬政改革的老中
shihei scholar 1738–1793 | Hayashi Shihei | 林子平 | Early advocate of coastal defence | 最早倡議海防的學者
laxman russia 1766–? | Adam Laxman | 拉克斯曼 | Russian envoy to Ezo | 到蝦夷地的俄國使者
rezanov russia 1764–1807 | Nikolai Rezanov | 列扎諾夫 | Russian envoy to Nagasaki | 到長崎的俄國使者
kodayu people 1751–1828 | Daikokuya Kōdayū | 大黑屋光太夫 | Castaway sent home from Russia | 從俄國返國的漂流船長
golovnin russia 1776–1831 | Vasily Golovnin | 戈洛夫寧 | Russian captain held prisoner | 遭日方俘虜的俄國艦長
kahei people 1769–1827 | Takadaya Kahei | 高田屋嘉兵衛 | Merchant who brokered the exchange | 促成換俘的商人
ino scholar 1745–1818 | Inō Tadataka | 伊能忠敬 | Surveyor who walked round Japan | 徒步測量全日本的測量家
mamiya scholar 1775–1844 | Mamiya Rinzō | 間宮林藏 | Explorer of Sakhalin | 探勘樺太的探險家
siebold west 1796–1866 | Philipp Franz von Siebold | 西博德 | German doctor at Dejima | 出島的德籍醫生
hokusai scholar 1760–1849 | Katsushika Hokusai | 葛飾北齋 | Ukiyo-e artist | 浮世繪畫家
oshio people 1793–1837 | Ōshio Heihachirō | 大鹽平八郎 | Former police officer who rebelled | 起事的前與力（警官）
mizuno tokugawa 1794–1851 | Mizuno Tadakuni | 水野忠邦 | Senior councillor of the Tenpō Reforms | 主持天保改革的老中
manjiro people 1827–1898 | Nakahama Manjirō | 中濱萬次郎 | Fisherman who came back from America | 從美國歸來的漁夫`);
SITE(`edoc 35.685,139.753 city | Edo | 江戶 | Tokyo | 今東京
kyoto 35.02,135.762 city | Kyoto | 京都 | Kyoto | 今京都
osaka 34.687,135.526 battle | Osaka Castle | 大坂城 | Osaka | 今大阪
sunpu 34.98,138.38 city | Sunpu | 駿府 | Shizuoka | 今靜岡
nikko 36.758,139.599 city | Nikkō Tōshō-gū | 日光東照宮 | Nikkō | 今栃木縣日光
fuji 35.36,138.73 city | Mount Fuji | 富士山 | Shizuoka and Yamanashi | 今靜岡縣、山梨縣
asama 36.406,138.523 city | Mount Asama | 淺間山 | Nagano and Gunma | 今長野縣、群馬縣
ako 34.746,134.389 city | Akō Castle | 赤穗城 | Akō, Hyōgo | 今兵庫縣赤穗
mitoc 36.375,140.477 city | Mito Castle | 水戶城 | Mito | 今水戶
sendaic 38.253,140.856 city | Sendai | 仙台 | Sendai | 今仙台
tsukinoura 38.37,141.44 city | Tsukinoura | 月浦 | Ishinomaki, Miyagi | 今宮城縣石卷
hiraizumi 38.99,141.11 city | Hiraizumi | 平泉 | Iwate | 今岩手縣平泉
izumozaki 37.55,138.70 city | Izumozaki | 出雲崎 | Niigata | 今新潟縣出雲崎
ogaki 35.36,136.62 city | Ōgaki | 大垣 | Gifu | 今岐阜縣大垣
hiroshima 34.40,132.46 city | Hiroshima Castle | 廣島城 | Hiroshima | 今廣島
nagasaki 32.744,129.873 city | Nagasaki (Dejima) | 長崎（出島） | Nagasaki | 今長崎
hirado 33.37,129.55 city | Hirado | 平戶 | Hirado, Nagasaki | 今長崎縣平戶
hara 32.63,130.255 battle | Hara Castle | 原城 | Minamishimabara | 今長崎縣南島原
shimabara 32.79,130.367 battle | Shimabara Castle | 島原城 | Shimabara | 今長崎縣島原
tomioka 32.53,130.03 battle | Tomioka Castle | 富岡城 | Amakusa | 今熊本縣天草
kagoshima 31.595,130.56 city | Kagoshima | 鹿兒島 | Kagoshima | 今鹿兒島
shuri 26.217,127.72 battle | Shuri Castle | 首里城 | Naha, Okinawa | 今沖繩縣那霸
ishigaki 24.4,124.17 city | Ishigaki | 石垣島 | Yaeyama, Okinawa | 今沖繩縣八重山
hagi 34.41,131.40 city | Hagi | 萩 | Hagi, Yamaguchi | 今山口縣萩
tsushima 34.2,129.29 city | Tsushima | 對馬 | Tsushima | 今長崎縣對馬
uraga 35.24,139.72 city | Uraga | 浦賀 | Yokosuka | 今神奈川縣橫須賀
shimoda 34.68,138.95 city | Shimoda | 下田 | Shizuoka | 今靜岡縣下田
matsumae 41.43,140.11 city | Matsumae Castle | 松前城（福山館） | Matsumae, Hokkaido | 今北海道松前
hakodate 41.768,140.715 city | Hakodate | 箱館 | Hakodate | 今北海道函館
shibuchari 42.34,142.37 battle | Shibuchari | 靜內 | Shinhidaka, Hokkaido | 今北海道新日高
nemuro 43.33,145.58 city | Nemuro and Menashi | 根室、目梨 | Nemuro, Hokkaido | 今北海道根室
kunashiri 43.75,145.6 city | Kunashiri | 國後島 | Kunashir (disputed) | 今國後島（日俄有主權爭議）
etorofu 45.0,147.7 battle | Etorofu (Shana) | 擇捉島（紗那） | Iturup (disputed) | 今擇捉島（日俄有主權爭議）
soya 45.42,141.95 city | Sōya | 宗谷 | Wakkanai, Hokkaido | 今北海道稚內
tosac 32.72,132.95 city | Tosa coast (Nakanohama) | 土佐中濱 | Tosashimizu, Kōchi | 今高知縣土佐清水`);
SRC(`edx Edo period | 江戶時代
ryi Invasion of Ryukyu | 薩摩入侵琉球
wad William Adams (samurai) | 三浦按針
hsk Hasekura Tsunenaga | 支倉常長
osk Siege of Osaka | 大坂之役
bsh Buke shohatto | 武家諸法度
fkm Fukushima Masanori | 福島正則
yrn Tokugawa Yorinobu | 德川賴宣
gen Great Genna Martyrdom | 元和大殉教
snk Sankin-kōtai | 參勤交代
kkr Kokura Domain | 小倉藩
shb Shimabara Rebellion | 島原之亂
skk Sakoku | 鎖國
dej Dejima | 出島
kfm Kan'ei Great Famine | 寬永大饑饉
azd Aizu Domain | 會津藩
hmd Hamada Domain | 濱田藩
kei Keian Uprising | 慶安之變
mei Great Fire of Meireki | 明曆大火
shk Shakushain's revolt | 沙牟奢允之戰
dns Dai Nihonshi | 大日本史
tsy Tokugawa Tsunayoshi | 德川綱吉
bas Matsuo Bashō | 松尾芭蕉
okh Oku no Hosomichi | 奧之細道
chk Chikamatsu Monzaemon | 近松門左衛門
r47 Forty-seven rōnin | 四十七浪士
chu Chūshingura | 忠臣藏
q03 1703 Genroku earthquake | 1703 年元祿地震
q07 1707 Hōei earthquake | 1707 年寶永地震
hoe Hōei eruption | 寶永大噴火
jmj Joseon missions to Japan | 朝鮮通信使
hak Arai Hakuseki | 新井白石
kyr Kyōhō Reforms | 享保改革
kyf Kyōhō famine | 享保大饑饉
yae 1771 Great Yaeyama Tsunami | 八重山大海嘯（明和大津波）
kts Kaitai Shinsho | 解體新書
tnm Tanuma Okitsugu | 田沼意次
tmf Great Tenmei famine | 天明大饑饉
tme Tenmei | 天明
sdn Matsudaira Sadanobu | 松平定信
mnk Menashi–Kunashir rebellion | 國後、目梨之戰
hys Hayashi Shihei | 林子平
lax Adam Laxman | 拉克斯曼
rez Nikolai Rezanov | 列扎諾夫
gol Golovnin Incident | 戈洛夫寧事件
pha HMS Phaeton (1782) | 費頓號事件
inx Inō Tadataka | 伊能忠敬
mmr Mamiya Rinzō | 間宮林藏
edi Edict to Repel Foreign Vessels | 異國船驅逐令
sbd Philipp Franz von Siebold | 西博德
hok Hokusai | 葛飾北齋
tpf Tenpō famine | 天保大饑饉
osh Ōshio Heihachirō | 大鹽平八郎
mor Morrison incident | 莫里森號事件
tpr Tenpō Reforms | 天保改革
mzn Mizuno Tadakuni | 水野忠邦
zus Zusho Hirosato | 調所廣鄉
mur Murata Seifū | 村田清風
mnj Nakahama Manjirō | 中濱萬次郎
hz6 https://zh.wikisource.org/wiki/${encodeURIComponent('日本國志/卷六')} | Treatise on Japan, vol. 6 (relations with China) | 黃遵憲《日本國志》卷六・鄰交志
hz7 https://zh.wikisource.org/wiki/${encodeURIComponent('日本國志/卷七')} | Treatise on Japan, vol. 7 (relations with the West) | 黃遵憲《日本國志》卷七・鄰交志
mshi https://zh.wikisource.org/wiki/${encodeURIComponent('明史/卷323')} | History of Ming, vol. 323 (Ryukyu) | 《明史》卷三百二十三・琉球傳`);
const HZ=(n,say,zh,en)=>W(['Treatise on Japan','《日本國志》'],['Huang Zunxian, 1887','黃遵憲，1887 年成書'],say,zh,en,ws('日本國志/卷'+n));
E('ryukyu1609','found',{y:1609,m:5},'shuri','satsuma ryukyu','shonei','ryi mshi',['Satsuma takes Ryukyu','薩摩入侵琉球'],['The king of Ryukyu has ignored demands to send thanks to the new shogun. With Ieyasu\'s permission the Shimazu land 3,000 men, and Shuri falls in weeks. Shō Nei is taken to Japan. The kingdom survives, paying tribute to China as before and obeying Satsuma in secret. Satsuma keeps the Amami islands for itself.','琉球王對遣使答謝新將軍的要求置之不理。島津氏得到家康允許，派三千人渡海，幾週內攻下首里，把尚寧王帶回日本。琉球王國保留下來，表面上照舊向中國朝貢，暗中聽命於薩摩；奄美群島則直接歸薩摩所有。'],{r:[R('satsuma',['The Satsuma fleet','薩摩艦隊'],'kagoshima 30.0,129.9 28.4,129.6 27.5,128.6 shuri')],set:'satsuma:amamiR',works:[W(['History of Ming','《明史》'],['Zhang Tingyu and others, 1739','張廷玉等，1739 年'],['The news as it reached China, dated three years late.','傳到中國的消息，繫年晚了三年。'],'日本果以勁兵三千入其國，擄其王，遷其宗器，大掠而去','Japan did indeed enter the country with three thousand picked troops, seized its king, carried off its royal treasures and left after great plunder.',ws('明史/卷323'))]});
E('adams1613','found',[1609,1613],'hirado','west tokugawa','adams ieyasu','wad dej edx',['The English samurai','三浦按針'],['Ieyasu wants trade without missionaries. His adviser is Will Adams, a shipwrecked English pilot whom he has made a samurai. The Dutch open a trading post at Hirado in 1609 and the English in 1613. Both are Protestants, and tell him what they think of Portugal and Spain.','家康想做生意，但不想要傳教士。他的顧問是漂流而來的英國領航員亞當斯，已被封為武士。荷蘭人 1609 年、英國人 1613 年先後在平戶設立商館。他們都是新教徒，樂於告訴家康葡萄牙與西班牙有多危險。'],{r:[R('west',['Dutch and English ships','荷蘭與英國商船'],'28.6,126.4 32.3,128.6 hirado')]});
E('hasekura1613','found',{y:1613,m:10,d:28,y2:1620},'tsukinoura','other west','hasekura','hsk hz7',['An embassy to the Pope','支倉常長出使羅馬'],['Date Masamune of Sendai builds a ship and sends a retainer across the Pacific to Mexico, Spain and Rome to ask for trade. Hasekura is baptised in Madrid and meets the Pope. While he is away, Japan bans Christianity. He comes home in 1620 with nothing.','仙台的伊達政宗造了一艘大船，派家臣橫越太平洋，經墨西哥、西班牙到羅馬請求通商。支倉常長在馬德里受洗，並謁見教宗。但在他離國期間，日本已經禁教；1620 年回國時一無所成。'],{r:[R('other','hasekura','tsukinoura 38.5,144.5 38.8,149.5')],works:[HZ('七',['On Hasekura\'s voyage.','談支倉出使。'],'日本人之至歐洲以是為始','This was the first time Japanese reached Europe.')],unc:['Huang was not quite right: four boys sent by Christian lords of Kyushu had already visited Rome in 1585.','黃遵憲這句話不完全正確：九州天主教大名派出的四名少年使節，早在 1585 年就到過羅馬。']});
E('osaka1615','found',{y:1615,m:6},'osaka','tokugawa toyotomi','ieyasu hidetada','osk bsh',['One castle, one law','大坂落城與武家諸法度'],['Osaka Castle burns and the Toyotomi line ends. Within weeks the shogunate issues laws for the warrior houses: no new castles, no repairs without leave, no marriages without permission. Ieyasu dies the next year and is worshipped as a god at Nikkō.','大坂城陷落，豐臣氏滅亡。幾週後幕府頒布〈武家諸法度〉：不准築新城，修城要先獲准，大名聯姻也要批准。家康隔年去世，後來在日光被奉為神明。'],{r:[R('tokugawa','ieyasu','kyoto osaka')],set:'tokugawa:osakaR'});
E('kii1619','found',{y:1619},'hiroshima','tokugawa other','hidetada','fkm yrn bsh',['The price of a repaired wall','福島正則改易'],['Fukushima Masanori mends flood damage to Hiroshima Castle without proper leave. He once helped Ieyasu win at Sekigahara, and still he loses his domain. The Asano move from Kii to Hiroshima, and Ieyasu\'s son Yorinobu gets Kii. The shogunate moves lords about like chess pieces.','福島正則修補被洪水沖壞的廣島城牆，卻沒有完成申請手續。他雖是關原之戰的功臣，仍遭沒收領地。淺野家從紀伊移封廣島，家康之子德川賴宣入主紀伊。幕府調動大名，就像移動棋子。'],{r:[R('other',['The Asano move to Hiroshima','淺野家移封廣島'],'34.23,135.17 34.3,133.8 hiroshima')],set:'tokugawa:kii'});
E('martyrs1622','found',{y:1622,m:9,d:10},'nagasaki','tokugawa west people','hidetada','gen hz7',['Fifty-five on one hill','元和大殉教'],['After two priests are found hidden on a merchant ship, 55 Christians, foreign and Japanese, are burned or beheaded together in Nagasaki. Officials later make suspects tread on holy images. Believers go underground, and some keep the faith in secret for 250 years.','一艘商船被查出偷載兩名傳教士後，長崎有 55 名外國與日本信徒同時被火刑或斬首。後來官府要嫌疑者踩踏聖像。信徒轉入地下，有些家族祕密守住信仰兩百五十年。'],{});
E('sankin1635','found',{y:1632,y2:1635},'edoc','tokugawa other','iemitsu','snk kkr bsh',['Every other year in Edo','參勤交代'],['Iemitsu boasts that he was born a shogun. In 1632 he takes Kumamoto from the Katō, moves the Hosokawa there and puts a trusted family in Kokura, the gate to Kyushu. From 1635 the outside lords must live every other year in Edo and leave their wives and heirs there. The roads and inns fill up; the lords\' purses empty.','家光是「生來就是將軍」的一代。1632 年他沒收加藤家的熊本，移封細川家過去，把九州門戶小倉交給親信。1635 年起，外樣大名必須隔年住在江戶，妻子與繼承人則長住江戶。街道與旅店因此繁榮，大名的荷包則越來越空。'],{r:[R('other',['A western lord\'s procession','西國大名的行列'],'hiroshima osaka kyoto 35.0,137.0 sunpu edoc')],set:'tokugawa:kokuraR'});
E('shimabara1637','found',{y:1637,m:12,d:17},'shimabara','rebels other','shiro','shb hz7',['Starved and taxed','島原之亂爆發'],['Lord Matsukura has built a grand castle on crushing taxes in a land where harvests fail and Christians are tortured. Peasants kill a magistrate. Masterless samurai join, and a boy of about sixteen, Amakusa Shirō, becomes their banner. They besiege two castles but take neither.','松倉氏在歉收的土地上橫徵暴斂，興建壯麗的城堡，又殘酷迫害天主教徒。農民殺死代官起事，浪人加入，約十六歲的少年天草四郎成為旗幟。他們圍攻兩座城，但都沒有攻下。'],{grp:'shima',r:[R('rebels',['Amakusa rebels','天草的起事者'],'32.45,130.15 tomioka 32.6,130.15 shimabara')],set:'rebels:shimabarar',unc:['The shogunate called it a Christian revolt. Most historians now stress tax and hunger, with faith holding the rebels together.','幕府稱之為天主教徒叛亂；現今多數史家強調苛稅與饑荒才是主因，信仰則讓眾人團結。']});
E('hara1638','found',{y:1638,m:4,d:15},'hara','tokugawa rebels west','nobutsuna shiro','shb hz7',['Hara Castle','原城陷落'],['Some 30,000 rebels hold a ruined castle by the sea against more than 125,000 troops. The first commander is killed; the Dutch are asked to shell the walls. When food runs out the castle is stormed, and nearly everyone inside is killed. Matsukura is beheaded for misrule, and a vassal of the Tokugawa gets Shimabara.','約三萬名起事者據守海邊廢城，對抗十二萬五千多名大軍。第一任主將戰死，幕府甚至請荷蘭人開砲。守軍斷糧後，原城被攻破，城內幾乎無人生還。松倉以苛政之罪斬首，島原改由德川譜代大名接管。'],{grp:'shima',r:[R('tokugawa','nobutsuna','33.25,130.5 32.95,130.35 shimabara hara'),R('west',['The Dutch ship De Ryp','荷蘭船德萊普號'],'hirado 32.7,129.5 32.45,130.15 hara')],set:'tokugawa:shimabarar',works:[HZ('七',['On the fall of the castle.','記城破之日。'],'斬首四萬，無一降者','Forty thousand heads were cut off, and not one surrendered.')],unc:['Counts of the dead inside range from about 27,000 to 40,000. One man, the painter Yamada Emosaku, is known to have survived; he had been in touch with the besiegers.','城內死者的說法從兩萬七千到四萬不等。已知生還的有畫師山田右衛門作，他曾暗通攻城軍。']});
E('sakoku1639','found',{y:1639,y2:1641},'nagasaki','tokugawa west','iemitsu','skk dej hz7',['The closed country','鎖國'],['Since 1635 no Japanese may go abroad or, having gone, come back. In 1639 the Portuguese are expelled; envoys who return in 1640 to plead are executed. In 1641 the Dutch are moved to Dejima, a fan-shaped island one can cross in minutes. Doors stay ajar in four places: Nagasaki, Tsushima, Satsuma and Matsumae.','1635 年起，日本人不准出國，在外者也不准回來。1639 年葡萄牙人被驅逐，隔年回來求情的使者遭處死。1641 年，荷蘭人被遷到幾分鐘就能走完的扇形小島出島。國門並未全關，還留著長崎、對馬、薩摩、松前四個口。'],{r:[R('west',['The Dutch move to Dejima','荷蘭商館遷往出島'],'hirado 32.95,129.4 nagasaki')],works:[HZ('七',['Written in 1887, looking back.','1887 年成書時的回顧。'],'獨中間鎖港二百餘載。當此之時歐洲諸國狼吞虎噬，弱肉強食，每閱一戰，國步日進','For more than two hundred years between, the ports were shut. All that time the nations of Europe tore at one another like wolves and tigers, and with every war they grew stronger.')],unc:['The word sakoku was coined only in 1801. Many historians now speak of controlled rather than closed borders, because trade with China, Korea and Ryukyu went on.','「鎖國」一詞 1801 年才出現。由於與中國、朝鮮、琉球的往來並未中斷，許多史家認為稱為「管制」比「封閉」更準確。']});
E('famine1642','found',[1640,1643],'edoc','people tokugawa','iemitsu hoshina','kfm azd',['The Kan\'ei famine','寬永大饑饉'],['Cattle plague, bad weather and heavy dues bring the worst hunger the regime has seen; 50,000 to 100,000 die. The shogunate tells lords to stop squeezing peasants and forbids the sale of farmland. In 1643 it gives troubled Aizu to Iemitsu\'s able half-brother, Hoshina Masayuki.','牛疫、惡劣天候與沉重賦役，造成幕府成立以來最嚴重的饑荒，五萬到十萬人餓死。幕府要求大名不可過度壓榨，並禁止買賣田地。1643 年，內亂不斷的會津改由家光能幹的異母弟保科正之接掌。'],{set:'tokugawa:aizuR'});
E('ming1646','found',{y:1645,y2:1649},'nagasaki','ming tokugawa','iemitsu','hz6 hmd',['The Ming ask for help','南明乞師'],['The Manchus have taken China. Zheng Zhilong, whose son was born in Hirado, and other Ming loyalists send envoys to beg for Japanese troops. Some councillors are eager. Yorinobu of Kii is not, and when news comes that Zheng has surrendered, the matter is dropped. In 1649 another Tokugawa relative is posted in the west, at Hamada.','滿清入主中原。兒子生於平戶的鄭芝龍與其他南明將領遣使求援，請日本出兵。幕閣有人躍躍欲試，紀伊的德川賴宣反對；聽說鄭芝龍已降清後，此事作罷。1649 年，幕府又把德川一族的松平氏安置到西部的濱田。'],{r:[R('ming',['Envoys from Fujian','福建來的使者'],'26.4,121.0 30.0,126.0 nagasaki')],set:'tokugawa:hamadaR',works:[HZ('六',['Tokugawa Yorinobu\'s advice in council.','德川賴宣在會議上的建言。'],'援而有功，無益於國；倘若無功，匪翅辱國，結怨強鄰，實貽後患，勿援為便','If we help and succeed, our country gains nothing. If we fail, we not only shame it but make an enemy of a strong neighbour and store up trouble. Better not to help.')]});
E('keian1651','found',{y:1651,m:9},'sunpu','people tokugawa','yui','kei',['The plot of the masterless','慶安之變'],['Confiscated domains have thrown tens of thousands of samurai out of work. When Iemitsu dies and a child succeeds him, Yui Shōsetsu plans to blow up the powder store in Edo and seize Sunpu. An informer ends it, and Yui kills himself. The council draws the right lesson and stops abolishing houses for want of an heir.','大名遭改易，數萬武士淪為浪人。家光去世、幼子繼位時，由井正雪密謀炸毀江戶火藥庫並奪取駿府。計畫走漏，他在駿府自盡。幕閣記取教訓，放寬沒有子嗣就廢藩的規定。'],{r:[R('people','yui','edoc 35.3,139.2 sunpu')]});
E('fire1657','calm',{y:1657,m:3,d:2},'edoc','people tokugawa','hoshina nobutsuna','mei',['The long-sleeves fire','明曆大火'],['A gale carries fire through a city of wood and paper for three days. Over half of Edo burns, including the castle keep, and perhaps 100,000 people die. Hoshina opens the treasury to feed survivors and decides that the keep need not be rebuilt. It never is.','狂風中，大火在木與紙的城市燒了三天。江戶過半化為灰燼，天守閣也燒毀，死者可能多達十萬。保科正之打開金庫賑災，並主張不必重建天守，江戶城從此沒有天守閣。'],{unc:['A famous tale blames a cursed long-sleeved kimono that a priest tried to burn. It is a later legend; the true cause is unknown.','著名的傳說稱，僧人焚燒受詛咒的振袖和服而引發大火。這是後世傳說，真正起因不明。']});
E('shakushain1669','calm',{y:1669},'shibuchari','ainu other','shaku','shk',['Shakushain\'s war','沙牟奢允之戰'],['The Matsumae have forced bad prices on the Ainu and fished out their rivers. Shakushain, who has just fought a rival chief, calls all Ainu to rise, and they kill Japanese along both coasts. The Matsumae invite him to a peace feast and murder him there. Trade then goes on under Japanese terms.','松前藩壓低交易價格，又過度捕撈愛努人的河川。剛與鄰近首領交戰的沙牟奢允號召各地愛努人起事，在東西海岸襲擊和人。松前藩以和談為名設宴，席間將他殺害。此後交易條件完全由和人決定。'],{r:[R('ainu','shaku','shibuchari 42.5,141.4 42.5,140.5'),R('other',['Matsumae troops','松前藩兵'],'matsumae 42.15,140.35 42.5,140.45')]});
E('mito1672','calm',[1657,1672],'mitoc','scholar tokugawa','mitsukuni','dns hz6',['A history that outlives its lord','《大日本史》'],['Tokugawa Mitsukuni begins a history of Japan in classical Chinese. The Ming refugee scholar Zhu Shunshui teaches him. The work puts the emperors at the centre and shoguns in the lesser biographies. It is finished only in 1906, but its ideas feed the movement that will bring his own family down.','德川光圀開始用漢文編修日本史，並拜流亡的明朝學者朱舜水為師。這部書以天皇為中心，將軍只列入列傳。全書直到 1906 年才完成，但其中的尊王思想，日後助長了推翻德川家的運動。'],{works:[HZ('三',['On what the book was quietly saying.','談這部書的弦外之音。'],'親藩源光國始編《大日本史》，立將軍傳、家臣傳，以隱寓斥武門、尊王室之意','A lord of the shogun\'s own family, Mitsukuni, began the History of Great Japan. By placing the shoguns among the biographies he quietly rebuked the warrior houses and honoured the throne.')]});
E('dogs1687','calm',{y:1687,y2:1709},'edoc','tokugawa people','tsunayoshi','tsy',['The Dog Shogun','生類憐憫令'],['Tsunayoshi loves Confucian lectures and orders his people to be kind to living things, dogs above all. Tens of thousands of strays are kept at public cost, and people are punished for cruelty. The laws are scrapped days after he dies.','綱吉熱愛儒學，又下令善待生靈，尤其是狗。官府出錢收容數萬隻流浪犬，虐待動物者受到懲罰。他一去世，這些法令幾天內就被廢除。'],{unc:['Older books call him half mad. Recent historians point out that the same laws protected abandoned babies, the sick and prisoners, and that most hostile stories come from samurai who disliked him.','舊說把他寫成昏君。近年研究指出，同一批法令也保護棄嬰、病人與囚犯，而許多惡評來自討厭他的武士。']});
E('basho1689','calm',{y:1689,m:5,d:16},'hiraizumi','scholar','basho','bas okh',['The narrow road','奧之細道'],['The poet Bashō sells his hut and walks north with one companion. For five months he follows places from old poems: the ruined halls of Hiraizumi, the rough sea by Sado. The little book he makes of it is still read by every Japanese schoolchild.','詩人松尾芭蕉賣掉草庵，與弟子曾良步行北上。約五個月間，他尋訪古詩裡的地名：平泉的荒草舊跡、佐渡外的驚濤駭浪。這本薄薄的遊記，至今仍是日本學生必讀的作品。'],{r:[R('scholar','basho','edoc nikko sendaic hiraizumi 38.72,139.85 izumozaki 36.56,136.65 ogaki')],works:[W(['The Narrow Road to the Deep North','《奧之細道》'],['Matsuo Bashō, 1702','松尾芭蕉，1702 年刊行'],['He writes that every day is a journey, and the journey itself is home.','他在書中寫道，每一天都是旅程，旅途本身就是家。'],null,null,'https://en.wikipedia.org/wiki/Oku_no_Hosomichi')]});
E('ako1701','calm',{y:1701,m:4,d:21},'edoc','tokugawa people','tsunayoshi oishi','r47',['A sword drawn in the castle','松之廊下'],['Imperial envoys are due that day. Asano, lord of Akō, slashes at the court official Kira in a corridor of Edo Castle, crying of an old grudge, and only wounds him. He must cut himself open before evening; his domain is confiscated. Kira is not punished. More than 300 retainers become rōnin.','那天正要接待天皇的使者。赤穗藩主淺野長矩在江戶城走廊拔刀砍傷吉良義央，口稱舊怨。他當天就被命切腹，領地沒收，吉良卻未受處分。三百多名家臣淪為浪人。'],{grp:'ako',r:[R('people',['The news rides to Akō','快馬報信'],'edoc sunpu 35.0,137.0 kyoto ako')],unc:['Why he did it was never recorded. That Kira insulted him because he offered no bribe comes from later accounts and plays.','他為何動手，當時沒有留下說明。吉良因收不到賄賂而羞辱他，是後來的記述與戲劇所說。']});
E('ako1703','calm',{y:1703,m:1,d:31},'edoc','people tokugawa','oishi','r47 chu',['The forty-seven','四十七浪士'],['For nearly two years Ōishi pretends to have given up. On a winter night his band breaks into Kira\'s mansion, kills him and carries his head across the city to their lord\'s grave. The government is torn between the law and loyalty. It lets them die with honour: 46 cut themselves open in one day.','近兩年間，大石良雄裝作放棄復仇。一個冬夜，他率眾攻入吉良宅邸，殺死吉良，提著首級穿過江戶，供在主君墓前。幕府在法律與忠義之間為難，最後讓他們有尊嚴地死去：46 人同日切腹。'],{grp:'ako',works:[W(['Kanadehon Chūshingura','《假名手本忠臣藏》'],['Takeda Izumo and others, 1748','竹田出雲等，1748 年'],['The puppet play moves the story to the 1300s to escape the censors, and turns it into the national legend of loyalty.','這齣人形淨瑠璃為避開審查，把時代改到十四世紀，讓此事成為日本忠義傳說的代表。'],null,null,'https://en.wikipedia.org/wiki/Ch%C5%ABshingura')]});
E('fuji1707','calm',{y:1707,m:12,d:16},'fuji','people tokugawa','tsunayoshi','q03 q07 hoe',['Earthquake, wave and fire','地震、海嘯與富士山噴發'],['In December 1703 a great earthquake and tsunami strike the Kantō. On 28 October 1707 the whole southern coast ruptures at once, with a magnitude of about 8.6. Forty-nine days later Mount Fuji explodes and ash falls on Edo. It has not erupted since.','1703 年底，關東發生大地震與海嘯。1707 年十月二十八日，整條南海海溝同時斷裂，規模約 8.6。四十九天後富士山爆發，火山灰飄落江戶。這是富士山至今最後一次噴發。'],{zoom:[5,8]});
E('korea1711','calm',{y:1711},'tsushima','ming tokugawa','hakuseki','jmj hak',['What to call the shogun','朝鮮通信使與新井白石'],['Every new shogun is greeted by some 400 Korean envoys, and crowds line the roads to see them. In 1711 the scholar Hakuseki cuts the cost and insists that the shogun be called King of Japan. Both courts are offended, and the next shogun goes back to the old way.','每逢新將軍上任，朝鮮就派約四百人的使團前來祝賀，沿途萬人空巷。1711 年，新井白石削減接待費用，並堅持稱將軍為「日本國王」。雙方都有人不滿，下一任將軍便恢復舊制。'],{r:[R('ming',['The Joseon embassy','朝鮮通信使'],'tsushima 33.95,130.94 34.3,133.2 osaka kyoto sunpu edoc')]});
E('chikamatsu1715','calm',{y:1715},'osaka','scholar people','chikamatsu','chk edx',['The floating world','町人文化與近松'],['Osaka stores the nation\'s rice, and its merchants, lowest in rank, are the richest men in the land. They spend on theatre, prints and novels. Chikamatsu writes for puppets: lovers who die together, and a smash hit about Coxinga, the half-Japanese hero who took Taiwan.','大坂是全國米糧集散地，身分最低的商人成了最有錢的人，把錢花在戲劇、版畫與小說上。近松門左衛門為人偶寫戲，有殉情的戀人，也有轟動一時的《國性爺合戰》，主角正是有一半日本血統、攻取臺灣的鄭成功。'],{works:[W(['The Battles of Coxinga','《國性爺合戰》'],['Chikamatsu Monzaemon, 1715','近松門左衛門，1715 年'],['A fantasy in which the hero tames a tiger and restores the Ming. The real Zheng Chenggong never did.','劇中主角馴服猛虎、復興明朝，是與史實不同的幻想劇。'],null,null,'https://en.wikipedia.org/wiki/Chikamatsu_Monzaemon')]});
E('kyoho1716','reform',{y:1716,y2:1745},'edoc','tokugawa people','yoshimune','kyr hz7',['The rice shogun','享保改革'],['The main line has died out, and Yoshimune comes from Kii. He eats plain food, opens a box for petitions, raises taxes, supports sweet potatoes and lets in Western books that do not mention Christ. The treasury fills. So do the lists of peasant protests.','德川宗家絕嗣，吉宗由紀伊入繼將軍。他生活儉樸，設意見箱，提高年貢，推廣甘藷，並准許進口與基督教無關的西洋書籍。國庫充實了，農民抗爭也跟著增加。'],{r:[R('tokugawa','yoshimune','34.23,135.17 kyoto 35.0,137.0 edoc')]});
E('locust1732','reform',{y:1732,y2:1733},'hagi','people tokugawa','yoshimune','kyf',['Insects over the west','享保大饑饉'],['Two months of rain, then clouds of insects, destroy the rice around the Inland Sea. Reports list some 12,000 dead; other counts reach 169,000. Edo sees its first rice riot in 1733, when a crowd wrecks the shop of a dealer accused of hoarding.','連下兩個月的雨，接著鋪天蓋地的害蟲吃光瀨戶內海周邊的稻子。各藩上報約一萬兩千人死亡，另有高達十六萬九千的數字。1733 年江戶發生第一次搗毀米商的暴動。'],{zoom:[4,6]});
E('wave1771','reform',{y:1771,m:4,d:24},'ishigaki','ryukyu people','','yae',['The Meiwa wave','明和大海嘯'],['A quake off Ishigaki sends a giant wave over the southern islands of Ryukyu. Records list 8,439 dead there and 2,548 on Miyako. Fields are salted, famine follows, and the islands take more than a century to recover, while still paying a head tax.','石垣島外海的地震引發巨浪，淹沒琉球南部島嶼。紀錄記載石垣島死亡 8,439 人，宮古島 2,548 人。田地鹽化，饑荒接踵而來，居民仍須繳納人頭稅，人口過了一個多世紀才恢復。']);
E('anatomy1774','reform',{y:1771,y2:1774},'edoc','scholar west','genpaku','kts dej',['A new book of the body','《解體新書》'],['Two doctors watch the dissection of an executed criminal with a Dutch anatomy book in hand. Every picture is right, and what they were taught is wrong. Hardly able to read Dutch, they spend three years working out the words. "Dutch learning" has begun.','兩位醫師帶著荷蘭解剖書，觀看死刑犯的解剖，發現書中圖畫完全正確，自己所學卻是錯的。他們幾乎不懂荷蘭文，花了三年逐字推敲翻譯。「蘭學」就此興起。'],{r:[R('scholar',['Dutch books travel to Edo','荷蘭書籍傳入江戶'],'nagasaki osaka kyoto edoc',true)]});
E('tanuma1772','reform',[1772,1786],'edoc','tokugawa people','tanuma','tnm',['Money talks','田沼時代'],['Tanuma Okitsugu sees that wealth lies in trade, not rice. He sells licences to merchant guilds, exports copper and thinks of opening Ezo. Gifts pile up at his door. His son is cut down inside the castle in 1784, and when the shogun dies in 1786 he falls.','田沼意次看出財富在商業而不在稻米。他出售同業公會的特許、出口銅、甚至考慮開發蝦夷地，門前送禮的人絡繹不絕。1784 年兒子在江戶城內被砍死，1786 年將軍一死，他也隨即垮台。'],{unc:['He was long the model of a corrupt minister. Many historians now see a practical reformer smeared by the rivals who followed him.','他長期被視為貪腐的代表；如今不少史家認為他是務實的改革者，名聲則遭後繼的政敵抹黑。']});
E('asama1783','reform',{y:1783,m:8},'asama','people tokugawa','tanuma','tmf tme',['Ash and hunger','淺間山噴發與天明大饑饉'],['The north is already cold and wet when Mount Asama erupts, burying villages. In the Tōhoku domains people eat dogs, roots and, it is said, the dead, while some lords go on shipping rice to Osaka to pay debts. Japan\'s population falls by more than 920,000 in six years.','東北原本就低溫多雨，淺間山又在此時大爆發，掩埋了村莊。東北各藩的百姓吃狗、挖草根，據說還有人吃屍體，有些藩卻照樣把米運到大坂還債。六年間，全國人口減少超過九十二萬。'],{r:[R('people',['Refugees leave the north-east','東北的逃荒者'],'40.6,140.5 39.7,141.1 sendaic edoc',true)]});
E('kansei1787','reform',{y:1787,m:6,y2:1793},'edoc','tokugawa people','sadanobu','sdn edx',['Thrift by order','寬政改革'],['In June 1787 crowds smash rice shops in Edo and Osaka for days. The new chief councillor, Matsudaira Sadanobu, whose own domain is said to have let no one starve, makes villages store grain, cancels samurai debts and censors books. People say the clean stream has no fish and miss muddy Tanuma.','1787 年六月，江戶與大坂的群眾連日搗毀米店。新任首席老中松平定信，據說在自己的藩裡沒讓一人餓死。他命各地儲糧、免除武士債務、審查出版。百姓說水太清則無魚，反而懷念起混濁的田沼。'],{zoom:[4,6]});
E('kunashiri1789','reform',{y:1789,m:5},'kunashiri','ainu other people','','mnk',['The last Ainu rising','國後、目梨之戰'],['A merchant has leased the eastern fisheries and works the Ainu so hard that they cannot store food for winter. In May they kill 71 Japanese. Elders persuade them to give up, and 37 are executed. In Edo, men begin to ask what would happen if the Ainu turned to Russia.','承包東部漁場的商人強迫愛努人過度勞動，讓他們來不及儲存過冬食物。五月，愛努人殺死 71 名和人。長老勸他們投降，37 人遭處決。江戶開始有人擔心：如果愛努人投向俄國怎麼辦？'],{r:[R('other',['260 Matsumae soldiers','松前藩兵 260 人'],'matsumae 42.2,141.5 42.0,143.3 42.95,144.4 nemuro')]});
E('laxman1792','ships',{y:1792,m:10,d:9},'nemuro','russia tokugawa people scholar','laxman kodayu shihei sadanobu','lax hys hz7',['Castaways from Russia','拉克斯曼來航'],['For decades Russians hunting furs have moved down the Kurils. Now one brings home the castaway Kōdayū and asks for trade. That same year the shogunate has punished Hayashi Shihei for warning that Japan has no coastal defences. Sadanobu politely sends the Russians away with a pass for Nagasaki.','幾十年來，俄國的毛皮獵人沿千島群島逐步南下。這時俄國使者送回漂流民光太夫，並要求通商。就在同一年，林子平才因警告日本毫無海防而受罰。松平定信客氣地打發俄國人離開，給了一張可到長崎的憑證。'],{r:[R('russia','laxman','48.0,149.0 44.6,146.4 nemuro 42.0,143.6 hakodate')],set:'russia:kurilN',works:[HZ('七',['Summing up Hayashi\'s warning: a Russian could sail to Edo as easily as anywhere.','轉述林子平的警告。'],'自江戶日本橋抵于歐羅巴列國，一水相通','From Nihonbashi in Edo to the nations of Europe it is all one water.')]});
E('ezo1799','ships',{y:1799,y2:1802},'hakodate','tokugawa ainu scholar','ino kahei','hz7 inx',['The shogunate goes north','幕府直轄東蝦夷地'],['Alarmed by the Russians, the shogunate takes eastern Ezo and the southern Kurils out of Matsumae\'s hands. The merchant Kahei opens a sea route to Etorofu. In 1800 a retired sake brewer of 55, Inō Tadataka, starts to measure the coast, counting his own steps.','幕府警覺俄國逼近，把東蝦夷地與南千島從松前藩手中收歸直轄。商人高田屋嘉兵衛開闢往擇捉島的航路。1800 年，五十五歲的退休釀酒商伊能忠敬開始數著自己的步伐測量海岸。'],{r:[R('scholar','ino','edoc sendaic 40.8,141.2 hakodate 42.0,143.2 nemuro'),R('people','kahei','hakodate 41.7,143.5 kunashiri etorofu')],set:'tokugawa:ezoEr,kurilS',unc:['Huang dates the formal takeover to 1802; the first, provisional step was in 1799.','《日本國志》把正式收歸官地記在 1802 年；1799 年先是暫時代管。']});
E('rezanov1804','ships',{y:1804,m:10,y2:1805},'nagasaki','russia tokugawa','rezanov','rez hz7',['Six months of waiting','列扎諾夫的長崎之行'],['Rezanov arrives with Laxman\'s pass and a letter from the tsar. He is kept waiting for half a year, much of it behind a bamboo fence. The answer is no: Japan trades with China, Korea, Ryukyu and the Dutch, and wants nobody else. He leaves furious.','列扎諾夫帶著當年的憑證與沙皇國書來到長崎，被晾了半年，大半時間關在竹籬笆內。答覆是拒絕：日本只和中國、朝鮮、琉球、荷蘭往來，不要其他國家。他憤怒離去。'],{r:[R('russia','rezanov','31.0,133.5 31.0,129.6 nagasaki')]});
E('raids1807','ships',{y:1806,y2:1807},'etorofu','russia tokugawa','','gol hz7',['Raids in the north','俄國人襲擊擇捉島'],['Two of Rezanov\'s officers, acting without the tsar\'s orders, burn Japanese posts on Sakhalin and Etorofu. The garrison at Shana runs. The shock is enormous: the shogunate takes over all of Ezo from Matsumae and marches in troops from the northern domains, many of whom die of cold and scurvy.','列扎諾夫的兩名部下未奉沙皇之命，擅自焚燒日本在樺太與擇捉島的據點，紗那守軍潰逃。舉國震動，幕府把蝦夷地全部收歸直轄，調東北各藩兵力駐守，許多人死於嚴寒與壞血病。'],{r:[R('russia',['Khvostov and Davydov','赫沃斯托夫與達維多夫'],'47.6,149.8 45.6,148.6 etorofu'),R('tokugawa',['Troops from the north-east','東北各藩兵'],'sendaic 40.8,141.2 hakodate soya')],set:'tokugawa:ezoR,ezoWr'});
E('phaeton1808','ships',{y:1808,m:10,d:4},'nagasaki','west tokugawa','','pha hz7',['The Phaeton','費頓號事件'],['Napoleon\'s war reaches Japan. A British frigate enters Nagasaki under a false Dutch flag, seizes two Dutchmen and threatens to burn every ship unless it gets food and water. Saga, which should have a thousand guards on duty, has about a hundred. The magistrate gives in, and that night kills himself.','拿破崙戰爭波及日本。英國軍艦懸掛假的荷蘭旗駛入長崎，擄走兩名荷蘭人，揚言不給糧水就燒光港內船隻。負責守備的佐賀藩擅自減少駐軍，根本無力抵抗。長崎奉行只好屈服，事後切腹謝罪。'],{r:[R('west',['HMS Phaeton','英艦費頓號'],'30.8,127.4 32.4,129.3 nagasaki')],works:[HZ('七',['On the magistrate, Matsudaira Yasuhide.','記長崎奉行松平康英。'],'康英恨失機，上表自劾，屠腹以謝罪','Yasuhide, bitter at having missed his chance, sent up a report accusing himself and cut open his belly in apology.')]});
E('golovnin1811','ships',{y:1811,m:7,y2:1813},'kunashiri','russia tokugawa people','golovnin kahei','gol hz7',['Prisoner for prisoner','戈洛夫寧事件'],['Captain Golovnin lands on Kunashiri for water and is seized in revenge for the raids. The Russians capture the merchant Kahei. Held in Kamchatka, he learns some Russian and explains to both sides what the other wants. After an apology for the raids, Golovnin goes free in 1813.','俄國艦長戈洛夫寧在國後島上岸取水時，日方為報復先前的襲擊而將他逮捕。俄國人則抓走商人高田屋嘉兵衛。嘉兵衛在堪察加學了些俄語，向雙方解釋彼此的用意。俄方為襲擊道歉後，戈洛夫寧在 1813 年獲釋。'],{r:[R('russia','golovnin','46.5,150.5 45.2,148.6 kunashiri'),R('tokugawa',['Golovnin taken to prison','押往箱館與松前'],'kunashiri nemuro 42.2,143.0 hakodate matsumae')]});
E('map1821','ships',{y:1821},'edoc','scholar tokugawa other','ino mamiya','inx mmr hz7',['The map of Japan','伊能圖完成'],['Inō spent 3,736 days walking and died in 1818; his friends hid the death until the map was done. His pupil Mamiya Rinzō had crossed from Sakhalin to the Amur and shown the Japanese that Sakhalin is an island. The Russian scare has passed, and Ezo is handed back to Matsumae.','伊能忠敬測量了 3,736 天，1818 年去世後，弟子隱瞞死訊直到地圖完成。曾向他學測量的間宮林藏渡海到黑龍江口，證實樺太是一座島。俄國的威脅緩和，幕府把蝦夷地還給松前藩。'],{r:[R('scholar','mamiya','matsumae soya 47.0,142.0 49.4,142.2')],set:'other:ezoR ainu:ezoWr,ezoEr,kurilS'});
E('expel1825','ships',{y:1825},'uraga','tokugawa west','','edi hz7',['Shoot without a second thought','異國船驅逐令'],['British and American whalers now land for water; at one island in Satsuma sailors steal cattle and one is shot. The shogunate orders every coast to fire on any Western ship on sight.','英美捕鯨船頻頻靠岸取水；在薩摩的寶島，船員搶奪耕牛，一人被射殺。幕府下令，各地海岸一見西洋船就立刻開砲。'],{works:[HZ('七',['The shogun\'s order.','將軍的命令。'],'蕃船至沿海地則發炮急擊，敢私給蕃船用物者，嚴戮無赦','When a barbarian ship comes to the coast, open fire at once. Whoever dares to supply such a ship in private shall be put to death without mercy.')]});
E('siebold1828','ships',{y:1828,y2:1829},'nagasaki','west scholar tokugawa','siebold','sbd inx',['The doctor and the map','西博德事件'],['Siebold, a German in Dutch service, teaches medicine near Nagasaki and collects everything. The court astronomer gives him a copy of Inō\'s secret map in exchange for foreign books. When it is found, the astronomer dies in prison and Siebold is expelled in 1829, leaving a daughter who becomes a doctor.','西博德是替荷蘭工作的德國人，在長崎郊外教授醫學，也到處蒐集標本。幕府天文官用機密的伊能圖向他交換外國書籍。事情敗露後，天文官死於獄中，西博德 1829 年遭驅逐；他留在日本的女兒日後成為醫師。']);
E('hokusai1831','ships',[1830,1833],'fuji','scholar','hokusai','hok',['The great wave','神奈川沖浪裏'],['Hokusai is about seventy and in debt. With a newly fashionable imported pigment, Prussian blue, he designs views of Mount Fuji. One shows boats under a claw of water. Townspeople buy it for little more than the price of a bowl of noodles; decades later it amazes Paris.','葛飾北齋年約七十，債務纏身。他用剛流行的進口顏料普魯士藍，畫出一系列富士山，其中一幅是小船在巨浪之下。江戶百姓用差不多一碗麵的價錢就能買到；幾十年後，它震撼了巴黎。']);
E('tenpo1833','ships',{y:1833,y2:1837},'sendaic','people other','','tpf',['Hungry again','天保大饑饉'],['Cold summers return. In the north whole villages take to the road; the domain of Hirosaki loses 80,000 people, more than half of them by flight. Across Japan some 200,000 to 300,000 die. Faith in the shogunate wears thin.','冷夏再次來襲。北方整村整村的人出外逃荒，弘前藩人口減少八萬，過半是逃亡。全國約二十到三十萬人死亡，百姓對幕府的信心逐漸動搖。'],{zoom:[5,7]});
E('oshio1837','ships',{y:1837,m:3,d:25},'osaka','people tokugawa','oshio','osh tpf',['The policeman\'s rebellion','大鹽平八郎之亂'],['People starve in Osaka while its officials ship rice to Edo. Ōshio, a retired police officer and Confucian teacher, sells his library to feed them, then calls peasants to punish the rich. The rising is put down within a day, but a fifth of the city burns. He dies in a fire he sets himself.','大坂餓殍遍地，官員卻把米運往江戶。退休警官、陽明學者大鹽平八郎賣掉藏書濟民，接著號召農民懲罰富商與貪官。起事一天內就被平定，但全城約五分之一燒毀。他後來在藏身處引火自焚。'],{zoom:[1.2,1.8]});
E('morrison1837','ships',{y:1837,m:7,d:30},'uraga','west tokugawa people','','mor hz7',['Guns for castaways','莫里森號事件'],['An unarmed American ship brings seven shipwrecked Japanese home. The batteries at Uraga open fire, and Kagoshima does the same. The scholars Watanabe Kazan and Takano Chōei write that this is folly, and are arrested in 1839.','一艘已卸除武裝的美國商船送七名日本漂流民回國，浦賀砲台卻開砲驅趕，到鹿兒島也一樣。學者渡邊崋山與高野長英撰文批評此舉愚昧，1839 年被捕入獄。'],{r:[R('west',['The Morrison','莫里森號'],'29.5,131.5 34.2,139.0 uraga 33.0,137.6 30.8,131.4 kagoshima')]});
E('mizuno1841','ships',{y:1841,y2:1843},'edoc','tokugawa choshu satsuma','mizuno','tpr mzn zus mur edi',['Reform, and who succeeds at it','天保改革'],['Word comes that Britain has beaten China. Mizuno Tadakuni bans luxuries, moves theatres out of town and tries to take land around Edo and Osaka; the lords refuse and he falls. The order to fire on ships is withdrawn in 1842. Satsuma and Chōshū meanwhile mend their finances, by sugar, smuggling and stretched debts. They will need the money.','英國擊敗中國的消息傳來。老中水野忠邦禁奢侈、把劇場趕出市區，又想收回江戶與大坂周邊的領地，因大名反對而垮台。1842 年撤銷見船就打的命令。薩摩與長州則靠砂糖、走私與延長還債整頓財政，這筆本錢日後大有用處。'],{zoom:[11,14]});
E('manjiro1851','ships',{y:1841,y2:1851},'tosac','people west','manjiro','mnj hz7',['The boy who came back','萬次郎歸來'],['A storm carries a fourteen-year-old fisherman to a desert island, and an American whaler saves him. He goes to school in Massachusetts, sails the world and pans gold in California to buy his way home. He lands in Ryukyu in 1851, and is soon explaining steamships and presidents to anxious officials.','十四歲的漁夫遇上暴風，漂到無人島，被美國捕鯨船救起。他在麻薩諸塞州上學、環遊世界，又到加州淘金籌措旅費。1851 年他從琉球上岸返國，不久就向焦急的官員解釋什麼是蒸汽船、什麼是總統。'],{r:[R('people',['Out to sea','漂流'],'tosac 31.5,137.5 30.5,140.3'),R('people',['Home by way of Ryukyu','經琉球返國'],'27.0,137.0 25.8,130.0 shuri 28.4,129.0 kagoshima 32.3,129.7 nagasaki tosac')]});
E('eve1853','ships',{y:1852,y2:1853},'uraga','tokugawa west','','skk hz7 edx',['The warning','黑船前夕'],['The Dutch king advised opening the country in 1844, and two American warships asked for trade in 1846. Now the Dutch report that an American fleet is on its way. The council keeps the news almost to itself. On 8 July 1853, four black ships appear off Uraga.','1844 年荷蘭國王曾勸日本開國，1846 年又有兩艘美國軍艦來要求通商。這時荷蘭人通報，美國艦隊即將前來。幕閣幾乎沒有對外透露。1853 年七月八日，四艘黑船出現在浦賀外海。'],{r:[R('west',['The American squadron','美國艦隊'],'shuri 28.5,134.5 33.8,138.9 uraga')],works:[HZ('七',['The Dutch warning of 1852.','1852 年荷蘭人的警告。'],'明年墨欲來請貿易，苟不協，將有戰事','Next year the Americans mean to come and ask for trade. If no agreement is reached, there will be war.')]});
A.intro=['After a century of war the Tokugawa gave Japan more than two hundred years without one. The price was a society where birth decided everything, lords were hostages and the sea was a wall. Behind the wall grew great cities, a lively popular culture and debts nobody could pay.','歷經百年戰亂，德川幕府給了日本兩百多年沒有內戰的日子。代價是身分決定一切、大名形同人質、大海成為高牆。高牆之內，出現了大城市、熱鬧的庶民文化，以及誰也還不清的債務。'];
A.caveats=[['Nearly 300 domains are merged into about 45 areas. Areas marked "Other lords" also contain small shogunal and Tokugawa-family lands.','將近三百個藩在圖上合併為約四十五區。標為「諸藩」的地方，其中也有幕府直轄地與德川一族的小藩。'],['Ryukyu is drawn as a kingdom although Satsuma controlled it after 1609.','1609 年後琉球受薩摩控制，圖上仍畫為王國。'],['Dates follow the Western calendar, so a few differ by weeks from Japanese accounts.','日期採西曆，與日本舊曆的說法可能相差數週。']];
A.power={title:['Who holds the land','土地由誰掌握'],body:['The frontiers hardly move for two centuries; most change is at the edges, in Ryukyu and Ezo.','兩百年間版圖幾乎不動，變化多半發生在邊緣：琉球與蝦夷地。']};
const idx=['found','calm','reform','ships'];
const D=e=>{const d=e.date;return d.y*400+(d.m||0)*32+(d.d||0)};
A.events.sort((a,b)=>idx.indexOf(a.phase||a.ph)-idx.indexOf(b.phase||b.ph)||D(a)-D(b));
