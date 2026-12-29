import sys; sys.path.insert(0,'/mnt/project-files/atlas-template/build')
EV=[]
HOP='https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.'
def H(b,c): return f'https://lexundria.com/hdt/{b}.{c}/mcly'
def E(id,ph,y,at,t,d,y2=None,**k):
    dt={'y':y}
    for a in('m','d','approx','note'):
        if a+'_' in k: dt[a]=k.pop(a+'_')
    if y2:
        dt['y2']=y2; ap=dt.get('approx')
        dt['label']=[('c. ' if ap else '')+f'{-y}–{-y2} BC',('約 ' if ap else '')+f'西元前 {-y}–{-y2} 年']
    e={'id':id,'ph':ph,'date':dt,'at':at,'t':list(t),'d':list(d)}; e.update(k); EV.append(e)
def wk(work,author,says,src,quote=None):
    w={'work':list(work),'author':list(author),'says':list(says)}
    if quote: w['quote']=list(quote)
    w['src']=src; return w
HDT=(("Histories","《歷史》"),("Herodotus, 5th c. BC","希羅多德，西元前 5 世紀"))
def h(b,c,says,quote=None): return wk((HDT[0][0]+f' {b}.{c}',HDT[0][1]+f'卷{"一二三四五六七八九"[b-1]}第 {c} 章'),HDT[1],says,H(b,c),quote)
CYR=(("Cyropaedia","《居魯士的教育》"),("Xenophon, 4th c. BC","色諾芬，西元前 4 世紀"))
PLA='https://lexundria.com/plut_alex/'
def pl(c,says,quote=None): return wk((f"Life of Alexander {c}",f"《亞歷山大傳》第 {c} 章"),("Plutarch, c. AD 100","普魯塔克，約西元 100 年"),says,PLA+str(c)+'/prr',quote)
def ar(b,c,says,quote=None): return wk((f"Anabasis of Alexander {b}.{c}",f"《亞歷山大遠征記》卷{'一二三四五六七'[b-1]}第 {c} 章"),("Arrian, 2nd c. AD","阿里安，西元 2 世紀"),says,'https://en.wikisource.org/wiki/The_Anabasis_of_Alexander/Book_'+['I','II','III','IV','V','VI','VII'][b-1]+'/Chapter_'+c_rom(c),quote)
def c_rom(n):
    o=''
    for v,s in((10,'X'),(9,'IX'),(5,'V'),(4,'IV'),(1,'I')):
        while n>=v: o+=s; n-=v
    return o
def bib(work,url,says,quote=None): return wk(work,("Hebrew Bible","希伯來聖經（舊約）"),says,url,quote)
def shah(says): return wk(("Shahnameh (Book of Kings)","《列王紀》"),("Ferdowsi, c. AD 1010","菲爾多西，約西元 1010 年"),says,'https://asia-archive.si.edu/learn/shahnama/iskandar')
def rt(f,by,*p,**k): return dict(p=[list(q) if isinstance(q,tuple) else q for q in p],f=f,by=by,**k)
def u(la,lo,f,en,zh,x=0):
    r={'ll':[la,lo],'f':f,'n':[en,zh]}
    if x: r['x']=1
    return r
def tale(t,d): return {'trad':'tale','t':list(t),'d':list(d)}
def S(keys,f): return {k:f for k in keys.split()}

# ---------- 1. Cyrus ----------
E('birth','cyrus',-559,'pasargadae',("Cyrus becomes king in Persis","居魯士在波斯繼位"),
("The Persians are a small people in what is now southern Iran, subject to the Medes to their north. Around 559 BC Cyrus succeeds his father Cambyses I as a local king. Babylonian texts call him king of Anshan, an old Elamite title.","當時的波斯人只是今日伊朗南部的一支小民族，臣服於北方的米底人。約前 559 年，居魯士繼承父親岡比西斯一世，成為地方上的王。巴比倫文獻稱他「安善王」，這是埃蘭人留下的古老頭銜。"),
approx_=1,side=['persia','media'],who=['cyrus','astyages','harpagus'],src=['cyrus','nabchron'],
alt=tale(("The baby who should have been killed","本該被殺掉的嬰兒"),("Herodotus says the Median king Astyages dreamed that his daughter's child would rule Asia, and ordered his noble Harpagus to kill the baby. Harpagus passed the task to a herdsman, who raised the boy as his own.","希羅多德說，米底王阿斯提阿格斯夢見外孫將統治亞洲，便命貴族哈爾帕哥斯殺掉嬰兒。哈爾帕哥斯把差事推給牧人，牧人卻把孩子當親生兒子養大。")),
works=[h(1,108,("Astyages dreams that a vine grows from his daughter and covers all Asia.","阿斯提阿格斯夢見女兒身上長出一株葡萄藤，覆蓋整個亞洲。")),
wk(("Cyropaedia 1.2","《居魯士的教育》卷一第 2 章"),CYR[1],("No abandoned baby here. Cyrus is the model prince, and the book is a lesson in leadership rather than a strict history.","書中沒有棄嬰情節。居魯士是理想的君主，這本書談的是領導之道，不是嚴格的史書。"),HOP+'0204%3Abook%3D1%3Achapter%3D2',("most handsome in person, most generous of heart, most devoted to learning","儀表最俊美，心胸最寬厚，最好學"))])
E('media550','cyrus',-550,'ecbatana',("Cyrus overthrows the Medes","居魯士推翻米底"),
("Cyrus revolts, and the Median army hands its own king over to him. He takes the capital Ecbatana and carries off its treasure. The Medes become partners in the new empire, and Greeks will go on calling the Persians 'Medes' for generations.","居魯士起兵反抗，米底軍隊竟把自己的國王交到他手上。他攻下都城埃克巴坦那，運走財寶。米底人從此成為新帝國的夥伴，希臘人往後好幾代仍習慣把波斯人叫做「米底人」。"),
side=['persia','media'],who=['cyrus','astyages','harpagus'],src=['cyrus','nabchron','harpagus'],r=[rt('persia','cyrus','pasargadae',(32.3,51.5),'ecbatana')],set=S('media armenia cappadocia parthia','persia'),
works=[wk(("Nabonidus Chronicle","《那波尼德編年史》"),("Babylonian scribes","巴比倫書吏"),("A dry contemporary record: the army of Astyages rebelled against him and delivered him to Cyrus.","語氣平淡的當時紀錄：阿斯提阿格斯的軍隊倒戈，把他交給居魯士。"),'https://en.wikipedia.org/wiki/Nabonidus_Chronicle'),
h(1,119,("Harpagus had a private reason to change sides: Astyages had punished him by serving him his own son at dinner.","哈爾帕哥斯倒戈另有私怨：阿斯提阿格斯為了懲罰他，曾把他兒子煮成菜端給他吃。"))],
unc=["It is not certain that every Median dependency passed to Cyrus at once.","米底的屬地是否立刻全部歸順居魯士，並不確定。"])
E('pteria','cyrus',-547,'pteria',("Croesus crosses the Halys","克羅伊斯渡過哈里斯河"),
("Croesus, the famously rich king of Lydia in western Turkey, attacks across the Halys River, the old border with the Medes. The battle at Pteria is a bloody draw. Croesus goes home for the winter and sends his hired troops away.","呂底亞在今日土耳其西部，國王克羅伊斯以富有聞名。他渡過與米底的舊界哈里斯河進攻，雙方在普特里亞血戰，不分勝負。克羅伊斯回國過冬，把傭兵都解散了。"),
grp='lydia',side=['lydia','persia'],who=['croesus','cyrus'],src=['pteria','croesus'],r=[rt('lydia','croesus','sardis',(39.4,31.5),'pteria'),rt('persia','cyrus','ecbatana',(38.8,41.5),'pteria')],
unc=["547 or 546 BC is the usual date for the Lydian war, but the Babylonian tablet it rests on is damaged and some scholars prefer later.","呂底亞戰爭通常定在前 547 或 546 年，但所依據的巴比倫泥板殘缺，也有學者認為更晚。"],
works=[h(1,53,("Croesus asked the oracle at Delphi whether to fight. The answer was true, but the empire destroyed was his own.","克羅伊斯向德爾斐神諭求問該不該開戰。神諭沒有說錯，只是毀掉的是他自己的帝國。"),("if he should send an army against the Persians he would destroy a great empire","他若出兵攻打波斯人，將會摧毀一個偉大的帝國"))])
E('sardis','cyrus',-546,'sardis',("The camels and the fall of Sardis","駱駝陣與薩第斯陷落"),
("Cyrus does not wait for spring. He follows Croesus to Sardis and beats him on the plain at Thymbra; the Lydian horses are said to have bolted at the smell of the Persian camels. After a two-week siege the city falls. Persia now reaches the Aegean Sea.","居魯士不等春天，直接追到薩第斯，在廷布拉平原擊敗呂底亞軍。據說呂底亞的戰馬一聞到駱駝味就驚逃。圍城兩週後城破，波斯的版圖從此伸到愛琴海邊。"),
approx_=1,grp='lydia',side=['persia','lydia'],who=['cyrus','croesus','harpagus'],src=['thymbra','siegesardis','croesus'],r=[rt('persia','cyrus','pteria',(39.3,31.2),'sardis')],set=S('lydia phrygia hphrygia','persia'),
alt=tale(("Croesus on the pyre","火刑堆上的克羅伊斯"),("Herodotus has Cyrus put Croesus on a pyre. Croesus calls out the name of Solon, the Athenian sage who once told him to call no man happy until he is dead. Cyrus relents, the fire will not go out, and Apollo sends rain. Croesus becomes his adviser.","希羅多德寫道，居魯士把克羅伊斯綁上火刑堆。克羅伊斯高喊梭倫的名字，這位雅典賢者曾告誡他：人未死，莫言幸福。居魯士心軟，火卻滅不掉，直到阿波羅降下大雨。克羅伊斯後來成了他的謀士。")),
works=[h(1,87,("The storm out of a clear sky convinces Cyrus that Croesus is a good man, dear to the gods.","晴空忽降暴雨，讓居魯士相信克羅伊斯是受神眷顧的好人。"))],)
EV[-1]['unc']=["What really happened to Croesus is unknown. Ancient writers have him executed, burned, rescued or made an adviser.","克羅伊斯的真正下場不明，古代作家有處死、自焚、獲救、當顧問等各種說法。"]
E('ionia545','cyrus',-545,'phocaea',("The Greek cities of the coast submit","沿海希臘城邦歸順"),
("Harpagus, now Cyrus's general, takes the Greek cities of Ionia one after another by heaping earth against their walls. The people of Phocaea board their ships and sail away west rather than submit. Ionia is Greek in language but will be ruled from Persia, and that is the root of the later wars.","哈爾帕哥斯成了居魯士的將領，以堆土登牆的方法逐一攻下愛奧尼亞的希臘城邦。福西亞人不願臣服，舉城登船西去。愛奧尼亞講希臘語，卻由波斯統治，後來的戰爭就從這裡種下。"),
approx_=1,side=['persia','ionia'],who=['harpagus'],src=['harpagus','ionrev'],r=[rt('persia','harpagus','sardis','phocaea'),rt('persia','harpagus','sardis','miletus',(36.7,29))],set=S('ionia caria cilicia','persia'),
works=[h(1,164,("The Phocaeans ask for one day to think it over, and use it to load their families and temple statues onto ships.","福西亞人要求給一天考慮，趁機把家人和神像都搬上船。"))])
E('east540','cyrus',-545,'balkh',("The campaigns nobody recorded","沒人記錄的東征"),
("Cyrus spends years in eastern Iran and Central Asia, as far as Bactria (northern Afghanistan) and Sogdiana (Uzbekistan). This doubles the empire, but no ancient writer describes it properly. We know mainly because the provinces are already listed as Persian when Darius takes over.","居魯士花了數年經營東伊朗與中亞，直抵巴克特里亞（今阿富汗北部）與粟特（今烏茲別克）。帝國版圖因此倍增，古代作家卻幾乎沒有描述。我們知道這件事，主要是因為大流士即位時這些地方已列為波斯行省。"),
y2=-540,approx_=1,side=['persia','east'],who=['cyrus'],src=['cyrus','indus'],r=[rt('persia','cyrus','ecbatana',(35.6,53),(36.6,58.5),'balkh','samarkand',g=1),rt('persia','cyrus','balkh','kabul','caspatyrus',g=1)],
set=S('parthia aria arachosia bactria sogdia chorasmia carmania gandhara elam gedrosia','persia'),
works=[ar(6,24,("Local people told Alexander that Cyrus had crossed the Gedrosian desert and come out with only seven men.","當地人告訴亞歷山大，居魯士曾穿越格德羅西亞沙漠，最後只剩七個人走出來。"))],
unc=["The order and dates of these conquests are guesses.","這些征服的先後與年代都是推測。"])
E('opis','cyrus',-539,'opis',("Opis: the road to Babylon opens","俄庇斯之戰：通往巴比倫的門戶"),
("Babylon is the greatest city of its time. Its king Nabonidus has angered the priests by favouring the moon god over Marduk and by living for ten years in Arabia. Cyrus beats the Babylonian army at Opis on the Tigris, and Sippar opens its gates.","巴比倫是當時最大的城市。國王那波尼德偏愛月神、冷落主神馬爾杜克，又在阿拉伯住了十年，得罪了祭司。居魯士在底格里斯河畔的俄庇斯擊敗巴比倫軍，西帕爾城隨即開門。"),
m_=10,grp='babylon',side=['persia','babylon'],who=['cyrus','nabonidus','belshazzar'],src=['fallbab','nabchron'],r=[rt('persia','cyrus','ecbatana',(34.3,45.8),'opis','sippar')])
E('babylon','cyrus',-539,'babylon',("Babylon falls without a fight","巴比倫不戰而降"),
("On 12 October Persian troops enter Babylon without battle. Cyrus arrives on 29 October, forbids looting, honours the god Marduk and takes over the whole Babylonian empire, down to the border of Egypt.","10 月 12 日波斯軍不戰而入巴比倫。居魯士於 10 月 29 日進城，禁止劫掠，禮敬主神馬爾杜克，一舉接收整個巴比倫帝國，疆界直抵埃及邊境。"),
m_=10,d_=29,grp='babylon',side=['persia','babylon'],who=['cyrus','nabonidus','belshazzar'],src=['fallbab','cylinder','nabchron'],r=[rt('persia','cyrus','sippar','babylon')],set=S('babylonia assyria syria judah','persia'),
alt=tale(("The river trick and the writing on the wall","引水入城與牆上的字"),("Herodotus and Xenophon say the Persians drained the Euphrates into a basin and waded in along the river bed during a festival. In the Bible, a mysterious hand writes on the palace wall that very night.","希羅多德與色諾芬說，波斯人把幼發拉底河水引走，趁城裡過節，踩著河床涉水而入。《聖經》則說，城破當晚有一隻手在王宮牆上寫字。")),
works=[wk(("Cyrus Cylinder, lines 17–20","居魯士圓柱第 17–20 行"),("Cyrus's own scribes, 539 BC","居魯士的書吏，前 539 年"),("Cyrus's own version: Marduk chose him, and Babylon welcomed him. It is an official proclamation, so read it as one.","居魯士自己的說法：馬爾杜克選中了他，巴比倫歡迎他。這是官方文告，要當文宣來讀。"),'https://livius.org/sources/content/cyrus-cylinder/cyrus-cylinder-translation/',("He made him enter his city Babylon without fighting or battle","祂使他不經戰鬥就進入祂的城巴比倫")),
h(1,191,("The city was so big that the centre went on dancing after the edges had fallen.","城太大了，外圍已經陷落，城中心的人還在跳舞。")),
bib(("Daniel 5","《但以理書》第 5 章"),'https://en.wikipedia.org/wiki/Belshazzar%27s_feast',("At Belshazzar's feast a hand writes 'Mene, Mene, Tekel, Upharsin': your kingdom is weighed and found wanting. This is where 'the writing on the wall' comes from.","伯沙撒設宴時，有手指在牆上寫下「彌尼、彌尼、提客勒、烏法珥新」，意思是你的國被秤出虧欠。英文「牆上的字」指不祥之兆，典故就在這裡。"))])
E('return','cyrus',-538,'jerusalem',("Exiles may go home","流亡者可以回家"),
("Cyrus sends the statues of gods that Babylon had collected back to their cities. According to the Bible he also lets the Jews, deported to Babylon two generations earlier, go home and rebuild their temple. The return took decades and was probably small.","居魯士把巴比倫收來的各地神像送回原處。據《聖經》記載，他也准許兩代以前被擄到巴比倫的猶太人返鄉重建聖殿。實際回歸歷時數十年，人數可能不多。"),
side=['persia'],who=['cyrus'],src=['zion','cylinder'],r=[rt('persia',["Jewish returnees","返鄉的猶太人"],'babylon',(34.6,40.5),(35.3,37.2),'jerusalem')],
works=[bib(("Isaiah 45:1","《以賽亞書》45:1"),'https://en.wikipedia.org/wiki/Isaiah_45',("A foreign king is called God's anointed, the word that gives us 'messiah'. Chinese Bibles write his name 古列.","外邦君王竟被稱為上帝的「受膏者」，也就是「彌賽亞」這個詞。中文聖經把他的名字譯作「古列」。"),("Thus saith the LORD to his anointed, to Cyrus","耶和華對祂所膏的古列如此說")),
wk(("Cyrus Cylinder","居魯士圓柱"),("Cyrus's own scribes","居魯士的書吏"),("The text speaks of Mesopotamian shrines and does not mention Judah. The modern label 'first charter of human rights' is rejected by most historians as anachronistic.","文中談的是美索不達米亞的神廟，沒有提到猶太人。現代常說它是「第一份人權宣言」，多數史家認為是以今論古。"),'https://en.wikipedia.org/wiki/Cyrus_Cylinder')])
E('tomyris','cyrus',-530,'massag',("Death of Cyrus","居魯士之死"),
("Cyrus dies late in 530 BC on a campaign against nomads at the north-eastern edge of the empire. He is buried at Pasargadae, where his plain stone tomb still stands. In thirty years he has built the largest empire the world had seen.","前 530 年底，居魯士在帝國東北邊境征討游牧民族時去世，葬在帕薩爾加德，樸素的石造陵墓至今仍在。三十年間，他建立了當時世上空前遼闊的帝國。"),
side=['steppe','persia'],who=['cyrus','tomyris','cambyses'],src=['cyrus','tomyris'],r=[rt('persia','cyrus','samarkand','massag',g=1)],
alt=tale(("Queen Tomyris takes her revenge","女王托米麗絲復仇"),("Cyrus leaves a camp full of wine as bait; the Massagetae drink, are slaughtered, and the queen's captured son kills himself. Tomyris destroys the Persian army, finds Cyrus's body and pushes his head into a skin full of blood.","居魯士留下滿是美酒的營地當誘餌，馬薩革泰人喝醉後慘遭屠殺，被俘的王子自盡。女王托米麗絲隨後殲滅波斯軍，找到居魯士的屍體，把他的頭按進裝滿血的皮囊。")),
works=[h(1,214,("Herodotus admits there are many versions and that he picked the one he found most credible.","希羅多德坦承說法很多，他挑的是自己覺得最可信的一種。"),("just as I threatened, I give you your fill of blood","正如我警告過的，我讓你喝血喝個夠")),
wk(("Cyropaedia 8.7","《居魯士的教育》卷八第 7 章"),CYR[1],("Cyrus dies peacefully in bed after advising his sons.","居魯士在床上安詳離世，臨終前訓勉兒子。"),HOP+'0204%3Abook%3D8%3Achapter%3D7',("if you do good to your friends, you will also be able to punish your enemies","善待你的朋友，你就有能力懲罰敵人")),
wk(("Persica","《波斯史》"),("Ctesias, c. 400 BC","克特西亞斯，約前 400 年"),("He is mortally wounded fighting the Derbices, who had Indian war elephants.","他與擁有印度戰象的德爾比刻斯人作戰，傷重而死。"),'https://en.wikipedia.org/wiki/Cyrus_the_Great#Death')])

