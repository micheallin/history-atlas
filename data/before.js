/* Who held the ground before a story begins, so that the world and region maps are not blank until its first event.
   Read by js/world.js only. The outlines, place names and powers are those of the story itself (data/<id>.js, geo/regions-<id>.js).
   GROUND_BEFORE: story id -> {from: first year, only: [regions] (leave out for all), powers: {id: extra powers the story does not have},
     set: [[year, {power: [regions]}], …] in order of time}. It ends the year before the story's first event. A story that covers the year is drawn on top.
   A region changes hands in the year its first lasting town was founded, or its treaty signed; the country around that town often stayed independent much longer.
   Years checked in English Wikipedia (2026-12-28), in the article of the town or treaty named beside each line.
   The Americas are written by hand; everything between the two marks below comes from build/before.js. */
window.GROUND_BEFORE={
 bolivar:{from:-1000,
  powers:{inca:{n:['Inca Empire','印加帝國'],c:'#c08a1a'},nl:{n:['Dutch Brazil (West India Company)','荷屬巴西（西印度公司）'],short:['Netherlands','荷蘭'],c:'#d9622b'}},
  set:[
   [-1000,{nat:['v_ccs','v_zul','v_and','v_ori','v_lla','v_gua','n_mag','n_smr','n_and','n_cau','n_pas','n_ama','e_qui','e_gye','p_n','p_lim','p_cen','p_sur','p_sel','b_alt','b_lit','b_lla','c_cen','c_ara','c_val','c_chi','a_ba','a_lit','a_int','a_men','a_nor','chaco','pat','uru','para','br_se','br_s','br_ba','br_ne','br_nn','br_w','gui']}],
   [1438,{inca:['p_sur']}],                      // the Inca years are those of the story "inca"
   [1450,{inca:['b_alt']}],
   [1470,{inca:['p_n','p_lim','p_cen']}],
   [1471,{inca:['e_qui']}],
   [1485,{inca:['b_lit','c_cen','a_nor']}],
   [1525,{es:['n_smr']}],                        // Santa Marta
   [1532,{pt:['br_se']}],                        // São Vicente
   [1533,{es:['n_mag','p_n','p_lim','p_cen','p_sur'],nat:['b_lit','c_cen','a_nor']}], // Cartagena; fall of Cusco
   [1534,{es:['e_qui']}],                        // Quito
   [1535,{es:['e_gye'],pt:['br_ne']}],           // Guayaquil; Duarte Coelho in Pernambuco
   [1537,{es:['n_cau','n_pas','para']}],         // Popayán; Asunción
   [1538,{es:['n_and','b_alt']}],                // Bogotá; La Plata (Sucre)
   [1541,{es:['c_cen','b_lit']}],                // Santiago
   [1549,{pt:['br_ba']}],                        // Salvador
   [1552,{es:['c_val']}],                        // Valdivia
   [1553,{es:['a_nor']}],                        // Santiago del Estero
   [1558,{es:['v_and']}],                        // Mérida
   [1561,{es:['b_lla','a_men']}],                // Santa Cruz de la Sierra; Mendoza
   [1567,{es:['v_ccs','c_chi']}],                // Caracas; Castro
   [1569,{es:['v_ori']}],                        // Cumaná
   [1573,{es:['a_lit','a_int']}],                // Santa Fe; Córdoba
   [1574,{es:['v_zul']}],                        // Maracaibo
   [1580,{es:['a_ba']}],                         // Buenos Aires
   [1604,{nat:['c_val']}],                       // Destruction of the Seven Cities
   [1616,{pt:['br_nn'],oth:['gui']}],            // Belém; Essequibo
   [1630,{nl:['br_ne']}],                        // Dutch Brazil
   [1645,{es:['c_val']}],                        // Valdivia reoccupied
   [1654,{pt:['br_ne']}],                        // end of Dutch Brazil
   [1693,{pt:['br_s']}],                         // Curitiba (Rio Grande followed in 1737)
   [1726,{es:['uru']}],                          // Montevideo (Portuguese Colonia from 1680 is too small to draw)
   [1764,{es:['v_gua']}],                        // Angostura (Ciudad Bolívar)
   [1779,{es:['v_lla']}]]},                      // the story starts with the plains in Spanish hands
 uswest:{from:-1000,
  only:['r_wi','r_mo','r_ar','r_la','r_ia','r_mn','r_ok','r_kn','r_dak','r_mt','r_coe','r_cow','r_txs','r_txe','r_txw','r_nm','r_nmr','r_ut','r_nv','r_cac','r_cai','r_or','r_wa'],
  set:[
   [-1000,{nat:['r_wi','r_mo','r_ar','r_la','r_ia','r_mn','r_ok','r_kn','r_dak','r_mt','r_coe','r_cow','r_txs','r_txe','r_txw','r_nm','r_nmr','r_ut','r_nv','r_cac','r_cai','r_or','r_wa']}],
   [1598,{es:['r_nm']}],                         // Santa Fe de Nuevo México
   [1680,{nat:['r_nm']}],                        // Pueblo Revolt
   [1692,{es:['r_nm']}],                         // the Spanish return
   [1718,{es:['r_txe'],fr:['r_la','r_ar']}],     // San Antonio; French Louisiana as in the story "colonies"
   [1750,{com:['r_txw']}],                       // the Comanche, first recorded in 1706, on the southern plains
   [1755,{es:['r_txs']}],                        // Laredo
   [1763,{es:['r_la','r_ar','r_mo']}],           // Louisiana passes to Spain (Treaty of Fontainebleau, 1762)
   [1769,{es:['r_cac']}]]},                      // San Diego
 colonies:{from:-1000,set:[[-1000,{nat:['r_tide','r_va','r_md','r_de','r_sepa','r_wpa','r_pa','r_nj','r_huds','r_iro','r_ct','r_ri','r_ply','r_mass','r_nh','r_vt','r_maine','r_mi','r_oh','r_il','r_wv','r_ky','r_tn','r_nc','r_wnc','r_sc','r_wsc','r_ga','r_wga','r_wf','r_nfl2','r_sfl','r_la','r_ar']}]]},
 canada:{from:-1000,set:[[-1000,{nat:['lans','nfl','lab','cb','ns','nb','pei','spm','qc_s','qc_n','on_s','huro','on_n','jbay','yfac','rriv','mb','batoche','sk','ab','vi','bc','yt','nt','nu']}]]},
 caribbean:{from:-1000,set:[[-1000,{nat:['cu_w','cu_c','cu_e','hai_n','hai_a','hai_s','pap_r','dom','jam','jam_m','pri','bah','stk','guad','wind','barb','gren','tt','cura']}]]},
 centralam:{from:-1000,set:[[-1000,{ind:['gt_w','gt','pet','bz','sv','hn','hn_c','ni','mosq','cr','canal','pa','dar']}]]},
 mexico:{from:-1000,set:[
   [-1000,{ind:['mxc','mor','pue','ver','mic','gue','oax','chp','lac','tab','jal','baj','zac','yuc','csc','nor','chh','sin','son','bca']}],
   [1521,{es:['mxc','mor','pue','ver','oax','gue']}],   // Fall of Tenochtitlan; Oaxaca
   [1522,{es:['mic']}],                                 // as in the story "aztec"
   [1528,{es:['chp','lac','tab']}],                     // San Cristóbal de las Casas
   [1530,{es:['jal']}]]},                               // Nuño de Guzmán's conquest
 /* --- written by build/before.js --- */
 siberia:{from:-1000,
  powers:{"p_loc":{"n":["Local peoples","當地各族"],"c":"#b3a999"},"p_scy":{"n":["Scythians","斯基泰"],"c":"#a8743a"},"p_sar":{"n":["Sarmatians and Alans","薩爾馬提亞與阿蘭"],"c":"#8f7fb0"},"p_tur":{"n":["Türk khaganates","突厥"],"c":"#5b7fa8"},"p_khz":{"n":["Khazars","可薩"],"c":"#5f8fae"},"p_bal":{"n":["Balhae","渤海"],"c":"#4f7fb0"},"p_uyg":{"n":["Uyghurs","回紇（回鶻）"],"c":"#7a5fa0"},"p_krk":{"n":["Karluks","葛邏祿"],"c":"#8f7a5a"},"p_kkh":{"n":["Kara-Khanids","喀喇汗"],"c":"#2f7f86"},"p_kgz":{"n":["Yenisei Kyrgyz","黠戛斯"],"c":"#b58a9c"},"p_kru":{"n":["Kievan Rus’","基輔羅斯"],"c":"#b5604a"},"p_bul":{"n":["Volga Bulgaria","窩瓦保加利亞"],"c":"#4f8f6a"},"p_cum":{"n":["Cumans and Kipchaks","欽察（庫曼）"],"c":"#a59a4a"},"p_jin":{"n":["Jin","金"],"c":"#c9a22b"},"p_qkt":{"n":["Qara Khitai","西遼"],"c":"#8f5f8a"},"p_mon":{"n":["Mongol Empire","蒙古"],"c":"#4a6fa0"},"p_hor":{"n":["Golden Horde","金帳汗國"],"c":"#c7922a"}},
  set:[
   [-1000,{alaF:["r_alas","r_alan"],caucF:["r_cauc"],p_loc:["r_mosc","r_ryaz","r_novg","r_ingr","r_smol","r_field","r_don","r_kuban","r_astr","r_kazan","r_perm","r_bash","r_mansi","r_sibir","r_ob","r_tomsk","r_altai","r_galtai","r_yenn","r_yens","r_khak","r_tuva","r_irk","r_trans","r_yak","r_yakn","r_okh","r_kam","r_chuk","r_amur","r_prim","r_sakn","r_saks","r_kjun","r_kmid","r_ksen","r_kirg","r_turkm"]}],
   [-700,{p_scy:["r_don","r_kuban","r_field"]}] /* Scythians, 7th century BC */,
   [-250,{p_sar:["r_don","r_kuban","r_field","r_astr","r_kjun"]}] /* Sarmatians, 3rd century BC */,
   [375,{p_loc:["r_don","r_kuban","r_field","r_astr","r_kjun"]}] /* the Huns arrive */,
   [552,{p_tur:["r_altai","r_galtai","r_tuva","r_khak","r_kmid","r_ksen","r_kjun","r_kirg"]}] /* First Turkic Khaganate */,
   [650,{p_khz:["r_don","r_kuban","r_astr"]}] /* Khazars, c. 650 */,
   [698,{p_bal:["r_prim"]}] /* Balhae */,
   [744,{p_uyg:["r_tuva"],p_loc:["r_altai","r_galtai","r_khak","r_kmid","r_kjun"]}] /* Uyghur Khaganate */,
   [766,{p_krk:["r_ksen","r_kirg"]}] /* Karluks in Jetisu */,
   [840,{p_kkh:["r_ksen","r_kirg"],p_kgz:["r_khak","r_tuva"]}] /* Kara-Khanids; Kyrgyz defeat the Uyghurs */,
   [880,{p_kru:["r_mosc","r_smol","r_ryaz","r_ingr"],p_bul:["r_kazan"]}] /* Kievan Rus’; Volga Bulgaria, late 9th century */,
   [926,{p_loc:["r_prim"]}] /* fall of Balhae */,
   [969,{p_loc:["r_don","r_kuban","r_astr"]}] /* fall of the Khazars */,
   [1055,{p_cum:["r_don","r_kuban","r_astr","r_field","r_kjun","r_kmid"]}] /* Cumans reach Rus’ */,
   [1115,{p_jin:["r_prim","r_amur"]}] /* Jin dynasty */,
   [1134,{p_qkt:["r_ksen","r_kirg"]}] /* Qara Khitai take Balasagun */,
   [1136,{novgF:["r_novg","r_ingr"]}] /* Novgorod Republic */,
   [1207,{p_mon:["r_tuva","r_khak","r_irk","r_trans","r_altai","r_galtai"]}] /* Jochi subdues the forest peoples */,
   [1218,{p_mon:["r_ksen","r_kirg"]}] /* end of Qara Khitai */,
   [1233,{p_mon:["r_prim","r_amur"]}] /* fall of Eastern Xia */,
   [1240,{p_hor:["r_mosc"],ruspr:["r_ryaz","r_smol"]}] /* fall of Kiev */,
   [1242,{p_hor:["r_kazan","r_bash","r_sibir","r_don","r_kuban","r_astr","r_field","r_kjun","r_kmid"]}] /* Golden Horde */,
   [1300,{vyat:["r_perm"],ugr:["r_mansi","r_ob"],tung:["r_yenn","r_yens","r_yakn","r_okh"],sakha:["r_yak"],itel:["r_kam"],chu:["r_chuk"],ainu:["r_sakn","r_saks"]}] /* peoples as named at the start of the story; the Sakha moved north from the 13th century */,
   [1368,{daur:["r_amur","r_prim"],bury:["r_irk","r_trans"],kyr:["r_khak","r_tomsk"],p_loc:["r_kirg","r_ksen"]}] /* end of the Yuan */,
   [1399,{dz:["r_tuva","r_altai","r_galtai"]}] /* Four Oirat */,
   [1404,{lith:["r_smol"]}] /* Lithuania takes Smolensk */,
   [1438,{kazF:["r_kazan"]}] /* Khanate of Kazan */,
   [1440,{nogai:["r_kjun","r_bash"]}] /* Nogai Horde */,
   [1465,{kazk:["r_kmid","r_ksen"],kyrg:["r_kirg"]}] /* Kazakh Khanate */,
   [1466,{astF:["r_astr"],ghorde:["r_don","r_kuban","r_field"]}] /* Astrakhan Khanate; the Great Horde */,
   [1468,{sibF:["r_sibir"]}] /* Khanate of Sibir */]},
 seaancient:{from:-1000,
  powers:{"p_nyu":{"n":["Nanyue","南越國"],"c":"#b0703a"}},
  set:[
   [-1000,{loc:["v_red","v_nc","v_qb","v_hue","v_da","v_vij","v_pan","v_high","v_mek","c_ang","c_se","l_lp","l_vte","l_south","t_cen","t_phit","t_lan","t_isan","t_south","b_up","b_low","b_ten","b_ara","b_shn","m_ked","m_mel","m_pah","m_joh","i_pas","i_jam","i_pal","i_sun","i_cja","i_eja","i_bal","i_nus"]}],
   [-204,{p_nyu:["v_red","v_nc"]}] /* Nanyue */,
   [-200,{pag:["b_up"]}] /* Pyu city-states, 2nd century BC */,
   [-111,{han:["v_red","v_nc","v_qb","v_hue","v_da"]}] /* Han conquest of Nanyue */]},
 indonesia:{from:-1000,
  powers:{"p_loc":{"n":["Local peoples","當地各族"],"c":"#b3a999"}},
  set:[
   [-1000,{p_loc:["i_aceh","i_nsum","i_wsum","i_riau","i_ssum","i_ban","i_jak","i_wjava","i_cjava","i_yog","i_ejava","i_bali","i_nusa","i_wkal","i_skal","i_ekal","i_ssul","i_nsul","i_ter","i_mal","i_pap","i_tim"]}],
   [400,{loc:["i_aceh","i_nsum","i_wsum","i_riau","i_ssum","i_ban","i_jak","i_wjava","i_cjava","i_yog","i_ejava","i_bali","i_nusa","i_wkal","i_skal","i_ekal","i_ssul","i_nsul","i_ter","i_mal","i_pap","i_tim"]}] /* Kutai, the first kingdom known from inscriptions, about 400 (approximate) */]},
 philippines:{from:-1000,
  powers:{"p_loc":{"n":["Local peoples","當地各族"],"c":"#b3a999"}},
  set:[
   [-1000,{p_loc:["p_man","p_cav","p_cen","p_pan","p_ilo","p_cor","p_cag","p_bic","p_min","p_vis","p_ceb","p_boh","p_sam","p_pal","p_nmin","p_lan","p_cot","p_dav","p_zam","p_sul"]}]]},
 koxinga:{from:-1000,
  set:[
   [-1000,{native:["tayouan","southtw","midtw","northtw","inland"],middag:["middag"]}]]},
 malaya:{from:-1000,
  powers:{"p_loc":{"n":["Local peoples","當地各族"],"c":"#b3a999"},"p_por":{"n":["Portugal","葡萄牙"],"c":"#4f8f4a"}},
  set:[
   [-1000,{p_loc:["m_ked","m_pen","m_perak","m_sel","m_ns","m_mel","m_joh","m_pah","m_kel","m_ter","m_sg","m_sar","m_bru","m_sab"]}],
   [1402,{mal:["m_mel"],bn:["m_bru","m_sar","m_sab"]}] /* Malacca; Brunei independent */,
   [1459,{mal:["m_ked","m_pen","m_perak","m_sel","m_ns","m_joh","m_pah","m_kel","m_ter","m_sg"]}] /* as in the story "seaancient" */,
   [1511,{p_por:["m_mel"]}] /* Portuguese Malacca */,
   [1641,{nl:["m_mel"]}] /* Dutch Malacca */]},
 burmathai:{from:1513,
  powers:{"p_ava":{"n":["Ava","阿瓦"],"c":"#b05a3a"},"p_lan":{"n":["Lanna","蘭納"],"c":"#8c6fb5"},"p_lax":{"n":["Lan Xang","瀾滄"],"c":"#c4697a"},"p_tou":{"n":["Toungoo Burma","東吁"],"c":"#c9742a"}},
  set:[
   [1513,{p_ava:["b_sag","b_man","b_mag"],mon:["b_irr","b_yan","b_mon","b_bago"],ara:["b_ara"],p_lan:["t_lan"],p_lax:["t_isan"],loc:["b_karen","b_kay","b_shn","b_kach","b_chin","t_pat"],sm:["b_ten","t_bkk","t_cen","t_west","t_east","t_phit","t_kor","t_south"]}],
   [1541,{p_tou:["b_irr","b_yan","b_mon","b_bago"]}] /* Toungoo holds all Lower Burma */,
   [1555,{p_tou:["b_sag","b_man","b_mag"]}] /* Toungoo takes Ava */,
   [1557,{p_tou:["b_shn"]}] /* Shan states */,
   [1558,{p_tou:["t_lan"]}] /* Lanna */,
   [1569,{p_tou:["b_ten","t_bkk","t_cen","t_west","t_east","t_phit","t_kor","t_south"]}] /* Ayutthaya a vassal of Toungoo */,
   [1584,{sm:["b_ten","t_bkk","t_cen","t_west","t_east","t_phit","t_kor","t_south"]}] /* Ayutthaya free again */,
   [1707,{loc:["t_isan"]}] /* Lan Xang divided */,
   [1727,{loc:["t_lan"]}] /* Chiang Mai rises against Burma */,
   [1740,{mon:["b_irr","b_yan","b_mon","b_bago"]}] /* Restored Hanthawaddy */]},
 vietnam:{from:1513,
  powers:{"p_dai":{"n":["Đại Việt (Lê)","大越（黎朝）"],"c":"#c0392b"},"p_loc":{"n":["Local peoples","當地各族"],"c":"#b3a999"},"p_lax":{"n":["Lan Xang","瀾滄"],"c":"#c4697a"},"p_mac":{"n":["Mạc","莫朝"],"c":"#8a5a9e"},"p_tri":{"n":["Trịnh lords (Lê)","鄭主（黎朝）"],"c":"#b5506a"},"p_ngl":{"n":["Nguyễn lords","阮主"],"c":"#c9a227"},"p_tay":{"n":["Tây Sơn","西山朝"],"c":"#4f8f5a"}},
  set:[
   [1513,{p_dai:["v_qt","v_hue","v_red","v_bac","v_nc","v_ctr"],p_loc:["v_nw","v_high"],khm:["v_se","v_mek","c_west","c_north","c_east","c_se","c_pp","c_south"],p_lax:["l_north","l_plain","l_lp","l_vte","l_trail","l_south"]}],
   [1527,{p_mac:["v_red","v_bac"]}] /* Mạc dynasty */,
   [1592,{p_dai:["v_red","v_bac"]}] /* the Lê retake Thăng Long */,
   [1627,{p_tri:["v_red","v_bac","v_nc"],p_ngl:["v_qt","v_hue","v_ctr"]}] /* Trịnh–Nguyễn War */,
   [1698,{p_ngl:["v_se"]}] /* Nguyễn Hữu Cảnh in Saigon */,
   [1707,{lao:["l_north","l_plain","l_lp","l_vte","l_trail","l_south"]}] /* Lan Xang divided */,
   [1757,{p_ngl:["v_mek"]}] /* the delta to Cà Mau */,
   [1775,{p_tri:["v_qt","v_hue"]}] /* the Trịnh take Huế */,
   [1778,{p_tay:["v_ctr","v_se","v_mek"]}] /* Tây Sơn dynasty */,
   [1779,{sm:["l_north","l_plain","l_lp","l_vte","l_trail","l_south"]}] /* the Lao kingdoms become vassals of Siam */,
   [1786,{p_tay:["v_qt","v_hue"]}] /* Tây Sơn take Huế and march north */,
   [1788,{p_ngl:["v_se","v_mek"]}] /* Nguyễn Ánh retakes Saigon */,
   [1789,{p_tay:["v_red","v_bac","v_nc"]}] /* end of the Lê */,
   [1795,{sm:["c_west","c_north"]}] /* Siam takes Battambang */]},
 scramble:{from:-3100,
  set:[
   [-3100,{loc:["cog","gab","gnq","cmr","caf","tcd"]}],
   [550,{loc:["mdg"]}] /* Madagascar settled, about 350 BC to AD 700 */,
   [800,{loc:["com"]}] /* first reliably recorded settlements, 8th to 10th century */,
   [1493,{pt:["stp"]}] /* São Tomé */,
   [1778,{sp:["gnq"]}] /* Treaty of El Pardo */]},
 sahel:{from:-3100,
  set:[
   [-3100,{loc:["waga","mrw","sene","mand","bend","gaor","mossi","air","hausa","kane","born","adam","yoru","edo","igbo","dahr","togo","asar","gold","gup","civ","libe","sler","fout","gbis"]}],
   [650,{son:["gaor"]}] /* Gao, about the 7th century */,
   [700,{bor:["kane"],gha:["waga"]}] /* Kanem, c. 700; Ghana, known to Arab writers in the 8th century, may be far older */]},
 congo:{from:-3100,
  set:[
   [-3100,{loc:["kng","bdd","equ","ori","itu","nki","ski","man","kwe","kea","ktn","kts","rwa","bur"]}]]},
 swahili:{from:-3100,
  set:[
   [-3100,{loc:["kco","kce","kwe","kno","zan","tco","tin","ubu","ubw","uno"]}]]},
 swars:{from:-3100,
  set:[
   [-3100,{loc:["ann","anc","ane","ans","ank","nan","nah","nas","bwa","zmw","zme","mal","mas","mtb","cab","mzn","mzc","mzs"]}],
   [1220,{zim:["mas"]}] /* Great Zimbabwe, capital from the 13th century */]},
 safrica:{from:-3100,
  set:[
   [-3100,{loc:["wc","nc","ecw","ece","zl","nat","fs","hv","nw","lim","les","swa"]}]]},
 horn:{from:-3100,
  powers:{"p_dmt":{"n":["Dʿmt","德姆特"],"c":"#a8563f"}},
  set:[
   [-3100,{loc:["tig","erh","erc","amh","sho","wes","sou","bal","afa","har","oga","dji","sln","pun","soc","sos"]}],
   [-980,{p_dmt:["tig","erh"]}] /* Dʿmt, c. 980–400 BC */,
   [-400,{loc:["tig","erh"]}]]},
 sudan:{from:-3100,
  set:[
   [-3100,{nub:["lnub","unub","nwd","mer","gezi","bnil","east","nkor","nuba","wkor","ndar","sdar","bahr","upn","equ"]}]]},
 maghreb:{from:-3100,
  powers:{"carthage_ber":{"n":["Masinissa, Jugurtha and the Berber peoples","馬西尼薩、朱古達與柏柏各族（努米底亞與茅利塔尼亞）"],"short":["Berber kingdoms and tribes","柏柏各國各族"],"c":"#b59a6a"},"carthage_car":{"n":["Dido, Hamilcar and Hannibal (Carthage)","狄多、哈米爾卡與漢尼拔（迦太基）"],"short":["Carthage","迦太基"],"c":"#7a4f8f"},"carthage_gre":{"n":["Greeks of Cyrene and Syracuse","昔蘭尼與敘拉古的希臘人"],"short":["Greek cities","希臘城邦"],"c":"#5f8fc0"},"carthage_rom":{"n":["Scipio, Caesar and Belisarius (Rome and Byzantium)","西庇阿、凱撒與貝利薩留（羅馬與拜占庭）"],"short":["Rome and Byzantium","羅馬與拜占庭"],"c":"#a03a3a"},"carthage_van":{"n":["Geiseric (Vandals)","蓋薩里克（汪達爾）"],"short":["Vandals","汪達爾"],"c":"#8f8f8f"},"carthage_cal":{"n":["Uqba and Musa (the Caliphate)","歐格白與穆薩（哈里發國）"],"short":["Caliphate","哈里發國"],"c":"#3f7f4f"},"carthage_agh":{"n":["Ibrahim ibn al-Aghlab (Aghlabids, Kairouan)","伊本‧阿格拉布（凱魯萬的阿格拉布王朝）"],"short":["Aghlabids","阿格拉布王朝"],"c":"#9a8a3a"},"carthage_idr":{"n":["Idris II (Idrisids, Fez)","伊德里斯二世（非斯的伊德里斯王朝）"],"short":["Idrisids","伊德里斯王朝"],"c":"#4f9a6a"},"carthage_fat":{"n":["Al-Mahdi (Fatimids)","馬赫迪（法蒂瑪王朝）"],"short":["Fatimids","法蒂瑪王朝"],"c":"#2f8f5a"},"carthage_zir":{"n":["Buluggin and al-Mu’izz ibn Badis (Zirids and Hammadids)","布盧金與穆儀茲（齊里與哈馬德王朝）"],"short":["Zirids","齊里王朝"],"c":"#5a7aa0"},"carthage_hil":{"n":["The Banu Hilal (Arab nomads)","希拉勒部族（阿拉伯遊牧民）"],"short":["Banu Hilal","希拉勒部族"],"c":"#c2a878"},"carthage_alm":{"n":["Yusuf ibn Tashfin (Almoravids)","尤蘇夫‧伊本‧塔什芬（穆拉比特王朝）"],"short":["Almoravids","穆拉比特王朝"],"c":"#4a4a6a"},"carthage_amd":{"n":["Abd al-Mu’min (Almohads)","阿卜杜勒慕敏（穆瓦希德王朝）"],"short":["Almohads","穆瓦希德王朝"],"c":"#b5404a"},"carthage_zay":{"n":["Yaghmurasen (Zayyanids, Tlemcen)","亞格穆拉桑（特萊姆森的扎亞尼德王朝）"],"short":["Zayyanids","扎亞尼德王朝"],"c":"#8aa04a"},"carthage_haf":{"n":["The Hafsids (Tunis)","哈夫斯王朝諸蘇丹（突尼斯）"],"short":["Hafsids","哈夫斯王朝"],"c":"#4f8f9a"},"carthage_egs":{"n":["Ayyubid and Mamluk sultans (Egypt)","阿尤布與馬木路克諸蘇丹（埃及）"],"short":["Egypt","埃及"],"c":"#b5603a"},"carthage_mrn":{"n":["The Marinids (Fez)","馬林王朝諸蘇丹（非斯）"],"short":["Marinids","馬林王朝"],"c":"#d4a94a"},"carthage_spa":{"n":["Ferdinand and Charles V (Castile, Aragon, Spain)","斐迪南與查理五世（卡斯提亞、亞拉岡與西班牙）"],"short":["Spain","西班牙"],"c":"#c98a3a"},"carthage_ott":{"n":["Barbarossa and the Ottomans","巴巴羅薩兄弟（鄂圖曼）"],"short":["Ottomans","鄂圖曼"],"c":"#8f3040"},"carthage_saa":{"n":["Ahmad al-Mansur (Saadi Morocco)","曼蘇爾（薩阿德王朝）"],"short":["Saadis","薩阿德王朝"],"c":"#a8504f"},"carthage_ala":{"n":["Moulay Ismail (Alaouite Morocco)","穆萊‧伊斯梅爾（阿拉維王朝）"],"short":["Alaouites","阿拉維王朝"],"c":"#b04a3a"},"carthage_dey":{"n":["The deys (Algiers)","歷任德伊（阿爾及爾）"],"short":["Algiers","阿爾及爾"],"c":"#6a8a5a"},"carthage_tun":{"n":["Husayn ibn Ali (Beylik of Tunis)","侯賽因‧本‧阿里（突尼斯貝伊國）"],"short":["Tunis","突尼斯"],"c":"#d97f6a"},"carthage_kar":{"n":["Karamanlis (Tripoli)","卡拉曼利家族（的黎波里）"],"short":["Tripoli","的黎波里"],"c":"#7f6a4a"}},
  set:[
   [-3100,{carthage_ber:["alger","oranr","constr","dsah","tunr","trip","cyr","fez","rifr","morn","mors"],tri:["wsn","wss"]}],
   [-814,{carthage_car:["tunr"]}] /* as in the story "carthage" */,
   [-631,{carthage_gre:["cyr"]}] /* as in the story "carthage" */,
   [-480,{carthage_car:["trip"]}] /* as in the story "carthage" */,
   [-146,{carthage_rom:["tunr"]}] /* as in the story "carthage" */,
   [-25,{carthage_rom:["constr","trip","cyr"]}] /* as in the story "carthage" */,
   [203,{carthage_rom:["alger","oranr","rifr","morn"]}] /* as in the story "carthage" */,
   [430,{carthage_ber:["alger","oranr","rifr","morn"],carthage_van:["constr","tunr","trip"]}] /* as in the story "carthage" */,
   [533,{carthage_rom:["constr","tunr","trip"]}] /* as in the story "carthage" */,
   [698,{carthage_cal:["constr","tunr","trip","cyr","fez"]}] /* as in the story "carthage" */,
   [711,{carthage_cal:["alger","oranr","rifr","morn","mors"]}] /* as in the story "carthage" */,
   [740,{carthage_ber:["alger","oranr","rifr","morn","mors"]}] /* as in the story "carthage" */,
   [809,{carthage_agh:["constr","tunr","trip"],carthage_ber:["fez"],carthage_idr:["rifr","morn"]}] /* as in the story "carthage" */,
   [909,{carthage_fat:["alger","oranr","constr","tunr","trip","cyr"],carthage_ber:["rifr","morn"]}] /* as in the story "carthage" */,
   [1057,{carthage_zir:["alger","oranr","constr","tunr"],carthage_hil:["trip"]}] /* as in the story "carthage" */,
   [1086,{carthage_alm:["alger","oranr","dsah","rifr","morn","mors"]}] /* as in the story "carthage" */,
   [1147,{carthage_amd:["alger","oranr","constr","tunr","trip","rifr","morn","mors"],carthage_ber:["dsah"]}] /* as in the story "carthage" */,
   [1270,{carthage_zay:["alger","oranr"],carthage_haf:["constr","tunr","trip"],carthage_egs:["cyr"],carthage_mrn:["rifr","morn","mors"]}] /* as in the story "carthage" */,
   [1415,{carthage_spa:["trip"]}] /* as in the story "carthage" */,
   [1516,{carthage_ott:["alger","oranr","constr"]}] /* as in the story "carthage" */,
   [1541,{carthage_spa:["tunr"],carthage_ott:["trip","cyr","fez"]}] /* as in the story "carthage" */,
   [1578,{carthage_ott:["tunr"],carthage_saa:["rifr","morn","mors"]}] /* as in the story "carthage" */,
   [1672,{carthage_ala:["rifr","morn","mors"]}] /* as in the story "carthage" */,
   [1711,{carthage_dey:["alger","oranr","constr"],carthage_tun:["tunr"],carthage_kar:["trip","cyr","fez"]}] /* as in the story "carthage" */]},
 caliphate:{from:-3100,
  powers:{"p_sab":{"n":["Sabaʾ and its neighbours","示巴等南阿拉伯王國"],"c":"#b8873a"},"p_him":{"n":["Himyar","希木葉爾"],"c":"#8a6fb0"}},
  set:[
   [-3100,{tribes:["r_hejaz","r_najd","r_gulf","r_oman","r_yemen"]}],
   [-800,{p_sab:["r_yemen"]}] /* Sabaʾ, 8th century BC */,
   [-110,{p_him:["r_yemen"]}] /* Himyar */,
   [575,{sasan:["r_yemen"]}] /* Sasanian conquest */]},
 mideastwars:{from:1261,
  powers:{"p_mam":{"n":["Mamluks","馬木路克"],"c":"#b8a83a"},"p_loc":{"n":["Local peoples","當地各族"],"c":"#b3a999"},"p_ras":{"n":["Rasulids","拉蘇勒王朝"],"c":"#4f8fae"},"p_jab":{"n":["Jabrids","賈布里王朝"],"c":"#8f7a3a"},"p_tah":{"n":["Tahirids","塔希爾王朝"],"c":"#5fa08a"},"p_omn":{"n":["Oman","阿曼"],"c":"#b0563c"},"p_qas":{"n":["Qasimid imams","卡西姆王朝"],"c":"#a0603a"},"p_rsh":{"n":["Rashidis (Haʼil)","拉希德家族"],"c":"#8f4f7a"}},
  set:[
   [1261,{p_mam:["r_hejaz"],p_loc:["r_najd","r_gulfs"],p_ras:["r_yemenN","r_yemenS"]}],
   [1417,{p_jab:["r_najd"]}] /* Jabrids */,
   [1454,{p_tah:["r_yemenN","r_yemenS"]}] /* Tahirids */,
   [1517,{ottoman:["r_hejaz"]}] /* the Ottomans take Egypt and the Hejaz */,
   [1521,{p_loc:["r_najd"]}] /* end of the Jabrids */,
   [1538,{ottoman:["r_yemenN","r_yemenS"]}] /* Ottoman capture of Aden */,
   [1624,{p_omn:["r_gulfs"]}] /* Yaʼrubids */,
   [1636,{p_qas:["r_yemenN","r_yemenS"]}] /* the Ottomans leave Yemen */,
   [1744,{saud:["r_najd"]}] /* First Saudi state */,
   [1818,{ottoman:["r_najd"]}] /* fall of Diriyah */,
   [1824,{saud:["r_najd"]}] /* Second Saudi state */,
   [1839,{britain:["r_yemenS"]}] /* Aden */,
   [1872,{ottoman:["r_yemenN"]}] /* Ottoman Yemen */,
   [1891,{p_rsh:["r_najd"]}] /* the Rashidis take Riyadh */,
   [1902,{saud:["r_najd"]}] /* Ibn Saud retakes Riyadh */]},
 /* --- end --- */
};
