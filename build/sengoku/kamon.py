import math,json
L='#fbf8f1'
def f(x): return f'{x:.1f}'.rstrip('0').rstrip('.')
def pol(r,a): return 50+r*math.cos(math.radians(a)),50+r*math.sin(math.radians(a))
def circle(x,y,r,fill='#1d1b18'): return f'<circle cx="{f(x)}" cy="{f(y)}" r="{f(r)}" fill="{fill}"/>'
def ring(r,w): return f'<circle cx="50" cy="50" r="{f(r)}" fill="none" stroke="#1d1b18" stroke-width="{w}"/>'
def poly(pts,fill='#1d1b18'): return '<path d="M'+' L'.join(f(x)+' '+f(y) for x,y in pts)+f'Z" fill="{fill}"/>'
def rot(svg,a): return f'<g transform="rotate({a} 50 50)">{svg}</g>'
heart='<path d="M50 50 C31 43 25 20 39 14 C45 12 50 17 50 22 C50 17 55 12 61 14 C75 20 69 43 50 50Z"/><path d="M50 47 L50 22" stroke="'+L+'" stroke-width="2.4"/>'
def petal(a,r=44,w=30):
    tx,ty=pol(r,a); l=pol(w,a-40); rr=pol(w,a+40)
    return f'<path d="M50 50 Q{f(l[0])} {f(l[1])} {f(tx)} {f(ty)} Q{f(rr[0])} {f(rr[1])} 50 50Z"/>'
def hexa(cx,cy,r,fill='#1d1b18'): return poly([(cx+r*math.cos(math.radians(60*i)),cy+r*math.sin(math.radians(60*i))) for i in range(6)],fill)
K={}
K['oda']=(''.join(circle(*pol(25,-90+72*i),22) for i in range(5))+circle(50,50,18,L)+''.join(circle(*pol(10,-90+72*i),5) for i in range(5))+circle(50,50,4),['Oda mokkō (quince), simplified','織田木瓜（簡化）'])
K['tokugawa']=(ring(45,6)+''.join(rot(heart,a) for a in (0,120,240)),['Tokugawa mitsuba-aoi (three hollyhock leaves), simplified','德川三葉葵（簡化）'])
K['takeda']=(''.join(poly([(cx,cy-19),(cx+19,cy),(cx,cy+19),(cx-19,cy)]) for cx,cy in ((50,29),(29,50),(71,50),(50,71))),['Takeda-bishi (four diamonds)','武田菱'])
K['uesugi']=(ring(43,5)+'<ellipse cx="37" cy="58" rx="13" ry="9" transform="rotate(-20 37 58)"/><ellipse cx="63" cy="58" rx="13" ry="9" transform="rotate(20 63 58)"/>'+circle(30,46,6.5)+circle(70,46,6.5)+poly([(36,45),(44,44),(37,49)])+poly([(64,45),(56,44),(63,49)])+'<path d="M50 14 C44 22 44 30 50 36 C56 30 56 22 50 14Z"/><path d="M50 36 C40 30 30 30 24 34 C32 38 42 39 50 36Z"/><path d="M50 36 C60 30 70 30 76 34 C68 38 58 39 50 36Z"/>',['Uesugi "sparrows in bamboo", heavily simplified','上杉「竹雀」（大幅簡化）'])
K['hojo']=(poly([(50,13),(28,50),(72,50)])+poly([(27,53),(5,90),(49,90)])+poly([(73,53),(51,90),(95,90)]),['Hōjō mitsu-uroko (three scales)','北條三鱗'])
K['mori']=('<rect x="14" y="16" width="72" height="13" rx="2"/>'+circle(50,50,13)+circle(31,75,13)+circle(69,75,13),['Mōri ichimonji-mitsuboshi (bar and three stars)','毛利一文字三星'])
hiki=ring(43,8)+'<rect x="9" y="33" width="82" height="12"/><rect x="9" y="55" width="82" height="12"/>'
K['ashikaga']=(hiki,['Ashikaga maru-ni-futatsu-hikiryō (two bars in a ring)','足利丸に二つ引兩'])
K['imagawa']=(hiki,['Imagawa, a branch of the Ashikaga, used the same two-bar crest','今川氏是足利氏的分家，同樣使用二つ引兩'])
leaf=lambda a:f'<path d="M50 62 C40 70 38 84 50 94 C62 84 60 70 50 62Z" transform="rotate({a} 50 62)"/>'
K['toyotomi']=(leaf(0)+leaf(-62)+leaf(62)+''.join(circle(50,12+i*6.4,4.6) for i in range(7))+''.join(circle(26,24+i*7,4.4) for i in range(5))+''.join(circle(74,24+i*7,4.4) for i in range(5))+'<path d="M50 56 L50 10 M28 56 L28 22 M72 56 L72 22" stroke="#1d1b18" stroke-width="2"/>',['Toyotomi go-shichi no kiri (paulownia), simplified','豐臣五七桐（簡化）'])
K['akechi']=(''.join(petal(-90+72*i) for i in range(5))+circle(50,50,6,L),['Akechi kikyō (bellflower)','明智桔梗'])
K['shimazu']=(ring(42,9)+'<rect x="42" y="12" width="16" height="76"/><rect x="12" y="42" width="76" height="16"/>',['Shimazu maru-ni-jūji (cross in a ring)','島津丸に十字'])
K['date']=(circle(50,50,14)+''.join(circle(*pol(32,45*i),10) for i in range(8)),['Date kuyō (nine stars); the Date also used "sparrows in bamboo"','伊達九曜（伊達氏也用「竹雀」紋）'])
K['chosokabe']=(''.join(rot(heart,a) for a in (60,180,300))+''.join(rot('<path d="M50 50 L50 8" stroke="#1d1b18" stroke-width="3"/>',a) for a in (0,120,240)),['Chōsokabe katabami (wood sorrel), simplified','長宗我部酢漿草（簡化）'])
K['azai']=(hexa(50,29,19)+hexa(31,62,19)+hexa(69,62,19)+hexa(50,29,10,L)+hexa(31,62,10,L)+hexa(69,62,10,L),['Azai mitsumori-kikkō (three tortoise-shell hexagons)','淺井三盛龜甲'])
K['otomo']=('<path d="M47 90 C18 72 16 32 40 10 C33 40 40 66 47 90Z"/><path d="M53 90 C82 72 84 32 60 10 C67 40 60 66 53 90Z"/>'+circle(50,22,5),['Ōtomo gyōyō (apricot leaves), simplified','大友杏葉（簡化）'])
ikk=''
for side in (-1,1):
    for i in range(9):
        a=-90+side*(28+i*17); r=36; sz=8-i*0.55
        ikk+=circle(*pol(r,a),sz)
ikk+='<path d="M50 6 C38 10 30 18 26 24 C36 22 44 16 50 6Z"/><path d="M50 6 C62 10 70 18 74 24 C64 22 56 16 50 6Z"/>'
K['ikko']=(ikk,['Hongan-ji sagari-fuji (drooping wisteria), simplified','本願寺下藤（簡化）'])
out={k:{'svg':v[0],'n':v[1]} for k,v in K.items()}
out['western']={'txt':'大一大\n萬大吉','n':['Ishida Mitsunari\'s banner motto "Daiichi daiman daikichi"','石田三成的旗印「大一大萬大吉」']}
out['joseon']={'txt':'朝','n':['A character, not a historical flag','以單字代表，並非歷史旗幟']}
print(json.dumps(out,ensure_ascii=False))
