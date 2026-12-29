"""Builds data/persia.js. Run: python3 persia.py <out.js>"""
import sys,os,json,urllib.parse
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(1,os.path.dirname(os.path.dirname(os.path.abspath(__file__)))) # build/: jslit
from persia_base import *; from persia_events import EV,SRC
AEG='hphrygia lydia ionia caria cyprus thrace macedonia thessaly attica boeotia pelop egypt cyrene judah'.split()
places={}
for k,(en,zh,s,rc) in R.items():
    c=[round(sum(p[i] for p in s)/len(s),2) for i in(0,1)]
    places['r_'+k]={'ll':c,'k':'region','seeds':s,'reach':rc if k in AEG else round(rc*1.45,2),'n':[en,zh]}
places['r_ionia']['ll']=[38.2,26.6]
for k,(la,lo,kd,en,zh) in P.items():
    places[k]={'ll':[la,lo],'k':kd,'n':[en,zh]}
    if k in APPROX: places[k]['cert']=0; places[k]['note']=APPROX[k]
fix={'cyprus_w':[34.7,32.3],'thessaly_c':[39.6,22.4],'delphi_e':[38.5,22.8]}
for e in EV:
    for r in e.get('r',[]): r['p']=[fix.get(q,q) if isinstance(q,str) else q for q in r['p']]
    if 'set' in e: e['set']={'r_'+k:f for k,f in e['set'].items()}
    if 'alt' in e: e['trad']='hist'
