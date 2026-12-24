import math
def sun():
    c=[];
    for i in range(16):
        a=i*math.pi/8; L=48 if i%2==0 else 34; w=.085
        p=[(50+14*math.sin(a-w*2),50-14*math.cos(a-w*2)),(50+L*math.sin(a),50-L*math.cos(a)),(50+14*math.sin(a+w*2),50-14*math.cos(a+w*2))]
        c.append('M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in p)+'Z')
    return f'<path d="{"".join(c)}"/><circle cx="50" cy="50" r="11"/>'
def wings():
    s='<circle cx="50" cy="42" r="13"/><circle cx="50" cy="42" r="6" fill="#fbf8f1"/>'
    for k,(y,l) in enumerate([(32,46),(40,43),(48,37)]):
        for sg in(1,-1):
            x0=50+sg*15; x1=50+sg*(l+2)
            s+=f'<path d="M{x0} {y}L{x1} {y-3+k*2}L{x1-sg*3} {y+4+k*2}L{x0} {y+6}Z"/>'
    return s+'<path d="M42 58L58 58L66 82L34 82Z"/><path d="M44 66h12M41 74h18" stroke="#fbf8f1" stroke-width="3"/>'
META={'id':'persia','title':["Persian Empire Atlas","波斯帝國地圖"],'short':["Persian Empire","波斯帝國"],
 'sub':["From Cyrus to Alexander (559–323 BC): the first world empire, its wars with Greece, and what Herodotus and others made of it","從居魯士到亞歷山大（西元前 559–323 年）：史上第一個橫跨三洲的大帝國、波希戰爭，以及希羅多德等人怎麼寫它"],'accent':'#7a3f8c'}
R={ # id:(en,zh,seeds,reach)
'persis':("Persis","波斯本土",[[29.6,53],[30.6,51.5],[28.2,54.5],[31.3,54.5]],1.6),
'elam':("Elam","埃蘭",[[32,48.7],[31,49.3],[32.8,47.7]],1.2),
'media':("Media","米底",[[34.8,48.5],[36.2,48],[35.3,51.2],[33.7,50.6],[37.4,46.6]],1.6),
'babylonia':("Babylonia","巴比倫尼亞",[[32.5,44.5],[31,46],[33.5,43.6]],1.3),
'assyria':("Assyria","亞述",[[36.2,43.4],[35.5,41.3],[37,40.6]],1.3),
'armenia':("Armenia","亞美尼亞",[[39.4,43],[40,41],[40.3,44.6]],1.4),
'cappadocia':("Cappadocia","卡帕多奇亞",[[39,35.5],[40.6,36],[38.2,34.6],[40.2,38.2]],1.4),
'phrygia':("Phrygia","弗里吉亞",[[39.3,31.2],[38.3,31.8],[40.2,31]],1.3),
'hphrygia':("Hellespontine Phrygia","海峽弗里吉亞",[[39.9,27.4],[40.1,28.8]],.9),
'lydia':("Lydia","呂底亞",[[38.6,28.2],[38.5,29.4]],.8),
'ionia':("Ionia","愛奧尼亞",[[38.35,26.9],[37.7,27.2],[39,26.8]],.6),
'caria':("Caria and Lycia","卡里亞與呂基亞",[[37.2,28.3],[36.5,29.8],[37.1,30.9]],.9),
'cilicia':("Cilicia","奇里乞亞",[[37.1,34.9],[36.6,33.2]],1.0),
'syria':("Syria and Phoenicia","敘利亞與腓尼基",[[35,37],[33.6,36.1],[36.3,37.4],[34.8,38.6]],1.2),
'judah':("Judah and Gaza","猶大與加薩",[[31.6,35.1],[32.4,35.1],[31.2,34.4]],.8),
'cyprus':("Cyprus","賽普勒斯",[[35,33.1]],1.6),
'egypt':("Egypt","埃及",[[30.7,31],[29.3,30.9],[27.2,31.1],[25.6,32.6]],1.0),
'cyrene':("Cyrene","昔蘭尼",[[32.2,21.8],[31.6,23.6]],1.2),
'thrace':("Thrace","色雷斯",[[41.7,26],[42.2,24.6],[41,24.9]],1.1),
'macedonia':("Macedonia","馬其頓",[[40.7,22.2],[40.4,23.4],[41,21.6]],.8),
'thessaly':("Thessaly","色薩利",[[39.5,22.2]],.8),
'attica':("Attica and Euboea","阿提卡與優卑亞",[[38,23.8],[38.6,23.8],[38.2,24.3]],.5),
'boeotia':("Boeotia and Phocis","維奧蒂亞與佛基斯",[[38.4,23.1],[38.55,22.5]],.5),
'pelop':("Peloponnese","伯羅奔尼撒",[[37.3,22.3],[37.8,21.7],[36.9,22.6]],.8),
'parthia':("Parthia and Hyrcania","帕提亞與赫卡尼亞",[[36.9,54.8],[36.6,58],[35.8,55.6]],1.5),
'aria':("Aria","阿里亞",[[34.4,62.2],[34.8,60.6]],1.4),
'arachosia':("Drangiana and Arachosia","德蘭吉亞那與阿拉霍西亞",[[31.2,61.6],[31.7,65.4],[32.8,67.2]],1.6),
'bactria':("Bactria","巴克特里亞",[[36.7,67],[36.7,69.2],[35.8,65.2],[37.7,62.2]],1.4),
'sogdia':("Sogdiana","粟特",[[39.6,67],[39.5,64.6],[40.4,69.4]],1.3),
'chorasmia':("Chorasmia","花剌子模",[[42,60.4]],1.7),
'steppe':("Massagetae steppe","馬薩革泰草原",[[43.6,64],[43.2,67],[45.2,66]],1.7),
'carmania':("Carmania","卡爾馬尼亞",[[29.8,57.2],[27.7,57.6]],1.5),
'gedrosia':("Gedrosia","格德羅西亞",[[26.6,62],[27,65.4]],1.6),
'gandhara':("Gandhara","犍陀羅",[[34.2,71.6],[34.6,69.3]],1.2),
'hindush':("Hindush (Indus)","信德（印度河）",[[32.6,71.8],[30.3,71],[28,69],[25.6,68.3]],1.3),
'punjab':("Punjab kingdoms","旁遮普諸國",[[32.3,74.1],[31.2,74]],1.1),
'scythia':("Scythia","斯基泰",[[47,32],[47.6,35.5],[46.7,29.6]],1.7),
}
C0={}
def c0(f,*ks):
    for k in ks.split() if isinstance(ks,str) else ' '.join(ks).split(): C0[k]=f
c0('persia','persis'); c0('other','elam cilicia'); c0('media','media armenia cappadocia parthia'); c0('lydia','lydia ionia phrygia hphrygia caria')
c0('babylon','babylonia assyria syria judah'); c0('egypt','egypt cyprus'); c0('greeks','cyrene thessaly'); c0('thrace','thrace'); c0('macedon','macedonia'); c0('athens','attica'); c0('thebes','boeotia'); c0('sparta','pelop')
c0('east','aria arachosia bactria sogdia chorasmia carmania gedrosia'); c0('steppe','steppe'); c0('india','gandhara hindush punjab'); c0('scythia','scythia')
P={ # city/battle: lat,lon,kind,en,zh,extra
'pasargadae':(30.2,53.18,'city',"Pasargadae","帕薩爾加德"),'persepolis':(29.93,52.89,'city',"Persepolis","波斯波利斯"),
'ecbatana':(34.8,48.52,'city',"Ecbatana","埃克巴坦那"),'susa':(32.19,48.25,'city',"Susa","蘇薩"),'babylon':(32.54,44.42,'city',"Babylon","巴比倫"),
'opis':(33.3,44.35,'battle',"Opis","俄庇斯"),'sippar':(33.06,44.25,'city',"Sippar","西帕爾"),'sardis':(38.49,28.04,'city',"Sardis","薩第斯"),
'pteria':(40.0,34.6,'battle',"Pteria","普特里亞"),'delphi':(38.48,22.5,'city',"Delphi","德爾斐"),'phocaea':(38.67,26.75,'city',"Phocaea","福西亞"),
'balkh':(36.76,66.9,'city',"Bactra","巴克特拉"),'jerusalem':(31.78,35.23,'city',"Jerusalem","耶路撒冷"),'massag':(43.3,64.5,'battle',"Beyond the Jaxartes","錫爾河以北"),
'pelusium':(31.04,32.55,'battle',"Pelusium","佩魯西翁"),'memphis':(29.85,31.25,'city',"Memphis","孟斐斯"),'siwa':(29.2,25.52,'city',"Siwa oracle","錫瓦神諭所"),'gaza':(31.5,34.46,'city',"Gaza","加薩"),
'behistun':(34.39,47.44,'city',"Behistun","貝希斯敦"),'sikay':(34.45,47.9,'city',"Nisaea, Media","米底的尼賽亞"),
'caspatyrus':(33.9,72.2,'city',"Upper Indus","印度河上游"),'indusmouth':(24.6,67.6,'city',"Mouth of the Indus","印度河口"),
'suez':(30.0,32.55,'city',"Canal to the Red Sea","紅海運河"),'bosporus':(41.1,29.05,'city',"Bosporus bridge","博斯普魯斯浮橋"),'danube':(45.2,28.6,'city',"Danube bridge","多瑙河浮橋"),
'steppeS':(47.6,34.5,'battle',"Scythian steppe","斯基泰草原"),'pella':(40.76,22.52,'city',"Macedonian court","馬其頓王廷"),
'miletus':(37.53,27.28,'city',"Miletus","米利都"),'naxos':(37.1,25.38,'city',"Naxos","納克索斯"),'ephesus':(37.94,27.34,'city',"Ephesus","以弗所"),'lade':(37.5,27.2,'battle',"Lade","拉德島"),
'athos':(40.16,24.33,'city',"Mount Athos","阿索斯山"),'eretria':(38.39,23.79,'city',"Eretria","埃雷特里亞"),'marathon':(38.12,23.98,'battle',"Marathon","馬拉松"),
'athens':(37.97,23.72,'city',"Athens","雅典"),'spartaC':(37.07,22.43,'city',"Sparta","斯巴達"),'abydos':(40.19,26.41,'city',"Hellespont bridges","赫勒斯滂浮橋"),
'doriscus':(40.85,26.1,'city',"Doriscus","多里斯庫斯"),'therma':(40.6,22.95,'city',"Therma","塞爾馬"),'thermopylae':(38.8,22.54,'battle',"Thermopylae","溫泉關"),'artemisium':(39.05,23.25,'battle',"Artemisium","阿提米西安"),
'salamis':(37.961,23.578,'battle',"Salamis","薩拉米斯"),'corinth':(37.92,22.99,'city',"Isthmus of Corinth","科林斯地峽"),'plataea':(38.22,23.28,'battle',"Plataea","普拉提亞"),'thebesC':(38.32,23.32,'city',"Thebes","底比斯"),
'mycale':(37.66,27.14,'battle',"Mycale","米卡勒"),'samos':(37.69,26.94,'city',"Samos","薩摩斯"),'eurymedon':(36.83,31.17,'battle',"Eurymedon","歐律墨冬河"),'magnesia':(37.85,27.53,'city',"Magnesia","馬格尼西亞"),
'papremis':(30.9,30.9,'battle',"Nile Delta","尼羅河三角洲"),'kition':(34.92,33.63,'city',"Kition, Cyprus","賽普勒斯基提翁"),'delos':(37.4,25.27,'city',"Delos","提洛島"),
'sais':(30.96,30.77,'city',"Sais","塞易斯"),'cunaxa':(33.35,43.75,'battle',"Cunaxa","庫納克薩"),'trapezus':(41.0,39.72,'city',"Trapezus","特拉佩祖斯"),'theches':(40.65,39.6,'city',"Mount Theches","特克斯山"),
'dascylium':(40.13,28.05,'city',"Dascylium","達斯庫利翁"),'sidon':(33.56,35.37,'city',"Sidon","西頓"),'chaeronea':(38.49,22.85,'battle',"Chaeronea","喀羅尼亞"),
'granicus':(40.31,27.24,'battle',"Granicus","格拉尼庫斯河"),'halicarnassus':(37.04,27.42,'battle',"Halicarnassus","哈利卡那索斯"),'gordium':(39.65,31.98,'city',"Gordium","戈爾迪翁"),
'issus':(36.75,36.2,'battle',"Issus","伊蘇斯"),'tyre':(33.27,35.2,'battle',"Tyre","泰爾"),'alexandria':(31.2,29.9,'city',"Alexandria","亞歷山卓"),'gaugamela':(36.56,43.44,'battle',"Gaugamela","高加米拉"),'arbela':(36.19,44.01,'city',"Arbela","阿貝拉"),
'gate':(30.7,51.6,'battle',"Persian Gate","波斯門"),'hecatom':(35.95,54.05,'city',"Near Hecatompylus","百門城附近"),'herat':(34.35,62.2,'city',"Alexandria in Aria","阿里亞的亞歷山卓"),'kandahar':(31.6,65.7,'city',"Arachosia","阿拉霍西亞"),'kabul':(34.95,69.25,'city',"Foot of the Hindu Kush","興都庫什山麓"),
'samarkand':(39.66,66.98,'city',"Maracanda (Samarkand)","馬拉坎達（撒馬爾罕）"),'eschate':(40.28,69.62,'city',"Alexandria Eschate","極東亞歷山卓"),'rock':(39.3,68.2,'battle',"Sogdian Rock","粟特岩"),
'taxila':(33.75,72.8,'city',"Taxila","塔克西拉"),'hydaspes':(32.8,73.6,'battle',"Hydaspes","希達斯皮斯河"),'hyphasis':(31.6,75.0,'city',"Hyphasis","希發西斯河"),'multan':(30.2,71.47,'battle',"The Malli","馬利人之城"),'pura':(27.2,60.7,'city',"Pura, Gedrosia","格德羅西亞的普拉"),
}
APPROX={'pteria':["Site uncertain; placed near Hattusa/Kerkenes.","位置不確定，標在哈圖沙／凱爾凱內斯一帶。"],'massag':["Herodotus's river 'Araxes' is not securely identified; the Jaxartes (Syr Darya) is a common choice.","希羅多德稱這條河為「阿拉克塞斯」，所指不明；常見的看法是錫爾河。"],
'opis':["Exact site unknown; on the Tigris north of Babylon.","確切位置不明，在巴比倫以北的底格里斯河畔。"],'cunaxa':["Exact site debated; on the Euphrates north of Babylon.","確切位置有爭議，在巴比倫以北的幼發拉底河畔。"],'gate':["Exact pass debated.","究竟是哪個山口仍有爭議。"],'rock':["Site unknown; north of Bactria.","位置不明，在巴克特里亞以北。"],'sikay':["Approximate.","大略位置。"],'theches':["Which peak is debated.","是哪座山仍有爭議。"],'steppeS':["How far Darius got is unknown.","大流士到底走多遠並不清楚。"],'hecatom':["Darius III's place of death is only known roughly.","大流士三世喪命地點只知大概。"],'pura':["Approximate.","大略位置。"],'multan':["Approximate.","大略位置。"]}
F={'persia':("Achaemenid kings (Persia)","阿契美尼德王室（波斯）","Persia","波斯",'#7a3f8c',{'svg':wings()}),
'media':("Astyages (Media)","阿斯提阿格斯（米底）","Media","米底",'#4f7f6a',{'txt':'米'}),
'lydia':("Croesus (Lydia)","克羅伊斯（呂底亞）","Lydia","呂底亞",'#c49a1f',{'txt':'呂'}),
'babylon':("Nabonidus (Babylon)","那波尼德（新巴比倫）","Babylon","巴比倫",'#3566a8',{'txt':'巴'}),
'egypt':("Pharaohs (Egypt)","法老（埃及）","Egypt","埃及",'#c06a2a',{'txt':'埃'}),
'steppe':("Tomyris (Massagetae)","托米麗絲（馬薩革泰）","Massagetae","馬薩革泰",'#7c8a3a',{'txt':'馬薩'}),
'scythia':("Idanthyrsus (Scythians)","伊丹圖爾索斯（斯基泰）","Scythians","斯基泰",'#8f7440',{'txt':'斯'}),
'bardiya':("Bardiya, or the impostor Gaumata (Persia)","巴爾迪亞，或冒名者高墨達（波斯）","Bardiya/Gaumata","巴爾迪亞／高墨達",'#a8547c',{'txt':'爾'}),
'rebels':("Rebel kings of 522–521 BC","前 522–521 年各地自立的王","Rebel kings","自立諸王",'#6b6f78',{'txt':'叛'}),
'ionia':("Aristagoras and the Ionian cities","阿里斯塔哥拉斯（愛奧尼亞城邦）","Ionians","愛奧尼亞",'#3a9ab0',{'txt':'愛奧'}),
'athens':("Athens and its league","雅典及其同盟","Athens","雅典",'#2f78c0',{'txt':'ΑΘΕ'}),
'sparta':("Sparta and its allies","斯巴達及其盟友","Sparta","斯巴達",'#b5342c',{'txt':'Λ'}),
'thebes':("Thebes","底比斯","Thebes","底比斯",'#8a6a4a',{'txt':'Θ'}),
'greeks':("Other Greek cities","其他希臘城邦","Other Greeks","其他希臘",'#6f9fc8',{'txt':'希'}),
'thrace':("Thracian peoples","色雷斯諸部","Thracians","色雷斯",'#96836a',{'txt':'色'}),
'macedon':("Alexander and the Argead kings (Macedon)","亞歷山大與阿吉德王室（馬其頓）","Macedon","馬其頓",'#c8501e',{'svg':sun()}),
'cyrusy':("Cyrus the Younger (claimant)","小居魯士（爭奪王位者）","Cyrus the Younger","小居魯士",'#b0862c',{'txt':'居'}),
'satraps':("Rebel satraps","叛變的總督","Rebel satraps","叛變總督",'#5f7d8c',{'txt':'督'}),
'bessus':("Bessus (Bactria)","貝蘇斯（巴克特里亞）","Bessus","貝蘇斯",'#4d5a8a',{'txt':'貝'}),
'sogd':("Spitamenes (Sogdiana)","斯皮塔米尼斯（粟特）","Spitamenes","斯皮塔米尼斯",'#2f8a78',{'txt':'粟'}),
'porus':("Porus (Punjab)","波羅斯（旁遮普）","Porus","波羅斯",'#3f8a3a',{'txt':'羅'}),
'india':("Peoples of the Indus","印度河流域各國","Indus peoples","印度河各國",'#74a05a',{'txt':'印'}),
'east':("Peoples of eastern Iran and Central Asia","東伊朗與中亞各族","Eastern peoples","東方各族",'#b09a78',{'txt':'東'}),
'other':("Local rulers","地方君主","Local rulers","地方君主",'#a59f94',{'txt':'地'})}
W={}
def who(i,en,zh,f,life,ren,rzh): W[i]={'n':[en,zh],'f':f,'life':life,'role':[ren,rzh]}
who('cyrus',"Cyrus the Great","居魯士大帝",'persia','c. 600–530 BC',"Founder of the empire; the Chinese Bible calls him 古列","帝國創建者，中文聖經譯作「古列」")
who('cambyses',"Cambyses II","岡比西斯二世",'persia','?–522 BC',"Cyrus's son, conqueror of Egypt","居魯士之子，征服埃及")
who('darius',"Darius I (the Great)","大流士一世",'persia','c. 550–486 BC',"Seized the throne in 522 and organised the empire","前 522 年奪位，為帝國建立制度")
who('atossa',"Atossa","阿托莎",'persia','c. 550–475 BC',"Cyrus's daughter, Darius's wife, Xerxes' mother; the queen in Aeschylus's Persians","居魯士之女、大流士之妻、薛西斯之母，《波斯人》劇中的王太后")
who('xerxes',"Xerxes I","薛西斯一世",'persia','c. 518–465 BC',"Led the great invasion of Greece","親率大軍入侵希臘")
who('mardonius',"Mardonius","馬多尼烏斯",'persia','?–479 BC',"Darius's son-in-law, commander in Greece","大流士的女婿，希臘戰場統帥")
who('datis',"Datis","達提斯",'persia','fl. 490 BC',"Median admiral of the Marathon expedition","馬拉松遠征的米底籍統帥")
who('artaphernes',"Artaphernes","阿爾塔弗尼斯",'persia','fl. 513–490 BC',"Darius's brother, satrap at Sardis; his son of the same name sailed with Datis","大流士之弟，薩第斯總督；同名的兒子與達提斯同征")
who('artemisia',"Artemisia","阿爾特米西亞",'persia','fl. 480 BC',"Queen of Halicarnassus who commanded ships for Xerxes","哈利卡那索斯女王，為薛西斯率艦出戰")
who('artax1',"Artaxerxes I","阿爾塔薛西斯一世",'persia','?–424 BC',"Xerxes' son; made peace with Athens","薛西斯之子，與雅典休兵")
who('megabyzus',"Megabyzus","美加比佐斯",'persia','fl. 480–440 BC',"General who retook Egypt in 454","前 454 年奪回埃及的將領")
who('esther',"Esther","以斯帖",'persia','(Bible)',"Jewish queen in the Book of Esther; not known from Persian records","《以斯帖記》中的猶太王后，波斯史料未見"); W['esther']['fic']='tale'
who('darius2',"Darius II","大流士二世",'persia','?–404 BC',"Backed Sparta against Athens","支持斯巴達對抗雅典")
who('tissaphernes',"Tissaphernes","提薩弗涅斯",'persia','?–395 BC',"Satrap who played Athens against Sparta","讓雅典與斯巴達互鬥的總督")
who('artax2',"Artaxerxes II","阿爾塔薛西斯二世",'persia','?–358 BC',"Reigned 45 years; survived his brother's revolt","在位約 45 年，撐過弟弟的叛變")
who('artax3',"Artaxerxes III","阿爾塔薛西斯三世",'persia','?–338 BC',"Reconquered Egypt","重新征服埃及")
who('bagoas',"Bagoas","巴戈阿斯",'persia','?–336 BC',"Court eunuch and kingmaker","操縱王位的宮廷宦官")
who('darius3',"Darius III","大流士三世",'persia','c. 380–330 BC',"Last Achaemenid Great King; Dara in the Shahnameh","末代大王，《列王紀》中的「達拉」")
who('ariobarzanes',"Ariobarzanes","阿里奧巴爾扎內斯",'persia','?–330 BC',"Held the Persian Gate","死守波斯門")
who('memnon',"Memnon of Rhodes","羅德島的門農",'persia','?–333 BC',"Greek general in Persian service","效力波斯的希臘將領")
who('harpagus',"Harpagus","哈爾帕哥斯",'persia','6th c. BC',"Mede who went over to Cyrus","投靠居魯士的米底貴族")
who('astyages',"Astyages","阿斯提阿格斯",'media','r. c. 585–550 BC',"Last king of Media","米底末代國王")
who('croesus',"Croesus","克羅伊斯",'lydia','r. c. 585–546 BC',"King of Lydia, a byword for wealth","呂底亞國王，富可敵國的代名詞")
who('nabonidus',"Nabonidus","那波尼德",'babylon','r. 556–539 BC',"Last king of Babylon","巴比倫末代國王")
who('belshazzar',"Belshazzar","伯沙撒",'babylon','?–539 BC',"Nabonidus's son and regent","那波尼德之子，代父攝政")
who('tomyris',"Tomyris","托米麗絲",'steppe','fl. 530 BC',"Queen of the Massagetae","馬薩革泰女王")
who('psamtik',"Psamtik III","普薩美提克三世",'egypt','r. 526–525 BC',"Pharaoh defeated at Pelusium","在佩魯西翁戰敗的法老")
who('inaros',"Inaros","伊納羅斯",'egypt','?–454 BC',"Led Egypt's revolt with Athenian help","聯合雅典起事的埃及領袖")
who('amyrtaeus',"Amyrtaeus","阿米爾塔尼烏斯",'egypt','r. 404–399 BC',"Freed Egypt from Persia","使埃及脫離波斯")
who('nectanebo',"Nectanebo II","內克塔內布二世",'egypt','r. 360–343 BC',"Last native pharaoh","最後一位本土法老")
who('bardiya',"Bardiya / Gaumata","巴爾迪亞／高墨達",'bardiya','?–522 BC',"King for a few months in 522: Cyrus's real son or an impostor","前 522 年在位數月，是居魯士之子還是冒名者至今有爭論")
who('idanth',"Idanthyrsus","伊丹圖爾索斯",'scythia','fl. 513 BC',"Scythian king who refused battle","拒不決戰的斯基泰王")
who('aristagoras',"Aristagoras","阿里斯塔哥拉斯",'ionia','?–c. 497 BC',"Tyrant of Miletus who began the revolt","發動起義的米利都僭主")
who('miltiades',"Miltiades","米太亞德",'athens','c. 550–489 BC',"Athenian general at Marathon","馬拉松戰役的雅典將軍")
who('themistocles',"Themistocles","地米斯托克利",'athens','c. 524–459 BC',"Architect of the Salamis victory; ended as a Persian governor","薩拉米斯勝利的推手，晚年反成波斯的地方長官")
who('cimon',"Cimon","客蒙",'athens','c. 510–450 BC',"Athenian admiral, Miltiades' son","米太亞德之子，雅典海軍統帥")
who('leonidas',"Leonidas","列奧尼達",'sparta','?–480 BC',"Spartan king who died at Thermopylae","戰死溫泉關的斯巴達王")
who('pausanias',"Pausanias","保薩尼亞斯",'sparta','?–c. 470 BC',"Spartan commander at Plataea","普拉提亞戰役的斯巴達統帥")
who('antalcidas',"Antalcidas","安塔爾基達斯",'sparta','fl. 392–367 BC',"Spartan envoy who negotiated the King's Peace","談成大王和約的斯巴達使者")
who('cyrusy',"Cyrus the Younger","小居魯士",'cyrusy','?–401 BC',"Brother of Artaxerxes II who fought him for the throne","阿爾塔薛西斯二世之弟，起兵爭位")
who('xenophon',"Xenophon","色諾芬",'cyrusy','c. 430–354 BC',"Athenian who led the Ten Thousand home and wrote about it","帶領萬人軍返鄉並寫下經過的雅典人")
who('datames',"Datames","達塔美斯",'satraps','?–c. 362 BC',"Satrap who began the western revolts","率先叛變的總督")
who('philip',"Philip II","腓力二世",'macedon','382–336 BC',"Alexander's father, master of Greece","亞歷山大之父，稱霸希臘")
who('alexander',"Alexander the Great","亞歷山大大帝",'macedon','356–323 BC',"Conqueror of the empire; Iskandar in Persian legend","征服波斯帝國，波斯傳說稱「伊斯坎達爾」")
who('parmenion',"Parmenion","帕曼紐",'macedon','c. 400–330 BC',"Alexander's senior general","亞歷山大麾下的老將")
who('bessus',"Bessus","貝蘇斯",'bessus','?–329 BC',"Satrap of Bactria who killed Darius III","殺害大流士三世的巴克特里亞總督")
who('spitamenes',"Spitamenes","斯皮塔米尼斯",'sogd','c. 370–328 BC',"Sogdian guerrilla leader","粟特游擊領袖")
who('roxana',"Roxana","羅克珊娜",'sogd','?–c. 310 BC',"Noblewoman of the region who married Alexander","嫁給亞歷山大的當地貴族女子")
who('porus',"Porus","波羅斯",'porus','?–c. 317 BC',"King beaten and then kept on by Alexander","戰敗後獲亞歷山大留任的國王")
