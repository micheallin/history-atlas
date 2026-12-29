import sys,json,os; sys.path.insert(0,os.path.dirname(os.path.dirname(os.path.abspath(__file__)))) # build/: edit_events
from edit_events import Doc
J=lambda x: json.dumps(x,ensure_ascii=False,separators=(',',':'))
def P(en,zh): return J([en,zh])
def U(ll,f,en,zh,x=0): return {'ll':ll,'f':f,'n':[en,zh],**({'x':1} if x else {})}
d=Doc('/home/claude/site/data/sengoku.js')
# map bbox and korea view
d.rep("bbox:[30,41.5,126,142.5]","bbox:[30,41.5,125.5,142.5]")
d.rep("korea:{n:['Korea','朝鮮'],bbox:[33,38.6,125.8,133.5]}","korea:{n:['Korea','朝鮮'],bbox:[33,40.6,125.6,133.5]}")
d.rep("{ll:[36.6,127.9],n:['Korea (Joseon)','朝鮮'],k:'land'},","")
d.rep("control0:{kinai:'ashikaga',","control0:{korea_s:'joseon',korea_n:'joseon',kinai:'ashikaga',")
# groups
d.rep("\ntraditions:{","\ngroups:"+J({'okehazama':['Battle of Okehazama','桶狹間之戰'],'nagashino':['Battle of Nagashino','長篠之戰'],'honnoji':['Honnō-ji Incident','本能寺之變'],'korea':['Invasions of Korea','文祿・慶長之役'],'sekigahara':['Sekigahara campaign','關原之戰'],'osaka':['Sieges of Osaka','大坂之陣']})+",\ntraditions:{")
# new places
newpl='''  korea_s:{ll:[35.6,127.8],k:'region',n:['Southern Korea (Gyeongsang, Jeolla, Chungcheong)','朝鮮南部（慶尚・全羅・忠清）']},
  korea_n:{ll:[38.6,127.2],k:'region',n:['Northern Korea (Gyeonggi to Pyongan and Hamgyong)','朝鮮北部（京畿至平安・咸鏡）']},
  pyongyang:{ll:[39.02,125.75],k:'city',n:['Pyongyang','平壤']},
  zenshoji:{ll:[35.088,136.938],k:'battle',n:['Zenshōji fort','善照寺砦']},
  tobigasu:{ll:[34.913,137.568],k:'battle',n:['Tobigasu-yama','鳶巢山']},
  nijo:{ll:[35.012,135.758],k:'battle',n:['Nijō Palace (Nijō Shin-gosho)','二條御所（二條新御所）']},
  sanadamaru:{ll:[34.676,135.524],k:'battle',n:['Sanada-maru','真田丸']},
  tennoji:{ll:[34.652,135.514],k:'battle',n:['Tennōji','天王寺']},
'''
d.rep("  tohoku:{ll:[38.3,140.6]","PLACEHOLDER_T")
d.t=d.t.replace("PLACEHOLDER_T","  tohoku:{ll:[38.3,140.6]",1)
i=d.t.index("  tohoku:{ll:[38.3,140.6]"); j=d.t.index("\n",i)+1
d.t=d.t[:j]+newpl+d.t[j:]
# caveats
d.rep("['Regions are groups of provinces simplified to circles, with one ruling house each. Real control was patchier, and many small lords are folded into \"Others\".','區域是把數個令制國簡化成色圈，每區只標一個統治家族。實際控制更零碎，許多小大名都併入「其他」。'],",
 J(['Regions are rough shapes built from groups of old provinces, with one ruling house each. Borders are approximate, real control was patchier, and many small lords are folded into "Others".','區域是把數個令制國合併後畫出的大概範圍，每區只標一個統治家族。邊界只是近似，實際控制更零碎，許多小大名都併入「其他」。'])+",\n  "+
 J(['Family crests (kamon) are simplified drawings made for this atlas, not exact reproductions; many houses used several crests. Ishida Mitsunari\'s banner shows his motto, and Joseon/Ming is marked with a single character rather than a historical flag.','家紋是本圖自行繪製的簡化版，並非精確複製；許多家族同時使用好幾種家紋。石田三成以其旗印文字表示，朝鮮・明則只用一個字代表，並非歷史旗幟。'])+",")

