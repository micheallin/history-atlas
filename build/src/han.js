const SJ=['Records of the Grand Historian (Shiji)','《史記》'],SMQ=['Sima Qian, c. 91 BC','司馬遷，約西元前 91 年'];
const HS=['Book of Han (Hanshu)','《漢書》'],BG=['Ban Gu and Ban Zhao, c. AD 111','班固、班昭等，約西元 111 年'];
const HHS=['Book of the Later Han (Hou Hanshu)','《後漢書》'],FY=['Fan Ye, 5th century','范曄，五世紀'];
const ZT=['Zizhi Tongjian','《資治通鑑》'],SMG=['Sima Guang, 1084','司馬光，1084 年成書'];
const P=(t,z,a,az)=>[[t+' (Tang poem)','〈'+z+'〉（唐詩）'],[a,az]];
A.meta={id:'han',title:['Han Dynasty Atlas','楚漢與兩漢地圖'],short:['Chu–Han and Han','楚漢與兩漢'],sub:['From the duel of Liu Bang and Xiang Yu to the eve of the Yellow Turbans (206 BC – AD 184): civil war, the Xiongnu, the Silk Road and two fallen courts','從劉邦、項羽爭天下到黃巾起事前夕（西元前 206 – 西元 184）：內戰、匈奴、絲路與兩個王朝的興亡'],accent:'#8f2f26'};
A.map={geo:'eastasia',bbox:[15,54,66.5,142],gridStep:5,focusSpan:[7,10],views:{all:{n:['All','全圖'],bbox:[17,50,68,136]},china:{n:['China','中原與江南'],bbox:[21,42.5,99,123]},central:{n:['Central Plains','中原'],bbox:[31,39,106,120]},west:{n:['Western Regions','西域'],bbox:[33,48,68,108]},north:{n:['The steppe','漠北'],bbox:[36,50,96,124]}},
labels:[{ll:[35,123.2],n:['Yellow Sea','黃海'],k:'sea'},{ll:[28.6,124],n:['East China Sea','東海'],k:'sea'},{ll:[18.5,113],n:['South China Sea','南海'],k:'sea'},{ll:[39.5,135],n:['Sea of Japan','日本海'],k:'sea'},{ll:[30.25,116.6],n:['Yangtze','長江'],k:'river'},{ll:[37.0,110.6],n:['Yellow River','黃河'],k:'river'},{ll:[38.6,82.5],n:['Taklamakan','塔克拉瑪干沙漠']},{ll:[43.4,106],n:['Gobi','戈壁（大漠）']}]};
A.traditions={hist:{n:['History','史實'],short:['History','史實'],c:'#2f6f8f',d:['Based on the standard histories (Shiji, Hanshu, Hou Hanshu) as read by modern historians, and archaeology where it exists, such as the Yanran inscription, the Juyan wooden slips and Han tombs. What each famous work says is shown separately.','以《史記》《漢書》《後漢書》等正史與現代史學研究為主，並參考考古發現，例如燕然山銘刻石、居延漢簡與漢代墓葬。名著的說法另外列出。']}};
A.phases=[{id:'chuhan',c:'#c0452f',n:['Chu against Han','楚漢相爭'],span:['206–202 BC','前 206–202']},{id:'early',c:'#a3842c',n:['The early Han','漢初'],span:['201–154 BC','前 201–154']},{id:'wudi',c:'#8f2f26',n:['Emperor Wu','漢武帝'],span:['141–87 BC','前 141–87']},{id:'late',c:'#5c8a3a',n:['Later Western Han','西漢後期'],span:['81 BC – AD 2','前 81 – 西元 2']},{id:'xin',c:'#8a5a9e',n:['Wang Mang and civil war','王莽與群雄'],span:['9–36','西元 9–36']},{id:'east',c:'#3d6fb0',n:['Eastern Han','東漢前期'],span:['40–105','40–105']},{id:'decline',c:'#6b6b6b',n:['Slow decline','東漢後期'],span:['107–184','107–184']}];
A.groups={sanqin:['Han breaks out','還定三秦'],hanxin:['Han Xin\'s northern campaign','韓信北征'],xingyang:['Stand-off at Xingyang','滎陽對峙'],gaixia:['Gaixia','垓下之戰'],seven:['Seven States','七國之亂'],hexi:['The Hexi Corridor','河西之戰'],yuan:['War for the Heavenly Horses','大宛之戰'],kunyang:['Kunyang and the fall of Xin','昆陽與新朝滅亡']};
F(`han #c0392b 漢 | Han | 漢
chu #3d6fb0 楚 | Xiang Yu (Western Chu) | 項羽（西楚） | Western Chu | 西楚
yong #6d6d6d 雍 | Three Qins (Zhang Han and others) | 三秦（章邯等） | Three Qins | 三秦
wei #b8860b 魏 | Wei (Wei Bao) | 魏豹（西魏） | Wei | 魏
zhao #a8652e 趙 | Zhao and Dai (Chen Yu) | 陳餘（趙、代） | Zhao | 趙
yan #2f7fa8 燕 | Yan (Zang Tu) | 臧荼（燕） | Yan | 燕
qi #7a4fa3 齊 | Qi (the Tian family) | 田氏（齊） | Qi | 齊
jiujiang #5f8f8f 英 | Ying Bu (Jiujiang, later Huainan) | 英布（九江、淮南） | Ying Bu | 英布
seven #c27f2f 吳 | The seven rebel kingdoms | 吳楚七國 | Seven kingdoms | 七國
xiongnu #7f7a5a 匈 | Xiongnu | 匈奴
nanyue #2e9a7a 越 | Nanyue | 南越
minyue #6aa06a 閩 | Minyue | 閩越
dian #9aa83a 滇 | Dian, Yelang and the southwest | 滇、夜郎等西南夷 | Southwest | 西南夷
joseon #4f8fb0 朝 | Gojoseon and Korean peoples | 朝鮮與半島諸部 | Joseon | 朝鮮
oasis #c79a4a 西 | Oasis states of the Western Regions | 西域諸國 | Western Regions | 西域諸國
wusun #a07f9a 烏 | Wusun and Kangju | 烏孫、康居
dayuan #b06a8a 宛 | Dayuan (Ferghana) | 大宛
qiang #8c7355 羌 | Qiang | 羌人
xin #6a4f9a 新 | Wang Mang (Xin) | 王莽（新） | Xin | 新
lulin #4f8a3a 綠 | Lulin and the Gengshi Emperor | 綠林軍、更始帝 | Gengshi | 更始
red #d0603a 赤 | Red Eyebrows | 赤眉軍
warlord #9c8f7a 雄 | Regional warlords | 各地割據群雄 | Warlords | 群雄
wei2 #7d6a3a 隗 | Wei Ao (Longxi) | 隗囂（隴西） | Wei Ao | 隗囂
shu #3a8a9a 蜀 | Gongsun Shu (Chengjia) | 公孫述（成家） | Gongsun Shu | 公孫述
trung #c25f8f 徵 | The Trưng sisters | 徵氏姐妹
xianbei #5a7a9a 鮮 | Xianbei | 鮮卑
yellow #d1a622 黃 | Yellow Turbans | 黃巾軍
other #b0aa9c | Other peoples | 其他族群 | Others | 其他`);
REG(`guanzhong yong 1.2 34.4,108.8 34.3,109.6 34.5,107.4 33.8,110.0 | Guanzhong | 關中
longxi yong 1.3 34.9,105.0 34.6,105.7 35.4,104.0 35.6,106.6 | Longxi and Tianshui | 隴西、天水
beidi yong 1.6 36.8,108.6 36.0,107.6 37.6,110.0 37.6,107.0 | Beidi and Shangjun | 北地、上郡
hanzhong han 0.9 33.0,107.2 32.8,108.4 32.7,109.2 | Hanzhong | 漢中
shu han 1.6 30.7,104.1 31.5,104.8 29.6,103.7 32.3,105.6 | Shu | 蜀
ba han 1.6 30.2,106.8 29.6,106.5 31.0,107.7 30.8,109.0 28.8,106.4 | Ba | 巴
nanzhong dian 2.0 25.2,102.6 24.8,102.6 26.6,103.0 26.6,105.6 25.0,100.4 27.6,102.4 | Dian and Yelang | 滇、夜郎
hedong wei 1.0 35.4,111.2 35.1,111.0 36.2,111.6 | Hedong | 河東
taiyuan zhao 1.3 37.8,112.5 37.2,112.0 38.6,112.8 36.4,113.0 | Taiyuan and Shangdang | 太原、上黨
dai zhao 1.3 40.0,113.8 39.9,114.6 40.0,113.0 40.8,114.8 | Dai | 代
yunzhong xiongnu 1.6 40.4,111.0 40.3,111.6 40.6,109.6 39.8,110.4 | Yunzhong and Wuyuan | 雲中、五原
ordos xiongnu 1.7 39.0,108.4 39.6,109.0 39.0,107.2 40.6,107.2 38.4,106.4 | Ordos (Henan) | 河套（河南地）
henan chu 0.9 34.6,112.6 34.7,112.4 34.5,111.4 34.8,113.4 34.1,113.4 | Henan (Luoyang, Xingyang) | 河南（洛陽、滎陽）
nanyang chu 1.0 32.9,112.5 33.0,112.6 32.3,112.5 33.3,111.8 | Nanyang | 南陽
liang chu 1.0 34.6,115.4 34.8,114.4 34.4,115.7 33.9,114.6 35.2,115.6 | Liang | 梁
zhaoreg zhao 1.2 37.2,114.8 36.6,114.5 38.0,114.8 37.6,115.8 36.2,115.0 | Zhao | 趙
yanreg yan 1.4 39.6,116.4 39.9,116.4 39.0,117.0 39.9,118.4 | Yan | 燕
liaodong yan 1.6 41.2,122.6 41.3,123.2 41.2,120.8 40.4,122.8 41.4,119.6 | Liaodong and Liaoxi | 遼東、遼西
qireg qi 1.2 36.6,118.2 36.8,118.3 36.6,117.0 37.4,117.4 35.8,118.8 | Qi | 齊
jiaodong qi 1.3 36.9,120.6 36.6,120.2 37.4,121.3 35.8,119.6 | Jiaodong | 膠東
chureg chu 1.1 34.2,117.6 34.3,117.2 33.7,118.3 34.8,118.4 35.4,117.2 | Peng and Chu | 彭城（楚）
huainan jiujiang 1.2 32.0,117.0 32.6,116.8 31.4,117.4 31.6,116.0 32.6,118.4 | Jiujiang (Huainan) | 九江（淮南）
wureg chu 1.4 31.0,120.0 31.3,120.6 32.4,119.4 30.0,120.6 29.6,118.8 | Wu | 吳
yuzhang jiujiang 1.7 28.4,115.8 28.7,115.9 27.2,115.0 29.4,116.8 26.2,115.0 | Yuzhang | 豫章
jing chu 1.4 30.8,112.4 30.4,112.2 31.6,112.0 30.7,114.2 30.7,111.0 | Nanjun and Jiangxia | 南郡、江夏
changsha chu 1.8 27.6,112.4 28.2,112.9 26.6,112.6 28.6,111.2 26.4,111.4 | Changsha | 長沙
minyue minyue 1.7 26.4,118.6 26.1,119.3 27.2,118.0 25.0,118.3 28.2,120.4 | Minyue | 閩越
nanyue nanyue 2.0 23.4,111.8 23.1,113.3 23.8,110.2 24.4,113.6 22.8,108.3 23.8,116.0 21.6,110.4 | Nanyue | 南越
jiaozhi nanyue 1.9 20.6,105.9 21.1,105.9 19.6,105.6 18.4,105.8 21.9,106.8 | Jiaozhi, Jiuzhen, Rinan | 交趾、九真、日南
hexi xiongnu 1.7 38.9,100.4 38.0,102.6 39.8,98.4 40.2,95.8 36.8,103.4 | Hexi Corridor | 河西走廊
qiangreg qiang 2.0 36.2,100.6 36.6,101.6 35.4,101.6 34.4,101.4 36.6,98.8 34.2,103.4 | Qiang lands (Huangzhong) | 羌地（湟中）
juyan xiongnu 1.7 41.8,101.0 42.0,99.4 41.2,103.4 | Juyan | 居延
monan xiongnu 2.4 42.6,112.6 42.6,115.6 42.2,109.4 43.4,118.0 44.6,113.0 | South of the Gobi | 漠南
mobei xiongnu 3.0 47.4,103.6 47.2,102.8 47.8,107.0 46.6,99.0 48.6,111.4 45.4,106.0 | North of the Gobi | 漠北
altai xiongnu 2.6 46.8,91.0 47.6,89.0 46.4,94.8 45.0,90.6 | Altai and Dzungaria | 阿爾泰、準噶爾
manchu other 2.4 45.0,125.4 43.8,126.4 46.4,123.6 45.6,128.6 43.4,122.0 | Buyeo and the northeast | 夫餘與東北
korean joseon 1.4 39.6,126.0 39.0,125.8 40.6,125.6 40.0,127.4 41.6,127.0 | Joseon (Lelang) | 朝鮮（樂浪）
koreas joseon 1.7 36.4,127.8 37.4,127.2 35.6,128.6 35.4,126.9 | Southern Korea (Samhan) | 半島南部（三韓）
turfan oasis 1.7 42.8,89.4 42.9,88.0 42.8,93.4 43.4,91.4 | Jushi and Yiwu | 車師、伊吾
tarimn oasis 1.9 41.6,82.8 41.8,86.2 41.2,80.2 41.6,84.2 | Qiuci and Yanqi | 龜茲、焉耆
tarims oasis 1.9 38.0,80.0 37.1,79.9 39.5,76.0 38.4,77.3 38.0,84.6 40.4,89.6 | Shule, Khotan, Loulan | 疏勒、于闐、樓蘭
wusun wusun 2.4 43.4,79.6 42.6,77.6 43.8,82.6 44.6,76.6 | Wusun | 烏孫
kangju wusun 2.2 42.9,71.2 42.4,69.4 44.0,72.6 | Kangju | 康居
ferghana dayuan 1.3 40.6,71.8 40.5,72.8 40.4,70.6 | Dayuan (Ferghana) | 大宛（費爾干納）`);
SITE(`changan 34.31,108.86 city | Chang'an | 長安 | Xi'an | 今西安
nanzheng 33.07,107.03 city | Nanzheng | 南鄭 | Hanzhong, Shaanxi | 今陝西漢中
chencang 34.36,107.15 battle | Chencang | 陳倉 | Baoji, Shaanxi | 今陝西寶雞
pengcheng 34.26,117.19 city | Pengcheng | 彭城 | Xuzhou, Jiangsu | 今江蘇徐州
luoyang 34.73,112.62 city | Luoyang | 洛陽
xingyang 34.88,113.35 battle | Xingyang and Chenggao | 滎陽、成皋 | North of Zhengzhou, Henan | 今河南鄭州西北
anyi 35.14,111.22 city | Anyi | 安邑 | Xia County, Shanxi | 今山西夏縣
jingxing 38.03,114.14 battle | Jingxing Pass | 井陘 | West of Shijiazhuang, Hebei | 今河北石家莊西
linzi 36.82,118.31 city | Linzi | 臨淄 | Zibo, Shandong | 今山東淄博
weishui 36.4,119.4 battle ~ | Wei River (Shandong) | 濰水 | Near Gaomi, Shandong | 今山東高密一帶
honggou 34.9,113.5 city | Honggou (Guangwu) | 鴻溝（廣武） | Xingyang, Henan | 今河南滎陽
gaixia 33.45,117.4 battle ~ | Gaixia | 垓下 | Near Lingbi or Guzhen, Anhui | 今安徽靈璧、固鎮一帶
wujiang 31.85,118.40 battle | Wujiang | 烏江 | He County, Anhui | 今安徽和縣
dingtao 35.07,115.57 city | Dingtao | 定陶
pingcheng 40.10,113.30 city | Pingcheng | 平城 | Datong, Shanxi | 今山西大同
baideng 40.13,113.40 battle | Baideng | 白登 | East of Datong | 今山西大同東北
pei 34.73,116.93 city | Pei | 沛 | Pei County, Jiangsu | 今江蘇沛縣
chen 33.73,114.88 city | Chen | 陳 | Huaiyang, Henan | 今河南淮陽
panyu 23.13,113.27 city | Panyu | 番禺 | Guangzhou | 今廣州
xiliu 34.33,108.72 city ~ | Xiliu camp | 細柳 | Xianyang, Shaanxi | 今陝西咸陽一帶
changyi 35.05,116.3 battle ~ | Changyi (Xiayi) | 昌邑、下邑 | Southwestern Shandong | 今山東西南部
guangling 32.42,119.43 city | Guangling | 廣陵 | Yangzhou, Jiangsu | 今江蘇揚州
suiyang 34.38,115.62 city | Suiyang | 睢陽 | Shangqiu, Henan | 今河南商丘
mayi 39.33,112.43 battle | Mayi | 馬邑 | Shuozhou, Shanxi | 今山西朔州
longcheng 47.4,102.8 battle ~ | Longcheng | 龍城 | Orkhon valley or Inner Mongolia, debated | 在鄂爾渾河谷或內蒙古，有爭議
shuofang 40.4,107.0 city | Shuofang | 朔方 | Dengkou, Inner Mongolia | 今內蒙古磴口一帶
dunhuang 40.14,94.66 city | Dunhuang | 敦煌
zhangye 38.93,100.45 city | Zhangye (Qilian Mountains) | 張掖（祁連山）
langjuxu 48.6,110.4 battle ~ | Mount Langjuxu | 狼居胥山 | Usually placed in the Khentii Mountains, Mongolia | 多認為在今蒙古肯特山
zhaoxin 47.0,103.6 battle ~ | North of the desert (Zhaoxin's fort) | 漠北（趙信城一帶） | Central Mongolia | 今蒙古中部
dian 24.68,102.67 city | Dian | 滇 | Jinning, Kunming | 今雲南昆明晉寧
wanggeom 39.02,125.75 city | Wanggeom (Lelang) | 王險城（樂浪） | Pyongyang | 今平壤
ershi 40.5,72.8 city ~ | Ershi (Dayuan) | 貳師城（大宛） | Ferghana valley, near Osh | 費爾干納盆地，今奧什一帶
junji 44.2,103.4 battle ~ | Mount Junji | 浚稽山 | Gobi Altai, Mongolia | 今蒙古戈壁阿爾泰山一帶
beihai 53.0,107.6 city | "Northern Sea" | 北海 | Traditionally Lake Baikal | 傳統認為是貝加爾湖
loulan 40.52,89.91 city | Loulan | 樓蘭
wulei 41.8,84.9 city ~ | Wulei (Protectorate) | 烏壘城（西域都護府） | Luntai, Xinjiang | 今新疆輪臺一帶
xiyu5 43.8,82.0 city ~ | Wusun lands | 烏孫 | Ili valley | 伊犁河谷
zhizhi 42.9,71.37 battle ~ | Zhizhi's fortress | 郅支城 | Taraz, Kazakhstan | 今哈薩克塔拉茲
jilu 40.8,109.9 city ~ | Border at Wuyuan | 五原塞 | Baotou, Inner Mongolia | 今內蒙古包頭
kunyang 33.6,113.35 battle | Kunyang | 昆陽 | Ye County, Henan | 今河南葉縣
wan 33.0,112.53 city | Wan | 宛 | Nanyang, Henan | 今河南南陽
mountlulin 31.6,113.0 city ~ | Mount Lulin | 綠林山 | Jingshan, Hubei | 今湖北京山
ju 35.58,118.83 city | Ju | 莒
hao 37.75,114.77 city | Hao | 鄗 | Baixiang, Hebei | 今河北柏鄉
yiyang 34.52,112.17 city | Yiyang | 宜陽
tianshui 34.58,105.72 city | Tianshui (Ji) | 天水（冀縣） | Gangu, Gansu | 今甘肅甘谷、天水
chengdu 30.66,104.06 city | Chengdu | 成都
meling 21.18,105.72 city | Mê Linh | 麊泠 | Hanoi, Vietnam | 今越南河內
yiwu 42.82,93.51 battle | Yiwu | 伊吾 | Hami, Xinjiang | 今新疆哈密
shule 39.47,75.99 city | Shule | 疏勒 | Kashgar | 今新疆喀什
yanran 45.18,104.55 battle | Mount Yanran | 燕然山 | Dundgovi, Mongolia; the inscription was identified in 2017 | 今蒙古中戈壁省，刻石於 2017 年確認
qiuci 41.72,82.95 city | Qiuci | 龜茲 | Kucha, Xinjiang | 今新疆庫車
nakoku 33.55,130.45 city | Nakoku | 倭奴國 | Fukuoka, Japan | 今日本福岡
xiqiang 36.62,101.77 city | Huangzhong | 湟中 | Xining, Qinghai | 今青海西寧
danhan 41.0,113.9 city ~ | Mount Danhan | 彈汗山 | Shangyi, Hebei | 今河北尚義一帶
rinan 16.5,107.5 city ~ | Rinan | 日南 | Central Vietnam | 今越南中部
julu 37.2,115.0 city | Julu | 鉅鹿 | Hebei | 今河北
ye 36.33,114.38 city | Ye | 鄴`);
WHO(`xiangyu chu 232–202 BC | Xiang Yu | 項羽 | Hegemon-King of Western Chu | 西楚霸王
liubang han 256 or 247–195 BC | Liu Bang (Emperor Gaozu) | 劉邦（漢高祖） | Founder of the Han | 漢朝開國皇帝
hanxin han ?–196 BC | Han Xin | 韓信 | General who conquered the north | 平定北方的名將
zhangliang han ?–186 BC | Zhang Liang | 張良 | Strategist | 謀士
xiaohe han ?–193 BC | Xiao He | 蕭何 | Ran the supply base at Guanzhong | 鎮守關中、供應糧草兵員
zhanghan yong ?–205 BC | Zhang Han | 章邯 | Former Qin general, king of Yong | 原秦將，封雍王
chenyu zhao ?–205 BC | Chen Yu | 陳餘 | Zhao commander | 趙軍主帥
yingbu jiujiang ?–195 BC | Ying Bu | 英布 | Chu general who changed sides | 由楚轉漢的猛將
pengyue han ?–196 BC | Peng Yue | 彭越 | Raided Chu supply lines | 專打楚軍糧道
modu xiongnu ?–174 BC | Modu Chanyu | 冒頓單于 | Founder of the Xiongnu empire | 建立匈奴帝國的單于
luhou han 241–180 BC | Empress Lü | 呂后 | First woman to rule China in her own right | 實際掌政的第一位皇后
wendi han 203–157 BC | Emperor Wen | 漢文帝 | Frugal ruler of a long peace | 以節儉與休養生息著稱
zhouyafu han ?–143 BC | Zhou Yafu | 周亞夫 | Broke the Seven States | 平定七國之亂
liubi seven 215–154 BC | Liu Bi, King of Wu | 吳王劉濞 | Leader of the revolt | 七國之亂的首領
wudi han 157–87 BC | Emperor Wu | 漢武帝 | Expanded the empire in every direction | 向四方擴張的皇帝
zhangqian han ?–114 BC | Zhang Qian | 張騫 | Envoy who opened the way west | 打通西域的使者
weiqing han ?–106 BC | Wei Qing | 衛青 | Commander against the Xiongnu | 抗擊匈奴的大將軍
huoqubing han 140–117 BC | Huo Qubing | 霍去病 | Cavalry general, dead at about 23 | 二十三歲左右就去世的騎兵名將
liguang han ?–119 BC | Li Guang | 李廣 | The "Flying General" who never won a fief | 「飛將軍」，終身未封侯
yizhixie xiongnu ?–114 BC | Yizhixie Chanyu | 伊稚斜單于 | Lost the war for the Gobi | 漠北之戰的匈奴單于
ligl han ?–88 BC | Li Guangli | 李廣利 | General sent for the horses of Dayuan | 奉命遠征大宛的將軍
liling han ?–74 BC | Li Ling | 李陵 | Li Guang's grandson; surrendered after a last stand | 李廣之孫，力戰後投降
suwu han 140–60 BC | Su Wu | 蘇武 | Envoy held by the Xiongnu for nineteen years | 被匈奴扣留十九年的使者
simaqian han c.145–c.86 BC | Sima Qian | 司馬遷 | Author of the Shiji | 《史記》作者
liuju han 128–91 BC | Crown Prince Liu Ju | 太子劉據 | Driven to revolt by false charges | 遭誣陷而起兵的太子
huoguang han ?–68 BC | Huo Guang | 霍光 | Regent for twenty years | 執政二十年的輔政大臣
xuandi han 91–48 BC | Emperor Xuan | 漢宣帝 | Raised among commoners | 在民間長大的皇帝
huhanye xiongnu ?–31 BC | Huhanye Chanyu | 呼韓邪單于 | Submitted to the Han | 向漢朝稱臣的單于
zhizhic xiongnu ?–36 BC | Zhizhi Chanyu | 郅支單于 | His brother and rival, killed in the west | 其兄兼對手，死於西域
chentang han 1st c. BC | Chen Tang | 陳湯 | Officer who forged an order to attack Zhizhi | 矯詔攻滅郅支的軍官
zhaojun han 1st c. BC | Wang Zhaojun | 王昭君 | Palace lady who married the chanyu | 嫁給單于的宮女
wangmang xin 45 BC – AD 23 | Wang Mang | 王莽 | Usurper and radical reformer | 篡漢改制的皇帝
guangwu han 5 BC – AD 57 | Liu Xiu (Emperor Guangwu) | 劉秀（漢光武帝） | Restored the Han | 重建漢朝
gengshi lulin ?–AD 25 | Liu Xuan (Gengshi Emperor) | 劉玄（更始帝） | Emperor put up by the Lulin rebels | 綠林軍擁立的皇帝
fanchong red ?–AD 27 | Fan Chong | 樊崇 | Leader of the Red Eyebrows | 赤眉軍首領
fengyi han ?–AD 34 | Feng Yi | 馮異 | General who beat the Red Eyebrows | 擊敗赤眉的將領
weiao wei2 ?–AD 33 | Wei Ao | 隗囂 | Warlord of Longxi | 割據隴西
gongsunshu shu ?–AD 36 | Gongsun Shu | 公孫述 | Emperor in Chengdu | 在成都稱帝
mayuan han 14 BC – AD 49 | Ma Yuan | 馬援 | "Wave-calming General" | 伏波將軍
trungtrac trung ?–AD 43 | Trưng Trắc | 徵側 | Led the revolt in Jiaozhi with her sister | 與妹妹徵貳領導交趾起事
banchao han 32–102 | Ban Chao | 班超 | Held the Western Regions for thirty years | 經營西域三十年
douxian han ?–92 | Dou Xian | 竇憲 | Destroyed the Northern Xiongnu | 擊潰北匈奴
bangu han 32–92 | Ban Gu | 班固 | Historian, author of the Hanshu | 史家，《漢書》作者
ganying han 1st c. | Gan Ying | 甘英 | Envoy sent toward Rome | 奉派出使大秦
cailun han ?–121 | Cai Lun | 蔡倫 | Court official who improved paper | 改良造紙的宦官
zhangheng han 78–139 | Zhang Heng | 張衡 | Astronomer and poet | 天文學家、文學家
liangji han ?–159 | Liang Ji | 梁冀 | Consort-family strongman | 專權的外戚
tanshihuai xianbei c.137–181 | Tanshihuai | 檀石槐 | United the Xianbei | 統一鮮卑諸部
zhangjue yellow ?–184 | Zhang Jue | 張角 | Leader of the Yellow Turbans | 黃巾軍首領`);
SRC(`ch Chu–Han Contention | 楚漢戰爭
ek Eighteen Kingdoms | 十八路諸侯
fe Feast at Swan Goose Gate | 鴻門宴
hx Han Xin | 韓信
pc Battle of Pengcheng | 彭城之戰
jx Battle of Jingxing | 井陘之戰
wr Battle of Wei River | 濰水之戰
gx Battle of Gaixia | 垓下之戰
xy Xiang Yu | 項羽
gz Emperor Gaozu of Han | 漢高祖
bd Battle of Baideng | 白登之圍
md Modu Chanyu | 冒頓單于
lu Empress Lü | 呂后
ld Lü Clan disturbance | 誅滅諸呂
wn Emperor Wen of Han | 漢文帝
zt Zhao Tuo | 趙佗
ss Rebellion of the Seven States | 七國之亂
za Zhou Yafu | 周亞夫
wu Emperor Wu of Han | 漢武帝
zq Zhang Qian | 張騫
my Battle of Mayi | 馬邑之謀
hw Han–Xiongnu wars | 漢匈戰爭
wq Wei Qing | 衛青
hq Huo Qubing | 霍去病
mb Battle of Mobei | 漠北之戰
lg Li Guang | 李廣
nn Han conquest of Nanyue | 漢滅南越
di Han conquest of Dian | 漢滅滇
gj Han conquest of Old Chosŏn | 漢滅朝鮮
hh War of the Heavenly Horses | 大宛之戰
ll Li Ling | 李陵
sw Su Wu | 蘇武
sq Sima Qian | 司馬遷
ds Discourses on Salt and Iron | 鹽鐵論
hg Huo Guang | 霍光
xd Emperor Xuan of Han | 漢宣帝
pw Protectorate of the Western Regions | 西域都護府
hy Huhanye | 呼韓邪
zz Battle of Zhizhi | 郅支之戰
wz Wang Zhaojun | 王昭君
wm Wang Mang | 王莽
rl Red Eyebrows | 赤眉
ln Lulin | 綠林軍
ky Battle of Kunyang | 昆陽之戰
gw Emperor Guangwu of Han | 漢光武帝
gs Gongsun Shu | 公孫述
mv Ma Yuan (Han dynasty) | 馬援
ts Trưng sisters | 徵氏姐妹
kn King of Na gold seal | 漢委奴國王印
bc Ban Chao | 班超
yw Battle of Yiwulu | 伊吾盧之戰
al Battle of the Altai Mountains | 稽落山之戰
in Inscription of Yanran | 燕然山銘
gy Gan Ying | 甘英
cl Cai Lun | 蔡倫
qg Qiang people | 羌族
zh Zhang Heng | 張衡
lj Liang Ji | 梁冀
ta Tanshihuai | 檀石槐
dq Daqin | 大秦
pp Disasters of the Partisan Prohibitions | 黨錮之禍
yt Yellow Turban Rebellion | 黃巾之亂
hd Han dynasty | 漢朝
x1 https://zh.wikisource.org/wiki/%E5%8F%B2%E8%A8%98/%E5%8D%B7092 | Records of the Grand Historian, ch. 92 (Chinese text) | 《史記》卷92 淮陰侯列傳
x2 https://zh.wikisource.org/wiki/%E5%8F%B2%E8%A8%98/%E5%8D%B7008 | Records of the Grand Historian, ch. 8 (Chinese text) | 《史記》卷8 高祖本紀
x3 https://zh.wikisource.org/wiki/%E5%8F%B2%E8%A8%98/%E5%8D%B7095 | Records of the Grand Historian, ch. 95 (Chinese text) | 《史記》卷95 樊酈滕灌列傳
x4 https://zh.wikisource.org/wiki/%E5%8F%B2%E8%A8%98/%E5%8D%B7051 | Records of the Grand Historian, ch. 51 (Chinese text) | 《史記》卷51 荊燕世家
x5 https://zh.wikisource.org/wiki/%E5%BE%8C%E6%BC%A2%E6%9B%B8/%E5%8D%B790 | Book of the Later Han, ch. 90 (Chinese text) | 《後漢書》卷90 烏桓鮮卑列傳
x6 https://zh.wikisource.org/wiki/%E5%BE%8C%E6%BC%A2%E6%9B%B8/%E5%8D%B788 | Book of the Later Han, ch. 88 (Chinese text) | 《後漢書》卷88 西域傳
x7 https://zh.wikisource.org/wiki/%E5%BE%8C%E6%BC%A2%E6%9B%B8/%E5%8D%B712 | Book of the Later Han, ch. 12 (Chinese text) | 《後漢書》卷12 王劉張李彭盧列傳
x8 https://zh.wikisource.org/wiki/%E5%BE%8C%E6%BC%A2%E6%9B%B8/%E5%8D%B71%E4%B8%8B | Book of the Later Han, ch. 1 part 2 (Chinese text) | 《後漢書》卷1下 光武帝紀下
x9 https://zh.wikisource.org/wiki/%E5%BE%8C%E6%BC%A2%E6%9B%B8/%E5%8D%B787 | Book of the Later Han, ch. 87 (Chinese text) | 《後漢書》卷87 西羌傳`);
E('eighteen','chuhan',-206,'pengcheng','chu han yong','xiangyu liubang','ek xy fe zt md',['Xiang Yu carves up the empire','項羽分封十八王'],['Qin has fallen. Xiang Yu calls himself Hegemon-King of Western Chu, takes Pengcheng as his seat and hands out eighteen kingdoms. Liu Bang, who reached the Qin capital first, is sent off to remote Hanzhong, with three former Qin generals set to block his way back. Beyond the kingdoms, the Qin official Zhao Tuo is making the far south his own, and the Xiongnu are moving back into the Ordos.','秦朝已滅。項羽自封西楚霸王，定都彭城，並分封十八個諸侯王。最先攻入咸陽的劉邦被打發到偏遠的漢中，項羽還把關中分給三位秦朝降將來堵住他。十八國之外，秦將趙佗在嶺南自立，匈奴也重新進入河套。'],
{r:[R('chu','xiangyu','34.4,109.2 luoyang pengcheng'),R('han','liubang','changan nanzheng')],works:[W(SJ,SMQ,['Advised to stay in well-defended Guanzhong, Xiang Yu wants to go home and be admired.','有人勸項羽定都關中，他卻只想衣錦還鄉。'],'富貴不歸故鄉，如衣繡夜行，誰知之者！','To be rich and honoured and not go home is like walking at night in embroidered silk. Who would know it!',ws('史記/卷007'))]});
E('chencang','chuhan',-206,'chencang','han yong','hanxin liubang zhanghan xiaohe','ch hx',['Han Xin breaks out through Chencang','還定三秦'],['Xiao He persuades Liu Bang to make the unknown Han Xin commander-in-chief. That autumn the Han army comes back over the mountains at Chencang and takes Guanzhong, the rich heart of old Qin, while Xiang Yu is busy with a revolt in Qi.','蕭何說服劉邦任命沒沒無聞的韓信為大將。同年秋天，漢軍越過秦嶺從陳倉殺出，趁項羽忙於齊地叛亂，奪下原秦國的核心關中。'],
{r:[R('han','hanxin','nanzheng 33.9,106.6 chencang changan'),R('yong','zhanghan','changan chencang')],set:'han:guanzhong,longxi,beidi',works:[W(SJ,SMQ,['Xiao He rides after Han Xin by night when he deserts, and tells Liu Bang why.','韓信逃走，蕭何連夜追回，並向劉邦說明原因，這就是「蕭何月下追韓信」。'],'諸將易得耳。至如信者，國士無雙。','Generals are easy to find. A man like Xin has no equal in the land.',ws('史記/卷092')),W(['Western Han Romance','《西漢演義》'],['Ming dynasty novel','明代小說'],['The novel supplies the trick everyone remembers: openly repairing the burnt plank roads while marching secretly on Chencang.','小說寫出了家喻戶曉的計策：表面修復燒毀的棧道，暗中從陳倉進軍。'],null,null,ws('西漢演義'))],unc:['The Shiji does not mention repairing the plank roads as a feint.','《史記》沒有「明修棧道」作為佯動的記載。']});
E('pengcheng','chuhan',{y:-205,m:4,approx:1},'pengcheng','chu han','xiangyu liubang','pc ch',['Battle of Pengcheng','彭城之戰'],['Liu Bang gathers the kings against Xiang Yu and occupies his capital with, it is said, 560,000 men. Xiang Yu races back from Qi with 30,000 horsemen, attacks at dawn and routs them in half a day. Liu Bang escapes with a few dozen riders; his father and wife are captured.','劉邦聯合諸侯，號稱五十六萬大軍攻占彭城。項羽只帶三萬精騎從齊地趕回，清晨突擊，半天就擊潰聯軍。劉邦僅帶數十騎逃脫，父親與妻子都被俘。'],
{r:[R('han','liubang','luoyang 34.7,115.3 pengcheng'),R('chu','xiangyu','linzi 35.6,117.0 34.2,116.9 pengcheng')],works:[W(SJ,SMQ,['The Shiji says so many bodies choked the Sui River that it stopped flowing.','《史記》說漢軍屍體堵塞了睢水。'],'睢水為之不流。','Because of them the Sui River ceased to flow.',ws('史記/卷007'))],unc:['The figures for both armies come from the Shiji and are probably inflated.','兩軍人數出自《史記》，可能誇大。']});
E('weibao','chuhan',-205,'anyi','han wei','hanxin','hx ch x1',['Han Xin crosses the river on jars','木罌渡軍，平定魏地'],['Wei Bao deserts to Chu. Han Xin lines up boats at one ford as a show and floats his men over elsewhere on wooden jars. Wei falls, and Han Xin turns to the north. On the way he defeats the army of Dai and wins Taiyuan and Shangdang.','魏豹倒向楚國。韓信在一處渡口擺出船隻佯裝要渡河，主力卻在別處用木製容器浮渡。魏地平定後，韓信轉向北方。途中他擊破代軍，取得太原、上黨。'],
{grp:'hanxin',r:[R('han','hanxin','34.8,110.1 35.4,110.5 anyi')],set:'han:hedong,taiyuan'});
E('jingxing','chuhan',{y:-204,approx:1},'jingxing','han zhao','hanxin chenyu','jx hx',['Jingxing: with their backs to the river','井陘之戰：背水一戰'],['With perhaps 30,000 men against a much larger Zhao army, Han Xin draws up his line with a river behind it. The Zhao troops leave their camp to finish him, and 2,000 hidden horsemen plant red Han flags on its walls. Zhao collapses and Yan submits without a fight.','韓信以約三萬兵力面對人數多得多的趙軍，故意背水列陣。趙軍傾巢而出，埋伏的兩千騎兵趁機衝入趙營，插滿漢軍紅旗。趙國瓦解，燕國不戰而降。'],
{grp:'hanxin',zoom:[0.6,0.9],units:[{ll:[38.00,114.10],f:'han',n:['Han Xin, back to the river','韓信背水列陣']},{ll:[38.03,114.35],f:'zhao',n:['Chen Yu\'s empty camp','陳餘空營'],x:1},{ll:[38.18,114.30],f:'han',n:['2,000 riders with red flags','兩千騎拔趙幟、立漢旗']}],r:[],set:'han:zhaoreg,dai,yanreg,liaodong',works:[W(SJ,SMQ,['His officers ask how it worked. Han Xin quotes the art of war.','將領問他為何能贏，韓信引用兵法回答。'],'陷之死地而後生，置之亡地而後存。','Throw them into a place of death and they will live; put them where all is lost and they will survive.',ws('史記/卷092'))],unc:['Positions are schematic. The battle fell at the turn of the Han calendar year, so some books give 205 BC.','部隊位置為示意。戰事正逢漢曆歲首前後，有的書記為前 205 年。']});
E('xingyang','chuhan',{y:-204,y2:-203},'xingyang','chu han','xiangyu liubang pengyue yingbu','ch gz x2',['The long stand-off at Xingyang','滎陽、成皋對峙'],['Liu Bang holds the line west of the Central Plains while Xiao He sends grain and recruits from Guanzhong. Xingyang falls and Liu Bang barely gets out. Peng Yue keeps cutting Xiang Yu\'s supplies in the rear, and Ying Bu goes over to Han. Liu Bang had already received the surrender of the king of Henan in 205 BC.','劉邦在中原西側死守，蕭何從關中不斷送來糧食與兵員。滎陽一度失陷，劉邦僥倖逃出。彭越在後方反覆切斷楚軍糧道，英布也倒向漢軍。洛陽一帶的河南王早在前 205 年就已降漢。'],
{grp:'xingyang',r:[R('chu','xiangyu','pengcheng suiyang xingyang'),R('han','xiaohe','changan luoyang xingyang'),R('han','pengyue','35.6,116.2 liang')],set:'han:henan,nanyang',works:[W(SJ,SMQ,['Xiang Yu threatens to boil Liu Bang\'s father. Liu Bang answers that they are sworn brothers, so it is his father too.','項羽揚言要烹殺劉邦的父親。劉邦回答：你我曾結為兄弟，我父親就是你父親。'],'必欲烹而翁，則幸分我一桮羹。','If you insist on boiling your own old man, kindly send me a cup of the soup.',ws('史記/卷007')),W(SJ,SMQ,['Challenged to single combat, Liu Bang laughs.','項羽要求單挑決勝，劉邦笑著拒絕。'],'吾寧鬥智，不能鬥力。','I would rather fight with wits than with muscle.',ws('史記/卷007'))]});
E('weishui','chuhan',{y:-203,approx:1},'weishui','han chu qi','hanxin','wr hx',['Wei River: Han Xin opens the dam','濰水之戰'],['Han Xin overruns Qi. A Chu relief army under Long Ju meets him across the Wei River. He dams the stream upstream with sandbags in the night, lures the enemy into the shallow bed and lets the water go. Chu loses its last field army in the north.','韓信攻占齊國，楚將龍且率軍來救，兩軍隔濰水對峙。韓信連夜用沙袋在上游堵水，誘敵走進淺灘後放水沖擊。楚國在北方的最後一支野戰軍覆滅。'],
{grp:'hanxin',r:[R('han','hanxin','jingxing 36.9,116.3 linzi weishui'),R('chu',['Long Ju','龍且'],'pengcheng ju weishui')],set:'han:qireg,jiaodong',works:[W(SJ,SMQ,['Kuai Tong urges Han Xin, now king of Qi, to break away and make a third power. Han Xin cannot bring himself to do it.','蒯通勸已封齊王的韓信自立，三分天下，韓信不忍背叛劉邦。'],'天與弗取，反受其咎；時至不行，反受其殃。','What heaven gives and you do not take will turn to blame; the moment that comes and you do not use will turn to ruin.',ws('史記/卷092'))]});
E('honggou','chuhan',-203,'honggou','chu han','xiangyu liubang zhangliang','ch gx',['The Honggou treaty, broken at once','鴻溝之約'],['Out of food, Xiang Yu agrees to split the realm at the Honggou canal, returns Liu Bang\'s family and marches home. Zhang Liang and Chen Ping tell Liu Bang to attack now.','楚軍糧盡，項羽同意以鴻溝為界平分天下，送還劉邦家人後東歸。張良、陳平勸劉邦立刻毀約追擊。'],
{grp:'gaixia',r:[R('chu','xiangyu','honggou 34.0,115.3'),R('han','liubang','honggou 33.9,115.0')],works:[W(SJ,SMQ,['Zhang Liang\'s and Chen Ping\'s argument.','張良、陳平的理由。'],'今釋弗擊，此所謂「養虎自遺患」也。','To let him go now without striking is what they call raising a tiger and leaving yourself the trouble.',ws('史記/卷007'))]});
E('gaixia1','chuhan',-202,'gaixia','han chu jiujiang','hanxin liubang xiangyu pengyue yingbu','gx xy',['Gaixia: songs of Chu on every side','垓下：四面楚歌'],['Promised kingdoms of their own, Han Xin, Peng Yue and Ying Bu at last bring their armies. Xiang Yu is surrounded at Gaixia. At night he hears Chu songs from all the enemy camps and believes his homeland is lost.','劉邦答應封地後，韓信、彭越、英布終於率軍會合，項羽在垓下陷入重圍。夜裡他聽見四面都在唱楚地歌謠，以為故鄉已經全部陷落。'],
{grp:'gaixia',r:[R('han','hanxin','linzi ju pengcheng gaixia'),R('han','liubang','34.0,115.2 gaixia'),R('jiujiang','yingbu','32.6,116.8 gaixia')],set:'han:liang,chureg jiujiang:huainan',works:[W(SJ,SMQ,['The song he sings to his consort Yu, whose fate the Shiji does not tell.','他對虞姬唱出這首歌。《史記》並沒有交代虞姬的結局。'],'力拔山兮氣蓋世，時不利兮騅不逝。','My strength could pull up mountains, my spirit covered the age; the times are against me, and my dapple-grey will not run.',ws('史記/卷007'))],unc:['The story that Consort Yu killed herself for him comes from later tradition.','虞姬自刎的情節出自後世傳說。']});
E('wujiang','chuhan',-202,'wujiang','chu han','xiangyu','gx xy x3 x4',['Xiang Yu dies at Wujiang','烏江自刎'],['Xiang Yu cuts his way out with 800 riders and is down to 28 when the pursuers catch up. At the Yangtze a boatman offers to take him over. He refuses, fights on foot and kills himself. He is about thirty. Guan Ying crosses the Yangtze and takes Wu and Yuzhang, and the kingdom of Linjiang around Jiangling is conquered soon after.','項羽率八百騎突圍，被追上時只剩二十八騎。到了長江邊，亭長願意載他過江，他拒絕了，下馬步戰後自刎，年約三十。灌嬰隨即渡江平定吳、豫章等地，江陵的臨江國不久也被攻下。'],
{grp:'gaixia',r:[R('chu','xiangyu','gaixia 32.6,117.7 wujiang')],set:'han:wureg,jing,changsha,yuzhang',works:[W(SJ,SMQ,['His last explanation to his men. Sima Qian calls it absurd in his own closing comment.','他向部下解釋自己為何失敗。司馬遷在篇末評論說這種想法太荒謬。'],'此天之亡我，非戰之罪也。','It is heaven that destroys me; it is no fault of mine in war.',ws('史記/卷007')),W(['At the Wujiang Pavilion (Tang poem)','〈題烏江亭〉（唐詩）'],['Du Mu, 9th century','杜牧，九世紀'],['Du Mu thinks he should have swallowed the shame and tried again.','杜牧認為他應該忍辱負重，捲土重來。'],'勝敗兵家事不期，包羞忍恥是男兒。','Victory and defeat no soldier can foresee; to swallow shame and bear it is to be a man.',ws('題烏江亭')),W(['Quatrain in Summer (Song poem)','〈夏日絕句〉（宋詩）'],['Li Qingzhao, 12th century','李清照，十二世紀'],['Li Qingzhao, whose own dynasty had just fled over the Yangtze, disagrees.','宋室南渡之後的李清照則持相反看法，藉此諷刺朝廷。'],'至今思項羽，不肯過江東。','To this day we think of Xiang Yu, who would not cross to the east of the river.',ws('夏日絕句'))]});
E('emperor','early',{y:-202,m:2,d:28},'dingtao','han','liubang xiaohe zhangliang hanxin','gz hd',['Liu Bang becomes emperor','劉邦稱帝'],['Liu Bang is enthroned near Dingtao on 28 February 202 BC. He soon settles the capital in Guanzhong, at the new city of Chang\'an. Half the empire is still in the hands of kings, at first mostly his former allies.','西元前 202 年 2 月 28 日，劉邦在定陶附近即位，不久定都關中，興建長安城。當時將近一半的國土仍掌握在諸侯王手中，起初多半是昔日盟友。'],
{r:[R('han','liubang','dingtao luoyang changan')],works:[W(SJ,SMQ,['At a banquet the new emperor explains why he won: he could use Zhang Liang, Xiao He and Han Xin.','慶功宴上，劉邦說自己能勝，是因為懂得任用張良、蕭何、韓信三人。'],'夫運籌策帷帳之中，決勝於千里之外，吾不如子房。','In plotting within the tent a victory won a thousand li away, I am no match for Zifang.',ws('史記/卷008'))]});
E('baideng','early',-200,'baideng','xiongnu han','modu liubang','bd md',['Baideng: the emperor surrounded','白登之圍'],['The king of Hann, moved to the border, goes over to the Xiongnu. Liu Bang chases a feigned retreat in midwinter and is trapped near Pingcheng for seven days. He gets away after bribing the chanyu\'s wife. From now on the Han send princesses, silk and grain to keep the peace.','被調往邊境的韓王信投降匈奴。劉邦在寒冬中追擊佯敗的敵軍，被圍困在平城附近七天，後來買通單于的閼氏才脫身。此後漢朝以和親、送絲綢糧食換取和平。'],
{r:[R('han','liubang','changan 37.7,112.4 pingcheng baideng'),R('xiongnu','modu','42.2,111.6 baideng')],works:[W(SJ,SMQ,['The Shiji gives Modu 400,000 horsemen, sorted by colour: white to the west, blue-grey to the east, black to the north, bay to the south.','《史記》說冒頓有四十萬騎，馬匹還按方位分色：西白、東青、北黑、南赤。'],'高帝先至平城，步兵未盡到，冒頓縱精兵四十萬騎圍高帝於白登，七日。','The emperor reached Pingcheng before all his infantry had come up. Modu let loose 400,000 picked horsemen and held him at Baideng for seven days.',ws('史記/卷110'))]});
E('kings','early',{y:-196,y2:-195},'pei','han jiujiang','liubang hanxin pengyue yingbu luhou','gz hx',['The allied kings are destroyed','誅滅異姓王'],['Han Xin is lured to the palace and killed by Empress Lü, and Peng Yue is executed. Ying Bu rebels and is beaten in 195 BC. On his way back Liu Bang stops in his home town of Pei, drinks with old friends and sings. He dies that summer of an arrow wound.','韓信被呂后誘入宮中殺害，彭越也遭處死。英布起兵反叛，西元前 195 年兵敗。劉邦回程時路過家鄉沛縣，與鄉親飲酒高歌，同年夏天因箭傷去世。'],
{r:[R('jiujiang','yingbu','32.6,116.8 33.5,117.0'),R('han','liubang','changan suiyang 33.6,116.9 pei')],set:'han:huainan',works:[W(SJ,SMQ,['The "Song of the Great Wind".','這就是〈大風歌〉。'],'大風起兮雲飛揚，威加海內兮歸故鄉，安得猛士兮守四方！','A great wind rises, the clouds fly. My might rules all within the seas and I come home. Where shall I find brave men to guard the four quarters!',ws('史記/卷008')),W(SJ,SMQ,['Han Xin\'s words when he was first arrested.','韓信先前被捕時說的話。'],'果若人言，「狡兔死，良狗烹；高鳥盡，良弓藏；敵國破，謀臣亡。」','It is just as people say: when the cunning hares are dead the good hound is boiled; when the high birds are gone the good bow is put away; when the enemy state is broken the counsellor dies.',ws('史記/卷092'))]});
E('lvhou','early',{y:-195,y2:-180},'changan','han','luhou wendi','lu ld',['Empress Lü rules; the Lü clan falls','呂后臨朝與誅呂'],['For fifteen years Empress Lü is the real ruler. She murders a rival and makes kings of her relatives, but keeps the empire at peace. When she dies in 180 BC, old generals kill the whole Lü clan and bring in a quiet prince from Dai: Emperor Wen.','呂后實際掌權十五年，殘害情敵、大封呂氏為王，但天下安定。西元前 180 年她一死，老將周勃、陳平等人便誅滅呂氏全族，迎立低調的代王，就是漢文帝。'],
{r:[R('han','wendi','37.7,112.4 changan')],works:[W(SJ,SMQ,['Sima Qian is hard on her cruelty but fair to her government.','司馬遷痛陳她的殘忍，卻也公允評價她的施政。'],'刑罰罕用，罪人是希。民務稼穡，衣食滋殖。','Punishments were seldom used and criminals were few. The people worked at their farming, and food and clothing grew plentiful.',ws('史記/卷009')),W(SJ,SMQ,['In the army camp Zhou Bo makes the soldiers choose: right shoulder bare for Lü, left for Liu. All bare the left.','周勃在軍營要士兵表態：挺呂氏的露右臂，挺劉氏的露左臂，結果全軍都袒露左臂。'],'為呂氏右襢，為劉氏左襢。','For the Lü, bare the right arm; for the Liu, bare the left.',ws('史記/卷009'))]});
E('wendi','early',{y:-179,y2:-158},'changan','han xiongnu nanyue','wendi zhouyafu','wn zt',['Light taxes and a wary border','文帝休養生息'],['Emperor Wen cuts the land tax to a thirtieth and for years drops it altogether, and in 167 BC abolishes mutilation as a punishment. Zhao Tuo of Nanyue gives up his title of emperor after a polite letter. In 166 BC Xiongnu raiders come within sight of the palace.','文帝把田租減到三十分之一，有好幾年全免，西元前 167 年又廢除肉刑。南越的趙佗收到他一封客氣的信後，取消帝號稱臣。西元前 166 年，匈奴騎兵一度逼近長安附近的甘泉宮。'],
{r:[R('xiongnu',['Laoshang Chanyu','老上單于'],'ordos 36.0,106.4 34.9,107.4')],works:[W(SJ,SMQ,['The emperor visits three camps outside the capital. Only at Xiliu do the sentries make him wait for the general\'s orders.','文帝視察三處軍營，只有細柳營要皇帝等候將軍命令才放行。'],'此真將軍矣！','Now that is a real general!',ws('史記/卷057')),W(...P('Jia Yi','賈生','Li Shangyin, 9th century','李商隱，九世紀'),['The poet mocks the emperor for calling back the brilliant Jia Yi only to ask him about ghosts.','詩人諷刺文帝召回才子賈誼，深夜長談卻只問鬼神之事。'],'可憐夜半虛前席，不問蒼生問鬼神。','A pity that at midnight he drew his mat forward for nothing: he did not ask about the people, he asked about ghosts and spirits.',ws('賈生'))]});
E('seven1','early',{y:-154,m:1},'guangling','seven han','liubi zhouyafu','ss za',['Seven kingdoms revolt','七國之亂爆發'],['Chao Cuo advises Emperor Jing to cut down the kingdoms. The rich king of Wu, who mints his own coins and boils his own salt, raises six others with him. Jing executes Chao Cuo to appease them, but they march on.','晁錯建議景帝削減諸侯封地。自行鑄錢煮鹽、財力雄厚的吳王劉濞串聯另外六國起兵。景帝為求息事殺了晁錯，叛軍仍不退兵。'],
{grp:'seven',r:[R('seven','liubi','guangling 33.6,117.6 suiyang'),R('seven',['Jiaoxi and allies','膠西等國'],'jiaodong linzi')],set:'seven:wureg,chureg,jiaodong,zhaoreg',works:[W(SJ,SMQ,['Chao Cuo\'s advice to the emperor.','晁錯給皇帝的建議。'],'今削之亦反，不削之亦反。','Cut them down and they will rebel; do not cut them down and they will rebel.',ws('史記/卷106'))]});
E('seven2','early',{y:-154,m:3},'changyi','han seven','zhouyafu liubi','ss za',['Zhou Yafu starves them out','周亞夫平亂'],['Zhou Yafu refuses to rush to the relief of besieged Liang. He digs in at Changyi, and sends light horse to cut the rebels\' grain route. In three months it is over. From now on kings live off their revenues while the court appoints their officials.','周亞夫不肯急救被圍的梁國，而是在昌邑固守，派輕騎切斷叛軍糧道，三個月就平定亂事。此後諸侯王只領租稅，官員由朝廷任命。'],
{grp:'seven',r:[R('han','zhouyafu','changan 33.6,110.4 luoyang changyi'),R('seven','liubi','suiyang guangling 31.9,119.6')],set:'han:wureg,chureg,jiaodong,zhaoreg'});
E('zhangqian','wudi',{y:-138,y2:-126,note:['Often given as 139–126 BC','亦作前 139–126 年']},'dunhuang','han xiongnu wusun oasis dayuan','zhangqian wudi','zq wu',['Zhang Qian goes west','張騫出使西域'],['Emperor Wu wants the Yuezhi as allies against the Xiongnu and sends Zhang Qian to find them. The Xiongnu hold him for about ten years. He escapes, crosses Dayuan and Kangju to Bactria, fails to win an alliance, and comes home with the first Chinese report on Central Asia.','漢武帝想聯合大月氏夾擊匈奴，派張騫前往尋找。他被匈奴扣留約十年，逃脫後經大宛、康居抵達大夏，結盟雖未成功，卻帶回中國第一份中亞見聞。'],
{r:[R('han','zhangqian','changan longxi zhangye turfan qiuci shule ershi 38.4,68.4'),R('han','zhangqian','38.4,68.4 shule 37.1,79.9 39.0,88.2 36.6,98.8 longxi changan',1)],works:[W(SJ,SMQ,['Sima Qian calls it "boring through the void".','司馬遷稱之為「鑿空」，意即開通前所未有的道路。'],'於是西北國始通於漢矣。然張騫鑿空。','So the states of the northwest first came into contact with Han. It was Zhang Qian who broke the way through.',ws('史記/卷123'))]});
E('confucian','wudi',{y:-136,y2:-124},'changan','han','wudi','wu hd',['The classics become state doctrine','獨尊儒術'],['Emperor Wu appoints official scholars only for the Five Classics in 136 BC and opens an imperial academy in 124 BC. Dong Zhongshu argues that the empire needs one teaching. In practice the court keeps many Legalist methods.','西元前 136 年漢武帝只為《五經》設置博士，前 124 年設立太學。董仲舒主張國家應有統一的思想，但朝廷實際上仍保留許多法家手段。'],
{works:[W(HS,BG,['Dong\'s memorial, as the Hanshu preserves it.','《漢書》保存的董仲舒對策。'],'諸不在六藝之科孔子之術者，皆絕其道，勿使並進。','Whatever lies outside the Six Arts and the teaching of Confucius should have its road cut off and not be allowed to advance alongside.',ws('漢書/卷056'))],unc:['The slogan "honour only Confucianism" was coined by a modern writer. The dates and the weight of Dong\'s advice are debated.','「罷黜百家，獨尊儒術」的完整口號出自近代人的概括。董仲舒對策的年代與影響力都有爭論。']});
E('mayi','wudi',-133,'mayi','han xiongnu','wudi','my hw',['The ambush at Mayi fails','馬邑之謀'],['A merchant is to lure the chanyu to Mayi, where a great Han army is said to lie hidden. The chanyu notices herds without herdsmen and turns back. Seventy years of marriage treaties are over, and open war begins.','漢朝派商人引誘單于到馬邑，並埋伏大軍。單于發現沿途只見牲畜不見牧人，起疑撤退。七十年的和親到此結束，雙方全面開戰。'],
{r:[R('xiongnu',['Junchen Chanyu','軍臣單于'],'42.0,111.4 39.9,112.2'),R('han',['Hidden Han army','漢軍伏兵'],'37.7,112.4 mayi')]});
E('ordos','wudi',{y:-129,y2:-127},'shuofang','han xiongnu','weiqing liguang','wq hw',['Wei Qing takes the Ordos','衛青收復河南地'],['In 129 BC four columns ride out and only Wei Qing\'s succeeds, raiding the Xiongnu holy place of Longcheng. Two years later he sweeps round the bend of the Yellow River and takes the Ordos. The threat to Chang\'an is pushed far north, and Shuofang is founded.','西元前 129 年四路出擊，只有衛青獲勝，突襲匈奴聖地龍城。兩年後他沿黃河大迂迴，奪下河套，長安的威脅大為減輕，朝廷在當地設置朔方郡。'],
{r:[R('han','weiqing','pingcheng 41.6,112.2',1),R('han','weiqing','40.3,111.6 40.7,108.6 shuofang 37.6,106.2')],set:'han:ordos,yunzhong',works:[W(['Out of the Passes (Tang poem)','〈出塞〉（唐詩）'],['Wang Changling, 8th century','王昌齡，八世紀'],['The poet longs for the "Flying General of Dragon City", mixing Wei Qing\'s raid with Li Guang\'s nickname.','詩人懷念「龍城飛將」，把衛青的龍城之役與李廣的外號合而為一。'],'但使龍城飛將在，不教胡馬度陰山。','If only the Flying General of Dragon City were here, he would not let the nomad horses cross the Yin Mountains.',ws('出塞'))]});
E('hexi','wudi',-121,'zhangye','han xiongnu','huoqubing','hq hw',['Huo Qubing takes the Hexi Corridor','霍去病奪河西'],['The nineteen-year-old Huo Qubing makes two deep raids along the Qilian Mountains in one year. The Hunye king surrenders with tens of thousands of people. The corridor becomes Han land with commanderies at Jiuquan, Zhangye, Wuwei and Dunhuang, and the road west lies open.','十九歲的霍去病一年內兩度深入祁連山一帶。匈奴渾邪王率數萬人投降。走廊成為漢土，先後設置酒泉、張掖、武威、敦煌四郡，通往西域的道路就此打開。'],
{r:[R('han','huoqubing','longxi 37.9,102.6 39.2,99.6'),R('han','huoqubing','36.0,107.6 38.6,105.6 41.9,101.0 39.6,99.0 zhangye')],set:'han:hexi',works:[W(SJ,SMQ,['Offered a mansion by the emperor, he refuses it.','皇帝要為他蓋府第，他婉拒了。'],'匈奴未滅，無以家為也。','The Xiongnu are not yet destroyed. I have no use for a home.',ws('史記/卷111'))],unc:['The four commanderies were founded one after another over the next decades.','四郡是在此後數十年間陸續設置的。']});
E('mobei','wudi',-119,'zhaoxin','han xiongnu','weiqing huoqubing liguang yizhixie','mb wq lg x5',['Across the Gobi: Battle of Mobei','漠北之戰'],['Two armies of 50,000 cavalry each cross the desert. Wei Qing meets the chanyu in a sandstorm behind a ring of wagons and puts him to flight. Huo Qubing rides over a thousand li to Mount Langjuxu. Both sides are exhausted: of 140,000 Han horses, fewer than 30,000 come back. The Xiongnu withdraw north of the desert. Han settles the Wuhuan, their former subjects, outside its north-eastern border.','兩路各五萬騎兵越過大漠。衛青以武剛車環繞為營，在風沙中擊敗單于。霍去病長驅一千多公里，直抵狼居胥山祭天。但雙方都元氣大傷，漢軍出塞的十四萬匹馬只剩不到三萬匹回來。匈奴退往漠北，漢朝把原本受匈奴役使的烏桓遷到東北邊塞外居住。'],
{r:[R('han','weiqing','40.8,112.0 43.6,107.6 zhaoxin'),R('han','huoqubing','dai 43.4,113.6 langjuxu')],set:'han:juyan other:monan',works:[W(SJ,SMQ,['Li Guang loses his way in the desert and kills himself rather than face the clerks. Sima Qian honours him with a proverb.','李廣在沙漠中迷路，不願受刀筆吏審問而自殺。司馬遷以諺語紀念他。'],'桃李不言，下自成蹊。','Peach and plum trees do not speak, yet a path is worn beneath them.',ws('史記/卷109'))],unc:['The distances and losses are the Shiji\'s figures.','距離與損失數字出自《史記》。']});
E('nanyue','wudi',{y:-112,y2:-111},'panyu','han nanyue','','nn wu',['The conquest of Nanyue','平定南越'],['Nanyue\'s chief minister Lü Jia kills his pro-Han king and the Han envoys. Five Han columns come down the rivers, Panyu burns, and the kingdom becomes nine commanderies reaching into central Vietnam. The tomb of an earlier king, with his jade suit, was found in Guangzhou in 1983.','南越丞相呂嘉殺死親漢的國王與漢使。漢軍五路順水南下，番禺陷落，南越改設九郡，遠及今越南中部。1983 年廣州發現南越文王墓，出土絲縷玉衣。'],
{r:[R('han',['Lu Bode','路博德'],'changsha 25.0,112.6 24.0,113.0 panyu'),R('han',['Yang Pu','楊僕'],'yuzhang 25.4,114.4 panyu')],set:'han:nanyue,jiaozhi',works:[W(SJ,SMQ,['Decades earlier Zhao Tuo had asked a Han envoy who was the greater king.','數十年前，趙佗曾問漢使陸賈自己與漢朝皇帝誰比較厲害，漢使答得他大笑。'],'吾不起中國，故王此。使我居中國，何渠不若漢？','I did not rise in the central land, so I am king here. Had I been there, why should I not have done as well as Han?',ws('史記/卷097'))]});
E('southwest','wudi',{y:-111,y2:-109},'dian','han dian minyue','','di wu',['The southwest and Minyue','開西南夷、滅閩越'],['Han armies annex Yelang and other southwestern peoples, and in 109 BC the king of Dian submits and gets a seal. That gold seal was dug up near Kunming in 1956. On the coast the Minyue are defeated in 110 BC and many are moved north.','漢軍把夜郎等西南各族納入版圖，西元前 109 年滇王歸降並獲賜金印，這枚金印 1956 年在昆明附近出土。東南沿海的閩越則於前 110 年被平定，許多居民遭北遷。'],
{r:[R('han',['Han army','漢軍'],'chengdu 28.7,104.6 26.6,103.4 dian'),R('han',['Han fleet and columns','漢朝水陸軍'],'wureg 28.4,119.6 26.6,118.8')],set:'han:nanzhong,minyue',works:[W(SJ,SMQ,['The rulers of Dian and Yelang had each asked a Han envoy the same innocent question.','滇王與夜郎侯都曾問過漢使同一句話，「夜郎自大」的典故由此而來。'],'漢孰與我大？','Which is bigger, Han or my country?',ws('史記/卷116'))]});
E('joseon','wudi',{y:-109,y2:-108},'wanggeom','han joseon','','gj wu',['The fall of Gojoseon','漢滅衛滿朝鮮'],['A quarrel over trade and envoys leads to a land and sea attack on Wiman\'s kingdom. The siege of Wanggeom drags on while the two Han generals arrest each other. In 108 BC the king is murdered by his own people. Four commanderies follow; Lelang lasts four centuries.','因貿易與使節糾紛，漢朝水陸並進攻打衛滿朝鮮。王險城久攻不下，兩位漢將還互相拘捕。西元前 108 年朝鮮王右渠遭部下刺殺，漢朝設置四郡，其中樂浪郡延續約四百年。'],
{r:[R('han',['Xun Zhi','荀彘'],'liaodong 40.1,124.4 wanggeom'),R('han',['Yang Pu','楊僕'],'37.6,120.8 38.6,124.4 wanggeom')],set:'han:korean',works:[W(SJ,SMQ,['The Shiji is scathing: neither general was rewarded, and one was executed.','《史記》毫不留情地記載：兩位主將無一受賞，一人被處死。'],'兩軍俱辱，將率莫侯矣。','Both armies were disgraced, and none of the commanders was made a marquis.',ws('史記/卷115'))]});
E('dayuan1','wudi',{y:-104,y2:-103},'ershi','han dayuan','ligl wudi','hh wu',['The first march to Dayuan fails','首征大宛失敗'],['Emperor Wu wants the "blood-sweating" horses of Ferghana, and Dayuan has killed his envoys. Li Guangli sets out with a few thousand cavalry and a mob of young convicts. The oasis towns shut their gates, and one or two in ten come back.','漢武帝想得到費爾干納的汗血馬，大宛卻殺了漢使。李廣利率數千騎兵與數萬名「惡少年」出發，沿途綠洲城邦閉門不供糧，回來的只剩一兩成。'],
{grp:'yuan',r:[R('han','ligl','dunhuang loulan qiuci shule 40.7,73.4')]});
E('dayuan2','wudi',{y:-102,y2:-101},'ershi','han dayuan','ligl','hh wu',['Sixty thousand men for some horses','再征大宛得天馬'],['The second army has 60,000 men, 100,000 oxen and 30,000 horses. It cuts the city\'s water, the nobles kill their king, and Li Guangli brings back a few dozen of the best horses and 3,000 of lesser kind. The Western Regions take note.','第二次遠征出動六萬人、十萬頭牛與三萬匹馬。漢軍切斷大宛都城水源，貴族殺國王求和，李廣利帶回數十匹良馬與三千多匹中等以下的馬。西域各國大為震動。'],
{grp:'yuan',r:[R('han','ligl','dunhuang turfan qiuci shule ershi')],set:'han:tarims',works:[W(['Old Army Song (Tang poem)','〈古從軍行〉（唐詩）'],['Li Qi, 8th century','李頎，八世紀'],['The poet counts the price of the empire\'s luxuries.','詩人感嘆帝國奢侈品背後的代價。'],'年年戰骨埋荒外，空見蒲桃入漢家。','Year after year the bones of war lie buried in the wastes, and all we see for it is grapes coming into the house of Han.',ws('古從軍行'))],unc:['Han influence in the Tarim oases was loose until the protectorate of 60 BC.','在前 60 年設置都護之前，漢朝對塔里木諸國的影響並不穩固。']});
E('suwu','wudi',{y:-100,y2:-81},'beihai','han xiongnu','suwu','sw hw',['Su Wu herds sheep for nineteen years','蘇武牧羊'],['An envoy to the Xiongnu, Su Wu is caught up in a plot by one of his staff and refuses to change sides. He is sent to the empty north to herd rams until they give milk. He comes home in 81 BC, his staff of office worn bare.','出使匈奴的蘇武因隨員涉入政變而受牽連，寧死不降，被流放到荒涼的北方牧羊，匈奴說等公羊產乳才放他走。西元前 81 年他終於回國，手中漢節的毛飾早已落盡。'],
{r:[R('han','suwu','changan yunzhong zhaoxin beihai',1)],works:[W(HS,BG,['Locked in a pit without food, he stays alive on snow.','被關進地窖、斷絕飲食時，他靠吞雪活了下來。'],'天雨雪，武臥齧雪與旃毛并咽之，數日不死。','Snow fell. Wu lay and gnawed the snow and swallowed it with the felt of his rug, and after several days he was not dead.',ws('漢書/卷054'))],unc:['"Northern Sea" is traditionally taken as Lake Baikal.','「北海」傳統上認為是貝加爾湖。']});
E('liling','wudi',-99,'junji','xiongnu han','liling simaqian','ll sq',['Li Ling\'s last stand, Sima Qian\'s punishment','李陵之敗與司馬遷受刑'],['Li Ling takes 5,000 foot soldiers into the desert and holds off the chanyu\'s main army for days, until his arrows run out. He surrenders. Sima Qian speaks up for him at court, is condemned to castration, and lives on only to finish his history.','李陵率五千步兵深入大漠，力抗單于主力多日，箭盡援絕後投降。司馬遷在朝中為他辯護，因而被處宮刑，忍辱活下來只為完成《史記》。'],
{r:[R('han','liling','41.9,101.0 junji'),R('xiongnu',['Qiedihou Chanyu','且鞮侯單于'],'zhaoxin junji')],works:[W(['Letter to Ren An','〈報任安書〉'],['Sima Qian, preserved in the Hanshu','司馬遷，收錄於《漢書》'],['Why he did not take his own life.','他說明自己為何沒有自盡。'],'人固有一死，死有重於泰山，或輕於鴻毛，用之所趨異也。','Every man dies once. A death may be heavier than Mount Tai or lighter than a goose feather; it depends on what it is used for.',ws('報任少卿書')),W(['Letter to Ren An','〈報任安書〉'],['Sima Qian, preserved in the Hanshu','司馬遷，收錄於《漢書》'],['What the book was for.','他寫書的目的。'],'究天人之際，通古今之變，成一家之言。','To search out the boundary of heaven and man, to understand the changes of past and present, and to make of it one man\'s word.',ws('報任少卿書'))]});
E('witch','wudi',-91,'changan','han','liuju wudi','wu hd',['Witchcraft trials and a dead heir','巫蠱之禍'],['An ageing, fearful Emperor Wu lets an investigator dig for magic dolls all over the capital. Accused in his turn, Crown Prince Liu Ju kills the man and raises troops. Five days of street fighting follow. The prince flees and hangs himself.','年老多疑的武帝任由江充在京城四處挖掘巫蠱木偶。太子劉據遭誣陷，殺江充後起兵，長安城內混戰五天，太子逃亡後自縊。'],
{r:[R('han','liuju','changan 34.6,110.6')],works:[W(HS,BG,['An old gatekeeper of the imperial tombs writes to the emperor in the prince\'s defence.','看守高祖陵寢的田千秋上書替太子申冤。'],'子弄父兵，罪當笞。','For a son who plays with his father\'s soldiers, the punishment should be a whipping.',ws('漢書/卷066'))]});
E('luntai','wudi',{y:-89,y2:-87},'changan','han xiongnu','wudi huoguang','wu hg',['Emperor Wu calls a halt','輪臺詔'],['Li Guangli\'s army is lost to the Xiongnu in 90 BC, the treasury is empty and the countryside restless. Emperor Wu turns down a plan for colonies at Luntai and admits the strain on his people. He dies in 87 BC, leaving an eight-year-old heir to Huo Guang.','西元前 90 年李廣利全軍降於匈奴，國庫空虛，民間動盪。武帝否決在輪臺屯田的計畫，承認百姓已不堪負擔。西元前 87 年他去世，把八歲的繼承人託付給霍光。'],
{works:[W(HS,BG,['The edict asks for an end to harsh rule and a return to farming.','詔書要求停止苛政，重視農耕。'],'當今務在禁苛暴，止擅賦，力本農。','What matters now is to forbid harsh and cruel acts, stop unauthorised levies, and put strength into farming.',ws('漢書/卷096下'))]});
E('salt','late',-81,'changan','han','huoguang','ds hg',['The salt and iron debate','鹽鐵會議'],['Huo Guang invites some sixty scholars from the provinces to argue with the government over its monopolies on salt, iron and liquor. It is a rare record of an open debate on economic policy. The liquor monopoly goes, the others stay.','霍光召集各地六十多位賢良文學，與朝廷官員辯論鹽、鐵、酒類專賣政策，留下罕見的經濟政策公開辯論紀錄。結果只廢除酒類專賣，其餘照舊。'],
{works:[W(['Discourses on Salt and Iron','《鹽鐵論》'],['Huan Kuan, 1st century BC','桓寬，西元前一世紀'],['Huan Kuan turned the minutes into a book and let the critics have the better lines.','桓寬依會議紀錄整理成書，明顯偏向批評政府的一方。'],null,null,ws('鹽鐵論'))]});
E('xuandi','late',{y:-74,y2:-71},'changan','han xiongnu wusun','xuandi huoguang','xd hg',['A prince from the prisons; the Wusun alliance','宣帝即位與漢烏聯軍'],['Huo Guang deposes one emperor after 27 days and enthrones the great-grandson of Emperor Wu, who had survived the witchcraft trials as a baby in jail. In 71 BC the Wusun, ruled by the husband of a Han princess, join Han in crushing the Xiongnu in the west.','霍光廢掉在位僅二十七天的皇帝，改立武帝曾孫。這位新帝在巫蠱之禍時還是襁褓中的囚犯，在民間長大。西元前 71 年，娶了漢朝公主的烏孫王與漢朝聯手，在西線重創匈奴。'],
{r:[R('wusun',['Wengguimi of the Wusun','烏孫昆彌翁歸靡'],'xiyu5 44.6,88.0 46.0,92.0')],works:[W(HS,BG,['Emperor Xuan, scolding his bookish son, tells the truth about Han government.','宣帝訓斥崇尚儒術的太子，道出漢朝統治的真相。'],'漢家自有制度，本以霸王道雜之。','The house of Han has its own system. From the start it has mixed the way of force with the way of kings.',ws('漢書/卷009'))]});
E('duhu','late',{y:-60,approx:1},'wulei','han oasis xiongnu','xuandi','pw xd',['The Protectorate of the Western Regions','設置西域都護'],['Split by a succession quarrel, the Xiongnu lose their hold on the oases, and one of their kings surrenders. Zheng Ji becomes the first Protector General, with his seat at Wulei. The Tarim cities pay court to Chang\'an.','匈奴因爭位而分裂，失去對綠洲諸國的控制，日逐王率眾歸降。鄭吉出任首任西域都護，駐守烏壘城，塔里木各國向長安朝貢。'],
{r:[R('han',['Zheng Ji','鄭吉'],'dunhuang loulan turfan wulei')],set:'han:tarims,tarimn,turfan',works:[W(HS,BG,['The Hanshu\'s verdict on Zheng Ji and Zhang Qian.','《漢書》對鄭吉與張騫功績的評語。'],'漢之號令班西域矣，始自張騫而成於鄭吉。','The commands of Han were spread through the Western Regions. It began with Zhang Qian and was completed by Zheng Ji.',ws('漢書/卷070'))]});
E('huhanye','late',{y:-51},'changan','xiongnu han','huhanye xuandi zhizhic','hy xd',['The chanyu comes to court','呼韓邪單于朝漢'],['Beaten by his brother Zhizhi, Huhanye moves south and visits Chang\'an in person. He is received as a guest above all nobles. For about sixty years the northern border is quiet. His people settle south of the desert under Han protection.','呼韓邪單于被兄長郅支擊敗後南下，親自到長安朝見，漢朝以高於諸侯王的禮節接待。此後約六十年北方邊境平靜無事。他的部眾隨後在漢朝保護下駐牧漠南。'],
{r:[R('xiongnu','huhanye','zhaoxin jilu 36.0,107.6 changan'),R('xiongnu','zhizhic','zhaoxin 46.8,91.0 zhizhi')],set:'xiongnu:monan'});
E('zhizhi','late',-36,'zhizhi','han xiongnu','chentang zhizhic','zz hy',['Chen Tang kills Zhizhi in Central Asia','陳湯滅郅支'],['Zhizhi has built a walled fort on the Talas River, far beyond any Han post. Chen Tang forges an imperial order, raises 40,000 men from garrisons and oasis states, storms the fort and sends back his head.','郅支在遙遠的怛羅斯河畔築城。陳湯假傳皇帝詔令，調集駐軍與西域各國共四萬人，攻破城池，把郅支首級送回長安。'],
{r:[R('han','chentang','wulei 41.2,80.2 42.6,77.4 zhizhi'),R('han',['Gan Yanshou, southern column','甘延壽南路軍'],'wulei shule ershi zhizhi')],works:[W(HS,BG,['Their report to the throne, with the most quoted threat in Chinese history.','兩人呈給朝廷的奏疏，留下流傳最廣的一句警告。'],'明犯彊漢者，雖遠必誅。','Those who openly offend mighty Han, however far away, shall be put to death.',ws('漢書/卷070'))]});
E('zhaojun','late',-33,'jilu','han xiongnu','zhaojun huhanye','wz hy',['Wang Zhaojun marries the chanyu','昭君出塞'],['Huhanye asks for a Han bride and receives a palace lady, Wang Qiang. She bears him a son, and after his death marries his successor in keeping with Xiongnu custom.','呼韓邪請求娶漢女為妻，元帝賜給他宮女王嬙。她為單于生下一子，單于死後又依匈奴習俗改嫁繼位者。'],
{r:[R('han','zhaojun','changan 37.6,110.0 jilu 42.6,109.0')],works:[W(HS,BG,['The Hanshu tells it in one sentence.','《漢書》只用一句話交代。'],'元帝以後宮良家子王牆字昭君賜單于。','Emperor Yuan gave the chanyu Wang Qiang, styled Zhaojun, a girl of good family from the rear palace.',ws('漢書/卷094下')),W(...P('Thoughts on Ancient Sites','詠懷古跡','Du Fu, 766','杜甫，766 年'),['By Tang times she had become the great figure of exile and regret.','到了唐代，她已成為離鄉哀怨的象徵。'],'千載琵琶作胡語，分明怨恨曲中論。','For a thousand years the lute has spoken a foreign tongue, and plainly it is her grief that the tune tells.',ws('詠懷古跡')),W(['Autumn in the Palace of Han','《漢宮秋》'],['Ma Zhiyuan, Yuan dynasty','馬致遠，元代'],['In the Yuan play she drowns herself in the border river rather than leave Han soil. The painter who made her ugly because she would not bribe him is also a later addition.','元雜劇讓她在邊境投江自盡，不願離開漢土。畫師因索賄不成而把她畫醜的情節，也是後人添加的。'],null,null,ws('漢宮秋'))]});
E('census','late',{y:2},'changan','han','','hd',['A count of 59.6 million people','全國戶口調查'],['The census of AD 2 lists 12,233,062 households and 59,594,978 people, by commandery. It is the oldest surviving nationwide census in China. At court the Wang family of the empress dowager now runs everything.','西元 2 年的戶口統計按郡國列出 12,233,062 戶、59,594,978 人，是中國現存最早的全國性人口數據。此時朝廷大權已落入太后娘家王氏手中。'],
{works:[W(HS,BG,['The Hanshu\'s geographical treatise gives the totals.','數字出自《漢書・地理志》。'],'漢極盛矣。','This was the height of Han.',ws('漢書/卷028下'))]});
E('xin','xin',{y:9,m:1,d:10},'changan','xin han','wangmang','wm hd x6',['Wang Mang takes the throne','王莽篡漢建新'],['Admired for his modesty, Wang Mang rises from regent to emperor of a new dynasty, Xin. He nationalises land, bans the sale of slaves, changes the coinage again and again and gives everything antique names. When the Yellow River shifts its course around AD 11, millions are ruined. He also lowers the titles of the Western Regions\' rulers, and one after another they break away.','以謙恭聞名的王莽從攝政一路登上帝位，建立新朝。他把土地收歸國有、禁止買賣奴婢、反覆更改幣制，還把一切名稱改成古名。約西元 11 年黃河改道，無數人家破人亡。他又貶低西域各國君主的封號，西域因此陸續背離。'],
{set:'xin:guanzhong,longxi,beidi,hanzhong,shu,ba,nanzhong,hedong,taiyuan,dai,yunzhong,ordos,henan,nanyang,liang,zhaoreg,yanreg,liaodong,qireg,jiaodong,chureg,huainan,wureg,yuzhang,jing,changsha,minyue,nanyue,jiaozhi,hexi,juyan,korean oasis:tarims,tarimn,turfan xiongnu:altai',works:[W(['Letting Go (Tang poem)','〈放言〉（唐詩）'],['Bai Juyi, 815','白居易，815 年'],['Had he died early, no one would have known what he was.','詩人說：如果他早死，誰能看出真假呢？'],'周公恐懼流言後，王莽謙恭未篡時。','The Duke of Zhou after the rumours had frightened him; Wang Mang still humble, before he seized the throne.',ws('放言'))]});
E('rebels','xin',{y:17,y2:22},'ju','red lulin xin','fanchong gengshi wangmang','rl ln',['Red Eyebrows and Greenwoods','赤眉與綠林起事'],['Famine drives peasants together. In the south they gather on Mount Lulin, in the east under Fan Chong, whose men paint their eyebrows red to know each other in battle. The Liu clan of Nanyang, including a careful farmer named Liu Xiu, joins the southern rebels.','饑荒迫使農民聚眾起事。南方聚集在綠林山，東方由樊崇率領，士兵把眉毛塗紅以便辨認。南陽的劉氏宗族也加入南方義軍，其中有一位謹慎務農的劉秀。'],
{r:[R('red','fanchong','ju 36.2,117.0'),R('lulin','gengshi','mountlulin 32.2,112.8 wan')],set:'red:chureg lulin:jing,nanyang'});
E('kunyang','xin',{y:23,m:7,d:7},'kunyang','lulin xin','guangwu','ky gw',['Battle of Kunyang','昆陽之戰'],['A Xin army said to number 420,000 surrounds 9,000 rebels at Kunyang. Liu Xiu slips out with thirteen riders, collects a few thousand men and charges the enemy headquarters with 3,000. A thunderstorm finishes the rout.','號稱四十二萬的新軍包圍昆陽城內九千名義軍。劉秀帶十三騎突圍，召集數千援兵，再以三千敢死隊直衝敵軍主帥營帳。一場雷雨使新軍徹底潰散。'],
{grp:'kunyang',zoom:[0.5,0.7],units:[{ll:[33.60,113.35],f:'lulin',n:['9,000 men in Kunyang','昆陽城內九千人']},{ll:[33.68,113.42],f:'xin',n:['Wang Yi and Wang Xun\'s camp','王邑、王尋大營'],x:1},{ll:[33.52,113.22],f:'lulin',n:['Liu Xiu with 3,000','劉秀率三千人']}],r:[R('lulin','guangwu','33.73,113.6 33.52,113.22 33.68,113.42')],works:[W(HHS,FY,['Fan Ye describes the storm that decided it.','范曄描寫決定勝負的暴風雨。'],'會大雷風，屋瓦皆飛，雨下如注，滍川盛溢，虎豹皆股戰。','Then came great thunder and wind; roof tiles flew, rain poured down, the Zhi River burst its banks, and even the tigers and leopards shook in their thighs.',ws('後漢書/卷1上'))],unc:['The army sizes come from the history of the winning side.','兵力數字出自勝利者一方的史書。']});
E('wangmangdeath','xin',{y:23,m:10,d:6},'changan','lulin xin','wangmang gengshi','wm ln',['Wang Mang is killed in his palace','王莽敗亡'],['Rebels break into Chang\'an, townspeople set the palace on fire, and Wang Mang dies on the Jian Terrace. The Gengshi Emperor moves in but cannot control his generals. Warlords hold most provinces.','義軍攻入長安，城中百姓縱火燒宮，王莽死於漸臺。更始帝遷都長安，卻管不住部將，各地多由軍閥割據。'],
{grp:'kunyang',r:[R('lulin','gengshi','wan 33.6,110.4 changan')],set:'lulin:guanzhong,henan,hedong,beidi wei2:longxi shu:shu,ba,hanzhong warlord:hexi,juyan,liang,qireg,jiaodong,huainan,yanreg,zhaoreg,taiyuan,dai,ordos,yunzhong,nanzhong,yuzhang,changsha,nanyue,jiaozhi,minyue,wureg,liaodong,korean'});
E('guangwu','xin',{y:25,m:8,d:5},'hao','han lulin red','guangwu gengshi fanchong','gw rl',['Liu Xiu restores the Han','光武中興'],['Sent to calm Hebei, Liu Xiu builds a base there and declares himself emperor at Hao. The Red Eyebrows storm Chang\'an and strangle the Gengshi Emperor. Luoyang opens its gates to Liu Xiu and becomes the capital of the Eastern Han.','劉秀奉命安撫河北，趁機建立根據地，在鄗縣稱帝。赤眉軍攻入長安，絞殺更始帝。洛陽向劉秀開城，成為東漢首都。'],
{r:[R('han','guangwu','luoyang ye hao luoyang'),R('red','fanchong','chureg 34.3,113.6 changan')],set:'han:zhaoreg,yanreg,henan,hedong,taiyuan red:guanzhong,beidi',works:[W(HHS,FY,['Surrendered rebels say why they trust him after he rides through their camp almost alone.','他幾乎單騎巡視降兵營地，降兵因此心服。'],'蕭王推赤心置人腹中，安得不投死乎！','The Prince of Xiao takes out his own red heart and puts it in other men\'s bellies. How could we not die for him!',ws('後漢書/卷1上'))]});
E('redend','xin',{y:27},'yiyang','han red','fengyi guangwu fanchong','rl gw x7',['The Red Eyebrows surrender','赤眉投降'],['After eating Guanzhong bare, the Red Eyebrows turn homeward. Feng Yi loses to them once and then dresses his own men with red eyebrows to break them at Mount Xiao. The rest run into the emperor\'s waiting army at Yiyang and lay down their arms. Around the same time his generals also defeat Liu Yong in the Liang area and the rivals in Nanyang and Jing.','赤眉軍吃光關中存糧後東歸。馮異先敗後勝，讓伏兵也把眉毛塗紅混入敵陣，在崤底擊潰他們。餘眾在宜陽撞上劉秀親率的大軍，只好投降。在此前後，漢軍也陸續平定梁地的劉永，以及南陽、荊州的割據勢力。'],
{r:[R('red','fanchong','changan 34.6,110.9 yiyang'),R('han','fengyi','luoyang 34.7,111.4')],set:'han:guanzhong,beidi,chureg,liang,nanyang,jing',works:[W(HHS,FY,['The emperor\'s letter to Feng Yi gives the language a proverb.','皇帝寫給馮異的信留下了一句成語。'],'失之東隅，收之桑榆。','What was lost at sunrise is recovered at sunset.',ws('後漢書/卷17'))]});
E('longshu','xin',{y:32,y2:36},'chengdu','han wei2 shu','guangwu mayuan weiao gongsunshu','gs gw x8 x7',['Longxi first, then Shu','平隴望蜀'],['By AD 30 only the west is left. Ma Yuan models the mountains of Longxi in rice for the emperor. Wei Ao\'s state falls in 34. Fleets fight up the Yangtze gorges, and on 25 December 36 Chengdu surrenders after Gongsun Shu is killed. The Han soldiers sack the city. Dou Rong in the Hexi Corridor had come over earlier. Lu Fang, who held the northern border with Xiongnu help, loses it in these years.','到西元 30 年只剩西方未平。馬援用米堆出隴西山勢為皇帝解說。34 年隗氏政權覆滅。漢軍水師逆長江三峽而上，36 年 12 月公孫述戰死，成都投降，漢軍卻縱兵燒殺。河西的竇融先前已歸漢，倚靠匈奴占據北邊的盧芳也在這幾年失勢。'],
{r:[R('han','guangwu','changan 35.5,106.7 tianshui'),R('han',['Cen Peng and Wu Han','岑彭、吳漢'],'30.7,111.3 30.9,109.5 29.56,106.55 chengdu')],set:'han:longxi,shu,ba,hanzhong,nanzhong,hexi,juyan,qireg,jiaodong,huainan,wureg,yuzhang,changsha,nanyue,jiaozhi,minyue,dai,ordos,yunzhong,liaodong,korean',works:[W(HHS,FY,['His order to his generals. "Gaining Long and longing for Shu" is now a phrase for greed.','他給將領的手令，「得隴望蜀」的成語由此而來。'],'人若不知足，既平隴，復望蜀。','Men are never content. Having pacified Long, we now look toward Shu.',ws('後漢書/卷17'))]});
E('trung','east',{y:40,y2:43},'meling','trung han','trungtrac mayuan','ts mv',['The Trưng sisters\' revolt','徵氏姐妹起事'],['In Jiaozhi, Trưng Trắc and her sister Trưng Nhị rise against a harsh governor and take 65 towns. Trưng Trắc rules as queen for about three years. Ma Yuan comes by land and sea and defeats them in 43. In Vietnam they are national heroines with their own holiday.','交趾的徵側、徵貳姐妹反抗太守苛政，攻下六十五城，徵側稱王約三年。43 年馬援水陸並進將其擊敗。在越南，她們是民族女英雄，至今仍有紀念日。'],
{r:[R('trung','trungtrac','meling 20.0,105.8'),R('han','mayuan','panyu 21.6,109.6 21.1,106.8 meling')],set:'trung:jiaozhi',works:[W(['Complete Annals of Đại Việt','《大越史記全書》'],['Ngô Sĩ Liên, 1479','吳士連，1479 年'],['The Vietnamese chronicle honours them as rulers in their own right and gives them a reign of their own.','越南正史把她們列為正統君主，單獨立紀。'],null,null,ws('大越史記全書')),W(HHS,FY,['Ma Yuan\'s idea of a proper end. He later died on campaign at 62.','馬援心目中的歸宿。他後來在六十二歲時病逝於軍中。'],'男兒要當死於邊野，以馬革裹屍還葬耳。','A man should die on the frontier and be brought home for burial wrapped in horsehide.',ws('後漢書/卷24'))]});
E('split','east',{y:48,y2:50},'jilu','xiongnu han','guangwu','hw gw x5',['The Xiongnu split for good','匈奴分裂為南北'],['Drought and a disputed succession divide the Xiongnu. The southern branch submits and is settled inside the frontier as a shield. Two and a half centuries later its descendants will bring down the Jin dynasty. The Xianbei begin to move into the grassland they leave.','旱災加上爭位，使匈奴分裂為南北兩部。南匈奴歸附漢朝，被安置在邊郡內作為屏障。兩百多年後，他們的後代將推翻晉朝。騰出的草原則有鮮卑人逐漸進入。'],
{set:'han:jiaozhi xianbei:monan',r:[R('xiongnu',['Southern Xiongnu','南匈奴'],'44.0,110.0 jilu 39.6,111.0')]});
E('goldseal','east',{y:57},'nakoku','han','guangwu','kn',['A gold seal for a king in Japan','倭奴國金印'],['Envoys from Na, a small state in Kyushu, reach Luoyang in the last year of Guangwu\'s reign and are given a seal. A gold seal reading "King of Na of Wa, [vassal of] Han" was found near Fukuoka in 1784.','光武帝在位最後一年，九州小國奴國的使者抵達洛陽，獲賜印綬。1784 年福岡附近出土一枚刻有「漢委奴國王」的金印。'],
{r:[R('other',['Envoys of Na','奴國使者'],'nakoku 35.2,128.8 37.4,126.2 wanggeom liaodong luoyang',1)],works:[W(HHS,FY,['The record that matches the seal.','與金印相符的文獻記載。'],'建武中元二年，倭奴國奉貢朝賀，使人自稱大夫，倭國之極南界也。光武賜以印綬。','In the second year of Jianwu Zhongyuan the Wa state of Na brought tribute. The envoy called himself a grandee; it was the southernmost limit of Wa. Guangwu gave him a seal and ribbon.',ws('後漢書/卷85'))]});
E('banchao1','east',{y:73},'yiwu','han xiongnu oasis','banchao','yw bc',['Dou Gu\'s campaign; Ban Chao at Shanshan','竇固北伐與班超出使'],['Han goes back on the offensive and takes Yiwu. Ban Chao, a clerk turned officer, is sent to Shanshan with 36 men. Finding a Xiongnu mission there, he burns their camp by night. The king of Shanshan changes sides. Khotan and Kashgar follow, and in 74 the army takes Turfan.','漢朝重啟攻勢，奪取伊吾。投筆從戎的班超帶三十六人出使鄯善，發現匈奴使團也在當地，便連夜火攻其營地，鄯善王從此歸漢。于闐、疏勒接著歸附，漢軍 74 年再取車師。'],
{r:[R('han',['Dou Gu','竇固'],'dunhuang yiwu 43.6,92.6'),R('han','banchao','dunhuang loulan 37.1,79.9 shule')],set:'han:tarims,turfan',works:[W(HHS,FY,['What he said to his thirty-six men before the attack.','行動前他對三十六名部下說的話。'],'不入虎穴，不得虎子。','If you do not enter the tiger\'s den, you will not get its cubs.',ws('後漢書/卷47'))]});
E('yanran','east',{y:89},'yanran','han xiongnu xianbei','douxian bangu','al in x5',['The Northern Xiongnu are broken','燕然勒石'],['To escape punishment for murder, the empress dowager\'s brother Dou Xian asks to fight the Xiongnu. With the Southern Xiongnu as allies he routs the northern chanyu. Ban Gu composes an inscription on Mount Yanran, and it was found and read in Mongolia in 2017. The Xianbei move into the empty steppe. The last northern Xiongnu move west, leaving the Altai without a master.','竇太后之兄竇憲為了將功贖罪，自請出征匈奴。他聯合南匈奴大破北單于，班固撰文刻石於燕然山，這處刻石 2017 年在蒙古確認。鮮卑人隨後進入空出來的草原。北匈奴殘部西遷，阿爾泰一帶從此無主。'],
{r:[R('han','douxian','shuofang 42.6,105.6 yanran'),R('xiongnu',['Northern chanyu','北單于'],'yanran 47.4,94.0 44.0,84.0')],set:'xianbei:mobei other:altai',works:[W(['Inscription on Mount Yanran','〈封燕然山銘〉'],['Ban Gu, 89','班固，89 年'],['The history preserves the text, and the rock confirms it almost word for word.','史書保存了全文，與石刻幾乎字字相符。'],'茲所謂一勞而久逸，暫費而永寧者也。','This is what is called one labour for a long rest, a brief expense for a lasting peace.',ws('封燕然山銘'))]});
E('banchao2','east',{y:91,y2:97},'qiuci','han oasis','banchao ganying','bc gy',['Ban Chao\'s protectorate; Gan Ying toward Rome','班超定西域，甘英使大秦'],['Playing one oasis against another, Ban Chao wins over the whole Tarim basin and is made Protector General. In 97 he sends Gan Ying to find Daqin, the Roman Empire. Gan Ying reaches the sea, probably the Persian Gulf, where Parthian sailors talk him out of going on.','班超以夷制夷，逐步降服整個塔里木盆地，升任西域都護。97 年他派甘英出使大秦（羅馬帝國）。甘英抵達大海，可能是波斯灣，被安息船員勸退。'],
{r:[R('han','banchao','shule qiuci 42.0,86.4'),R('han','ganying','qiuci shule 38.2,75.2 37.4,67.2',1)],set:'han:tarimn',works:[W(HHS,FY,['The sailors tell him the voyage can take two years and that the sea makes men long for home.','船員告訴他：航程可能要兩年，而且大海會使人思鄉至死。'],'海中善使人思土戀慕，數有死亡者。','At sea a man is apt to be seized with longing for his own land, and a number have died of it.',ws('後漢書/卷88'))],unc:['The sea he reached is debated; the Persian Gulf is the usual view. He went on far beyond the edge of this map.','甘英所到之海有爭議，多數認為是波斯灣，遠在本圖範圍之外。']});
E('paper','east',{y:105},'luoyang','han','cailun','cl hd',['Cai Lun presents his paper','蔡倫獻紙'],['The court eunuch Cai Lun reports a way to make good cheap paper from bark, hemp, rags and fishing nets. Older scraps of paper found in the northwest show that he improved an existing craft.','宦官蔡倫向皇帝獻上用樹皮、麻頭、破布與漁網造紙的方法，價廉物美。西北出土更早的紙片，可見他是改良既有技術。'],
{works:[W(HHS,FY,['The Hou Hanshu on his recipe.','《後漢書》記載他的配方。'],'倫乃造意，用樹膚、麻頭及敝布、魚網以為紙。','Lun then had the idea of using tree bark, hemp ends, worn cloth and fishing nets to make paper.',ws('後漢書/卷78'))]});
E('qiang','decline',{y:107,y2:118},'xiqiang','qiang han','','qg pw x9',['The Qiang wars drain the empire','羌亂與放棄西域'],['Forced labour for the western garrisons sets off a great Qiang revolt. Raiders reach the old capital region. The court gives up the Western Regions and for a time nearly gives up the northwest. The fighting costs 24 billion coins and comes back again in the 140s and 160s. This first revolt is put down in 118, and the court recovers Longxi and the north.','朝廷強徵羌人前往西域服役，引爆大規模叛亂，戰火延燒到舊都一帶。朝廷放棄西域，一度連涼州都想捨棄。軍費高達二百四十億錢，140 與 160 年代又再度爆發。這一波叛亂到 118 年才平定，朝廷收回隴西與北地各郡。'],
{r:[R('qiang',['Dianlian of the Xianlian Qiang','先零羌滇零'],'xiqiang 35.6,104.6 36.0,107.6 34.6,108.4')],set:'oasis:tarims,tarimn,turfan qiang:longxi,beidi'});
E('seismo','decline',{y:132},'luoyang','han','zhangheng','zh hd',['Zhang Heng\'s earthquake detector','張衡造地動儀'],['Zhang Heng, court astronomer and poet, builds a bronze vessel with eight dragons that drop balls into the mouths of toads when the earth shakes. It is the first known instrument of its kind.','太史令張衡製作候風地動儀：青銅器身上有八條龍，地震時龍口銅丸會落入下方蟾蜍口中，是已知最早的測震儀器。'],
{set:'han:longxi,beidi',works:[W(HHS,FY,['One dragon dropped its ball and nobody felt anything. Days later a courier came in from Longxi.','有一次龍口吐丸，眾人毫無感覺，幾天後驛站快馬才傳來隴西地震的消息。'],'自此以後，乃令史官記地動所從方起。','From then on the historians were ordered to record the direction from which earthquakes came.',ws('後漢書/卷59'))],unc:['The instrument is lost. Modern models are reconstructions, and how it worked is disputed.','原件早已失傳，現代模型都是復原推測，運作原理仍有爭論。']});
E('liangji','decline',{y:146,y2:159},'luoyang','han','liangji','lj hd',['Consort families and eunuchs','外戚與宦官之爭'],['Liang Ji, brother of an empress dowager, runs the empire for almost twenty years. In 146 he poisons a child emperor who saw through him. In 159 Emperor Huan and five eunuchs surround his house, and now the eunuchs hold power.','太后之兄梁冀掌權近二十年，146 年毒死識破他的年幼皇帝。159 年桓帝聯合五名宦官包圍梁宅將他剷除，大權從此落入宦官手中。'],
{works:[W(HHS,FY,['The child emperor\'s fatal remark at an audience.','八歲的質帝在朝會上說了這句話，因而送命。'],'此跋扈將軍也。','There is a bully of a general.',ws('後漢書/卷34'))]});
E('tanshihuai','decline',{y:156,y2:181},'danhan','xianbei han','tanshihuai','ta hw',['Tanshihuai unites the Xianbei','檀石槐統一鮮卑'],['A chief of obscure birth unites the Xianbei tribes and holds all the former lands of the Xiongnu. He refuses a Han title. In 177 three Han columns march against him and lose most of their men. His league breaks up soon after his death.','出身不明的檀石槐統一鮮卑各部，占有匈奴故地，拒絕漢朝封號。177 年漢軍三路出擊，損失大半。他死後聯盟很快瓦解。'],
{r:[R('xianbei','tanshihuai','danhan 41.4,119.4'),R('xianbei','tanshihuai','danhan 46.4,100.0'),R('xianbei','tanshihuai','danhan pingcheng')],set:'xianbei:altai',works:[W(HHS,FY,['How far his power reached.','他的勢力範圍。'],'東西萬四千餘里，南北七千餘里，網羅山川水澤鹽池。','Over fourteen thousand li from east to west and seven thousand from north to south, taking in mountains, rivers, marshes and salt lakes.',ws('後漢書/卷90'))]});
E('daqin','decline',{y:166},'rinan','han','','dq hd',['Envoys "from Andun, king of Daqin"','大秦王安敦遣使'],['Men claiming to come from the Roman emperor, probably Marcus Aurelius Antoninus, land in Rinan and bring ivory, rhinoceros horn and turtle shell. The Han officials find the gifts ordinary and suspect they are merchants.','自稱奉羅馬皇帝（可能是馬可・奧理略・安敦寧）之命的使者在日南登陸，獻上象牙、犀角、玳瑁。漢朝官員覺得禮物平凡無奇，懷疑他們只是商人。'],
{r:[R('other',['Envoys or merchants from Daqin','大秦使者（或商人）'],'15.6,109.4 rinan panyu luoyang',1)],works:[W(HHS,FY,['The passage in the Hou Hanshu.','《後漢書》的原文。'],'大秦王安敦遣使自日南徼外獻象牙、犀角、玳瑁，始乃一通焉。','Andun, king of Daqin, sent envoys from beyond the frontier of Rinan with ivory, rhinoceros horn and tortoiseshell. Only then was there a first contact.',ws('後漢書/卷88'))]});
E('danggu','decline',{y:166,y2:169},'luoyang','han','','pp hd',['The partisans are silenced','黨錮之禍'],['Officials and students of the academy attack the eunuchs\' misrule. In 166 some two hundred are arrested and barred from office. In 169 a planned coup fails and over a hundred are killed. The empire has turned on its own educated class.','士大夫與太學生抨擊宦官亂政。166 年約兩百人被捕並終身禁止做官，169 年政變計畫失敗，一百多人遇害。帝國開始迫害自己的知識階層。'],
{works:[W(HHS,FY,['Fan Pang, about to give himself up, takes leave of his mother. She tells him that he will be named with the best, so what is there to regret.','范滂自首前與母親訣別，母親勉勵他能與名士齊名，死而無憾。'],'汝今得與李、杜齊名，死亦何恨！','Now that your name stands beside those of Li and Du, why regret even death!',ws('後漢書/卷67'))]});
E('yellow','decline',{y:184},'julu','yellow han','zhangjue','yt hd',['The Yellow Turbans rise','黃巾起事'],['Epidemics, bad harvests and corrupt government fill the ranks of Zhang Jue\'s healing sect. Betrayed early in 184, it rises across eight provinces in a single month. The revolt is put down within the year, but the generals who did it keep their armies. The Three Kingdoms story starts here.','瘟疫、歉收與腐敗政治，使張角的太平道信眾大增。184 年初因叛徒告密，信徒提前在八州同時起事。主力年內就被鎮壓，但平亂的將領從此手握重兵。三國的故事由此開始。'],
{r:[R('yellow','zhangjue','julu ye'),R('yellow',['Yellow Turbans of Yingchuan','潁川黃巾'],'34.0,113.8 luoyang')],set:'yellow:zhaoreg',works:[W(HHS,FY,['The slogan of the sect.','太平道的口號。'],'蒼天已死，黃天當立，歲在甲子，天下大吉。','The Blue Heaven is dead, the Yellow Heaven shall stand. The year is jiazi; good fortune for all under heaven.',ws('後漢書/卷71'))]});
A.intro=[['Three great histories cover this period: the Shiji for the first century, the Hanshu for the Western Han and the Hou Hanshu for the Eastern Han. Inscriptions, tombs and wooden slips from border forts let us check parts of them.','這段時期有三部大史書：《史記》寫到漢武帝，《漢書》寫西漢，《後漢書》寫東漢。石刻、墓葬與邊塞出土的木簡，讓我們能核對其中一部分。'],['The Shiji is also great literature. When Sima Qian reports what Xiang Yu sang in his tent, nobody who heard it was alive to tell him. Such passages are shown under "What the classics say".','《史記》也是偉大的文學作品。項羽在帳中所唱的歌，當時在場者幾乎無人生還，司馬遷如何得知？這類段落都放在「名著怎麼說」。']];
A.caveats=[['Region borders are rough and each region has one owner at a time. Han control over the Western Regions, the southwest and Korea was often a matter of garrisons and gifts.','區域範圍只是大概，每區同時只標一個控制者。漢朝對西域、西南與朝鮮的控制，往往只是駐軍與賞賜關係。'],['Troop numbers come from the old histories and are often far too large.','兵力數字出自古代史書，往往過度誇大。'],['Sites on the steppe, such as Longcheng and Langjuxu, are approximate.','龍城、狼居胥山等草原地點只是大略位置。'],['The square banners with one character are a reading aid, not records of real flags.','寫著單字的方旗是方便辨認的圖示，不是當時旗幟的考證。'],['Quotations are in the original classical Chinese and were checked word for word against a digital text. The English versions are this atlas\'s own translations.','引文為古文原文，已與電子版全文逐字核對；英文為本圖自行翻譯。']];
A.power={title:['Han and the Xiongnu','漢與匈奴的消長'],body:[['For seventy years after Baideng the Han bought peace. Emperor Wu could end that because the quiet decades had filled the granaries and the horse pastures.','白登之後七十年，漢朝以財物換和平。武帝能改變局面，是因為休養生息累積了糧食與馬匹。'],['Victory cost nearly as much as defeat. What finally broke the Xiongnu was division: each time two brothers fought over the title, one of them came south.','勝利的代價幾乎與失敗一樣大。真正擊垮匈奴的是內部分裂：每當兄弟爭奪單于之位，就有一方南下投靠漢朝。']]};
