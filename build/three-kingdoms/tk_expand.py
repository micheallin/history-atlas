import sys,re,os; HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,os.path.dirname(HERE)) # build/: edit_events, jslit
from edit_events import Doc
from jslit import lit,event
exec(open(HERE+'/tk_people_places.py').read())
exec(open(HERE+'/tk_events.py').read())
PEOPLE['dingfeng']=('Ding Feng','丁奉','sun','?–271','Wu general who won the snow battle at Dongxing','在東興雪中奮戰的吳將')
d=Doc('/home/claude/site/data/three-kingdoms.js')
# factions
d.rep("n:['Cao Cao → Wei','曹操 → 曹魏'],short:['Cao / Wei','曹魏']","n:['Cao Cao (Wei)','曹操（曹魏）'],short:['Wei','曹魏']")
d.rep("n:['Liu Bei → Shu Han','劉備 → 蜀漢'],short:['Liu / Shu','蜀漢']","n:['Liu Bei (Shu Han)','劉備（蜀漢）'],short:['Shu Han','蜀漢']")
d.rep("n:['Sun clan → Wu','孫氏 → 東吳'],short:['Sun / Wu','東吳']","n:['Sun clan (Wu)','孫氏（東吳）'],short:['Wu','東吳']")
d.rep("n:['Sima clan → Jin','司馬氏 → 晉']","n:['Sima clan (Jin)','司馬氏（晉）']")
# groups
d.rep("groups:{","groups:{yi:['Liu Bei takes Yi province','劉備取益州'],hanzhong:['Hanzhong campaign','漢中之戰'],wz234:['Death of Zhuge Liang','星落五丈原'],")
# people
i=d.t.index("\npeople:{")+len("\npeople:{")
d.t=d.t[:i]+'\n'+''.join(f"  {k}:"+lit({'n':[a,b],'f':f,'life':l,'role':[r1,r2]})+",\n" for k,(a,b,f,l,r1,r2) in PEOPLE.items()).rstrip('\n')+d.t[i:]
# places
i=d.t.index("\nplaces:{")+len("\nplaces:{")
d.t=d.t[:i]+'\n'+''.join(f"  {k}:"+lit({'ll':ll,'k':'battle' if k in ('jieqiao','fengqiu','cangting','bowang','ruxu','dongkou','shiting','ziwu','mumen','xingshi','dongxing','duangu','yijing') else 'city','n':[a,b]})+",\n" for k,(ll,a,b) in PLACES.items()).rstrip('\n')+d.t[i:]
# sources
i=d.t.index("\nsources:{")+len("\nsources:{")
d.t=d.t[:i]+'\n'+''.join(f"  {k}:"+lit({'n':[a,a+'（'+b+'）'],'url':'https://en.wikipedia.org/wiki/'+u})+",\n" for k,(a,b,u) in SRC.items()).rstrip('\n')+d.t[i:]
# route commanders on existing events
BY={'yellow2':[['Huangfu Song, Zhu Jun, Lu Zhi','皇甫嵩、朱儁、盧植']],'dong189':['dongzhuo'],'coalition':['dongzhuo'],'xu193':['caocao'],
 'yan194':['caocao','lubu'],'juye195':['lubu'],'xian196':['xian'],'sunce':['sunce'],'xiapi':['caocao'],'baima':[['Yan Liang','顏良'],['caocao','guanyu']],
 'guandustand':['yuanshao'],'guandu':['caocao'],'threevisits':['liubei'],'changban':['liubei','caocao'],'alliance':['zhugeliang'],'chibi1':['caocao','zhouyu'],
 'chibi':['huanggai'],'huarong':['caocao'],'jingsouth':['zhouyu','liubei'],'tongguan':['caocao'],'hanzhong215':['caocao'],'xiaoyao':['sunquan'],
 'dingjun':[['liubei','huangzhong']],'fancheng':['guanyu'],'lumeng':['lumeng'],'maicheng':['guanyu'],'xiaoting1':['liubei'],'xiaoting':['liubei','luxun'],
 'nanzhong':['zhugeliang'],'qishan228':['zhugeliang','zhaoyun'],'jieting':['masu','zhanghe'],'chencang':['zhugeliang'],'wu229':['sunquan'],
 'wuzhang':['zhugeliang','simayi'],'liaodong':['simayi'],'jiangwei':['jiangwei'],'jiange263':['zhonghui','dengai'],'shufall':['dengai'],
 'wufall1':['wangjun',['Du Yu','杜預']],'wufall':['wangjun']}
FIXF={'xian196':'han','alliance':'liubei'}
for eid,bys in BY.items():
    e=d.ev(eid); m=re.search(r"(?<=[,\s])r:\[",e)
    assert m,eid
    j=m.end(); depth=1
    while depth:
        if e[j] in '[{': depth+=1
        elif e[j] in ']}': depth-=1
        j+=1
    body=e[m.end():j-1]
    # split route objects at top level
    parts=[];depth=0;cur=''
    for ch in body:
        if ch in '[{': depth+=1
        if ch in ']}': depth-=1
        cur+=ch
        if depth==0 and ch=='}': parts.append(cur.strip(',')); cur=''
    assert len(parts)==len(bys),(eid,len(parts),len(bys),parts)
    new=[]
    for p,b in zip(parts,bys):
        p=p.strip().lstrip(',')
        if eid in FIXF and ",f:" not in p: p=p[:-1]+",f:'"+FIXF[eid]+"'}"
        new.append(p[:-1]+",by:"+lit(b)+"}")
    d.sub(eid,"r:["+body+"]","r:["+",".join(new)+"]")