# ---------- Okehazama ----------
d.addfield('okehazama',"grp:'okehazama',")
d.before('okehazama',"{id:'okehazama1',grp:'okehazama',ph:'oda',date:{y:1560,m:6,d:12,label:"+P('Morning, 12 June 1560','1560 年 6 月 12 日上午')+"},at:'okehazama',side:['imagawa','oda'],who:['yoshimoto','ieyasu','nobunaga'],src:['ewOkehazama'],zoom:[0.2,0.26],\n t:"+P('Okehazama: the border forts fall','桶狹間：邊境砦陷落')+",\n d:"+P("Imagawa Yoshimoto marches into Owari with about 25,000 men. Matsudaira Motoyasu (the future Ieyasu) has already resupplied the Imagawa-held Ōtaka Castle, and at dawn the Imagawa take the Oda forts of Marune and Washizu. Nobunaga rides out of Kiyosu with a handful of men, gathers his forces at Atsuta and the Zenshōji fort, and learns that Yoshimoto has halted to rest near Okehazama.","今川義元率約兩萬五千人進入尾張。松平元康（後來的德川家康）已先替今川方的大高城運補兵糧，天亮時今川軍攻下織田方的丸根砦與鷲津砦。信長只帶少數隨從從清洲城出發，在熱田與善照寺砦集結兵力，並得知義元在桶狹間附近停下休息。")+",\n r:[{p:['sunpu','okazaki','okehazama'],f:'imagawa'},{p:['kiyosu',[35.13,136.91],'zenshoji'],f:'oda'}],\n units:"+J([U([35.068,136.948],'imagawa','Ōtaka Castle (Motoyasu)','大高城（元康）'),U([35.075,136.962],'oda','Marune fort falls','丸根砦陷落',1),U([35.06,136.935],'oda','Washizu fort falls','鷲津砦陷落',1),U([35.088,136.938],'oda','Nobunaga at Zenshōji','信長在善照寺砦'),U([35.05,137.0],'imagawa','Yoshimoto\'s headquarters','義元本陣')])+"}")
d.sub('okehazama',"t:['Battle of Okehazama','桶狹間之戰'],","t:"+P('Okehazama: the attack on Yoshimoto','桶狹間：突擊義元本陣')+",zoom:[0.2,0.26],\n units:"+J([U([35.088,136.938],'oda','Nobunaga sets out','信長出擊'),U([35.055,136.99],'oda','Oda attack in the rain','織田軍冒雨突擊'),U([35.05,137.0],'imagawa','Yoshimoto killed','義元戰死',1),U([35.068,136.948],'imagawa','Motoyasu leaves Ōtaka for Mikawa','元康離開大高城返回三河')])+",")
d.sub('okehazama',"r:[{p:['sunpu','okazaki','okehazama'],f:'imagawa'},{p:['kiyosu','okehazama'],f:'oda'}]","r:[{p:['zenshoji',[35.07,136.97],'okehazama'],f:'oda'},{p:[[35.068,136.948],'okazaki'],f:'tokugawa',g:1}]")

