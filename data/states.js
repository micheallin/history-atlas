/* Present-day countries on the world chronicle, shown only where no story draws that ground in that year,
   so a country does not vanish when its story ends. Outlines: geo/countries.js (Natural Earth, public domain).
   STATE_HOLDERS: id -> [English, 中文, colour]. Colours match the stories, so nothing changes colour when a story ends.
   STATES: outline id -> [[first year, holder id], …]. The outline is today's border: start a line no earlier than the
   year from which that is a fair sketch, and leave earlier years to the stories. null = stop drawing. */
window.STATE_HOLDERS={
 us:['United States','美國','#2f5d9b'], ca:['Canada','加拿大','#c0643c'], bna:['British North America and Hudson’s Bay Company lands','英屬北美與哈德遜灣公司領地','#b5322b'],
 rusE:['Russian Empire','俄羅斯帝國','#2f7d4f'], sov:['Soviet Union','蘇聯','#c0322b'], rus:['Russia','俄羅斯','#1f6f5c'],
 kaz:['Kazakhstan','哈薩克','#b0a05f'], uzb:['Uzbekistan','烏茲別克','#7f9f3a'], kgz:['Kyrgyzstan','吉爾吉斯','#a5762f'], tjk:['Tajikistan','塔吉克','#7a8f55'], tkm:['Turkmenistan','土庫曼','#8f8a3a'],
 dk:['Denmark','丹麥','#b5465a'], br:['Brazil','巴西','#5f9e3f'], ar:['Argentina','阿根廷','#4f9bc4'], cl:['Chile','智利','#8b3f66'], pe:['Peru','祕魯','#c2574a'],
 bo:['Bolivia','玻利維亞','#6f7f2f'], co:['Colombia','哥倫比亞','#2f5d9b'], ve:['Venezuela','委內瑞拉','#c9a23a'], ec:['Ecuador','厄瓜多','#b77f3a'], py:['Paraguay','巴拉圭','#7d5aa6'], uy:['Uruguay','烏拉圭','#79b7a6'],
 gb:['United Kingdom','英國','#b5322b'], nl:['Netherlands','荷蘭','#d9622b'], fr:['France','法國','#21409a'], gy:['Guyana','蓋亞那','#3f9c8f'], sr:['Suriname','蘇利南','#8a6d3b'],
 fk:['United Kingdom (claimed by Argentina)','英國管轄，阿根廷主張主權','#b5322b'],
 auC:['British colonies in Australia','英國的澳洲殖民地','#b5322b'], au:['Australia','澳洲','#c9a227'], nz:['New Zealand','紐西蘭','#3f8f8a'],
 fj:['Fiji','斐濟','#4f8f7f'], ws:['Samoa','薩摩亞','#a34a2a'], de:['Germany','德國','#4a4a4a'], vu:['Vanuatu','萬那杜','#6a6f3a'], ang:['British–French condominium','英法共管','#7f6f9f'],
 sb:['Solomon Islands','索羅門群島','#2f8f5f'], pg:['Papua New Guinea','巴布亞紐幾內亞','#8a4f2a'], mu:['Mauritius','模里西斯','#9b4d2f'],
 prc:['China','中國','#c0302f'], roc:['Taiwan (Republic of China)','臺灣（中華民國）','#2f5fa8'], mn:['Mongolia','蒙古','#c9a22b'], kp:['North Korea','北韓','#b0342f'], kr:['South Korea','南韓','#2a6fa8'], jp:['Japan','日本','#b0342f'],
 vn:['Vietnam','越南','#c62f2f'], la:['Laos','寮國','#4fa3a5'], kh:['Cambodia','柬埔寨','#5f8f3e'], id:['Indonesia','印尼','#c62f2f'], tl:['East Timor','東帝汶','#4a4a4a'],
 my:['Malaysia','馬來西亞','#2f6fa8'], sg:['Singapore','新加坡','#e2574c'], bn:['Brunei','汶萊','#5f8f3e'],
 ke:['Kenya','肯亞','#a8322d'], tz:['Tanzania','坦尚尼亞','#1f8a5a'], ug:['Uganda','烏干達','#d4783a'], ma:['Morocco','摩洛哥','#a8322d'], om:['Oman','阿曼','#b0563c']
};
window.STATES={
 usa:[[1848,'us']], alaska:[[1867,'us']], hawaii:[[1898,'us']],
 can:[[1763,'bna'],[1867,'ca']], grl:[[1814,'dk']],
 rus:[[1860,'rusE'],[1922,'sov'],[1992,'rus']],
 kaz:[[1865,'rusE'],[1922,'sov'],[1992,'kaz']], uzb:[[1873,'rusE'],[1922,'sov'],[1992,'uzb']], kgz:[[1876,'rusE'],[1922,'sov'],[1992,'kgz']], tjk:[[1895,'rusE'],[1922,'sov'],[1992,'tjk']], tkm:[[1885,'rusE'],[1922,'sov'],[1992,'tkm']],
 bra:[[1909,'br']], arg:[[1902,'ar']], chl:[[1902,'cl']], per:[[1929,'pe']], bol:[[1938,'bo']], col:[[1934,'co']], ven:[[1905,'ve']], ecu:[[1942,'ec']], pry:[[1938,'py']], ury:[[1909,'uy']],
 guy:[[1831,'gb'],[1966,'gy']], sur:[[1816,'nl'],[1975,'sr']], guf:[[1817,'fr']], flk:[[1833,'fk']],
 aus:[[1829,'auC'],[1901,'au']], nzl:[[1840,'gb'],[1907,'nz']], fji:[[1874,'gb'],[1970,'fj']], wsm:[[1900,'de'],[1914,'nz'],[1962,'ws']], ncl:[[1853,'fr']], pyf:[[1889,'fr']],
 vut:[[1906,'ang'],[1980,'vu']], slb:[[1900,'gb'],[1978,'sb']], png:[[1949,'au'],[1975,'pg']], mus:[[1810,'gb'],[1968,'mu']],
 chn:[[1951,'prc']], twn:[[1945,'roc']], mng:[[1946,'mn']], prk:[[1953,'kp']], kor:[[1953,'kr']], jpn:[[1972,'jp']],
 vnm:[[1976,'vn']], lao:[[1954,'la']], khm:[[1954,'kh']], idn:[[1976,'id']], tls:[[1976,'id'],[2002,'tl']], mys:[[1965,'my']], sgp:[[1965,'sg']], brn:[[1984,'bn']],
 ken:[[1963,'ke']], tza:[[1964,'tz']], uga:[[1962,'ug']], mar:[[1958,'ma']], omn:[[1970,'om']]
};
