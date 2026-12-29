import re,sys,os
P='Tun_Perak Tarumanagara Kutai Kahuripan Laguna_Copperplate_Inscription Canggal_inscription Balitung Dharmawangsa Mpu_Sindok Ligor_inscription Telaga_Batu_inscription Kota_Kapur_inscription Kedukan_Bukit_inscription Kedukan_Bukit_Inscription Talang_Tuwo_inscription Ken_Arok Jayanegara Suhita Mansur_Shah_of_Malacca Muzaffar_Shah_of_Malacca Megat_Iskandar_Shah_of_Malacca Muhammad_Shah_of_Malacca Alauddin_Riayat_Shah_of_Malacca Chen_Zuyi Terengganu_Inscription_Stone Paduka_Pahala Sharif_ul-Hashim_of_Sulu Bolkiah Sharif_Ali Adityawarman Dharmasraya Malayu_Kingdom Pagaruyung_Kingdom Gajayana Malik_al-Saleh Kediri_Kingdom Bali Majapahit Srivijaya'.split()
a,b=int(sys.argv[1]),int(sys.argv[2])
Y={}
for p in P:
    f='/tmp/w/wiki/'+p+'.txt'
    if not os.path.exists(f): print('NO',p);continue
    for s in re.split(r'(?<=[a-z\)\]0-9"”]\.) (?=[A-Z])|\n',open(f).read()):
        for y in set(re.findall(r'(?:\b(?:[Ii]n|[Bb]y|from|until|to|AD|CE|and|early|late|since|of|\d{1,2}|January|February|March|April|May|June|July|August|September|October|November|December|\|)\s?,?\s?)(\d{2,3})(?!\d|\.\d|,\d| BC|\w)(?=[ ,.;:)\|–])',s)):
            y=int(y)
            if a<=y<=b and not re.search(r'%|isbn|doi|km|pp?\. ?\d|\bBCE?\b',s): 
                k=s.find(str(y));Y.setdefault(y,[]).append((p,s if len(s)<170 else '…'+s[max(0,k-60):k+110]))
for y in sorted(Y):
    print('#',y)
    for p,s in Y[y][:3]: print(' ['+p[:22]+']',s.strip())