# ---------- Nagashino ----------
d.addfield('nagashino',"grp:'nagashino',")
d.before('nagashino',"{id:'nagashino1',grp:'nagashino',ph:'tenka',date:{y:1575,m:6,label:"+P('May–June 1575','1575 年 5–6 月')+"},at:'nagashino',side:['takeda','tokugawa'],who:['katsuyori','ieyasu'],trad:'hist',src:['ewNagashino'],zoom:[0.16,0.2],\n t:"+P('Nagashino: the siege','長篠：圍城')+",\n d:"+P("Takeda Katsuyori invades Mikawa with about 15,000 men and surrounds Nagashino Castle, held for Ieyasu by Okudaira Sadamasa with around 500. The garrison holds out for weeks while the Takeda ring the castle with forts, including one on Tobigasu-yama across the river. Nobunaga and Ieyasu march to relieve it.","武田勝賴率約一萬五千人攻入三河，包圍長篠城；奧平貞昌率約五百人替家康守城。守軍苦撐數週，武田軍在城外築起多座砦，其中一座在河對岸的鳶巢山。信長與家康率軍前來解圍。")+",\n r:[{p:['kofu',[35.5,138.0],[35.1,137.7],'nagashino'],f:'takeda'},{p:['gifu','okazaki',[34.9,137.45]],f:'oda'}],\n units:"+J([U([34.922,137.563],'tokugawa','Nagashino Castle (Okudaira)','長篠城（奧平）'),U([34.913,137.568],'takeda','Takeda fort on Tobigasu-yama','武田方鳶巢山砦'),U([34.93,137.555],'takeda','Takeda siege lines','武田圍城軍')])+"}")
d.before('nagashino',"{id:'nagashino2',grp:'nagashino',ph:'tenka',date:{y:1575,m:6,d:28,label:"+P('Dawn, 28 June 1575','1575 年 6 月 28 日拂曉')+"},at:'nagashino',side:['tokugawa','takeda'],who:['ieyasu','katsuyori'],trad:'hist',src:['ewNagashino'],zoom:[0.16,0.2],\n t:"+P('Nagashino: the raid on Tobigasu-yama','長篠：奇襲鳶巢山')+",\n d:"+P("The allies dig in behind palisades at Shitaragahara, west of the castle. Before dawn on the day of the battle, a detachment under the Tokugawa general Sakai Tadatsugu circles round and takes the Takeda forts on Tobigasu-yama, freeing the castle and threatening Katsuyori's rear. Katsuyori chooses to attack the palisades.","聯軍在城西的設樂原築起馬防柵。決戰當天天亮前，德川重臣酒井忠次率別動隊迂迴，攻下鳶巢山的武田砦，解除長篠城之圍，也威脅到勝賴的後方。勝賴決定進攻馬防柵。")+",\n r:[{p:[[34.9,137.5],[34.89,137.56],'tobigasu'],f:'tokugawa'}],\n units:"+J([U([34.922,137.563],'tokugawa','Nagashino Castle relieved','長篠城解圍'),U([34.913,137.568],'takeda','Tobigasu forts taken','鳶巢山砦被攻陷',1),U([34.93,137.52],'oda','Oda–Tokugawa palisades','織田・德川馬防柵'),U([34.933,137.538],'takeda','Katsuyori\'s main army','勝賴本隊')])+"}")
d.sub('nagashino',"t:['Battle of Nagashino','長篠之戰'],","t:"+P('Nagashino: the battle at the palisades','長篠：馬防柵前的決戰')+",zoom:[0.16,0.2],\n units:"+J([U([34.93,137.52],'oda','Palisades and musketeers','馬防柵與鐵砲隊'),U([34.933,137.535],'takeda','Takeda attacks break','武田軍攻勢瓦解',1),U([34.922,137.563],'tokugawa','Nagashino Castle','長篠城')])+",")
d.sub('nagashino',"r:[{p:['kofu',[35.5,138.0],[35.1,137.7],'nagashino'],f:'takeda'},{p:['gifu','okazaki','nagashino'],f:'oda'}]","r:[{p:[[34.933,137.538],[34.93,137.525]],f:'takeda'},{p:[[34.94,137.55],[35.2,137.75],[35.5,138.0],'kofu'],f:'takeda',g:1}]")

