f='an/a2.txt'; L=open(f).read().strip('\n').split('\n')
D={1617:('3','9'),1754:('8','23'),1624:('8','12'),1630:('6',''),1652:('5','29'),1614:('',''),1611:('',''),1681:('',''),1686:('9',''),1730:('',''),1742:('7','28')}
T={1629:('Emperor Ferdinand II orders the Protestants to give back church lands they have taken over.','皇帝斐迪南二世下令新教徒歸還所占的教會土地。'),
1685:('Louis XIV revokes the Edict of Nantes; over the next decades at least 200,000 Protestants leave France.','路易十四廢除《南特敕令》，此後數十年間至少二十萬新教徒離開法國。'),
1691:('Louis of Baden beats the Ottomans at Slankamen.','巴登的路易在斯蘭卡門擊敗鄂圖曼軍。'),
1771:('An outbreak of plague that kills about 200,000 people in and around Moscow sets off a riot.','莫斯科一帶約二十萬人死於瘟疫，並引發暴動。'),
1781:('Joseph II lifts important parts of serfdom in the Habsburg lands.','約瑟夫二世在哈布斯堡領地廢除農奴制的若干重要束縛。'),
1728:('Fire destroys more than a quarter of Copenhagen, including its university library.','大火燒毀哥本哈根四分之一以上的城區，包括大學圖書館。')}
o=[]
for l in L:
  p=l.split('|'); y=int(p[0])
  if y in D: p[1],p[2]=D[y]
  if y in T: p[5],p[6]=T[y]
  if y==1698: p[3]='Streltsy uprising'
  o.append('|'.join(p))
open(f,'w').write('\n'.join(o)+'\n')
