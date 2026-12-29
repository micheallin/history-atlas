"""python3 gen.py : north|nile|west|central|south 1.ok -> pub/annals-africa-<g>.js
row: y|m|d|Wiki title[;;title]|en title|zh title|en|zh|place ; none|from|to|en why|zh why"""
import json,os,urllib.parse
P={}
for l in '''ct|-33.92,18.42|Cape Town|開普敦
lu|-8.84,13.23|Luanda|羅安達
mu|-20.16,57.5|Mauritius|模里西斯
mz|-15.03,40.73|Mozambique Island|莫三比克島
zw|-18.5,30.5|Zimbabwe plateau|辛巴威高原
dn|-29.86,31.02|Durban|德爾班
ta|-18.91,47.54|Antananarivo|塔那那利佛
ls|-29.31,27.48|Lesotho|賴索托
pt|-25.75,28.19|Pretoria|普利托利亞
jb|-26.2,28.05|Johannesburg|約翰尼斯堡
ki|-28.74,24.76|Kimberley|慶伯利
bf|-29.12,26.21|Bloemfontein|布隆泉
ga|-24.65,25.91|Botswana|波札那
bl|-15.79,35.0|Malawi|馬拉威
wh|-22.56,17.08|Windhoek|溫荷克
bw|-20.15,28.58|Bulawayo|布拉瓦約
ha|-17.83,31.05|Harare|哈拉雷
nd|-12.97,28.63|Copperbelt|銅帶
mb|-26.32,31.14|Mbabane|墨巴本
mp|-25.97,32.58|Maputo|馬布多
cu|-15.16,19.17|Cuito Cuanavale|奎托夸納瓦萊
lk|-15.39,28.32|Lusaka|路沙卡
be|-19.84,34.84|Beira|貝拉
ll|-13.96,33.79|Lilongwe|里朗威
kg|-6.27,14.24|São Salvador (Mbanza Kongo)|聖薩爾瓦多（姆班扎剛果）
mo|-4.05,39.67|Mombasa|蒙巴薩
dr|-8.96,39.5|Kilwa|基爾瓦
kilwa|-8.96,39.5|Kilwa|基爾瓦
za|-6.16,39.19|Zanzibar|尚吉巴
ma|3.75,8.78|Bioko|比奧科島
lb|-11.66,27.48|Katanga|加丹加
se|-4.62,55.45|Seychelles|塞席爾
nd2|12.11,15.04|N'Djamena|恩加美納
li|0.39,9.45|Libreville|自由市
cm|-11.7,43.25|Comoros|葛摩
ks|-3.07,37.35|Kilimanjaro|吉力馬札羅山
da|-6.8,39.28|Dar es Salaam|三蘭港
mw|-2.52,32.9|Mwanza|姆萬扎
kl|0.31,32.58|Kampala|坎帕拉
kn|-1.95,30.06|Kigali|吉佳利
do|4.05,9.7|Douala|杜阿拉
br|-4.27,15.28|Brazzaville|布拉薩
ks2|-4.32,15.31|Kinshasa|金夏沙
kis|0.52,25.2|Kisangani|基桑加尼
tb|-5.02,32.8|Tabora|塔波拉
na|-1.29,36.82|Nairobi|奈洛比
lm|-0.7,10.24|Lambaréné|蘭巴雷內
lm2|-2.27,40.9|Lamu|拉姆
tg|-5.07,39.1|Tanga|坦加
bg|4.36,18.56|Bangui|班基
go|-1.68,29.22|Goma|戈馬
kk|0.28,34.75|Kakamega|卡卡梅加
ar|-3.37,36.68|Arusha|阿魯夏
st|0.34,6.73|São Tomé|聖多美
bj|-3.38,29.36|Bujumbura|布松布拉
kg2|-5.85,13.05|Lower Congo|剛果河下游
nk|18.08,-15.98|Mauritanian coast|茅利塔尼亞海岸
dk|14.69,-17.45|Dakar|達喀爾
pr|14.93,-23.51|Praia|培亞
em|5.08,-1.35|Elmina|埃爾米納
lg|6.45,3.39|Lagos|拉哥斯
bn|6.34,5.62|Benin City|貝南城
gao|16.27,-0.04|Gao|加奧
cc|5.11,-1.25|Cape Coast|海岸角
bj2|13.45,-16.58|Banjul|班竹
sl|16.02,-16.49|Saint-Louis|聖路易
ku|6.69,-1.62|Kumasi|庫馬西
se2|13.43,-6.26|Ségou|塞古
ab|7.18,1.99|Abomey|阿波美
fj|11.32,-12.29|Futa Jallon|富塔賈隆
oy|8.98,4.3|Old Oyo|舊奧約
ft|16.0,-13.7|Futa Toro|富塔托羅
fr|8.48,-13.23|Freetown|自由城
sk|13.06,5.24|Sokoto|索科托
bu|10.23,4.48|Bussa|布薩
bo|12.92,13.57|Kukawa|庫卡瓦
ms|14.3,-4.2|Massina|馬西納
mv|6.3,-10.8|Monrovia|蒙羅維亞
tm|16.77,-3.0|Timbuktu|廷巴克圖
ib|7.38,3.95|Ibadan|伊巴丹
ac|5.56,-0.2|Accra|阿克拉
lk2|7.8,6.74|Lokoja|洛科賈
bn2|4.45,7.17|Bonny|邦尼
cb|4.98,8.34|Calabar|卡拉巴爾
bd|6.42,2.88|Badagry|巴達格里
bs|9.3,-9.1|Bissandougou|比桑杜古
bm|12.64,-8.0|Bamako|巴馬科
kb|12.55,-14.0|Kansala|坎薩拉
lo|6.13,1.22|Lomé|洛梅
ck|9.54,-13.68|Conakry|柯那克里
aj|5.34,-4.03|Abidjan|阿必尚
zi|13.81,8.99|Zinder|津德爾
bbo|11.18,-4.3|Bobo-Dioulasso|博博迪烏拉索
ag|16.97,7.99|Agadez|阿加德茲
og|12.37,-1.53|Ouagadougou|瓦加杜古
kn2|12.0,8.52|Kano|卡諾
th|14.79,-16.93|Thiès|捷斯
bi|11.86,-15.6|Bissau|比索
ny|13.51,2.11|Niamey|尼阿美
ab2|9.07,7.4|Abuja|阿布加
bk|7.69,-5.03|Bouaké|布瓦凱
en2|6.45,7.5|Enugu|埃努古
ak|14.13,38.72|Aksum|阿克蘇姆
la|12.03,39.04|Lalibela|拉利貝拉
sw|9.6,39.73|Shewa|紹阿
mg|2.04,45.34|Mogadishu|摩加迪休
zl|11.35,43.47|Zeila|澤拉
as|15.61,39.45|Massawa|馬薩瓦
gd|12.6,37.47|Gondar|貢德爾
ha2|9.31,42.12|Harar|哈勒爾
sn|13.55,33.63|Sennar|森納爾
df|13.63,25.35|El Fasher|法希爾
ad|14.16,38.9|Adwa|阿杜瓦
dg|18.22,30.75|Dongola|棟古拉
sh|16.69,33.43|Shendi|申迪
kh|15.5,32.56|Khartoum|喀土穆
bb|10.44,45.01|Berbera|柏培拉
gb|12.96,36.16|Gallabat|加拉巴特
gk|4.9,31.67|Gondokoro|岡多科羅
dj|11.59,43.15|Djibouti|吉布地
mq|11.2,39.28|Magdala|馬格達拉
az|13.01,42.74|Assab|阿薩布
bg2|9.89,32.12|Fashoda|法紹達
ga2|9.3,37.1|Oromo lands|奧羅莫地區
aa|9.03,38.74|Addis Ababa|阿迪斯阿貝巴
mk|13.5,39.47|Mekelle|默克萊
og2|6.7,44.27|Ogaden|歐加登
ey|11.8,51.25|Tip of the Horn|非洲之角尖端
ps|19.62,37.22|Port Sudan|蘇丹港
nb|11.0,29.7|Nuba Mountains|努巴山區
jb2|4.85,31.6|Juba|朱巴
to|4.41,32.57|Torit|托里特
ab3|13.33,32.62|Aba Island|阿巴島
wo|11.13,39.63|Dessie|德塞
jj|9.35,42.8|Jijiga|吉吉加
hg|9.56,44.06|Hargeisa|哈爾格薩
nk2|16.67,38.33|Nakfa|納克法
tn|36.8,10.18|Tunis|突尼斯
al|31.2,29.92|Alexandria|亞歷山卓
kr|35.68,10.1|Kairouan|凱魯萬
ca|30.04,31.24|Cairo|開羅
sj|31.28,-4.28|Sijilmasa|西吉爾馬薩
th2|35.37,1.32|Tahert|塔赫爾特
fz|34.06,-4.98|Fez|菲斯
cn|36.37,6.61|Constantine|君士坦丁
md|35.5,11.06|Mahdia|馬赫迪耶
bj3|36.75,5.06|Béjaïa|貝賈亞
mr|31.63,-7.99|Marrakesh|馬拉喀什
dm|31.42,31.81|Damietta|達米埃塔
tl|34.88,-1.32|Tlemcen|特萊姆森
tg2|35.78,-5.81|Tangier|丹吉爾
me|35.29,-2.94|Melilla|梅利利亞
or|35.7,-0.63|Oran|奧蘭
tr|32.89,13.19|Tripoli|的黎波里
ag2|36.75,3.06|Algiers|阿爾及爾
dj2|33.81,10.88|Djerba|傑爾巴島
la2|35.19,-6.15|Larache|拉臘什
rb|34.02,-6.84|Rabat|拉巴特
jj2|36.82,5.77|Jijel|吉傑勒
mk2|33.9,-5.55|Meknes|梅克內斯
es|31.51,-9.77|Essaouira|索維拉
cs|33.59,-7.62|Casablanca|卡薩布蘭加
lx|25.72,32.61|Luxor|路克索
su|30.59,32.27|Suez Canal|蘇伊士運河
as2|24.09,32.9|Aswan|亞斯文
te|35.57,-5.37|Tetuan|得土安
ox|28.54,30.65|Oxyrhynchus|俄克喜林庫斯
ts|22.79,5.53|Tamanrasset|塔曼拉塞特
bi2|34.85,5.73|Biskra|比斯克拉
lg2|33.8,2.88|Laghouat|艾格瓦特
ou|34.68,-1.91|Oujda|烏季達
ho|35.25,-3.93|Alhucemas|阿胡塞馬斯
bz|32.12,20.07|Benghazi|班加西
bz2|37.27,9.87|Bizerte|比塞大
tb2|32.08,23.96|Tobruk|托布魯克
ad2|30.42,-9.6|Agadir|亞加迪爾
ti|26.73,-11.67|Western Sahara|西撒哈拉
si|29.0,34.0|Sinai|西奈半島
to2|36.71,4.05|Tizi Ouzou|提濟烏祖
sb|35.04,9.48|Sidi Bouzid|西迪布濟德
na2|35.17,-2.93|Nador|納多爾
je|31.78,35.22|Jerusalem|耶路撒冷'''.split('\n'):
    k,ll,e,z=l.split('|');P[k]=([float(v) for v in ll.split(',')],[e,z])
