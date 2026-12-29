"""prov.py: year-segmented classical sources. seg(name)-> {year:[(page,cite_en,cite_zh,text)]}"""
import re,sys;sys.path.insert(0,'/root/w/ann')
import ws,tj
def cl(t):
    t=re.sub(r'<ref[^>]*/>|<ref[^>]*>.*?</ref>','',t,flags=re.S);t=re.sub(r'<[^>]*>','',t).replace('{{gap}}','')
    for _ in range(3):t=re.sub(r'\{\{(?:YL|另|\*|ProperNoun)\|([^{}|]*)[^{}]*\}\}',r'\1',t)
    return re.sub(r"\[\[(?:[^|\]]*\|)?|\]\]|'''?|-\{|\}-",'',t)
def eras(page,en,zh,E,Y,start=None,pat=r'^[　\s]*'):
    st=start;cur=None
    for p in cl(ws.raw(page)).replace('五十二春正月','五十二年春正月').split('\n'):
        q=re.sub(pat,'',p)
        m=re.match('('+'|'.join(E)+')?(元|[一二三四五六七八九十]+)年',q)
        if m and (m[1] or st):
            if m[1]:st=E[m[1]]
            y=st+(0 if m[2]=='元' else tj.num(m[2])-1)
            if cur is None or m[1] or 0<=y-cur<=3:cur=y
        if q[:2] in('連橫',):cur=None
        if cur:Y.setdefault(cur,[]).append((page,en,zh,q))
def SL():
    Y={};P='朝鮮王朝實錄/';yn=lambda n:'元年' if n==1 else KN(n)+'年'
    def add(y,t,e,z):
        import os
        if not os.path.exists('ws/'+t.replace('/','_')):return
        x=ws.raw(t);x=re.sub(r'\{\{(?:校|参|參)\|([^{}|]*)\|([^{}|]*)[^{}]*\}\}',lambda m:m[2] if m[0][2]=='校' else m[1],x)
        x=re.sub(r'\{\{quote\|(?:1=)?','',x)
        x='\n'.join(l for l in cl(x).split('\n') if l[:1] not in '{|}=' )
        Y.setdefault(y,[]).append((t,'Veritable Records of Joseon, '+e,'《朝鮮王朝實錄·'+z+'》',x))
    for n in range(1,33):add(1418+n,P+'世宗實錄/'+yn(n),f'Sejong {n}','世宗實錄'+yn(n))
    for n in range(1,13):add(1494+n,P+'燕山君日記/'+yn(n),f'Yeonsangun {n}','燕山君日記'+yn(n))
    add(1607,P+'宣祖實錄/四十年','Seonjo 40','宣祖實錄四十年')
    for n in range(1,15):add(1608+n,P+'光海君日記 (正草本)/'+yn(n),f'Gwanghaegun {n}','光海君日記'+yn(n))
    for n in range(1,45):add(1863+n,P+'高宗實錄/'+yn(n),f'Gojong {n}','高宗實錄'+yn(n))
    for n,x in enumerate(('卽位年','元年','二年','三年')):add(1907+n,P+'純宗實錄/'+x,f'Sunjong {n or "accession year"}','純宗實錄'+x)
    return Y
