S={ # year:(m,d,art,en,zh,ten,tzh) None=keep
1330:(None,None,None,"The Serbs beat the Bulgarians, whose tsar dies; the balance of power in the Balkans shifts to Serbia.","塞爾維亞擊敗保加利亞，後者沙皇身亡，巴爾幹的均勢倒向塞爾維亞。",None,None),
1302:(None,None,None,"Flemish townsmen on foot defeat an army of French knights at Courtrai.","法蘭德斯市民步兵在科特賴克擊敗法國騎士大軍。",None,None),
1334:('7','19',None,"The first stone is laid for the bell tower of Florence cathedral, designed by Giotto.","喬托設計的佛羅倫斯主教座堂鐘樓奠基。",None,None),
1342:('9','',None,"Florence, in economic crisis, makes Walter of Brienne its ruler; he is driven out in July of the next year.","陷入經濟危機的佛羅倫斯請布里耶納的瓦爾特主政，次年七月便將他逐出。",None,None),
1359:(None,None,None,"Berdi Beg, khan of the Golden Horde, dies, murdered by most accounts, and a long run of civil wars follows.","金帳汗國可汗別兒迪別去世，多數記載說是遇害；此後內戰連年。",None,None),
1368:(None,None,'Algirdas',None,None,None,None),
1011:(None,None,None,"Viking raiders take Canterbury and carry off its archbishop, Ælfheah.","維京人攻入坎特伯里，擄走大主教艾爾夫赫亞克。",None,None),
1012:(None,None,None,"Archbishop Ælfheah, who has refused to be ransomed, is killed by his Viking captors at Greenwich.","大主教艾爾夫赫亞克拒絕讓人贖身，在格林威治被擄走他的維京人殺害。",None,None),
1028:(None,None,None,"Zoë marries Romanos Argyros as her father, Emperor Constantine VIII, is dying; the couple then take the throne.","皇帝君士坦丁八世臨終之際，女兒佐伊與羅曼努斯‧阿吉魯斯成婚，兩人隨即登基。",None,None),
1089:(None,None,None,"King Zvonimir of Croatia dies; his son and heir has died before him.","克羅埃西亞國王茲沃尼米爾去世，兒子（繼承人）已先他而死。",None,None),
1090:('9','7',None,"The rule of Abdallah, last Zirid emir of Granada, ends, and the Almoravids take over; in exile he writes his memoirs.","格拉納達齊里王朝末代埃米爾阿卜杜拉失位，由穆拉比特王朝接手；他在流放中寫下回憶錄。",None,None),
1092:(None,None,None,"William Rufus begins a castle at Carlisle, in a region until then still counted as part of Scotland.","威廉‧魯弗斯在卡萊爾開始築城，當地在此之前仍被視為蘇格蘭的一部分。","A castle at Carlisle","卡萊爾築城"),
1165:(None,None,'Antipope Paschal III',"Antipope Paschal III, backed by Barbarossa, declares Charlemagne a saint.","受紅鬍子腓特烈支持的對立教宗巴斯加三世宣布查理曼為聖人。",None,None),
1168:(None,None,None,"Valdemar I of Denmark takes Arkona on Rügen and destroys the temple of the Slavic god Svetovit; some date it to 1169.","丹麥國王瓦爾德馬一世攻下呂根島的阿爾科納，摧毀斯拉夫神斯維托維特的神廟；也有人定在 1169 年。",None,None),
1172:(None,None,None,"At Avranches Henry II of England is cleared of guilt for Becket’s murder, swears to go on crusade and is reconciled with the church.","英格蘭國王亨利二世在阿夫朗什獲免貝克特之死的罪責，立誓參加十字軍，與教會和解。","Compromise of Avranches","阿夫朗什和解"),
1175:(None,None,None,"Barbarossa and the Lombard League face each other at Montebello but negotiate instead of fighting; war resumes the next year.","紅鬍子腓特烈與倫巴底聯盟在蒙特貝洛對峙，改以談判收場；次年戰事再起。","Talks at Montebello","蒙特貝洛談判"),
1227:(None,None,None,"The count of Holstein and his allies beat Valdemar II at Bornhöved, and Denmark has to withdraw from northern Germany.","霍爾斯坦伯爵與盟友在博恩赫弗德擊敗瓦爾德馬二世，丹麥被迫退出德意志北部。",None,None),
1251:(None,None,None,"Crowds in northern France set out to rescue Louis IX in the East; after attacks on clergy and Jews, the regent Blanche has them dispersed.","法國北部大批民眾動身要解救身在東方的路易九世；途中攻擊教士與猶太人，攝政布朗歇下令驅散。",None,None),
1283:(None,None,None,"Dafydd, last native prince of Wales, is executed at Shrewsbury.","威爾斯最後一位本土親王達菲茲在什魯斯伯里遭處決。",None,None),
}
for f in('an/b1.txt','an/c1.txt'):
  o=[]
  for l in open(f).read().strip('\n').split('\n'):
    p=l.split('|');y=int(p[0])
    if y in S and not(y==1086):
      for i,v in zip((1,2,3,5,6,7,8),S[y]):
        if v is not None:p[i]=v
    o.append('|'.join(p))
  if 'c1' in f and not any(l.startswith('1029|') for l in o):
    o.append("1029|||Olaf II of Norway||Håkon Eiriksson, who rules Norway for Cnut, is lost at sea; the exiled king Olaf sees his chance to return.|替克努特治理挪威的哈康‧埃里克松在海上失蹤，流亡的國王奧拉夫認為是返國的機會。|Cnut’s regent lost at sea|克努特的攝政葬身大海")
    o.sort(key=lambda l:int(l.split('|')[0]))
  open(f,'w').write('\n'.join(o)+'\n')
