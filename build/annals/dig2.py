"""dig.py PROV y0 y1 N : compact digest, best clauses per year, skipping story years given by STO"""
import sys,re,os,json,subprocess;sys.path.insert(0,'/root/w/ann')
import prov
Y=prov.seg(sys.argv[1]);a,b,N=map(int,sys.argv[2:5]);L=int(os.environ.get('L',34))
sk=set(json.loads(subprocess.check_output(['node','/root/w/ann/sy2.js',os.environ['STO']]))) if os.environ.get('STO') else set()
HI='侵|伐|攻|破|敗|克|陷|降|滅|戰|圍|叛|反|亂|弑|弒|誅|築|城成|遷|移都|始|初|置|國號|律令|佛|寺成|塔|學|史|地震|大水|旱|飢|饑|疫|倭|契丹|蒙古|女真|紅巾|唐兵|隋|聘|質|薨|崩|即位|卽位|禪|流|賜死|獄|作亂|科|錢|曆|鑄|書成|罷|改'
LO='道場|賀生辰|來聘|法席|法會|八關|卒$|慮囚|放枋|燃燈|禱雨|講仁王|宴于|以旱|入唐朝貢|朝賀|幸|宴|祀|入宋|遣使入|封爲|伊飡|為王|日有食|星孛|太白|熒惑|拜|以.*爲'
for y in range(a,b+1):
    if y not in Y or y in sk:continue
    S=[]
    for pg,ce,cz,t in Y[y]:
        k={'新羅':'羅','高句':'麗','百濟':'濟'}.get(cz.split('卷')[-1].lstrip('0123456789')[:2],'')
        t=re.sub('「[^」]*」','',t);
        for x in re.split('[。；]',t):
            x=re.sub(r'\s','',x)
            if len(x)>2:S.append((2.0*min(len(set(re.findall(HI,x))),3)-1.5*len(re.findall(LO,x))-len(x)/50,len(S),k,x))
    T=sorted(sorted(S,reverse=True)[:N],key=lambda z:z[1])
    print(y,'。'.join((k+':' if k else '')+x[:L] for _,_,k,x in T))
