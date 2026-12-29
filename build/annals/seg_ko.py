import re,sys;sys.path.insert(0,'/root/w/ann')
import ws,tj,sgsg
def num(s):
    if s=='元':return 1
    m=re.fullmatch('(?:([二三四五六七八九])?(十))?([一二三四五六七八九])?',s)
    try:return tj.num(s)
    except Exception:return 999
SI='赫居世-57 南解4 儒理24 脫解57 婆娑80 祇摩112 逸聖134 阿達羅154 伐休184 奈解196 助賁230 沾解247 味鄒262 儒禮284 基臨298 訖解310 奈勿356 實聖402 訥祇417 慈悲458 照知479 智證500 法興514 眞興540 眞智576 眞平579 善德632 眞德647 武烈654 文武661 神文681 孝照692 聖德702 孝成737 景德742 惠恭765 宣德780 元聖785 昭聖799 哀莊800 憲德809 興德826 僖康836 閔哀838 神武839 文聖839 憲安857 景文861 憲康875 定康886 眞聖887 孝恭897 神德912 景明917 景哀924 敬順927'
KO='東明-37 瑠璃-19 大武神18 閔中44 慕本48 太祖53 次大146 新大165 故國川179 山上197 東川227 中川248 西川270 烽上292 美川300 故國原331 小獸林371 故國壤384 廣開土392 長壽413 文咨明491 安藏519 安原531 陽原545 平原559 嬰陽590 榮留618 寶藏642'
BA='温祚-18 多婁28 己婁77 蓋婁128 肖古166 仇首214 古尒234 責稽286 汾西298 比流304 契344 近肖古346 近仇首375 枕流384 辰斯385 阿莘392 腆支405 久尒辛420 毗有427 蓋鹵455 文周475 三斤477 東城479 武寧501 聖523 威德554 惠598 法599 武600 義慈641'
def T(s):return [(re.match(r'\D+?(?=-?\d)',x)[0],int(re.search(r'-?\d+$',x)[0])) for x in s.split()]
def yr(s,n):y=s+n-1;return y+1 if s<0 and y>=0 else y
def SG():
    Y={}
    for vs,tb,en,zh in ((range(1,13),T(SI),'Silla','新羅本紀'),(range(13,23),T(KO),'Goguryeo','高句麗本紀'),(range(23,29),T(BA),'Baekje','百濟本紀')):
        st=cur=None;i=0
        for v in vs:
            t=sgsg.ren(f'三國史記/卷{v:02d}');cite=(f'三國史記/卷{v:02d}',f'Samguk Sagi, {en} annals, vol. {v}',f'《三國史記》卷{v}{zh}')
            if v==28:st,cur=641,641
            if v==6:st,cur,i=661,661,30
            if v==7:st,cur=661,670
            wait=False
            t=re.sub(r'[\u200b\ufeff]','',t);t=re.sub('〈[^〉]*〉','',t)
            t=re.sub(r'(?<=。)\s*(?=[二三四五六七八九十]+年[，春夏秋冬，]*)','\n\x01',t)
            for p in t.split('\n'):
                sp=p.startswith('\x01');p=p.lstrip('\x01')
                q=re.sub(r'^[\s　]+','',p)
                if not q or q[0] in '↑^↓註►◄' or q[:4] in ('三國史記','姊妹计划','論曰：') or '本紀' in q[:14] or '原本' in q[:8] or '原作' in q[:8]:continue
                hd=None
                if len(q)<12:
                    for k in range(i,min(i+3,len(tb))):
                        if tb[k][0] in q and re.search('王|今|干|雄',q):hd=k;break
                if hd is not None:i=hd+1;st=cur=tb[hd][1];wait=True;continue
                m=re.match(r'(元|[一二三四五六七八九十]+)年',q)
                if m and wait:
                    if (num(m[1])<=12 and '薨' not in q[:12] and '；' not in q[:20] and '奉使大唐' not in q[:12]) or '冬十月癸酉朔' in q[:14] or q[:12]=='三年，秋九月，王薨。'[:12] or q[:4]=='八年，冬':wait=False
                if m and st is not None and not wait:
                    y=yr(st,num(m[1]))
                    if y>1400:continue
                    if cur is None or -1<=y-cur<=45:cur=y
                if cur:Y.setdefault(cur,[]).append(cite+(q,))
    return Y
CY='太祖918 惠宗944 定宗946 光宗950 景宗976 成宗982 穆宗998 顯宗1010 德宗1032 靖宗1035 文宗1047 順宗1083 宣宗1084 獻宗1095 肅宗1096 睿宗1106 仁宗1123 毅宗1147 明宗1171 神宗1198 熙宗1205 康宗1212 高宗1214 元宗1260 忠烈王1275 忠宣王1309 忠肅王1314 忠惠王1331 忠穆王1345 忠定王1349 恭愍王1352 辛禑1375 辛昌1388 恭讓王1389'
if __name__=='__main__':
    Y=SG();ys=sorted(Y);print(len(ys),ys[0],ys[-1]);print('missing',[y for y in range(-57,936) if y and y not in Y])
    for y in (-37,28,246,400,475,612,828):print(y,[(z[-4:],x[:50]) for _,_,z,x in Y[y]])