# grp on existing
d.addfield('wuzhang',"grp:'wz234',"); d.addfield('dingjun',"grp:'hanzhong',"); d.addfield('yi214',"grp:'yi',")
def setfield(eid,key,val):
    """replace a top-level field key:[...] or key:{...} in an event with lit(val)"""
    e=d.ev(eid); m=re.search(r"(?<=[,\s\{])"+key+r":(?=[\[\{'])",e); assert m,(eid,key)
    j=m.end(); 
    if e[j]=="'":
        j+=1
        while e[j]!="'" or e[j-1]=='\\': j+=1
        j+=1
    else:
        depth=1; j+=1
        while depth:
            if e[j] in '[{': depth+=1
            elif e[j] in ']}': depth-=1
            elif e[j]=="'":
                j+=1
                while e[j]!="'" or e[j-1]=='\\': j+=1
            j+=1
    d.sub(eid,e[m.start():j],key+':'+lit(val))
# northunify -> Yuan Shao dies
setfield('northunify','date',{'y':202})
setfield('northunify','t',['Yuan Shao dies; his sons fall out','袁紹病逝，諸子相爭'])
setfield('northunify','d',['Yuan Shao dies in 202, two years after Guandu, without settling the succession. His favourite younger son Yuan Shang takes over, and the eldest, Yuan Tan, refuses to accept it. Cao Cao attacks across the Yellow River at Liyang, then pulls back and lets the brothers fight each other.','袁紹在官渡之戰兩年後的 202 年病逝，生前沒有確立繼承人。他寵愛的幼子袁尚接位，長子袁譚不服。曹操渡河進攻黎陽，隨後故意退兵，讓兄弟倆自相殘殺。'])
setfield('northunify','r',[{'p':['guandu',[35.65,114.55]],'f':'cao','by':'caocao'}])
setfield('northunify','set',{})
setfield('northunify','side',['yuanshao','cao'])
setfield('northunify','who',['yuanshao','yuanshang','yuantan','caocao'])
# yi214 -> Chengdu surrenders
setfield('yi214','date',{'y':214,'note':['summer','夏']})
setfield('yi214','t',['Liu Zhang surrenders Chengdu','劉璋獻成都'])
setfield('yi214','d',['Zhuge Liang, Zhang Fei and Zhao Yun sail up the Yangtze from Jing province, take Jiangzhou and fan out across the province. Ma Chao, who has left Zhang Lu, arrives outside Chengdu, and the city panics. After a siege of a few weeks Liu Zhang surrenders, and Liu Bei becomes governor of Yi province.','諸葛亮、張飛、趙雲從荊州溯江而上，攻下江州後分兵平定各郡。離開張魯的馬超也來到成都城下，城中震恐。圍城數十日後劉璋出降，劉備自領益州牧。'])
setfield('yi214','r',[{'p':['jiangling','baidi','jiangzhou','chengdu'],'f':'liubei','by':['zhugeliang','zhangfei','zhaoyun']},{'p':['luocheng','chengdu'],'f':'liubei','by':'liubei'},{'p':['hanzhongc',[32.0,105.2],'chengdu'],'f':'liubei','by':'machao'}])
# chencang -> 228 only
setfield('chencang','date',{'y':228,'note':['winter','冬']})
setfield('chencang','t',['Siege of Chencang','陳倉之戰'])
setfield('chencang','d',['In the winter of 228, Zhuge Liang marches through the San Pass and besieges Chencang. Its commander Hao Zhao has only about a thousand men, but he answers every siege engine with fire, stones and counter-tunnels. After more than twenty days, with food running out and Wei relief on the way, Zhuge Liang withdraws.','228 年冬，諸葛亮出散關圍攻陳倉。守將郝昭只有約一千人，卻以火箭、石塊與反地道一一破解蜀軍的攻城器械。二十多天後，蜀軍糧盡，魏國援軍也即將到來，諸葛亮只得撤兵。'])
# shufall: drop the Zhong Hui sentence (now its own scene)
setfield('shufall','d',['Deng Ai comes out of the mountains at Jiangyou, defeats Zhuge Liang\'s son Zhuge Zhan at Mianzhu and marches on Chengdu. Liu Shan surrenders without a fight, and Shu Han ends after 43 years.','鄧艾從江油出山，在綿竹擊敗諸葛亮之子諸葛瞻，直逼成都。劉禪不戰而降，蜀漢立國四十三年而亡。'])
# insert new events
pending=E[:]
while pending:
    nxt=[]
    for e in pending:
        if "\n{id:'%s',"%e['_after'] in d.t:
            after=e.pop('_after'); d.after(after,event(e))
        else: nxt.append(e)
    assert len(nxt)<len(pending),[e['id'] for e in nxt]
    pending=nxt
d.save(); print('saved')
