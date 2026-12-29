import sys
D={1661:('3',''),1658:('3','8'),1676:('12',''),1710:('12',''),1625:('6','')}
T={
1459:('The Yorkists beat a larger Lancastrian army at Blore Heath, early in the Wars of the Roses.','玫瑰戰爭初期，約克派在布洛希思擊敗人數較多的蘭開斯特軍。'),
1463:('Mehmed II conquers the kingdom of Bosnia, which ends with the death of its last king, Stephen Tomašević.','穆罕默德二世征服波士尼亞，末代國王斯捷潘‧托馬舍維奇身亡，王國告終。'),
1470:('The Ottomans take Negroponte, a Venetian stronghold on the Greek island of Euboea.','鄂圖曼攻下希臘埃維亞島上的威尼斯據點內格羅蓬特。'),
1490:('Matthias Corvinus, king of Hungary, dies in Vienna, which he had conquered.','匈牙利國王馬加什一世在他征服的維也納去世。'),
1509:('France, for the League of Cambrai, beats Venice at Agnadello and goes on to occupy the rest of Lombardy.','康布雷同盟的法國軍隊在阿尼亞德洛擊敗威尼斯，接著占領倫巴底其餘地區。'),
1514:('Lithuanians and Poles beat a Muscovite army at Orsha; the main contemporary account says it was much larger than theirs.','立陶宛與波蘭軍在奧爾沙擊敗莫斯科大軍；據當時的主要記載，對方人數遠多於己方。'),
1524:('Peasants in the German lands rise against their lords; the revolt goes on into 1525.','德意志各地農民起而反抗領主，起事延續到 1525 年。'),
1528:('The admiral Andrea Doria leaves the French side for Charles V, and gives the republic of Genoa a new constitution.','海軍將領安德烈亞‧多里亞脫離法國、投向查理五世，並為熱那亞共和國制定新憲制。'),
1533:('Henry VIII marries Anne Boleyn; the pope excommunicates him.','亨利八世迎娶安妮‧博林，教宗將他逐出教會。'),
1538:('Barbarossa’s Ottoman fleet beats the Holy League’s fleet under Andrea Doria at Preveza.','巴巴羅薩率鄂圖曼艦隊，在普雷韋扎擊敗安德烈亞‧多里亞率領的神聖同盟艦隊。'),
1559:('The peace of Cateau-Cambrésis ends the Italian Wars, which had begun in 1494.','《卡托—康布雷西和約》結束始於 1494 年的義大利戰爭。'),
1561:('Gotthard Kettler, last master of the Livonian Order, turns Lutheran and dissolves its state under the protection of the king of Poland.','立窩尼亞騎士團末任團長凱特勒改信路德宗，在波蘭國王保護下結束騎士團國家。'),
1563:('The Council of Trent closes, having set out Catholic doctrine on the points disputed with the Protestants.','特倫特大公會議閉幕，就與新教爭論之處闡明天主教教義。'),
1568:('Dutch rebels win at Heiligerlee, their first victory in the Eighty Years’ War.','荷蘭起義軍在海利赫萊獲勝，是八十年戰爭中的首場勝利。'),
1590:('Henry IV beats the Catholic League at Ivry and goes on to besiege Paris.','亨利四世在伊夫里擊敗天主教同盟，接著圍攻巴黎。'),
1610:('Henry IV of France is stabbed to death in Paris by François Ravaillac. His young son becomes Louis XIII.','法王亨利四世在巴黎遭拉瓦亞克刺殺，年幼的兒子路易十三繼位。'),
1617:('By the peace of Stolbovo, Russia gives Ingria and Kexholm in Karelia to Sweden.','俄羅斯依《斯托爾博沃和約》把英格利亞與卡累利阿的凱克斯霍爾姆割給瑞典。'),
1710:('A Franco-Spanish army fights the allies at Villaviciosa. Both sides claim victory, but the allies fall back to Barcelona.','法西聯軍與反法同盟軍在維拉維西奧薩交戰，雙方都自稱獲勝，但同盟軍退往巴塞隆納。'),
1712:('Marshal Villars wins at Denain and goes on to retake France’s border fortresses.','維拉爾元帥在德南獲勝，接著收復法國邊境要塞。'),
1762:('Elizabeth of Russia dies just as Frederick II of Prussia, hard pressed by her armies, is thinking of surrender.','俄羅斯女皇伊莉莎白去世，此時普魯士的腓特烈二世正被俄軍逼得考慮投降。'),
1773:('Pugachev, at the head of the Yaik Cossacks, claims to be the dead tsar Peter III and leads a great revolt.','普加喬夫率雅伊克哥薩克起事，自稱是已故沙皇彼得三世。'),
1774:('The Ottomans make peace with Russia at Küçük Kaynarca and lose their overlordship of the Crimean khanate.','鄂圖曼在庫楚克—凱納吉與俄羅斯議和，失去對克里米亞汗國的宗主權。'),
1784:('Beaumarchais’s comedy The Marriage of Figaro, which the censors had refused to license, opens in Paris.','博馬舍的喜劇《費加洛的婚禮》先前遭審查單位拒發許可，終於在巴黎公演。'),
}
seen=set()
for f in('an/a1.txt','an/a2.txt'):
  o=[]
  for l in open(f).read().strip('\n').split('\n'):
    p=l.split('|');y=int(p[0])
    if y in D: p[1],p[2]=D[y]
    if y in T: p[5],p[6]=T[y];seen.add(y)
    o.append('|'.join(p))
  open(f,'w').write('\n'.join(o)+'\n')
print(set(T)-seen)