G={'north':'North Africa','nile':'Horn and Sudan','west':'West Africa','central':'Central and East Africa','south':'Southern Africa'}
U=lambda t:'https://en.wikipedia.org/wiki/'+urllib.parse.quote(t.strip().replace(' ','_'),safe="/(),_'–-:!")
os.makedirs('pub',exist_ok=True)
for g in G:
    I=[];N=[];miss=set()
    for l in open(g+'1.ok'):
        p=l.rstrip('\n').split('|')
        if p[0]=='none':
            r={'y':int(p[1])}
            if p[2]: r['y2']=int(p[2])
            r['why']=[p[3],p[4]];N.append(r);continue
        y,m,d,t,te,tz,e,z,c=p
        dt={'y':int(y)}
        if m: dt['m']=int(m)
        if m and d: dt['d']=int(d)
        s=[U(x) for x in t.split(';;')]
        it={'date':dt,'t':[te,tz],'d':[e.replace('’',"'"),z],'src':s if len(s)>1 else s[0]};it['t'][0]=te.replace('’',"'")
        if c in P: it['ll'],it['n']=P[c]
        elif c: miss.add(c)
        I.append(it)
    I.sort(key=lambda i:(i['date']['y'],i['date'].get('m',13),i['date'].get('d',32)));N.sort(key=lambda n:n['y'])
    j=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
    open(f'pub/annals-africa-{g}.js','w').write(f"/* Year by year: {G[g]}. Dates and wording checked against the linked Wikipedia articles, 2026-12-28. Format: see data/annals.js */\nwindow.ANNALS=window.ANNALS||{{}};\nANNALS['africa-{g}']={{sources:{{}},\nitems:[\n"+',\n'.join(map(j,I))+"\n],\nnone:[\n"+',\n'.join(map(j,N))+"\n]};\n")
    print(g,len(I),len(N),I[0]['date']['y'],'missing',miss)
