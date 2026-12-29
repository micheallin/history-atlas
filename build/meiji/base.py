"""Meiji atlas: factions, people, places, sources, helpers."""
import sys,json,subprocess
from urllib.parse import quote as q
root=sys.argv[1]
sys.path.insert(0,root+'/build')
sg=json.loads(subprocess.check_output(['node','-e',"global.window={};eval(require('fs').readFileSync(process.argv[1],'utf8'));const f=window.ATLAS_DATA.sengoku.factions;console.log(JSON.stringify({t:f.tokugawa.em.svg,s:f.shimazu.em.svg,m:f.mori.em.svg}))",root+'/data/sengoku.js']))
kiku=''.join(f'<ellipse cx="50" cy="24" rx="7.6" ry="19" transform="rotate({i*22.5} 50 50)" fill="#fbf8f1" stroke="#1d1b18" stroke-width="2.6"/>' for i in range(16))+'<circle cx="50" cy="50" r="9" fill="#fbf8f1" stroke="#1d1b18" stroke-width="3"/>'
CH=['A character, not a historical flag','以單字代表，並非歷史旗幟']
def fac(n,z,s,sz,c,em): return dict(n=[n,z],short=[s,sz],c=c,em=em)
def ch(t): return {'txt':t,'n':CH}
F={
'tokugawa':fac('Tokugawa family (Edo shogunate)','德川家（江戶幕府）','Shogunate','幕府','#e08a1e',{'svg':sg['t'],'n':['Tokugawa three hollyhock leaves, simplified','德川三葉葵（簡化）']}),
'court':fac('Emperor Meiji (Imperial court, new government)','明治天皇（朝廷・新政府）','New government','新政府','#c0392b',{'svg':kiku,'n':['Imperial chrysanthemum (16 petals), simplified','皇室十六瓣菊紋（簡化）']}),
'satsuma':fac('Shimazu family (Satsuma)','島津家（薩摩藩）','Satsuma','薩摩','#4a4a9a',{'svg':sg['s'],'n':['Shimazu cross in a ring','島津丸に十字']}),
'choshu':fac('Mōri family (Chōshū)','毛利家（長州藩）','Chōshū','長州','#1f7a8c',{'svg':sg['m'],'n':['Mōri bar and three stars','毛利一文字三星']}),
'tosa':fac('Yamauchi family (Tosa)','山內家（土佐藩）','Tosa','土佐','#8a6d3b',ch('土')),
'saga':fac('Nabeshima family (Saga)','鍋島家（佐賀藩）','Saga','佐賀','#6f8faf',ch('佐')),
'aizu':fac('Matsudaira Katamori (Aizu)','松平容保（會津藩）','Aizu','會津','#7a3b69',ch('會')),
'alliance':fac('Date Yoshikuni and others (Northern Alliance)','伊達慶邦等人（奧羽越列藩同盟）','Northern Alliance','列藩同盟','#3a7d5a',ch('奧羽\n越')),
'ezo':fac('Enomoto Takeaki (Ezo Republic)','榎本武揚（蝦夷共和國）','Ezo Republic','蝦夷共和國','#2a6fb0',ch('蝦')),
'saigo':fac('Saigō Takamori (Satsuma rebel army)','西鄉隆盛（薩軍）',"Saigō's army",'薩軍','#3d3d3d',ch('薩')),
'shizoku':fac('Rebel former samurai','不平士族（各地叛軍）','Rebel samurai','不平士族','#6b5b4b',ch('士')),
'ryukyu':fac('Shō Tai (Kingdom of Ryukyu, under Satsuma and tributary to China)','尚泰（琉球王國，受薩摩控制、向清朝朝貢）','Ryukyu','琉球','#5f9a8a',ch('琉')),
'ainu':dict(n=['Ainu communities (Matsumae domain, then the shogunate, held trading posts)','愛努各聚落（松前藩、幕府設有交易據點）'],short=['Ainu','愛努'],c='#8fa58a'),
'foreign':fac('Western powers','歐美列強','Western powers','列強','#5b7fbf',ch('洋')),
'other':dict(n=['Other domains','其他諸藩'],short=['Others','其他'],c='#a59f94'),
}
def P(n,z,f,life,r,rz): return dict(n=[n,z],f=f,life=life,role=[r,rz])
PE={
'shotai':P('Shō Tai','尚泰','ryukyu','1843–1901','Last king of Ryukyu','琉球末代國王'),'saigoJ':P('Saigō Tsugumichi','西鄉從道','court','1843–1902',"Saigō Takamori's younger brother, commander in Taiwan",'西鄉隆盛之弟，征臺軍司令官'),
'perry':P('Matthew C. Perry','培里','foreign','1794–1858','US commodore whose "black ships" forced Japan open','率黑船叩關的美國海軍准將'),
'harris':P('Townsend Harris','哈里斯','foreign','1804–1878','First US consul; negotiated the 1858 treaty','首任美國駐日總領事，談成 1858 年條約'),
'satow':P('Ernest Satow','薩道義','foreign','1843–1929','British interpreter and diplomat who left a famous memoir','英國公使館翻譯官，留下著名回憶錄'),
'kuper':P('Augustus Kuper','庫柏','foreign','1809–1885','British admiral at Kagoshima and Shimonoseki','指揮鹿兒島與下關砲擊的英國海軍將領'),
'ii':P('Ii Naosuke','井伊直弼','tokugawa','1815–1860','Great Elder who signed the Harris Treaty and led the Ansei Purge','簽下通商條約、發動安政大獄的大老'),
'shoin':P('Yoshida Shōin','吉田松陰','choshu','1830–1859','Teacher of many Chōshū leaders; executed in the Ansei Purge','長州志士之師，死於安政大獄'),
'iemochi':P('Tokugawa Iemochi','德川家茂','tokugawa','1846–1866','14th shogun; married Princess Kazu','第 14 代將軍，娶和宮'),
'yoshinobu':P('Tokugawa Yoshinobu','德川慶喜','tokugawa','1837–1913','15th and last shogun','第 15 代，也是最後一位將軍'),
'katsu':P('Katsu Kaishū','勝海舟','tokugawa','1823–1899','Naval pioneer who negotiated the surrender of Edo','幕府海軍先驅，談成江戶開城'),
'kondo':P('Kondō Isami','近藤勇','tokugawa','1834–1868','Commander of the Shinsengumi','新選組局長'),
'hijikata':P('Hijikata Toshizō','土方歲三','tokugawa','1835–1869','Shinsengumi vice-commander; fought on to Hakodate','新選組副長，一路打到箱館'),
'katamori':P('Matsudaira Katamori','松平容保','aizu','1836–1893','Lord of Aizu and military commissioner of Kyoto','會津藩主、京都守護職'),
'hisamitsu':P('Shimazu Hisamitsu','島津久光','satsuma','1817–1887','De facto ruler of Satsuma','薩摩藩的實際掌權者'),
'saigoT':P('Saigō Takamori','西鄉隆盛','satsuma','1828–1877','Satsuma leader of the Restoration who later led the 1877 rebellion','維新三傑之一，1877 年率薩軍起兵'),
'okubo':P('Ōkubo Toshimichi','大久保利通','satsuma','1830–1878','Satsuma statesman at the centre of the Meiji government','維新三傑之一，明治政府的核心'),
'kido':P('Kido Takayoshi (Katsura Kogorō)','木戶孝允（桂小五郎）','choshu','1833–1877','Chōshū statesman','維新三傑之一，長州領袖'),
'takasugi':P('Takasugi Shinsaku','高杉晉作','choshu','1839–1867','Founder of the Kiheitai militia','奇兵隊創立者'),
'omura':P('Ōmura Masujirō','大村益次郎','choshu','1824–1869','Chōshū strategist; planned the attack on Ueno','長州軍事家，上野戰爭的指揮者'),
'yamagata':P('Yamagata Aritomo','山縣有朋','choshu','1838–1922','Rose from the Kiheitai to lead the new army','出身奇兵隊，後來統領新陸軍'),
'ryoma':P('Sakamoto Ryōma','坂本龍馬','tosa','1836–1867','Tosa rōnin, go-between of Satsuma and Chōshū','土佐浪人，薩長之間的中間人'),
'nakaoka':P('Nakaoka Shintarō','中岡慎太郎','tosa','1838–1867','Tosa activist who also mediated the alliance','同樣奔走薩長同盟的土佐志士'),
'yodo':P('Yamauchi Yōdō','山內容堂','tosa','1827–1872','Retired lord of Tosa; proposed the return of power','土佐前藩主，建議大政奉還'),
'itagaki':P('Itagaki Taisuke','板垣退助','tosa','1837–1919',"Tosa commander, later a leader of the people's rights movement",'土佐將領，後來領導自由民權運動'),
'iwakura':P('Iwakura Tomomi','岩倉具視','court','1825–1883','Court noble behind the 1868 coup; led the Iwakura Mission','策畫王政復古的公卿，率使節團出訪歐美'),
'meiji':P('Emperor Meiji (Mutsuhito)','明治天皇（睦仁）','court','1852–1912','Came to the throne in 1867 at fourteen','1867 年以十四歲之齡即位'),
'takeda':P('Takeda Kōunsai','武田耕雲齋','other','1803–1865','Led the Mito Tengu party on its march west','率水戶天狗黨西上的首領'),
'kawai':P('Kawai Tsugunosuke','河井繼之助','alliance','1827–1868','Nagaoka chief who tried to stay neutral','想讓長岡藩武裝中立的家老'),
'kuroda':P('Kuroda Kiyotaka','黑田清隆','court','1840–1900','Satsuma-born general at Hakodate and Kumamoto','薩摩出身的將領，參與箱館與熊本作戰'),
'enomoto':P('Enomoto Takeaki','榎本武揚','ezo','1836–1908','Navy chief elected head of the Hakodate government','幕府海軍副總裁，被選為箱館政權總裁'),
'otori':P('Ōtori Keisuke','大鳥圭介','ezo','1833–1911','Ex-shogunate infantry commander','舊幕府步兵指揮官'),
'brunet':P('Jules Brunet','布呂內','ezo','1838–1911','French officer who stayed with Enomoto','留下來協助榎本的法國軍官'),
'eto':P('Etō Shinpei','江藤新平','shizoku','1834–1874','Former justice minister; led the Saga Rebellion','前司法卿，佐賀之亂的首領'),
'tani':P('Tani Tateki','谷干城','court','1837–1911','Defender of Kumamoto Castle','死守熊本城的司令長官'),
'kirino':P('Kirino Toshiaki','桐野利秋','saigo','1838–1877',"Saigō's leading field commander",'薩軍主將之一'),
'beppu':P('Beppu Shinsuke','別府晉介','saigo','1847–1877',"Said to have acted as Saigō's second",'相傳為西鄉介錯的部下'),
}
def R(ll,n,z,seeds,reach=.25):
    reach=round(reach*1.9,2) if reach<.5 else reach
    return dict(ll=ll,k='region',seeds=seeds,reach=reach,n=[n,z])