G={'lydia':["War with Croesus","呂底亞之戰"],'babylon':["Fall of Babylon","攻取巴比倫"],'egypt525':["Cambyses in Egypt","岡比西斯在埃及"],'coup':["The crisis of 522","前 522 年的王位危機"],
'ionrev':["Ionian Revolt","愛奧尼亞起義"],'inv490':["First invasion of Greece","第一次入侵希臘"],'inv480':["Xerxes' invasion","薛西斯入侵希臘"],'tenk':["March of the Ten Thousand","萬人軍長征"],
'alexwest':["Alexander: the Mediterranean","亞歷山大東征：地中海岸"],'alexeast':["Alexander: the heartland","亞歷山大東征：波斯腹地"],'sogd':["Alexander in Sogdiana","粟特之戰"],'india':["Alexander in India","遠征印度與回程"],'end':["Alexander's last year","亞歷山大的最後歲月"]}
A={'meta':META,'map':{'geo':'persia','bbox':[14,54,12,86],'gridStep':10,'focusSpan':[8,12],'regionReach':1.5,
 'views':{'all':{'n':["Whole empire","全帝國"],'bbox':[21,47,18,77]},'greece':{'n':["Greece","希臘"],'bbox':[35.5,42,20,30.5]},'near':{'n':["Near East","近東"],'bbox':[27,42,28,55]},'iran':{'n':["Iran & Central Asia","伊朗與中亞"],'bbox':[23,45,46,77]}},
 'labels':[{'ll':[34,24],'n':["Mediterranean Sea","地中海"],'k':'sea'},{'ll':[43.3,35],'n':["Black Sea","黑海"],'k':'sea'},{'ll':[41.5,50.7],'n':["Caspian Sea","裏海"],'k':'sea'},{'ll':[38.9,25],'n':["Aegean Sea","愛琴海"],'k':'sea'},{'ll':[27,51.3],'n':["Persian Gulf","波斯灣"],'k':'sea'},{'ll':[21,38],'n':["Red Sea","紅海"],'k':'sea'},{'ll':[20,64],'n':["Arabian Sea","阿拉伯海"],'k':'sea'},{'ll':[25,44],'n':["Arabia","阿拉伯"],'k':'land'}],
 'control0':{'r_'+k:f for k,f in C0.items()}},
'groups':G,
'traditions':{'hist':{'n':["History as reconstructed today","今日史學的看法"],'short':["History","史實"],'c':'#2f6f8f','d':["What modern historians piece together from Persian and Babylonian inscriptions, archaeology and critical reading of the Greek writers.","現代史家根據波斯與巴比倫銘文、考古，以及對希臘作家的批判閱讀所拼湊出的樣貌。"]},
 'tale':{'n':["The story as it is told","流傳的故事"],'short':["Story","故事"],'c':'#b5532d','d':["Vivid versions from Herodotus and other Greek and Roman writers, the Bible and the Persian epic Shahnameh. Some may hold a core of truth.","希羅多德等希臘羅馬作家、《聖經》與波斯史詩《列王紀》留下的精彩版本，其中可能有幾分真實。"]}},
'phases':[{'id':'cyrus','c':'#a3842c','n':["Cyrus builds an empire","居魯士開國"],'span':["559–530 BC","前 559–530 年"]},{'id':'darius','c':'#7a5aa8','n':["Cambyses and Darius","岡比西斯與大流士"],'span':["525–513 BC","前 525–513 年"]},{'id':'greek','c':'#2f7fa8','n':["Wars with the Greeks","波希戰爭"],'span':["499–449 BC","前 499–449 年"]},{'id':'middle','c':'#4f8a5a','n':["Gold, revolts, recovery","黃金、叛亂與復興"],'span':["412–336 BC","前 412–336 年"]},{'id':'alex','c':'#c8501e','n':["Alexander's conquest","亞歷山大東征"],'span':["334–323 BC","前 334–323 年"]}],
'factions':{k:{'n':[a,b],'short':[c,d],'c':col,'em':em} for k,(a,b,c,d,col,em) in F.items()},
'people':W,'places':places,
'sources':{k:{'n':[en,f'{en}（{zh}）'],'url':'https://en.wikipedia.org/wiki/'+urllib.parse.quote(en.replace(' ','_'),safe="_()'")} for k,(en,zh) in SRC.items()},
'intro':[["New to this history? Three names carry most of it. Cyrus founded the Persian Empire, Darius organised it, and Alexander of Macedon conquered it about 230 years later. In between come the famous wars with Greece.","第一次接觸這段歷史，記住三個名字就夠：居魯士建立波斯帝國，大流士為它立下制度，約 230 年後馬其頓的亞歷山大將它征服。中間則是著名的波希戰爭。"],
["The main text is what historians think happened. The orange box gives the better-known story where it differs, and the works section shows what Herodotus, Xenophon, the Bible and others actually say.","正文是史學界目前的看法；流傳的故事若有出入，放在橘色框。名著欄則列出希羅多德、色諾芬、《聖經》等書實際怎麼說。"],
["Persia in this atlas means the Achaemenid dynasty. It ruled from Libya to the Indus, and today's Iran, Iraq, Turkey, Egypt, Afghanistan and Pakistan were all, in whole or part, inside it.","本圖的「波斯」指阿契美尼德王朝，版圖從利比亞延伸到印度河，今日的伊朗、伊拉克、土耳其、埃及、阿富汗、巴基斯坦全部或部分都在其中。"]],
'caveats':[["Most surviving narratives were written by Greeks, often enemies of Persia. Persian kings left inscriptions but no histories, so we mostly see the empire through its opponents.","流傳下來的敘事大多出自希臘人，而且往往是波斯的敵人。波斯諸王只留下銘文，沒有史書，因此我們多半是透過對手的眼睛看這個帝國。"],
["Ancient army sizes are not reliable. Where a number is given, it is a modern estimate unless the card says otherwise.","古代史料的兵力數字不可靠。除非卡片另有說明，兵力都採現代估計。"],
["Dates are BC and follow modern conversion; many are uncertain by a year or more.","年代均為西元前，依現代換算；不少事件有一年以上的誤差。"],
["Region shapes are rough. One owner is shown for each region, although control in distant provinces was often loose.","區域輪廓只是大概。每區只標一個控制者，但偏遠行省的控制往往很鬆散。"],
["Emblems are partly modern: the winged disc comes from Achaemenid reliefs, the sixteen-rayed sun from Macedonian royal tombs, Λ and ΑΘΕ from Greek shields and coins. Single Chinese characters are only labels. Xenophon says the royal standard was a golden eagle.","徽記部分為現代設計：有翼圓盤取自阿契美尼德浮雕，十六芒太陽取自馬其頓王室墓葬，Λ 與 ΑΘΕ 取自希臘盾牌與錢幣，單一漢字只是標示。色諾芬則說波斯王旗是一隻金鷹。"],
["Quotations in English are from public-domain or openly licensed translations; the Chinese versions are our own renderings of them. The linked page may use a different translation, so the wording can vary.","英文引文取自公有領域或開放授權的譯本，中文引文由本站據英譯自行翻譯。連結頁面可能採用另一譯本，用字會略有不同。"]],
'power':{'title':["Why did such a large empire fall so fast?","這麼大的帝國為什麼垮得這麼快？"],'body':[["Persia ruled by leaving local customs, gods and elites in place under a satrap. That made conquest easy to accept, and it also meant that when a stronger king came along, Babylon, Egypt and the satraps could change masters without changing much else.","波斯的統治方式是保留各地的風俗、神祇與權貴，上面設一位總督。這讓各地容易接受征服，也表示一旦更強的王出現，巴比倫、埃及與各總督只要換個主子，其他大致照舊。"],
["Alexander in turn kept the satrapies, the roads and many of the officials. Some historians have even called him the last of the Achaemenids.","亞歷山大同樣沿用行省、大道與許多官員。有史家甚至稱他為「最後一位阿契美尼德君主」。"]]},
'events':EV}
from jslit import lit,event
out="/* Achaemenid Persian Empire atlas. Generated by build/persia.py */\nwindow.ATLAS_DATA=window.ATLAS_DATA||{};\nwindow.ATLAS_DATA['persia']={\n"
for k,v in A.items():
    if k in('people','places','factions','sources'): out+=k+':{'+','.join('\n  '+a+':'+lit(b) for a,b in v.items())+'},\n'
    elif k=='events': out+='events:[\n'+',\n'.join(event(e) for e in v)+'\n]\n'
    else: out+=k+':'+lit(v)+',\n'
open(sys.argv[1],'w').write(out+'};\n'); print(len(EV),'events',len(out))
