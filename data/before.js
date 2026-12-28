/* Who held the ground before a story begins, so that the world and region maps are not blank until its first event.
   Read by js/world.js only. The outlines, place names and powers are those of the story itself (data/<id>.js, geo/regions-<id>.js).
   GROUND_BEFORE: story id -> {from: first year, only: [regions] (leave out for all), powers: {id: extra powers the story does not have},
     set: [[year, {power: [regions]}], …] in order of time}. It ends the year before the story's first event. A story that covers the year is drawn on top.
   A region changes hands in the year its first lasting town was founded, or its treaty signed; the country around that town often stayed independent much longer.
   Years checked in English Wikipedia (2026-12-28), in the article of the town or treaty named beside each line. */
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
 siberia:{from:-1000,only:['r_alas','r_alan'],set:[[-1000,{alaF:['r_alas','r_alan']}]]},
 caribbean:{from:-1000,set:[[-1000,{nat:['cu_w','cu_c','cu_e','hai_n','hai_a','hai_s','pap_r','dom','jam','jam_m','pri','bah','stk','guad','wind','barb','gren','tt','cura']}]]},
 centralam:{from:-1000,set:[[-1000,{ind:['gt_w','gt','pet','bz','sv','hn','hn_c','ni','mosq','cr','canal','pa','dar']}]]},
 mexico:{from:-1000,set:[
   [-1000,{ind:['mxc','mor','pue','ver','mic','gue','oax','chp','lac','tab','jal','baj','zac','yuc','csc','nor','chh','sin','son','bca']}],
   [1521,{es:['mxc','mor','pue','ver','oax','gue']}],   // Fall of Tenochtitlan; Oaxaca
   [1522,{es:['mic']}],                                 // as in the story "aztec"
   [1528,{es:['chp','lac','tab']}],                     // San Cristóbal de las Casas
   [1530,{es:['jal']}]]}                                // Nuño de Guzmán's conquest
};
