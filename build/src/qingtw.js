const Z=(id,t,en,zh)=>`${id} https://zh.wikipedia.org/wiki/${encodeURIComponent(t)} | ${en} (Chinese Wikipedia) | ${zh}（中文維基百科）`;
A.meta={id:'qingtw',title:['Taiwan under the Qing Atlas','清治臺灣地圖'],short:['Taiwan under the Qing','清治臺灣'],sub:['From annexation to cession (1684–1895): migrants, risings, Indigenous lands and foreign fleets','從納入版圖到割讓（1684–1895）：移民、民變、原住民土地與外國艦隊'],accent:'#8a6a1f'};
A.map={geo:'taiwan',bbox:[21.6,26.7,116.6,122.7],gridStep:1,focusSpan:[1.3,1.9],views:{all:{n:['Taiwan and Fujian','臺灣與福建'],bbox:[21.6,26.7,116.6,122.7]},tw:{n:['Taiwan','臺灣'],bbox:[21.75,25.45,119.2,122.2]},north:{n:['North','北部'],bbox:[24.3,25.4,120.5,122.1]},south:{n:['South','南部'],bbox:[21.8,23.7,119.9,121.3]}},
labels:[{ll:[24.3,119.4],n:['Taiwan Strait','臺灣海峽'],k:'sea'},{ll:[23.2,122.1],n:['Pacific Ocean','太平洋'],k:'sea'}]};
A.traditions={hist:{n:['History','史實'],short:['History','史實'],c:'#2f6f8f',d:['Based on English and Chinese Wikipedia, checked against Lian Heng\'s General History of Taiwan. The yellow box marks disputes.','以中英文維基百科為主，並對照連橫《臺灣通史》。黃色框標出有爭議之處。']}};
A.phases=[{id:'annex',c:'#8a6a1f',n:['A new prefecture','新的一府三縣'],span:['1684–1732','1684–1732']},{id:'settle',c:'#5f8a4a',n:['Settlers and risings','拓墾與民變'],span:['1769–1864','1769–1864']},{id:'powers',c:'#3f6f9f',n:['Foreign ships arrive','列強叩關'],span:['1865–1878','1865–1878']},{id:'prov',c:'#b0342f',n:['From province to cession','建省到割讓'],span:['1884–1895','1884–1895']}];
A.groups={zhu:['Zhu Yigui\'s rising','朱一貴事件'],lin:['Lin Shuangwen\'s rising','林爽文事件'],dai:['Tai Chao-chuen\'s rising','戴潮春事件'],mudan:['The Mudan affair','牡丹社事件'],fr:['The Sino-French War in Taiwan','清法戰爭在臺灣']};
F(`qing #c9a22b 清 | Qing Empire | 大清 | Qing | 清朝
pingpu #8fae5a | Plains Indigenous villages | 平埔族各社 | Plains peoples | 平埔族
native #5f8a6a | Indigenous peoples beyond the boundary | 界外的原住民各族 | Indigenous peoples | 原住民
zhu #c0504a 朱 | Zhu Yigui | 朱一貴（中興王）| Zhu Yigui | 朱一貴
lin #b0603a 林 | Lin Shuangwen and the Heaven and Earth Society | 林爽文（天地會） | Lin Shuangwen | 林爽文
caiq #4a6a8a 蔡 | Cai Qian, pirate fleet | 蔡牽（海盜船隊） | Cai Qian | 蔡牽
dai #8a4a7a 戴 | Tai Chao-chuen and the Eight Trigrams Society | 戴潮春（八卦會） | Tai Chao-chuen | 戴潮春
settler #b58a5a | Han settlers and their militias | 漢人移民與義民 | Settlers | 移民
britain #7f6f9f 英 | British Empire | 英國
usa #3f6f9f 美 | United States | 美國
france #8f9fd0 法 | France | 法國
japan #b0342f 日 | Empire of Japan | 大日本帝國 | Japan | 日本
formosa #2f7a9a 虎 | Republic of Formosa | 臺灣民主國 | Formosa | 民主國`);
REG(`tainanr qing .5 23.03,120.22 23.2,120.25 | Taiwan Prefecture (Tainan) | 臺灣府城（臺南）
fengshanr qing .42 22.7,120.33 22.85,120.35 22.55,120.38 | Fengshan (Kaohsiung) | 鳳山（高雄）
pingtungr qing .42 22.65,120.55 22.45,120.55 22.85,120.6 | Lower Tamsui plain (Pingtung) | 下淡水（屏東平原）
zhuluor qing .45 23.48,120.38 23.7,120.4 23.4,120.2 | Zhuluo (Chiayi) | 諸羅（嘉義）
changhuar pingpu .5 24.05,120.5 24.2,120.65 23.88,120.45 24.33,120.63 | Changhua and Taichung | 彰化、臺中
hsinchur pingpu .45 24.75,120.92 24.5,120.75 24.95,121.15 | Hsinchu and Miaoli | 竹塹（新竹、苗栗）
taipeir pingpu .4 25.05,121.45 25.18,121.48 | Taipei basin and Tamsui | 臺北盆地、淡水
keelungr pingpu .3 25.13,121.73 25.05,121.88 | Keelung | 雞籠（基隆）
yilanr native .4 24.75,121.75 24.6,121.82 | Kavalan (Yilan) | 蛤仔難（宜蘭）
pulir native .28 23.96,120.96 23.87,120.9 | Shuishalian (Puli) | 水沙連（埔里）
mountn native .6 24.6,121.35 24.4,121.2 24.75,121.45 24.3,121.4 | Northern mountains (Atayal) | 北部山地（泰雅）
mountc native .7 23.7,121.1 23.3,120.9 24.05,121.25 23.45,120.75 | Central mountains (Bunun, Tsou, Seediq) | 中部山地（布農、鄒、賽德克）
mounts native .5 22.75,120.8 22.5,120.78 22.3,120.75 23.0,120.8 | Southern mountains (Paiwan, Rukai) | 南部山地（排灣、魯凱）
hengchunr native .3 22.0,120.77 22.12,120.8 | Langqiao (Hengchun) | 瑯嶠（恆春）
eastn native .45 23.95,121.58 23.6,121.45 24.2,121.6 | Hualien coast | 花蓮一帶
easts native .5 22.8,121.1 23.15,121.35 22.6,120.98 | Taitung coast | 臺東一帶
penghur qing .5 23.57,119.6 | Penghu (Pescadores) | 澎湖
lanyur native .3 22.05,121.55 | Orchid Island (Tao) | 蘭嶼（達悟）
quanr qing .9 25.0,118.4 24.6,118.0 25.4,118.9 24.45,118.35 | Quanzhou and Xiamen | 泉州、廈門
zhangr qing .9 24.4,117.5 23.9,117.4 25.0,117.3 | Zhangzhou | 漳州
fuzhour qing 1 26.1,119.2 26.4,118.4 25.7,119.2 | Fuzhou | 福州
chaor qing .8 23.6,116.8 24.0,116.7 | Chaozhou (Guangdong) | 潮州（廣東）`);
WHO(`shilang qing 1621–1696 | Shi Lang | 施琅 | Admiral who urged keeping Taiwan | 主張留臺的水師提督
yuyh qing 1645–? | Yu Yonghe | 郁永河 | Traveller who came for sulphur | 來臺採硫的旅人
zhuyi zhu 1690–1722 | Zhu Yigui | 朱一貴 | Duck farmer turned king | 從養鴨到稱王
dujy zhu ?–1721 | Du Junying | 杜君英 | Zhu's ally, then rival | 朱一貴的盟友與對手
lantz qing 1664–1730 | Lan Tingzhen | 藍廷珍 | Qing commander in 1721 | 1721 年平臺將領
linwuli pingpu ?–1732 | Lin Wuli | 林武力 | Leader of Dajiaxi village | 大甲西社領袖
wufeng qing 1699–1769 | Wu Feng | 吳鳳 | Interpreter for the Alishan villages | 阿里山通事
linsw lin ?–1788 | Lin Shuangwen | 林爽文 | Leader of the 1787 rising | 天地會首領
zhuangdt lin ?–1788 | Zhuang Datian | 莊大田 | Leader in the south | 南路首領
fuk qing 1753–1796 | Fuk'anggan | 福康安 | Qianlong's general | 乾隆派來的大將
wusha settler 1731–1798 | Wu Sha | 吳沙 | Pioneer of Yilan | 宜蘭拓墾者
caiqian caiq 1761–1809 | Cai Qian | 蔡牽 | Pirate chief from Tong'an | 同安出身的海盜首領
lichang qing 1751–1808 | Li Changgeng | 李長庚 | Admiral who hunted him | 追剿蔡牽的提督
yaoying qing 1785–1853 | Yao Ying | 姚瑩 | Intendant of Taiwan | 臺灣道
dodd britain 1838–1907 | John Dodd | 陶德 | Tea merchant | 茶商
mackay settler 1844–1901 | George Leslie Mackay | 馬偕 | Canadian missionary in Tamsui | 淡水的加拿大傳教士
daichao dai ?–1864 | Tai Chao-chuen | 戴潮春 | Landlord turned rebel marshal | 起事稱大元帥的地主
linwc qing 1828–1864 | Lin Wencha | 林文察 | General of the Wufeng Lins | 霧峰林家將領
legendre usa 1830–1899 | Charles Le Gendre | 李仙得 | US consul, later Japan's adviser | 美國領事，後為日本顧問
tokitok native ?–1873 | Tauketok | 卓杞篤 | Chief of the Langqiao villages | 瑯嶠十八社頭目
saigot japan 1843–1902 | Saigō Jūdō | 西鄉從道 | Commander of the 1874 landing | 1874 年征臺指揮官
shenbz qing 1820–1879 | Shen Baozhen | 沈葆楨 | Imperial commissioner | 欽差大臣
komod native ?–1878 | Komod Pazik | 古穆·巴力克 | Sakizaya chief | 撒奇萊雅族頭目
liumc qing 1836–1896 | Liu Mingchuan | 劉銘傳 | First governor of Taiwan | 首任臺灣巡撫
courbet france 1827–1885 | Amédée Courbet | 孤拔 | French admiral | 法國海軍將領
sunkh qing ?–1893 | Sun Kaihua | 孫開華 | Defender of Tamsui | 滬尾守將
shijd settler ?–1890 | Shi Jiuduan | 施九緞 | Leader of the land-survey protest | 清丈抗爭首領
tangjs formosa 1841–1903 | Tang Jingsong | 唐景崧 | Last governor, then president | 末任巡撫、民主國總統
qiufj formosa 1864–1912 | Qiu Fengjia | 丘逢甲 | Gentry leader and poet | 士紳領袖、詩人`);
SITE(`tainanfu 23.0,120.2 city | Taiwan Prefecture city | 臺灣府城 | Tainan | 今臺南市
luermen 23.04,120.08 battle | Luermen | 鹿耳門 | Tainan coast | 今臺南市安南區
neimen 22.94,120.46 city | Luohanmen | 羅漢內門 | Neimen, Kaohsiung | 今高雄市內門區
zuoying 22.68,120.29 city | Fengshan old city | 鳳山縣城 | Zuoying, Kaohsiung | 今高雄市左營區
wandan 22.59,120.49 battle | Wandan | 萬丹 | Pingtung | 今屏東縣萬丹鄉
chiayi 23.48,120.45 city | Zhuluo, later Chiayi | 諸羅（嘉義） | Chiayi City | 今嘉義市
changhuac 24.08,120.54 city | Changhua | 彰化 | Changhua City | 今彰化市
lukang 24.06,120.43 city | Lugang | 鹿港 | Changhua coast | 今彰化縣鹿港鎮
dali 24.1,120.68 battle | Daliyi | 大里杙 | Dali, Taichung | 今臺中市大里區
wufengt 24.06,120.7 city | Wufeng (Ataabu) | 阿罩霧（霧峰） | Taichung | 今臺中市霧峰區
dajia 24.35,120.62 city | Dajia | 大甲 | Taichung | 今臺中市大甲區
douliu 23.71,120.54 battle | Douliu | 斗六 | Yunlin | 今雲林縣斗六市
hsinchuc 24.8,120.97 city | Zhuqian (Hsinchu) | 竹塹（新竹） | Hsinchu City | 今新竹市
beitou 25.14,121.51 city | Beitou | 北投 | Taipei | 今臺北市北投區
monga 25.037,121.5 city | Monga | 艋舺 | Wanhua, Taipei | 今臺北市萬華區
dadao 25.057,121.51 city | Dadaocheng | 大稻埕 | Datong, Taipei | 今臺北市大同區
taipeic 25.045,121.512 city | Taipei city | 臺北府城 | Taipei | 今臺北市中正區
tamsui 25.17,121.44 battle | Tamsui (Hobe) | 滬尾（淡水） | New Taipei | 今新北市淡水區
keelungc 25.13,121.74 battle | Keelung | 雞籠（基隆） | Keelung | 今基隆市
toucheng 24.87,121.83 city | Wushi Harbour | 烏石港 | Toucheng, Yilan | 今宜蘭縣頭城鎮
shekou 23.43,120.52 city | Shekou | 社口 | Zhongpu, Chiayi | 今嘉義縣中埔鄉
pulitown 23.97,120.97 city | Puli | 埔里 | Nantou | 今南投縣埔里鎮
hengchunc 22.0,120.74 city | Hengchun | 恆春 | Pingtung | 今屏東縣恆春鎮
eluanbi 21.9,120.85 battle | Cape Eluanbi | 鵝鑾鼻 | Pingtung | 今屏東縣恆春鎮
bayao 22.12,120.9 city | Bayao Bay | 八瑤灣 | Manzhou, Pingtung | 今屏東縣滿州鄉
shimen 22.1,120.77 battle | Stone Gate | 石門 | Mudan, Pingtung | 今屏東縣牡丹鄉
langqiao 22.06,120.7 city | Langqiao | 瑯嶠 | Checheng, Pingtung | 今屏東縣車城鄉
karewan 24.03,121.6 battle | Karewan | 加禮宛 | Xincheng, Hualien | 今花蓮縣新城鄉
beinan 22.76,121.12 city | Beinan | 卑南 | Taitung | 今臺東市
daxi 24.88,121.29 city | Dakekan | 大嵙崁 | Daxi, Taoyuan | 今桃園市大溪區
magong 23.57,119.57 battle | Magong | 媽宮 | Penghu | 今澎湖縣馬公市
xiamen 24.46,118.08 city | Xiamen (Amoy) | 廈門 | Fujian | 今福建廈門
fuzhouc 26.06,119.3 city | Fuzhou | 福州 | Fujian | 今福建福州
quanzhou 24.9,118.6 city | Quanzhou | 泉州 | Fujian | 今福建泉州`);
SRC(`tq Taiwan under Qing rule | 臺灣清治時期
sl Shi Lang | 施琅
zyg Zhu Yigui | 朱一貴
ldy Lan Dingyuan | 藍鼎元
lsw Lin Shuangwen rebellion | 林爽文事件
wush Wu Sha | 吳沙
nerb Nerbudda incident | 吶爾不噠號事件
tients Treaty of Tientsin | 天津條約
ddc Dadaocheng | 大稻埕
jdodd John Dodd (tea merchant) | 陶德
mky George Leslie Mackay | 馬偕
tcc Tai Chao-chuen incident | 戴潮春事件
rover Rover incident | 羅妹號事件
mud Mudan incident | 八瑤灣事件
j1874 Japanese invasion of Taiwan (1874) | 牡丹社事件
sbz Shen Baozhen | 沈葆楨
sfw Sino-French War | 清法戰爭
keel Keelung campaign | 基隆戰役
tams Battle of Tamsui | 滬尾之役
pes85 Pescadores campaign (1885) | 澎湖之役（1885）
lmc Liu Mingchuan | 劉銘傳
pes95 Pescadores campaign (1895) | 澎湖之役（1895）
shimo Treaty of Shimonoseki | 馬關條約
rof Republic of Formosa | 臺灣民主國
${Z('zBan','渡臺禁令','Bans on crossing to Taiwan','渡臺禁令')}
${Z('zClz','陳賴章','Chen Lai Zhang land company','陳賴章墾號')}
${Z('zZhu','朱一貴事件','Zhu Yigui incident','朱一貴事件')}
${Z('zDaj','大甲西社抗清事件','Dajiaxi village resistance','大甲西社抗清事件')}
${Z('zWuf','吳鳳','Wu Feng','吳鳳')}
${Z('zLin','林爽文事件','Lin Shuangwen incident','林爽文事件')}
${Z('zDing','頂下郊拚','Ding-Xia Jiao conflict','頂下郊拚')}
${Z('zDai','戴潮春事件','Tai Chao-chuen incident','戴潮春事件')}
${Z('zKai','開山撫番','Opening the mountains, pacifying the Indigenous','開山撫番')}
${Z('zKar','加禮宛事件','Karewan incident','加禮宛戰役')}
${Z('zProv','福建臺灣省','Fujian-Taiwan Province','福建臺灣省')}
${Z('zShi','施九緞事件','Shi Jiuduan incident','施九緞事件')}`);
const TS=['General History of Taiwan','《臺灣通史》'],LH=['Lian Heng, 1920–21','連橫，1920–1921 年'];
/* 1 */
E('annex1684','annex',{y:1684,m:5,d:27},'tainanfu','qing','shilang','tq sl',['One prefecture, three counties','一府三縣'],['After the Zheng surrender some officials want to abandon the island. Shi Lang argues that others would seize it. The Kangxi Emperor agrees and creates Taiwan Prefecture under Fujian, with garrisons of about 10,000 men. Effective rule covers only the south-west plain.','鄭氏投降後，有官員主張棄島。施琅力陳臺灣一旦放棄，必為他人所據。康熙帝同意留臺，設臺灣府，隸屬福建，轄臺灣、鳳山、諸羅三縣，駐兵約一萬。官府實際管得到的，只有西南部平原。'],{zoom:[3.3,3.0],works:[W(TS,LH,['Lian Heng wrote under Japanese rule and saw Taiwan\'s lack of its own history as a wound.','連橫在日治時期寫史，把臺灣沒有自己的史書視為一大痛事。'],'臺灣固無史也。荷人啓之、鄭氏作之、清代營之，開物成務，以立我丕基','Taiwan had no history of its own. The Dutch opened it, the Zheng built it, the Qing worked it, and so our great foundation was laid.',ws('臺灣通史'))]});
E('ban','annex',[1712,1760],'xiamen','qing settler','','zBan tq',['Who may cross the strait','渡臺禁令'],['From at least 1712 migrants need a permit, and for long periods may not bring their families. Enforcement swings back and forth, and many cross illegally in dangerous boats. In ten months of 1758–59 nearly 60,000 people are arrested for it.','最晚從 1712 年起，渡海來臺需要官府照單，很長一段時間也不准攜眷。禁令時嚴時鬆，許多人搭偷渡船冒險過海。1758 到 1759 年的十個月裡，就有近六萬人因偷渡被捕。'],{r:[R('settler',['Migrants with and without permits','領照與偷渡的移民'],'xiamen 24.0,119.2 luermen')],unc:['Schoolbooks long taught that Shi Lang issued "three bans" in 1684, including one on Guangdong people. The wording comes from the Japanese scholar Inō Kanori; no such single decree has been found, and historians now doubt the date and parts of the content.','過去課本說施琅在 1684 年訂下「渡臺三禁」，包括禁止粵人來臺。這段文字其實是日本學者伊能嘉矩整理的，找不到這樣一道法令的原文，學界對頒布時間與部分內容都有懷疑。']});
E('sulfur1697','annex',{y:1697},'beitou','qing pingpu','yuyh','tq',['A sulphur hunter walks north','郁永河北上採硫'],['Fuzhou\'s gunpowder store has blown up, so Yu Yonghe goes to Beitou for sulphur. He travels the west coast by ox cart from one Plains village to the next. His diary is one of the best pictures of the island in these years.','福州火藥庫爆炸，需要硫磺，郁永河自願到北投採硫。他坐牛車沿西岸北上，一社接一社。他的日記是這個時期臺灣最生動的紀錄之一。'],{r:[R('qing','yuyh','tainanfu 23.5,120.4 24.1,120.52 24.6,120.72 beitou')],works:[W(['Small Sea Travels','《裨海紀遊》'],['Yu Yonghe, late 1690s','郁永河，1690 年代末'],['Officials warn him that everyone sent north falls ill and dies.','官員勸他不要去，說派到北部的人非病即死。'],'吾生有命，蒼蒼者主之，水土其如余何！','My life is in Heaven\'s hands. What can water and soil do to me?',ws('裨海紀遊/卷中'))]});
E('clz1709','annex',{y:1709},'monga','settler pingpu','','zClz',['A permit for the Taipei basin','陳賴章墾號'],['Five Quanzhou partners receive a licence to open the Taipei basin under the joint name Chen Lai Zhang. Farmers from Quanzhou follow. The Ketagalan villages there begin to lose their land.','五名泉州人合股，以「陳賴章」為名領到開墾臺北盆地的墾照。泉州農民隨後湧入，當地凱達格蘭族各社開始失去土地。'],{r:[R('settler',['Quanzhou farmers','泉州農民'],'chiayi 24.1,120.5 24.8,120.93 monga')],unc:['Chinese Wikipedia, following surviving contracts, gives 1709. Lian Heng wrote 1708, and took Chen Lai Zhang for one man.','中文維基依現存墾照記為 1709 年；連橫《臺灣通史》寫康熙四十七年（1708），並把陳賴章當成一個人。']});
E('zhu1','annex',{y:1721,m:5,d:14},'neimen','zhu qing','zhuyi dujy','zyg zZhu',['The duck king','鴨母王起兵'],['The acting magistrate squeezes taxes out of a county shaken by an earthquake and jails men for cutting bamboo. The duck farmer Zhu Yigui, who shares the Ming emperors\' surname, raises his banner. Du Junying rises at the same time and storms Fengshan.','地震之後官府照樣加稅，又濫捕入山伐竹的百姓。養鴨的朱一貴與明朝皇室同姓，被推為首領起事；杜君英也同時起兵，攻下鳳山。'],{grp:'zhu',r:[R('zhu','zhuyi','neimen 22.8,120.35'),R('zhu','dujy','22.6,120.55 zuoying')],set:'zhu:fengshanr'});
E('zhu2','annex',{y:1721,m:5,d:26},'tainanfu','zhu qing','zhuyi dujy','zyg zZhu',['The capital falls in twelve days','十二天攻下府城'],['Officials flee to Penghu, the two armies enter the capital, and Zhuluo falls four days later. Zhu is crowned king and restores Ming dress. Then he and Du fight over the spoils, and Hokkien and Hakka followers turn on each other.','文武官員逃往澎湖，兩路人馬攻入府城，四天後諸羅也陷落。朱一貴稱中興王，恢復明朝衣冠。但他和杜君英隨即爭權，閩籍與粵籍部眾互相攻打。'],{grp:'zhu',r:[R('zhu','zhuyi','neimen tainanfu'),R('zhu','dujy','zuoying tainanfu')],set:'zhu:tainanr,zhuluor',works:[W(TS,LH,['Lan Dingyuan, who came with the Qing army, wrote that Taiwanese loved disorder. Lian Heng answers him.','隨清軍來臺的藍鼎元說臺灣人好亂，連橫替朱一貴翻案。'],'漢高、唐太亦自幸爾','The founders of Han and Tang were merely lucky.',ws('臺灣通史/卷30'))]});
E('zhu3','annex',{y:1721,m:7,d:10},'luermen','qing zhu settler','lantz zhuyi','zyg zZhu ldy',['The Qing fleet returns','清軍渡海平亂'],['Hakka and allied villages in Pingtung beat off Zhu\'s southern column. Some 18,000 Qing troops cross from Penghu, force Luermen and retake the capital in a week. Villagers hand Zhu over, and he is executed in Beijing.','屏東平原的客家與聯防村莊先擊退朱一貴的南下部隊。約一萬八千名清軍從澎湖渡海，攻入鹿耳門，一週內收復府城。朱一貴被村民擒獻，押到北京處死。'],{grp:'zhu',r:[R('qing','lantz','xiamen magong luermen tainanfu'),R('zhu',['Zhu\'s southern column','朱一貴的南下部隊'],'tainanfu 22.75,120.42 wandan')],set:'qing:tainanr,fengshanr,zhuluor'});
E('line1722','annex',[1722,1723],'changhuac','qing pingpu native','','tq ldy',['A line of stones, and a new county','立石劃界，增設彰化'],['The court draws two lessons. Fifty-four stones mark a boundary that settlers may not cross into Indigenous land. And the empty-looking north needs officials: Changhua county is cut out of Zhuluo in 1723, with an officer for Tamsui.','清廷得到兩個教訓：一是立石五十四處劃出界線，不准漢人越界進入原住民土地；二是北部不能沒有官府，1723 年從諸羅分出彰化縣，並設淡水廳管轄更北的地區。'],{set:'qing:changhuar,hsinchur,taipeir,keelungr',zoom:[2.6,2.2],works:[W(['Quoted in the General History of Taiwan','《臺灣通史》所引《東征集》'],['Lan Dingyuan, 1720s','藍鼎元，1720 年代'],['Lan argues that the land around Hsinchu must not be left empty.','藍鼎元力主新竹一帶不可荒置。'],'不知此地終不可棄','They do not see that this land can never in the end be abandoned.',ws('臺灣通史/卷31'))]});
E('dajia1731','annex',[1731,1732],'dajia','pingpu qing','linwuli','zDaj tq',['Dajiaxi rises','大甲西社抗清'],['Officials load the Plains villages with forced labour, and Dajiaxi rebels. When an official\'s relative beheads five friendly porters and calls them rebels, more than ten villages join and besiege Changhua. Over 6,000 troops from the mainland end it within a year.','官府勞役過重，道卡斯族大甲西社起而反抗。後來官員的親戚為了冒功，把五名幫忙運糧的原住民斬首充數，激得十幾社一起圍攻彰化縣城。清廷從大陸調來六千多兵，一年後才平定。'],{r:[R('pingpu',['Dajiaxi and allied villages','大甲西社與盟社'],'dajia 24.2,120.58 changhuac'),R('qing',['Regional commander Wang Jun','總兵王郡'],'lukang changhuac 24.25,120.6 dajia')],unc:['Chinese Wikipedia dates the rising to the end of 1731. The English article gives 1723 in one place and 1732 in another; this map follows the first.','中文維基記起事在 1731 年底；英文條目一處寫 1723 年、一處寫 1732 年。本圖採前者。']});
/* settle */
E('wufeng1769','settle',{y:1769},'shekou','native qing','wufeng','zWuf',['Wu Feng: how a death became a legend','吳鳳之死與神話'],['Wu Feng, interpreter for the Alishan villages for decades, is killed by Tsou men at Shekou. Later colonial and post-war textbooks turn him into a martyr who died to end headhunting.','擔任阿里山通事數十年的吳鳳，在社口被鄒族人殺死。後來日治與戰後的課本，都把他寫成為革除出草而犧牲自己的聖人。'],{unc:['Han texts, the earliest written more than 80 years later, say he gave his life for villagers or to end headhunting. Tsou oral accounts say settlers had been seizing land and he was killed in a revenge raid, some say by mistake. After Indigenous protests the story left the textbooks and Wufeng Township was renamed Alishan in 1989.','漢人記載最早也在八十多年之後，說他替村民而死、或為革除出草捨身。鄒族口述則說漢人侵占土地，族人復仇時殺了他，有人說是誤殺。原住民團體抗議後，1989 年這個故事從課本刪除，吳鳳鄉改名阿里山鄉。']});
E('lin1','settle',{y:1787,m:1,d:18},'changhuac','lin qing','linsw zhuangdt','lsw zLin',['Lin Shuangwen takes Changhua','林爽文攻陷彰化'],['Officials hunt the Heaven and Earth Society and arrest Lin\'s uncles. Lin storms Changhua and kills the prefect; Hsinchu falls two days later, and Zhuang Datian takes Fengshan. Only the capital, Zhuluo, Lugang, some of the north and the Hakka villages hold out.','官府取締天地會，抓走林爽文的叔伯。林爽文攻下彰化、殺死知府，兩天後竹塹也陷落；南部莊大田攻占鳳山。只剩府城、諸羅、鹿港，以及部分北部與客家村莊沒有落入他手中。'],{grp:'lin',r:[R('lin','linsw','dali changhuac'),R('lin',['Wang Zuo','王作'],'changhuac 24.45,120.7 hsinchuc'),R('lin','zhuangdt','22.6,120.55 zuoying')],set:'lin:changhuar,hsinchur,fengshanr',works:[W(TS,LH,['Lian Heng says the revolts of Taiwan were provoked, not born of a rebellious people.','連橫認為臺灣民變都是被官府激出來的。'],'夫臺灣之變，非民自變也，蓋有激之而變也。','The risings of Taiwan did not come from the people themselves; something always provoked them.',ws('臺灣通史/卷31'))]});
E('lin2','settle',{y:1787,m:12},'chiayi','lin qing settler','linsw','lsw zLin tq',['The siege that renamed a city','諸羅被圍，賜名嘉義'],['Lin\'s men are mostly from Zhangzhou, so Quanzhou and Hakka villages arm themselves on the government\'s side. Hakka militia help win back Hsinchu. Zhuluo starves through a long siege, and Qianlong renames it Chiayi, "praising righteousness".','林爽文部眾多是漳州人，泉州人與客家村莊於是組成義民軍，站在官府一邊，客家義民也協助收復竹塹。諸羅長期被圍而不降，乾隆下旨改名「嘉義」，嘉獎義民。'],{grp:'lin',set:'qing:hsinchur',r:[R('lin','linsw','changhuac 23.75,120.5 chiayi'),R('settler',['Hakka militia','客家義民軍'],'24.9,121.1 hsinchuc')],unc:['To Hakka communities these dead are the Yimin, honoured in temples to this day. Some modern writers call them tools of the Qing; others stress they were defending their own homes.','這些戰死者在客家社會至今以「義民爺」奉祀。有人批評他們替清廷效力，也有人強調他們只是保衛自己的家園。']});
E('lin3','settle',{y:1788,m:2,d:10},'dali','qing lin','fuk linsw zhuangdt','lsw zLin',['Fuk\'anggan lands at Lugang','福康安平亂'],['Fuk\'anggan brings fresh troops into Lugang in December, relieves Chiayi and burns Lin\'s home base. Lin is caught in the hills of Miaoli on 10 February and executed; Zhuang is captured in the south. Qianlong counts this among his Ten Great Campaigns.','福康安十二月率生力軍從鹿港登陸，解嘉義之圍，攻破林爽文老家大里杙。林爽文二月十日在苗栗山區被擒處死，莊大田也在南部被捕。乾隆把此役列入「十全武功」。'],{grp:'lin',r:[R('qing','fuk','xiamen lukang 23.75,120.45 chiayi douliu dali')],set:'qing:changhuar,fengshanr'});
E('wusha1796','settle',{y:1796},'toucheng','settler native','wusha','wush tq',['Wu Sha enters Yilan','吳沙入墾蛤仔難'],['Wu Sha leads settlers from Zhangzhou, Quanzhou and Guangdong round the north-east cape and builds an earth fort at Toucheng. The Kavalan resist at first. This is beyond the boundary, so the settlement is illegal, though local officials quietly help.','吳沙帶領漳、泉、粵三籍移民繞過東北角，在頭城築起土圍。噶瑪蘭人起初強力抵抗。這裡在界外，開墾並不合法，但地方官私下給予支持。'],{r:[R('settler','wusha','keelungc 25.02,121.97 toucheng')],works:[W(TS,LH,['Lian Heng admires him as a pioneer; the Kavalan, who lost their plain, appear only as an obstacle.','連橫把他當成開拓英雄；失去平原的噶瑪蘭人在書中只是阻礙。'],'夫沙匹夫爾，奮其遠大之志，率其堅忍之氓','Sha was a common man, yet he roused a far-reaching will and led a people of endurance.',ws('臺灣通史/卷32'))]});
E('caiqian1805','settle',[1805,1806],'luermen','caiq qing settler','caiqian lichang','tq',['A pirate king at the gate','蔡牽圍攻府城'],['The pirate Cai Qian calls himself King Who Awes the Sea. He sinks ships to block Luermen while his allies ashore take Fengshan and attack the capital. Merchants pay for a wooden wall and militias. Admiral Li Changgeng breaks the blockade and Cai slips out to sea on a high tide.','海盜蔡牽自稱「鎮海威武王」，沉船封住鹿耳門，陸上同夥攻陷鳳山、圍攻府城。郊商出錢築木城、募義勇。提督李長庚率水師破圍，蔡牽趁漲潮逃回海上。'],{r:[R('caiq','caiqian','tamsui 24.3,120.2 luermen tainanfu'),R('qing','lichang','xiamen magong luermen')],set:'caiq:fengshanr'});
E('kavalan1810','settle',{y:1810},'toucheng','qing native settler','','tq wush',['Fengshan recovered, Kavalan annexed','收復鳳山，噶瑪蘭設廳'],['The rebels ashore scatter in early 1806 and Fengshan returns to the Qing. Pirates had also tried to seize the Yilan plain, so officials argue that an ungoverned coast is a danger. In 1810 the emperor makes it the Gamalan sub-prefecture, the first annexation of land beyond the boundary.','1806 年初陸上餘黨潰散，鳳山重歸清朝。海盜也曾想占據宜蘭平原，官員於是力陳無人治理的海岸才是禍患。1810 年嘉慶帝下詔設噶瑪蘭廳，這是清朝第一次把界外土地正式納入版圖。'],{set:'qing:fengshanr,yilanr',zoom:[2.7,2.2]});
E('nerb1842','settle',{y:1841,m:9,y2:1842},'keelungc','britain qing','yaoying','nerb tq',['Shipwrecks in the Opium War','鴉片戰爭中的船難'],['The British transports Nerbudda and Ann are wrecked on the coast, most of those aboard Indian. Officials report the wrecks as battle victories. In August 1842, 197 prisoners are beheaded in the capital on the emperor\'s order.','英國船「吶爾不噠號」與「安號」先後在臺灣沿岸失事，船上多為印度人。官員把船難報成戰功。1842 年八月，197 名俘虜奉旨在府城斬首。'],{r:[R('britain',['Nerbudda, adrift','漂流的吶爾不噠號'],'24.2,118.9 25.3,120.6 keelungc'),R('qing',['Prisoners marched south','被押往府城的俘虜'],'keelungc hsinchuc changhuac chiayi tainanfu')]});
E('ding1853','settle',{y:1853},'monga','settler','','zDing ddc',['Neighbour against neighbour','頂下郊拚'],['Settlers feud by home district: Zhangzhou against Quanzhou, Hokkien against Hakka. In Monga even Quanzhou people split. Merchants from three Quanzhou counties burn out the Tong\'an people over the docks, and the losers found Dadaocheng downriver, which soon outgrows Monga.','移民按原籍互鬥：漳州對泉州，閩人對客家。在艋舺，連泉州人自己也分裂。三邑商人為了碼頭，火燒同安人的八甲庄。敗走的同安人遷到大稻埕，後來那裡反而比艋舺更繁榮。'],{r:[R('settler',['Tong\'an people','同安人'],'monga dadao')],});
E('dai1','settle',{y:1862,m:4},'changhuac','dai qing settler','daichao','tcc zDai',['Tai Chao-chuen\'s three-year war','戴潮春起事'],['The Qing are busy with the Taiping, and Taiwan\'s best militia have gone to the mainland. When officials try to break up his Eight Trigrams Society, Tai seizes Changhua and proclaims himself marshal. Lugang, Dajia and the Lin fortress at Wufeng hold out.','清廷忙於對付太平天國，臺灣精銳鄉勇也調往大陸。官府要鎮壓八卦會，戴潮春便攻占彰化城，自稱大元帥。鹿港、大甲與霧峰林家堅守不降。'],{grp:'dai',r:[R('dai','daichao','24.15,120.68 changhuac'),R('dai',['Lin Richeng','林日成'],'changhuac wufengt'),R('dai',['Chen Nong','陳弄'],'23.85,120.4 lukang')],set:'dai:changhuar'});
E('dai2','settle',{y:1864,m:1,d:18},'douliu','qing dai','linwc daichao','tcc zDai',['The Lins of Wufeng come home','林文察回臺平亂'],['Lin Wencha returns with his own clan\'s soldiers. Changhua falls in December 1863, Douliu is taken by a feigned retreat, and Tai surrenders and is beheaded. The Wufeng Lins come out of the war with confiscated land and the camphor trade, and with many enemies.','林文察帶著自家子弟兵回臺。1863 年十二月清軍收復彰化，接著用詐退之計攻下斗六，戴潮春出降被斬。霧峰林家得到抄沒的田產與樟腦專利，成為中部最大勢力，也結下許多仇家。'],{grp:'dai',r:[R('qing','linwc','tainanfu chiayi 23.75,120.3 douliu'),R('qing',['Ding Yuejian','丁曰健'],'tamsui hsinchuc changhuac')],set:'qing:changhuar'});
/* powers */
E('ports1860','powers',[1865,1872],'dadao','britain qing settler','dodd mackay','tients jdodd ddc mky',['Tea, camphor and a dentist\'s forceps','開港、茶葉與馬偕'],['The Treaty of Tientsin of 1858 opens Taiwan to foreign trade. John Dodd promotes oolong, tea firms crowd into Dadaocheng, and the island\'s weight shifts north. In 1872 the missionary George Mackay lands at Tamsui, where he pulls teeth, teaches and founds a hospital.','1858 年的《天津條約》開放臺灣通商。陶德從 1865 年起推廣烏龍茶，洋行聚集大稻埕，經濟重心北移。1872 年傳教士馬偕抵達淡水，替人拔牙、辦學、開設醫院。'],{r:[R('britain',['Tea ships to Xiamen','運茶到廈門的商船'],'dadao tamsui 24.9,120.2 xiamen')]});
E('rover1867','powers',{y:1867,m:3,d:12},'eluanbi','usa native qing','legendre tokitok','rover',['The Rover and a treaty with a chief','羅妹號與南岬之盟'],['The American bark Rover sinks off the southern cape. Paiwan men, remembering earlier killings by foreigners, kill the captain, his wife and crew. A US landing party is driven off. Consul Le Gendre then makes his own agreement with the chief Tauketok to spare castaways.','美國商船羅妹號在南端觸礁。排灣族人因族人曾遭洋人殺害，殺死登岸的船長夫婦與船員。美軍登陸報復失敗後，領事李仙得直接與頭目卓杞篤談判，約定不再殺害船難西方人。'],{r:[R('usa',['Belknap\'s landing party','貝爾納普的登陸隊'],'21.6,120.6 eluanbi'),R('usa','legendre','tainanfu 22.4,120.55 langqiao')],});
E('miyako1871','powers',{y:1871,m:12},'bayao','native','','mud',['Fifty-four people from Miyako','八瑤灣事件'],['A ship from Miyako, in the Ryukyu Kingdom, is blown ashore. Paiwan villagers feed the castaways, but when they slip away without a word they are pursued and 54 are killed. Local Han families save twelve.','琉球王國宮古島的船隻遇風漂到八瑤灣。排灣族人先供應食物，但船員不告而別，被懷疑而遭追殺，五十四人遇害。當地漢人家庭救下十二人。'],{grp:'mudan',r:[R('native',['The castaways\' path','漂民的路線'],'bayao shimen',true)],unc:['There were 69 aboard; three drowned and 66 reached the shore. Why the villagers killed them is disputed: Paiwan descendants point to a broken guest custom and fear of raiders; Japanese officials of the time simply called it savagery.','船上共 69 人，3 人溺死，66 人上岸。殺人原因也有爭議：排灣族後人說漂民違反作客規矩、族人擔心是海盜；當時日本官方則只說是「野蠻」。']});
E('mudan1874','powers',{y:1874,m:5,d:22},'shimen','japan native','saigot legendre','j1874 mud',['Japan lands at Langqiao','日軍登陸瑯嶠'],['Beijing had told Japan that the people beyond the line were outside its government. Japan uses this, and the claim that Ryukyuans are its subjects, to send an army. It forces the pass of Stone Gate and burns villages. Then fever strikes: Japanese records list 16,409 cases of sickness among 5,990 soldiers and labourers.','清廷曾對日本說這些人是「化外之民」。日本抓住這句話，又主張琉球人是日本屬民，派兵登陸。日軍攻破石門、焚燒部落，隨後瘧疾流行。日方紀錄中，5,990 名官兵與隨軍人員共有 16,409 件患病。'],{grp:'mudan',r:[R('japan','saigot','21.75,120.3 langqiao shimen')],set:'japan:hengchunr',});
E('shen1875','powers',{y:1874,m:12,y2:1875},'hengchunc','qing native japan','shenbz','sbz tq zKai',['Troops leave, walls go up','日軍撤退，開山撫番'],['Beijing pays compensation and Japan withdraws in December. Commissioner Shen Baozhen concludes the "empty" land must be filled. He builds Hengchun, founds Taipei Prefecture, cuts three roads across the mountains, sends officials to Puli and Beinan, and has all bans on migration lifted in 1875.','清廷付出撫恤與補償，日軍十二月撤離。欽差大臣沈葆楨認為臺灣正因「太空」才招人覬覦，於是建恆春城、設臺北府，開北中南三條山路，把官員派到埔里與卑南，並在 1875 年奏准解除渡臺與入山的禁令。'],{grp:'mudan',r:[R('qing',['South road','南路'],'langqiao 22.35,120.75 beinan'),R('qing',['Central road, Wu Guangliang','中路，吳光亮'],'23.75,120.68 23.47,120.95 23.35,121.3'),R('qing',['North road, Luo Dachun','北路，羅大春'],'24.6,121.85 24.2,121.65 karewan')],set:'qing:hengchunr,pulir,eastn,easts',unc:['The new counties are drawn as Qing here, but most villages in the east and all the high mountains still governed themselves.','圖上把新設官府的地方畫成清朝，但東部多數部落與整片高山仍然自主。'],works:[W(TS,LH,['Lian Heng thinks the shock of 1874 woke the island up.','連橫認為是牡丹社事件把臺灣驚醒。'],'苟非牡丹之役，則我鄉父老猶是酣歌恆舞於婆娑之洋焉。','But for the Mudan war, our elders would still be singing and dancing on this swaying sea.',ws('臺灣通史/卷33'))]});
E('karewan1878','powers',{y:1878,m:9,d:8},'karewan','native qing','komod sunkh','zKar zKai',['The bamboo fortress burns','加禮宛事件'],['Soldiers cheat and abuse the Kavalan of Karewan in Hualien, who fight back with their Sakizaya allies. Qing troops set the Sakizaya bamboo ring on fire, execute the chief and his wife, and break Karewan. Survivors hide among the Amis; the Sakizaya regain official recognition only in 2007.','駐軍欺壓花蓮加禮宛的噶瑪蘭人，他們與撒奇萊雅族聯手反抗。清軍放火燒毀撒奇萊雅人的刺竹圍，處死頭目夫婦，再攻破加禮宛。倖存者隱身在阿美族中，撒奇萊雅族到 2007 年才正名。'],{r:[R('qing','sunkh','keelungc 24.9,122.05 24.0,121.68 karewan')],});
/* prov */
E('keel1','prov',{y:1884,m:8,d:5},'keelungc','france qing','liumc','keel lmc',['First French try at Keelung','法軍首攻基隆'],['France and China are fighting over Vietnam, and Paris wants Keelung\'s coal as a bargaining chip. Admiral Lespès wrecks the batteries and lands marines, but Liu Mingchuan drives them back to their ships the next day.','清法兩國為越南開戰，法國想拿下基隆煤礦當談判籌碼。利士比艦隊擊毀砲臺後登陸，隔天就被劉銘傳逼回艦上。'],{grp:'fr',r:[R('france',['Admiral Lespès','利士比'],'25.45,121.9 keelungc')],});
E('keel2','prov',{y:1884,m:10,d:1},'keelungc','france qing','courbet liumc','keel',['Keelung falls','基隆失守'],['Courbet returns with 1,800 marine infantry and takes the port. Liu pulls back to protect Taipei, and rioters there accuse him of running away and seize him for a time. Cholera and typhoid thin out the French through the winter.','孤拔率一千八百名海軍陸戰步兵再度來攻，占領基隆。劉銘傳退兵保衛臺北，被民眾指為逃跑，一度遭扣留。整個冬天，霍亂與傷寒讓法軍不斷減員。'],{grp:'fr',r:[R('france','courbet','25.45,121.95 keelungc'),R('qing','liumc','keelungc 25.08,121.62 taipeic')],set:'france:keelungr',});
E('tamsui1884','prov',{y:1884,m:10,d:8},'tamsui','france qing settler','sunkh mackay','tams keel',['The French lose at Tamsui','滬尾之役'],['After shelling the forts, 600 French sailors land north of the river mouth and lose their way in the thickets. Sun Kaihua\'s soldiers and hill militia attack from both sides, and the French flee to their boats. It is one of China\'s few clear victories of the war.','法艦砲擊後，六百名水兵在河口北側登陸，卻在林投與灌木叢中迷失隊形。孫開華的部隊與鄉勇兩面夾擊，法軍敗退回船。這是清朝在這場戰爭中少有的明確勝仗。'],{grp:'fr',r:[R('france',['Lespès\'s landing companies','利士比的登陸隊'],'25.35,121.25 25.2,121.42 tamsui'),R('qing','sunkh','taipeic 25.13,121.46 tamsui')],});
E('penghu1885','prov',{y:1885,m:3,d:29},'magong','france qing','courbet','pes85 keel sfw',['Courbet takes Penghu, and dies there','孤拔占領澎湖'],['The French break the ring around Keelung in early March and seize Penghu at the end of the month. Peace follows within days. Courbet dies aboard his flagship in Magong harbour in June, and by July the French have left both places.','法軍三月初突破基隆的包圍，月底攻占澎湖，幾天後雙方議和。孤拔六月病死在媽宮港內的旗艦上。到七月，法軍已撤出基隆與澎湖。'],{grp:'fr',r:[R('france','courbet','keelungc 25.0,120.5 magong')],set:'france:penghur'});
E('province1885','prov',{y:1885,m:10,d:12,y2:1887},'taipeic','qing','liumc','lmc zProv tq',['Taiwan becomes a province','臺灣建省'],['The war shows that Taiwan cannot be run from Fujian. With Keelung and Penghu back, the court orders a province in October 1885, and Liu Mingchuan becomes its first governor. He lays telegraph cables, lights Taipei with electricity, surveys the land and starts a railway. The separation is completed in 1887.','戰爭證明臺灣不能再靠福建遙控。基隆與澎湖收回後，清廷在 1885 年十月下令建省，劉銘傳成為首任巡撫。他鋪設電報線、在臺北點起電燈、清丈田地、興建鐵路。省制到 1887 年才大致定案。'],{set:'qing:keelungr,penghur',works:[W(TS,LH,['Lian Heng names two people who planned for the long term: Chen Yonghua under the Zheng, and Liu.','連橫說三百年來能立長治之策的只有兩人：鄭氏的陳永華與劉銘傳。'],'然溯其功業，足與臺灣不朽矣。','Trace his work back, and it will last as long as Taiwan itself.',ws('臺灣通史/卷33'))]});
E('dakekan1886','prov',[1886,1892],'daxi','qing native','liumc','tq zKai',['War for camphor in the northern hills','大嵙崁山區的戰爭'],['Camphor and tea push the frontier into Atayal land. From 1884 to 1891 Liu launches more than 40 campaigns with 17,500 soldiers. About a third of his attacking force is killed or disabled, and the mountains stay unconquered.','樟腦與茶葉的利益，把開墾線推進泰雅族土地。1884 到 1891 年，劉銘傳動用一萬七千五百名士兵，發動四十多次征討。進攻部隊約三分之一死傷或失去戰力，山區始終沒有被征服。'],{r:[R('qing',['Liu\'s columns','劉銘傳的部隊'],'taipeic daxi 24.7,121.35')],});
E('shi1888','prov',{y:1888,m:10,d:5},'changhuac','settler qing','shijd liumc','zShi lmc',['"Officials drove us to this"','施九緞抗丈'],['The land survey is meant to pay for reform. In Changhua a magistrate measures carelessly and terrorises villagers, so Shi Jiuduan leads thousands under the banner "Officials provoke, the people revolt" to demand the survey papers be burned. Lin Chaodong lifts the siege in days, but the survey in central Taiwan stalls.','清丈田地本是為了籌措新政經費。彰化知縣草率丈量，又以酷刑恐嚇鄉民。施九緞率數千人打著「官激民變」的旗號包圍縣城，要求焚毀丈單。林朝棟幾天內解圍，但中部清丈從此停擺。'],{r:[R('settler','shijd','23.98,120.48 changhuac'),R('qing',['Lin Chaodong','林朝棟'],'wufengt changhuac')],});
E('rail1891','prov',{y:1891,m:6,y2:1893},'taipeic','qing','liumc','lmc zProv tq',['A railway, and a tired reformer','鐵路通車，劉銘傳去職'],['Trains run between Keelung and Taipei, and reach Hsinchu in 1893. Critics call the reforms expensive and Liu resigns in 1891. His successor Shao Youlian cuts costs, stops the railway at Hsinchu and closes the new schools.','基隆到臺北的火車通車，1893 年延伸到新竹。批評者說新政花費太大，劉銘傳 1891 年辭官離臺。繼任的邵友濂緊縮開支，鐵路只修到新竹，新式學堂也停辦。'],{r:[R('qing',['The railway line','鐵路'],'keelungc taipeic 24.99,121.31 hsinchuc')],});
E('penghu1895','prov',{y:1895,m:3,d:23},'magong','japan qing','','pes95',['Japan seizes Penghu','日軍攻占澎湖'],['China is losing the war over Korea. Taiwan and Penghu are deliberately left out of the ceasefire, and 5,500 Japanese land on Penghu while the peace talks go on. The garrison collapses in three days. Cholera then kills more than 1,500 Japanese soldiers, far more than the fighting.','清朝在朝鮮引發的甲午戰爭中節節敗退。停戰範圍刻意不包括臺灣與澎湖，和談還在進行，五千五百名日軍就登陸澎湖，三天內擊潰守軍。隨後爆發的霍亂奪走一千五百多名日軍性命，遠多於戰死人數。'],{r:[R('japan',['The Penghu expedition','比志島支隊'],'22.0,119.4 23.35,119.5 magong')],set:'japan:penghur'});
E('formosa1895','prov',{y:1895,m:5,d:25},'taipeic','formosa qing japan','tangjs qiufj','rof shimo',['Ceded, and declared a republic','割讓與臺灣民主國'],['The Treaty of Shimonoseki of 17 April gives Taiwan and Penghu to Japan. Gentry led by Qiu Fengjia refuse and make the governor Tang Jingsong president of a Republic of Formosa, with a yellow tiger on a blue flag. No power recognises it. Four days later Japanese troops land.','四月十七日的《馬關條約》把臺灣與澎湖割讓給日本。丘逢甲等士紳拒絕接受，推巡撫唐景崧為臺灣民主國總統，國旗是藍地黃虎。沒有任何國家承認。四天後，日軍登陸。'],{zoom:[3.4,2.6],set:'formosa:tainanr,fengshanr,pingtungr,zhuluor,changhuar,hsinchur,taipeir,keelungr,yilanr,pulir,hengchunr,eastn,easts',works:[W(TS,LH,['Lian Heng, who lived through it at 17, preserved the proclamation.','連橫當年十七歲，親歷其事，在書中保存了這篇檄文。'],'今已無天可籲，無人肯援。臺民惟有自主','Now there is no heaven left to cry to and no one will help. The people of Taiwan can only govern themselves.',ws('臺灣通史/卷4'))],unc:['English sources date the declaration to 23 May and the inauguration to 25 May. Whether this was a true independence movement is debated: the era name was "Forever Qing", and the proclamation promised to seek China\'s guidance afterwards.','宣告日期一般記為 5 月 23 日，總統就職在 25 日。它算不算真正的獨立，看法不一：年號是「永清」，檄文也說事平之後要再請命中國。']});
A.intro=['In 1684 the Qing court nearly gave Taiwan away. Over two centuries, migrants filled the western plain, Indigenous peoples were pushed back, and officials rarely led but often reacted. This story follows the island until it was signed over to Japan in 1895.','1684 年清廷差一點就放棄臺灣。此後兩百年，移民填滿西部平原，原住民節節後退，官府很少主動經營，多半是出事才反應。這個故事一路講到 1895 年臺灣被割讓給日本。'];
A.caveats=[['Region borders are rough. "Indigenous peoples beyond the boundary" groups many independent peoples in one colour.','區域邊界只是示意。「界外的原住民各族」把許多各自獨立的民族畫成同一種顏色。'],['Before 1723 the northern plain is drawn as Plains villages: it belonged to the Qing on paper, but officials rarely went there.','1723 年以前北部平原畫成平埔族各社：名義上屬於清朝，但官府很少到達。'],['Chinese sources use lunar dates; they are converted here to the Western calendar.','中文史料多用農曆，這裡都換算成西曆。'],['Lian Heng wrote his history from a Han settler\'s point of view, and later scholars have corrected many details.','連橫的《臺灣通史》站在漢人移民的立場，許多細節後來被學者修正。']];
A.power={title:['Who holds Taiwan','誰控制臺灣'],body:['Watch the boundary creep east: 1684, 1723, 1810 and 1875.','注意界線一步步東移：1684、1723、1810、1875 年。']};
const idx=['annex','settle','powers','prov'];
const D=e=>{const d=e.date;return d.y*400+(d.m||0)*32+(d.d||0)};
A.events.sort((a,b)=>idx.indexOf(a.phase)-idx.indexOf(b.phase)||D(a)-D(b));
