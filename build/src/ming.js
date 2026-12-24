const MS=['History of Ming','《明史》'],MSA=['Zhang Tingyu and others, 1739','張廷玉等，1739 年'],BL=['Record of the North at the End of Ming','《明季北略》'],BLA=['Ji Liuqi, 1671','計六奇，1671 年'];
A.meta={id:'ming',title:['Ming Dynasty Atlas','明代地圖'],short:['Ming','明'],sub:['From a beggar monk to the hill behind the palace (1368–1662): how Ming drove out the Mongols, sailed to Africa, and fell to rebels and Manchus','從乞食和尚到煤山（1368–1662）：明朝趕走蒙古、遠航非洲，最後亡於流寇與滿洲'],accent:'#a8322a'};
A.map={geo:'eastasia',bbox:[12,52,88,142],gridStep:5,focusSpan:[9,13],views:{all:{n:['Whole map','全圖'],bbox:[9,52,84,143]},north:{n:['Northern frontier','北方邊防'],bbox:[33,51,98,128]},east:{n:['Coast and Korea','沿海與朝鮮'],bbox:[22,42,112,136]},south:{n:['South','南方'],bbox:[17,33,97,123]}},
labels:[{ll:[36,123.5],n:['Yellow Sea','黃海'],k:'sea'},{ll:[28,124.5],n:['East China Sea','東海'],k:'sea'},{ll:[16,114.5],n:['South China Sea','南海'],k:'sea'},{ll:[39.5,135],n:['Sea of Japan','日本海'],k:'sea'},{ll:[43.4,106],n:['Gobi','戈壁']},{ll:[30.25,116.6],n:['Yangtze','長江'],k:'river'},{ll:[36.3,110.5],n:['Yellow River','黃河'],k:'river'}]};
A.traditions={hist:{n:['History','史實'],short:['History','史實'],c:'#2f6f8f',d:['Based mainly on English Wikipedia, with gaps filled from standard chronologies. What famous works say is shown separately on the event.','以英文維基百科為主，不足處以通行年表補上。名著的說法另外列在事件裡。']}};
A.phases=[{id:'found',c:'#a8322a',n:['Founding','開國'],span:['1368–1402','1368–1402']},{id:'yongle',c:'#c98a2b',n:['Yongle and the fleets','永樂與下西洋'],span:['1403–1435','1403–1435']},{id:'mid',c:'#3d6fb0',n:['Mongols and pirates','土木堡到倭寇'],span:['1449–1571','1449–1571']},{id:'wanli',c:'#2e8b57',n:['Wanli','萬曆'],span:['1572–1620','1572–1620']},{id:'fall',c:'#5b4f99',n:['Collapse','明亡'],span:['1621–1662','1621–1662']}];
A.groups={jingnan:['The Jingnan war','靖難之役'],tumu:['The Tumu crisis','土木之變'],imjin:['The war in Korea','萬曆朝鮮之役'],end:['1644','甲申之變'],south:['Southern Ming','南明']};
F(`ming #a8322a 明 | Zhu clan (Ming) | 朱氏（明） | Ming | 明
yan #c98a2b 燕 | Zhu Di (Prince of Yan) | 朱棣（燕王） | Prince of Yan | 燕王
nyuan #2f7f9a 元 | Northern Yuan and Eastern Mongols | 北元與韃靼（東蒙古） | Mongols | 蒙古
oirat #6d8f3a 瓦 | Esen (Oirats) | 也先（瓦剌） | Oirats | 瓦剌
jurchen #8a7a4a 女 | Jurchen tribes | 女真諸部 | Jurchens | 女真
qing #3b5fa8 清 | Aisin Gioro clan (Later Jin, then Qing) | 愛新覺羅氏（後金，後改清） | Later Jin / Qing | 後金／清
joseon #5f9a8a 朝鮮 | Yi clan (Joseon) | 李氏（朝鮮） | Joseon | 朝鮮
japan #b0506a 日 | Japan | 日本
viet #b5732d 越 | Dai Viet | 大越
tibet #9c6b8f | Tibet | 西藏
moghul #7a6a3a | Eastern Chagatai states | 東察合台諸國
burma #8a6a3a 緬 | Burma | 緬甸
wokou #4a4a4a 倭 | Wokou pirates | 倭寇
ning #7a4b8a 寧 | Zhu Chenhao (Prince of Ning) | 朱宸濠（寧王） | Prince of Ning | 寧王
shun #c9862b 順 | Li Zicheng (Shun) | 李自成（大順） | Li Zicheng | 李自成
mxia #8a6a9b 夏 | Ming Yuzhen's heirs (Xia) | 明玉珍家族（夏） | Xia (Sichuan) | 夏
xi #7a4b2a 西 | Zhang Xianzhong (Xi) | 張獻忠（大西） | Zhang Xianzhong | 張獻忠
dutch #d07a2a | Dutch East India Company | 荷蘭東印度公司 | Dutch | 荷蘭
zheng #2e8b57 鄭 | Zheng Chenggong (Ming loyalist) | 鄭成功（明鄭） | Zheng | 明鄭`);
REG(`mongolia nyuan 5.0 47.0,104.6 47.2,102.8 47.8,109.6 46.4,97.6 44.2,104.0 45.0,111.6 48.8,114.6 49.6,99.6 43.8,116.6 | Mongolia | 蒙古高原
ordos nyuan 2.0 39.6,109.0 38.8,108.4 | Ordos | 河套
chahar nyuan 2.2 42.2,117.6 42.6,120.6 42.0,114.0 | Southern Mongolia | 漠南
manchuria jurchen 3.8 44.6,125.6 46.0,128.0 47.4,130.0 44.4,130.6 42.6,126.4 43.0,129.4 | Jurchen lands | 女真地
jianzhou jurchen 1.4 41.7,124.9 41.6,126.0 | Jianzhou | 建州
liaodong nyuan 1.9 41.3,123.2 41.8,123.4 40.4,122.6 39.6,122.2 | Liaodong | 遼東
liaoxi nyuan 1.3 41.1,121.1 40.6,120.7 | Liaoxi | 遼西
beizhili ming 2.3 39.4,116.2 39.9,116.4 37.8,115.2 40.0,118.8 36.4,114.8 | North Zhili | 北直隸
shanxi nyuan 2.2 37.9,112.5 39.9,113.2 36.2,111.8 | Shanxi | 山西
shandong ming 2.2 36.4,117.6 36.8,120.2 35.4,116.4 | Shandong | 山東
henan ming 2.2 34.0,113.6 34.8,114.3 34.6,111.8 32.6,113.4 | Henan | 河南
shaanxi nyuan 2.6 34.8,108.0 34.3,109.0 36.8,109.2 33.0,107.4 | Shaanxi | 陝西
gansu nyuan 2.6 35.6,104.6 38.4,102.0 38.9,100.4 38.5,106.3 39.8,98.2 | Gansu and Ningxia | 甘肅、寧夏
nanzhili ming 2.2 32.0,118.2 32.5,117.0 32.4,119.4 33.6,119.2 31.3,120.4 30.4,118.0 | South Zhili | 南直隸
zhejiang ming 1.9 29.4,120.0 30.2,120.2 28.4,120.4 | Zhejiang | 浙江
jiangxi ming 2.2 27.8,115.4 28.7,115.9 26.0,115.0 | Jiangxi | 江西
fujian ming 1.9 26.2,118.4 25.0,117.6 26.8,119.4 | Fujian | 福建
huguang ming 2.6 29.6,112.4 30.6,114.3 32.0,112.1 28.2,112.9 26.8,111.6 | Huguang | 湖廣
guangdong ming 2.3 23.4,113.0 22.4,111.0 24.0,115.6 19.4,109.8 | Guangdong | 廣東
guangxi ming 2.3 23.8,108.8 22.8,108.3 25.0,110.2 | Guangxi | 廣西
sichuan mxia 2.8 30.4,104.8 30.7,104.1 29.6,106.5 32.0,106.4 28.4,104.0 | Sichuan | 四川
guizhou nyuan 2.0 26.8,107.0 26.6,105.6 | Guizhou | 貴州
yunnan nyuan 2.8 25.0,102.0 25.6,100.2 23.6,102.0 | Yunnan | 雲南
xinjiang moghul 5.0 42.8,88.6 41.7,83.6 44.0,82.0 39.5,77.0 37.5,80.0 43.0,93.2 | Moghulistan and Turpan | 東察合台、吐魯番
tibetr tibet 5.0 31.0,91.0 29.7,91.1 31.6,96.0 32.4,87.0 34.6,95.0 30.8,81.6 | Tibet | 西藏
korea joseon 2.4 37.6,127.4 37.9,126.6 39.4,126.2 35.8,128.4 35.2,127.0 | Joseon | 朝鮮
japanr japan 3.4 35.4,137.2 34.9,135.6 35.4,139.4 34.2,132.6 33.0,130.8 38.4,140.6 | Japan | 日本
vietr viet 2.4 20.6,105.6 21.0,105.8 19.0,105.4 22.0,104.8 | Dai Viet | 大越
burmar burma 3.2 21.6,95.6 21.9,96.0 19.4,96.0 23.6,96.4 | Burma | 緬甸`);
SITE(`beijing 39.90,116.40 city | Beiping / Beijing | 北平／北京
nanjing 32.05,118.78 city | Nanjing | 南京（應天）
kunming 25.04,102.71 city | Kunming | 昆明
buir 47.85,117.9 battle ~ | Buir Lake | 捕魚兒海（貝爾湖）
baigou 39.1,116.0 battle ~ | Baigou River | 白溝河
jinan 36.67,117.0 city | Jinan | 濟南
lingbi 33.55,117.55 battle | Lingbi | 靈璧
liujiagang 31.52,121.25 city | Liujiagang | 劉家港 | Taicang, Jiangsu | 今江蘇太倉
changle 25.97,119.55 city | Changle | 長樂 | Near Fuzhou | 今福州長樂
champa 13.78,109.22 city | Champa (Qui Nhon) | 占城（歸仁）
hanoi 21.03,105.85 city | Dong Quan (Hanoi) | 東關（河內）
chilang 21.7,106.65 battle ~ | Chi Lang Pass | 支棱關
ononr 48.6,110.6 battle ~ | Onon River | 斡難河
yumuchuan 42.4,115.6 city ~ | Yumuchuan | 榆木川 | Inner Mongolia, site debated | 今內蒙古，位置有爭議
tumu 40.38,115.60 battle | Tumu | 土木堡
datong 40.09,113.30 city | Datong | 大同
nanchang 28.68,115.88 battle | Nanchang | 南昌
anqing 30.51,117.05 city | Anqing | 安慶
gubeikou 40.69,117.16 city | Gubeikou | 古北口
wangjiangjing 30.88,120.72 battle | Wangjiangjing | 王江涇 | Jiaxing | 今浙江嘉興
taizhou 28.85,121.12 battle | Taizhou | 台州
hengyu 26.6,119.75 battle | Hengyu | 橫嶼 | Ningde, Fujian | 今福建寧德
jiangling 30.35,112.19 city | Jiangling | 江陵
pyongyang 39.02,125.75 battle | Pyongyang | 平壤
hansong 37.57,126.98 city | Hanseong (Seoul) | 漢城
busan 35.10,129.04 city | Busan | 釜山
myeongnyang 34.57,126.31 battle | Myeongnyang | 鳴梁
noryang 34.95,127.88 battle | Noryang | 露梁
hetuala 41.72,124.85 city | Hetu Ala | 赫圖阿拉
sarhu 41.87,123.96 battle | Sarhu | 薩爾滸
shenyang 41.80,123.43 city | Shenyang | 瀋陽
ningyuan 40.62,120.72 battle | Ningyuan | 寧遠 | Xingcheng, Liaoning | 今遼寧興城
songshan 41.03,121.12 battle | Songshan and Jinzhou | 松山、錦州
mizhi 37.75,110.18 city | Mizhi | 米脂
luoyang 34.62,112.45 city | Luoyang | 洛陽
kaifengc 34.80,114.31 city | Kaifeng | 開封
xian 34.26,108.94 city | Xi'an | 西安
shanhaiguan 40.01,119.75 battle | Shanhai Pass | 山海關
chengdu 30.66,104.06 city | Chengdu | 成都
yangzhou 32.39,119.43 battle | Yangzhou | 揚州
fuzhou 26.07,119.30 city | Fuzhou | 福州
ava 21.86,95.98 city | Ava | 阿瓦
xiamen 24.45,118.08 city | Xiamen | 廈門
tainan 23.0,120.2 battle | Fort Zeelandia | 熱蘭遮城 | Tainan | 今臺南`);
WHO(`hongwu ming 1328–1398 | Zhu Yuanzhang (Hongwu) | 朱元璋（明太祖） | Founder of Ming | 明朝開國皇帝
xuda ming 1332–1385 | Xu Da | 徐達 | First general of the founding | 開國第一名將
lanyu ming ?–1393 | Lan Yu | 藍玉 | Broke Northern Yuan, then was executed with 15,000 others | 擊潰北元，後被殺並株連一萬五千人
jianwen ming 1377–1402? | Jianwen Emperor | 朱允炆（建文帝） | Vanished when his uncle took Nanjing | 南京城破後下落不明
yongle yan 1360–1424 | Zhu Di (Yongle) | 朱棣（明成祖） | Took the throne from his nephew | 從姪子手中奪位的永樂皇帝
fangxiaoru ming 1357–1402 | Fang Xiaoru | 方孝孺 | Scholar who would not write for the usurper | 拒絕為篡位者起草詔書的學者
zhenghe ming 1371–1433/1435 | Zheng He | 鄭和 | Muslim eunuch admiral from Yunnan | 雲南出身的穆斯林宦官、艦隊統帥
leloi viet 1385–1433 | Le Loi | 黎利 | Drove Ming out of Vietnam | 把明軍趕出越南
esen oirat 1407–1455 | Esen Taishi | 也先 | Oirat leader who captured an emperor | 俘虜明朝皇帝的瓦剌首領
yingzong ming 1427–1464 | Zhu Qizhen (Yingzong) | 朱祁鎮（明英宗） | Captured in 1449, back on the throne in 1457 | 1449 年被俘，1457 年復辟
yuqian ming 1398–1457 | Yu Qian | 于謙 | Saved Beijing, later executed | 保住北京，後來被冤殺
wangyangming ming 1472–1529 | Wang Yangming | 王守仁（陽明） | Philosopher and general | 哲學家兼統帥
altan nyuan 1508–1582 | Altan Khan | 俺答汗 | Tümed Mongol khan | 土默特蒙古首領
wangzhi wokou ?–1560 | Wang Zhi | 汪直（王直） | Merchant prince of the pirates | 海商兼倭寇首領
qijiguang ming 1528–1588 | Qi Jiguang | 戚繼光 | Trained the army that beat the pirates | 練成戚家軍，平定倭寇
zhangjuzheng ming 1525–1582 | Zhang Juzheng | 張居正 | Reforming grand secretary | 推動改革的首輔
wanli ming 1563–1620 | Zhu Yijun (Wanli) | 朱翊鈞（明神宗） | Stopped attending court for decades | 數十年不上朝的萬曆皇帝
lirusong ming 1549–1598 | Li Rusong | 李如松 | Led the Ming army into Korea | 援朝明軍主將
yisunsin joseon 1545–1598 | Yi Sun-sin | 李舜臣 | Korean admiral | 朝鮮水軍名將
konishi japan 1558–1600 | Konishi Yukinaga | 小西行長 | Led the Japanese vanguard | 日軍先鋒
nurhaci qing 1559–1626 | Nurhaci | 努爾哈赤 | Founder of Later Jin | 後金開國之主
hongtaiji qing 1592–1643 | Hong Taiji | 皇太極 | Renamed the state Qing | 改國號為清
yuanchonghuan ming 1584–1630 | Yuan Chonghuan | 袁崇煥 | Defender of Ningyuan, executed as a traitor | 守住寧遠，卻以通敵罪被處死
hongchengchou ming 1593–1665 | Hong Chengchou | 洪承疇 | Ming commander who went over to Qing | 松山兵敗後降清
lizicheng shun 1606–1645 | Li Zicheng | 李自成 | Former post-station worker who took Beijing | 攻陷北京的前驛卒
zhangxianzhong xi 1606–1647 | Zhang Xianzhong | 張獻忠 | Rebel ruler of Sichuan | 割據四川的民變首領
chongzhen ming 1611–1644 | Zhu Youjian (Chongzhen) | 朱由檢（崇禎帝） | Last emperor in Beijing | 北京的末代皇帝
wusangui ming 1612–1678 | Wu Sangui | 吳三桂 | Opened Shanhai Pass to Qing | 引清兵入山海關
dorgon qing 1612–1650 | Dorgon | 多爾袞 | Regent who took Beijing | 率清軍入關的攝政王
shikefa ming 1601–1645 | Shi Kefa | 史可法 | Died with Yangzhou | 與揚州共存亡
koxinga zheng 1624–1662 | Zheng Chenggong | 鄭成功 | Loyalist who took Taiwan | 奉明正朔、攻取臺灣`);
SRC(`md Ming dynasty | 明朝
hw Hongwu Emperor | 明太祖
xd Xu Da | 徐達
yn Ming conquest of Yunnan | 明平雲南之戰
bu Battle of Buir Lake | 捕魚兒海之戰
jn Jingnan campaign | 靖難之役
yl Yongle Emperor | 明成祖
tv Ming treasure voyages | 鄭和下西洋
ym Yongle Emperor's campaigns against the Mongols | 明成祖遠征漠北之戰
tu Tumu Crisis | 土木之變
db Defense of Beijing | 京師保衛戰
yq Yu Qian | 于謙
pn Prince of Ning rebellion | 寧王之亂
wy Wang Yangming | 王守仁
ak Altan Khan | 俺答汗
wk Jiajing wokou raids | 嘉靖大倭寇
qj Qi Jiguang | 戚繼光
zj Zhang Juzheng | 張居正
im Imjin War | 萬曆朝鮮之役
my Battle of Myeongnyang | 鳴梁海戰
ny Battle of Noryang | 露梁海戰
nu Nurhaci | 努爾哈赤
sa Battle of Sarhu | 薩爾滸之戰
nb Battle of Ningyuan | 寧遠之戰
yc Yuan Chonghuan | 袁崇煥
sj Battle of Song-Jin | 松錦之戰
lz Li Zicheng | 李自成
zx Zhang Xianzhong | 張獻忠
sh Battle of Shanhai Pass | 山海關之戰
ws Wu Sangui | 吳三桂
yz Yangzhou massacre | 揚州十日
sm Southern Ming | 南明
kx Koxinga | 鄭成功
x1 Ming Yuzhen | 明玉珍
x2 https://zh.wikisource.org/wiki/%E6%98%8E%E5%8F%B2/%E5%8D%B7316 | History of Ming, ch. 316 (Chinese text) | 《明史》卷316 貴州土司列傳
x3 Naghachu | 納哈出
x4 Esen Taishi | 也先
x5 https://zh.wikisource.org/wiki/%E6%98%8E%E5%8F%B2/%E5%8D%B7309 | History of Ming, ch. 309 (Chinese text) | 《明史》卷309 流賊列傳
x6 https://zh.wikisource.org/wiki/%E6%B8%85%E5%8F%B2%E7%A8%BF/%E5%8D%B74 | Draft History of Qing, ch. 4 (Chinese text) | 《清史稿》卷4 世祖本紀一
x7 Transition from Ming to Qing | 明清鼎革
x8 https://zh.wikipedia.org/wiki/%E9%87%91%E8%81%B2%E6%A1%93 | Chinese Wikipedia: 金聲桓 | 金聲桓（中文維基百科）`);
E('found1368','found',1368,'nanjing','ming nyuan','hongwu xuda','hw xd',['Ming is founded; Beijing taken','明朝建立，收復大都'],['Zhu Yuanzhang, a peasant orphan and former monk, takes the throne at Nanjing in January. By September Xu Da has walked into the Yuan capital. The sixteen northern prefectures return to a Chinese dynasty after more than four hundred years.','貧農孤兒、當過和尚的朱元璋於 1 月在南京稱帝。9 月，徐達進入元大都。燕雲十六州在四百多年後重歸漢人王朝。'],
{r:[R('ming','xuda','nanjing 34.3,117.2 jinan beijing')],works:[W(['Proclamation to the Central Plains','〈諭中原檄〉'],['Attributed to Song Lian, 1367','傳為宋濂起草，1367 年'],['The call to arms sent ahead of the army says it will drive out the northerners and restore China, yet admits that Yuan once held Heaven\'s mandate and promises that Mongols who submit will be treated as subjects.','北伐前發布的檄文宣稱要驅逐胡虜、恢復中華，但也承認元朝曾得天命，並保證願意歸順的蒙古、色目人一視同仁。'],null,null,ws('諭中原檄'))]});
E('north1370','found',[1369,1372],'datong','ming nyuan','xuda','xd md x1 x2',['Shaanxi, Shanxi and Gansu','平定西北'],['Xu Da clears the north-west. In 1372 he goes too far into Mongolia and is beaten. Ming turns to walls and garrisons. Another campaign in 1371 ends the state of Xia that Ming Yuzhen had founded in Sichuan. The native chiefs of Guizhou submit.','徐達掃平西北。1372 年深入漠北遭擊敗，明朝自此轉向修長城、設衛所。1371 年另派大軍入川，滅掉明玉珍之子統治的夏政權；貴州土司也相繼歸附。'],{r:[R('ming','xuda','beijing 37.9,112.5 xian 36.0,103.8'),R('ming',['The 1372 defeat','1372 年北征失利'],'datong 44,108 46.6,105')],set:'ming:sichuan,shanxi,shaanxi,gansu,guizhou'});
E('hu1380','found',1380,'nanjing','ming','hongwu','hw md',['The chancellor is abolished','廢除丞相'],['Zhu Yuanzhang executes his chancellor Hu Weiyong for treason and abolishes the office for ever. Purges kill some 30,000 people linked to Hu over the next decade. From now on the emperor must do everything himself.','朱元璋以謀反罪處死丞相胡惟庸，永遠廢除丞相一職。此後十多年牽連被殺者約三萬人。從此大小政務都由皇帝一人承擔。'],
{works:[W(['Waiting for the Dawn','《明夷待訪錄》'],['Huang Zongxi, 1663','黃宗羲，1663 年'],['A Ming survivor blames this decision for the ruin of the dynasty.','明朝遺民黃宗羲認為，明朝的敗壞就從這個決定開始。'],'有明之無善治，自高皇帝罷丞相始也。','That Ming had no good government began when the founding emperor abolished the chancellor.',ws('明夷待訪錄/置相'))]});
E('yunnan1382','found',[1381,1382],'kunming','ming nyuan','lanyu','yn',['The conquest of Yunnan','平定雲南'],['About 300,000 troops under Fu Youde, Lan Yu and Mu Ying destroy the last Yuan prince in the south-west. A captive boy from here is made a eunuch. He will become Admiral Zheng He.','傅友德、藍玉、沐英率約三十萬大軍，消滅元朝在西南的最後勢力。一名被俘的男孩遭閹割入宮，他就是日後的鄭和。'],{r:[R('ming',['Fu Youde, Lan Yu, Mu Ying','傅友德、藍玉、沐英'],'nanjing 29.0,111.7 26.6,106.7 kunming')],set:'ming:yunnan'});
E('buir1388','found',1388,'buir','ming nyuan','lanyu','bu x3',['Battle of Buir Lake','捕魚兒海之戰'],['Lan Yu finds the camp of the Northern Yuan khan in a sandstorm and captures some 70,000 people. The khan escapes and is murdered by a kinsman. Five years later Zhu Yuanzhang has Lan Yu killed too. Liaodong had come over the year before, when the Yuan commander Naghachu surrendered.','藍玉趁風沙突襲北元大汗營地，俘虜約七萬人。大汗逃脫後被族人所殺。五年後，朱元璋也殺了藍玉。遼東已在前一年隨元將納哈出投降而歸明。'],{r:[R('ming','lanyu','beijing 42.2,117.6 buir')],set:'ming:liaodong,liaoxi',unc:['Liaodong submitted in 1371–1387 and is changed here.','遼東在 1371–1387 年間陸續歸附，這裡一併變更。']});
E('jingnan1399','found',[1399,1400],'baigou','yan ming','yongle jianwen','jn',['The Prince of Yan rebels','燕王起兵'],['The young Jianwen Emperor strips his uncles of their lands. Zhu Di, Prince of Yan, rises at Beiping, saying he only wants to clear away bad advisers. He beats much larger armies on the Baigou River, but fails to take Jinan.','年輕的建文帝削奪諸王權力。燕王朱棣以「清君側」為名在北平起兵，在白溝河擊敗兵力遠勝於己的朝廷大軍，卻攻不下濟南。'],
{grp:'jingnan',r:[R('ming',['Li Jinglong','李景隆'],'jinan 38.3,116.8 baigou'),R('yan','yongle','beijing baigou jinan')],set:'yan:beizhili'});
E('jingnan1402','found',{y:1402,m:7,d:13},'nanjing','yan ming','yongle jianwen fangxiaoru','jn yl',['Nanjing falls; the emperor vanishes','南京城破，建文帝失蹤'],['Zhu Di stops besieging cities, rides past them to the Yangtze, and the gates of Nanjing are opened to him. The palace burns. No one can say for certain that the body in the ashes is the emperor.','朱棣不再攻城，繞過各城直奔長江，南京守將開門迎降。宮中起火，灰燼中的屍體是否為建文帝，無人能確定。'],
{grp:'jingnan',r:[R('yan','yongle','beijing 36.4,115.9 lingbi yangzhou nanjing')],set:'ming:beizhili',works:[W(MS,MSA,['Zhu Di orders Fang Xiaoru to write the edict of accession. Fang throws the brush to the floor and says this. He is cut in two at the waist or sliced to death, and his family and friends die with him.','朱棣命方孝孺起草即位詔書，方孝孺把筆摔在地上說了這句話。他遭處死，親友同遭株連。'],'死即死耳，詔不可草。','If I die, I die. The edict I cannot write.',ws('明史/卷141'))],unc:['Later stories say the emperor escaped as a monk. The famous "ten degrees of kinship" executed with Fang also comes from later accounts.','後世盛傳建文帝化裝為僧逃走；方孝孺「誅十族」之說也出自較晚的記載。']});
E('zhenghe1405','yongle',[1405,1433],'liujiagang','ming','zhenghe yongle','tv',['Zheng He\'s seven voyages','鄭和七下西洋'],['Seven fleets, the first with nearly 28,000 men, sail to Southeast Asia, India, Arabia and East Africa. They seek tribute and trade, and fight only a few times. After 1433 the voyages stop.','七支艦隊（首航近二萬八千人）遠航東南亞、印度、阿拉伯與東非，招徠朝貢與貿易，只打過少數幾仗。1433 年後即告停止。'],
{r:[R('ming','zhenghe','liujiagang 29.5,122.6 changle 21.5,115.5 champa 9.0,107.5')],works:[W(MS,MSA,['The History of Ming gives two motives: the emperor suspected that his nephew was alive overseas, and wished to show off.','《明史》提出兩個動機：懷疑姪子流亡海外，以及炫耀國力。'],'且欲耀兵異域，示中國富強。','He also wished to parade his army in foreign lands and show that China was rich and strong.',ws('明史/卷304')),W(['The Overall Survey of the Ocean\'s Shores','《瀛涯勝覽》'],['Ma Huan, 1451','馬歡，1451 年'],['An interpreter on three voyages describes twenty countries, among them the pepper trade of Calicut and the great mosque at Mecca.','隨船三次的通事馬歡記錄二十國見聞，包括古里的胡椒貿易與天方（麥加）的清真寺。'],null,null,ws('瀛涯勝覽'))],unc:['The route runs off this map toward India and Africa. The 120-metre length given for the largest ships is widely doubted.','航線往印度與非洲延伸，已超出本圖。史書所載寶船長四十四丈，許多學者存疑。']});
E('vietnam1407','yongle',[1406,1407],'hanoi','ming viet','yongle','yl',['Ming annexes Vietnam','明併安南'],['After a coup in Dai Viet, Ming troops invade in the name of the old royal house and then turn the country into a province.','大越發生篡位，明軍以恢復舊王室為名入侵，隨後將其改為「交趾」省。'],{r:[R('ming',['Zhang Fu','張輔'],'22.8,108.3 21.85,106.76 hanoi'),R('ming',['Mu Sheng','沐晟'],'kunming 22.5,104.0 hanoi')],set:'ming:vietr'});
E('mongol1410','yongle',[1410,1424],'ononr','ming nyuan oirat','yongle','ym yl',['Five campaigns into Mongolia','五征漠北'],['Yongle leads five expeditions across the Gobi in person. Each time the Mongols scatter and come back. He dies on the way home from the fifth in August 1424.','永樂帝五次親征大漠，蒙古人每次都散而復聚。1424 年 8 月，他在第五次北征歸途中病逝。'],
{r:[R('ming','yongle','beijing 43.5,115.5 47.8,112 ononr'),R('ming',['The last return','最後一次歸途'],'46,118 yumuchuan')]});
E('beijing1421','yongle',1421,'beijing','ming','yongle','yl',['The capital moves to Beijing','遷都北京'],['The Forbidden City is finished in 1420 and Beijing becomes the main capital the next year. The reopened Grand Canal feeds it with southern grain. The capital now stands within a few days\' ride of the Mongols.','紫禁城於 1420 年落成，次年北京正式成為首都，靠重新疏通的大運河運來江南糧食。國都離蒙古騎兵只有幾天路程。'],{r:[R('ming',['Grain by the Grand Canal','大運河漕運'],'30.25,120.17 yangzhou 34.3,117.2 36.4,115.9 39.1,117.2 beijing')]});
E('leloi1427','yongle',[1418,1427],'chilang','viet ming','leloi','yl md',['Vietnam wins back its freedom','黎利復國'],['Le Loi fights for ten years and destroys a relief army at Chi Lang Pass in 1427. The Xuande Emperor gives up the province.','黎利抗戰十年，1427 年在支棱關殲滅明朝援軍。宣德帝決定放棄交趾。'],{r:[R('ming',['Liu Sheng','柳升'],'22.8,108.3 chilang'),R('viet','leloi','19.8,105.4 hanoi chilang')],set:'viet:vietr',works:[W(['Great Proclamation on the Pacification of the Wu','〈平吳大誥〉'],['Nguyen Trai, 1428','阮廌，1428 年'],['Written in classical Chinese for Le Loi, it declares that Dai Viet has its own land, customs and rulers, equal to those of the north. Vietnamese call it a declaration of independence.','阮廌代黎利以漢文寫成，宣告大越自有疆域、風俗與君主，與北方並立，被越南人視為獨立宣言。'],'山川之封域既殊，南北之風俗亦異。','Our mountains and rivers have their own borders, and the customs of south and north are different.',ws('平吳大誥'))]});
E('tumu1449','mid',{y:1449,m:9,d:1},'tumu','oirat ming','esen yingzong','tu',['The emperor is captured at Tumu','土木之變'],['The eunuch Wang Zhen talks the young emperor into leading a huge army out himself. On the way back it camps at Tumu without water. Esen\'s horsemen cut it to pieces and take the emperor alive.','宦官王振慫恿年輕的英宗御駕親征。大軍回程駐紮在缺水的土木堡，遭也先騎兵殲滅，皇帝被生擒。'],
{grp:'tumu',r:[R('ming','yingzong','beijing 40.6,115.0 datong 40.7,114.5 tumu'),R('oirat','esen','43.5,111.5 datong tumu')],set:'oirat:mongolia',unc:['Chinese accounts speak of 500,000 men. Modern estimates of the army and of the losses are far lower.','史書稱明軍五十萬，現代學者對兵力與傷亡的估計低得多。']});
E('beijing1449','mid',{y:1449,m:10},'beijing','ming oirat','yuqian esen','db yq',['Yu Qian saves Beijing','北京保衛戰'],['A court official calls for flight to the south. Yu Qian refuses, puts the emperor\'s brother on the throne, and fights Esen outside the city gates. Esen withdraws and later sends his useless captive home.','有人主張南遷，于謙堅決反對，擁立英宗之弟為帝，率軍在城門外迎戰。也先退兵，後來把失去價值的俘虜送回。'],
{grp:'tumu',r:[R('oirat','esen','datong 39.4,115.2 beijing 40.4,115.6')],works:[W(MS,MSA,['Yu Qian silences the court with this speech.','于謙在朝堂上厲聲說了這段話，止住南遷之議。'],'言南遷者，可斬也。京師天下根本，一動則大事去矣。','Whoever speaks of moving south should be beheaded. The capital is the root of the realm. Once it moves, all is lost.',ws('明史/卷170')),W(['Song of Lime','〈石灰吟〉'],['Attributed to Yu Qian','傳為于謙作'],['The poem every pupil knows compares an honest man to limestone, burned and crushed but still white. When Yingzong regained the throne in 1457 he had Yu Qian executed.','學童都會背的詠物詩，以石灰自比：燒過、碎過仍留清白。1457 年英宗復辟後處死了于謙。是否為他所作，學界有疑問。'],'粉骨碎身全不顧，要留清白在人間。','I do not care if my bones are ground to powder. I will leave my whiteness in the world.',ws('石灰吟'))]});
E('ning1519','mid',{y:1519,m:7,y2:1519},'nanchang','ning ming','wangyangming','pn wy',['Wang Yangming crushes the Prince of Ning','王陽明平寧王之亂'],['The Prince of Ning sails down the Yangtze to take Nanjing. Wang Yangming, with no army of his own, raises militia, takes the prince\'s base at Nanchang and captures him within six weeks.','寧王率船隊順江而下，要取南京。手上沒有軍隊的王陽明徵集民兵，直搗其老巢南昌，約六週就生擒寧王。'],
{r:[R('ning',['Zhu Chenhao','朱宸濠'],'nanchang 29.7,116.0 anqing 29.0,116.2'),R('ming','wangyangming','27.1,115.0 nanchang')],works:[W(['Case Studies of Ming Confucians','《明儒學案》'],['Huang Zongxi, 1676','黃宗羲，1676 年'],['Wang\'s most quoted line, written to a pupil during an earlier bandit campaign, joins his two careers.','王陽明最常被引用的一句話，是早先剿匪時寫給學生的，正好連起他的兩種身分。'],'破山中賊易，破心中賊難。','To beat the bandits in the hills is easy. To beat the bandits in the heart is hard.',ws('明儒學案'))]});
E('altan1550','mid',1550,'gubeikou','nyuan ming','altan','ak x4',['Altan Khan at the walls of Beijing','庚戌之變'],['Altan Khan wants markets, and the Jiajing Emperor keeps refusing. He breaks through the wall and burns the suburbs of Beijing. In 1571 Ming at last grants trade and a title, and the northern border goes quiet. Esen had been murdered in the 1450s, the Oirats declined, and the eastern Mongols regained the steppe.','俺答汗要求開市通商，嘉靖帝一再拒絕。他破牆而入，焚掠北京城郊。1571 年明朝終於同意互市並封王，北方邊境歸於平靜。也先在 1450 年代被殺後，瓦剌衰落，草原重回東蒙古各部手中。'],{r:[R('nyuan','altan','40.85,111.7 41.2,115 gubeikou beijing')],set:'nyuan:mongolia'});
E('wokou1555','mid',[1553,1557],'wangjiangjing','wokou ming','wangzhi','wk',['The pirate years','嘉靖大倭寇'],['The ban on sea trade turns merchants into smugglers and smugglers into raiders. Most "Japanese pirates" are in fact Chinese. In 1555 bands reach the walls of Hangzhou and even Nanjing.','海禁把商人逼成走私者，走私者又變成海盜。所謂「倭寇」多半是中國人。1555 年他們打到杭州，甚至南京城下。'],
{r:[R('wokou','wangzhi','32.7,129.0 30.2,122.6 wangjiangjing 30.25,120.17'),R('wokou',['Raiding bands','流竄股匪'],'30.25,120.17 29.9,118.4 nanjing')],works:[W(MS,MSA,['The History of Ming admits that real Japanese were a minority.','《明史・日本傳》承認真正的日本人只占少數。'],'大抵真倭十之三，從倭者十之七。','In general true Japanese were three in ten; those who followed them were seven in ten.',ws('明史/卷322'))]});
E('qi1561','mid',[1561,1565],'taizhou','ming wokou','qijiguang','qj wk',['Qi Jiguang\'s new army','戚繼光平倭'],['Qi Jiguang recruits miners and farmers from Yiwu and drills them in teams of twelve with shields, long lances and bamboo branches. They win again and again at Taizhou and in Fujian. The sea ban is lifted in 1567.','戚繼光從義烏招募礦工與農民，以十二人為一隊，配合盾牌、長槍與狼筅作戰，在台州與福建連戰皆捷。1567 年開放海禁。'],
{r:[R('ming','qijiguang','taizhou 27.5,120.2 hengyu 25.4,119.1')],works:[W(MS,MSA,['The History of Ming credits the formation by name.','《明史・兵志》點名稱讚鴛鴦陣。'],'戚繼光制鴛鴦陣以破倭，及守薊門，最有名。','Qi Jiguang devised the Mandarin Duck formation to break the pirates, and won the greatest fame when he guarded Jizhou.',ws('明史/卷91'))]});
E('novel','wanli',{y:1592,approx:1},'nanjing','ming','','md',['The age of the novel','長篇小說的時代'],['Printing booms in the rich cities of the south. The Three Kingdoms and Water Margin circulate in many editions, and Journey to the West appears at Nanjing in 1592.','江南城市富庶、印刷業興盛。《三國》《水滸》版本眾多，《西遊記》於 1592 年在南京刊行。'],
{works:[W(['Journey to the West','《西遊記》'],['Attributed to Wu Cheng\'en','傳為吳承恩'],['The Monkey King tells the Buddha that emperors should take turns, and that the Jade Emperor should move out for him. Many readers have heard a joke about Ming emperors in it.','孫悟空對如來說，皇帝該輪流做，要玉帝搬出去讓位。不少讀者認為書中的天庭影射明代朝廷。'],'皇帝輪流做，明年到我家。','The throne should go by turns, and next year it is my house\'s turn.',ws('西遊記/第007回')),W(['The Peony Pavilion','《牡丹亭》'],['Tang Xianzu, 1598','湯顯祖，1598 年'],['The great play of the age, in which a girl dies of love for a man in a dream and comes back to life.','當代最重要的戲曲，寫少女因夢中情人相思而死，又為他復活。'],null,null,ws('牡丹亭'))]});
E('zhangjz1581','wanli',[1572,1582],'jiangling','ming','zhangjuzheng wanli','zj',['Zhang Juzheng\'s reforms','張居正改革'],['As regent in all but name, Zhang surveys the land, checks officials and turns taxes into one payment in silver. The treasury fills. Days after his death the emperor he taught begins to undo it all.','實際主政的張居正丈量田地、考核官吏，推行以白銀繳納的一條鞭法，國庫充盈。他死後不久，他教大的皇帝就開始清算。'],
{works:[W(['1587, a Year of No Significance','《萬曆十五年》'],['Ray Huang, 1981','黃仁宇，1981 年'],['Huang picks a year in which nothing much happened, and shows the emperor, Zhang, Qi Jiguang and the honest official Hai Rui all trapped by a system that ruled by morals instead of numbers.','黃仁宇挑了一個看似平淡的年份，寫萬曆、張居正、戚繼光、海瑞都困在一套以道德代替制度、無法用數字管理的體制裡。'],null,null,'https://en.wikipedia.org/wiki/1587,_a_Year_of_No_Significance')]});
E('imjin1592','wanli',[1592,1593],'pyongyang','ming joseon japan','lirusong konishi wanli','im',['Japan invades Korea; Ming joins in','日軍入侵朝鮮，明朝出兵'],['Toyotomi Hideyoshi lands an army at Busan and is in Seoul within three weeks. In early 1593 Li Rusong storms Pyongyang with heavy guns, then is stopped at Byeokjegwan. Both sides turn to talks.','豐臣秀吉大軍登陸釜山，不到三週攻進漢城。1593 年初李如松以重砲攻克平壤，隨後在碧蹄館受挫，雙方轉入和談。'],
{grp:'imjin',r:[R('japan','konishi','33.5,130.0 busan hansong pyongyang'),R('ming','lirusong','shenyang 40.1,124.4 pyongyang 37.66,126.87')],works:[W(['Book of Corrections','《懲毖錄》'],['Ryu Seong-ryong, c. 1604','柳成龍，約 1604 年'],['The Korean chief minister writes so that later people will not repeat the mistakes: no preparation, quarrelling factions and a king in flight.','朝鮮宰相痛定思痛，寫下毫無防備、黨爭不休、君王逃難的教訓，要後人引以為戒。'],null,null,ws('懲毖錄'))]});
E('imjin1598','wanli',{y:1598,m:12,d:16},'noryang','ming joseon japan','yisunsin','my ny im',['Myeongnyang and Noryang','鳴梁與露梁海戰'],['Talks fail and Japan attacks again. With thirteen ships Yi Sun-sin stops well over a hundred in the Myeongnyang Strait. Hideyoshi dies, and as the Japanese leave, the Ming and Korean fleets catch them at Noryang. Yi is shot dead in the victory.','和談破裂，日軍再度來犯。李舜臣以十三艘船在鳴梁海峽擋住上百艘日艦。秀吉死後日軍撤退，明、朝鮮水師在露梁截擊，李舜臣在勝利中中彈身亡。'],
{grp:'imjin',r:[R('joseon','yisunsin','myeongnyang 34.6,127.2 noryang'),R('ming',['Chen Lin','陳璘'],'37.4,126.5 34.3,126.4 noryang'),R('japan',['Shimazu Yoshihiro','島津義弘'],'busan noryang')],works:[W(['War Diary','《亂中日記》'],['Yi Sun-sin, 1592–1598','李舜臣，1592–1598 年'],['The admiral notes weather, illness, floggings and longing for his mother. On the eve of Myeongnyang he tells his captains that those who seek death will live.','李舜臣逐日記下天氣、病痛、軍紀與對母親的思念。鳴梁戰前，他告訴部將：必死則生，必生則死。'],null,null,ws('亂中日記'))]});
E('jin1616','wanli',[1616,1618],'hetuala','qing ming','nurhaci','nu',['Nurhaci founds Later Jin','努爾哈赤建後金'],['Nurhaci has united the Jurchen tribes and organised them under eight banners. He founds the Later Jin state in 1616, and in 1618 swears war on Ming for "seven great grievances".','努爾哈赤統一女真諸部，編為八旗。1616 年建立後金，1618 年以「七大恨」告天，向明朝宣戰。'],{r:[R('qing','nurhaci','hetuala 41.86,123.88')],set:'qing:jianzhou,manchuria',works:[W(['Draft History of Qing','《清史稿》'],['Zhao Erxun and others, 1928','趙爾巽等，1928 年'],['The opening of the war as the Qing side recorded it.','清朝一方對開戰的記載。'],'上伐明，以七大恨告天。','The sovereign attacked Ming, and announced seven great grievances to Heaven.',ws('清史稿/卷1'))]});
E('sarhu1619','wanli',{y:1619,m:4},'sarhu','qing ming joseon','nurhaci','sa',['Battle of Sarhu','薩爾滸之戰'],['Some 100,000 Ming troops with Korean and Yehe allies advance in four columns. Nurhaci meets them one at a time with his whole army and destroys three in five days.','約十萬明軍聯合朝鮮、葉赫，分四路進攻。努爾哈赤集中全軍逐一迎擊，五天內擊潰三路。'],
{r:[R('ming',['Du Song (west)','杜松（西路）'],'shenyang sarhu'),R('ming',['Ma Lin (north)','馬林（北路）'],'42.55,124.05 42.1,124.05'),R('ming',['Li Rubai (south)','李如柏（南路）'],'41.27,123.17 41.35,124.3'),R('ming',['Liu Ting (east)','劉綎（東路）'],'40.73,124.78 41.45,125.1'),R('qing','nurhaci','hetuala sarhu 42.1,124.05 41.45,125.1')],zoom:[2.4,3.6],unc:['The slogan "however many roads you take, I take one" is a later summary of the plan.','「憑爾幾路來，我只一路去」是後人對戰術的概括。']});
E('liaodong1621','fall',{y:1621},'shenyang','qing ming','nurhaci','nu',['Shenyang and Liaodong lost','瀋陽、遼陽失守'],['Later Jin takes Shenyang and Liaoyang in 1621, and Nurhaci moves his capital to Shenyang in 1625. The war tax raised to win Liaodong back drives poor farmers in Shaanxi to revolt.','1621 年後金攻下瀋陽、遼陽，1625 年遷都瀋陽。明朝為收復遼東加派的「遼餉」，把陝西貧農逼上造反之路。'],{r:[R('qing','nurhaci','sarhu shenyang 41.27,123.17')],set:'qing:liaodong'});
E('ningyuan1626','fall',{y:1626,m:2},'ningyuan','ming qing','yuanchonghuan nurhaci','nb yc',['Ningyuan: the cannon win','寧遠之戰'],['Yuan Chonghuan holds Ningyuan with European-style cannon and gives Nurhaci his first great defeat. Nurhaci dies that September. In 1630 the emperor, told that Yuan is in league with the enemy, has him cut to pieces.','袁崇煥以西洋大砲死守寧遠，讓努爾哈赤首嘗大敗。努爾哈赤同年 9 月去世。1630 年，皇帝聽信他通敵，將他凌遲處死。'],
{r:[R('qing','nurhaci','shenyang 41.4,121.8 ningyuan')],works:[W(MS,MSA,['In 1628 he makes the Chongzhen Emperor a promise that will be held against him.','1628 年，他在平臺召對時對崇禎帝許下承諾，日後成為罪狀。'],'計五年，全遼可復。','I reckon that in five years all Liaodong can be recovered.',ws('明史/卷259')),W(['Sword Stained with Royal Blood','《碧血劍》'],['Jin Yong, 1956','金庸，1956 年'],['Jin Yong gives Yuan an imaginary son who comes back for revenge. He added a long biography of Yuan to the novel.','金庸虛構了袁崇煥之子袁承志回來報仇，書後還附上長篇〈袁崇煥評傳〉。'],null,null,'https://en.wikipedia.org/wiki/Sword_Stained_with_Royal_Blood')],unc:['Whether Nurhaci was wounded at Ningyuan is disputed.','努爾哈赤是否在寧遠受傷，仍有爭論。']});
E('qing1636','fall',[1635,1636],'shenyang','qing nyuan','hongtaiji','md nu',['Later Jin becomes Qing','皇太極改國號為清'],['Hong Taiji wins over the southern Mongols, renames his people Manchu, and in 1636 takes the title of emperor of a new dynasty, Qing. Next winter he forces Korea to submit.','皇太極收服漠南蒙古，改族名為滿洲，1636 年稱帝，定國號為大清。同年冬天再征朝鮮，迫其臣服。'],{r:[R('qing','hongtaiji','shenyang 42.6,118.9 41,111.7'),R('qing',['The Korean campaign','征朝鮮'],'shenyang 40.1,124.4 hansong')],set:'qing:chahar,ordos,korea',unc:['Korea kept its own king as a tributary.','朝鮮保有自己的國王，只是改向清朝稱臣納貢。']});
E('songjin1642','fall',[1641,1642],'songshan','qing ming','hongtaiji hongchengchou wusangui','sj',['Songshan and Jinzhou','松錦之戰'],['Hong Chengchou brings Ming\'s last 130,000 good troops to relieve Jinzhou. Hong Taiji cuts their supply line and they break. Hong Chengchou is captured and changes sides.','洪承疇率明朝最後十三萬精兵解錦州之圍，皇太極截斷糧道，明軍崩潰。洪承疇被俘降清。'],{r:[R('ming','hongchengchou','shanhaiguan ningyuan songshan'),R('qing','hongtaiji','shenyang songshan 40.8,120.95')],set:'qing:liaoxi',unc:['Ningyuan itself stayed in Ming hands until 1644.','寧遠城本身到 1644 年才棄守。']});
E('rebels1628','fall',[1628,1640],'mizhi','ming','lizicheng zhangxianzhong','lz zx',['The peasant armies','流寇四起'],['Drought, cold, locusts and taxes push the north-west into revolt. Li Zicheng, dismissed from a post station, joins the "Dashing King" Gao Yingxiang and later takes over the title. The bands move from province to province and hold no fixed territory yet.','旱災、嚴寒、蝗災與加稅，讓西北民變四起。被裁撤的驛卒李自成投奔「闖王」高迎祥，後來承襲這個稱號。各股民軍在數省之間流動作戰，這時還沒有固定地盤。'],
{r:[R('shun','lizicheng','mizhi 35.0,111.0 33.0,109.8',1),R('xi','zhangxianzhong','36.5,109.5 34.0,113.0 32.9,115.8',1)],works:[W(MS,MSA,['The official history begins the story with hunger and unpaid soldiers.','正史從饑荒與欠餉寫起。'],'崇禎元年，陝西大饑，延綏缺餉，固原兵劫州庫。','In the first year of Chongzhen there was great famine in Shaanxi. Yansui was short of pay, and soldiers at Guyuan robbed the prefectural treasury.',ws('明史/卷309'))]});
E('rebels1641','fall',1641,'luoyang','shun xi ming','lizicheng zhangxianzhong','lz zx',['Li Zicheng takes Luoyang','李自成破洛陽'],['Li Zicheng storms Luoyang, kills the Prince of Fu and shares out his money and grain. Soon afterwards Zhang Xianzhong takes Xiangyang and kills another prince. Both move on without staying.','李自成攻破洛陽，殺福王朱常洵，散發王府錢糧賑濟飢民。不久張獻忠也攻破襄陽，殺襄王。兩軍得手後隨即離開，並未久留。'],
{r:[R('shun','lizicheng','33.0,109.8 luoyang'),R('xi','zhangxianzhong','31.5,110.5 32.0,112.1')],works:[W(BL,BLA,['Children sing it wherever his army is going next.','李自成軍未到，童謠先到。'],'開了大門迎闖王，闖王來時不納糧。','Open the gate and welcome the Dashing King. When the Dashing King comes, no more grain tax.',ws('明季北略/卷19'))]});
E('kaifeng1642','fall',{y:1642,m:10},'kaifengc','shun ming','lizicheng','lz',['Kaifeng drowned','河灌開封'],['Li Zicheng besieges Kaifeng for the third time. The Yellow River dikes are cut and the city is drowned. The Ming field armies in Henan have been beaten, and most of the province is lost.','李自成第三次圍攻開封，黃河堤防被掘開，全城淹沒。明朝在河南的主力接連潰敗，全省大半失守。'],
{r:[R('shun','lizicheng','luoyang 34.3,113.8 kaifengc')],set:'shun:henan',works:[W(MS,MSA,['The official history blames the rebels.','正史把決河歸咎於民軍。'],'賊決河灌開封。癸未，城圮，士民溺死者數十萬人。','The rebels cut the river to flood Kaifeng. The walls collapsed, and several hundred thousand people drowned.',ws('明史/卷24'))],unc:['Both sides are accused of cutting the dikes, and the number of dead is uncertain.','掘堤的究竟是官軍還是民軍，記載互相指責；死亡人數也無法確定。']});
E('xian1643','fall',{y:1643,m:11},'xian','shun xi ming','lizicheng zhangxianzhong','lz zx',['Two rebel kings','闖王入西安，張獻忠據武昌'],['In summer Zhang Xianzhong takes Wuchang and calls himself king of the West. In autumn Li Zicheng destroys the last Ming field army, breaks through Tong Pass and makes Xi\'an his capital.','夏天，張獻忠攻下武昌，自稱大西王。秋天，李自成擊潰明朝最後一支野戰主力，攻破潼關，以西安為都。'],
{r:[R('shun','lizicheng','32.0,112.1 34.55,110.3 xian'),R('xi','zhangxianzhong','30.5,115.5 30.55,114.3 28.2,112.95')],set:'shun:shaanxi xi:huguang',works:[W(MS,MSA,['Li gives the city back its Tang name.','李自成恢復了長安的舊名。'],'改西安曰長安，稱西京。','He renamed Xi\'an Chang\'an and called it the Western Capital.',ws('明史/卷309'))],unc:['Li Zicheng himself held Xiangyang and northern Hubei. The map colours the whole region for Zhang.','襄陽與湖北北部其實由李自成控制，本圖以整區標為張獻忠。']});
E('beijing1644','fall',{y:1644,m:4,d:25},'beijing','shun ming','lizicheng chongzhen','lz md x5',['Chongzhen hangs himself','崇禎自縊煤山'],['Li Zicheng reaches Beijing almost unopposed. The Chongzhen Emperor rings the bell for his ministers and nobody comes. He hangs himself on the hill behind the palace. On the way Shanxi and the north-western garrisons fall or surrender to him, and Shandong follows.','李自成幾乎未遇抵抗就到了北京。崇禎帝鳴鐘召集百官，無人前來，他在宮後的煤山自縊。他一路攻取山西，西北各鎮或破或降，山東也隨後落入他手中。'],
{grp:'end',r:[R('shun','lizicheng','xian 37.9,112.5 datong 40.8,114.9 beijing')],set:'shun:shanxi,beizhili,shandong,gansu',works:[W(MS,MSA,['Words said to be written on his robe.','相傳寫在他衣襟上的遺言。'],'朕涼德藐躬，上干天咎，然皆諸臣誤朕。朕死無面目見祖宗，自去冠冕，以髮覆面。任賊分裂，無傷百姓一人。','My virtue is thin and Heaven is angry, yet it is my ministers who failed me. I cannot face my ancestors, so I take off my crown and cover my face with my hair. Let the rebels cut me apart, but let them not hurt a single one of the people.',ws('明史/卷24')),W(MS,MSA,['The official historians pity him.','官修正史對他抱以同情。'],'莊烈非亡國之君，而當亡國之運。','Zhuanglie (Chongzhen) was not a ruler who deserved to lose a state, but he met the fate of one.',ws('明史/卷309'))]});
E('shanhai1644','fall',{y:1644,m:5,d:27},'shanhaiguan','qing ming shun','wusangui dorgon lizicheng','sh ws x6',['Wu Sangui opens the pass','山海關之戰'],['Wu Sangui, caught between Li Zicheng and the Manchus, asks Dorgon for help. In a dust storm Qing horsemen ride into Li\'s flank. Dorgon enters Beijing in June and does not leave. Li abandons Beijing and retreats west. Shandong and Shanxi fall to Qing within months.','夾在李自成與滿洲之間的吳三桂向多爾袞求援。風沙中清軍騎兵衝入李自成側翼。6 月多爾袞進入北京，從此不走了。李自成放棄北京西撤，幾個月內山東、山西都歸入清朝。'],
{grp:'end',r:[R('shun','lizicheng','beijing 39.75,118.3 shanhaiguan'),R('ming','wusangui','ningyuan shanhaiguan'),R('qing','dorgon','shenyang 41.7,121.0 shanhaiguan beijing')],set:'qing:beizhili,shandong,shanxi',works:[W(['Song of Yuanyuan','〈圓圓曲〉'],['Wu Weiye, c. 1651','吳偉業，約 1651 年'],['The famous poem mocks Wu Sangui for changing history in a rage over his concubine Chen Yuanyuan.','名詩諷刺吳三桂，說他衝冠一怒，是為了愛妾陳圓圓。'],'慟哭六軍俱縞素，衝冠一怒為紅顏。','The six armies wept, all dressed in white. His hair stood up in rage, and it was for a pretty face.',ws('圓圓曲')),W(MS,MSA,['The official history tells the same story.','正史也採用這個說法。'],'聞愛姬陳沅被劉宗敏掠去，憤甚，疾歸山海。','He heard that his beloved Chen Yuan had been seized by Liu Zongmin. In a fury he hurried back to Shanhai.',ws('明史/卷309')),W(['The Deer and the Cauldron','《鹿鼎記》'],['Jin Yong, 1969–1972','金庸，1969–1972 年'],['In the novel an ageing Chen Yuanyuan sings the poem herself and asks why women are always blamed.','小說裡，年長的陳圓圓親自彈唱〈圓圓曲〉，抱怨男人總把亡國推給女人。'],null,null,'https://en.wikipedia.org/wiki/The_Deer_and_the_Cauldron')],unc:['Historians give more weight to the arrest and torture of Wu\'s father, and to his weak position, than to Chen Yuanyuan.','史家認為父親被捕拷掠與自身處境，比陳圓圓更能解釋吳三桂的決定。']});
E('zhang1644','fall',{y:1644,m:8},'chengdu','xi ming','zhangxianzhong','zx',['Zhang Xianzhong takes Sichuan','張獻忠入蜀稱帝'],['Zhang Xianzhong leaves Huguang to the Ming general Zuo Liangyu and marches up the Yangtze into Sichuan. Chengdu falls in the late summer of 1644, and he makes it the capital of his Great Western kingdom.','張獻忠離開湖廣，溯江入蜀；湖廣重回明將左良玉手中。1644 年夏末成都陷落，他在此稱帝，國號大西。'],{r:[R('xi','zhangxianzhong','30.55,114.3 29.6,106.5 chengdu')],set:'xi:sichuan ming:huguang'});
E('lizicheng1645','fall',1645,'xian','qing shun','lizicheng','lz',['The end of Li Zicheng','大順覆滅'],['Qing armies break through Tong Pass and take Xi\'an early in 1645. Li Zicheng flees south through Huguang and dies in the hills of Hubei that summer. The Qing follow him and take over his land, and Zuo Liangyu\'s army in Huguang surrenders to them.','清軍 1645 年初攻破潼關、占領西安。李自成經湖廣南逃，同年夏天死於湖北山區。清軍一路追擊，接收他的地盤；左良玉病死後，他的部眾也降清，湖廣北部易手。'],{r:[R('shun','lizicheng','xian 32.0,112.1 29.4,114.6')],set:'qing:shaanxi,gansu,henan,huguang'});
E('yangzhou1645','fall',{y:1645,m:5,d:20},'yangzhou','qing ming','shikefa','yz sm x7 x8',['Yangzhou; the fall of Nanjing','揚州十日，南京陷落'],['A Ming court at Nanjing wastes its year in quarrels. Shi Kefa refuses to surrender Yangzhou and is killed. The city is massacred for days, and Nanjing gives up in June. Zhejiang and Jiangxi are taken in the following months.','南京的弘光朝廷把一年耗在內鬥上。史可法拒降，城破遇害，揚州慘遭屠城數日。6 月南京投降。浙江、江西也在接下來幾個月失守。'],
{grp:'south',r:[R('qing',['Dodo','多鐸'],'34.3,117.2 yangzhou nanjing 30.25,120.17')],set:'qing:nanzhili,zhejiang,jiangxi',works:[W(['The Peach Blossom Fan','《桃花扇》'],['Kong Shangren, 1699','孔尚任，1699 年'],['An old singer looks back on fallen Nanjing at the end of the play.','全劇終了，老藝人回望金陵的廢墟而唱。'],'眼看他起朱樓，眼看他宴賓客，眼看他樓塌了。','I saw him raise his red halls. I saw him feast his guests. I saw the halls come down.',ws('桃花扇')),W(['Account of Ten Days at Yangzhou','《揚州十日記》'],['Wang Xiuchu','王秀楚'],['A survivor tells how he hid with his pregnant wife. His figure of 800,000 dead is far too high, but his account of the killing is believed.','倖存者記述帶著懷孕的妻子躲藏的經過。書中死者八十萬的數字過於誇大，但屠殺本身可信。'],'查焚屍簿載數，其八十萬餘','By the count in the burial registers there were more than eight hundred thousand.',ws('揚州十日記')),W(['Record of Daily Knowledge','《日知錄》'],['Gu Yanwu, c. 1670','顧炎武，約 1670 年'],['Gu\'s words were later boiled down to the slogan "The rise and fall of the realm is everyone\'s duty."','這句話後來被濃縮成「天下興亡，匹夫有責」。'],'保天下者，匹夫之賤，與有責焉耳矣。','To protect all under heaven is the duty of even the humblest man.',ws('日知錄/卷13'))]});
E('zhang1647','fall',1647,'chengdu','qing xi','zhangxianzhong','zx',['The end of Zhang Xianzhong','大西覆滅'],['Zhang Xianzhong rules Sichuan with growing terror, then burns Chengdu and moves north. A Qing army under Haoge surprises his camp in early 1647 and an arrow kills him. The Qing claim Sichuan, but fighting there goes on for more than ten years.','張獻忠的統治日益恐怖，最後焚毀成都北走。1647 年初，豪格率清軍突襲他的營地，張獻忠中箭身亡。清朝取得四川，但當地的戰事又延續了十多年。'],{r:[R('xi','zhangxianzhong','chengdu 31.0,105.9'),R('qing',['Haoge','豪格'],'xian 32.4,105.8 31.0,105.9')],set:'qing:sichuan',unc:['Sichuan lost most of its people in these decades. How much was Zhang\'s doing, and how much war, famine and plague under others, is debated.','四川人口在這數十年間大半喪失，多少是張獻忠所為，多少出於後續戰亂、饑荒與瘟疫，仍有爭論。']});
E('south1662','fall',[1647,1662],'ava','qing ming burma','wusangui','sm ws',['The last Ming emperor','永曆帝之死'],['Ming princes fight on in Fujian, Guangdong and the south-west. The Yongli Emperor flees to Burma. Wu Sangui marches in, the Burmese hand him over, and he is strangled at Kunming in 1662.','明朝宗室先後在福建、廣東與西南抗清。永曆帝逃入緬甸，吳三桂領兵壓境，緬人交出永曆帝，1662 年他在昆明被絞死。'],{grp:'south',r:[R('ming',['The Yongli court in flight','永曆朝廷流亡'],'23.05,112.45 25.3,110.3 25.1,105.5 kunming ava'),R('qing','wusangui','chengdu 27.7,106.9 kunming ava')],set:'qing:fujian,guangdong,guangxi,guizhou,yunnan'});
E('koxinga1662','fall',{y:1662,m:2,d:1},'tainan','zheng dutch','koxinga','kx sm',['Zheng Chenggong takes Taiwan','鄭成功取臺灣'],['Having failed to retake Nanjing in 1659, Zheng Chenggong crosses the strait and drives the Dutch from Fort Zeelandia. The Ming calendar is kept there until 1683. The Taiwan story on this site tells it in full.','1659 年反攻南京失敗後，鄭成功渡海攻下熱蘭遮城，趕走荷蘭人。明朝年號在島上沿用到 1683 年。完整經過請看本站的臺灣明鄭故事。'],{r:[R('zheng','koxinga','xiamen 23.55,119.6 tainan')]});
A.events.forEach(e=>{if(e.date.y2===e.date.y)delete e.date.y2;});
const idx=['found','yongle','mid','wanli','fall'];A.events.sort((a,b)=>idx.indexOf(a.ph)-idx.indexOf(b.ph)||a.date.y-b.date.y);
A.intro=[['Ming begins and ends with a peasant army. In between it moved its capital to the edge of the steppe, and most of its history follows from that.','明朝起於農民軍，也亡於農民軍。中間它把首都遷到草原邊緣，後來的歷史大多由此而來。'],['Where a famous work describes the event, a separate box shows what it says. The official History of Ming was written under Qing, which had reasons to blame the last Ming rulers.','若有名著描寫過同一件事，另外列出它怎麼說。官修《明史》成於清朝，有理由把亡國之責歸給晚明君臣。']];
A.caveats=[['Borders are approximate. In the Mongol and Jurchen lands Ming appointed local chiefs but seldom ruled.','疆界為大概範圍。明朝在蒙古、女真地區多半只授官給當地首領，很少直接統治。'],['Southern Ming courts lasted until 1662. The colours change earlier in some provinces that were still being fought over.','南明政權延續到 1662 年，部分仍在交戰的省份，圖上較早變色。'],['Quotations are in the original Chinese and were checked against full texts. The English versions are this atlas\'s own. Where the original could not be checked, only a summary is given.','引文為中文原文，已與全文逐字核對；英譯為本圖自譯。無法核對原文者只列大意。']];
A.power={title:['An emperor without a chancellor','沒有丞相的皇帝'],body:[['The founder trusted nobody and made the emperor his own prime minister. It worked for men like him and Yongle. For their descendants it meant that eunuchs, grand secretaries or nobody at all ran the state.','朱元璋誰都不信，要皇帝自兼宰相。他與永樂撐得住，後代撐不住，權力就落到宦官、內閣首輔手上，或者根本沒人管事。'],['Trade brought in silver from Japan and the Americas, but the state hardly taxed it. When war came in Liaodong in 1618 the bill went to the poorest farmers, and they rebelled.','海外貿易帶來日本與美洲的白銀，朝廷卻幾乎抽不到稅。1618 年遼東開戰，帳單落到最窮的農民頭上，他們就反了。']]};