# ---------- 2. Cambyses & Darius ----------
E('pelusium','darius',-525,'pelusium',("Cambyses conquers Egypt","岡比西斯征服埃及"),
("Cyrus's son Cambyses crosses the Sinai with water supplied by Arab allies, beats Pharaoh Psamtik III at Pelusium and takes Memphis. Cyprus and Cyrene also submit. The last great kingdom of the Near East is now Persian.","居魯士之子岡比西斯靠阿拉伯盟友供水穿越西奈，在佩魯西翁擊敗法老普薩美提克三世，再攻下孟斐斯。賽普勒斯與昔蘭尼也歸順。近東最後一個大國就此納入波斯。"),
grp='egypt525',side=['persia','egypt'],who=['cambyses','psamtik'],src=['pelusium','cambyses'],r=[rt('persia','cambyses','babylon',(35.2,39.5),(33.6,36.2),'gaza','pelusium','memphis')],set=S('egypt cyprus cyrene','persia'),
alt=tale(("The army of cats","貓咪戰術"),("Polyaenus, writing some 700 years later, says Cambyses put cats and other sacred animals in front of his troops, so the Egyptians did not dare shoot.","七百年後的波利艾努斯說，岡比西斯把貓等神聖動物擺在陣前，埃及人因此不敢放箭。")),
works=[h(3,12,("Herodotus walked the battlefield and tried cracking the skulls: Persian ones broke at a pebble, Egyptian ones did not. He credits shaved heads and sunshine.","希羅多德親自走訪戰場，拿石子敲頭骨：波斯人的一敲就破，埃及人的敲不破。他認為是因為埃及人從小剃頭曬太陽。"))])
E('apis','darius',-524,'memphis',("Was Cambyses a madman?","岡比西斯真的瘋了嗎？"),
("Egyptian records show Cambyses acting as a proper pharaoh. An inscribed sarcophagus shows that the sacred Apis bull was buried in 524 BC with full honours in his name.","埃及史料裡的岡比西斯是個稱職的法老。一具刻有銘文的石棺顯示，前 524 年聖牛阿庇斯是以他的名義隆重下葬的。"),
grp='egypt525',side=['persia','egypt'],who=['cambyses'],src=['cambyses','lostarmy'],r=[rt('persia',["The 'lost army'","「失蹤的大軍」"],'memphis',(25.5,29),'siwa',g=1)],
alt=tale(("The mad king and the lost army","瘋王與消失的大軍"),("Herodotus's Cambyses stabs the sacred bull, whips its priests and goes mad. He also sends 50,000 men into the desert towards the oracle at Siwa, and a sandstorm buries them all.","希羅多德筆下的岡比西斯刺傷聖牛、鞭打祭司，最後發瘋。他還派五萬人穿越沙漠前往錫瓦神諭所，結果全軍被沙暴活埋。")),
works=[h(3,29,("Cambyses mocks the priests. Herodotus was probably repeating stories told by Egyptians who hated Persian rule.","岡比西斯嘲笑祭司。希羅多德很可能是轉述痛恨波斯統治的埃及人所說的故事。"),("Simpletons, are these your gods, creatures of flesh and blood","蠢材，這種血肉之軀就是你們的神嗎"))],
unc=["No trace of the lost army has been confirmed. One archaeologist, Olaf Kaper, argues that it was ambushed by an Egyptian rebel king.","失蹤大軍至今沒有找到可信的遺跡。考古學者卡珀認為，他們其實是遭埃及反抗軍的國王伏擊。"])
E('bardiya','darius',-522,'pasargadae',("A new king appears: Bardiya, or an impostor?","新王出現：真王子還是冒牌貨？"),
("While Cambyses is away, a man calling himself his brother Bardiya takes the throne and cancels taxes for three years. Cambyses dies in Syria on the way home. Many modern historians think this really was Bardiya, and that the 'impostor' was invented later by Darius.","岡比西斯遠征在外，有人自稱是他弟弟巴爾迪亞，登上王位並宣布免稅三年。岡比西斯趕回途中死在敘利亞。許多現代史家認為他就是真的巴爾迪亞，「冒名者」是大流士事後編的。"),
m_=3,grp='coup',side=['bardiya','persia'],who=['bardiya','cambyses'],src=['bardiya','cambyses'],r=[rt('persia','cambyses','memphis','gaza',(35.13,36.75))],set=S('persis media elam babylonia','bardiya'),
alt=tale(("The impostor with no ears","沒有耳朵的冒名者"),("In Darius's version Cambyses had secretly murdered Bardiya, and a priest (magus) named Gaumata impersonated him. Herodotus adds a detective story: a nobleman's daughter feels under the sleeping king's hair and finds that his ears have been cut off.","大流士的說法是：岡比西斯早已暗殺弟弟，由祭司（麻葛）高墨達冒名頂替。希羅多德還加上推理橋段：貴族之女趁國王熟睡摸他的頭髮，發現他沒有耳朵，因此拆穿身分。")),
works=[wk(("Behistun inscription, column 1","貝希斯敦銘文第一欄"),("Darius I, c. 520 BC","大流士一世，約前 520 年"),("Darius says the people did not know Bardiya was dead, and that nobody dared speak up until he came.","大流士說，百姓不知道巴爾迪亞已死，在他出面以前沒有人敢說話。"),'https://en.wikipedia.org/wiki/Behistun_Inscription'),
h(3,69,("The king's ears give him away: the magus had once had them cut off as a punishment.","耳朵洩了底：這名麻葛從前受罰時被割去雙耳。"))])
E('darius','darius',-522,'sikay',("Seven nobles kill the king; Darius takes the throne","七貴族弒君，大流士登基"),
("In September 522 seven nobles kill the king in a fortress in Media. Darius, a distant relative of Cyrus at best, becomes king and marries Cyrus's daughter Atossa to strengthen his claim.","前 522 年 9 月，七名貴族在米底的一座堡壘殺死國王。大流士充其量是居魯士的遠親，卻登上王位，並娶居魯士之女阿托莎來鞏固名分。"),
m_=9,d_=29,grp='coup',side=['persia','bardiya'],who=['darius','bardiya','atossa'],src=['darius','bardiya'],set=S('persis media elam babylonia','persia'),
alt=tale(("The horse that chose a king","選出國王的馬"),("The nobles agree that whoever's horse neighs first at sunrise will be king. Darius's groom cheats with the scent of a mare, and thunder from a clear sky seals the result.","七人約定，日出時誰的馬先嘶鳴，誰就當王。大流士的馬夫利用母馬的氣味作弊，馬一叫，晴天又響起雷聲，眾人當場下拜。")),
works=[h(3,80,("Before the horse contest the plotters debate whether democracy, oligarchy or monarchy is best. It is one of the oldest discussions of government, and probably more Greek than Persian.","賽馬之前，密謀者先辯論民主、寡頭、君主哪一種制度最好。這是最早的政體辯論之一，不過內容恐怕更像希臘人的想法。")),h(3,85,("The groom Oebares and his trick with the mare.","馬夫歐伊巴雷斯與母馬的把戲。"))])
E('revolts','darius',-522,'behistun',("One year, nineteen battles","一年打十九仗"),
("Half the empire rises: Elam, Babylon (twice), Media, Armenia, Parthia and Persia itself all proclaim their own kings. Darius and his generals crush them one by one in nineteen battles and capture nine kings.","帝國半壁叛變：埃蘭、巴比倫（兩次）、米底、亞美尼亞、帕提亞，連波斯本土都各自擁立國王。大流士與將領逐一鎮壓，打了十九仗，擒獲九個王。"),
y2=-521,grp='coup',side=['rebels','persia'],who=['darius'],src=['behistun','darius'],r=[rt('persia','darius','ecbatana','babylon'),rt('persia','darius','babylon','behistun','ecbatana')],set=S('persis elam media babylonia assyria armenia parthia','rebels'))
E('behistun','darius',-520,'behistun',("Darius carves his story on a cliff","大流士把故事刻上懸崖"),
("Darius has his victory carved about 100 metres up a cliff beside the main road, in three languages: Old Persian, Elamite and Babylonian. In the 19th century Henry Rawlinson climbed up to copy it, and it became the key to reading cuneiform, much as the Rosetta Stone was for Egyptian.","大流士把勝利刻在大道旁約 100 公尺高的崖壁上，用古波斯文、埃蘭文、巴比倫文三種文字。19 世紀羅林森攀崖抄下銘文，成為解讀楔形文字的鑰匙，地位有如埃及的羅塞塔石碑。"),
approx_=1,grp='coup',side=['persia'],who=['darius'],src=['behistun'],set=S('persis elam media babylonia assyria armenia parthia','persia'),
works=[wk(("Behistun inscription","貝希斯敦銘文"),("Darius I","大流士一世"),("He blames every revolt on 'the Lie' and says he restored what is right. It is our only long account by a Persian king of his own rise, and the winner wrote it.","他把所有叛亂歸咎於「謊言」，自稱恢復正道。這是波斯國王親述自己崛起的唯一長篇史料，而執筆的是勝利者。"),'https://en.wikipedia.org/wiki/Behistun_Inscription')])
E('indus','darius',-518,'caspatyrus',("The Indus valley joins the empire","印度河流域納入帝國"),
("Darius annexes the Indus valley, in today's Pakistan. A Greek captain, Scylax, sails down the river and around Arabia to Egypt to explore the route. The word 'India' reaches Europe through the Persian name Hindush.","大流士併吞印度河流域（今巴基斯坦）。希臘船長西拉克斯順河而下，繞過阿拉伯航抵埃及，探勘航路。「印度」這個名稱就是經由波斯語的 Hindush 傳到歐洲。"),
approx_=1,side=['persia','india'],who=['darius'],src=['indus','darius'],r=[rt('persia',["Scylax of Caryanda","西拉克斯"],'caspatyrus',(29,70.5),'indusmouth',(24.8,62),(25.8,58),(22.4,60.2),(16,53.5),(12.6,45),(13.5,42.7),(20,38.5),(27,34.6),'suez')],set=S('hindush','persia'),
works=[h(4,44,("Scylax's voyage took thirty months.","西拉克斯這趟航行花了三十個月。"))],
unc=["The date and extent of the conquest are approximate, and some historians doubt parts of the voyage.","征服的年代與範圍只是大概，也有史家懷疑航程的部分內容。"])
E('system','darius',-515,'persepolis',("How to run an empire: satraps, roads, coins","治理帝國的方法：總督、大道、錢幣"),
("Darius divides the empire into provinces under governors called satraps, each with a fixed tribute. He builds Persepolis, mints gold coins, digs a canal from the Nile to the Red Sea and improves the Royal Road from Susa to Sardis, about 2,500 km, which couriers cover in about nine days.","大流士把帝國劃為行省，由「總督」（satrap）治理，各有固定稅額。他興建波斯波利斯、鑄造金幣、開鑿尼羅河通紅海的運河，並整修蘇薩到薩第斯約 2,500 公里的御道，信差約九天就能跑完。"),
approx_=1,side=['persia'],who=['darius'],src=['darius','royalroad','persepolis','suez'],r=[rt('persia',["Royal couriers","王家信差"],'susa',(34.5,45.3),'arbela',(37.4,41.5),(38.5,38.5),(39.5,34.5),'gordium','sardis')],
works=[h(8,98,("Of the Persian couriers: neither snow nor rain nor heat nor darkness stops them. The line is carved on the main post office in New York.","談波斯信差：雪、雨、酷暑、黑夜都攔不住他們。這句話刻在紐約郵政總局的牆上。")),
h(3,89,("Persians joked that Darius was a shopkeeper, Cambyses a master and Cyrus a father.","波斯人打趣說：大流士是商人，岡比西斯是主子，居魯士是父親。"))])
E('scythia','darius',-513,'steppeS',("Darius chases the Scythians","大流士追擊斯基泰人"),
("Darius bridges the Bosporus with boats and marches into Europe, then over the Danube into today's Ukraine. The Scythian horsemen refuse battle, burn the grass and block the wells. He has to turn back, but Thrace stays Persian and Macedon becomes a vassal.","大流士用船搭浮橋跨過博斯普魯斯海峽進入歐洲，再渡多瑙河深入今日烏克蘭。斯基泰騎兵不肯決戰，一路燒草填井。他只好撤退，但色雷斯留在波斯手中，馬其頓也稱臣。"),
side=['persia','scythia'],who=['darius','idanth','miltiades'],src=['scythian','firstinv'],r=[rt('persia','darius','sardis',(40.2,28.5),'bosporus',(42.5,27.3),'danube','steppeS')],set=S('thrace macedonia','persia'),
works=[h(4,131,("The Scythians send a bird, a mouse, a frog and five arrows. Darius reads surrender; his adviser reads: unless you fly, burrow or swim away, our arrows will get you.","斯基泰人送來一隻鳥、一隻鼠、一隻蛙和五支箭。大流士以為是投降，謀士卻解讀：除非你們能飛天、鑽地、入水，否則難逃我們的箭。"))],
unc=["Almost everything about this campaign comes from Herodotus alone.","這次遠征的內容幾乎全靠希羅多德一家之言。"])

