import re,sys,os
P='Second_Era_of_Northern_Domination Vietnam_under_Chinese_rule Third_Era_of_Northern_Domination Funan Chenla History_of_Champa Champa Lâm_Ấp Pyu_city-states Dvaravati Hariphunchai Nanzhao Pagan_Kingdom Timeline_of_Burmese_history Timeline_of_Vietnamese_history Timeline_of_Thai_history Timeline_of_Cambodian_history Khmer_Empire Trưng_sisters Lady_Triệu Early_Lý_dynasty Lý_Nam_Đế Tĩnh_Hải_quân Khúc_Thừa_Dụ Dương_Đình_Nghệ Ngô_Quyền Timeline_of_Hanoi Jayavarman_II Tambralinga Hinduism_in_Southeast_Asia List_of_monarchs_of_Vietnam Cổ_Loa Ayutthaya_Kingdom Borobudur Panduranga_(Champa) Angkor Bayon Khmer–Cham_wars'.split()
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