# ---------- Honnoji ----------
d.addfield('honnoji',"grp:'honnoji',")
d.before('honnoji',"{id:'honnoji1',grp:'honnoji',ph:'tenka',date:{y:1582,m:6,d:20,label:"+P('Night of 20 June 1582','1582 年 6 月 20 日夜')+"},at:'kameyama',side:['akechi'],who:['mitsuhide'],trad:'hist',src:['ewHonnoji'],zoom:[0.5,0.62],\n t:"+P('Honnō-ji: the march from Kameyama','本能寺：從龜山出兵')+",\n d:"+P("Mitsuhide has been ordered to reinforce Hideyoshi against the Mōri. He leaves Kameyama Castle in Tanba with about 13,000 men, but after crossing the Oinosaka pass he turns east toward Kyoto instead of west. Most of his soldiers are not told the target.","光秀奉命西援攻打毛利的秀吉。他率約一萬三千人從丹波龜山城出發，但翻越老之坂後不往西走，反而轉向東邊的京都。大部分士兵並不知道目標是誰。")+",\n r:[{p:['kameyama',[35.03,135.65],[35.0,135.7]],f:'akechi'}],\n units:"+J([U([35.01,135.57],'akechi','Kameyama Castle','龜山城'),U([35.04,135.63],'akechi','Oinosaka pass','老之坂'),U([35.0049,135.7593],'oda','Nobunaga at Honnō-ji','信長留宿本能寺'),U([35.012,135.758],'oda','Nobutada at Nijō','信忠在二條')])+"}")
d.sub('honnoji',"r:[{p:['kameyama',[35.0,135.68],'honnoji'],f:'akechi'}]","r:[{p:[[35.0,135.7],'honnoji'],f:'akechi'},{p:['honnoji','nijo'],f:'akechi'}],zoom:[0.16,0.2],\n units:"+J([U([35.0049,135.7593],'oda','Honnō-ji burns; Nobunaga dies','本能寺焚毀，信長自盡',1),U([35.012,135.758],'oda','Nobutada dies at Nijō','信忠死於二條御所',1),U([34.995,135.74],'akechi','Akechi army','明智軍')]))

# ---------- Korea ----------
d.addfield('korea',"grp:'korea',")
d.sub('korea',"date:{y:1592,y2:1598}","date:{y:1592,m:5,label:"+P('May–July 1592','1592 年 5–7 月')+"}")
i,j=d.span('korea'); e=d.t[i:j]
import re
e=re.sub(r"\n t:\[.*?\],\n d:\[.*?\],\n r:\[.*?\}\]\}","\n t:"+P('Korea: the first invasion','朝鮮：第一次出兵（文祿之役）')+",\n d:"+P("Hideyoshi sends some 150,000 men from Nagoya in Hizen to invade Korea, aiming at Ming China. They land at Busan in May 1592, take Hanseong (Seoul) within three weeks and Pyongyang by July, while another army pushes into Hamgyong in the north-east. At sea, Admiral Yi Sun-sin's fleet starts cutting their supply lines.","秀吉從肥前名護屋城派出約十五萬大軍入侵朝鮮，目標是明朝。1592 年 5 月在釜山登陸，三週內攻下漢城（首爾），7 月取得平壤，另一路軍攻入東北的咸鏡道。海上則有李舜臣的水軍開始切斷日軍補給線。")+",\n r:[{p:['hizennagoya','tsushima','busan',[36.0,128.6],[36.9,127.6],'hanseong',[38.2,126.4],'pyongyang'],f:'toyotomi'},{p:['hanseong',[38.0,127.6],[39.2,127.5],[40.6,129.2]],f:'toyotomi',g:1}],set:{korea_s:'toyotomi',korea_n:'toyotomi'}}",e,flags=re.S)
assert 'first invasion' in e
d.t=d.t[:i]+e+d.t[j:]
d.after('korea',"{id:'korea2',grp:'korea',ph:'hideyoshi',date:{y:1593,label:"+P('1593','1593 年')+"},at:'pyongyang',side:['joseon','toyotomi'],who:['hideyoshi'],src:['ewImjin'],\n t:"+P('Korea: Ming intervention and retreat to the coast','朝鮮：明軍參戰，日軍退守沿海')+",\n d:"+P("A Ming army retakes Pyongyang in February 1593. Short of supplies and harried by Korean guerrillas and Yi Sun-sin's navy, the Japanese abandon Hanseong in May and fall back to a chain of forts on the southern coast while peace talks drag on for years.","1593 年 2 月明軍收復平壤。日軍補給吃緊，又受朝鮮義兵與李舜臣水軍襲擾，5 月放棄漢城，退守南部沿海的一連串城砦（倭城），和談則拖延多年。")+",\n r:[{p:['pyongyang',[38.2,126.4],'hanseong',[36.4,128.0],'busan'],f:'toyotomi'}],set:{korea_n:'joseon'},\n unc:"+P('The Japanese held only a coastal strip in the south after 1593; the whole southern region is coloured to keep the map simple.','1593 年後日軍只控制南部沿海一帶；為了簡化，整個南部區域仍標為日軍。')+"}")
d.after('korea2',"{id:'korea3',grp:'korea',ph:'hideyoshi',date:{y:1597,y2:1598},at:'busan',side:['toyotomi','joseon'],who:['hideyoshi'],src:['ewImjin'],\n t:"+P('Korea: the second invasion and withdrawal','朝鮮：第二次出兵與撤退（慶長之役）')+",\n d:"+P("Talks fail and a second invasion lands in 1597. It is held in the south by Joseon and Ming forces. After Hideyoshi dies in September 1598 the regents order a withdrawal; at the Battle of Noryang, the last sea battle of the war, Yi Sun-sin is killed while attacking the departing fleet.","和談破裂，1597 年日軍第二次出兵，被朝鮮與明軍擋在南部。1598 年 9 月秀吉死後，五大老下令撤軍；戰爭最後一場海戰露梁海戰中，李舜臣在追擊撤退的日本艦隊時戰死。")+",\n r:[{p:['busan','tsushima','hizennagoya'],f:'toyotomi'}],set:{korea_s:'joseon'}}")

