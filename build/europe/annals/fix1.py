import re
f='an/a1.txt'; L=open(f).read().split('\n')
D={1463:('',''),1480:('8',''),1488:('2',''),1489:('3','14'),1502:('2','12'),1505:('',''),1507:('4',''),1510:('2','15'),1528:('',''),1535:('',''),1536:('',''),1539:('8','10'),1541:('8','21'),1542:('',''),1544:('4','14'),1561:('','')}
o=[]
for l in L:
  p=l.split('|')
  if p[0].isdigit() and int(p[0]) in D: p[1],p[2]=D[int(p[0])]
  if p[0]=='1488': p[5]='The Portuguese captain Bartolomeu Dias rounds the southern tip of Africa and lands at what is now Mossel Bay.';p[6]='葡萄牙船長迪亞士繞過非洲南端，在今日的莫塞爾灣登岸。'
  if p[0]=='1480': p[5]='An Ottoman force seizes Otranto in southern Italy; by the traditional account about 800 inhabitants are killed for refusing to convert.';p[6]='鄂圖曼軍攻占義大利南部的奧特朗托；傳統說法是約八百名居民因拒絕改宗遭殺害。'
  if p[0]=='1536': p[5]='Henry VIII starts closing the monasteries of England; by 1541 all are gone and their property is the crown’s.';p[6]='亨利八世開始關閉英格蘭的修道院，到 1541 年全部解散，財產歸王室。'
  o.append('|'.join(p))
open(f,'w').write('\n'.join(o))