# ---------- 3. Greek wars ----------
E('naxos','greek',-499,'miletus',("Aristagoras starts the Ionian Revolt","阿里斯塔哥拉斯掀起愛奧尼亞起義"),
("Aristagoras, who runs Miletus for the Persians, talks them into attacking the island of Naxos. It fails. Afraid of being punished, he calls the Greek cities of Asia to rebel instead. The revolt opens fifty years of war between Greeks and Persians.","替波斯管理米利都的阿里斯塔哥拉斯，慫恿波斯攻打納克索斯島，結果失敗。他怕被追究，乾脆號召小亞細亞的希臘城邦造反。這場起義揭開了長達五十年的波希戰爭。"),
grp='ionrev',side=['ionia','persia'],who=['aristagoras','artaphernes'],src=['ionrev'],r=[rt('persia','aristagoras','miletus','naxos')],set=dict(S('ionia','ionia'),**S('macedonia','macedon')),
works=[h(5,35,("A secret message calling for revolt is tattooed on a slave's shaved head and sent once the hair has grown back.","一則要求起義的密信刺在奴隸剃光的頭皮上，等頭髮長回來才送出。"))],
unc=["Macedon's status between 499 and 492 is unclear.","馬其頓在前 499–492 年間的地位並不清楚。"])
E('sardis498','greek',-498,'sardis',("Athens helps burn Sardis","雅典參與火燒薩第斯"),
("Athens sends twenty ships and Eretria five. The Greeks march inland and burn Sardis, the Persian capital of the west, but are beaten near Ephesus on the way back. Athens goes home. Darius now has a reason to deal with Athens.","雅典派出二十艘船，埃雷特里亞派五艘。希臘人深入內陸，燒毀波斯在西方的首府薩第斯，回程卻在以弗所附近被擊潰。雅典撤兵回國，但大流士從此有了對付雅典的理由。"),
grp='ionrev',side=['ionia','athens','persia'],who=['aristagoras','artaphernes','darius'],src=['ionrev'],r=[rt('athens',["Athenians and Eretrians","雅典與埃雷特里亞援軍"],'athens','naxos','ephesus','sardis')],set=S('caria cyprus','ionia'),
works=[h(5,97,("Herodotus on the twenty ships Athens sent.","希羅多德評論雅典派出的二十艘船。"),("These ships were the beginning of troubles for both Greeks and foreigners.","這些船是希臘人與外邦人災禍的開端。")),
h(5,105,("Darius has a servant repeat this to him three times at every dinner.","大流士命僕人每次晚餐時對他說三遍。"),("Master, remember the Athenians.","主上，別忘了雅典人。"))])
E('lade','greek',-494,'lade',("Lade and the end of Miletus","拉德海戰與米利都的末日"),
("The rebels gather some 350 ships at the island of Lade, but the Samians sail off as the battle begins and the line collapses. The Persians take Miletus, kill or deport its people and end the revolt. Afterwards they are surprisingly mild, and even replace unpopular tyrants with democracies.","起義軍在拉德島集結約 350 艘船，但開戰時薩摩斯人臨陣脫逃，陣線瓦解。波斯攻下米利都，居民被殺或遭流放，起義告終。戰後的處置倒意外寬和，甚至撤換不得人心的僭主，改行民主。"),
grp='ionrev',side=['persia','ionia'],who=['artaphernes'],src=['lade','ionrev'],r=[rt('persia',["Phoenician fleet","腓尼基艦隊"],'cyprus_w',(36,30.5),(36.3,27.6),'lade'),rt('persia',["Persian army","波斯陸軍"],'sardis','miletus')],set=S('ionia caria cyprus','persia'),
works=[wk(("The Capture of Miletus (lost play)","《米利都的陷落》（已佚）"),("Phrynichus, c. 493 BC","弗里尼庫斯，約前 493 年"),("Herodotus says the Athenian audience burst into tears. The author was fined 1,000 drachmas and the play was banned.","希羅多德說，雅典觀眾看得放聲大哭，作者被罰一千德拉克馬，該劇從此禁演。"),H(6,21))],
unc=["Cyprus had already been retaken around 497 BC; the map returns it here with the rest.","賽普勒斯約在前 497 年就已收復，地圖為簡化在此一併標示。"])
E('mardonius492','greek',-492,'athos',("Mardonius loses a fleet at Mount Athos","馬多尼烏斯在阿索斯山折損艦隊"),
("Darius's son-in-law Mardonius brings Thrace and Macedon back under control. Then a storm smashes his fleet against the cliffs of Mount Athos and he turns back.","大流士的女婿馬多尼烏斯重新收服色雷斯與馬其頓，艦隊卻在阿索斯山外海遇上風暴，撞毀在懸崖下，只好折返。"),
grp='inv490',side=['persia','thrace'],who=['mardonius'],src=['firstinv'],r=[rt('persia','mardonius','abydos','doriscus',(41,24.2),'therma'),rt('persia',["Persian fleet","波斯艦隊"],'abydos',(40.6,25.4),'athos')],set=S('thrace macedonia','persia'),
works=[h(6,44,("Three hundred ships and over 20,000 men lost; some, he says, were eaten by sea beasts. The figures are surely exaggerated.","損失三百艘船、兩萬多人，還說有些人被海怪吃掉。數字顯然誇大。"))])
E('eretria','greek',-490,'eretria',("Datis crosses the Aegean and takes Eretria","達提斯橫渡愛琴海，攻下埃雷特里亞"),
("A new expedition sails straight across the islands. Naxos is burned. Eretria holds out for six days until two citizens open the gates; its people are deported to a village near Susa.","新的遠征軍直接橫越愛琴海諸島。納克索斯被焚，埃雷特里亞死守六天後，有人開門投降，居民被遷到蘇薩附近的村子。"),
grp='inv490',side=['persia','athens'],who=['datis','artaphernes'],src=['eretria','firstinv'],r=[rt('persia','datis',(36.9,34.5),(36,30.5),'samos','naxos','delos','eretria')])
E('marathon','greek',-490,'marathon',("Marathon","馬拉松戰役"),
("The Persians land at Marathon, about 40 km from Athens. Around 10,000 Athenians and 1,000 Plataeans charge across the plain, their wings close in on the Persian centre, and the invaders are chased into their ships. For Persia it is a failed raid. For Athens it is proof that the Great King can be beaten.","波斯軍在距雅典約 40 公里的馬拉松登陸。約一萬名雅典人與一千名普拉提亞人衝過平原，兩翼向波斯中軍包夾，把敵人趕回船上。對波斯而言只是一次失敗的突襲，對雅典卻證明了大王並非不可戰勝。"),
m_=9,grp='inv490',side=['athens','persia'],who=['miltiades','datis','artaphernes'],src=['marathon'],zoom=[.22,.3],units=[u(38.098,23.935,'athens',"Athenians and Plataeans","雅典與普拉提亞軍"),u(38.135,24.02,'persia',"Persian army and ships","波斯軍與艦隊")],
r=[rt('persia','datis','eretria',(38.22,24.1),(38.13,24.02)),rt('athens','miltiades','athens',(38.03,23.88),(38.098,23.935),(38.118,23.97))],
alt=tale(("The first marathon runner","第一個跑馬拉松的人"),("In the popular story Pheidippides runs from the battlefield to Athens, gasps 'We have won!' and drops dead. Herodotus, the earliest source, only has him run to Sparta before the battle to ask for help, about 240 km in two days. The victory run appears centuries later.","流傳的故事是，斐迪庇德斯從戰場一路跑回雅典，喊出「我們贏了！」就倒地身亡。最早的史料希羅多德只說他在戰前跑去斯巴達求援，兩天跑了約 240 公里。報捷一事要到幾百年後才出現。")),
works=[h(6,117,("The casualty count: 6,400 Persians and 192 Athenians. The Athenian number is trusted; the Persian one is debated.","傷亡數字：波斯 6,400 人、雅典 192 人。雅典的數字可信，波斯的則有爭議。")),
wk(("Pheidippides","《斐迪庇德斯》"),("Robert Browning, 1879","羅伯特·白朗寧，1879 年"),("This poem joined the two runs into one and inspired the 1896 Olympic marathon race.","這首詩把兩次奔跑合而為一，啟發了 1896 年奧運的馬拉松賽跑。"),'https://en.wikipedia.org/wiki/Pheidippides',("Rejoice, we conquer!","歡呼吧，我們勝利了！")),
wk(("Don Juan, 'The Isles of Greece'","《唐璜》〈哀希臘〉"),("Lord Byron, 1821","拜倫，1821 年"),("Marathon as a symbol of freedom, written when Greece was under Ottoman rule. The poem is well known in Chinese through early 20th-century translations.","寫於希臘受鄂圖曼統治之時，馬拉松成了自由的象徵。此詩在清末民初有多種中譯，華文讀者並不陌生。"),'https://en.wikipedia.org/wiki/Don_Juan_(poem)',("The mountains look on Marathon, / And Marathon looks on the sea","群山望著馬拉松，馬拉松望著海"))])
E('xerxesking','greek',-486,'persepolis',("Darius dies; Xerxes inherits two problems","大流士去世，薛西斯接手兩道難題"),
("Darius dies in 486 while preparing a second attack on Greece. Egypt has already revolted, and Babylon follows. His son Xerxes puts both down before turning west.","前 486 年大流士在籌備再征希臘時去世。埃及已先叛變，巴比倫也跟進。其子薛西斯先平定兩地，才轉向西方。"),
y2=-484,side=['persia','egypt'],who=['darius','xerxes','atossa'],src=['xerxes','darius'],r=[rt('persia','xerxes','susa','babylon',(35.2,39.5),'gaza','memphis')])
E('hellespont','greek',-480,'abydos',("Xerxes bridges the sea","薛西斯在海上架橋"),
("Xerxes gathers troops from the whole empire, digs a canal behind Mount Athos so his fleet can avoid the cape, and lashes hundreds of ships together into two bridges across the Hellespont (the Dardanelles). Modern estimates of his army run from about 120,000 to 300,000.","薛西斯徵集全帝國的軍隊，在阿索斯山後方開運河，讓艦隊避開海岬；又把數百艘船綁在一起，在赫勒斯滂（今達達尼爾海峽）架起兩道浮橋。現代估計他的兵力約 12 萬到 30 萬人。"),
grp='inv480',side=['persia','athens','sparta'],who=['xerxes','mardonius','artemisia'],src=['bridges','canal','secondinv'],r=[rt('persia','xerxes','sardis',(39.4,27.1),'abydos','doriscus',(41,24.2),'therma'),rt('persia',["Persian fleet","波斯艦隊"],'abydos',(40.7,25.3),(40.36,23.95),'therma')],
alt=tale(("Whipping the sea","鞭打大海"),("When a storm wrecks the first bridges, Xerxes has the water given 300 lashes and a pair of fetters thrown in, and the engineers beheaded. For Greek readers this showed a king who thought he ruled nature.","第一次搭的橋被風暴吹垮，薛西斯下令鞭打海水三百下、把一副腳鐐丟進海裡，並將工程負責人斬首。在希臘讀者眼中，這是一個自以為能號令自然的國王。")),
works=[h(7,35,("The words Xerxes orders spoken to the strait as it is whipped.","薛西斯命人邊鞭打邊對海峽說的話。"),("Xerxes the king will pass over you, whether you want it or not","不管你願不願意，薛西斯王都要從你身上過去")),
h(7,46,("Looking over his huge army, Xerxes weeps.","薛西斯望著浩蕩大軍，忽然落淚。"),("not one will be alive a hundred years from now","一百年後，這些人沒有一個還活著")),
h(7,186,("Herodotus counts over five million people with the army. Nobody believes this today.","希羅多德算出隨軍人數超過五百萬，今天沒有人相信。"))])
E('thermopylae','greek',-480,'thermopylae',("Thermopylae: the last stand","溫泉關：最後的死守"),
("About 7,000 Greeks under King Leonidas of Sparta block a narrow coastal pass. They hold for two days until a local man shows the Persians a mountain path. Leonidas sends most of the army away and dies there with 300 Spartans, 700 Thespians and others.","約七千名希臘人在斯巴達王列奧尼達率領下，堵住狹窄的濱海隘口。撐了兩天後，當地人向波斯軍透露山間小路。列奧尼達遣走大部分人馬，與三百名斯巴達人、七百名特斯皮亞人等一同戰死。"),
grp='inv480',side=['persia','sparta'],who=['xerxes','leonidas'],src=['thermopylae','secondinv'],zoom=[.5,.7],units=[u(38.8,22.545,'sparta',"Leonidas at the pass","列奧尼達守住隘口",1),u(38.85,22.42,'persia',"Persian camp","波斯大營")],
r=[rt('persia','xerxes','therma','thessaly_c',(38.95,22.4),(38.83,22.46)),rt('persia',["Hydarnes and the Immortals","敘達爾尼斯與「不死軍」"],(38.82,22.42),(38.75,22.47),(38.77,22.56))],set=S('thessaly boeotia','persia'),
works=[h(7,226,("Told that Persian arrows would hide the sun, the Spartan Dieneces is glad to fight in the shade.","有人說波斯的箭多到遮住太陽，斯巴達人狄耶涅克斯說那正好，可以在陰影下作戰。")),
h(7,228,("The epitaph on the battlefield, traditionally credited to Simonides.","立在戰場上的墓誌銘，傳統上認為出自詩人西蒙尼德斯。"),("Foreigner, go tell the Spartans that we lie here obedient to their commands.","過客啊，請告訴斯巴達人，我們遵從他們的命令，長眠於此。")),
wk(("300 (comic, 1998; film, 2006)","《300》漫畫（1998）與電影《300 壯士：斯巴達的逆襲》（2006）"),("Frank Miller; Zack Snyder","法蘭克·米勒；查克·史奈德"),("A stylised fantasy. It leaves out most of the other Greeks, and its monstrous Persians and god-king Xerxes have little to do with history.","高度風格化的奇想作品，略去大部分其他希臘人；怪物般的波斯軍與自稱神的薛西斯，和史實相去甚遠。"),'https://en.wikipedia.org/wiki/300_(film)')],
unc=["The coastline has moved several kilometres since then; in 480 BC the sea came close to the pass.","兩千多年來海岸線外移數公里，前 480 年時海水就在隘口旁。"])
E('artemisium','greek',-480,'artemisium',("Artemisium: the fleets test each other","阿提米西安海戰"),
("At the same time 271 Greek ships hold the strait north of Euboea. Storms destroy a large part of the Persian fleet, and three days of fighting end about even. When news comes that Thermopylae has fallen, the Greeks withdraw south.","同一時間，271 艘希臘戰船守在優卑亞島北端的海峽。風暴摧毀了大批波斯船隻，三天海戰大致打平。溫泉關失守的消息傳來後，希臘艦隊南撤。"),
grp='inv480',side=['persia','athens'],who=['themistocles','xerxes'],src=['artemisium'],r=[rt('persia',["Persian fleet","波斯艦隊"],'therma',(39.9,23.2),(39.2,23.4),'artemisium'),rt('athens','themistocles','artemisium',(38.7,23.1),(38.42,23.6),(38.0,24.15),(37.62,24.0),'salamis')])
E('athens480','greek',-480,'athens',("Athens burns","雅典陷入火海"),
("The Athenians evacuate their city. The Persians storm the Acropolis and burn its temples, in return for Sardis. A century and a half later Alexander will use this fire to justify his own war.","雅典人棄城撤離。波斯軍攻上衛城，焚毀神廟，算是報了薩第斯之仇。一百五十年後，亞歷山大將以這場火為自己的東征找理由。"),
m_=9,grp='inv480',side=['persia','athens'],who=['xerxes','themistocles'],src=['secondinv','salamis'],r=[rt('persia','xerxes','thermopylae','delphi_e','thebesC','athens')],set=S('attica','persia'),
works=[h(7,141,("Delphi had promised that a 'wooden wall' would save Athens. Some took it to mean a fence on the Acropolis; Themistocles said it meant ships.","德爾斐神諭說「木牆」會拯救雅典。有人以為是衛城的木柵，地米斯托克利則說是指戰船。"))])
E('salamis','greek',-480,'salamis',("Salamis: trapped in the straits","薩拉米斯海戰：困在海峽裡"),
("Themistocles lures the larger Persian fleet into the narrow strait by a false message that the Greeks are about to flee. Crowded together, the Persian ships cannot manoeuvre and are rammed. Xerxes watches from the shore, then goes home with much of his army.","地米斯托克利送出假情報，說希臘人準備逃跑，把數量佔優的波斯艦隊誘入狹窄海峽。波斯船擠成一團，無法轉身，接連被撞沉。薛西斯在岸上目睹全程，隨後帶著大半軍隊回國。"),
m_=9,grp='inv480',side=['athens','sparta','persia'],who=['themistocles','xerxes','artemisia'],src=['salamis'],zoom=[.16,.22],units=[u(37.965,23.535,'athens',"Greek fleet","希臘艦隊"),u(37.925,23.6,'persia',"Persian fleet","波斯艦隊")],
r=[rt('persia','artemisia',(37.92,23.66),(37.925,23.6),'salamis'),rt('athens','themistocles',(37.968,23.53),'salamis')],
works=[wk(("The Persians (472 BC), lines 402–405","《波斯人》（前 472 年）第 402–405 行"),("Aeschylus, who fought in the war","艾斯奇勒斯，曾親身參戰"),("The oldest Greek play we have. It tells the battle from the Persian side, with Queen Atossa hearing the news at Susa.","現存最早的希臘戲劇，從波斯人的角度寫這一戰：王太后阿托莎在蘇薩聽取敗報。"),HOP+'0012',("On, you men of Hellas! Free your native land.","前進吧，希臘的男兒！解放你們的祖國。")),
h(8,88,("Queen Artemisia escapes by ramming a ship of her own side. Xerxes thinks she has sunk an enemy.","女王阿爾特米西亞為了脫身，撞沉自己人的船。薛西斯還以為她擊沉了敵艦。"),("My men have become women, and my women men.","我的男人成了女人，女人倒成了男人。"))])
E('plataea','greek',-479,'plataea',("Plataea: the invasion ends","普拉提亞戰役：入侵終結"),
("Mardonius stays behind with a picked army. After eleven days of waiting, the Greeks try to shift position at night and he attacks, thinking they are running away. The Spartans turn, kill him, and his army falls apart.","馬多尼烏斯率精兵留守。對峙十一天後，希臘軍夜間移防，他以為對方逃跑而出擊。斯巴達人回身迎戰，將他擊斃，波斯軍隨之崩潰。"),
m_=8,grp='inv480',side=['sparta','athens','persia'],who=['pausanias','mardonius'],src=['plataea'],r=[rt('sparta','pausanias','corinth',(38.1,23.45),'plataea'),rt('persia','mardonius','athens',(38.28,23.65),'plataea')],
set=dict(attica='athens',boeotia='thebes',thessaly='greeks',macedonia='macedon',thrace='thrace'),
works=[h(9,82,("Pausanias has a Persian royal dinner and a plain Spartan one served side by side, and laughs: with all this, they came to rob us of our poverty.","保薩尼亞斯把波斯宮廷宴席與斯巴達粗食並排擺出，笑說：有這等享受的人，竟來搶我們這點窮酸東西。"))])
E('mycale','greek',-479,'mycale',("Mycale: Ionia breaks free","米卡勒戰役：愛奧尼亞脫離波斯"),
("At about the same time a Greek fleet lands on the coast of Asia and destroys the beached Persian ships. The Ionian cities revolt again. In 478 Athens forms a league of Aegean cities, the Delian League, to carry on the war.","大約同時，希臘艦隊在小亞細亞登陸，摧毀拉上岸的波斯船隻，愛奧尼亞各城再度起義。前 478 年，雅典聯合愛琴海各城組成「提洛同盟」，繼續對波斯作戰。"),
m_=8,grp='inv480',side=['athens','sparta','persia'],who=['xerxes'],src=['mycale','delian'],r=[rt('athens',["Leotychides and Xanthippus","列奧提奇達斯與贊提帕斯"],'delos','samos','mycale')],set=S('ionia','athens'),
works=[h(9,100,("A rumour of the victory at Plataea reaches the Greeks at Mycale on the very same day.","普拉提亞獲勝的傳聞，竟在同一天傳到米卡勒的希臘軍中。"))])
E('esther','greek',-479,'susa',("Esther, a Jewish queen at Susa","以斯帖：蘇薩宮中的猶太王后"),
("The Bible's Book of Esther is set in Xerxes' palace at Susa (he is called Ahasuerus, 亞哈隨魯). The minister Haman plans to kill all Jews in the empire, and Queen Esther risks her life to stop him. The Jewish festival of Purim celebrates this.","《聖經．以斯帖記》以薛西斯在蘇薩的王宮為舞台（書中稱他「亞哈隨魯」）。大臣哈曼計畫殺盡全國的猶太人，王后以斯帖冒死求情阻止。猶太人的普珥節就是紀念此事。"),
approx_=1,trad='tale',side=['persia'],who=['esther','xerxes'],src=['esther','xerxes'],
works=[bib(("Esther 4:14","《以斯帖記》4:14"),'https://en.wikipedia.org/wiki/Book_of_Esther',("Her cousin Mordecai urges Esther to act.","堂兄末底改勸以斯帖挺身而出。"),("who knoweth whether thou art come to the kingdom for such a time as this?","焉知你得了王后的位分，不是為現今的機會嗎？"))],
unc=["Most scholars read Esther as a historical novella. The date follows the book's own 'seventh year' of the king.","多數學者把它視為歷史小說。年份依書中所說「王第七年」推算。"])
E('eurymedon','greek',-466,'eurymedon',("Eurymedon: Athens strikes back","歐律墨冬河之戰：雅典反攻"),
("The Athenian admiral Cimon destroys a Persian fleet and army on the same day on the south coast of Turkey. Persia gives up trying to recover the Aegean for a generation.","雅典統帥客蒙在今土耳其南岸，一天之內連破波斯海軍與陸軍。此後整整一代人的時間，波斯不再試圖奪回愛琴海。"),
approx_=1,side=['athens','persia'],who=['cimon'],src=['eurymedon','delian'],r=[rt('athens','cimon','athens','naxos',(36.6,27.3),(36.2,29.5),'eurymedon')],set=S('caria','athens'),
unc=["469 or 466 BC.","前 469 年或 466 年。"])
E('xerxesdeath','greek',-465,'persepolis',("Xerxes is murdered; an old enemy arrives","薛西斯遇刺，老敵人上門"),
("Xerxes is killed in a palace plot led by the guard commander Artabanus. His son Artaxerxes I takes over. Themistocles, the victor of Salamis, has been driven out of Athens and now asks Persia for shelter. The king makes him governor of Magnesia.","薛西斯死於侍衛長阿爾塔巴努斯主導的宮廷陰謀，其子阿爾塔薛西斯一世繼位。薩拉米斯的功臣地米斯托克利遭雅典放逐，竟來投奔波斯，國王讓他管理馬格尼西亞。"),
m_=8,side=['persia'],who=['xerxes','artax1','themistocles'],src=['xerxes','artax1'],r=[rt('athens','themistocles','ephesus','magnesia','sardis',(38.5,38.5),'susa')],
works=[wk(("History of the Peloponnesian War 1.138","《伯羅奔尼撒戰爭史》卷一第 138 章"),("Thucydides, late 5th c. BC","修昔底德，西元前 5 世紀末"),("Themistocles learns Persian in a year and rises higher at court than any Greek before him.","地米斯托克利花一年學會波斯語，在宮中的地位超過以往任何希臘人。"),HOP+'0200%3Abook%3D1%3Achapter%3D138')])
E('inaros','greek',-460,'memphis',("Egypt rebels, and Athens joins in","埃及起義，雅典助陣"),
("The Libyan prince Inaros drives the Persians out of the Delta with the help of an Athenian fleet, and they besiege Memphis. In 454 the Persian general Megabyzus destroys the expedition. It is one of Athens' worst disasters.","利比亞王子伊納羅斯在雅典艦隊協助下，把波斯人趕出三角洲，圍攻孟斐斯。前 454 年波斯將領美加比佐斯殲滅遠征軍，是雅典最慘重的失敗之一。"),
y2=-454,side=['persia','egypt','athens'],who=['inaros','megabyzus','artax1'],src=['inaros','artax1','delian'],r=[rt('athens',["Athenian fleet","雅典艦隊"],'athens',(36,25.8),(34.5,32),(31.7,30.6),'memphis'),rt('persia','megabyzus','susa','babylon',(35.2,39.5),'gaza','memphis')],
works=[wk(("History of the Peloponnesian War 1.110","《伯羅奔尼撒戰爭史》卷一第 110 章"),("Thucydides","修昔底德"),("After six years of war, few out of many made it home, walking through Libya to Cyrene.","苦戰六年，去時人多、生還者少，倖存者徒步穿過利比亞才到昔蘭尼。"),HOP+'0200%3Abook%3D1%3Achapter%3D110')])
E('callias','greek',-449,'kition',("The long war fades out","長年戰爭落幕"),
("Cimon dies besieging Kition in Cyprus. Athens wins one last battle and leaves. Later writers speak of a treaty, the Peace of Callias: Persian forces stay away from the Aegean coast, and Athens leaves Cyprus and Egypt alone.","客蒙圍攻賽普勒斯的基提翁時去世，雅典打贏最後一仗後撤離。後世作家說雙方訂有「卡利阿斯和約」：波斯軍不靠近愛琴海沿岸，雅典也不再插手賽普勒斯與埃及。"),
approx_=1,side=['athens','persia'],who=['cimon','artax1'],src=['callias','delian'],r=[rt('athens','cimon','athens',(36.6,27.3),(35.6,31.5),'kition')],
unc=["Whether a formal treaty was ever signed has been debated since antiquity.","究竟有沒有簽過正式和約，從古代就爭論到現在。"])

