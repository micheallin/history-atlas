import re,json,glob,urllib.parse as U
PL={}
for l in open('ann/places.txt'):
    l=l.rstrip('\n')
    if l: c,ll,en,zh=l.split('|'); PL[c]=([float(x) for x in ll.split(',')],[en,zh])
COV=json.load(open('cov.json'))
Q=lambda p:'https://en.wikipedia.org/wiki/'+U.quote(p,safe="_(),'–:!").replace('–','%E2%80%93')
WHY={'mainland':["No event that can be tied to this year was found in the English Wikipedia articles on Vietnam under Chinese rule, Funan, Chenla, Champa, the Pyu cities, Nanzhao and the Khmer and Burmese kingdoms.","查過英文維基百科中越南北屬時期、扶南、真臘、占婆、驃國、南詔與高棉、緬甸各王國的條目，沒有找到可確定在這一年的事件。"],
'islands':["No event that can be tied to this year was found in the English Wikipedia articles on Srivijaya, Mataram, Kediri, Singhasari, Majapahit, Bali, Brunei, Sulu and the Malay sultanates.","查過英文維基百科中室利佛逝、馬打蘭、諫義里、新柯沙里、滿者伯夷、峇里、汶萊、蘇祿與馬來各蘇丹國的條目，沒有找到可確定在這一年的事件。"]}
WHY0=["No event that can be tied to this year was found in the English Wikipedia articles on early Indonesia and Malaya, the Buni culture, Salakanagara, Yavadvipa, Kedah and Langkasuka. Only archaeology and undated legends reach this far back.","查過英文維基百科中印尼與馬來亞早期歷史、布尼文化、薩拉卡納加拉、耶婆提、吉打與狼牙脩的條目，這麼早的時期只有考古發現與沒有年份的傳說，沒有找到可確定在這一年的事件。"]
PART={'mainland':[('',-257,1499),('-2',1500,2026)],'islands':[('',-257,1499),('-2',1500,2026)]}
for g in PART:
    rows=[]
    for f in sorted(glob.glob(f'ann/{g}[0-9].txt')):
        for l in open(f):
            l=l.rstrip('\n')
            if not l: continue
            d,c,te,tz,de,dz,ps=l.split('|')
            m=re.match(r'(~?)(-?\d+)(?:\.\.(\d+))?(?:-(\d\d))?(?:-(\d\d))?$',d); D={'y':int(m[2])}
            if m[3]: D['y2']=int(m[3])
            if m[4]: D['m']=int(m[4])
            if m[5]: D['d']=int(m[5])
            if m[1]: D['approx']=True
            src=[Q(p) for p in ps.split()]
            rows.append(dict(date=D,t=[te,tz],d=[de,dz],src=src if len(src)>1 else src[0],ll=PL[c][0],n=PL[c][1]))
    rows.sort(key=lambda r:(r['date']['y'],r['date'].get('m',0),r['date'].get('d',0)))
    st=set(COV[g])|set(COV.get('early',[]))
    for suf,a,b in PART[g]:
        it=[r for r in rows if a<=r['date']['y']<=b]
        have={y for r in rows for y in range(r['date']['y'],r['date'].get('y2',r['date']['y'])+1)}|st
        gaps=[y for y in range(a,b+1) if y and y not in have]; none=[]
        for y in gaps:
            if none and y!=245 and (none[-1]['y2']==y-1 or (none[-1]['y2']==-1 and y==1)): none[-1]['y2']=y
            else: none.append({'y':y,'y2':y,'why':WHY0 if g=='islands' and y<245 else WHY[g]})
        k=f'seasia-{g}{suf}'; J=lambda o:json.dumps(o,ensure_ascii=False,separators=(',',':'))
        open(f'/home/user/ha/data/annals-{k}.js','w').write(f"/* Made by build/seasia/annals/mk.py. Format: see data/annals.js */\nwindow.ANNALS=window.ANNALS||{{}};\nANNALS['{k}']={{\n  sources:{{}},\n  items:[\n"+',\n'.join('    '+J(r) for r in it)+"\n  ],\n  none:["+(''.join('\n    '+J(n)+',' for n in none)).rstrip(',')+"\n  ]\n};\n")
        print(k,len(it),'gap years',len(gaps),'of',b-a+1,gaps if len(gaps)<40 else [y for y in gaps if y>900])
