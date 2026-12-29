import json
p='/tmp/w/site/data/capitals.js';t=open(p).read();ed=[]
def R(a,b):
    global t
    assert t.count(a)==1,(a,t.count(a)); t=t.replace(a,b); ed.append({'old_text':a,'new_text':b})
C='''"dhar":[22.6,75.3,"Dhar","達爾"],
"patan":[23.85,72.13,"Anhilwara (Patan)","安希瓦拉（帕坦）"],
"kalyanib":[17.87,76.95,"Kalyani","卡利亞尼"],
"halebidu":[13.21,75.99,"Dwarasamudra (Halebidu)","多羅娑摩陀羅（哈勒比德）"],
"warangal":[17.97,79.6,"Warangal","瓦朗加爾"],
"devagiri":[19.94,75.21,"Devagiri","德瓦吉里"],
"ajmer":[26.45,74.64,"Ajmer","阿傑梅爾"],
"polonnaruwa":[7.94,81,"Polonnaruwa","波隆納魯沃"],
"padmanabha":[8.25,77.33,"Padmanabhapuram","帕德馬納巴普拉姆"],
'''
for l in C.strip().split('\n'):
    k=l.split(':')[0]
    if '\n'+k+':[' in t: print('exists',k)
g='"ghazni":[33.55,68.42,"Ghazni","加茲尼"],'
R(g,g+'\n'+C.strip())
R('["ghz","ghazni",977,1163,"i_afk"]],\n"mughal"','["ghz","ghazni",977,1162,"i_afk"],["ghz","lahore",1163,1186,"i_pw"],["cha","kalyanib",1042,1161,"i_kan"],["kac","kalyanib",1162,1183,"i_kan"],["par","dhar",1010,1134,"i_mp"],["sol","patan",941,1191,"i_guj"],["gah","kannauj",1090,1191,"i_doab"],["sen","gauda",1170,1204,"i_wb"],["hoy","halebidu",1117,1191,"i_mys"],["kak","warangal",1163,1191,"i_tel"],["yad","devagiri",1187,1191,"i_mth"],["chau","ajmer",1113,1191,"i_raj"],["polo","polonnaruwa",1070,1191,"i_lkn"],["ghu","ghazni",1173,1191,"i_afk"]],\n"mughal"')
R('["mar","satara",1708,1739,"i_bom"]','["mar","satara",1708,1748,"i_bom"]')
R('["lk","kandy",1592,1739,"i_lkk"]','["lk","kandy",1592,1745,"i_lkk"],["trav","padmanabha",1741,1745,"i_ker"]')
open(p,'w').write(t);json.dump(ed,open('capedits.json','w'),ensure_ascii=False,indent=1);print(json.dumps(ed,ensure_ascii=False))
