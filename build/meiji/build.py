"""Builds data/meiji.js. Usage: python3 build/meiji/build.py <atlas-template dir> <out.js>
Then: python3 -I build/regions.py meiji data/meiji.js geo/japanfull.js geo/regions-meiji.js"""
import sys
sys.dont_write_bytecode=True
from base import *
import ev1,ev2
from jslit import lit,event
A0=dict(meta=dict(id='meiji',title=['Meiji Restoration Atlas','明治維新地圖'],short=['Meiji Restoration','明治維新'],
 sub=['From the black ships to the last stand of the samurai (1853–1878): how the shogunate fell, who fought whom, and what famous books made of it','從黑船到武士的最後一戰（1853–1878）：幕府如何倒下、誰和誰開戰，以及名著怎麼寫這段歷史'],accent='#9c3226'),
map=dict(geo='japanfull',bbox=[20.4,49.5,120,151],gridStep=2,focusSpan=[2.2,3.0],regionReach=.3,
 views=dict(all=dict(n=['All Japan','全圖'],bbox=[20.5,49.4,121,150]),main=dict(n=['Main islands','本州・四國・九州'],bbox=[30.5,42,128.8,143]),west=dict(n=['West','西日本'],bbox=[30.9,35.8,129,136.2]),central=dict(n=['Kyoto to Edo','京都至江戶'],bbox=[34,37,135,140.6]),north=dict(n=['North-east','東北'],bbox=[36.6,41,138,142.2]),hokkaido=dict(n=['Hokkaido','北海道'],bbox=[41,46,139,149]),ryukyu=dict(n=['Ryukyu','琉球'],bbox=[23.9,31.5,122.4,132]),ezo=dict(n=['Hakodate','箱館'],bbox=[41.2,42.6,139.5,141.7])),
 labels=[dict(ll=[38.8,135.0],n=['Sea of Japan','日本海'],k='sea'),dict(ll=[32.6,138.5],n=['Pacific Ocean','太平洋'],k='sea'),dict(ll=[34.0,132.8],n=['Seto Inland Sea','瀨戶內海'],k='sea'),dict(ll=[41.35,140.55],n=['Tsugaru Strait','津輕海峽'],k='sea')],
 control0={**{k:'other' for k,v in PL.items() if v['k']=='region'},**{k:'tokugawa' for k in ['kanto','mitoR','koshin','tokai','owari','omi','kyotoR','osakaR','kii','hamadaR','kokuraR','nagasakiR']},'ezoN':'ainu','kurilS':'ainu','karafutoR':'ainu','kurilN':'foreign','ryukyuR':'ryukyu','amamiR':'satsuma','aizuR':'aizu','choshuR':'choshu','satsumaR':'satsuma','tosaR':'tosa','sagaR':'saga'}),
groups=dict(four=['Second Chōshū expedition','第二次長州征討（四境戰爭）'],tobaf=['Battle of Toba–Fushimi','鳥羽・伏見之戰'],nagaokaG=['Hokuetsu War (Nagaoka)','北越戰爭（長岡）'],aizuG=['Battle of Aizu','會津戰爭'],hakoG=['Battle of Hakodate','箱館戰爭'],seinanG=['Satsuma Rebellion','西南戰爭']),
traditions=dict(hist=dict(n=['Historical record','史料與史學研究'],short=['History','史實'],c='#2f6f8f',d=['What letters, diaries, official records and modern historians support.','書信、日記、官方紀錄與現代史學研究所支持的說法。']),
 legend=dict(n=['Popular legend','流傳的說法'],short=['Legend','傳說'],c='#b5532d',d=['Stories that later biographies, novels and dramas made famous but that the evidence does not support, or supports only in part. What individual books say is shown separately under each event.','後世傳記、小說與戲劇使之深入人心，但證據不足或只有部分屬實的故事。各部著作的寫法另外列在事件下方。'])),
phases=[dict(id=i,c=c,n=n,span=[s,s]) for i,c,n,s in [('open','#4f7f9f',['The black ships','黑船與開國'],'1853–1862'),('joi','#8a7a4a',['Expel the barbarians','攘夷與長州'],'1863–1866'),('fall','#d07a1e',['The shogunate ends','幕府落幕'],'1867–1868'),('boshin','#b03a2e',['The Boshin War','戊辰戰爭'],'1868–1869'),('state','#5b6f2f',['A new state','新國家'],'1869–1876'),('seinan','#4a4a5a',['The Satsuma Rebellion','西南戰爭'],'1877–1878')]],
factions=F,people=PE,places=PL,sources=SRC,
intro=[["In 25 years Japan went from a country of some 260 domains with tightly limited foreign contact to a centralised state with a conscript army. This atlas follows that change from Perry's arrival in 1853 to the deaths of Saigō and Ōkubo.","短短二十五年，日本從兩百六十多個藩組成的鎖國之國，變成擁有徵兵軍隊的中央集權國家。本圖從 1853 年培里來航，一路走到西鄉與大久保之死。"],
 ["Where a famous book tells the story its own way, the event shows what it says. Orange boxes mark popular stories that the evidence does not fully support.","知名著作若對某個事件有自己的寫法，會列在該事件下方。橘色框則是廣為流傳、但證據不完全支持的說法。"]],
caveats=[["Dates are in the Western calendar. Japan used a lunar calendar until the end of 1872, so Japanese books give different days: the Battle of Toba–Fushimi, 27 January 1868, began on the third day of the first month. Where a source gave only the lunar date it was converted for this atlas.","日期一律採西曆。日本到 1872 年底為止使用舊曆，所以日文書的日期會不同，例如 1868 年 1 月 27 日開打的鳥羽・伏見之戰，舊曆是正月初三。資料只有舊曆日期時，由本圖換算。"],
 ["Regions are rough shapes, not the borders of about 260 real domains. Each carries one colour, so small domains and shogunate lands inside it do not show.","區域只是大概範圍，不是兩百六十多個藩的真實邊界。每區只有一個顏色，區內的小藩與幕府直轄地沒有另外標出。"],
 ["After the domains are abolished in 1871 the map keeps the old names, so that the same area can be followed throughout.","1871 年廢藩置縣之後，地圖仍沿用舊藩名，方便前後對照同一地區。"],
 ["Ezo and the southern Kurils were home to the Ainu. The Matsumae domain and the shogunate held posts there, so one colour cannot show real control. Ryukyu keeps its own colour until 1879, when it was annexed; that scene opens the next atlas, Empire of Japan.","蝦夷地與南千島是愛努人的家園，松前藩與幕府只設據點，單一顏色無法完全表示實際控制。琉球到 1879 年才被併為沖繩縣，所以在這裡一直保有自己的顏色；那一幕放在下一個故事「帝國日本」的開頭。"],
 ["In early 1868 the western domains went over to the new government one by one. The map changes them all at once, after Yoshinobu's flight.","1868 年初，西日本諸藩是陸續歸順新政府的；地圖簡化為慶喜逃離大坂後一次變色。"],
 ["Troop and casualty figures vary between sources, sometimes widely. Rounded figures are used.","兵力與傷亡數字各資料出入不小，本圖採約略數字。"],
 ["Quotations from Japanese works were translated for this atlas. Summaries of the books rest on publishers' descriptions and reference articles, not on a full reading of each one.","日文著作的引文由本圖自行翻譯。各書內容摘要依據出版社介紹與百科條目，並非逐本通讀原書。"],
 ["Family crests are simplified drawings. Sides marked with a character did not use that character as a flag.","家紋為簡化繪製。以單字標示的勢力，並非真的用該字當旗幟。"]],
power=dict(title=['Why did the shogunate fall so fast?','幕府為什麼倒得這麼快？'],body=[["In 1867 the Tokugawa still held more land than anyone else. What they had lost was authority. The shogunate had signed treaties it could not refuse, asked the lords for advice, lost a war to a single domain in 1866, and finally found the emperor's banner on the other side. Watch the map: after Toba–Fushimi western Japan changes colour almost without fighting.","1867 年的德川家仍擁有最多的土地，失去的是威信：簽下無法拒絕的條約、開口向大名徵詢意見、1866 年輸給單獨一個藩，最後發現天皇的錦旗站在對面。看地圖就知道，鳥羽・伏見之戰後，西日本幾乎不戰就變了色。"]]))
key=lambda e:(e['date']['y'],e['date'].get('m',1),e['date'].get('d',1))
for a,b in zip(EV,EV[1:]):
    if key(a)>key(b): print('ORDER',a['id'],b['id'])
s="/* Meiji Restoration atlas. Generated by build/meiji/build.py; edit those files, not this one. */\nwindow.ATLAS_DATA=window.ATLAS_DATA||{};\nwindow.ATLAS_DATA['meiji']={\n"
s+=',\n'.join(k+':'+('{\n'+',\n'.join('  '+a+':'+lit(b) for a,b in v.items())+'}' if k in('factions','people','places','sources') else lit(v)) for k,v in A0.items())
s+=',\nevents:[\n'+',\n'.join(event(e) for e in EV)+'\n]};\n'
open(sys.argv[2],'w').write(s); print(len(EV),'events',len(s),'chars',sum(len(e.get('works',[])) for e in EV),'works')
