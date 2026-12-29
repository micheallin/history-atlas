import sys
s=open('js/world.js').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(a,s.count(a)); s=s.replace(a,b)
r("<g id=\"wland\"></g><g id=\"wterr\"></g></g>","<g id=\"wland\"></g><g id=\"wterr\"></g><g id=\"wwrap\" display=\"none\"><use href=\"#wland\"/><use href=\"#wterr\"/></g></g>")
r("const lon=x=>x<-180?x+360:x>180?x-360:x;","const lon=x=>x<-180?x+360:x>180?x-360:x;\n/* The map runs on past the date line: everything is drawn once more one turn to the east (PW), so the Pacific can be seen whole. scr: place -> screen. */\nconst PW=360*K, scr=(la,lo)=>{const q=P(la,lon(lo));let x=q[0]*v.k+v.x;const e=x+PW*v.k;if(x<0&&e<W)x=e;return [x,q[1]*v.k+v.y];};")
r("function apply(){$('#wvp').setAttribute('transform',`translate(${v.x} ${v.y}) scale(${v.k})`);","function apply(){$('#wvp').setAttribute('transform',`translate(${v.x} ${v.y}) scale(${v.k})`);\n  const w=$('#wwrap');w.setAttribute('transform',`translate(${PW} 0)`);w.setAttribute('display',(W-v.x)/v.k>PW?'inline':'none');\n  ")
r("const q=P(o.p.ll[0],lon(o.p.ll[1]));o.x=q[0]*v.k+v.x;o.y=q[1]*v.k+v.y;return o;","[o.x,o.y]=scr(o.p.ll[0],o.p.ll[1]);return o;")
r("const q=P(h.at[1],lon(h.at[0])),x=q[0]*v.k+v.x,y=q[1]*v.k+v.y,txt=tx(h.n);","const [x,y]=scr(h.at[1],h.at[0]),txt=tx(h.n);")
r("const q=P(c.ll[0],lon(c.ll[1])),x=q[0]*v.k+v.x,y=q[1]*v.k+v.y;if(x<4","const [x,y]=scr(c.ll[0],c.ll[1]);if(x<4")
r("const q=P(la,lon(lo)),x=q[0]*v.k+v.x,y=q[1]*v.k+v.y;return x>0","const [x,y]=scr(la,lo);return x>0")
open('js/world.js','w').write(s)
s=open('index.html').read()
REG="""    {id:'south', label:{en:'South America',zh:'南美'}}
  ]}
];"""
r(REG,"""    {id:'south', label:{en:'South America',zh:'南美'}}
  ]},
  {id:'oceania', view:[-48,24,110,232], label:{en:'Oceania',zh:'大洋洲'}, countries:[
    {id:'aus', label:{en:'Australia',zh:'澳洲'}},
    {id:'nz', label:{en:'New Zealand',zh:'紐西蘭'}},
    {id:'islands', label:{en:'Pacific Islands',zh:'太平洋島國'}}
  ]}
];""")
i=s.index("  {id:'vietnam', region:'seasia'"); e=s.index('\n',i)+1
print(s[i:e+300])
L=[('ausold','aus',-4600,'Australia to 1901','澳洲：原住民到聯邦','australia'),('ausmod','aus',1901,'Australia since 1901','澳洲：1901 到今天','australia'),('nzstory','nz',1300,'New Zealand','紐西蘭','newzealand'),('voyagers','islands',-4900,'Pacific Voyagers','太平洋航海者','oceania'),('pacific','islands',1842,'Pacific Islands','太平洋島國','oceania')]
s=s[:e]+''.join(f"  {{id:'{a}', region:'oceania', country:'{c}', from:{y}, label:{{en:'{en}',zh:'{zh}'}}, data:'data/{a}.js', geo:'geo/{g}.js', regions:'geo/regions-{a}.js'}},\n" for a,c,y,en,zh,g in L)+s[e:]
open('index.html','w').write(s)