# ---------- 4. Between ----------
E('sparta412','middle',-412,'sardis',("Persian gold decides a Greek war","波斯黃金左右希臘內戰"),
("Athens and Sparta are fighting each other in the Peloponnesian War. Darius II, through his satrap Tissaphernes, pays for a Spartan fleet in return for the Greek cities of Asia. In 404 Athens surrenders. Persia gets more with money than Xerxes did with armies.","雅典與斯巴達正在打伯羅奔尼撒戰爭。大流士二世透過總督提薩弗涅斯資助斯巴達建艦隊，條件是取回小亞細亞的希臘城邦。前 404 年雅典投降。波斯用錢得到的，比薛西斯用大軍得到的還多。"),
side=['persia','sparta','athens'],who=['darius2','tissaphernes'],src=['darius2'],r=[rt('sparta',["Spartan fleet","斯巴達艦隊"],'spartaC',(36.4,23.1),(36.7,25.2),'miletus')],set=dict(caria='persia',ionia='sparta'),
works=[wk(("History of the Peloponnesian War 8.18","《伯羅奔尼撒戰爭史》卷八第 18 章"),("Thucydides","修昔底德"),("He copies out the text of the treaty between Sparta and the Great King.","書中直接抄錄斯巴達與波斯大王的條約全文。"),HOP+'0200%3Abook%3D8%3Achapter%3D18')],
unc=["Ionia was contested among Sparta, Athens and Persia in these years; the map simplifies.","這幾年愛奧尼亞由斯巴達、雅典、波斯三方爭奪，地圖只能簡化。"])
E('egypt404','middle',-404,'sais',("Egypt breaks away for sixty years","埃及脫離波斯六十年"),
("As Darius II dies, Amyrtaeus of Sais makes himself pharaoh. Egypt stays independent for about sixty years, and several Persian attempts to take it back fail.","大流士二世去世之際，塞易斯的阿米爾塔尼烏斯自立為法老。埃及此後獨立約六十年，波斯幾度出兵都無功而返。"),
side=['egypt','persia'],who=['amyrtaeus','darius2','artax2'],src=['amyrtaeus'],set=dict(egypt='egypt',cyrene='greeks',hindush='india',gandhara='india',chorasmia='east'),
unc=["Cyrene, Chorasmia and the Indus lands slipped away at unknown dates in the 5th–4th centuries; the map groups them here.","昔蘭尼、花剌子模與印度河流域何時脫離波斯並不清楚，約在前 5–4 世紀，地圖統一標在此處。"])
E('cunaxa','middle',-401,'cunaxa',("Cunaxa: brother against brother","庫納克薩之戰：兄弟爭位"),
("Cyrus the Younger, satrap in the west, hires over 10,000 Greek soldiers and marches on his brother, King Artaxerxes II. Near Babylon the Greeks win their side of the field, but Cyrus charges at the king in person and is killed. His army has won a battle and lost its reason to be there.","西部總督小居魯士雇用一萬多名希臘傭兵，向兄長阿爾塔薛西斯二世進軍。兩軍在巴比倫附近交戰，希臘人在自己這一側獲勝，小居魯士卻親自衝向國王而戰死。這支軍隊打了勝仗，卻失去了出征的理由。"),
m_=9,d_=3,grp='tenk',side=['persia','cyrusy'],who=['cyrusy','artax2','tissaphernes','xenophon'],src=['cunaxa','tenk'],r=[rt('cyrusy','cyrusy','sardis',(38,30.2),(37.6,33.5),(36.95,34.9),(36.3,37),(35.6,39.5),'cunaxa'),rt('persia','artax2','ecbatana','babylon','cunaxa')],
works=[wk(("Anabasis 1.8","《長征記》卷一第 8 章"),("Xenophon, who was there","色諾芬，親歷者"),("Cyrus spots the king, loses control and charges.","小居魯士一看到國王就失去自制，衝了過去。"),HOP+'0202%3Abook%3D1%3Achapter%3D8',("I see the man","我看見那個人了")),
wk(("Life of Artaxerxes 10–11","《阿爾塔薛西斯傳》第 10–11 章"),("Plutarch, using Ctesias","普魯塔克，引用克特西亞斯"),("The king's Greek doctor, Ctesias, was also on the field, and gives a longer and messier death scene.","國王的希臘御醫克特西亞斯當時也在場，他筆下的死亡場面更長也更狼狽。"),'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Plutarch/Lives/Artaxerxes*.html')])
E('tenk','middle',-401,'theches',("The Ten Thousand walk home","萬人軍徒步返鄉"),
("The Persians invite the Greek generals to talks and kill them. The soldiers elect new leaders, including a young Athenian named Xenophon, and fight their way north through Kurdistan and the snows of Armenia until they see the Black Sea.","波斯人邀希臘將領談判，趁機將他們殺害。士兵另選領袖，其中有年輕的雅典人色諾芬。他們一路打過庫德斯坦、踏過亞美尼亞的大雪，終於望見黑海。"),
y2=-400,grp='tenk',side=['cyrusy','persia'],who=['xenophon','tissaphernes'],src=['tenk'],r=[rt('cyrusy','xenophon','cunaxa',(34.7,43.7),(36.3,43.1),(37.4,42.3),(38.8,42),(39.9,41.6),'theches','trapezus')],
works=[wk(("Anabasis 4.7","《長征記》卷四第 7 章"),("Xenophon","色諾芬"),("The shout from the front of the column as they reach the ridge. One of the most famous cries in Greek literature: Thalatta! Thalatta!","隊伍前頭登上山脊時傳來的呼喊，是希臘文學中最有名的一聲：Thalatta! Thalatta!"),HOP+'0202%3Abook%3D4%3Achapter%3D7',("The Sea! The Sea!","海！是海！"))])
E('kingspeace','middle',-386,'sardis',("The King's Peace","大王和約"),
("After more wars among the Greeks, the Spartan Antalcidas negotiates a settlement dictated by Artaxerxes II. The Greek cities of Asia and Cyprus belong to the king; all other Greek cities are to be independent. A century after Marathon, Persia is the referee of Greece.","希臘各城又打了多年之後，斯巴達人安塔爾基達斯談成一份由阿爾塔薛西斯二世主導的和約：小亞細亞的希臘城邦與賽普勒斯歸波斯，其餘希臘城邦各自獨立。馬拉松之後一百年，波斯反而成了希臘的裁判。"),
approx_=1,side=['persia','sparta'],who=['antalcidas','artax2'],src=['kingspeace'],r=[rt('sparta','antalcidas','spartaC',(37.2,25),'ephesus','sardis',(38.5,38.5),'susa')],set=S('ionia','persia'),
works=[wk(("Hellenica 5.1.31","《希臘史》卷五第 1 章"),("Xenophon","色諾芬"),("The treaty opens like an order, not an agreement.","和約開頭就像下命令，而不是商議。"),'https://cts.perseids.org/read/greekLit/tlg0032/tlg001/perseus-eng2/5.1.30-5.1.36',("King Artaxerxes thinks it just that the cities in Asia should belong to him","阿爾塔薛西斯王認為，亞洲各城理應歸他所有")),
wk(("Life of Artaxerxes 21","《阿爾塔薛西斯傳》第 21 章"),("Plutarch","普魯塔克"),("Plutarch calls it a mockery and betrayal of Greece.","普魯塔克說這是對希臘的嘲弄與出賣。"),'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Plutarch/Lives/Artaxerxes*.html')],
unc=["Dated 387 or 386 BC.","年代為前 387 或 386 年。"])
E('satraps','middle',-370,'dascylium',("The satraps' revolt","總督叛變"),
("In the west several governors rebel one after another: Datames, Ariobarzanes, Orontes, Mausolus. They do not trust each other and are bought off, betrayed or pardoned. The empire holds, but its weakness is visible.","西部幾位總督接連叛變：達塔美斯、阿里奧巴爾扎內斯、奧龍特斯、摩索拉斯。他們彼此猜忌，最後不是被收買、出賣，就是獲得赦免。帝國撐住了，但弱點也露了出來。"),
y2=-360,approx_=1,side=['satraps','persia'],who=['datames','artax2'],src=['satraps'],set=S('cappadocia hphrygia caria armenia','satraps'),
works=[wk(("Datames","《達塔美斯傳》"),("Cornelius Nepos, 1st c. BC","奈波斯，西元前 1 世紀"),("Nepos admires Datames as one of the cleverest non-Greek commanders. He is finally murdered by a man who pretended to be his friend.","奈波斯推崇達塔美斯是最機智的外邦將領之一。他最後死於假意結交的人之手。"),'https://en.wikipedia.org/wiki/Datames')],
unc=["How coordinated the revolt was, and exactly which areas were lost, is unclear.","各地是否真的聯手、究竟丟了哪些地方，都不清楚。"])
E('egypt343','middle',-343,'pelusium',("Artaxerxes III takes Egypt back","阿爾塔薛西斯三世奪回埃及"),
("A hard and energetic king restores order. He crushes a revolt at Sidon, then invades Egypt with Greek mercenaries on his side. Nectanebo II, the last native pharaoh, flees south. The empire looks as strong as ever.","這位強硬的國王重整秩序，先鎮壓西頓叛亂，再帶著希臘傭兵攻入埃及。最後一位本土法老內克塔內布二世南逃。帝國看來又強盛如昔。"),
approx_=1,side=['persia','egypt'],who=['artax3','nectanebo','bagoas'],src=['artax3'],r=[rt('persia','artax3','babylon',(35.2,39.5),(34.6,36.6),'sidon','gaza','pelusium','memphis')],set=S('egypt cappadocia hphrygia caria armenia','persia'),
works=[wk(("Alexander Romance","《亞歷山大傳奇》"),("Anonymous, 3rd c. AD or earlier","佚名，西元 3 世紀或更早"),("Nectanebo flees to Macedon as a magician and secretly fathers Alexander, so Egypt could claim the conqueror as its own.","內克塔內布化身術士逃到馬其頓，成了亞歷山大的生父。這樣一來，埃及就能把征服者當成自己人。"),'https://en.wikipedia.org/wiki/Alexander_Romance')],
unc=["Dates between 343 and 340 are given. The western satrapies had returned to obedience by the 350s.","年代有前 343 至 340 年等說法。西部各省約在前 350 年代就已歸順。"])
E('poison338','middle',-338,'susa',("Poison in the palace, a rival in the west","宮中下毒，西方崛起"),
("The court eunuch Bagoas poisons Artaxerxes III and later his son, then puts a distant cousin on the throne: Darius III, who makes Bagoas drink his own poison. Meanwhile Philip II of Macedon defeats Athens and Thebes at Chaeronea and plans to invade Persia. He is assassinated in 336, leaving the army to his 20-year-old son Alexander.","宦官巴戈阿斯毒死阿爾塔薛西斯三世，後來又毒死繼位的王子，改立遠親大流士三世；大流士三世反過來逼他喝下毒藥。同時，馬其頓的腓力二世在喀羅尼亞擊敗雅典與底比斯，準備東征。前 336 年他遇刺身亡，把軍隊留給二十歲的兒子亞歷山大。"),
y2=-336,side=['macedon','persia'],who=['bagoas','artax3','darius3','philip','alexander'],src=['artax3','darius3','philip'],r=[rt('macedon','philip','pella','thessaly_c','chaeronea')],set=S('thessaly boeotia attica thrace','macedon'),
works=[wk(("Library of History 17.5","《歷史叢書》卷十七第 5 章"),("Diodorus Siculus, 1st c. BC","狄奧多羅斯，西元前 1 世紀"),("The main source for the poisonings, written about three centuries later.","毒殺故事的主要出處，成書約在三百年之後。"),'https://en.wikipedia.org/wiki/Artaxerxes_III')])