# ---------- Sekigahara ----------
d.addfield('sekigahara',"grp:'sekigahara',")
d.before('sekigahara',"{id:'seki_ueda',grp:'sekigahara',ph:'tokugawa',date:{y:1600,m:10,label:"+P('October 1600, days before the battle','1600 年 10 月，決戰前數日')+"},at:'ueda',side:['tokugawa','western'],who:['ieyasu'],src:['ewSekigahara'],\n t:"+P('Sekigahara: two armies converge','關原：兩軍會合')+",\n d:"+P("Ieyasu marches west along the Tōkaidō with the main Eastern Army. His son Hidetada takes some 38,000 men along the Nakasendō, stops to besiege the Sanada at Ueda Castle, and is delayed. Meanwhile the Western Army gathers at Ōgaki Castle, then moves by night to strong positions around Sekigahara.","家康率東軍主力沿東海道西進。其子秀忠率約三萬八千人走中山道，途中攻打真田氏的上田城而受阻延誤。西軍則先集結於大垣城，再連夜移到關原周圍的有利位置布陣。")+",\n r:[{p:['edo','odawara','sunpu','okazaki',[35.25,136.75]],f:'tokugawa'},{p:['edo',[36.2,139.0],'ueda'],f:'tokugawa',g:1},{p:['osaka','kyoto',[35.25,136.3],'ogaki','sekigahara'],f:'western'}],\n units:"+J([U([36.40,138.25],'tokugawa','Hidetada held up at Ueda','秀忠受阻於上田'),U([35.36,136.61],'western','Western Army at Ōgaki','西軍集結大垣')])+"}")
SK=lambda: None
ishida=U([35.373,136.462],'western','Ishida Mitsunari (Sasaoyama)','石田三成（笹尾山）')
shimazu=U([35.368,136.465],'shimazu','Shimazu Yoshihiro','島津義弘')
ukita=U([35.362,136.459],'western','Ukita Hideie','宇喜多秀家')
otani=U([35.355,136.455],'western','Ōtani Yoshitsugu','大谷吉繼')
koba=U([35.35,136.45],'western','Kobayakawa Hideaki (Matsuo-yama)','小早川秀秋（松尾山）')
mori=U([35.36,136.53],'mori','Mōri troops idle on Nangūsan','毛利軍按兵不動（南宮山）')
ieyasu=U([35.372,136.503],'tokugawa','Ieyasu (Momokubari-yama)','家康（桃配山）')
fuku=U([35.362,136.472],'tokugawa','Fukushima Masanori','福島正則')
d.before('sekigahara',"{id:'seki1',grp:'sekigahara',ph:'tokugawa',date:{y:1600,m:10,d:21,label:"+P('Morning, 21 October 1600','1600 年 10 月 21 日早上')+"},at:'sekigahara',side:['tokugawa','western'],who:['ieyasu','mitsunari'],src:['ewSekigahara'],zoom:[0.07,0.1],\n t:"+P('Sekigahara: the battle opens','關原：開戰')+",\n d:"+P("The Western Army holds the hills on three sides of the valley: Ishida on Sasaoyama, with Shimazu, Konishi, Ukita and Ōtani to his south, Kobayakawa on Matsuo-yama, and Mōri troops on Nangūsan behind the Eastern Army. As the morning fog lifts, the Eastern vanguard attacks, and Fukushima Masanori's men clash with Ukita's. For hours neither side gains much ground, and Kobayakawa and the Mōri do not move.","西軍占據山谷三面的高地：石田三成在笹尾山，島津、小西、宇喜多、大谷在其南方，小早川在松尾山，毛利軍則在東軍背後的南宮山。晨霧散去後東軍先鋒發動攻擊，福島正則與宇喜多秀家的部隊激戰。數小時內雙方互有進退，小早川與毛利軍則按兵不動。")+",\n units:"+J([ishida,shimazu,ukita,otani,koba,mori,ieyasu,fuku])+"}")
koba2=U([35.35,136.45],'tokugawa','Kobayakawa turns on the Western Army','小早川倒戈攻擊西軍')
otani2=U([35.355,136.455],'western','Ōtani\'s force destroyed','大谷軍潰滅',1)
ieyasu2=U([35.367,136.474],'tokugawa','Ieyasu moves up to Jinbano','家康前移至陣場野')
d.before('sekigahara',"{id:'seki2',grp:'sekigahara',ph:'tokugawa',date:{y:1600,m:10,d:21,label:"+P('Around midday, 21 October 1600','1600 年 10 月 21 日中午前後')+"},at:'sekigahara',side:['tokugawa','western'],who:['hideaki','ieyasu'],src:['ewSekigahara'],zoom:[0.07,0.1],\n t:"+P('Sekigahara: Kobayakawa defects','關原：小早川倒戈')+",\n d:"+P("Kobayakawa Hideaki's 15,600 men come down from Matsuo-yama and attack Ōtani Yoshitsugu's flank. Four smaller Western commanders posted to block him (Wakisaka, Kutsuki, Ogawa and Akaza) turn as well. Ōtani's force is destroyed and he takes his own life.","小早川秀秋的一萬五千六百人從松尾山殺下，攻擊大谷吉繼的側翼。原本被安排來防範他的脇坂、朽木、小川、赤座四隊也跟著倒戈。大谷軍潰滅，吉繼自盡。")+",\n r:[{p:[[35.35,136.45],[35.355,136.455]],f:'tokugawa'}],\n units:"+J([ishida,shimazu,ukita,otani2,koba2,mori,ieyasu2,fuku])+"}")
d.sub('sekigahara',"t:['Battle of Sekigahara','關原之戰'],","t:"+P('Sekigahara: the Western Army collapses','關原：西軍崩潰')+",zoom:[0.07,0.1],\n units:"+J([U([35.373,136.462],'western','Ishida flees','石田三成敗逃',1),U([35.362,136.459],'western','Ukita routed','宇喜多潰敗',1),U([35.368,136.465],'shimazu','Shimazu breaks out through the Eastern lines','島津正面突圍'),ieyasu2,koba2])+",")
d.sub('sekigahara',"r:[{p:['edo','odawara','sunpu','okazaki',[35.25,136.75],'sekigahara'],f:'tokugawa'},{p:['edo',[36.2,139.0],'ueda',[35.9,137.8],[35.45,136.9]],f:'tokugawa',g:1},{p:['osaka','kyoto',[35.25,136.3],'ogaki','sekigahara'],f:'western'}]",
 "r:[{p:[[35.368,136.465],[35.36,136.49],[35.33,136.55]],f:'shimazu'},{p:[[35.373,136.462],[35.42,136.38]],f:'western',g:1}]")

