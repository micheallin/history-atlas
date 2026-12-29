import re,glob
M={ # old title -> new 'title|zh' (None = drop)
"Speech at the Ceremony of the Proclamation of the Congo’s Independence":"Patrice Lumumba|盧蒙巴","First Persian conquest of Egypt":"Achaemenid conquest of Egypt|阿契美尼德征服埃及","Amda Seyon’s Expeditions to Adal":"Amda Seyon I|安達‧西永一世","Second Libyan Civil War ceasefire":None,"Western Libya campaign (2019–2020)":"Western Libya campaign|利比亞西部戰役","United Nations Security Council Resolution 2797":"Political status of Western Sahara|西撒哈拉政治地位","1713 Cape smallpox epidemic":"Khoekhoe|科伊人","The Heart of Redness":"Zakes Mda|姆達","Native Life in South Africa":"Sol Plaatje|普拉奇","1982 Maseru raid":"Maseru|馬塞魯","Forced removals in South Africa":None,"State of emergency in South Africa":None,"Release of Nelson Mandela":None,"Saadi invasion of the Songhai Empire":"Battle of Tondibi|通迪比戰役","Ahmad Baba al Timbukti":"Ahmad Baba al-Timbukti|艾哈邁德‧巴巴","Closed District Ordinances":"Anglo-Egyptian Sudan|英埃蘇丹","Tribute giraffe":"Ming treasure voyages|鄭和下西洋","Forced labour in Angola":"Portuguese Angola|葡屬安哥拉","Homoine massacre":None,"1999 Freetown attack":"Sierra Leone Civil War|獅子山內戰","Mid-Western Invasion of 1967":"Midwest Invasion of 1967|1967 年中西部入侵","Ethiopian invasion of Somalia (2006–2009)":"War in Somalia (2006–2009)|2006–2009 年索馬利亞戰爭","1972 genocide of Hutus in Burundi":"Ikiza|1972 年蒲隆地屠殺","1958 French constitutional referendum in Guinea":"1958 Guinean constitutional referendum|1958 年幾內亞公投","Second Franco-Hova War":"Second Madagascar expedition|第二次馬達加斯加遠征"}
for f in glob.glob('*.js'):
  s=o=open(f).read()
  for k,v in M.items():
    p=re.escape(k)+r"(\|[^;'|]*)?(?=[;'])"
    if v is None: s=re.sub(p+';','',s);s=re.sub(';'+p,'',s)
    else: s=re.sub(p,v,s)
  if s!=o: open(f,'w').write(s);print(f)