# ---------- 5. Alexander ----------
E('granicus','alex',-334,'granicus',("Granicus: Alexander lands in Asia","格拉尼庫斯河之戰：亞歷山大登陸亞洲"),
("Alexander crosses the Hellespont with about 40,000 men. The local satraps meet him at the river Granicus. He leads the cavalry across himself and is almost killed: Cleitus cuts off the arm of a Persian about to strike him. Sardis surrenders without a fight.","亞歷山大率約四萬人渡過赫勒斯滂。當地總督在格拉尼庫斯河迎戰。他親自帶騎兵衝過河，險些喪命，幸好克雷圖斯砍斷了正要劈向他的波斯人手臂。隨後薩第斯不戰而降。"),
m_=5,grp='alexwest',side=['macedon','persia'],who=['alexander','parmenion','memnon'],src=['granicus'],r=[rt('macedon','alexander','pella',(41,24.2),'doriscus','abydos','granicus','sardis')],set=S('hphrygia lydia','macedon'),
works=[pl(16,("Plutarch tells how Alexander, easy to spot by the white plumes on his helmet, is nearly killed.","普魯塔克寫亞歷山大頭盔上插著醒目白羽，成為眾矢之的，差點送命。"))])
E('halic','alex',-334,'halicarnassus',("The siege of Halicarnassus","圍攻哈利卡那索斯"),
("Alexander takes the Greek cities of the coast. At Halicarnassus Memnon, a Greek general serving Persia, holds out hard, then burns the city and escapes by sea. Memnon plans to carry the war to Greece, but he falls ill and dies the next year.","亞歷山大沿岸收服希臘城邦。在哈利卡那索斯，為波斯效力的希臘將領門農頑強抵抗，最後焚城由海路撤走。他原打算把戰火帶回希臘，隔年卻病死。"),
grp='alexwest',side=['macedon','persia'],who=['alexander','memnon'],src=['halic'],r=[rt('macedon','alexander','sardis','ephesus','miletus','halicarnassus',(36.4,29.5),(36.9,30.8))],set=S('ionia caria','macedon'))
E('gordium','alex',-333,'gordium',("The Gordian Knot","戈爾迪之結"),
("Alexander spends the spring at Gordium in central Turkey, gathering reinforcements before he marches south to the Mediterranean.","亞歷山大春天停留在今土耳其中部的戈爾迪翁，等援軍到齊後再南下地中海岸。"),
grp='alexwest',side=['macedon'],who=['alexander'],src=['gordian'],r=[rt('macedon','alexander',(36.9,30.8),(38.2,30.4),'gordium')],set=S('phrygia','macedon'),
alt=tale(("Cut it","一劍斬斷"),("An old ox-cart in the town is tied with a knot nobody can undo, and whoever does will rule Asia. Alexander slices it with his sword. 'Cutting the Gordian knot' still means solving a hard problem by a bold shortcut.","城裡有輛古老牛車，繫著無人能解的繩結，傳說解開的人將統治亞洲。亞歷山大拔劍一斬。英文「斬斷戈爾迪之結」至今仍指用果斷的方法解決難題，近似「快刀斬亂麻」。")),
works=[pl(18,("Most writers say he cut it, but Aristobulus, who was with him, says he simply pulled out the pin that held the knot.","多數作家說他一劍斬斷，但隨行的阿里斯托布魯斯說，他只是抽出固定繩結的木釘。"))])
E('issus','alex',-333,'issus',("Issus: Darius runs","伊蘇斯之戰：大流士敗逃"),
("Darius III leads his army in person and gets behind Alexander, but on ground too narrow to use his numbers. Alexander breaks through and heads straight for him. Darius flees, leaving his mother, wife and children behind.","大流士三世親征，繞到亞歷山大背後，戰場卻太狹窄，兵力優勢施展不開。亞歷山大突破防線直取大流士。大流士逃走，把母親、妻子與孩子都丟下了。"),
m_=11,d_=5,grp='alexwest',side=['macedon','persia'],who=['alexander','darius3','parmenion'],src=['issus'],r=[rt('macedon','alexander','gordium',(38.6,34),(37,34.9),(36.6,36.15),'issus'),rt('persia','darius3','babylon',(35.3,39.5),(36.6,37),(37.1,36.4),'issus')],set=S('cilicia','macedon'),
works=[pl(21,("Alexander treats the royal women with respect, which Plutarch counts a greater honour to him than the victory.","亞歷山大以禮對待被俘的王室女眷，普魯塔克認為這比戰勝更值得稱道。")),
wk(("Alexander Mosaic, Pompeii","龐貝《亞歷山大鑲嵌畫》"),("Unknown, c. 100 BC, after a Greek painting","佚名，約前 100 年，仿希臘畫作"),("The most famous picture of the two kings face to face. It may show Issus or Gaugamela.","描繪兩王對峙最有名的作品，畫的可能是伊蘇斯，也可能是高加米拉。"),'https://en.wikipedia.org/wiki/Alexander_Mosaic')])
E('tyre','alex',-332,'tyre',("Seven months at Tyre","圍攻泰爾七個月"),
("Alexander goes down the coast to take the ports of the Persian navy. Tyre, on an island, refuses him. He builds a causeway out to it, storms the city after seven months and sells some 30,000 people into slavery. The causeway silted up, and Tyre has been joined to the mainland ever since.","亞歷山大沿岸南下，要奪取波斯海軍的港口。島城泰爾拒絕開門，他就填海築堤，七個月後攻破，約三萬人被賣為奴。堤道後來淤積成陸，泰爾從此與大陸相連。"),
m_=7,grp='alexwest',side=['macedon','persia'],who=['alexander'],src=['tyre'],r=[rt('macedon','alexander','issus',(34.8,36),'sidon','tyre')],set=S('syria cyprus','macedon'),
works=[pl(29,("Darius offers 10,000 talents, all land west of the Euphrates and a daughter in marriage. 'If I were Alexander, I would accept,' says Parmenion. 'So would I, if I were Parmenion,' says Alexander.","大流士願付一萬塔蘭特、割讓幼發拉底河以西、並嫁女求和。帕曼紐說：「我若是亞歷山大，就會答應。」亞歷山大回答：「我若是帕曼紐，也會答應。」"))])
E('egypt332','alex',-332,'siwa',("Pharaoh Alexander","法老亞歷山大"),
("After a siege at Gaza, Egypt opens its gates without a fight. Alexander is received as pharaoh, founds Alexandria, and rides into the desert to the oracle of Amun at Siwa.","攻下加薩後，埃及不戰而降。亞歷山大被奉為法老，建立亞歷山卓城，並深入沙漠前往錫瓦的阿蒙神諭所。"),
y2=-331,grp='alexwest',side=['macedon','persia'],who=['alexander'],src=['gaza','alexander'],r=[rt('macedon','alexander','tyre','gaza','pelusium','memphis','alexandria',(31.3,27.2),'siwa')],set=S('judah egypt cyrene','macedon'),
works=[pl(26,("Homer appears in a dream and points him to the site of Alexandria. Birds eat the barley meal used to mark out the streets; the seers call it a good sign.","荷馬在夢中指點他亞歷山卓的位置。用來畫街道的大麥粉被鳥吃光，占卜師卻說是吉兆。")),
pl(27,("The priest meant to say 'my son' but slipped, and it came out as 'son of Zeus'.","祭司本想說「我的孩子」，卻一時口誤，聽起來變成「宙斯之子」。"))])
E('gaugamela','alex',-331,'gaugamela',("Gaugamela: the deciding battle","高加米拉之戰：決定性的一役"),
("Darius picks a wide plain in northern Iraq and levels it for his scythed chariots. Alexander, with about 47,000 men against a far larger army, draws the Persian cavalry outwards and charges through the gap at Darius. The king flees again. The empire's main army is gone.","大流士選在今伊拉克北部的開闊平原，還為鐮刀戰車整平地面。亞歷山大約四萬七千人，面對遠多於己的敵軍，他先把波斯騎兵引向外側，再從缺口直衝大流士。國王再度逃走，帝國主力就此瓦解。"),
m_=10,d_=1,grp='alexeast',side=['macedon','persia'],who=['alexander','darius3','parmenion','bessus'],src=['gaugamela'],zoom=[.5,.7],units=[u(36.49,43.4,'macedon',"Alexander's right wing","亞歷山大的右翼"),u(36.6,43.52,'persia',"Darius's centre","大流士的中軍",1)],
r=[rt('macedon','alexander','tyre',(35.9,38),(36.9,41),(36.6,43.1),(36.55,43.45)),rt('persia','darius3','babylon','arbela','gaugamela'),rt('persia','darius3','gaugamela','arbela',(35.6,46.5),'ecbatana')],set=S('assyria','macedon'),
works=[pl(33,("Darius's chariot is stuck among the bodies. He mounts a mare and rides away.","大流士的戰車被屍體卡住，他跳上一匹母馬逃走。")),pl(31,("Parmenion advises attacking by night. Alexander answers that he will not steal his victory.","帕曼紐建議夜襲，亞歷山大回答：我不偷取勝利。"))])
E('babylon331','alex',-331,'babylon',("Babylon and Susa open their gates","巴比倫與蘇薩開城"),
("Babylon welcomes Alexander as it had once welcomed Cyrus. He keeps the Persian satrap Mazaeus in office. At Susa he takes an enormous treasure.","巴比倫像當年迎接居魯士一樣迎接亞歷山大。他讓波斯總督馬扎亞斯留任，又在蘇薩接收了龐大的國庫。"),
m_=10,grp='alexeast',side=['macedon'],who=['alexander'],src=['wars','alexander'],r=[rt('macedon','alexander','arbela',(34.5,44),'babylon','susa')],set=S('babylonia elam','macedon'))
E('gate','alex',-330,'gate',("The Persian Gate","波斯門之戰"),
("In a snowy mountain pass Ariobarzanes holds up Alexander for about a month, a kind of Persian Thermopylae. As at Thermopylae, someone shows the attackers a way round.","在積雪的山口，阿里奧巴爾扎內斯擋住亞歷山大約一個月，堪稱波斯版的溫泉關。結局也像溫泉關：有人替進攻的一方指出了繞道的小路。"),
m_=1,grp='alexeast',side=['macedon','persia'],who=['alexander','ariobarzanes'],src=['persiangate'],r=[rt('macedon','alexander','susa',(31.2,49.6),'gate','persepolis')],set=S('persis','macedon'),
works=[pl(37,("The guide was half Lycian, fulfilling an old prophecy that a 'lykos' (wolf) would lead Alexander into Persia.","帶路的人有一半呂基亞血統，正好應驗舊日預言：會有一隻「狼」（lykos）領亞歷山大進入波斯。"))])
E('persepolis','alex',-330,'persepolis',("Persepolis burns","火燒波斯波利斯"),
("Alexander's men loot the ceremonial capital, and after some months the palaces go up in flames. Was it policy or an accident of drink? The sources disagree. The columns still stand in the desert today, and the fire baked thousands of clay tablets that now tell us how the empire worked.","士兵洗劫了這座典禮之都，幾個月後宮殿付之一炬。究竟是政策還是酒後失控，史料說法不一。石柱至今仍矗立原地；大火還把數千塊泥板燒硬保存下來，讓我們得知帝國如何運作。"),
m_=5,grp='alexeast',side=['macedon'],who=['alexander','parmenion'],src=['persepolis'],
alt=tale(("Thaïs and the torch","泰依絲與火把"),("At a drunken party Thaïs, an Athenian courtesan, says it would be sweet for women to burn the house of the man who burned Athens. Alexander leads the way with a torch.","酒宴正酣，雅典名妓泰依絲說，若能由女子親手燒掉焚毀雅典之人的宮殿，該有多痛快。亞歷山大便舉著火把帶頭前往。")),
works=[pl(38,("Plutarch gives the Thaïs story, adds that some call it planned, and says everyone agrees Alexander soon regretted it and ordered the fire put out.","普魯塔克寫了泰依絲的故事，也提到有人說是預謀，並說眾人都同意亞歷山大很快就後悔，下令滅火。")),
ar(3,18,("Arrian has no Thaïs. It was deliberate revenge for Athens, against Parmenion's advice, and Arrian thinks it was unwise.","阿里安沒提泰依絲。他說這是為雅典報仇的刻意之舉，帕曼紐曾經勸阻，而阿里安自己也認為不智。"),("he wished to take vengeance on the Persians","他想向波斯人復仇"))])
E('dariusdeath','alex',-330,'hecatom',("Darius III is murdered","大流士三世遇害"),
("Alexander chases Darius across northern Iran. Darius's own satrap Bessus arrests him, stabs him and leaves him to die in a wagon, then calls himself king. Alexander gives Darius a royal burial and now poses as his avenger and heir. The line of Cyrus and Darius is over.","亞歷山大一路追過伊朗北部。大流士的部下、總督貝蘇斯將他拘禁，刺傷後丟在車上等死，然後自立為王。亞歷山大以王禮安葬大流士，搖身成為復仇者與繼承人。居魯士與大流士的王朝到此終結。"),
m_=7,grp='alexeast',side=['bessus','persia','macedon'],who=['darius3','bessus','alexander'],src=['darius3','bessus'],r=[rt('macedon','alexander','persepolis',(32.5,51.7),'ecbatana',(35.6,51.4),'hecatom'),rt('bessus','bessus','hecatom',(36.5,59),'balkh')],
set=dict(media='macedon',parthia='macedon',aria='bessus',arachosia='bessus',bactria='bessus',sogdia='bessus',carmania='other',gedrosia='other',cappadocia='other',armenia='other'),
alt=tale(("Iskandar and Dara are brothers","伊斯坎達爾與達拉原是兄弟"),("In the Persian epic, Alexander (Iskandar) is secretly the son of a Persian king, so he and Dara are half-brothers. Dara is stabbed by two of his own men, and Iskandar holds him as he dies and promises to look after his family and Iran. The conqueror becomes a lawful Persian king.","在波斯史詩裡，亞歷山大（伊斯坎達爾）其實是波斯國王的兒子，與達拉是同父異母兄弟。達拉遭兩名部下刺殺，伊斯坎達爾抱著垂死的他，答應照顧他的家人與伊朗。征服者就這樣成了名正言順的波斯王。")),
works=[shah(("Iran's national epic turns the foreign conquest into a family story. Paintings of Iskandar comforting the dying Dara are among the most copied scenes in Persian art.","伊朗的民族史詩把外族征服寫成了家族故事。「伊斯坎達爾安慰垂死的達拉」是波斯細密畫反覆描繪的場面。")),
pl(43,("A Macedonian soldier gives the dying Darius a drink of water. When Alexander arrives he covers the body with his own cloak.","一名馬其頓士兵給垂死的大流士喝了水。亞歷山大趕到後，脫下自己的斗篷蓋在遺體上。"))])
E('bactria','alex',-329,'balkh',("Over the Hindu Kush after Bessus","翻越興都庫什山追捕貝蘇斯"),
("Alexander swings south through Afghanistan and crosses the Hindu Kush in deep snow. Bessus's own allies hand him over, and he is executed. At the edge of the steppe Alexander founds 'Alexandria the Farthest'.","亞歷山大向南繞過今阿富汗，踏雪翻越興都庫什山。貝蘇斯被自己的盟友交出來，隨後處死。亞歷山大在草原邊緣建了「極東亞歷山卓」。"),
grp='alexeast',side=['macedon','bessus'],who=['alexander','bessus','spitamenes'],src=['bessus','wars'],r=[rt('macedon','alexander','hecatom','herat',(31.5,62),'kandahar','kabul','balkh','samarkand','eschate')],set=dict(aria='macedon',arachosia='macedon',bactria='macedon',sogdia='macedon',chorasmia='east'))
E('spitamenes','alex',-329,'samarkand',("Spitamenes' guerrilla war","斯皮塔米尼斯的游擊戰"),
("Sogdiana rises under Spitamenes, whose horsemen hit and vanish. It is Alexander's hardest war and lasts two years. In a drunken quarrel at Samarkand he kills Cleitus, the man who had saved his life at the Granicus. Spitamenes is finally killed by his own nomad allies.","粟特人在斯皮塔米尼斯領導下起義，騎兵打了就跑。這是亞歷山大最難打的一場戰爭，拖了兩年。他在撒馬爾罕酒後爭吵，親手殺了曾在格拉尼庫斯河救他一命的克雷圖斯。斯皮塔米尼斯最後死於自己的游牧盟友之手。"),
y2=-328,grp='sogd',side=['sogd','macedon'],who=['spitamenes','alexander'],src=['spitamenes','wars'],r=[rt('sogd','spitamenes',(41.3,64.5),'samarkand'),rt('macedon','alexander','eschate','samarkand')],set=S('sogdia','sogd'),
works=[pl(51,("Cleitus taunts Alexander for taking the credit for other men's blood, and Alexander runs him through with a spear. He then weeps for days.","克雷圖斯譏諷他搶走別人用血換來的功勞，亞歷山大用長矛刺死他，之後痛哭多日。"))])
E('rock','alex',-327,'rock',("The Sogdian Rock and Roxana","粟特岩與羅克珊娜"),
("The defenders of a cliff fortress tell Alexander to come back with men who have wings. About 300 climbers scale it by night with tent pegs and ropes. Alexander marries Roxana, the daughter of a local lord, which helps bring peace.","懸崖要塞的守軍要亞歷山大找「長翅膀的士兵」來。約三百名攀岩好手趁夜用帳篷釘和繩索爬了上去。亞歷山大娶了當地領主之女羅克珊娜，有助於平定此地。"),
grp='sogd',side=['macedon','sogd'],who=['alexander','roxana'],src=['rock','alexander'],r=[rt('macedon','alexander','balkh','rock')],set=S('sogdia','macedon'),
works=[pl(47,("Plutarch calls the marriage a love match that also served policy.","普魯塔克說這樁婚事出於愛情，同時也合乎政治需要。"))])
E('hydaspes','alex',-326,'hydaspes',("Hydaspes: elephants in the rain","希達斯皮斯河之戰：雨中的戰象"),
("In the Punjab King Porus waits behind a flooded river with war elephants. Alexander crosses upstream on a stormy night and wins his last great battle. He gives Porus his kingdom back.","在旁遮普，波羅斯王帶著戰象守在暴漲的河對岸。亞歷山大趁暴風雨夜從上游渡河，贏得最後一場大戰，並把王國還給波羅斯。"),
m_=5,grp='india',side=['macedon','porus'],who=['alexander','porus'],src=['hydaspes'],r=[rt('macedon','alexander','kabul',(34.3,71.5),'taxila','hydaspes')],set=dict(gandhara='macedon',punjab='porus'),
works=[pl(60,("Asked how he wants to be treated, the captured Porus gives a two-word answer. His elephant kneels to let him down and pulls the spears from his body.","被俘的波羅斯被問到希望受到什麼對待，只答了一句話。他的戰象還跪下讓他落地，用鼻子替他拔出身上的長矛。"),("Like a king","像對待國王那樣"))])
E('hyphasis','alex',-326,'hyphasis',("The army says no","士兵不肯再走"),
("At the river Hyphasis the soldiers, worn out after eight years and weeks of monsoon rain, refuse to go on towards the Ganges. Alexander sulks in his tent for days, then turns back and sails down the Indus, fighting all the way. At a town of the Malli he is badly wounded.","到了希發西斯河，征戰八年又淋了數週季風雨的士兵，拒絕再往恆河前進。亞歷山大在帳中生了幾天悶氣，終於回頭，順印度河而下，一路作戰，在馬利人的城裡身受重傷。"),
y2=-325,grp='india',side=['macedon','india'],who=['alexander','porus'],src=['hydaspes','wars'],r=[rt('macedon','alexander','hydaspes','hyphasis'),rt('macedon','alexander','hydaspes','multan',(28,69.2),'indusmouth')],set=S('hindush','macedon'),
works=[pl(62,("Alexander leaves behind oversized weapons and mangers, so that later people will think his army were giants.","亞歷山大故意留下特大號的兵器與馬槽，讓後人以為他的軍隊都是巨人。"))])
E('gedrosia','alex',-325,'pura',("The desert march","死亡沙漠"),
("Alexander leads part of the army home through the Gedrosian desert in southern Pakistan and Iran. Heat and thirst kill more of them than any battle. The fleet under Nearchus follows the coast.","亞歷山大帶著部分軍隊，穿越今巴基斯坦與伊朗南部的格德羅西亞沙漠回程。死於酷熱與乾渴的人比任何一場戰役都多。尼阿庫斯則率艦隊沿海岸航行。"),
grp='india',side=['macedon'],who=['alexander'],src=['alexander','wars'],r=[rt('macedon','alexander','indusmouth',(25.8,65.5),(26,63.3),'pura',(28.2,57.8),'persepolis','susa'),rt('macedon',["Nearchus","尼阿庫斯"],'indusmouth',(25,62),(25.6,58),(26.6,55.5),(28.7,50.6),(30.2,48.9),'susa')],set=S('gedrosia carmania','macedon'),
works=[ar(6,24,("Alexander is said to have chosen this route to outdo Cyrus and the legendary queen Semiramis, who had both lost armies there.","據說他選這條路，是想勝過同樣在此折損大軍的居魯士與傳說中的女王塞米拉米斯。"),("The scorching heat and lack of water destroyed a great part of the army","酷熱與缺水毀掉了大半軍隊"))],
unc=["How many died is unknown.","死亡人數不明。"])
E('susa324','alex',-324,'susa',("The Susa weddings","蘇薩集體婚禮"),
("Alexander marries a daughter of Darius III, and some eighty of his officers take Persian noblewomen as wives in a mass Persian-style ceremony. He wants one ruling class of Macedonians and Persians. His veterans hate it, and most of the marriages do not outlast him.","亞歷山大娶大流士三世之女，約八十名軍官也在波斯式集體婚禮上迎娶波斯貴族女子。他想把馬其頓人與波斯人融成同一個統治階層。老兵十分反感，多數婚姻在他死後也沒有維持下去。"),
grp='end',side=['macedon','persia'],who=['alexander'],src=['susawed'],
works=[ar(7,4,("Arrian calls the bride Barsine; other writers call her Stateira.","阿里安稱新娘為巴西妮，其他作家則稱她斯塔蒂拉。"),("The weddings were celebrated after the Persian manner","婚禮依波斯習俗舉行"))])
E('death','alex',-323,'babylon',("Alexander dies in Babylon","亞歷山大死於巴比倫"),
("After about ten days of fever Alexander dies in Babylon at 32. He leaves a half-brother, an unborn son and no plan. His generals divide the provinces, still run as Persian satrapies, and fight over them for forty years. Persia would have native dynasties again: the Parthians and, from AD 224, the Sasanians.","亞歷山大發燒十天左右，死於巴比倫，得年 32。他只留下同父異母的哥哥、尚未出生的兒子，沒有任何安排。將領瓜分各省，仍沿用波斯的行省制度，之後互相攻打四十年。波斯日後會再有伊朗系的王朝：帕提亞（安息），以及西元 224 年起的薩珊。"),
m_=6,d_=11,grp='end',side=['macedon'],who=['alexander','roxana'],src=['alexdeath','partition'],
works=[wk(("Astronomical diary, Babylon","巴比倫天文日記"),("Babylonian scribes, 323 BC","巴比倫書吏，前 323 年"),("The only record made at the time: a short note that the king died, among observations of the sky and the weather.","唯一的當時紀錄：在一堆天象觀測裡，簡短記下國王死了。"),'https://en.wikipedia.org/wiki/Death_of_Alexander_the_Great'),
pl(76,("Plutarch quotes a day-by-day court journal of the fever and dismisses the poison rumours.","普魯塔克引用宮廷日誌，逐日記錄病情，並不採信下毒的傳聞。"))],
unc=["The cause is unknown; typhoid, malaria, drink and poison have all been suggested.","死因不明，傷寒、瘧疾、酗酒、下毒都有人主張。"])
SRC={k:(en,zh) for k,en,zh in [l.split('|') for l in """cyrus|Cyrus the Great|居魯士大帝
nabchron|Nabonidus Chronicle|那波尼德編年史
harpagus|Harpagus|哈爾帕哥斯
pteria|Battle of Pteria|普特里亞之戰
croesus|Croesus|克羅伊斯
thymbra|Battle of Thymbra|廷布拉之戰
siegesardis|Siege of Sardis (547 BC)|薩第斯圍城
fallbab|Fall of Babylon|巴比倫的陷落
cylinder|Cyrus Cylinder|居魯士圓柱
zion|Return to Zion|回歸錫安
tomyris|Tomyris|托米麗絲
pelusium|Battle of Pelusium|佩魯西翁之戰
cambyses|Cambyses II|岡比西斯二世
lostarmy|Lost Army of Cambyses|岡比西斯失蹤的軍隊
bardiya|Bardiya|巴爾迪亞
darius|Darius the Great|大流士大帝
behistun|Behistun Inscription|貝希斯敦銘文
indus|Achaemenid conquest of the Indus Valley|波斯征服印度河流域
royalroad|Royal Road|波斯御道
persepolis|Persepolis|波斯波利斯
suez|Suez inscriptions of Darius the Great|大流士蘇伊士銘文
scythian|Scythian campaign of Darius I|大流士征斯基泰
ionrev|Ionian Revolt|愛奧尼亞起義
lade|Battle of Lade|拉德海戰
firstinv|First Persian invasion of Greece|波斯第一次入侵希臘
eretria|Siege of Eretria|埃雷特里亞圍城
marathon|Battle of Marathon|馬拉松戰役
xerxes|Xerxes I|薛西斯一世
bridges|Xerxes's pontoon bridges|薛西斯浮橋
canal|Xerxes Canal|薛西斯運河
secondinv|Second Persian invasion of Greece|波斯第二次入侵希臘
thermopylae|Battle of Thermopylae|溫泉關戰役
artemisium|Battle of Artemisium|阿提米西安海戰
salamis|Battle of Salamis|薩拉米斯海戰
plataea|Battle of Plataea|普拉提亞戰役
mycale|Battle of Mycale|米卡勒戰役
delian|Wars of the Delian League|提洛同盟戰爭
esther|Book of Esther|以斯帖記
eurymedon|Battle of the Eurymedon|歐律墨冬河之戰
artax1|Artaxerxes I|阿爾塔薛西斯一世
inaros|Inaros II|伊納羅斯二世
callias|Peace of Callias|卡利阿斯和約
darius2|Darius II|大流士二世
amyrtaeus|Amyrtaeus|阿米爾塔尼烏斯
cunaxa|Battle of Cunaxa|庫納克薩之戰
tenk|Ten Thousand|萬人軍
kingspeace|Peace of Antalcidas|安塔爾基達斯和約
satraps|Great Satraps' Revolt|總督大叛亂
artax3|Artaxerxes III|阿爾塔薛西斯三世
darius3|Darius III|大流士三世
philip|Philip II of Macedon|腓力二世
granicus|Battle of the Granicus|格拉尼庫斯河之戰
halic|Siege of Halicarnassus|哈利卡那索斯圍城
gordian|Gordian Knot|戈爾迪之結
issus|Battle of Issus|伊蘇斯之戰
tyre|Siege of Tyre (332 BC)|泰爾圍城
gaza|Siege of Gaza (332 BC)|加薩圍城
alexander|Alexander the Great|亞歷山大大帝
wars|Wars of Alexander the Great|亞歷山大東征
gaugamela|Battle of Gaugamela|高加米拉之戰
persiangate|Battle of the Persian Gate|波斯門之戰
bessus|Bessus|貝蘇斯
spitamenes|Spitamenes|斯皮塔米尼斯
rock|Siege of the Sogdian Rock|粟特岩圍城
hydaspes|Battle of the Hydaspes|希達斯皮斯河之戰
susawed|Susa weddings|蘇薩婚禮
alexdeath|Death of Alexander the Great|亞歷山大之死
partition|Partition of Babylon|巴比倫分封""".split('\n')]}

