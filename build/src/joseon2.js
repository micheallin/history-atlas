const Z=(id,t,en,zh)=>`${id} https://zh.wikipedia.org/wiki/${encodeURIComponent(t)} | ${en} (Chinese Wikipedia) | ${zh}（中文維基百科）`;
A.meta={id:'joseon2',title:['Late Joseon and the Korean Empire Atlas','朝鮮後期與大韓帝國地圖'],short:['Late Joseon','朝鮮後期'],sub:['From the ruins of the Imjin War to annexation by Japan (1607–1910)','從壬辰倭亂後的重建到日韓併合（1607–1910）'],accent:'#2f6f8f'};
A.map={geo:'korea',bbox:[31.5,46.5,118,136],gridStep:2,focusSpan:[3.4,4.6],views:{all:{n:['All','全圖'],bbox:[32.5,45.5,119.5,134]},north:{n:['North','北部'],bbox:[37.5,44.5,121,132]},south:{n:['South','南部'],bbox:[33,38.2,125,131.8]},capital:{n:['Seoul and Ganghwa','漢城與江華島'],bbox:[36.9,38.2,125.9,127.9]}},
labels:[{ll:[36.6,124.2],n:['Yellow Sea','黃海'],k:'sea'},{ll:[39.4,130.6],n:['East Sea / Sea of Japan','東海／日本海'],k:'sea'},{ll:[34.15,129.9],n:['Korea Strait','朝鮮海峽'],k:'sea'},{ll:[40.75,125.3],n:['Yalu River','鴨綠江'],k:'river'},{ll:[42.35,129.5],n:['Tumen River','圖們江'],k:'river'}]};
A.traditions={hist:{n:['History','史實'],short:['History','史實'],c:'#2f6f8f',d:['Based on English and Chinese Wikipedia, with quotations checked on Chinese Wikisource. The yellow box sets out what each side says on disputed questions.','以中英文維基百科為主，引文以中文維基文庫核對。黃色框並列各方對爭議問題的說法。']}};
A.phases=[{id:'horan',c:'#7a4b2a',n:['Between Ming and Manchu','明清之間'],span:['1607–1666','1607–1666']},{id:'revival',c:'#3d6fb0',n:['Famine, factions and revival','饑荒、黨爭與中興'],span:['1670–1801','1670–1801']},{id:'closed',c:'#7a4b8a',n:['Risings and a closed door','民亂與鎖國'],span:['1812–1873','1812–1873']},{id:'open',c:'#a3842c',n:['The door is forced','被迫開國'],span:['1875–1896','1875–1896']},{id:'empire',c:'#b0342f',n:['The Korean Empire','大韓帝國'],span:['1897–1910','1897–1910']}];
A.groups={by:['The Manchu invasion of 1636','丙子胡亂'],th:['The Tonghak rising','東學農民運動']};
F(`joseon #2f6f8f 鮮 | Joseon | 朝鮮王朝 | Joseon | 朝鮮
empire #2a7f7a 韓 | Korean Empire | 大韓帝國 | Korean Empire | 韓國
ming #a8322a 明 | Ming | 明朝 | Ming | 明
qing #c9a22b 清 | Later Jin, then Qing (Manchus) | 後金，1636 年起稱清（滿洲） | Later Jin / Qing | 後金／清
russia #5f7a4a 俄 | Russian Empire | 俄國
rebels #8a5a9e 民 | Rebel armies | 民亂與起義軍 | Rebels | 起義軍
tonghak #8a5a2a 東 | Tonghak peasant army | 東學農民軍 | Tonghak | 東學軍
france #8f9fd0 法 | France | 法國
usa #7a8fb0 美 | United States | 美國
britain #7f6f9f 英 | British Empire | 英國
japan #5a3f7a 日 | Japan (Tokugawa, then the Empire) | 日本（江戶幕府，後為日本帝國） | Japan | 日本
people #c98a2f | Reformers, believers and citizens | 開化派、信徒與民間人士 | Korean society | 民間`);
REG(`liaodongr ming 1.8 40.9,122.8 41.27,123.17 40.2,122.6 41.8,123.6 40.6,123.9 | Liaodong | 遼東
jianr qing 1.1 41.3,126.0 41.6,126.6 41.9,127.0 40.95,125.2 41.7,125.3 | Jianzhou lands | 建州女真地
buyeor qing 1.7 43.9,126.5 44.6,125.6 43.2,125.4 | Jilin | 吉林
balhaer qing 1.7 44.2,129.4 43.6,128.4 44.8,130.6 | Mudan River | 牡丹江流域
gandor qing .8 42.95,129.4 42.8,130.2 42.6,128.8 | Gando (Yanbian) | 間島（延邊）
ussurir qing 1.6 43.4,132.0 44.0,132.6 43.1,131.4 44.9,133.4 43.2,133.6 | Ussuri coast (Vladivostok) | 烏蘇里濱海（海參崴）
hamn joseon .9 41.9,129.2 41.6,129.4 42.4,129.6 41.3,128.9 42.6,130.2 | Northern Hamgyong | 咸鏡北部
hamr joseon 1.0 40.2,127.5 39.9,127.5 40.6,128.4 39.4,127.3 41.0,127.7 | Hamhung | 咸興
pyongnr joseon .8 40.0,124.9 40.3,125.2 39.8,125.5 40.5,125.9 40.9,126.4 | Uiju and Chongju | 義州、定州
pyongr joseon .8 39.0,125.75 39.3,126.0 39.2,126.5 | Pyongyang | 平壤
hwangr joseon .9 38.2,125.6 38.5,125.8 38.0,125.3 38.0,126.6 | Hwanghae (Kaesong) | 黃海道（開城）
gangr joseon 1.0 37.9,128.4 37.75,128.9 38.4,128.2 37.4,129.0 37.9,127.9 | Gangwon | 江原道
hanr joseon .8 37.4,127.2 37.55,127.0 37.2,127.3 37.3,127.7 | Hanyang and Gyeonggi | 漢陽、京畿
chungr joseon .8 36.5,127.0 36.45,127.1 36.7,126.5 36.9,127.8 36.3,127.4 | Chungcheong | 忠清道
jeonbukr joseon .7 35.7,127.0 35.8,127.1 35.6,126.7 35.5,127.4 | Northern Jeolla | 全羅北部
jeonnamr joseon .8 34.9,126.9 35.1,126.8 34.7,126.5 34.8,127.4 | Southern Jeolla | 全羅南部
gyeongbukr joseon .9 36.4,128.4 36.6,128.7 36.1,128.2 35.9,129.1 36.3,129.2 | Northern Gyeongsang | 慶尚北部
gyeongnamr joseon .8 35.3,128.3 35.2,128.9 35.2,128.1 34.9,128.5 35.5,129.2 | Southern Gyeongsang | 慶尚南部
jejur joseon .5 33.4,126.55 33.4,126.8 | Jeju | 濟州
ulleungr joseon .25 37.5,130.87 | Ulleungdo | 鬱陵島
tsushimar japan .4 34.4,129.35 34.2,129.29 34.6,129.4 | Tsushima | 對馬
kyushur japan 1.0 33.4,130.4 33.3,129.9 33.0,130.6 33.7,131.0 | Northern Kyushu | 北九州
yamagr japan 1.0 34.3,131.4 34.7,132.2 35.3,133.0 35.4,134.0 | Western Honshu | 本州西部`);
WHO(`gwanghae joseon 1575–1641 | Gwanghaegun | 光海君 | King who tried to stay neutral | 試圖中立的國王
ganghr joseon 1560–1627 | Gang Hong-rip | 姜弘立 | General who surrendered at Sarhu | 薩爾滸投降的將領
injo joseon 1595–1649 | King Injo | 仁祖 | King who bowed at Samjeondo | 在三田渡屈膝的國王
hongtaiji qing 1592–1643 | Hong Taiji | 皇太極 | Khan, then Qing emperor | 後金大汗、清太宗
amin qing 1585–1640 | Amin | 阿敏 | Commander of the 1627 invasion | 1627 年入侵主帥
sohyeon joseon 1612–1645 | Crown Prince Sohyeon | 昭顯世子 | Hostage in Mukden and Beijing | 在瀋陽、北京當人質的世子
hyojong joseon 1619–1659 | King Hyojong | 孝宗 | King who planned revenge | 籌劃北伐的國王
hamel people 1630–1692 | Hendrick Hamel | 哈梅爾 | Dutch bookkeeper | 荷蘭東印度公司書記
anyb people ? | An Yong-bok | 安龍福 | Fisherman from Dongnae | 東萊漁民
sukjong joseon 1661–1720 | King Sukjong | 肅宗 | King who played factions off | 輪流換黨的國王
jangbin joseon 1659–1701 | Consort Jang | 禧嬪張氏 | Queen, then executed | 由宮女到王妃，終被賜死
yeongjo joseon 1694–1776 | King Yeongjo | 英祖 | Longest-reigning king | 在位最久的國王
sado joseon 1735–1762 | Crown Prince Sado | 思悼世子 | Died in a rice chest | 死在米櫃裡的世子
hyegyeong joseon 1735–1816 | Lady Hyegyeong | 惠慶宮洪氏 | Sado's widow and memoirist | 思悼世子之妻
jeongjo joseon 1752–1800 | King Jeongjo | 正祖 | Reforming king | 改革的國王
jeongyy people 1762–1836 | Jeong Yak-yong (Dasan) | 丁若鏞（茶山） | Scholar and engineer | 學者、工程師
parkjg people 1750–1805 | Pak Chega | 朴齊家 | Northern Learning scholar | 北學派學者
hongkn rebels 1780–1812 | Hong Gyeong-nae | 洪景來 | Leader of the 1812 rising | 平安道起義領袖
choejeu people 1824–1864 | Choe Je-u | 崔濟愚 | Founder of Tonghak | 東學創始人
daewon joseon 1821–1898 | The Daewongun | 興宣大院君 | Regent, father of Gojong | 攝政，高宗之父
roze france 1812–1883 | Pierre-Gustave Roze | 羅茲 | French admiral | 法國海軍將領
eoja joseon 1823–1871 | Eo Jae-yeon | 魚在淵 | General at Gwangseong | 廣城堡守將
gojong joseon 1852–1919 | King, later Emperor Gojong | 高宗 | Last king, first emperor | 末代國王、首位皇帝
queenmin joseon 1851–1895 | Queen Min (Empress Myeongseong) | 閔妃（明成皇后） | Power beside Gojong | 高宗之后，掌握實權
yuan qing 1859–1916 | Yuan Shikai | 袁世凱 | Qing resident in Seoul | 清朝駐朝鮮代表
kimok people 1851–1894 | Kim Ok-gyun | 金玉均 | Leader of the 1884 coup | 甲申政變主謀
jeonbj tonghak 1855–1895 | Jeon Bong-jun | 全琫準 | "General Mung Bean" | 人稱「綠豆將軍」
miura japan 1847–1926 | Miura Gorō | 三浦梧樓 | Japanese minister in Seoul | 日本駐朝鮮公使
seojp people 1864–1951 | Seo Jae-pil (Philip Jaisohn) | 徐載弼 | Founder of The Independent | 《獨立新聞》創辦人
ito japan 1841–1909 | Itō Hirobumi | 伊藤博文 | First resident-general | 首任韓國統監
yiwanyong empire 1858–1926 | Yi Wan-yong | 李完用 | Minister who signed the treaties | 簽下條約的大臣
anjg people 1879–1910 | An Jung-geun | 安重根 | Independence fighter | 獨立運動家`);
SITE(`hanyang 37.57,126.98 city | Hanyang (Seoul) | 漢陽（漢城） | Seoul | 今首爾
namhan 37.48,127.18 battle | Namhansanseong | 南漢山城 | Gwangju, Gyeonggi | 今京畿道廣州
samjeondo 37.5,127.1 city | Samjeondo | 三田渡 | Songpa, Seoul | 今首爾松坡
ganghwa 37.75,126.48 battle | Ganghwa Island | 江華島 | Incheon | 今仁川江華郡
chemulpo 37.47,126.62 city | Chemulpo | 濟物浦 | Incheon | 今仁川
suwon 37.29,127.01 city | Hwaseong | 水原華城 | Suwon | 今水原
kaesong 37.97,126.55 city | Kaesong | 開城 | Kaesong | 今開城
pyongyang 39.03,125.75 city | Pyongyang | 平壤 | Pyongyang | 今平壤
uiju 40.2,124.53 city | Uiju | 義州 | Uiju | 今新義州附近
jeongju 39.69,125.21 battle | Chongju | 定州 | Chongju | 今平安北道定州
paektu 42.0,128.08 city | Mount Paektu | 白頭山 | China–North Korea border | 中朝邊界，中國稱長白山
hamhung 39.92,127.54 city | Hamhung | 咸興 | Hamhung | 今咸興
gongju 36.45,127.1 battle | Gongju (Ugeumchi) | 公州（牛禁峙） | Gongju | 今公州
asan 36.8,127.0 city | Asan | 牙山 | Asan | 今牙山
cheongju 36.64,127.49 battle | Cheongju | 清州 | Cheongju | 今清州
jeonju 35.82,127.15 city | Jeonju | 全州 | Jeonju | 今全州
gobu 35.62,126.76 battle | Gobu | 古阜 | Jeongeup | 今井邑
gangjin 34.64,126.77 city | Gangjin | 康津 | Gangjin | 今全羅南道康津
gyeongju 35.84,129.22 city | Gyeongju | 慶州 | Gyeongju | 今慶州
daegu 35.87,128.6 city | Daegu | 大邱 | Daegu | 今大邱
jinju 35.19,128.08 city | Jinju | 晉州 | Jinju | 今晉州
busan 35.1,129.04 city | Busan | 釜山 | Busan | 今釜山
jejuc 33.45,126.3 city | Jeju | 濟州 | Jeju | 今濟州
geomun 34.03,127.31 city | Port Hamilton (Geomundo) | 巨文島 | Yeosu | 今麗水巨文島
ulleung 37.5,130.87 city | Ulleungdo | 鬱陵島 | Ulleungdo | 今鬱陵島
dokdo 37.24,131.87 city | Dokdo / Takeshima (Liancourt Rocks) | 獨島／竹島 | Administered by South Korea, claimed by Japan | 韓國實際管轄，日本主張主權
sarhu 41.95,124.1 battle | Sarhu | 薩爾滸 | Fushun, Liaoning | 今遼寧撫順
mukden 41.8,123.45 city | Mukden | 瀋陽（盛京） | Shenyang | 今瀋陽
harbinr 45.6,126.7 city | Toward Harbin | 哈爾濱方向 | Harbin | 今哈爾濱
vladi 43.12,131.9 city | Vladivostok | 海參崴 | Vladivostok | 今海參崴
yonago 35.43,133.33 city | Yonago | 米子 | Tottori | 今日本鳥取縣米子市
tsushimac 34.2,129.29 city | Tsushima (Fuchū) | 對馬府中 | Tsushima | 今對馬市
shimonoseki 33.95,130.94 city | Shimonoseki | 下關 | Shimonoseki | 今下關`);
SRC(`gwh Gwanghaegun of Joseon | 光海君
mis Joseon missions to Japan | 朝鮮通信使
lji Later Jin invasion of Joseon | 丁卯胡亂
qin Qing invasion of Joseon | 丙子胡亂
hyj Hyojong of Joseon | 孝宗
srb Sino-Russian border conflicts | 雅克薩戰役前後的清俄衝突
ham Hendrick Hamel | 哈梅爾
hjg Hyeonjong of Joseon | 顯宗
skj Sukjong of Joseon | 肅宗
jhb Huibin Jang | 禧嬪張氏
ayb An Yong-bok | 安龍福
lia Liancourt Rocks dispute | 獨島主權爭議
pkt Mount Paektu | 白頭山
yjo Yeongjo of Joseon | 英祖
sdo Crown Prince Sado | 思悼世子
mlh Memoirs of Lady Hyegyŏng | 恨中錄
jjo Jeongjo of Joseon | 正祖
hws Hwaseong Fortress | 水原華城
kyj Kyujanggak | 奎章閣
c1801 Catholic Persecution of 1801 | 辛酉迫害
cyy Chŏng Yagyong | 丁若鏞
hgn Hong Kyŏngnae | 洪景來
akc Andong Kim clan | 安東金氏
cju Ch'oe Cheu | 崔濟愚
dwg Heungseon Daewongun | 興宣大院君
c1866 Catholic Persecution of 1866 | 丙寅迫害
fre French expedition to Korea | 丙寅洋擾
uig Uigwe | 儀軌
use United States expedition to Korea | 辛未洋擾
gwi Ganghwa Island incident | 江華島事件
t1876 Japan–Korea Treaty of 1876 | 江華條約
eme Empress Myeongseong | 明成皇后
kap Kapsin Coup | 甲申政變
phm Geomundo | 巨文島
thk Tonghak Peasant Revolution | 東學農民運動
jbj Jeon Bong-jun | 全琫準
gabo Gabo Reform | 甲午更張
kemp Korean Empire | 大韓帝國
phj Philip Jaisohn | 徐載弼
t1905 Japan–Korea Treaty of 1905 | 乙巳條約
nam Battle of Namdaemun | 南大門戰鬥
rig Righteous armies | 義兵
t1910 Japan–Korea Treaty of 1910 | 日韓併合條約
${Z('zSam','大清皇帝功德碑','Samjeondo Monument','三田渡碑')}
${Z('zYil','李麟佐之亂','Yi In-jwa\'s rebellion','李麟佐之亂')}
${Z('zAyb','安龍福','An Yong-bok','安龍福')}
${Z('zImo','壬午兵變','Imo Incident','壬午兵變')}
${Z('zPh','巨文島事件','Port Hamilton incident','巨文島事件')}
${Z('zTh','東學黨起義','Tonghak rising','東學黨起義')}
${Z('zEul','乙未事變','Assassination of Queen Min','乙未事變')}
${Z('zAgw','俄館播遷','Gojong in the Russian legation','俄館播遷')}
${Z('zInd','獨立協會','Independence Club','獨立協會')}
${Z('zHag','海牙密使事件','Secret envoys to The Hague','海牙密使事件')}
${Z('zDebt','國債報償運動','National Debt Repayment Movement','國債報償運動')}
${Z('zAn','安重根','An Jung-geun','安重根')}`);
E('embassy1607','horan',[1607,1609],'busan','joseon japan','','mis gwh',['Talking to Japan again','與日本恢復往來'],['Nine years after the war Joseon sends an embassy to Edo, partly to bring captives home. In 1609 a treaty reopens trade through Tsushima. The Tokugawa receive twelve embassies in two centuries, and the frontier with Japan stays quiet.','戰爭結束九年後，朝鮮派使團前往江戶，任務之一是帶回被擄的百姓。1609 年簽訂己酉約條，經由對馬恢復貿易。兩百年間共十二次使團赴日，對日邊境從此平靜。'],{r:[R('joseon',['The embassy','朝鮮使團'],'hanyang busan tsushimac shimonoseki')]});
E('sarhu1619','horan',{y:1619,m:4},'sarhu','qing joseon ming','gwanghae ganghr','gwh lji',['A king tries to stand between','光海君的兩難'],['The Ming saved Korea in the 1590s and now want troops against the rising Jurchen state of Later Jin. King Gwanghaegun sends 13,000 men, who are crushed at Sarhu and surrender. He quietly makes his own peace with the victors.','明朝在壬辰倭亂救過朝鮮，如今要求出兵對付崛起的後金。光海君派出一萬三千人，在薩爾滸慘敗投降。他隨後私下與後金議和，避開戰爭。'],{r:[R('joseon','ganghr','hanyang pyongyang uiju sarhu')],unc:['Later kings branded Gwanghaegun a tyrant who betrayed the Ming and mistreated his stepmother. Many modern historians praise his realism abroad. The Annals say he told Gang Hong-rip to act as the battle went; whether he ordered a surrender in advance is debated.','後來的朝鮮王室說光海君是背棄明朝、虐待繼母的暴君；許多現代史家則肯定他務實的外交。他是否事先密令姜弘立投降，仍有爭論。']});
E('injo1623','horan',{y:1623,m:4},'hanyang','joseon','injo gwanghae','gwh lji',['The king is thrown out','仁祖反正'],['The Westerner faction storms the palace, deposes Gwanghaegun and enthrones his nephew Injo. The new court promises loyalty to the Ming and breaks with Later Jin, which has already taken Liaodong from the Ming in 1621. War is now only a matter of time.','西人黨攻入宮中，廢黜光海君，擁立他的姪子仁祖。新朝廷標榜忠於明朝，與後金斷絕往來。後金在 1621 年已從明朝手中奪下遼東，戰爭只是遲早的事。'],{set:'qing:liaodongr'});
E('jeongmyo1627','horan',{y:1627,m:1},'pyongyang','qing joseon ming','amin injo hongtaiji','lji',['The first invasion','丁卯胡亂'],['The new khan Hong Taiji needs grain and a safe flank. Amin leads 30,000 men over the frozen Yalu and takes Pyongyang without a fight. Injo flees to Ganghwa Island and swears brotherhood. The army goes home, but the king keeps writing to the Ming.','後金新汗皇太極需要糧食，也想解除側翼威脅。阿敏率三萬人越過結冰的鴨綠江，平壤不戰而陷。仁祖逃到江華島，議和結為兄弟之國，後金撤兵。但朝鮮仍與明朝往來。'],{r:[R('qing','amin','mukden uiju pyongyang 38.5,125.75'),R('joseon','injo','hanyang ganghwa',true)]});
E('byeongja1636','horan',{y:1636,m:12},'hanyang','qing joseon','hongtaiji injo','qin',['The Qing ride for Seoul','丙子胡亂'],['Hong Taiji declares himself emperor of the Qing. Seoul refuses to recognise him. In midwinter his vanguard rides past the fortresses and reaches the capital within days, cutting the road to Ganghwa. Injo turns back to Namhansanseong with 13,800 men and too little food.','皇太極改國號為清，稱皇帝，朝鮮拒絕承認。隆冬時節，清軍前鋒繞過沿途堡壘，幾天就逼近漢城，切斷通往江華島的路。仁祖只好帶一萬三千八百人退入糧食不足的南漢山城。'],{grp:'by',r:[R('qing',['The Qing vanguard','清軍前鋒'],'mukden uiju pyongyang kaesong hanyang'),R('joseon','injo','hanyang namhan')],set:'qing:pyongnr,pyongr,hwangr,hanr'});
E('samjeondo1637','horan',{y:1637,m:2,d:24},'samjeondo','qing joseon','injo hongtaiji sohyeon','qin zSam hyj',['Three kneelings, nine bows','三田渡之辱'],['After more than forty days Ganghwa falls and the royal family is captured. Injo comes out and knocks his head to the ground nine times before Hong Taiji. The Qing withdraw, but Joseon must drop the Ming, send troops and tribute, and give up two princes as hostages.','被圍四十多天後，江華島陷落，王室成員被俘。仁祖出城，在三田渡向皇太極三跪九叩。清軍撤走，朝鮮則必須斷絕與明朝的關係、出兵納貢，並送兩名王子到瀋陽當人質。'],{grp:'by',zoom:[1.2,1.6],set:'joseon:pyongnr,pyongr,hwangr,hanr',unc:['Accounts give different totals for the captives taken north; Korean writers of the time spoke of hundreds of thousands, which many historians think too high.','被清軍擄走的人數說法不一。當時朝鮮文人說多達數十萬，許多史家認為過高。']});
E('sohyeon1645','horan',{y:1645},'hanyang','joseon qing','sohyeon injo hyojong','hyj',['The prince who came home','昭顯世子歸國'],['Beijing has fallen to the Qing. Crown Prince Sohyeon returns after eight years with Western books and friendly words about his captors. His father receives him coldly, and within months he is dead. His brother, later King Hyojong, dreams instead of a march north for revenge.','清軍已進占北京。昭顯世子當了八年人質後歸國，帶回西學書籍，對清朝也不懷敵意。父親仁祖對他十分冷淡，幾個月後他猝死。他的弟弟後來即位為孝宗，一心想北伐復仇。'],{r:[R('joseon','sohyeon','mukden uiju pyongyang hanyang')],unc:['The Annals describe his body in terms that suggested poison to many readers, and Injo later put his widow to death. Others think he died of malaria. It has never been settled.','《實錄》對遺體的描述讓許多人懷疑是中毒，仁祖後來又處死世子嬪。也有人認為他死於瘧疾，至今沒有定論。']});
E('hamel1653','horan',{y:1653,m:8,y2:1666},'jejuc','joseon people','hamel hyojong','ham srb hyj',['Shipwrecked: Hendrick Hamel','哈梅爾漂流記'],['A Dutch ship bound for Nagasaki breaks up on Jeju. Its crew is forbidden to leave for thirteen years, until Hamel and seven others escape by boat. His report gives Europe its first long account of Korea. In 1654 and 1658 Joseon musketeers also help the Qing fight Russians on the Amur.','一艘開往長崎的荷蘭船在濟州島觸礁。船員被扣留十三年不准離境，直到哈梅爾等八人駕船逃走。他的報告是歐洲第一份詳細介紹朝鮮的文字。同一時期，朝鮮火槍兵也兩度協助清朝，在黑龍江與俄國人作戰。'],{r:[R('people',['The survivors, marched to Seoul','被押往漢城的船員'],'jejuc 34.6,126.6 jeonju hanyang'),R('people',['The escape of 1666','1666 年逃亡'],'34.74,127.74 33.3,129.4')],works:[W(['Hamel\'s Journal','《哈梅爾漂流記》'],['Hendrick Hamel, printed 1668','哈梅爾，1668 年出版'],['Written to claim back pay, it describes punishments, food, houses and a people curious about foreigners.','原是為了向公司索取欠薪而寫，記錄了當地的刑罰、飲食、房屋，以及對外國人充滿好奇的百姓。'],null,null,'https://en.wikipedia.org/wiki/Hendrick_Hamel')]});
E('famine1670','revival',[1670,1671],'jeonju','joseon people','','hjg',['The Great Famine','庚辛大饑荒'],['Cold summers, hail, drought and cattle plague strike two years running, in the coldest stretch of the Little Ice Age. The state opens its granaries, but hundreds of thousands may have died. It is one of the worst disasters in Korean history.','小冰期最冷的年代，寒夏、冰雹、乾旱與牛瘟接連兩年襲來。官府開倉賑濟，仍可能有數十萬人餓死病死，是朝鮮史上最慘重的災難之一。'],{unc:['There was no reliable count. Some officials at the time guessed a million deaths, which would be close to one person in ten.','沒有可靠的統計。當時有官員估計死亡近百萬，約占人口十分之一。']});
E('sukjong1694','revival',[1680,1701],'hanyang','joseon','sukjong jangbin','skj jhb',['Turning the government over','肅宗換局與張禧嬪'],['King Sukjong keeps the factions weak by dismissing one party entirely and calling in its rival: in 1680, 1689 and 1694. The fall and return of Queen Inhyeon and the rise of Consort Jang go with each swing. In 1701 Jang is made to drink poison.','肅宗用「換局」控制黨爭，把一整黨趕出朝廷，再起用對手，1680、1689、1694 年三度翻轉。仁顯王后被廢又復位，張禧嬪由寵妃升為王妃又被貶，都隨之起落。1701 年，張氏被賜死。'],{unc:['Popular novels and television make Jang a schemer and Inhyeon a saint. Most of what we know was written by the faction that won.','小說與電視劇常把張禧嬪寫成惡女、仁顯王后寫成賢后。但留下的記載，多半出自最後獲勝的那一黨。']});
E('anyb1693','revival',{y:1693,y2:1696},'ulleung','people joseon japan','anyb','ayb zAyb lia',['A fisherman argues for an island','安龍福與鬱陵島'],['Korean and Japanese fishermen quarrel over Ulleungdo, and An Yong-bok is carried off to Japan. He talks his case through three domains. In January 1696 the shogunate forbids its people to sail there. An goes back on his own, and Joseon punishes him with exile.','朝鮮與日本漁民在鬱陵島起衝突，安龍福被帶到日本，沿途據理力爭。1696 年一月，幕府下令禁止日本人前往鬱陵島。安龍福之後又自行渡海交涉，卻被朝廷判處流放。'],{r:[R('people','anyb','busan ulleung yonago')],unc:['Korea says An also won recognition of Dokdo and cites the record of his statements in the Annals. Japan says the ban covered only Ulleungdo, that An held no office and that his testimony contains errors.','韓國主張安龍福也讓日本承認獨島屬朝鮮，依據是《肅宗實錄》記載的供詞。日本則主張禁令只涉及鬱陵島，安龍福沒有官方身分，供詞也有不少錯誤。']});
E('paektu1712','revival',{y:1712},'paektu','qing joseon','sukjong','pkt skj',['A stone on the mountain','白頭山定界碑'],['The Manchus claim Mount Paektu as the birthplace of their clan and send an officer, Mukedeng, to mark the frontier. The stele names the Yalu in the west and the Tumen in the east.','滿洲人視長白山為祖先發祥地，康熙派穆克登前來勘定邊界。碑文以西為鴨綠、東為土門為界。'],{r:[R('qing',['Mukedeng\'s survey','穆克登勘界'],'41.8,126.9 paektu')],unc:['In the 1880s Seoul argued that the "Tumen" on the stone was a different stream, so that Gando lay in Korea. The Qing said it was simply the Tumen River. In 1909 Japan, acting for Korea, accepted the Qing reading in exchange for railway and mining rights.','1880 年代，朝鮮主張碑上的「土門」是另一條河，間島因此屬於朝鮮；清朝則認為就是圖們江。1909 年，日本代表韓國接受清朝的說法，換取鐵路與礦權。']});
E('yiinjwa1728','revival',{y:1728,m:4},'cheongju','rebels joseon','yeongjo','zYil yjo',['A rumour of poison','李麟佐之亂'],['Yeongjo, son of a palace servant, is accused of poisoning his brother with crab and persimmons. Yi In-jwa takes Cheongju in mourning clothes and marches on the capital. The revolt is over in weeks. Yeongjo answers with a policy of balance between the factions.','生母出身低微的英祖，被傳言毒死了兄長景宗。李麟佐身穿喪服起兵，攻下清州，進逼漢城，幾週內就被平定。英祖此後推行「蕩平策」，在各黨派之間維持平衡。'],{r:[R('rebels',['Yi In-jwa','李麟佐'],'cheongju 37.0,127.27')]});
E('sado1762','revival',{y:1762,m:7,d:12},'hanyang','joseon','yeongjo sado hyegyeong','sdo mlh yjo',['The prince in the rice chest','思悼世子之死'],['For years the king has humiliated his heir, and the prince has grown violent and killed servants. In July Yeongjo orders him into a wooden rice chest. He dies there on the eighth day. His ten-year-old son has begged for his life.','多年來英祖當眾羞辱世子，世子精神失常，屢屢殺害宮人。七月，英祖命他進入木製米櫃，第八天氣絕。世子十歲的兒子曾跪求祖父饒命。'],{works:[W(['Memoirs of Lady Hyegyeong','《恨中錄》'],['Lady Hyegyeong, 1795–1805','惠慶宮洪氏，1795–1805 年'],['His widow writes with rare openness about his illness, and defends her own family.','世子的遺孀少見地寫出丈夫的病情，也為自己的娘家辯護。'],null,null,'https://en.wikipedia.org/wiki/Memoirs_of_Lady_Hyegy%C5%8Fng')],unc:['One view stresses mental illness and the king\'s fear for the dynasty. Another, popular since the twentieth century, sees a plot by the Noron faction. The memoir supports the first but was written by an interested party.','一派強調世子的精神疾病與英祖為保全王室的考量；另一派認為是老論派的政治陰謀。《恨中錄》支持前者，但作者自己也是當事人。']});
E('bukhak1778','revival',[1776,1780],'hanyang','people joseon qing','jeongjo parkjg','jjo kyj',['Learning from the "barbarians"','奎章閣與北學'],['On his first day as king Jeongjo says, "I am the son of Crown Prince Sado." He builds a royal library and hires men barred by birth from office. One, Pak Chega, returns from Beijing in 1778 and says Korea should copy Qing carts, bricks and trade. Two years later Pak Chiwon travels to Rehe.','正祖即位當天就說：「寡人是思悼世子之子。」他設立奎章閣，起用因庶出而不得任官的人才。其中朴齊家 1778 年從北京回來，主張學習清朝的車輛、磚瓦與商業。兩年後，朴趾源也隨使團遠赴熱河。'],{r:[R('people',['Envoys to Beijing','赴北京的使團'],'hanyang pyongyang uiju mukden 41.1,121.1 40.1,119.6')],works:[W(['Discourse on Northern Learning','《北學議》'],['Pak Chega, 1778','朴齊家，1778 年'],['His picture of an economy: thrift alone makes a country poor.','他用井水比喻財富：只講節儉反而讓國家變窮。'],'夫財譬則井也，汲則滿，廢則竭','Wealth is like a well: draw from it and it fills, abandon it and it runs dry.',ws('北學議')),W(['The Jehol Diary','《熱河日記》'],['Pak Chiwon, 1780','朴趾源，1780 年'],['A witty travel book that laughs at Korean gentlemen who despise the Qing without looking at it.','幽默的遊記，嘲笑那些從不正眼看清朝卻一味鄙視它的兩班士大夫。'],null,null,'https://zh.wikipedia.org/wiki/'+encodeURIComponent('朴趾源'))]});
E('hwaseong1796','revival',[1794,1796],'suwon','joseon people','jeongjo jeongyy','hws jjo cyy',['A fortress for a father','水原華城'],['Jeongjo moves his father\'s grave to Suwon and builds a model city around it. Jeong Yak-yong designs cranes to lift the stone, and labourers are paid wages. In 1795 the king leads a grand procession there for his mother\'s sixtieth birthday.','正祖把父親的陵墓遷到水原，並在旁邊興建一座新城。丁若鏞設計起重機吊運石材，工人都領工資。1795 年，正祖率領盛大的隊伍前來，為母親慶祝六十大壽。'],{r:[R('joseon','jeongjo','hanyang suwon')]});
E('sinyu1801','revival',{y:1801,m:4,d:8},'hanyang','joseon people','jeongyy','c1801 cyy jjo',['The persecution of 1801','辛酉迫害'],['Korean scholars had founded a Catholic church by themselves, from books. Jeongjo looked away. After his sudden death the regent for the boy king strikes at believers and at the late king\'s allies together. Jeong Yak-yong is banished south for eighteen years, and writes his great books there.','朝鮮學者靠著讀漢文書籍，自行建立了天主教會，正祖多半睜一隻眼閉一隻眼。他猝逝後，替幼主攝政的貞純王后，同時打擊教徒與先王的班底。丁若鏞被流放南方十八年，在那裡寫下傳世著作。'],{r:[R('people','jeongyy','hanyang jeonju gangjin')],works:[W(['The Mind of Governing the People','《牧民心書》'],['Jeong Yak-yong, 1818','丁若鏞，1818 年'],['A handbook for magistrates, written in exile. Its message is that officials exist for the people, not the other way round.','流放期間寫成的地方官手冊，主張官員是為百姓而設，不是百姓為官員而生。'],null,null,'https://en.wikipedia.org/wiki/Ch%C5%8Fng_Yagyong')]});
E('hong1812','closed',{y:1812,m:1},'jeongju','rebels joseon','hongkn','hgn akc',['The north-west rises','洪景來起義'],['Queens\' families, above all the Andong Kim, now sell offices. The north-west pays heavy taxes but its men rarely rise at court. Hong Gyeong-nae takes several counties above the Cheongcheon River, then holds out in Chongju for months until the wall is blown up.','外戚安東金氏等家族把持朝政，賣官鬻爵。平安道賦稅沉重，當地人卻很難出頭。洪景來起兵攻下清川江以北多個郡縣，後來退守定州數月，直到城牆被炸開。'],{r:[R('rebels','hongkn','39.77,125.4 jeongju'),R('joseon',['Government troops','官軍'],'hanyang pyongyang jeongju')]});
E('tonghak1860','closed',{y:1860,m:5,y2:1864},'gyeongju','people joseon russia','choejeu','cju akc',['Heaven is within everyone','東學創教'],['The Qing has just lost Beijing to the British and French and hands the Ussuri coast to Russia, which now touches Korea. In Gyeongju Choe Je-u hears a voice and founds "Eastern Learning": everyone carries heaven within. In 1862 revolts spread from Jinju. In 1864 he is beheaded.','清朝剛在英法聯軍下丟掉北京，又把烏蘇里江以東割給俄國，俄國從此與朝鮮接壤。慶州的崔濟愚自稱得天啟，創立「東學」，主張人人心中有天。1862 年，民亂從晉州蔓延各地。1864 年，他被斬首。'],{set:'russia:ussurir',zoom:[10,13]});
E('daewongun1866','closed',{y:1864,y2:1866},'hanyang','joseon people','daewon gojong','dwg c1866',['The regent shuts the door','大院君攝政'],['A poor royal cousin sees his eleven-year-old son become King Gojong and rules for him. He breaks the in-law clans, taxes the yangban and rebuilds the old palace at great cost. In 1866 he orders the Catholics destroyed: nine French priests and some 8,000 believers die.','一位落魄王族的十一歲兒子被立為高宗，他以大院君身分攝政。他打擊外戚，向兩班課稅，又耗費鉅資重建景福宮。1866 年他下令剷除天主教，九名法國神父與約八千名信徒遇害。'],{unc:['The number of victims is an estimate from church tradition and covers several years; the exact figure is unknown.','八千人是教會流傳的估計，涵蓋好幾年，確切人數不明。']});
E('byeongin1866','closed',{y:1866,m:10},'ganghwa','france joseon','roze daewon','fre uig',['The French on Ganghwa','丙寅洋擾'],['An American ship, the General Sherman, had been burned at Pyongyang in summer. In October a French admiral comes to avenge the priests, takes Ganghwa and is beaten back from a temple fort by tiger hunters. He sails off with silver and the royal library\'s books, which come home only in 2011.','夏天，美國商船舍門將軍號在平壤被焚毀。十月，法國艦隊為神父復仇，攻占江華島，卻在鼎足山城被獵虎砲手擊退。法軍帶走白銀與外奎章閣藏書，這批書直到 2011 年才回到韓國。'],{r:[R('france','roze','37.3,124.6 37.2,126.1 ganghwa')]});
E('sinmi1871','closed',{y:1871,m:6,d:10},'ganghwa','usa joseon','eoja daewon','use dwg',['The Americans on Ganghwa','辛未洋擾'],['Five American warships come to ask about the General Sherman and are fired on in the strait. Marines storm the forts. At Gwangseong some 243 Koreans die with General Eo Jae-yeon, against three Americans. Seoul still will not talk, and the Daewongun puts up stones that say peace is treason.','五艘美國軍艦前來追問舍門將軍號事件，在海峽遭砲擊。陸戰隊攻上砲臺，廣城堡守將魚在淵與約 243 人戰死，美軍陣亡三人。朝鮮依舊拒絕談判，大院君在各地豎立「斥和碑」，宣示主和就是賣國。'],{r:[R('usa',['Rodgers\'s squadron','羅傑斯艦隊'],'37.2,124.6 37.1,126.2 ganghwa')]});
E('ganghwa1876','open',{y:1875,m:9,d:20,y2:1876},'ganghwa','japan joseon','gojong queenmin','gwi t1876',['Japan opens the door','雲揚號與江華條約'],['Gojong now rules himself, with his capable queen, and the Daewongun is out. Japan sends the gunboat Un\'yō to sound the coast, and it duels with the Ganghwa forts. The treaty that follows opens Busan and two more ports and lets Japanese be tried by their own consuls.','高宗親政，精明的閔妃掌握實權，大院君下台。日本派雲揚號測量沿海，與江華島砲臺交火。隨後簽訂的條約開放釜山等三個港口，日本人在朝鮮犯罪由日本領事審判。'],{r:[R('japan',['The Un\'yō','雲揚號'],'shimonoseki 34.2,126.0 36.5,125.7 ganghwa')],works:[W(['Treaty of Ganghwa, Article 1','〈江華島條約〉第一款'],['Japan and Joseon, 1876','日本與朝鮮，1876 年'],['The phrase sounds generous. Its purpose was to cut Joseon off from the Qing.','文字看似尊重，用意是切斷朝鮮與清朝的宗藩關係。'],'朝鮮國自主之邦，保有與日本國平等之權','Joseon, being an independent state, enjoys the same sovereign rights as Japan.',ws('江華島條約'))]});
E('imo1882','open',{y:1882,m:7,d:23},'hanyang','people joseon qing japan','daewon queenmin','zImo eme dwg',['Sand in the rice','壬午兵變'],['Soldiers unpaid for thirteen months are given rice mixed with sand and chaff, while a new unit under Japanese officers eats well. They riot, kill ministers and burn the Japanese legation. The queen escapes in disguise. The Qing lands 3,000 men, seizes the Daewongun and stays.','舊軍十三個月沒領到軍餉，發下來的米又摻了沙子與米糠，由日本教官訓練的新軍卻待遇優厚。士兵暴動，殺死大臣，焚燒日本公使館，閔妃化裝逃走。清朝派三千人登陸，誘捕大院君，並從此駐軍。'],{r:[R('qing',['Wu Changqing\'s troops','吳長慶部隊'],'37.4,122.6 37.0,126.5 hanyang')]});
E('gapsin1884','open',{y:1884,m:12,d:4},'hanyang','people joseon qing japan','kimok yuan queenmin','kap',['Three days of reform','甲申政變'],['Young reformers under Kim Ok-gyun use a banquet at the new post office to seize the king, trusting in Japanese help. They announce equality and an end to Qing overlordship. On the third day Yuan Shikai\'s 1,500 men storm the palace. Kim flees to Japan. Both powers agree to give notice before sending troops again.','金玉均等年輕開化派趁郵政局落成宴會發動政變，挾持國王，指望日本援助。他們宣布廢除門閥、脫離清朝。第三天，袁世凱率一千五百名清軍攻入王宮，金玉均逃往日本。清日約定，日後出兵朝鮮要互相知會。'],{r:[R('people','kimok','hanyang chemulpo 36.8,125.6 34.2,126.0 shimonoseki',true)]});
E('hamilton1885','open',{y:1885,m:4,d:15,y2:1887},'geomun','britain joseon russia qing','yuan','zPh phm',['A British flag on a Korean island','英國占領巨文島'],['Britain and Russia nearly go to war over Afghanistan, half a world away. To block the Russian fleet at Vladivostok, the Royal Navy occupies a Korean harbour without asking. It leaves in 1887, after the Qing obtains a Russian promise not to take Korean land.','英俄為了半個地球外的阿富汗險些開戰。英國海軍為了封鎖海參崴的俄國艦隊，未經同意就占領朝鮮的巨文島。清朝取得俄國不占朝鮮領土的承諾後，英軍才在 1887 年撤走。'],{r:[R('britain',['The Royal Navy','英國艦隊'],'32.2,125.0 geomun')]});
E('tonghak1894','open',{y:1894,m:2,d:15},'jeonju','tonghak joseon','jeonbj','thk zTh jbj',['The peasants take Jeonju','東學農民軍攻下全州'],['The magistrate of Gobu taxes even the water. Jeon Bong-jun, a village teacher whose father was beaten to death, leads peasants who sweep through Jeolla and take Jeonju. The court asks the Qing for help. In June the rebels make peace and set up reform offices across the province.','古阜郡守連用水都要抽稅。鄉村教師全琫準的父親被官府打死，他率領農民席捲全羅道，攻下首府全州。朝廷向清朝求援。六月，雙方議和，農民軍在各郡設立「執綱所」推行改革。'],{grp:'th',r:[R('tonghak','jeonbj','gobu 35.28,126.51 jeonju')],set:'tonghak:jeonbukr,jeonnamr'});
E('sino1894','open',{y:1894,m:7,d:23},'hanyang','japan qing joseon','gojong daewon','gabo zTh thk',['Two armies on Korean soil','日軍占領王宮'],['The Qing sends 2,800 men to Asan. Japan, citing the agreement of 1885, lands far more and will not leave. On 23 July it storms the palace and installs a cabinet, which abolishes slavery, the class system and the old examinations. Two days later the war with China begins.','清朝派兩千八百人到牙山。日本援引 1885 年的約定，派出更多軍隊並拒絕撤走，七月二十三日攻占王宮，扶植新內閣，廢除奴婢、身分制度與科舉。兩天後，甲午戰爭爆發。'],{grp:'th',r:[R('qing',['Qing troops','清軍'],'38.6,121.4 37.0,125.6 asan'),R('japan',['Japanese troops','日軍'],'shimonoseki 34.1,126.0 36.4,125.7 chemulpo hanyang')]});
E('ugeumchi1894','open',{y:1894,m:12},'gongju','japan joseon tonghak','jeonbj','thk zTh jbj',['Ugeumchi','牛禁峙之戰'],['Jeon rises again, now against Japan. Tens of thousands with bamboo spears and matchlocks charge a pass near Gongju and are mown down by rifles and machine guns. The uprising is hunted down village by village. Jeon is hanged in the spring.','全琫準再度起兵，這次矛頭指向日本。數萬人拿著竹槍與火繩槍，衝向公州附近的山口，被步槍與機槍成片掃倒。起義者被逐村追剿，全琫準隔年春天遭處死。'],{grp:'th',r:[R('tonghak','jeonbj','jeonju 36.2,127.1 gongju'),R('japan',['Japanese and government troops','日軍與官軍'],'hanyang gongju')],set:'joseon:jeonbukr,jeonnamr',unc:['Estimates of the dead run from tens of thousands to well over a hundred thousand. In the South it is now officially a revolution; earlier official histories called it a bandit rising.','死亡人數從數萬到十多萬都有說法。韓國現在正式稱為「革命」，舊官方史書則稱「東匪之亂」。']});
E('hongbeom1895','open',{y:1895,m:1,d:7},'hanyang','joseon japan qing','gojong','gabo',['Independence, on paper','洪範十四條'],['With the Qing beaten, Gojong swears an oath at the ancestral shrine to end reliance on China. In April the Treaty of Shimonoseki confirms it. Then Russia, France and Germany force Japan to give Liaodong back, and the queen turns to Russia.','清朝戰敗，高宗在宗廟宣誓不再依附清國，四月的馬關條約加以確認。接著俄、法、德三國迫使日本歸還遼東，閔妃轉而拉攏俄國。'],{works:[W(['The Fourteen Articles','〈洪範十四條〉'],['Gojong, January 1895','高宗，1895 年 1 月'],['The first article of the oath.','誓詞的第一條。'],'割斷附依淸國慮念確建自主獨立基礎','Cut off all thought of leaning on the Qing and firmly lay the foundation of independence.',ws('洪範十四條'))]});
E('queen1895','open',{y:1895,m:10,d:8},'hanyang','japan joseon','queenmin miura gojong','eme zEul',['The queen is murdered','乙未事變'],['Before dawn a band sent by the Japanese minister Miura Gorō breaks into the palace, kills Queen Min and burns her body. Miura and 47 others are tried in Hiroshima and released for lack of evidence. When a cabinet backed by Japan then orders men to cut their topknots, volunteers take up arms.','天亮前，日本公使三浦梧樓派出的一夥人闖入王宮，殺害閔妃並焚燒遺體。三浦等四十八人在廣島受審，以證據不足釋放。親日內閣接著下令剪髮，各地義兵紛紛起事。'],{unc:['That Miura organised the attack is not in doubt. Whether anyone in Tokyo knew beforehand is argued over; some Korean historians accuse Inoue Kaoru. Korean officers and the Daewongun also took part, willingly or not. Who struck the blow remains uncertain.','三浦主使此事沒有疑問。東京高層是否事先知情則有爭論，部分韓國學者認為井上馨是主謀。部分朝鮮軍官與大院君也牽涉其中，是否自願說法不一。親手行凶的是誰，仍不確定。']});
E('agwan1896','open',{y:1896,m:2,d:11},'hanyang','joseon russia people japan','gojong seojp','zAgw zInd phj',['The king in the Russian legation','俄館播遷'],['Hidden in a closed palace women\'s chair, Gojong escapes to the Russian legation and governs from there for a year. The pro-Japanese premier is killed by a crowd. Seo Jae-pil, back from America, starts a newspaper in plain Korean script and a club that calls for a parliament.','高宗躲在宮女的轎子裡逃進俄國公使館，在那裡理政一年。親日的總理金弘集被群眾打死。從美國回來的徐載弼創辦純韓文的《獨立新聞》，並成立獨立協會，主張設立議會。']);
E('empire1897','empire',{y:1897,m:10,d:13},'hanyang','empire','gojong','kemp zInd',['An emperor at last','大韓帝國成立'],['Back in a palace beside the foreign legations, Gojong proclaims the Empire of Korea, equal to China and Japan. Trams, telephones and a modern army appear. But he fears his own reformers more, and in December 1898 he bans the Independence Club.','高宗回到緊鄰外國使館的宮殿，宣布成立大韓帝國，與中國、日本平起平坐。首都有了電車、電話與新式軍隊。但他更害怕要求改革的人，1898 年十二月取締獨立協會。'],{zoom:[10,12],set:'empire:hamn,hamr,pyongnr,pyongr,hwangr,gangr,hanr,chungr,jeonbukr,jeonnamr,gyeongbukr,gyeongnamr,jejur,ulleungr'});
E('war1904','empire',{y:1904,m:2,d:9,y2:1905},'chemulpo','japan russia empire','gojong','lia kemp t1905',['Neutral, and occupied','日俄戰爭與獨島'],['Korea declares itself neutral. Japan lands at Chemulpo, sinks two Russian ships and marches through Seoul to the Yalu. In the middle of the war, in January 1905, Tokyo also places the rocks called Takeshima or Dokdo under Shimane prefecture.','韓國宣布中立。日軍仍在濟物浦登陸，兩艘俄艦在港外沉沒，隨後穿過漢城開往鴨綠江。戰爭期間的 1905 年一月，日本把稱為竹島或獨島的岩礁編入島根縣。'],{r:[R('japan',['The Japanese First Army','日軍第一軍'],'shimonoseki 34.1,126.0 36.6,125.6 chemulpo hanyang pyongyang uiju')],unc:['Korea says the rocks were already its own, citing an imperial decree of October 1900 that placed "Seokdo" under Ulleungdo, and that it could not protest once occupied. Japan says Seokdo is not proven to be these rocks, that it had used them since the 1600s and that they belonged to no one in 1905. South Korea has administered them since the 1950s.','韓國主張獨島早已屬於自己，依據是 1900 年 10 月敕令把「石島」劃歸鬱島郡，而且當時已被日軍控制，無法抗議。日本則主張無法證明石島就是竹島，日本人自 17 世紀就利用該島，1905 年時不屬於任何國家。1950 年代起由韓國實際管轄。']});
E('eulsa1905','empire',{y:1905,m:11,d:17},'hanyang','japan empire','ito yiwanyong gojong','t1905 kemp',['The protectorate treaty','乙巳條約'],['Russia is beaten, and Britain and America have accepted Japan\'s claim. Itō Hirobumi surrounds the palace with soldiers and asks each minister in turn. Five of eight give way. Japan takes over Korea\'s foreign relations, and Itō becomes resident-general. Officials kill themselves in protest.','俄國戰敗，英美也默認日本的要求。伊藤博文以軍隊包圍宮殿，逐一逼問大臣，八人中五人同意。韓國的外交權移交日本，伊藤出任首任統監。多名官員自盡抗議。'],{unc:['Gojong never signed or ratified it and told foreign rulers so. South Korea holds the treaty void from the start because of the threats. Japan\'s position is that it was valid under the law of the time. The 1965 treaty says only that it is "already null and void".','高宗從未簽署或批准，並寫信告訴各國君主。韓國主張條約在脅迫下簽訂，自始無效；日本的立場是依當時國際法有效。1965 年的條約只寫「已經無效」。']});
E('hague1907','empire',{y:1907,m:7},'hanyang','empire japan people','gojong ito','zHag zDebt nam rig',['Three envoys and a dismissed army','海牙密使與解散軍隊'],['All year people give up tobacco to pay the national debt to Japan. Three envoys reach the peace conference at The Hague and are shut out. Itō uses it to force Gojong off the throne. On 1 August the army is disbanded; its men fight at Seoul\'s South Gate and then join the "righteous armies".','這一年，民眾戒菸捐錢，想替國家還清日本的債。高宗派三名密使到海牙和平會議控訴，被拒於門外。伊藤趁機逼高宗退位。八月一日韓國軍隊被解散，士兵在漢城南大門激戰，隨後加入各地義兵。']);
E('righteous1908','empire',{y:1907,m:9,y2:1909},'cheongju','people japan','','rig',['The righteous armies','丁未義兵'],['Dismissed soldiers, scholars, tiger hunters and farmers fight in small bands in the hills. Japanese troops burn villages to deny them shelter. By Japan\'s own count there are 2,851 clashes and more than 16,000 insurgent dead.','被解散的士兵、儒生、獵虎人與農民組成小隊，在山區作戰。日軍焚燒村莊，不讓義兵藏身。依日方統計，共有 2,851 次交戰，義兵死亡一萬六千多人。'],{r:[R('people',['Bands moving toward Seoul','向漢城推進的義兵'],'37.34,127.95 37.5,127.5 37.6,127.2',true)],works:[W(['The Tragedy of Korea','《朝鮮的悲劇》'],['F. A. McKenzie, 1908','麥肯齊，1908 年'],['A British-Canadian reporter who went to find the fighters. He took the best-known photograph of them.','親自深入山區尋找義兵的英籍加拿大記者，最著名的義兵照片就出自他手。'],null,null,'https://en.wikipedia.org/wiki/Righteous_armies')]});
E('ahn1909','empire',{y:1909,m:10,d:26},'harbinr','people japan empire','anjg ito','zAn pkt',['Shots at Harbin','安重根刺殺伊藤博文'],['An Jung-geun, who has fought with the righteous armies from Russian soil, shoots Itō Hirobumi on the platform at Harbin station. At his trial he lists fifteen crimes, the queen\'s murder first. He is hanged on 26 March 1910, leaving an essay on peace in East Asia unfinished.','曾在俄國境內率領義兵作戰的安重根，在哈爾濱車站月台槍殺伊藤博文。他在法庭上列舉伊藤十五條罪狀，第一條就是殺害閔妃。1910 年三月二十六日他被處死，留下未完成的〈東洋平和論〉。'],{r:[R('people','anjg','vladi 44.4,131.1 44.6,129.6 harbinr')],unc:['He is a national hero in both Koreas and honoured in China. Japanese officials have called him a convicted murderer. Whether Itō opposed or supported annexation by then is still debated.','安重根在南北韓都是民族英雄，在中國也受紀念；日本官方則曾稱他是被判死刑的罪犯。伊藤當時對併合究竟贊成還是反對，學界仍有討論。']});
E('annex1910','empire',{y:1910,m:8,d:29},'hanyang','japan empire','yiwanyong','t1910 kemp',['Annexation','日韓併合'],['With gendarmes on every corner, Prime Minister Yi Wan-yong signs on 22 August. It is announced a week later. After 518 years the Joseon royal house rules nothing, and Korea is a colony called Chōsen.','憲兵遍布街頭，總理李完用在八月二十二日簽字，一週後公布。延續五百一十八年的朝鮮王室失去江山，韓國成為日本殖民地「朝鮮」。'],{zoom:[10,12],set:'japan:hamn,hamr,pyongnr,pyongr,hwangr,gangr,hanr,chungr,jeonbukr,jeonnamr,gyeongbukr,gyeongnamr,jejur,ulleungr',works:[W(['Annexation Treaty, Article 1','〈日韓合併條約〉第一條'],['Japan and Korea, 1910','日本與韓國，1910 年'],['The wording makes it look like a gift from one emperor to another.','條文寫得像是一位皇帝主動讓給另一位皇帝。'],'韓國皇帝陛下將關於韓國全部一切統治權，完全且永久讓與日本國皇帝陛下','His Majesty the Emperor of Korea makes complete and permanent cession to His Majesty the Emperor of Japan of all rights of sovereignty over the whole of Korea.',ws('日韓合併條約'))],unc:['South Korea holds that the treaty was void from the start: it was imposed by force, and Emperor Sunjong\'s own signature is missing from the proclamation. Japan holds that it was valid when made. The two states left the point open in 1965.','韓國主張條約自始無效：它是在武力下強加的，公布的詔書也沒有純宗的親筆署名。日本主張簽訂當時有效。兩國在 1965 年刻意保留這個分歧。']});
A.intro=['Korea came out of the Imjin War ruined and was soon caught between a dying Ming and a rising Qing. Two centuries of guarded peace followed, with famine, factions and a late flowering. Then foreign ships came, and in 1910 the country disappeared from the map.','朝鮮剛從壬辰倭亂的廢墟中站起來，就夾在衰亡的明朝與崛起的清朝之間。此後是兩百年的戒備與和平，有饑荒、有黨爭，也有文化中興。接著外國船艦到來，1910 年，這個國家從地圖上消失。'];
A.caveats=[['Provinces are drawn roughly. Colours show who controls an area, not a tributary relationship: from 1637 to 1895 Joseon was a tributary of the Qing but governed itself.','各道只畫出大概範圍。顏色表示實際控制，不表示宗藩關係：1637 到 1895 年朝鮮向清朝稱臣納貢，內政則自理。'],['From 1904 Japanese troops were stationed across Korea; the map changes colour only at annexation in 1910.','1904 年起日軍已駐紮韓國各地，地圖到 1910 年併合時才改變顏色。'],['Korean sources before 1896 use lunar dates. They are converted to the Western calendar, and a few are known only to the month.','1896 年以前的朝鮮史料使用農曆，這裡換算成西曆，少數只能確定月份。']];
A.power={title:['Who controls Korea','誰控制朝鮮'],body:['Watch the neighbours change: Ming, Qing, Russia, Japan.','注意周圍的鄰居一個個更換：明、清、俄國、日本。']};
const idx=['horan','revival','closed','open','empire'];
const D=e=>{const d=e.date;return d.y*400+(d.m||0)*32+(d.d||0)};
A.events.sort((a,b)=>idx.indexOf(a.phase)-idx.indexOf(b.phase)||D(a)-D(b));
