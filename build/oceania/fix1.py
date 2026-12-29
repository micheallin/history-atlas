import re
def ed(f,rs):
    s=open(f).read()
    for a,b in rs:
        assert s.count(a)>=1,(f,a[:60]); s=s.replace(a,b,1)
    open(f,'w').write(s)
bb=re.search(r"Blackbirding\|[^;']*",open('pacific.js').read()).group(0)
ed('pacific.js',[("'Peruvian slave raids|祕魯奴隸船劫掠;",f"'{bb};"),(";1875 Fiji measles outbreak|1875 年斐濟麻疹疫情",""),("'Ataï|阿塔伊;New Caledonia'","'1878 Kanak revolt|1878 年卡納克起義;New Caledonia'"),
("Admission Act (Hawaii)|","Hawaii Admission Act|"),("Nuclear testing by France|","France and weapons of mass destruction|"),
("Obligations of States in Respect of Climate Change|各國氣候義務諮詢意見","Obligations of States in respect of Climate Change (ICJ)|各國氣候義務諮詢意見（國際法院）|https://www.icj-cij.org/case/187"),
("'Bougainville independence movement|布干維爾獨立運動","'Autonomous Region of Bougainville|布干維爾自治區"),
("A.S.events.sort((a,b)=>a.date.y-b.date.y||(a.date.m||0)-(b.date.m||0)||(a.date.d||0)-(b.date.d||0));","A.S.events.sort((a,b)=>a.date.y-b.date.y||(a.date.m||0)-(b.date.m||0)||(a.date.d||0)-(b.date.d||0));\nA.S.events.push(A.S.events.splice(A.S.events.findIndex(x=>x.id==='now'),1)[0]);")])
ed('ausmod.js',[("Pacific Islands Labourers Act 1901","Pacific Island Labourers Act 1901"),
("a customs officer may give any arrival a dictation test of fifty words in any European language. A Chinese merchant may get it in Swedish.","a customs officer may give any arrival a dictation test of fifty words in any European language, and so can choose one the person does not know."),
("海關人員可以用任何一種歐洲語言，要入境者聽寫五十個字，華商可能碰上瑞典文。","海關人員可以用任何一種歐洲語言，要入境者聽寫五十個字，大可挑一種對方不懂的。"),
("Vida Goldstein runs for the Senate in 1903 and travels to America to tell the President about it.","Vida Goldstein speaks about it in America the same year, and in 1903 she runs for the Senate."),
("維達‧戈德斯坦 1903 年競選參議員，還到美國向總統介紹此事。","維達‧戈德斯坦同年到美國演講此事，1903 年競選參議員。"),
("234 of them die, and five Australians.","231 of them die, and four Australians."),("二百三十四人喪生，另有五名澳洲人死亡","二百三十一人喪生，另有四名澳洲人死亡"),
("More than 25,000 of the 47,000 inhabitants are flown out in a week.","Over 30,000 of the 47,000 inhabitants are evacuated, most of them by air."),("四萬七千居民中，有二萬五千多人一週內被空運撤離。","四萬七千居民中，有三萬多人撤離，多半靠空運。"),
("The Snowy River itself is left with one per cent","The Snowy River itself is left with about one per cent"),("雪河本身只剩百分之一的水","雪河本身只剩約百分之一的水")])
ed('nzstory.js',[("they are the same people, a thousand years apart","they are the same people, centuries apart"),
("Marion du Fresne has read Rousseau and trusts everyone.","Marion du Fresne likes the people he meets and trusts them completely."),("馬里翁‧迪‧弗雷納讀過盧梭，誰都信任。","馬里翁‧迪‧弗雷納很喜歡當地人，對他們毫無戒心。"),
("e('settle','rights',[1995,5,22]","e('settle','rights',{y:1995,m:11}"),
("In his prison Nelson Mandela hears of it, and says it was as if the sun came out.","Nelson Mandela, who heard of it in prison, later says it was as if the sun had come out."),("獄中的曼德拉聽說後形容，彷彿太陽出來了。","曼德拉在獄中聽說此事，後來形容彷彿太陽出來了。"),
("'Gallipoli campaign|加里波利之戰;New Zealand in World War I","'Battle of Chunuk Bair|楚努克拜爾之戰;New Zealand in World War I"),
("The company’s surveyors","The Company’s surveyors")])
