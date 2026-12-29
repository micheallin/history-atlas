import re,sys,os
P='Srivijaya Majapahit Singhasari Kediri_Kingdom Kahuripan Mataram_Kingdom Timeline_of_Indonesian_history Timeline_of_Malaysian_history Timeline_of_Philippine_history Timeline_of_Philippine_sovereignty History_of_the_Philippines_(900–1565) Laguna_Copperplate_Inscription Borobudur Prambanan Tarumanagara Sunda_Kingdom Kutai Bali Samudera_Pasai_Sultanate Brunei Tondo_(historical_polity) Ming_treasure_voyages Zheng_He Kingdom_of_Singapura Malacca_Sultanate Airlangga Kertanegara Raden_Wijaya Gajah_Mada Hayam_Wuruk Mongol_invasion_of_Java Islam_in_Indonesia Kedah_Sultanate Pahang_Sultanate Old_Pahang_Kingdom Butuan Nagarakretagama Sultanate_of_Sulu Sultanate_of_Maguindanao Ternate_Sultanate Demak_Sultanate Palembang_Sultanate Mahmud_Shah_of_Malacca Parameswara Tun_Perak Chola_invasion_of_Srivijaya Balaputradeva Isyana_dynasty Shailendra_dynasty Yijing_(monk) Battle_of_Bubat Regreg_War Parameswara_of_Malacca Manila Banjar_Sultanate Brunei_(1368–1888)'.split()
a,b=int(sys.argv[1]),int(sys.argv[2])
Y={}
for p in P:
    f='/tmp/w/wiki/'+p+'.txt'
    if not os.path.exists(f): print('NO',p);continue
    for s in re.split(r'(?<=[a-z\)\]0-9"”]\.) (?=[A-Z])|\n',open(f).read()):
        for y in set(re.findall(r'(?:\b(?:[Ii]n|[Bb]y|from|until|to|AD|CE|and|early|late|since|of|\d{1,2}|January|February|March|April|May|June|July|August|September|October|November|December|\|)\s?,?\s?)(\d{4})(?!\d|\.\d|,\d| BC|\w)(?=[ ,.;:)\|–])',s)):
            y=int(y)
            if a<=y<=b and not re.search(r'%|isbn|doi|km|pp?\. ?\d|\bBCE?\b',s): 
                k=s.find(str(y));Y.setdefault(y,[]).append((p,s if len(s)<170 else '…'+s[max(0,k-60):k+110]))
for y in sorted(Y):
    print('#',y)
    for p,s in Y[y][:3]: print(' ['+p[:22]+']',s.strip())
