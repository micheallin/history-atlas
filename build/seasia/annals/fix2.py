import re
def S(f,start,new):
    p=f'ann/{f}.txt';L=open(p).read().rstrip('\n').split('\n');i=[j for j,l in enumerate(L) if l.startswith(start)]
    assert len(i)==1,(start,len(i));L[i[0]]=new;open(p,'w').write('\n'.join(L)+'\n')
S('islands3','1424..1444|','1424..1444|MLK|Sultan Muhammad Shah of Malacca|馬六甲蘇丹穆罕默德沙在位|He reigns for twenty years while the port grows on trade.|他在位二十年，港口因貿易日益繁榮。|Muhammad_Shah_of_Malacca Malacca_Sultanate')
S('mainland4','1678|','1678|AYU|A future king born|泰沙王出生|Prince Phet will be crowned in 1709 and is known as King Thai Sa.|這位王子於 1709 年加冕，後世稱為泰沙王。|Thai_Sa')
S('mainland1','~687..731|','~687..731|DAD|Vikrantavarman II|毗建陀跋摩二世|He reigns over Champa for some forty years.|他統治占婆約四十年。|List_of_monarchs_of_Vietnam')
S('mainland1','~787..803|','~787..803|PHR2|Indravarman I of Champa|占婆王因陀羅跋摩一世|He drives the Javanese raiders out of the south.|他將爪哇入侵者逐出南部。|List_of_monarchs_of_Vietnam Champa')
S('mainland1','~898..903|','~898..903|DAD|Jaya Sinhavarman I|闍耶僧伽跋摩一世|His inscription of 902 praises the bodhisattva Vajrapani.|他在 902 年的碑文中讚頌金剛手菩薩。|List_of_monarchs_of_Vietnam Champa')
S('mainland1','918..937|','918..937|DAD|Indravarman III|因陀羅跋摩三世|His long reign lasts until 959.|他在位甚久，直到 959 年。|List_of_monarchs_of_Vietnam')
S('mainland1','836..877|','836..877|SRE|Jayavarman III|闍耶跋摩三世在位|He follows his father, and the Khmer kingdom goes on growing.|他繼承父業，高棉王國持續擴張。|Khmer_Empire')
S('islands3','1477..1488|','1477..1488|MLK|Alauddin\'s reign|阿勞丁沙統治時期|He dies after eleven years. Some accounts say his rivals poisoned him.|他在位十一年後去世，有說法指他遭對手毒殺。|Alauddin_Riayat_Shah_of_Malacca')
S('islands3','1194..1222|','1194..1222|KDR|King Kertajaya|格爾達闍耶王|The last king of Kediri quarrels with his priests, who turn to Ken Arok.|諫義里末代國王與婆羅門失和，祭司轉而投靠庚安洛。|Kediri_Kingdom Ken_Arok')
S('islands3','911..918|','911..918|MGG|King Daksha|達克沙王|He follows his brother-in-law Balitung.|他繼承姻親巴利通的王位。|Mataram_Kingdom Balitung')
