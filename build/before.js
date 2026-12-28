/* Writes data/before.js: who held the ground before a story begins.  node build/before.js   (from the site's root)
   Edit the tables here, not data/before.js. A line is 'power: region region' ; regions are those of the story's geo/regions file.
   A power written as other.id is copied from the story "other" (name and colour), p.id is the one in POWERS even if the story has that id; one given in POWERS is written out; the rest are the story's own. */
'use strict';
global.window=global;const vm=require('vm'),fs=require('fs');
const run=f=>vm.runInThisContext(fs.readFileSync(f,'utf8')),A=id=>{if(!(global.ATLAS_DATA||{})[id])run(`data/${id}.js`);return ATLAS_DATA[id];};
const POWERS={
 loc:['Local peoples','當地各族','#b3a999'],
 scy:['Scythians','斯基泰','#a8743a'],sar:['Sarmatians and Alans','薩爾馬提亞與阿蘭','#8f7fb0'],
 khz:['Khazars','可薩','#5f8fae'],cum:['Cumans and Kipchaks','欽察（庫曼）','#a59a4a'],bul:['Volga Bulgaria','窩瓦保加利亞','#4f8f6a'],kru:['Kievan Rus’','基輔羅斯','#b5604a'],
 tur:['Türk khaganates','突厥','#5b7fa8'],uyg:['Uyghurs','回紇（回鶻）','#7a5fa0'],krk:['Karluks','葛邏祿','#8f7a5a'],kkh:['Kara-Khanids','喀喇汗','#2f7f86'],qkt:['Qara Khitai','西遼','#8f5f8a'],kgz:['Yenisei Kyrgyz','黠戛斯','#b58a9c'],
 bal:['Balhae','渤海','#4f7fb0'],jin:['Jin','金','#c9a22b'],mon:['Mongol Empire','蒙古','#4a6fa0'],hor:['Golden Horde','金帳汗國','#c7922a'],
 nyu:['Nanyue','南越國','#b0703a'],
 ava:['Ava','阿瓦','#b05a3a'],tou:['Toungoo Burma','東吁','#c9742a'],lan:['Lanna','蘭納','#8c6fb5'],lax:['Lan Xang','瀾滄','#c4697a'],
 dai:['Đại Việt (Lê)','大越（黎朝）','#c0392b'],mac:['Mạc','莫朝','#8a5a9e'],tri:['Trịnh lords (Lê)','鄭主（黎朝）','#b5506a'],ngl:['Nguyễn lords','阮主','#c9a227'],tay:['Tây Sơn','西山朝','#4f8f5a'],
 por:['Portugal','葡萄牙','#4f8f4a'],
 dmt:['Dʿmt','德姆特','#a8563f'],
 sab:['Sabaʾ and its neighbours','示巴等南阿拉伯王國','#b8873a'],him:['Himyar','希木葉爾','#8a6fb0'],
 mam:['Mamluks','馬木路克','#b8a83a'],ras:['Rasulids','拉蘇勒王朝','#4f8fae'],tah:['Tahirids','塔希爾王朝','#5fa08a'],qas:['Qasimid imams','卡西姆王朝','#a0603a'],jab:['Jabrids','賈布里王朝','#8f7a3a'],omn:['Oman','阿曼','#b0563c'],rsh:['Rashidis (Haʼil)','拉希德家族','#8f4f7a'],
};
/* id: [first year, only these regions?, {year: 'power: regions / power: regions'  // town, treaty or dates in English Wikipedia}] */
const all=(id,skip='')=>{A(id);run(`geo/regions-${id}.js`);return Object.entries(ATLAS_DATA[id].places).filter(([k,p])=>p.k==='region'&&p.world!==false&&REGIONS[id][k]&&!skip.split(' ').includes(k)).map(x=>x[0]).join(' ');};
const T={
 siberia:[-1000,[
  [-1000,'alaF: r_alas r_alan / caucF: r_cauc / loc: '+all('siberia','r_alas r_alan r_cauc r_khok r_khiva r_bukh')],
  [-700,'scy: r_don r_kuban r_field','Scythians, 7th century BC'],
  [-250,'sar: r_don r_kuban r_field r_astr r_kjun','Sarmatians, 3rd century BC'],
  [375,'loc: r_don r_kuban r_field r_astr r_kjun','the Huns arrive'],
  [552,'tur: r_altai r_galtai r_tuva r_khak r_kmid r_ksen r_kjun r_kirg','First Turkic Khaganate'],
  [650,'khz: r_don r_kuban r_astr','Khazars, c. 650'],
  [698,'bal: r_prim','Balhae'],
  [744,'uyg: r_tuva / loc: r_altai r_galtai r_khak r_kmid r_kjun','Uyghur Khaganate'],
  [766,'krk: r_ksen r_kirg','Karluks in Jetisu'],
  [840,'kkh: r_ksen r_kirg / kgz: r_khak r_tuva','Kara-Khanids; Kyrgyz defeat the Uyghurs'],
  [880,'kru: r_mosc r_smol r_ryaz r_ingr / bul: r_kazan','Kievan Rus’; Volga Bulgaria, late 9th century'],
  [926,'loc: r_prim','fall of Balhae'],
  [969,'loc: r_don r_kuban r_astr','fall of the Khazars'],
  [1055,'cum: r_don r_kuban r_astr r_field r_kjun r_kmid','Cumans reach Rus’'],
  [1115,'jin: r_prim r_amur','Jin dynasty'],
  [1134,'qkt: r_ksen r_kirg','Qara Khitai take Balasagun'],
  [1136,'novgF: r_novg r_ingr','Novgorod Republic'],
  [1207,'mon: r_tuva r_khak r_irk r_trans r_altai r_galtai','Jochi subdues the forest peoples'],
  [1218,'mon: r_ksen r_kirg','end of Qara Khitai'],
  [1233,'mon: r_prim r_amur','fall of Eastern Xia'],
  [1240,'hor: r_mosc / ruspr: r_ryaz r_smol','fall of Kiev'],
  [1242,'hor: r_kazan r_bash r_sibir r_don r_kuban r_astr r_field r_kjun r_kmid','Golden Horde'],
  [1300,'vyat: r_perm / ugr: r_mansi r_ob / tung: r_yenn r_yens r_yakn r_okh / sakha: r_yak / itel: r_kam / chu: r_chuk / ainu: r_sakn r_saks','peoples as named at the start of the story; the Sakha moved north from the 13th century'],
  [1368,'daur: r_amur r_prim / bury: r_irk r_trans / kyr: r_khak r_tomsk / loc: r_kirg r_ksen','end of the Yuan'],
  [1399,'dz: r_tuva r_altai r_galtai','Four Oirat'],
  [1404,'lith: r_smol','Lithuania takes Smolensk'],
  [1438,'kazF: r_kazan','Khanate of Kazan'],
  [1440,'nogai: r_kjun r_bash','Nogai Horde'],
  [1465,'kazk: r_kmid r_ksen / kyrg: r_kirg','Kazakh Khanate'],
  [1466,'astF: r_astr / ghorde: r_don r_kuban r_field','Astrakhan Khanate; the Great Horde'],
  [1468,'sibF: r_sibir','Khanate of Sibir']]],
 seaancient:[-1000,[
  [-1000,'loc: '+all('seaancient')],
  [-204,'nyu: v_red v_nc','Nanyue'],
  [-200,'pag: b_up','Pyu city-states, 2nd century BC'],
  [-111,'han: v_red v_nc v_qb v_hue v_da','Han conquest of Nanyue']]],
 indonesia:[-1000,[[-1000,'p.loc: '+all('indonesia')],[400,'loc: '+all('indonesia'),'Kutai, the first kingdom known from inscriptions, about 400 (approximate)']]],
 philippines:[-1000,[[-1000,'p.loc: '+all('philippines')]]],
 koxinga:[-1000,[[-1000,'native: tayouan southtw midtw northtw inland / middag: middag']]],
 malaya:[-1000,[
  [-1000,'loc: '+all('malaya')],
  [1402,'mal: m_mel / bn: m_bru m_sar m_sab','Malacca; Brunei independent'],
  [1459,'mal: m_ked m_pen m_perak m_sel m_ns m_joh m_pah m_kel m_ter m_sg','as in the story "seaancient"'],
  [1511,'por: m_mel','Portuguese Malacca'],
  [1641,'nl: m_mel','Dutch Malacca']]],
 burmathai:[1513,[
  [1513,'ava: b_sag b_man b_mag / mon: b_irr b_yan b_mon b_bago / ara: b_ara / lan: t_lan / lax: t_isan / loc: b_karen b_kay b_shn b_kach b_chin t_pat / sm: b_ten t_bkk t_cen t_west t_east t_phit t_kor t_south'],
  [1541,'tou: b_irr b_yan b_mon b_bago','Toungoo holds all Lower Burma'],
  [1555,'tou: b_sag b_man b_mag','Toungoo takes Ava'],
  [1557,'tou: b_shn','Shan states'],
  [1558,'tou: t_lan','Lanna'],
  [1569,'tou: b_ten t_bkk t_cen t_west t_east t_phit t_kor t_south','Ayutthaya a vassal of Toungoo'],
  [1584,'sm: b_ten t_bkk t_cen t_west t_east t_phit t_kor t_south','Ayutthaya free again'],
  [1707,'loc: t_isan','Lan Xang divided'],
  [1727,'loc: t_lan','Chiang Mai rises against Burma'],
  [1740,'mon: b_irr b_yan b_mon b_bago','Restored Hanthawaddy']]],
 vietnam:[1513,[
  [1513,'dai: v_qt v_hue v_red v_bac v_nc v_ctr / loc: v_nw v_high / khm: v_se v_mek c_west c_north c_east c_se c_pp c_south / lax: l_north l_plain l_lp l_vte l_trail l_south'],
  [1527,'mac: v_red v_bac','Mạc dynasty'],
  [1592,'dai: v_red v_bac','the Lê retake Thăng Long'],
  [1627,'tri: v_red v_bac v_nc / ngl: v_qt v_hue v_ctr','Trịnh–Nguyễn War'],
  [1698,'ngl: v_se','Nguyễn Hữu Cảnh in Saigon'],
  [1707,'lao: l_north l_plain l_lp l_vte l_trail l_south','Lan Xang divided'],
  [1757,'ngl: v_mek','the delta to Cà Mau'],
  [1775,'tri: v_qt v_hue','the Trịnh take Huế'],
  [1778,'tay: v_ctr v_se v_mek','Tây Sơn dynasty'],
  [1779,'sm: l_north l_plain l_lp l_vte l_trail l_south','the Lao kingdoms become vassals of Siam'],
  [1786,'tay: v_qt v_hue','Tây Sơn take Huế and march north'],
  [1788,'ngl: v_se v_mek','Nguyễn Ánh retakes Saigon'],
  [1789,'tay: v_red v_bac v_nc','end of the Lê'],
  [1795,'sm: c_west c_north','Siam takes Battambang']]],
 scramble:[-3100,[
  [-3100,'loc: cog gab gnq cmr caf tcd'],
  [550,'loc: mdg','Madagascar settled, about 350 BC to AD 700'],
  [800,'loc: com','first reliably recorded settlements, 8th to 10th century'],
  [1493,'pt: stp','São Tomé'],
  [1778,'sp: gnq','Treaty of El Pardo']]],
 sahel:[-3100,[
  [-3100,'loc: '+all('sahel')],
  [650,'son: gaor','Gao, about the 7th century'],
  [700,'bor: kane / gha: waga','Kanem, c. 700; Ghana, known to Arab writers in the 8th century, may be far older']]],
 congo:[-3100,[[-3100,'loc: '+all('congo')]]],
 swahili:[-3100,[[-3100,'loc: '+all('swahili')]]],
 swars:[-3100,[[-3100,'loc: '+all('swars')],[1220,'zim: mas','Great Zimbabwe, capital from the 13th century']]],
 safrica:[-3100,[[-3100,'loc: '+all('safrica')]]],
 horn:[-3100,[[-3100,'loc: '+all('horn')],[-980,'dmt: tig erh','Dʿmt, c. 980–400 BC'],[-400,'loc: tig erh']]],
 sudan:[-3100,[[-3100,'nub: '+all('sudan')]]],
 maghreb:[-3100,maghreb()],
 caliphate:[-3100,[
  [-3100,'tribes: r_hejaz r_najd r_gulf r_oman r_yemen'],
  [-800,'sab: r_yemen','Sabaʾ, 8th century BC'],
  [-110,'him: r_yemen','Himyar'],
  [575,'sasan: r_yemen','Sasanian conquest']]],
 mideastwars:[1261,[
  [1261,'mam: r_hejaz / loc: r_najd r_gulfs / ras: r_yemenN r_yemenS'],
  [1417,'jab: r_najd','Jabrids'],
  [1454,'tah: r_yemenN r_yemenS','Tahirids'],
  [1517,'ottoman: r_hejaz','the Ottomans take Egypt and the Hejaz'],
  [1521,'loc: r_najd','end of the Jabrids'],
  [1538,'ottoman: r_yemenN r_yemenS','Ottoman capture of Aden'],
  [1624,'omn: r_gulfs','Yaʼrubids'],
  [1636,'qas: r_yemenN r_yemenS','the Ottomans leave Yemen'],
  [1744,'saud: r_najd','First Saudi state'],
  [1818,'ottoman: r_najd','fall of Diriyah'],
  [1824,'saud: r_najd','Second Saudi state'],
  [1839,'britain: r_yemenS','Aden'],
  [1872,'ottoman: r_yemenN','Ottoman Yemen'],
  [1891,'rsh: r_najd','the Rashidis take Riyadh'],
  [1902,'saud: r_najd','Ibn Saud retakes Riyadh']]],
};
/* North Africa: the changes the story "carthage" already tells, on the outlines of the story "maghreb". */
function maghreb(){
  const m={alger:'algw',oranr:'algw',constr:'constr',dsah:'dsah',tunr:'tunr',trip:'tripr',cyr:'cyr',fez:'fez',rifr:'mor',morn:'mor',mors:'mors'},C=A('carthage'),out=[];
  const line=set=>{const by={};for(const k in m)if(set[m[k]])(by['carthage.'+set[m[k]]]=by['carthage.'+set[m[k]]]||[]).push(k);return Object.entries(by).map(([f,l])=>f+': '+l.join(' ')).join(' / ');};
  out.push([-3100,line(C.map.control0)+' / tri: wsn wss']);
  C.events.filter(e=>e.set&&e.date&&e.date.y<1830).forEach(e=>{const l=line(e.set);if(l)out.push([e.date.y,l,'as in the story "carthage"']);});return out;
}
const j=x=>JSON.stringify(x);let txt='';
for(const id in T){
  const [from,rows]=T[id],s=A(id);run(`geo/regions-${id}.js`);const pw={},seen=new Set();let last=-1e9;
  const set=rows.map(([y,l,why])=>{if(y<last)throw Error(id+' order '+y);last=y;
    return '   ['+y+',{'+l.split(' / ').map(q=>{let [f,r]=q.split(': ');const o=f.split('.');
      if(o[0]==='p'){f='p_'+o[1];const p=POWERS[o[1]];pw[f]={n:[p[0],p[1]],c:p[2]};}
      else if(o[1]){const F=A(o[0]).factions[o[1]];f=o[0]+'_'+o[1];pw[f]={n:F.n,short:F.short,c:F.c};}
      else if(!s.factions[f]){if(!POWERS[f])throw Error(id+' power '+f);f='p_'+f;const p=POWERS[f.slice(2)];pw[f]={n:[p[0],p[1]],c:p[2]};}
      r.split(' ').forEach(k=>{if(!REGIONS[id][k])throw Error(id+' region '+k);if((s.places[k]||{}).world===false)throw Error(id+' not on the world map '+k);seen.add(k);});
      return f+':'+j(r.split(' '));}).join(',')+'}]'+(why?` /* ${why} */`:'');}).join(',\n');
  txt+=` ${id}:{from:${from},\n`+(Object.keys(pw).length?`  powers:${j(pw)},\n`:'')+`  set:[\n${set}]},\n`;
}
const F='data/before.js',cur=fs.readFileSync(F,'utf8'),a=' /* --- written by build/before.js --- */\n',b=' /* --- end --- */\n';
const at=cur.indexOf(a),to=cur.indexOf(b);if(at<0||to<0)throw Error('markers missing in '+F);
fs.writeFileSync(F,cur.slice(0,at)+a+txt+cur.slice(to));console.log(Object.keys(T).length+' stories written');