JT=str.maketrans('宝寳亀霊暦寿応斉観護勲雲','寶寶龜靈曆壽應齊觀護勳雲')
JE='文武697 大寶701 慶雲704 和銅708 靈龜715 養老717 神龜724 天平729 天平感寶749 天平勝寶749 勝寶749 天平寶字757 寶字757 天平神護765 神護765 神護景雲767 景雲767 寶龜770 天應781 延曆782 大同806 弘仁810 天長824 承和834 嘉祥848 仁壽851 齊衡854 天安857 貞觀859 元慶877 仁和885'
JE={re.match(r'\D+',x)[0]:int(re.search(r'\d+',x)[0]) for x in JE.split()}
JN=lambda s:0 if s=='元' else tj.num(s)-1
CV=lambda n:(KN(n) if n<=20 or n%10==0 and n not in(20,30) else {2:'廿',3:'卅',4:'卌'}[n//10]+KN(n%10))
def jv(b,n):
    import os
    for v in (KN(n),CV(n),KN(n).replace('二十','廿').replace('三十','卅').replace('四十','卌')):
        t=b+'/卷第'+v
        if os.path.exists('ws/'+t.replace('/','_')):return t
WQ='''57|後漢書|85|建武中元二年，倭奴國奉貢朝賀
107|後漢書|85|永初元年，倭國王帥升等獻生口百六十人
238|三國志|30|景初二年六月，倭女王遣大夫難升米等詣郡，求詣天子朝獻
240|三國志|30|正始元年，太守弓遵遣建中校尉梯儁等奉詔書印綬詣倭國，拜假倭王
243|三國志|30|其四年，倭王復遣使大夫伊聲耆
245|三國志|30|其六年，詔賜倭難升米黃幢
247|三國志|30|其八年，太守王頎到官
266|晉書|003|倭人來獻方物
413|晉書|010|高句麗、倭國及西南夷銅頭大師並獻方物
421|宋書|97|倭讚萬里修貢
425|宋書|97|又遣司馬曹達奉表獻方物
430|宋書|5|倭國王遣使獻方物
438|宋書|5|以倭國王珍為安東將軍
443|宋書|5|河西國、高麗國、百濟國、倭國並遣使獻方物
451|宋書|5|安東將軍倭王倭濟進號安東大將軍
460|宋書|6|倭國遣使獻方物
462|宋書|6|以倭國王世子興為安東將軍
477|宋書|10|倭國遣使獻方物
478|宋書|10|倭國王武遣使獻方物，以武為安東大將軍
479|南齊書|58|安東大將軍、倭王武號爲鎭東大將軍
502|梁書|02|鎮東大將軍倭王武進號征東大將軍'''
def WA():
    Y={};EN={'後漢書':'Hou Han shu','三國志':'Sanguozhi','晉書':'Jin shu','宋書':'Song shu','南齊書':'Nan Qi shu','梁書':'Liang shu'}
    for l in WQ.split('\n'):
        y,b,v,q=l.split('|');t=f'{b} (維基文庫點校本)/卷{v}';x=re.sub(r'\{\{[a-zA-Z]+\|([^{}|]*)\}\}',r'\1',cl(ws.raw(t))).replace('\n','').replace('黄','黃')
        if q not in x:print('WA?',y,q)
        Y[int(y)]=[(t,f'{EN[b]}, vol. {int(v)}','《'+b+'》卷'+str(int(v)),q+'。')]
    return Y
def NS():
    Y={};B={17:507,18:534,19:540,20:572,21:586,22:593,23:629,24:642,25:645,26:655,27:662,28:672,29:672,30:687}
    for n in range(17,31):
        t=jv('日本書紀',n);st=B[n];cur={28:671,25:645,21:586}.get(n)
        for l in cl(ws.raw(t)).split('\n'):
            q=re.sub(r"^[　\s=]*",'',l).translate(JT);hd=l.startswith('==')
            if n in(22,23,24,25,26,27,28,29,30) and not hd and not re.match(r'(元|[一二三四五六七八九十廿卅]+)年[春夏秋冬]',q):q=''
            if n==18 and '武小廣國押盾天皇' in q[:30]:st=536;cur=None
            if n==21 and '泊瀬部天皇' in q[:20]:st=588;cur=None
            m=re.match(r'(大化|白雉|朱鳥)?(元|[一二三四五六七八九十廿卅]+)年',q)
            if m:
                if m[1]:st={'大化':645,'白雉':650,'朱鳥':686}[m[1]]
                y=st+JN(m[2].replace('廿','二十').replace('卅','三十'))
                if n==30 and m[1]:st=687
                if n!=28 and (cur is None or m[1] or 0<=y-cur<=12):cur=y
            if n==28:cur=672 if hd and q.startswith('元年') else cur
            if n==21 and st==588 and '橘豐日天皇崩' in q:cur=587
            if cur:Y.setdefault(cur,[]).append((t,f'Nihon shoki, vol. {n}','《日本書紀》卷'+KN(n),l))
    return Y
def RK():
    Y={};E='|'.join(sorted(JE,key=len,reverse=True))
    for b,N,en in (('續日本紀',40,'Shoku nihongi'),('日本後紀',40,'Nihon koki'),('續日本後紀',20,'Shoku nihon koki'),('日本文德天皇實錄',10,'Montoku jitsuroku'),('日本三代實錄',50,'Nihon sandai jitsuroku')):
        last=None;ls=None;lm=0;lmy=None
        for n in range(1,N+1):
            t=jv(b,n)
            if not t:continue
            cur=last;st=ls;fy=1;x=cl(ws.raw(t));h=x[:500].translate(JT)
            m=re.search('起.{0,4}?('+E+')(元|[一二三四五六七八九十廿]+)元?年',h)
            if m:st=JE[m[1]];cur=st+JN(m[2].replace('廿','二十'))
            elif n==1:st=ls={'續日本紀':697}.get(b);cur=st
            for l in x.split('\n'):
                q=re.sub(r"^[　\s'「」=\.]*",'',l).translate(JT)
                q=re.sub('^〈?[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥夘]〉?(?=.{0,3}年)','',q).replace('八歳','八年').replace('八歲','八年')
                mm=re.match('[春夏秋冬]?(閏?)(正|[二三四五六七八九十]+)月',q)
                if mm:
                    mo=1 if mm[2]=='正' else tj.num(mm[2])
                    if not mm[1] and cur and lmy==cur and (mo==1 and lm>=3 or mo==2 and lm==12):cur+=1
                    lm=mo;lmy=cur
                m=re.match('('+E+')?(元|[一二三四五六七八九十廿]+)年(?:[甲乙丙丁戊己庚辛壬癸].)?(?=[春夏秋冬閏正二三四五六七八九十])',q)
                if m and (m[1] or st):
                    s0=JE[m[1]] if m[1] else st;y=s0+JN(m[2].replace('廿','二十'))
                    if cur is None or 0<=y-cur<=3 or (fy and last and y-last in(0,1)):cur=y;st=s0;fy=0;lm=1;lmy=y
                if cur:Y.setdefault(cur,[]).append((t,f'{en}, vol. {n}','《'+b+'》卷'+KN(n),l))
            last=cur;ls=st
    return Y
def TS():
    Y={}
    Q='康熙1662 雍正1723 乾隆1736 嘉慶1796 道光1821 咸豐1851 同治1862 光緒1875'
    E={x[:2]:int(x[2:]) for x in Q.split()}
    eras('臺灣通史/卷3','Lian Heng, General History of Taiwan, vol. 3','連橫《臺灣通史》卷3',E,Y)
    eras('臺灣通史/卷2','Lian Heng, General History of Taiwan, vol. 2','連橫《臺灣通史》卷2',{'永曆':1647},Y,1647)
    d=[x for x in Y.get(1681,[]) if '夏四月，彗星見' in x[3]]
    return Y
def SG():
    import seg_ko;return seg_ko.SG()
def KN(n):
    d='一二三四五六七八九'
    return d[n-1] if n<10 else ('' if n<20 else d[n//10-1])+'十'+(d[n%10-1] if n%10 else '')
def GS():
    """高麗史: 世家 1-46 dated by the ganzhi label ○(干支); 133-137 (辛禑, 辛昌) by reign-year headings"""
    G,Z='甲乙丙丁戊己庚辛壬癸','子丑寅卯辰巳午未申酉戌亥'
    gz={G[i%10]+Z[i%12]:i for i in range(60)};Y={};cur=None;last=917
    for v in list(range(1,47))+list(range(133,138)):
        c=KN(v) if v<100 else '一百'+KN(v-100);pg='高麗史/卷'+c;x=cl(ws.raw(pg) or '');en=f'Goryeosa, vol. {v}';zh=f'《高麗史》卷{v}'
        if v==133:cur=None
        if v==36:last=1330
        for p in x.split('\n'):
            h=re.match(r'\s*(=+)\s*(.+?)\s*\1',p)
            if h:
                n=re.match(r'(元|[一二三四五六七八九十]+)年',h[2])
                if v>=133:
                    if n:cur=(1389 if v==137 and n[1]=='元' else 1374+(1 if n[1]=='元' else tj.num(n[1])))
                    elif '註' in h[2]:cur=None
                elif '評價' in h[2] or '註' in h[2] or not n:cur=None
                continue
            p=p.strip(' 　')
            m=re.match(r'○?[（(](\w\w)[)）]',p)
            if v<133 and m and m[1] in gz:
                y=next(y for y in range(last,last+61) if (y-4)%60==gz[m[1]]);
                if y-last<=15:cur=last=y
                else:print('GS odd',v,m[0],y,last)
            if cur and p:Y.setdefault(cur,[]).append((pg,en,zh,p))
    return Y
def KB():
    """國朝寶鑑 1-90, years from the {{Box|干支}} headings"""
    G,Z='甲乙丙丁戊己庚辛壬癸','子丑寅卯辰巳午未申酉戌亥'
    gz={G[i%10]+Z[i%12]:i for i in range(60)};Y={};last=1391
    K='太祖1392 定宗1398 太宗1400 世宗1418 文宗1450 端宗1452 世祖1455 睿宗1468 成宗1469 中宗1506 仁宗1544 明宗1545 宣祖1567 仁祖1623 孝宗1649 顯宗1659 肅宗1674 景宗1720 英祖1724 英宗1724 正祖1776 正宗1776 純祖1800 憲宗1834 哲宗1849'
    K={x[:2]:int(x[2:]) for x in K.split()}
    for v in range(1,91):
        pg='國朝寶鑑/卷'+KN(v);x=ws.raw(pg) or '';cur=None
        en=f'Gukjo bogam, vol. {v}';zh=f'《國朝寶鑑》卷{v}'
        for p in x.split('\n'):
            m=re.match(r'\s*==\s*(\w\w)朝',p)
            if m:
                if m[1] in K:last=K[m[1]]+(0 if not Y or max(Y)<K[m[1]] else max(Y)-K[m[1]])
                else:print('KB king',v,p)
                continue
            m=re.match(r'\s*===+\s*(?:\{\{\w+\|)?(\w\w)',p)
            if m and m[1] in gz:
                y=next(y for y in range(last,last+61) if (y-4)%60==gz[m[1]])
                if y-last>14:print('KB odd',v,p,y,last);cur=None;continue
                cur=last=y;continue
            if p.startswith('='):continue
            p=re.sub(r'\{\{\*\|[^}]*\}\}','',cl(p)).strip(' 　')
            if cur and p:Y.setdefault(cur,[]).extend((pg,en,zh,z) for z in re.split('○',p) if z)
    return Y
JE2={re.match(r'\D+',x)[0]:int(re.search(r'\d+',x)[0]) for x in '仁和885 寬平889 昌泰898 延喜901 延長923 廷長923 承平931 天慶938 天曆947 天德957 應和961 康保964 廉保964 安和968 天祿970 天延973 貞元976 天元978 永觀983 寬和985 永延987 永祚989 正曆990 長德995 長保999 寬弘1004 長和1012 寬仁1017 治安1021 万壽1024 萬壽1024 長元1028 長曆1037 長久1040 寬德1044 永承1046 天喜1053 康平1058 治曆1065 延久1069 承保1074 承曆1077 永保1081 應德1084 寬治1087 嘉應1169 承安1171 安元1175 治承1177 養和1181 壽永1182'.split()}
GZ={a+b:i for i in range(60) for a,b in [('甲乙丙丁戊己庚辛壬癸'[i%10],'子丑寅卯辰巳午未申酉戌亥'[i%12])]}
def gzn(x):
    x=x.replace('夘','卯');a,b=x[0],x[1]
    a={'已':'己','巳':'己'}.get(a,a);b={'戊':'戌','戍':'戌','己':'巳','已':'巳'}.get(b,b)
    if a=='戌':a='戊'
    return GZ.get(a+b)
TT=str.maketrans('暦観寛広応徳寿戻宝恵','曆觀寬廣應德壽戻寶惠')
def JX():
    Y={};E='|'.join(sorted(JE2,key=len,reverse=True));N='(元|[一二三四五六七八九十廿]+)'
    def add(y,p,e,z,l):
        if l.strip():Y.setdefault(y,[]).append((p,e,z,l.strip(' \u3000')))
    for v in ('第023','第024','第025','第026','第030'):
        cur=None;st=None;p='扶桑略記/'+v;x=ws.raw(p);x=re.sub(r'<rp>\(</rp><rt>(.*?)</rt><rp>\)</rp>',r'（\1）',x)
        for l in cl(x).split('\n'):
            q=l.strip(' \u3000').translate(TT);m=re.match('('+E+')?'+N+'(?:（('+E+')?'+N+'）)?年',q)
            if m and (m[1] or st):
                s0=JE2[m[1]] if m[1] else st;y=s0+JN(m[2].replace('廿','二十'))
                g=re.match('.{0,3}?([甲乙丙丁戊戌己已庚辛壬癸][子丑寅卯夘辰巳已午未申酉戌戊亥])',q[m.end():m.end()+5])
                if g and gzn(g[1]) is not None and (y-4)%60!=gzn(g[1]):
                    y2=next(z for z in range(y-30,y+31) if (z-4)%60==gzn(g[1]))
                    if abs(y2-y)<4:y=y2
                if cur is None or -1<y-cur<25:cur=y;st=s0
            if cur:add(cur,p,'Fuso ryakuki, vol. '+str(int(v[1:])),'《扶桑略記》'+v.replace('第0','第'),l)
    for v,n in (('第四',4),('第八',8),('第九',9)):
        cur=None;st=None;p='百錬抄/'+v
        for l in re.sub(r'\{\{\*\|([^{}]*)\}\}',r'【\1】',ws.raw(p)).split('\n'):
            l=cl(l);q=l.strip(' \u3000○').translate(TT).replace('嘉應 ','嘉應').replace('承安 ','承安').replace('安元 ','安元').replace('万寿','万壽')
            m=re.match('('+E+')'+N+'?年',q)
            if m and (re.match('.{0,45}改',q[m.end():]) or len(q)<8):st=JE2[m[1]];cur=None if '改' in q else cur;r=re.search('】(元)年',q);cur=st if r else cur;
            elif st:
                m=re.match(N+'年',q)
                if m:
                    y=st+JN(m[1].replace('廿','二十'))
                    if cur is None or -1<=y-cur<=3:cur=y
            if cur:add(cur,p,f'Hyakurensho, vol. {n}','《百鍊抄》'+v,l)
    p='海東諸國記';x=cl(ws.raw(p));i=x.find('宇多天皇光孝');x=x[i:x.find('國王代序',i) if x.find('國王代序',i)>0 else i+7000];last=887
    for w in re.split('\n+',x):
        cur=None
        parts=re.split('((?:元|[一二三四五六七八九十]+)年(?:又)?[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌戍亥])',w)
        for i in range(1,len(parts),2):
            g=gzn(parts[i][-2:]);y=min((z for z in range(last-59,last+60) if (z-4)%60==g),key=lambda z:abs(z-last))
            if not -16<=y-last<=(20 if last>1390 else 16) or y>1472:continue
            if '明年' in parts[i-1][-3:]+parts[i] and 0:pass
            last=y if -16<y-last<=(20 if last>1390 else 16) and not parts[i-1].endswith('承久') else last;add(y,p,'Haedong jegukgi (1471)','《海東諸國紀》',parts[i]+re.sub('明$','',parts[i+1]))
            for m in re.finditer('明年(?=[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌戍亥])(.*?)(?=明年|$)',parts[i+1]+(('明年'+parts[i+2][-2:]+parts[i+3]) if 0 else '')):add(y+1,p,'Haedong jegukgi (1471)','《海東諸國紀》','明年'+m[1])
        for m in re.finditer('明年([甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌戍亥])([^年]*)',w):
            g=gzn(m[1]);c=[z for z in Y if 0]
    for v,n,y0 in (('卷第一',1,1255),('卷第十五',15,1306),('卷第五十三',53,1620),('卷第五十四',54,1620),('卷第五十五',55,1628)):
        cur=None;p='續史愚抄/'+v
        for l in cl(ws.raw(p)).split('\n'):
            m=re.match('[ \u3000=]*.{2,4}(?:元|[一二三四五六七八九十]+)年大[歳歲](..)',l)
            if m and gzn(m[1]) is not None:cur=next(z for z in range(y0,y0+60) if (z-4)%60==gzn(m[1]))
            if cur:add(cur,p,f'Zoku shigusho, vol. {n}','《續史愚抄》'+v,l)
    return Y
P={'JX':JX,'WA':WA,'NS':NS,'RK':RK,'SL':SL,'TS':TS,'SG':SG,'GS':GS,'KB':KB};C={}
def seg(n):
    if n not in C:
        import pickle,os;f='/tmp/prov_'+n+'.pkl'
        if os.path.exists(f) and os.path.getmtime(f)>os.path.getmtime('/root/w/ann/prov.py'):C[n]=pickle.load(open(f,'rb'))
        else:C[n]=P[n]();pickle.dump(C[n],open(f,'wb'))
    return C[n]
if __name__=='__main__':
    Y=seg(sys.argv[1]);ys=sorted(Y);print(len(ys),ys[0],ys[-1]);print({y:sum(len(x[3]) for x in Y[y]) for y in ys if sum(len(x[3]) for x in Y[y])<9})
