import re,sys,os
for a in sys.argv[1:]:
  f='/tmp/w/wiki/'+a.replace(' ','_')+'.txt'
  if not os.path.exists(f):print('##',a,'MISSING');continue
  t=open(f).read(); i=t.find('Events[edit]'); 
  if i<0:i=t.find('Events')
  t=t[i:]; j=re.search(r'Births\[edit\]|Births\n|Deaths\[edit\]',t); 
  d=t.find('Deaths[edit]'); dd=t[d:d+1500] if d>0 else ''
  e=t[:j.start()] if j else t[:3000]
  # drop non-europe place sections
  parts=re.split(r'((?:Africa|Asia|China|Japan|Korea|Mesoamerica|Persia|Arabia|Arabian Empire|Central America|India|Americas|Middle East|Islamic Empire|Abbasid Caliphate|Europe|Britain|Byzantine Empire|Roman Empire|Rome|Roman Republic|Western Roman Empire|Eastern Roman Empire|Religion|Christianity|By topic|By place|Balkans|Iberian Peninsula|Al-Andalus|Ireland|Italy|Francia|Frankish Empire|England|Spain|Greece|Egypt|Syria|Anatolia|Parthia|Armenia|Arts and sciences|Art|Literature|Science|Climate|Education|Catholicism|Persian Empire|Judea|Germania|Hungary|Balhae|Mongolia|Oceania|Buddhism|Islam))\[edit\]',e)
  bad={'Africa','Asia','China','Japan','Korea','Mesoamerica','Persia','Arabia','Central America','India','Americas','Middle East','Islamic Empire','Abbasid Caliphate','Egypt','Syria','Parthia','Persian Empire','Balhae','Mongolia','Oceania','Buddhism','Islam','Arabian Empire'}
  o=''
  for k in range(1,len(parts),2):
    if parts[k] not in bad:o+=' ['+parts[k]+'] '+parts[k+1]
  dl=[x.strip() for x in dd.split('\n')[1:] if x.strip()][:14]
  dl=[x for x in dl if re.search(r'pope|bishop|king|emperor|saint|general|duke|Roman|Frank|Goth|Byzant|consul',x,re.I)]
  print('##',a,re.sub(r'\s+',' ',o)[:1300],' †',' ; '.join(dl)[:350])
