"""python3 gen.py : aus|nz|islands.ok -> pub/annals-oceania-<g>.js
row: y|m|d|Wiki title[;;title]|en title|zh title|en|zh|place ; none|from|to|en why|zh why"""
import json,os,urllib.parse
T={'aus':'''ad|-34.93,138.6|Adelaide|阿得雷德
al|-35.02,117.88|Albany|奧爾巴尼
as|-23.7,133.88|Alice Springs|愛麗斯泉
bb|-14.2,144.3|Bathurst Bay|巴瑟斯特灣
bd|-36.76,144.28|Victorian goldfields|維多利亞金礦區
bk|-24.42,145.46|Blackall|布萊克爾
br|-27.47,153.03|Brisbane|布里斯本
bt|-33.42,149.58|Bathurst|巴瑟斯特
bu|-36.8,146.85|Buckland Valley|巴克蘭谷
ca|-35.28,149.13|Canberra|坎培拉
cp|-37.0,144.5|Campaspe Plains|坎帕斯皮平原
cy|-14.0,141.6|Cape York Peninsula|約克角半島
dd|-27.2,150.8|Darling Downs|達令草原
dw|-12.46,130.84|Darwin|達爾文
eu|-36.75,145.57|Euroa|尤羅亞
ex|-22.0,114.3|Exmouth Gulf|埃克斯茅斯灣
gb|-18.3,147.7|Great Barrier Reef|大堡礁
gi|-38.4,146.9|Gippsland|吉普斯蘭
gn|-28.77,114.61|Geraldton|傑拉頓
gu|-35.07,148.11|Gundagai|岡達蓋
gy|-26.19,152.67|Gympie|金皮
ho|-42.88,147.33|Hobart|荷巴特
hw|-33.6,150.8|Hawkesbury River|霍克斯伯里河
in|-17.52,146.03|Innisfail|因尼斯費爾
ip|-27.61,152.76|Ipswich|伊普斯威奇
jv|-35.05,150.75|Jervis Bay|傑維斯灣
kd|-20.9,140.0|North-west Queensland|昆士蘭西北部
kg|-39.9,144.0|King Island|金恩島
lt|-41.44,147.14|Launceston|朗塞斯頓
mb|-20.4,115.55|Monte Bello Islands|蒙特貝羅群島
me|-37.81,144.96|Melbourne|墨爾本
mk|-21.14,149.19|Mackay|麥凱
mu|-32.0,150.93|Murulla|穆魯拉
nb|-27.3,154.0|North Stradbroke Island|北斯特拉布魯克島
nc|-32.93,151.78|Newcastle|紐卡索
nf|-29.04,167.95|Norfolk Island|諾福克島
nu|-32.1,133.6|Nuyts Archipelago|奴易茲群島
oo|-30.9,130.0|Nullarbor Plain|納拉伯平原
pa|-33.81,151.0|Parramatta|帕拉馬塔
pe|-31.95,115.86|Perth|伯斯
ph|-21.2,119.5|Pilbara|皮爾巴拉
pj|-32.63,115.87|Pinjarra|平賈拉
pk|-33.0,148.26|Parkes|帕克斯
pm|-9.44,147.18|Port Moresby|摩士比港
pn|-37.38,140.83|Penola|佩諾拉
sh|-25.8,113.6|Shark Bay|鯊魚灣
sw|-38.65,143.07|Shipwreck Coast|沉船海岸
sy|-33.87,151.21|Sydney|雪梨
tf|-29.05,152.02|Tenterfield|騰特菲爾德
ul|-25.34,131.03|Uluru|烏魯魯
wl|-34.42,150.89|Illawarra|伊拉瓦拉
wt|-22.39,143.04|Winton|溫頓
yi|-12.25,136.88|Yirrkala|伊爾卡拉''',
'nz':'''ac|-36.85,174.76|Auckland|奧克蘭
ak|-43.8,172.97|Akaroa|阿卡羅阿
an|-49.68,178.77|Antipodes Islands|安提波德斯群島
bi|-35.23,174.1|Bay of Islands|島嶼灣
bn|-42.4,171.32|Brunner|布倫納
bp|-37.85,177.0|Bay of Plenty|豐盛灣
ch|-43.53,172.64|Christchurch|基督城
ci|-43.95,-176.55|Chatham Islands|查塔姆群島
cs|-41.25,174.4|Cook Strait|庫克海峽
ds|-45.75,166.6|Dusky Sound|達斯基灣
du|-45.87,170.5|Dunedin|但尼丁
er|-77.53,167.17|Mount Erebus|埃里伯斯山
fp|-40.92,173.83|French Pass|法蘭西水道
fv|-46.7,168.2|Foveaux Strait|福沃海峽
gi|-38.66,178.02|Gisborne|吉斯伯恩
gr|-42.35,171.35|Greymouth|格雷茅斯
hb|-39.5,176.9|Hawke's Bay|霍克灣
hk|-37.1,175.5|Hauraki|豪拉基
ho|-35.5,173.4|Hokianga|荷基安加
hy|-45.3,170.25|Hyde|海德
iv|-46.41,168.35|Invercargill|因弗卡吉爾
kc|-38.3,175.2|King Country|毛利王國
ke|-35.22,173.96|Kerikeri|凱里凱里
kk|-42.4,173.68|Kaikōura|凱庫拉
km|-37.7,175.9|Kaimai Range|凱邁山脈
kt|-46.28,169.85|Kaitangata|凱坦加塔
kw|-36.16,174.45|Kaiwaka|凱瓦卡
md|-35.85,173.65|Maunganui Bluff|芒阿努伊崖
mu|-41.8,172.33|Murchison|默奇森
ne|-41.27,173.28|Nelson|尼爾遜
nw|-37.67,175.15|Ngāruawāhia|納魯阿瓦希亞
oh|-39.41,175.41|Central North Island|北島中部
ph|-39.29,173.84|Parihaka|帕里哈卡
pi|-46.05,166.7|Preservation Inlet|保存灣
qs|-41.1,174.2|Queen Charlotte Sound|夏洛特王后灣
rf|-42.12,171.86|Reefton|里夫頓
rk|-35.45,174.15|Ruapekapeka|魯阿佩卡佩卡
sb|-77.85,166.77|Scott Base|史考特基地
tg|-39.2,175.6|Tongariro|東加里羅
tk|-38.28,175.89|Kinleith|金利思
tm|-44.4,171.25|Timaru|提馬魯
tn|-39.06,174.08|Taranaki|塔拉納基
tp|-38.63,176.1|Wairakei|懷拉基
tu|-38.3,177.0|Te Urewera|特烏雷維拉
we|-41.29,174.78|Wellington|威靈頓
wg|-39.93,175.05|Whanganui|旺加努伊
wh|-35.05,173.75|Whangaroa|旺阿羅阿
wi|-37.39,175.84|Waihi|懷希
wk|-38.0,175.2|Waikato|懷卡托
wm|-44.24,171.28|South Canterbury|南坎特伯里
wt|-35.27,174.08|Waitangi|懷唐伊''',
'islands':'''ai|-18.86,-159.79|Aitutaki|艾圖塔基
am|-16.25,168.12|Ambrym|安布里姆島
ap|-13.83,-171.77|Apia|阿皮亞
at|-3.14,142.35|Aitape|艾塔佩
ba|-17.97,178.61|Bau|姆寶島
bg|-6.2,155.4|Bougainville|布干維爾
bi|19.6,-155.5|Hawaii Island|夏威夷島
bk|11.6,165.38|Bikini|比基尼
eb|4.6,168.7|Ebon|埃邦環礁
ei|-27.12,-109.35|Easter Island|復活節島
er|-18.8,169.1|Erromango|埃羅芒奧島
ew|11.5,162.2|Enewetak|埃內韋塔克
fu|-8.52,179.2|Funafuti|富納富提
gb|-23.1,-134.95|Mangareva|芒阿雷瓦
gm|13.47,144.75|Guam|關島
gz|-8.1,156.84|Gizo|吉佐
ha|-19.8,-174.35|Haʻapai|哈派
hh|-5.86,144.23|New Guinea Highlands|新幾內亞高地
hi|-9.8,-139.03|Hiva Oa|希瓦瓦島
hl|19.73,-155.09|Hilo|希洛
hn|-20.69,164.94|Hienghène|耶恩根
hr|-9.43,159.95|Honiara|荷尼阿拉
hw|21.31,-157.86|Honolulu|檀香山
jy|-2.53,140.72|Jayapura|查亞普拉
ka|22.0,-159.55|Kauai|考艾島
le|-6.73,147.0|Lae|萊城
lk|-18.23,-178.8|Lakeba|拉肯巴島
lm|-8.95,148.15|Mount Lamington|拉明頓火山
lv|-17.68,178.83|Levuka|萊武卡
ma|-9.0,161.0|Malaita|馬萊塔島
mh|9.45,170.0|Wotje|沃傑環礁
mi|20.8,-156.6|Maui|茂宜島
mj|7.1,171.38|Majuro|馬久羅
ml|21.19,-156.98|Kalaupapa|卡勞帕帕
mo|-17.53,-149.83|Moʻorea|莫雷阿島
mu|-21.83,-138.9|Moruroa|穆魯羅瓦
my|28.21,-177.38|Midway Atoll|中途島
nc|-21.05,164.9|North of Grande Terre|格朗德特爾島北部
ng|-2.5,140.8|North coast of New Guinea|新幾內亞北岸
nh|-8.9,-140.1|Nuku Hiva|努庫希瓦
ni|-19.05,-169.92|Niue|紐埃
nk|-9.38,179.85|Nukulaelae|努庫萊萊
nm|-22.27,166.44|Nouméa|努美阿
nr|-0.53,166.93|Nauru|諾魯
ov|-20.6,166.57|Ouvéa|烏韋阿島
pc|-25.07,-130.1|Pitcairn|皮特肯島
ph|-2.8,-171.7|Phoenix Islands|鳳凰群島
pm|-9.44,147.18|Port Moresby|摩士比港
pp|-4.2,152.17|Rabaul|拉包爾
rb|-4.2,152.17|Rabaul|拉包爾
ps|6.96,158.2|Pohnpei|波納佩
pw|7.34,134.48|Koror|科羅
py|5.88,-162.08|Palmyra Atoll|巴爾米拉環礁
ra|-21.2,-159.78|Rarotonga|拉羅東加
rt|-16.8,-151.45|Raiatea|賴阿特阿島
sa|-15.52,167.18|Luganville|盧甘維爾
su|-18.14,178.44|Suva|蘇瓦
sv|-13.6,-172.4|Savaiʻi|薩瓦伊島
ta|-17.54,-149.57|Papeete|帕皮提
tk|-9.2,-171.85|Tokelau|托克勞
to|-21.14,-175.2|Nukuʻalofa|努瓜婁發
tr|1.36,173.0|Tarawa|塔拉瓦
va|-18.65,-173.98|Vavaʻu|瓦瓦烏
as|-14.23,-169.45|Manuʻa|馬努阿群島
vk|-11.65,166.9|Vanikoro|瓦尼科羅
vl|-17.75,177.95|Viti Levu|維提島
vt|-17.73,168.32|Port Vila|維拉港
wa|-7.34,146.72|Wau|瓦烏
wf|-14.29,-178.12|Futuna|富圖納島
ya|9.51,138.12|Yap|雅浦'''}
G={'aus':'Australia','nz':'New Zealand','islands':'Pacific islands'}
START={'aus':-5400,'nz':-5400,'islands':-5400}
U=lambda t:'https://en.wikipedia.org/wiki/'+urllib.parse.quote(t.strip().replace(' ','_'),safe="/(),_'–-:!")
os.makedirs('pub',exist_ok=True)
for g in G:
    P={}
    for l in T[g].split('\n'):
        k,ll,e,z=l.split('|');P[k]=([float(v) for v in ll.split(',')],[e,z])
    I=[];N=[];miss=set()
    for l in open(g+'.ok'):
        p=l.rstrip('\n').split('|')
        if p[0]=='none':
            r={'y':int(p[1] or START[g])}
            if p[2]: r['y2']=int(p[2])
            r['why']=[p[3].replace('’',"'"),p[4]];N.append(r);continue
        y,m,d,t,te,tz,e,z,c=p
        dt={'y':int(y)}
        if m: dt['m']=int(m)
        if m and d: dt['d']=int(d)
        s=[U(x) for x in t.split(';;') if os.path.exists('/tmp/w/wiki/'+x.strip().replace(' ','_')+'.txt')]
        if not s: miss.add('NOSRC '+y+' '+t);continue
        it={'date':dt,'t':[te.replace('’',"'"),tz],'d':[e.replace('’',"'"),z],'src':s if len(s)>1 else s[0]}
        if c in P: it['ll'],it['n']=P[c]
        else: miss.add(c)
        I.append(it)
    I.sort(key=lambda i:(i['date']['y'],i['date'].get('m',13),i['date'].get('d',32)));N.sort(key=lambda n:n['y'])
    j=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
    open(f'pub/annals-oceania-{g}.js','w').write(f"/* Year by year: {G[g]}. Dates and wording checked against the linked Wikipedia articles, 2026-12-29. Format: see data/annals.js */\nwindow.ANNALS=window.ANNALS||{{}};\nANNALS['oceania-{g}']={{sources:{{}},\nitems:[\n"+',\n'.join(map(j,I))+"\n],\nnone:[\n"+',\n'.join(map(j,N))+"\n]};\n")
    print(g,len(I),len(N),I[0]['date']['y'],'missing',miss)
