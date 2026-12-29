S={
('1836','7'):("","28",None,None,None),
('1838','5'):("","",None,None,None),
('1840','5'):(None,"6","The Penny Black, the world’s first adhesive postage stamp, goes on official sale in Britain.","世界第一枚背膠郵票「黑便士」在英國正式發售。",None),
('1842','5'):(None,None,"Fire destroys about a third of the buildings in the old city of Hamburg.","大火燒毀漢堡舊城約三分之一的建築。",None),
('1843','9'):(None,None,"A rising in Athens makes King Otto agree to a constitution, which follows in 1844.","雅典起事，迫使國王奧托同意立憲，憲法於次年頒布。",None),
('1861','17'):(None,None,"Victor Emmanuel II takes the title of king of Italy.","維克多‧伊曼紐二世就任義大利國王。",None),
('1870','20'):(None,None,"Italian troops enter Rome, which is made the capital of Italy the next year.","義大利軍進入羅馬，羅馬次年成為義大利首都。",None),
('1887','6'):("","",None,None,None),
('1893','8'):("7","25",None,None,None),
('1906','4'):(None,None,"A conference at Algeciras ends a crisis between France and Germany over Morocco.","阿爾赫西拉斯會議結束法國與德意志之間的摩洛哥危機。",None),
('1943','2'):(None,None,"The German 6th Army, out of food and ammunition, surrenders at Stalingrad.","彈盡糧絕的德軍第六軍團在史達林格勒投降。",None),
('1889','5'):(None,None,"The Paris world’s fair opens, with the new Eiffel Tower as its landmark.","巴黎世界博覽會開幕，新建的艾菲爾鐵塔是會場地標。",None),
}
n=0;o=[]
for l in open('an/d1.txt').read().strip('\n').split('\n'):
  p=l.split('|')
  for (y,k),v in S.items():
    if p[0]==y and k in(p[1],p[2]):
      if y=='1861' and p[2]!='17':continue
      n+=1
      if y=='1836':p[1],p[2]='7','28'
      else:
        for i,x in zip((1,2,5,6),v[:4]):
          if x is not None:p[i]=x
      break
  if p[0]=='1826' and p[3].startswith('Ausp'):p[1],p[2]='6','15'
  o.append('|'.join(p))
print(n);open('an/d1.txt','w').write('\n'.join(o)+'\n')
