import json,re,time,urllib.request,urllib.parse
from opencc import OpenCC
c=OpenCC('t2s').convert
R=json.load(open('/root/w/att/res.json'))
K='''左傳/僖公|始啟南陽
左傳/宣公|盟吳、?越
左傳/襄公|蕭魚
左傳/昭公|滅州來;大鹵|太原
史記/39/晉世家|東至河內
史記/41/越王句踐世家|以淮上地與楚
史記/38/宋微子世家|三分其地
史記/78/春申君列傳|故宋必
通鑑/6|太原郡
史記/114/東越列傳|閩中郡
史記/92/淮陰侯列傳|閼與
史記/8/高祖本紀|河南王申陽
史記/95/樊酈滕灌列傳|豫章
史記/51/荊燕世家|臨江
後漢書/90/烏桓鮮卑列傳|據其地;五郡塞外
後漢書/88/西域傳|貶易侯王
後漢書/12/王劉張李彭盧列傳|匈奴;垂惠
後漢書/1下/光武帝紀下|竇融
後漢書/87/西羌傳|隴右
晉書/6/帝紀第六|曹嶷;下邳
晉書/8/帝紀第八|許昌;張遇
晉書/110/載記第十|張平;段龕
通鑑/103|乞伏司繁
通鑑/108|柳恭;青州|兗州
通鑑/105|都貴;襄陽
通鑑/162|淮南
通鑑/173|江北之地
舊唐書/19下/僖宗本紀|自擅兵賦
續通鑑/92|東京
續通鑑/107|青州|濰州
續通鑑/113|襄陽
元史/2/太宗本紀|秦、?鞏
元史/10/世祖本紀|王立;廣西
明史/125/徐達常遇春列傳|奉元;濟南
明史/129/廖永忠列傳|廣東
明史/316/貴州土司列傳|歸附
明史/309/流賊列傳|寧夏;山東、?河南
清史稿/4/世祖本紀一|定山西;定山東'''.split('\n')
for l in K:
    k,p=l.split('|',1);t=R['wsr'][R['ws'][k]]
    for a in range(4):
        try:
            x=urllib.request.urlopen(urllib.request.Request('https://zh.wikisource.org/w/index.php?'+urllib.parse.urlencode({'title':t,'action':'raw'}),headers={'User-Agent':'atlas-check/1.0'}),timeout=20).read().decode();break
        except Exception as e:x='ERR %s'%e;time.sleep(8)
    y=c(re.sub(r"\{\{[^{}|]*\|([^{}|]*)[^{}]*\}\}|<[^>]*>|\[\[|\]\]|-\{|\}-|'''?",r'\1',x))
    print(k,len(y),[(q,(lambda m:m and y[max(0,m.start()-14):m.end()+16].replace('\n',' '))(re.search(c(q),y))) for q in p.split(';')],flush=True);time.sleep(1.2)
