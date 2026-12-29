R={1382:'Tokhtamysh',1235:'Frederick II, Holy Roman Emperor',1406:'Republic of Pisa',1262:'Icelandic Commonwealth',1175:'Battle of Legnano',1126:'Soběslav I, Duke of Bohemia'}
D={1292:('11','30'),1293:('',''),1319:('7','8'),1324:('',''),1335:('',''),1391:('',''),1405:('',''),1427:('10',''),1438:('3','17'),1446:('',''),1022:('',''),1044:('',''),1046:('',''),1076:('',''),1080:('10','14'),1129:('',''),1164:('',''),1172:('',''),1175:('',''),1178:('',''),1196:('',''),1220:('11',''),1235:('','')}
for f in('an/b1.txt','an/c1.txt'):
  o=[]
  for l in open(f).read().strip('\n').split('\n'):
    p=l.split('|');y=int(p[0])
    if y in R:p[3]=R[y]
    if y in D:p[1],p[2]=D[y]
    o.append('|'.join(p))
  open(f,'w').write('\n'.join(o)+'\n')
print('\n'.join(R.values()),file=open('an/t7.txt','w'))