# ---------- Osaka ----------
d.addfield('osaka',"grp:'osaka',")
d.before('osaka',"{id:'osaka1',grp:'osaka',ph:'tokugawa',date:{y:1614,m:12,label:"+P('Winter 1614–15','1614 年冬至 1615 年初')+"},at:'osaka',side:['tokugawa','toyotomi'],who:['ieyasu','hideyori','nobushige'],trad:'hist',src:['ewOsaka'],zoom:[0.12,0.15],\n t:"+P('Osaka: the winter siege','大坂冬之陣')+",\n d:"+P("Ieyasu moves against Hideyoshi's son Hideyori, who still holds Osaka Castle with an army of masterless samurai. The Tokugawa besiege the castle with about 200,000 men. Sanada Nobushige's earthwork, the Sanada-maru on the south side, beats back heavy attacks. A truce follows, and the Tokugawa use it to fill in the castle's moats.","家康出兵討伐仍據有大坂城的秀吉之子秀賴，城中聚集大批浪人。德川方以約二十萬人包圍大坂城。真田信繁在城南構築的「真田丸」擊退猛攻。隨後雙方議和，德川方趁機填平大坂城的護城河。")+",\n r:[{p:['fushimi','osaka'],f:'tokugawa'},{p:['kyoto',[34.8,135.6],'osaka'],f:'tokugawa'}],\n units:"+J([U([34.687,135.526],'toyotomi','Osaka Castle','大坂城'),U([34.676,135.524],'toyotomi','Sanada-maru holds','真田丸擊退攻勢'),U([34.651,135.512],'tokugawa','Ieyasu\'s camp (Chausuyama)','家康本陣（茶臼山）'),U([34.672,135.55],'tokugawa','Tokugawa siege lines','德川包圍軍')])+"}")
d.sub('osaka',"date:{y:1614,y2:1615}","date:{y:1615,m:6,label:"+P('June 1615','1615 年 6 月')+"}")
d.sub('osaka',"t:['The sieges of Osaka','大坂冬之陣與夏之陣'],","t:"+P('Osaka: the summer campaign and the fall of the castle','大坂夏之陣與落城')+",zoom:[0.12,0.15],")
i,j=d.span('osaka'); e=d.t[i:j]
e=re.sub(r"\n d:\[.*?\],\n alt:","\n d:"+P("With its moats gone, Osaka cannot stand another siege. In the summer of 1615 the Toyotomi army fights in the open south of the castle, at Tennōji. Sanada Nobushige leads a charge that reaches close to Ieyasu's headquarters before he is killed. The castle falls and burns, and Hideyori and his mother Yodo-dono take their own lives. The age of war is over.","護城河已被填平，大坂城無法再守。1615 年夏，豐臣軍在城南的天王寺一帶出城野戰。真田信繁率軍突擊，一度逼近家康本陣後戰死。大坂城陷落焚毀，秀賴與母親淀殿自盡。戰國亂世至此結束。")+",\n alt:",e,flags=re.S)
e=e.replace("r:[{p:['fushimi','osaka'],f:'tokugawa'},{p:['kyoto',[34.8,135.6],'osaka'],f:'tokugawa'}]","r:[{p:['tennoji',[34.66,135.505],[34.651,135.512]],f:'toyotomi'},{p:['tennoji','osaka'],f:'tokugawa'}],\n units:"+J([U([34.652,135.514],'toyotomi','Sanada charge at Tennōji','真田於天王寺突擊',1),U([34.64,135.52],'tokugawa','Ieyasu\'s headquarters','家康本陣'),U([34.687,135.526],'toyotomi','Osaka Castle falls','大坂城陷落',1)]))
d.t=d.t[:i]+e+d.t[j:]
d.save(); print('ok')
