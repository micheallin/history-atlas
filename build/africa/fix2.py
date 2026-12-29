R={'swars.js':[
("In all perhaps 65,000 of 80,000 Herero and 10,000 of 20,000 Nama die.","In all 40,000 to 80,000 Herero, about four in five, and 10,000 Nama, half the people, die."),
("總計約八萬赫雷羅人中的六萬五千人、兩萬納馬人中的一萬人喪生。","總計四萬到八萬名赫雷羅人（約全族八成）與一萬名納馬人（約半數）喪生。"),
("Rhodesian planes and fewer than 200 paratroopers strike the camps at Chimoio and Tembue and kill well over 1,000.","Rhodesian planes and fewer than 200 soldiers strike the camps at Chimoio and Tembue and kill well over 1,000 people, hundreds of them civilians."),
("羅德西亞的飛機與不到兩百名傘兵，突襲希莫尤與騰布埃營地，殺死遠超過一千人。","羅德西亞的飛機與不到兩百名士兵，突襲希莫尤與騰布埃營地，殺死遠超過一千人，其中數百人是平民。"),
("will not buy a week’s bus fares","cannot pay for a bus ride"),("還不夠搭一週公車","連一趟公車都搭不起"),
("He is shot within two weeks.","He is shot within two weeks. The words in the title come from a friend’s account written 17 years later."),
("不到兩週便中彈身亡。","不到兩週便中彈身亡。標題那句話，出自友人十七年後的記述。")],
'safrica.js':[
("About 26,000 Boer women and children die, four in five of them children.","Nearly 28,000 Boers die, 24,000 of them children under 16."),
("約兩萬六千名波耳婦孺死亡，五分之四是兒童。","將近兩萬八千名波耳人死亡，其中兩萬四千人是未滿十六歲的孩子。"),
("69 die in the count long accepted, many shot in the back.","69 die in the count long accepted, at least 91 by recent research, many shot in the back."),
("長期公認的死亡人數是 69 人，許多人背部中彈。","長期公認的死亡人數是 69 人，近年研究則認為至少 91 人，許多人背部中彈。")],
'scramble.js':[("from 11,000 to 90,000","from 11,000 to more than 100,000"),("從一萬一千到九萬，說法不一","從一萬一千到十萬以上，說法不一"),
("longer than any other on earth","longer than any other living president"),("任期為全球最長","是全球在任最久的總統"),
("French guns kill at least 35 of them","French guns kill at least 35 of them, some say up to 300"),("法軍開槍，至少三十五人死亡。","法軍開槍，至少三十五人死亡，也有人說多達三百人。")]}
for f,l in R.items():
  s=open(f).read()
  for a,b in l:
    assert s.count(a)==1,(f,a,s.count(a)); s=s.replace(a,b)
  open(f,'w').write(s)