def C(la,lo,n,z,k='city',mod=None):
    d=dict(ll=[la,lo],k=k,n=[n,z])
    if mod: d['mod']=mod
    return d
B='battle'
PL={
'ezoR':R([42.45,140.9],'Southern Ezo (Hokkaido)','蝦夷地南部（北海道）',[[41.6,140.3],[42.1,140.4],[42.5,141.2],[42.6,140.1]],.7),
'ezoN':R([43.5,142.6],'Ezo (Hokkaido)','蝦夷地（北海道）',[[43.1,141.5],[42.9,140.5],[43.6,142.5],[43.0,144.3],[42.7,143.4],[42.2,143.1],[44.4,142.3],[43.9,144.2]],2.2),
'karafutoR':R([47.2,142.6],'Southern Sakhalin','樺太（庫頁島）南部',[[46.3,142.2],[47.0,142.6],[48.0,142.4],[49.0,143.0],[50.0,143.0],[51.0,143.2],[52.0,143.0]],1.0),
'kurilN':R([46.9,151.9],'Northern Kurils','北千島',[[45.95,150.1],[46.9,151.9],[48.1,153.3],[49.4,154.8],[50.5,156.1]],1.4),
'kurilS':R([44.8,147.4],'Southern Kurils (Kunashiri and Etorofu)','南千島（國後、擇捉）',[[44.1,145.9],[45.0,147.8]],1.0),
'ryukyuR':R([26.5,127.95],'Ryukyu Islands','琉球群島',[[26.5,127.9],[24.8,125.3],[24.4,124.0]],1.0),
'amamiR':R([28.3,129.4],'Amami (held by Satsuma)','奄美群島（薩摩直轄）',[[28.3,129.4],[27.4,128.7]],.8),
'shuri':C(26.217,127.72,'Shuri Castle','首里城'),'sapporo':C(43.06,141.35,'Sapporo','札幌'),'mudan':C(24.05,121.95,'Towards southern Taiwan','往臺灣南部'),'etorofu':C(45.0,147.7,'Etorofu (Iturup)','擇捉島'),
'tsugaru':R([40.75,140.4],'Hirosaki (Tsugaru)','弘前藩（津輕）',[[40.7,140.4],[41.0,140.4]],.3),
'nambu':R([39.8,141.45],'Morioka (Nanbu)','盛岡藩（南部）',[[39.7,141.3],[40.5,141.3],[41.2,141.1],[39.3,141.6]],.35),
'akitaR':R([39.65,140.35],'Akita (Kubota)','秋田藩（久保田）',[[39.7,140.3],[40.2,140.4],[39.2,140.4]]),
'shonai':R([38.75,139.95],'Shōnai','庄內藩',[[38.75,139.9]],.3),
'sendaiR':R([38.35,140.95],'Sendai','仙台藩',[[38.3,140.9],[38.8,141.1],[37.95,140.75]]),
'yonezawa':R([38.1,140.15],'Yonezawa and Yamagata','米澤・山形',[[37.95,140.1],[38.35,140.3],[38.7,140.35]],.2),
'aizuR':R([37.4,139.75],'Aizu','會津藩',[[37.5,139.85],[37.2,139.6],[37.6,139.55]],.22),
'nakadori':R([37.35,140.4],'Shirakawa and Nihonmatsu','白河・二本松',[[37.15,140.3],[37.6,140.45],[37.35,140.4]],.2),
'iwaki':R([37.2,140.9],'Iwaki and Sōma','磐城・相馬',[[37.05,140.85],[37.5,140.95]],.2),
'niigataR':R([37.95,139.25],'Niigata and Shibata','新潟・新發田',[[37.95,139.3],[37.8,139.0],[38.2,139.5],[38.05,138.4]],.2),
'nagaokaR':R([37.3,138.75],'Nagaoka and southern Echigo','長岡・南越後',[[37.4,138.8],[37.1,138.7],[37.1,138.2]],.22),
'kanto':R([35.85,139.6],'Edo and the Kantō','江戶・關東',[[35.8,139.6],[35.4,139.3],[35.6,140.2],[36.4,139.1],[36.6,139.8],[35.1,140.0]],.3),
'mitoR':R([36.4,140.4],'Mito','水戶藩',[[36.4,140.4],[36.65,140.5]],.22),
'koshin':R([36.0,138.2],'Kai and Shinano','甲斐・信濃',[[35.65,138.6],[36.5,138.2],[36.0,138.0],[35.65,137.85]],.28),
'tokai':R([34.95,138.1],'Tōkai (Suruga to Mikawa)','東海（駿河至三河）',[[35.05,138.5],[34.85,137.9],[34.95,137.35],[34.85,138.95]],.22),
'owari':R([35.35,136.95],'Owari and Mino','尾張・美濃',[[35.15,136.95],[35.5,136.8],[35.55,137.3]],.22),
'hokuriku':R([36.45,136.75],'Hokuriku (Kaga, Echizen)','北陸（加賀・越前）',[[36.0,136.3],[36.5,136.65],[36.7,137.2],[37.2,136.9]],.28),
'omi':R([35.25,136.15],'Ōmi (Hikone)','近江（彥根）',[[35.35,136.2],[35.0,136.1]],.18),
'kyotoR':R([35.15,135.6],'Kyoto and Tanba','京都・丹波',[[35.0,135.75],[35.3,135.35],[35.55,135.4]],.2),
'osakaR':R([34.65,135.5],'Osaka and Yamato','大坂・大和',[[34.65,135.5],[34.8,135.25],[34.4,135.85]],.2),
'kii':R([34.1,136.0],'Kii and Ise','紀伊・伊勢',[[34.0,135.4],[33.8,135.9],[34.6,136.45]],.28),
'sanyo':R([34.85,134.2],'Himeji and Okayama','姬路・岡山',[[34.9,134.7],[34.8,133.9]],.28),
'hiroshimaR':R([34.55,132.75],'Hiroshima','廣島藩',[[34.5,132.5],[34.6,133.1]]),
'sanin':R([35.3,133.6],'Tottori and Matsue','鳥取・松江',[[35.35,134.1],[35.3,133.0]],.35),
'hamadaR':R([34.85,132.15],'Hamada (Iwami)','濱田藩（石見）',[[34.9,132.2],[34.6,131.9]],.2),
'choshuR':R([34.25,131.45],'Chōshū','長州藩',[[34.2,131.2],[34.35,131.6],[34.05,131.9]],.28),
'kokuraR':R([33.7,130.98],'Kokura','小倉藩',[[33.75,130.95],[33.6,131.1]],.17),
'tosaR':R([33.5,133.3],'Tosa','土佐藩',[[33.55,133.5],[33.0,132.9],[33.55,134.1]],.28),
'shikoku':R([34.0,133.6],'Northern and western Shikoku','四國北部・西部',[[34.2,134.0],[33.95,134.4],[33.8,132.8],[33.3,132.5]]),
'fukuokaR':R([33.5,130.55],'Fukuoka and Kurume','福岡・久留米',[[33.55,130.5],[33.3,130.6]],.2),
'sagaR':R([33.25,130.1],'Saga','佐賀藩',[[33.25,130.2],[33.35,129.9]],.2),
'nagasakiR':R([32.85,129.95],'Nagasaki','長崎',[[32.8,129.9],[33.1,129.7]],.22),
'kumamotoR':R([32.75,130.8],'Kumamoto','熊本藩',[[32.8,130.75],[32.4,130.65],[32.95,131.0]]),
'bungo':R([33.2,131.5],'Bungo (Ōita)','豐後（大分）',[[33.2,131.5],[32.95,131.8]]),
'hyuga':R([32.2,131.4],'Hyūga (Miyazaki)','日向（宮崎）',[[32.5,131.5],[32.0,131.35]],.3),
'satsumaR':R([31.7,130.55],'Satsuma and Ōsumi','薩摩藩（薩摩・大隅）',[[31.6,130.4],[31.4,130.9],[31.8,131.0],[30.5,130.7]],.35),
'uraga':C(35.24,139.72,'Uraga','浦賀'),
'yokohama':C(35.447,139.643,'Yokohama (Kanagawa)','橫濱（神奈川）'),'shimoda':C(34.68,138.95,'Shimoda','下田'),
'hakodate':C(41.768,140.715,'Hakodate','箱館',mod=['Now written 函館','今寫作「函館」']),
'edo':C(35.685,139.753,'Edo / Tokyo','江戶（東京）'),'sakurada':C(35.678,139.7525,'Sakurada Gate','櫻田門',B),
'namamugi':C(35.494,139.68,'Namamugi','生麥',B,['Tsurumi Ward, Yokohama','今橫濱市鶴見區']),
'magome':C(35.527,137.567,'Magome post town','馬籠宿',mod=['Nakatsugawa, Gifu','今岐阜縣中津川市']),
'kyoto':C(35.02,135.762,'Kyoto (Imperial Palace)','京都（御所）'),'osaka':C(34.687,135.526,'Osaka Castle','大坂城'),
'shimonoseki':C(33.957,130.945,'Shimonoseki Strait','下關海峽（馬關）',B),'kagoshima':C(31.595,130.56,'Kagoshima','鹿兒島'),
'tsukuba':C(36.225,140.106,'Mount Tsukuba','筑波山',B),'shimonita':C(36.21,138.79,'Shimonita','下仁田',B),'wada':C(36.15,138.15,'Wada Pass','和田峠',B),
'tsuruga':C(35.65,136.07,'Tsuruga (Shinbo)','敦賀（新保）'),
'ikedaya':C(35.009,135.77,'Ikedaya Inn','池田屋',B),'hagi':C(34.41,131.40,'Hagi','萩'),'yamaguchi':C(34.18,131.47,'Yamaguchi','山口'),
'kozanji':C(33.998,130.985,'Kōzan-ji, Chōfu','功山寺（長府）'),'odaedo':C(34.22,131.32,'Ōda and Edō','大田・繪堂',B),
'suooshima':C(33.92,132.2,'Suō-Ōshima','周防大島',B),'ozegawa':C(34.2,132.2,'Oze River (Geishū front)','小瀨川（藝州口）',B),
'hamada':C(34.897,132.07,'Hamada Castle','濱田城',B),'kokura':C(33.885,130.875,'Kokura Castle','小倉城',B),'hiroshima':C(34.4,132.46,'Hiroshima','廣島'),
'nagasaki':C(32.75,129.88,'Nagasaki','長崎'),'kochi':C(33.56,133.53,'Kōchi','高知'),
'nijo':C(35.014,135.748,'Nijō Castle','二條城'),'omiya':C(35.0075,135.7695,'Ōmiya, Kyoto','近江屋（京都）',B),
'toba':C(34.951,135.745,'Toba (Koeda Bridge)','鳥羽（小枝橋）',B),'fushimi':C(34.931,135.768,'Fushimi','伏見',B),
'tominomori':C(34.915,135.732,'Tominomori','富之森',B),'yodoC':C(34.905,135.717,'Yodo Castle','淀城'),'hashimoto':C(34.884,135.69,'Hashimoto and Yawata','橋本・八幡',B),
'katsunuma':C(35.66,138.73,'Katsunuma','勝沼',B),'kofu':C(35.665,138.57,'Kōfu','甲府'),'sunpu':C(34.98,138.38,'Sunpu','駿府',mod=['Shizuoka','今靜岡市']),
'ueno':C(35.715,139.774,"Ueno (Kan'ei-ji)",'上野（寬永寺）',B),'mito':C(36.375,140.477,'Mito','水戶'),
'shirakawa':C(37.13,140.215,'Shirakawa Castle','白河城',B),'sendai':C(38.25,140.86,'Sendai','仙台'),'ojiya':C(37.31,138.79,'Ojiya (Jigen-ji)','小千谷（慈眼寺）'),
'nagaoka':C(37.447,138.85,'Nagaoka Castle','長岡城',B),'niigata':C(37.92,139.04,'Niigata','新潟'),
'hiragata':C(36.862,140.79,'Hiragata','平潟'),'taira':C(37.058,140.885,'Iwakidaira Castle','磐城平城',B),'nihonmatsu':C(37.597,140.428,'Nihonmatsu Castle','二本松城',B),
'akita':C(39.72,140.12,'Akita (Kubota)','秋田（久保田）'),'odate':C(40.27,140.565,'Ōdate','大館',B),'morioka':C(39.7,141.15,'Morioka','盛岡'),'tsurugaoka':C(38.73,139.83,'Tsurugaoka','鶴岡'),
'bonari':C(37.625,140.245,'Bonari Pass','母成峠',B),'aizuwaka':C(37.488,139.93,'Tsuruga Castle (Aizu-Wakamatsu)','鶴城（會津若松）',B),'iimori':C(37.5045,139.953,'Mount Iimori','飯盛山',B),
'shinagawa':C(35.62,139.75,'Shinagawa','品川'),'washinoki':C(42.12,140.53,'Washinoki','鷲之木'),'goryokaku':C(41.797,140.757,'Goryōkaku','五稜郭',B),
'matsumae':C(41.43,140.108,'Matsumae Castle','松前城',B),'esashi':C(41.87,140.125,'Esashi','江差'),'miyako':C(39.643,141.975,'Miyako Bay','宮古灣',B),
'otobe':C(41.97,140.135,'Otobe','乙部'),'futamata':C(41.9,140.44,'Futamata Pass','二股口',B),
'saga':C(33.25,130.3,'Saga Castle','佐賀城',B),'akizuki':C(33.47,130.69,'Akizuki','秋月',B),
'kumamoto':C(32.806,130.706,'Kumamoto Castle','熊本城',B),'tabaru':C(32.91,130.663,'Tabaruzaka','田原坂',B),'yatsushiro':C(32.51,130.6,'Yatsushiro','八代'),
'mifune':C(32.714,130.8,'Mifune','御船',B),'hitoyoshi':C(32.21,130.763,'Hitoyoshi','人吉',B),'miyakonojo':C(31.72,131.06,'Miyakonojō','都城',B),'miyazaki':C(31.91,131.42,'Miyazaki','宮崎'),
'nobeoka':C(32.61,131.67,'Nobeoka (Wadagoe)','延岡（和田越）',B),'enodake':C(32.69,131.7,'Mount Enodake','可愛岳',B),'shiroyama':C(31.598,130.55,'Shiroyama','城山',B),
'kioi':C(35.681,139.737,'Kioichō, Tokyo','紀尾井町（東京）',B),
}
EN='https://en.wikipedia.org/wiki/'; JA='https://ja.wikipedia.org/wiki/'
def E_(t,z): return dict(n=[t,t+'（'+z+'）'],url=EN+q(t.replace(' ','_'),safe='_(),:'))
def J_(t): return dict(n=['Japanese Wikipedia: '+t,'日文維基：'+t],url=JA+q(t,safe='_()'))
SRC={
'ryuhan':E_('Ryukyu Domain','琉球藩'),'mudanin':E_('Mudan incident (1871)','牡丹社事件'),'tw1874':E_('Japanese invasion of Taiwan (1874)','1874 年日本出兵臺灣'),'spb':E_('Treaty of Saint Petersburg (1875)','樺太千島交換條約'),'hokk':E_('Hokkaido','北海道'),'shimoda':E_('Treaty of Shimoda','日俄和親通好條約'),
'bakumatsu':E_('Bakumatsu','幕末'),'restoration':E_('Meiji Restoration','明治維新'),'perryx':E_('Perry Expedition','培里遠征'),'sakurada':E_('Sakuradamon Incident (1860)','櫻田門外之變'),
'namamugi':E_('Namamugi Incident','生麥事件'),'kagoshima':E_('Bombardment of Kagoshima','薩英戰爭'),'shimonoseki':E_('Shimonoseki campaign','下關戰爭'),'mito':E_('Mito Rebellion','天狗黨之亂'),
'shinsengumi':E_('Shinsengumi','新選組'),'kinmon':E_('Kinmon incident','禁門之變'),'satcho':E_('Satchō Alliance','薩長同盟'),'ryoma':E_('Sakamoto Ryōma','坂本龍馬'),'choshu2':E_('Second Chōshū expedition','第二次長州征討'),
'boshin':E_('Boshin War','戊辰戰爭'),'toba':E_('Battle of Toba–Fushimi','鳥羽・伏見之戰'),'katsunuma':E_('Battle of Kōshū-Katsunuma','甲州勝沼之戰'),'oath':E_('Charter Oath','五條御誓文'),'edo':E_('Fall of Edo','江戶開城'),'ueno':E_('Battle of Ueno','上野戰爭'),
'hokuetsu':E_('Battle of Hokuetsu','北越戰爭'),'aizu':E_('Battle of Aizu','會津戰爭'),'hakodate':E_('Battle of Hakodate','箱館戰爭'),'han':E_('Abolition of the han system','廢藩置縣'),'iwakura':E_('Iwakura Mission','岩倉使節團'),
'seikanron':E_('Seikanron','征韓論'),'saga':E_('Saga Rebellion','佐賀之亂'),'shinpuren':E_('Shinpūren rebellion','神風連之亂'),'satsuma':E_('Satsuma Rebellion','西南戰爭'),'tabaru':E_('Battle of Tabaruzaka','田原坂之戰'),'shiroyama':E_('Battle of Shiroyama','城山之戰'),
'jToba':J_('鳥羽・伏見の戦い'),'jChoshu':J_('長州征討'),'jAug18':J_('八月十八日の政変'),'jIkedaya':J_('池田屋事件'),'jTengu':J_('天狗党の乱'),'jKozanji':J_('功山寺挙兵'),'jSatcho':J_('薩長同盟'),'jHassaku':J_('船中八策'),'jOsei':J_('王政復古_(日本)'),
'jYoshinobu':J_('徳川慶喜'),'jEdo':J_('江戸開城'),'jAlliance':J_('奥羽越列藩同盟'),'jAizu':J_('会津戦争'),'jHokuetsu':J_('北越戦争'),'jIwaki':J_('磐城の戦い'),'jNihonmatsu':J_('二本松の戦い'),'jAkita':J_('秋田戦争'),'jByakko':J_('白虎隊'),'jHakodate':J_('箱館戦争'),
'jConscript':J_('徴兵令'),'jShizoku':J_('士族反乱'),'jSeinan':J_('西南戦争'),'jKioi':J_('紀尾井坂の変'),
}
SHIBA=['Shiba Ryōtarō','司馬遼太郎']; TOSON=['Shimazaki Tōson','島崎藤村']
DAWN=['Before the Dawn (Yoakemae, novel, 1929–1935)','《破曉之前》（夜明け前，小說，1929–1935）']
RYO=['Ryōma ga Yuku (novel, 1962–1966)','《龍馬行》（竜馬がゆく，小說，1962–1966）']
KEN=['Moeyo Ken (novel, 1962–1964)','《燃燒吧！劍》（燃えよ剣，小說，1962–1964）']
SHOG=['The Last Shogun (novel)','《最後的將軍：德川慶喜》（最後の将軍，小說）']
TOBU=['Tobu ga Gotoku (novel, 1972–1976)','《宛如飛翔》（翔ぶが如く，小說，1972–1976）']
uD=JA+q('夜明け前'); uR=JA+q('竜馬がゆく'); uK=JA+q('燃えよ剣'); uT=JA+q('翔ぶが如く')
def wk(work,author,says,src,quote=None):
    d=dict(work=work,author=author,says=says)
    if quote: d['quote']=quote
    d['src']=src; return d
EV=[]
def ev(id,ph,date,at,side,who,src,t,d,**k):
    e=dict(id=id,ph=ph,date=dict(zip(['y','m','d'],date)) if isinstance(date,tuple) else date,at=at,side=side)
    if who: e['who']=who
    e.update(src=src,t=t,d=d); e.update(k); EV.append(e)
def r(f,by,*p):
    x=dict(p=list(p),f=f)
    if by: x['by']=by
    return x
def u(la,lo,f,n,z,x=0):
    d=dict(ll=[la,lo],f=f,n=[n,z])
    if x: d['x']=1
    return d