# ---- why each region changes hands ----
SRC.update({'elamc':("Elam","埃蘭"),'thebesgr':("Thebes, Greece","底比斯"),'achmac':("Achaemenid Macedonia","波斯統治下的馬其頓"),'cilicia':("Cilicia","奇里乞亞"),'cariah':("Caria","卡里亞"),'philip2':("Philip II of Macedon","腓力二世"),'cypanc':("Ancient history of Cyprus","賽普勒斯古代史"),'cyrenec':("Cyrene, Libya","昔蘭尼"),'ariar1':("Ariarathes I of Cappadocia","卡帕多奇亞的阿里阿拉特一世"),'ionrevw':("Ionian Revolt","愛奧尼亞起義")})
_M={
'ionia545':("Cilicia, further east along the coast, submits at about the same time and keeps its own kings.","更東邊的奇里乞亞約在同時臣服，保留了自己的國王。",'cilicia'),
'east540':("The old land of Elam is shown changing hands here too; Persian rule in Susa is usually dated from about 540 BC.","埃蘭舊地也在此一併標為波斯；波斯統治蘇薩，一般定在約前 540 年起。",'elamc'),
'sardis498':("The news brings Caria and most of Cyprus into the revolt.","消息傳開後，卡里亞與賽普勒斯大部分城邦也加入起義。",'ionrevw'),
'thermopylae':("Thessaly had already gone over to Xerxes, and Thebes now does the same.","色薩利先前已倒向薛西斯，底比斯此時也跟進。",'thebesgr'),
'plataea':("Persia's hold on northern Greece, Macedonia and Thrace falls away with it.","波斯對希臘北部、馬其頓與色雷斯的控制也隨之瓦解。",'achmac'),
'eurymedon':("The cities of Caria and Lycia join the Athenian alliance.","卡里亞與呂基亞各城加入以雅典為首的同盟。",'cariah'),
'poison338':("Philip had already made himself leader of Thessaly and conquered Thrace.","在此之前，腓力已成為色薩利的領袖，並征服了色雷斯。",'philip2'),
'tyre':("The kings of Cyprus had come over to him and brought 120 ships.","賽普勒斯諸王也倒向他，帶來一百二十艘船。",'cypanc'),
'egypt332':("Cyrene, further west, sends envoys to offer friendship; the map gives it the same colour.","更西邊的昔蘭尼遣使示好，地圖塗成同色。",'cyrenec'),
'dariusdeath':("In lands Alexander has passed by, local rulers hold on, such as Ariarathes in Cappadocia.","亞歷山大沒有深入的地方仍由當地君主掌握，例如卡帕多奇亞的阿里阿拉特。",'ariar1'),
}
for _e in EV:
    if _e['id'] in _M:
        _en,_zh,_s=_M.pop(_e['id']); _d=_e['d']; _e['d']=[_d[0]+' '+_en,_d[1]+_zh]
        if _s and _s not in _e.get('src',[]): _e['src']=list(_e.get('src',[]))+[_s]
assert not _M,_M
