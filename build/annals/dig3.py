"""dig3.py PROV y0 y1 N L : item-level digest for sources punctuated only with 。"""
import sys,re,os,json,subprocess;sys.path.insert(0,'/root/w/ann')
import prov
P,a,b,N,L=sys.argv[1],*map(int,sys.argv[2:6]);Y=prov.seg(P)
sk=set(json.loads(subprocess.check_output(['node','/root/w/ann/sy2.js',os.environ['STO']]))) if os.environ.get('STO') else set()
W=[(3,'書成|撰進|印頒|刊|鑄|始|初設|創|築|倭|女眞|野人|日本|通信使|淸兵|虜|洋|邪學|天主|量田|大同|均役|戶牌|奎章|集賢|訓民|諺|貢法|錢|銅字|活字|遷都|還都|叛|謀逆|討|作亂|陷|賊'),(2,'設|置|罷|改|定|饑|疫|賑|地震|大水|旱|蝗|昇遐|薨|卒|冊封|伏誅|賜死|書院|禁|學校|田'),(-2,'陵|朔|百官賀|展謁|尊號|酌獻|几杖|幸|宗廟|誕日|親祭|䟽言|上䟽')]
for y in range(a,b+1):
    if y not in Y or y in sk:continue
    S=[]
    for i,(pg,e,z,t) in enumerate(Y[y]):
        t=re.sub(r'^(春|夏|秋|冬)?(閏?[正一二三四五六七八九十]+月)?。?','',re.sub(r'\s','',t))
        if len(t)<4:continue
        h=t[:60];S.append((sum(w*len(set(re.findall(k,h))) for w,k in W),-i,t))
    print(y,'／'.join(t[:L] for _,_,t in sorted(sorted(S,reverse=True)[:N],key=lambda s:-s[1])))
